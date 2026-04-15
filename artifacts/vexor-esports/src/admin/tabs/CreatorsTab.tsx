import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGetCreators,
  useCreateCreator,
  useUpdateCreator,
  useDeleteCreator,
  getGetCreatorsQueryKey,
} from "@workspace/api-client-react";
import type { GetCreatorsResponseItem } from "@workspace/api-client-react";
import { AdminModal } from "../components/AdminModal";
import { FormField } from "../components/FormField";
import { TabHeader } from "../components/TabHeader";
import { ImageUpload } from "../components/ImageUpload";

type CreatorForm = Omit<GetCreatorsResponseItem, "id">;
const EMPTY: CreatorForm = { name: "", handle: "", platform: "YouTube", game: "", followers: "", avatar: "", link: "", bio: "" };
const GAMES = ["BGMI", "Valorant", "Free Fire", "Pokémon Unite", "General"];
const PLATFORMS = ["YouTube", "Twitch", "Instagram", "TikTok", "Twitter"];

const PLATFORM_COLORS: Record<string, string> = {
  YouTube: "#FF0000",
  Twitch: "#9146FF",
  Instagram: "#E1306C",
  TikTok: "#010101",
  Twitter: "#1DA1F2",
};

export function CreatorsTab() {
  const qc = useQueryClient();
  const { data: creators = [], isLoading } = useGetCreators();
  const createCreator = useCreateCreator();
  const updateCreator = useUpdateCreator();
  const deleteCreator = useDeleteCreator();

  const [modal, setModal] = useState<{ open: boolean; editing: GetCreatorsResponseItem | null }>({ open: false, editing: null });
  const [form, setForm] = useState<CreatorForm>(EMPTY);

  function openAdd() { setForm(EMPTY); setModal({ open: true, editing: null }); }
  function openEdit(c: GetCreatorsResponseItem) {
    setForm({ name: c.name, handle: c.handle, platform: c.platform, game: c.game, followers: c.followers, avatar: c.avatar, link: c.link, bio: c.bio ?? "" });
    setModal({ open: true, editing: c });
  }
  function close() { setModal({ open: false, editing: null }); }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const invalidate = () => qc.invalidateQueries({ queryKey: getGetCreatorsQueryKey() });
    if (modal.editing) {
      updateCreator.mutate({ id: modal.editing.id, data: form as Parameters<typeof updateCreator.mutate>[0]["data"] }, { onSuccess: () => { invalidate(); close(); } });
    } else {
      createCreator.mutate({ data: form as Parameters<typeof createCreator.mutate>[0]["data"] }, { onSuccess: () => { invalidate(); close(); } });
    }
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this creator?")) return;
    deleteCreator.mutate({ id }, { onSuccess: () => qc.invalidateQueries({ queryKey: getGetCreatorsQueryKey() }) });
  }

  return (
    <div>
      <TabHeader title="Content Creators" count={creators.length} onAdd={openAdd} addLabel="Add Creator" />
      {isLoading ? <LoadingRows /> : (
        <div className="overflow-x-auto rounded-xl" style={{ border: "1px solid #0057FF15" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "rgba(0,87,255,0.08)", borderBottom: "1px solid #0057FF20" }}>
                {["Photo", "Name", "Handle", "Platform", "Game", "Followers", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-widest whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {creators.map((c, i) => (
                <tr key={c.id} className="border-b border-white/5 hover:bg-white/3 transition-colors" style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
                  <td className="px-4 py-3">
                    <img src={c.avatar || `https://api.dicebear.com/9.x/adventurer/svg?seed=${c.handle}`} alt={c.name} className="w-10 h-10 rounded-full border object-cover" style={{ borderColor: (PLATFORM_COLORS[c.platform] ?? "#0057FF") + "60" }} />
                  </td>
                  <td className="px-4 py-3 text-white font-medium">{c.name}</td>
                  <td className="px-4 py-3 font-mono text-sm" style={{ color: PLATFORM_COLORS[c.platform] ?? "#0057FF" }}>{c.handle}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-xs font-mono border" style={{ color: PLATFORM_COLORS[c.platform] ?? "#0057FF", borderColor: (PLATFORM_COLORS[c.platform] ?? "#0057FF") + "40", background: (PLATFORM_COLORS[c.platform] ?? "#0057FF") + "15" }}>
                      {c.platform}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-300 text-xs">{c.game}</td>
                  <td className="px-4 py-3 text-white font-mono font-bold">{c.followers}</td>
                  <td className="px-4 py-3">
                    <RowActions onEdit={() => openEdit(c)} onDelete={() => handleDelete(c.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <AdminModal open={modal.open} title={modal.editing ? "Edit Creator" : "Add Creator"} onClose={close}>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Full Name" name="name" value={form.name} onChange={handleChange} placeholder="Aryan Khanna" required />
            <FormField label="Handle" name="handle" value={form.handle} onChange={handleChange} placeholder="@AryanVex" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Platform" name="platform" value={form.platform} onChange={handleChange} as="select" options={PLATFORMS} required />
            <FormField label="Game" name="game" value={form.game} onChange={handleChange} as="select" options={GAMES} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Followers" name="followers" value={form.followers} onChange={handleChange} placeholder="1.2M" required />
            <FormField label="Profile Link" name="link" value={form.link} onChange={handleChange} placeholder="https://youtube.com/@..." required />
          </div>

          <ImageUpload
            value={form.avatar}
            onChange={(url) => setForm((f) => ({ ...f, avatar: url }))}
            label="Creator Photo"
          />

          <FormField label="Bio" name="bio" value={form.bio ?? ""} onChange={handleChange} as="textarea" placeholder="Short bio about the creator..." />
          <ModalActions onCancel={close} isPending={createCreator.isPending || updateCreator.isPending} isEditing={!!modal.editing} />
        </form>
      </AdminModal>
    </div>
  );
}

function LoadingRows() {
  return <div className="space-y-2">{[...Array(4)].map((_, i) => <div key={i} className="h-12 rounded-lg bg-white/5 animate-pulse" />)}</div>;
}
function RowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return <div className="flex items-center gap-2"><button onClick={onEdit} className="text-xs px-2.5 py-1 rounded font-mono text-[#0057FF] border border-[#0057FF]/30 hover:bg-[#0057FF]/10 transition-colors">Edit</button><button onClick={onDelete} className="text-xs px-2.5 py-1 rounded font-mono text-red-400 border border-red-400/30 hover:bg-red-400/10 transition-colors">Del</button></div>;
}
function ModalActions({ onCancel, isPending, isEditing }: { onCancel: () => void; isPending: boolean; isEditing: boolean }) {
  return <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-sm font-mono text-gray-400 hover:text-white border border-white/10 hover:border-white/20 transition-colors">Cancel</button><button type="submit" disabled={isPending} className="px-5 py-2 rounded-lg text-sm font-mono font-bold text-white disabled:opacity-50" style={{ background: "linear-gradient(135deg, #0057FF, #00C6FF)" }}>{isPending ? "Saving..." : isEditing ? "Save Changes" : "Create"}</button></div>;
}
