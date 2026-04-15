import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGetTeam,
  useCreatePlayer,
  useUpdatePlayer,
  useDeletePlayer,
  getGetTeamQueryKey,
} from "@workspace/api-client-react";
import type { GetTeamResponseItem } from "@workspace/api-client-react";
import { AdminModal } from "../components/AdminModal";
import { FormField } from "../components/FormField";
import { TabHeader } from "../components/TabHeader";

type PlayerForm = Omit<GetTeamResponseItem, "id">;
const EMPTY: PlayerForm = { name: "", ign: "", role: "", game: "", avatar: "", socialLink: "" };
const GAMES = ["BGMI", "Valorant", "Free Fire", "Pokémon Unite"];

export function PlayersTab() {
  const qc = useQueryClient();
  const { data: players = [], isLoading } = useGetTeam();
  const createPlayer = useCreatePlayer();
  const updatePlayer = useUpdatePlayer();
  const deletePlayer = useDeletePlayer();

  const [modal, setModal] = useState<{ open: boolean; editing: GetTeamResponseItem | null }>({
    open: false,
    editing: null,
  });
  const [form, setForm] = useState<PlayerForm>(EMPTY);

  function openAdd() {
    setForm(EMPTY);
    setModal({ open: true, editing: null });
  }

  function openEdit(p: GetTeamResponseItem) {
    setForm({ name: p.name, ign: p.ign, role: p.role, game: p.game, avatar: p.avatar, socialLink: p.socialLink });
    setModal({ open: true, editing: p });
  }

  function close() {
    setModal({ open: false, editing: null });
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const invalidate = () => qc.invalidateQueries({ queryKey: getGetTeamQueryKey() });
    if (modal.editing) {
      updatePlayer.mutate(
        { id: modal.editing.id, data: form },
        { onSuccess: () => { invalidate(); close(); } }
      );
    } else {
      createPlayer.mutate(
        { data: form },
        { onSuccess: () => { invalidate(); close(); } }
      );
    }
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this player?")) return;
    deletePlayer.mutate(
      { id },
      { onSuccess: () => qc.invalidateQueries({ queryKey: getGetTeamQueryKey() }) }
    );
  }

  return (
    <div>
      <TabHeader title="Players" count={players.length} onAdd={openAdd} addLabel="Add Player" />

      {isLoading ? (
        <LoadingRows />
      ) : (
        <div className="overflow-x-auto rounded-xl" style={{ border: "1px solid #0057FF15" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "rgba(0,87,255,0.08)", borderBottom: "1px solid #0057FF20" }}>
                {["Avatar", "Name", "IGN", "Role", "Game", "Social", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-widest whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {players.map((p, i) => (
                <tr
                  key={p.id}
                  className="border-b border-white/5 hover:bg-white/3 transition-colors"
                  style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}
                >
                  <td className="px-4 py-3">
                    <img src={p.avatar} alt={p.name} className="w-9 h-9 rounded-full border border-[#0057FF30] object-cover" />
                  </td>
                  <td className="px-4 py-3 text-white font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-[#0057FF] font-mono">{p.ign}</td>
                  <td className="px-4 py-3 text-gray-300">{p.role}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#0057FF]/10 text-[#0057FF] border border-[#0057FF]/20">
                      {p.game}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs max-w-[120px] truncate">{p.socialLink}</td>
                  <td className="px-4 py-3">
                    <RowActions onEdit={() => openEdit(p)} onDelete={() => handleDelete(p.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AdminModal open={modal.open} title={modal.editing ? "Edit Player" : "Add Player"} onClose={close}>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Full Name" name="name" value={form.name} onChange={handleChange} placeholder="Arjun Sharma" required />
            <FormField label="IGN" name="ign" value={form.ign} onChange={handleChange} placeholder="VxArjun" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Role" name="role" value={form.role} onChange={handleChange} placeholder="IGL" required />
            <FormField label="Game" name="game" value={form.game} onChange={handleChange} as="select" options={GAMES} required />
          </div>
          <FormField label="Avatar URL" name="avatar" value={form.avatar} onChange={handleChange} placeholder="https://..." required />
          <FormField label="Social Link" name="socialLink" value={form.socialLink} onChange={handleChange} placeholder="https://twitter.com/..." required />
          <ModalActions onCancel={close} isPending={createPlayer.isPending || updatePlayer.isPending} isEditing={!!modal.editing} />
        </form>
      </AdminModal>
    </div>
  );
}

function LoadingRows() {
  return (
    <div className="space-y-2">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-12 rounded-lg bg-white/5 animate-pulse" />
      ))}
    </div>
  );
}

function RowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button onClick={onEdit} className="text-xs px-2.5 py-1 rounded font-mono text-[#0057FF] border border-[#0057FF]/30 hover:bg-[#0057FF]/10 transition-colors">
        Edit
      </button>
      <button onClick={onDelete} className="text-xs px-2.5 py-1 rounded font-mono text-red-400 border border-red-400/30 hover:bg-red-400/10 transition-colors">
        Del
      </button>
    </div>
  );
}

function ModalActions({ onCancel, isPending, isEditing }: { onCancel: () => void; isPending: boolean; isEditing: boolean }) {
  return (
    <div className="flex justify-end gap-3 pt-2">
      <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-sm font-mono text-gray-400 hover:text-white border border-white/10 hover:border-white/20 transition-colors">
        Cancel
      </button>
      <button
        type="submit"
        disabled={isPending}
        className="px-5 py-2 rounded-lg text-sm font-mono font-bold text-white disabled:opacity-50 transition-all"
        style={{ background: "linear-gradient(135deg, #0057FF, #00C6FF)" }}
      >
        {isPending ? "Saving..." : isEditing ? "Save Changes" : "Create"}
      </button>
    </div>
  );
}
