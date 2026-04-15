import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGetMatches,
  useCreateMatch,
  useUpdateMatch,
  useDeleteMatch,
  getGetMatchesQueryKey,
} from "@workspace/api-client-react";
import type { GetMatchesResponseItem } from "@workspace/api-client-react";
import { AdminModal } from "../components/AdminModal";
import { FormField } from "../components/FormField";
import { TabHeader } from "../components/TabHeader";

type MatchForm = Omit<GetMatchesResponseItem, "id">;
const EMPTY: MatchForm = { date: "", tournament: "", game: "", opponent: "", status: "Upcoming", score: "" };
const GAMES = ["BGMI", "Valorant", "Free Fire", "Pokémon Unite"];
const STATUSES = ["Upcoming", "Live", "Won", "Lost"];

const STATUS_COLORS: Record<string, string> = {
  Upcoming: "#0057FF",
  Live: "#FF3B3B",
  Won: "#00FF88",
  Lost: "#FF6B00",
};

export function MatchesTab() {
  const qc = useQueryClient();
  const { data: matches = [], isLoading } = useGetMatches();
  const createMatch = useCreateMatch();
  const updateMatch = useUpdateMatch();
  const deleteMatch = useDeleteMatch();

  const [modal, setModal] = useState<{ open: boolean; editing: GetMatchesResponseItem | null }>({ open: false, editing: null });
  const [form, setForm] = useState<MatchForm>(EMPTY);

  function openAdd() { setForm(EMPTY); setModal({ open: true, editing: null }); }
  function openEdit(m: GetMatchesResponseItem) {
    setForm({ date: m.date, tournament: m.tournament, game: m.game, opponent: m.opponent, status: m.status, score: m.score ?? "" });
    setModal({ open: true, editing: m });
  }
  function close() { setModal({ open: false, editing: null }); }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const invalidate = () => qc.invalidateQueries({ queryKey: getGetMatchesQueryKey() });
    if (modal.editing) {
      updateMatch.mutate({ id: modal.editing.id, data: form }, { onSuccess: () => { invalidate(); close(); } });
    } else {
      createMatch.mutate({ data: form }, { onSuccess: () => { invalidate(); close(); } });
    }
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this match?")) return;
    deleteMatch.mutate({ id }, { onSuccess: () => qc.invalidateQueries({ queryKey: getGetMatchesQueryKey() }) });
  }

  return (
    <div>
      <TabHeader title="Matches" count={matches.length} onAdd={openAdd} addLabel="Add Match" />
      {isLoading ? <LoadingRows /> : (
        <div className="overflow-x-auto rounded-xl" style={{ border: "1px solid #0057FF15" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "rgba(0,87,255,0.08)", borderBottom: "1px solid #0057FF20" }}>
                {["Date", "Tournament", "Game", "Opponent", "Status", "Score", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-widest whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matches.map((m, i) => (
                <tr key={m.id} className="border-b border-white/5 hover:bg-white/3 transition-colors" style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
                  <td className="px-4 py-3 text-gray-400 font-mono text-xs whitespace-nowrap">{m.date}</td>
                  <td className="px-4 py-3 text-white font-medium max-w-[180px] truncate">{m.tournament}</td>
                  <td className="px-4 py-3 text-gray-300 text-xs">{m.game}</td>
                  <td className="px-4 py-3 text-gray-300">{m.opponent}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-xs font-mono border" style={{ color: STATUS_COLORS[m.status], borderColor: STATUS_COLORS[m.status] + "40", background: STATUS_COLORS[m.status] + "15" }}>
                      {m.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 font-mono text-xs">{m.score || "—"}</td>
                  <td className="px-4 py-3">
                    <RowActions onEdit={() => openEdit(m)} onDelete={() => handleDelete(m.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <AdminModal open={modal.open} title={modal.editing ? "Edit Match" : "Add Match"} onClose={close}>
        <form onSubmit={handleSubmit} className="space-y-3">
          <FormField label="Date" name="date" value={form.date} onChange={handleChange} type="date" required />
          <FormField label="Tournament" name="tournament" value={form.tournament} onChange={handleChange} placeholder="BGMI Masters Series S5" required />
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Game" name="game" value={form.game} onChange={handleChange} as="select" options={GAMES} required />
            <FormField label="Status" name="status" value={form.status} onChange={handleChange} as="select" options={STATUSES} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Opponent" name="opponent" value={form.opponent} onChange={handleChange} placeholder="Team StellarX" required />
            <FormField label="Score" name="score" value={form.score ?? ""} onChange={handleChange} placeholder="#1 (420 pts)" />
          </div>
          <ModalActions onCancel={close} isPending={createMatch.isPending || updateMatch.isPending} isEditing={!!modal.editing} />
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
