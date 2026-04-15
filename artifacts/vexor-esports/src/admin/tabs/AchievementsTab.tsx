import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGetAchievements,
  useCreateAchievement,
  useUpdateAchievement,
  useDeleteAchievement,
  getGetAchievementsQueryKey,
} from "@workspace/api-client-react";
import type { GetAchievementsResponseItem } from "@workspace/api-client-react";
import { AdminModal } from "../components/AdminModal";
import { FormField } from "../components/FormField";
import { TabHeader } from "../components/TabHeader";

type AchievementForm = Omit<GetAchievementsResponseItem, "id">;
const EMPTY: AchievementForm = { year: "", tournament: "", game: "", placement: "", prize: "" };
const GAMES = ["BGMI", "Valorant", "Free Fire", "Pokémon Unite"];

export function AchievementsTab() {
  const qc = useQueryClient();
  const { data: achievements = [], isLoading } = useGetAchievements();
  const createAchievement = useCreateAchievement();
  const updateAchievement = useUpdateAchievement();
  const deleteAchievement = useDeleteAchievement();

  const [modal, setModal] = useState<{ open: boolean; editing: GetAchievementsResponseItem | null }>({ open: false, editing: null });
  const [form, setForm] = useState<AchievementForm>(EMPTY);

  function openAdd() { setForm(EMPTY); setModal({ open: true, editing: null }); }
  function openEdit(a: GetAchievementsResponseItem) {
    setForm({ year: a.year, tournament: a.tournament, game: a.game, placement: a.placement, prize: a.prize ?? "" });
    setModal({ open: true, editing: a });
  }
  function close() { setModal({ open: false, editing: null }); }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const invalidate = () => qc.invalidateQueries({ queryKey: getGetAchievementsQueryKey() });
    if (modal.editing) {
      updateAchievement.mutate({ id: modal.editing.id, data: form }, { onSuccess: () => { invalidate(); close(); } });
    } else {
      createAchievement.mutate({ data: form }, { onSuccess: () => { invalidate(); close(); } });
    }
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this achievement?")) return;
    deleteAchievement.mutate({ id }, { onSuccess: () => qc.invalidateQueries({ queryKey: getGetAchievementsQueryKey() }) });
  }

  return (
    <div>
      <TabHeader title="Achievements" count={achievements.length} onAdd={openAdd} addLabel="Add Achievement" />
      {isLoading ? <LoadingRows /> : (
        <div className="overflow-x-auto rounded-xl" style={{ border: "1px solid #0057FF15" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "rgba(0,87,255,0.08)", borderBottom: "1px solid #0057FF20" }}>
                {["Year", "Tournament", "Game", "Placement", "Prize", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-widest whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {achievements.map((a, i) => (
                <tr key={a.id} className="border-b border-white/5 hover:bg-white/3 transition-colors" style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
                  <td className="px-4 py-3 text-[#0057FF] font-mono font-bold">{a.year}</td>
                  <td className="px-4 py-3 text-white font-medium max-w-[200px] truncate">{a.tournament}</td>
                  <td className="px-4 py-3 text-gray-300 text-xs">{a.game}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-mono border ${a.placement.includes("1st") ? "text-yellow-400 border-yellow-400/40 bg-yellow-400/10" : a.placement.includes("2nd") ? "text-gray-300 border-gray-400/40 bg-gray-400/10" : "text-orange-400 border-orange-400/40 bg-orange-400/10"}`}>
                      {a.placement}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-green-400 font-mono text-xs">{a.prize || "—"}</td>
                  <td className="px-4 py-3">
                    <RowActions onEdit={() => openEdit(a)} onDelete={() => handleDelete(a.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <AdminModal open={modal.open} title={modal.editing ? "Edit Achievement" : "Add Achievement"} onClose={close}>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Year" name="year" value={form.year} onChange={handleChange} placeholder="2025" required />
            <FormField label="Game" name="game" value={form.game} onChange={handleChange} as="select" options={GAMES} required />
          </div>
          <FormField label="Tournament" name="tournament" value={form.tournament} onChange={handleChange} placeholder="BGMI Masters Series S5" required />
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Placement" name="placement" value={form.placement} onChange={handleChange} placeholder="1st Place" required />
            <FormField label="Prize" name="prize" value={form.prize ?? ""} onChange={handleChange} placeholder="$50,000" />
          </div>
          <ModalActions onCancel={close} isPending={createAchievement.isPending || updateAchievement.isPending} isEditing={!!modal.editing} />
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
