import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGetSponsors,
  useCreateSponsor,
  useUpdateSponsor,
  useDeleteSponsor,
  getGetSponsorsQueryKey,
} from "@workspace/api-client-react";
import type { GetSponsorsResponseItem } from "@workspace/api-client-react";
import { AdminModal } from "../components/AdminModal";
import { FormField } from "../components/FormField";
import { TabHeader } from "../components/TabHeader";
import { ImageUpload } from "../components/ImageUpload";

type SponsorForm = Omit<GetSponsorsResponseItem, "id">;
const EMPTY: SponsorForm = { name: "", category: "", logo: "", website: "", tier: "partner", abbr: "" };
const TIERS = ["platinum", "gold", "silver", "partner"];

const TIER_COLORS: Record<string, string> = {
  platinum: "#E5E4E2",
  gold: "#FFD700",
  silver: "#C0C0C0",
  partner: "#0057FF",
};

export function SponsorsTab() {
  const qc = useQueryClient();
  const { data: sponsors = [], isLoading } = useGetSponsors();
  const createSponsor = useCreateSponsor();
  const updateSponsor = useUpdateSponsor();
  const deleteSponsor = useDeleteSponsor();

  const [modal, setModal] = useState<{ open: boolean; editing: GetSponsorsResponseItem | null }>({ open: false, editing: null });
  const [form, setForm] = useState<SponsorForm>(EMPTY);

  function openAdd() { setForm(EMPTY); setModal({ open: true, editing: null }); }
  function openEdit(s: GetSponsorsResponseItem) {
    setForm({ name: s.name, category: s.category, logo: s.logo, website: s.website, tier: s.tier, abbr: s.abbr });
    setModal({ open: true, editing: s });
  }
  function close() { setModal({ open: false, editing: null }); }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const invalidate = () => qc.invalidateQueries({ queryKey: getGetSponsorsQueryKey() });
    if (modal.editing) {
      updateSponsor.mutate({ id: modal.editing.id, data: form as Parameters<typeof updateSponsor.mutate>[0]["data"] }, { onSuccess: () => { invalidate(); close(); } });
    } else {
      createSponsor.mutate({ data: form as Parameters<typeof createSponsor.mutate>[0]["data"] }, { onSuccess: () => { invalidate(); close(); } });
    }
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this sponsor?")) return;
    deleteSponsor.mutate({ id }, { onSuccess: () => qc.invalidateQueries({ queryKey: getGetSponsorsQueryKey() }) });
  }

  return (
    <div>
      <TabHeader title="Sponsors & Partners" count={sponsors.length} onAdd={openAdd} addLabel="Add Sponsor" />
      {isLoading ? <LoadingRows /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sponsors.map((s) => (
            <div
              key={s.id}
              className="rounded-xl p-4 relative"
              style={{ background: "rgba(0,87,255,0.05)", border: `1px solid ${(TIER_COLORS[s.tier] ?? "#0057FF")}25` }}
            >
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0 overflow-hidden border"
                  style={{ borderColor: (TIER_COLORS[s.tier] ?? "#0057FF") + "40" }}
                >
                  {s.logo ? (
                    <img src={s.logo} alt={s.name} className="w-full h-full object-contain" />
                  ) : (
                    <span className="font-black font-['Orbitron'] text-sm" style={{ color: TIER_COLORS[s.tier] ?? "#0057FF" }}>
                      {s.abbr}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-sm truncate">{s.name}</h3>
                  <p className="text-gray-500 text-xs">{s.category}</p>
                  <span
                    className="text-xs font-mono px-2 py-0.5 rounded mt-1 inline-block border capitalize"
                    style={{ color: TIER_COLORS[s.tier] ?? "#0057FF", borderColor: (TIER_COLORS[s.tier] ?? "#0057FF") + "40", background: (TIER_COLORS[s.tier] ?? "#0057FF") + "10" }}
                  >
                    {s.tier}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a href={s.website} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-[#0057FF] font-mono truncate flex-1">{s.website}</a>
                <RowActions onEdit={() => openEdit(s)} onDelete={() => handleDelete(s.id)} />
              </div>
            </div>
          ))}
        </div>
      )}

      <AdminModal open={modal.open} title={modal.editing ? "Edit Sponsor" : "Add Sponsor"} onClose={close}>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Sponsor Name" name="name" value={form.name} onChange={handleChange} placeholder="Asus ROG" required />
            <FormField label="Abbreviation" name="abbr" value={form.abbr} onChange={handleChange} placeholder="ROG" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Category" name="category" value={form.category} onChange={handleChange} placeholder="Hardware Partner" required />
            <FormField label="Tier" name="tier" value={form.tier} onChange={handleChange} as="select" options={TIERS} required />
          </div>
          <FormField label="Website" name="website" value={form.website} onChange={handleChange} placeholder="https://example.com" required />

          <ImageUpload
            value={form.logo}
            onChange={(url) => setForm((f) => ({ ...f, logo: url }))}
            label="Sponsor Logo"
          />

          <ModalActions onCancel={close} isPending={createSponsor.isPending || updateSponsor.isPending} isEditing={!!modal.editing} />
        </form>
      </AdminModal>
    </div>
  );
}

function LoadingRows() {
  return <div className="grid grid-cols-3 gap-4">{[...Array(6)].map((_, i) => <div key={i} className="h-28 rounded-xl bg-white/5 animate-pulse" />)}</div>;
}
function RowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return <div className="flex items-center gap-1 shrink-0"><button onClick={onEdit} className="text-xs px-2 py-1 rounded font-mono text-[#0057FF] border border-[#0057FF]/30 hover:bg-[#0057FF]/10 transition-colors">Edit</button><button onClick={onDelete} className="text-xs px-2 py-1 rounded font-mono text-red-400 border border-red-400/30 hover:bg-red-400/10 transition-colors">Del</button></div>;
}
function ModalActions({ onCancel, isPending, isEditing }: { onCancel: () => void; isPending: boolean; isEditing: boolean }) {
  return <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-sm font-mono text-gray-400 hover:text-white border border-white/10 hover:border-white/20 transition-colors">Cancel</button><button type="submit" disabled={isPending} className="px-5 py-2 rounded-lg text-sm font-mono font-bold text-white disabled:opacity-50" style={{ background: "linear-gradient(135deg, #0057FF, #00C6FF)" }}>{isPending ? "Saving..." : isEditing ? "Save Changes" : "Create"}</button></div>;
}
