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
import { ImageUpload } from "../components/ImageUpload";

const GAMES = ["BGMI", "Valorant", "Free Fire", "Pokémon Unite"];

const SOCIAL_PLATFORMS = [
  { key: "twitter", label: "Twitter / X", placeholder: "https://twitter.com/..." },
  { key: "youtube", label: "YouTube", placeholder: "https://youtube.com/@..." },
  { key: "instagram", label: "Instagram", placeholder: "https://instagram.com/..." },
  { key: "tiktok", label: "TikTok", placeholder: "https://tiktok.com/@..." },
  { key: "twitch", label: "Twitch", placeholder: "https://twitch.tv/..." },
  { key: "facebook", label: "Facebook", placeholder: "https://facebook.com/..." },
] as const;

const SOCIAL_ICONS: Record<string, string> = {
  twitter: "𝕏",
  youtube: "▶",
  instagram: "◉",
  tiktok: "♪",
  twitch: "◈",
  facebook: "f",
};

type SocialLinks = { twitter?: string; youtube?: string; instagram?: string; tiktok?: string; twitch?: string; facebook?: string };
type PlayerForm = { name: string; ign: string; role: string; game: string; avatar: string; socialLinks: SocialLinks };

const EMPTY: PlayerForm = { name: "", ign: "", role: "", game: "", avatar: "", socialLinks: {} };

export function PlayersTab() {
  const qc = useQueryClient();
  const { data: players = [], isLoading } = useGetTeam();
  const createPlayer = useCreatePlayer();
  const updatePlayer = useUpdatePlayer();
  const deletePlayer = useDeletePlayer();

  const [modal, setModal] = useState<{ open: boolean; editing: GetTeamResponseItem | null }>({ open: false, editing: null });
  const [form, setForm] = useState<PlayerForm>(EMPTY);

  function openAdd() { setForm(EMPTY); setModal({ open: true, editing: null }); }
  function openEdit(p: GetTeamResponseItem) {
    setForm({ name: p.name, ign: p.ign, role: p.role, game: p.game, avatar: p.avatar, socialLinks: p.socialLinks ?? {} });
    setModal({ open: true, editing: p });
  }
  function close() { setModal({ open: false, editing: null }); }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSocialChange(key: string, val: string) {
    setForm((f) => ({ ...f, socialLinks: { ...f.socialLinks, [key]: val || undefined } }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const invalidate = () => qc.invalidateQueries({ queryKey: getGetTeamQueryKey() });
    if (modal.editing) {
      updatePlayer.mutate({ id: modal.editing.id, data: form }, { onSuccess: () => { invalidate(); close(); } });
    } else {
      createPlayer.mutate({ data: form }, { onSuccess: () => { invalidate(); close(); } });
    }
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this player?")) return;
    deletePlayer.mutate({ id }, { onSuccess: () => qc.invalidateQueries({ queryKey: getGetTeamQueryKey() }) });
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
                {["Photo", "Name", "IGN", "Role", "Game", "Social", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-mono text-gray-400 uppercase tracking-widest whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {players.map((p, i) => {
                const links = p.socialLinks ?? {};
                const activePlatforms = Object.entries(links).filter(([, v]) => !!v);
                return (
                  <tr key={p.id} className="border-b border-white/5 hover:bg-white/3 transition-colors" style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
                    <td className="px-4 py-3">
                      <img src={p.avatar || `https://api.dicebear.com/9.x/adventurer/svg?seed=${p.ign}`} alt={p.name} className="w-10 h-10 rounded-full border border-[#0057FF30] object-cover" />
                    </td>
                    <td className="px-4 py-3 text-white font-medium">{p.name}</td>
                    <td className="px-4 py-3 text-[#0057FF] font-mono">{p.ign}</td>
                    <td className="px-4 py-3 text-gray-300">{p.role}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#0057FF]/10 text-[#0057FF] border border-[#0057FF]/20">{p.game}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {activePlatforms.map(([platform, url]) => (
                          <a key={platform} href={url!} target="_blank" rel="noopener noreferrer" title={platform}
                            className="w-6 h-6 rounded flex items-center justify-center text-xs bg-white/10 hover:bg-[#0057FF]/30 text-white transition-colors">
                            {SOCIAL_ICONS[platform] ?? "●"}
                          </a>
                        ))}
                        {activePlatforms.length === 0 && <span className="text-gray-600 text-xs">—</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <RowActions onEdit={() => openEdit(p)} onDelete={() => handleDelete(p.id)} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <AdminModal open={modal.open} title={modal.editing ? "Edit Player" : "Add Player"} onClose={close}>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Full Name" name="name" value={form.name} onChange={handleChange} placeholder="Arjun Sharma" required />
            <FormField label="IGN" name="ign" value={form.ign} onChange={handleChange} placeholder="VxArjun" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Role" name="role" value={form.role} onChange={handleChange} placeholder="IGL" required />
            <FormField label="Game" name="game" value={form.game} onChange={handleChange} as="select" options={GAMES} required />
          </div>

          <ImageUpload
            value={form.avatar}
            onChange={(url) => setForm((f) => ({ ...f, avatar: url }))}
            label="Player Photo"
          />

          <div className="pt-2">
            <p className="text-xs text-gray-400 font-mono uppercase tracking-widest mb-3">Social Media Links</p>
            <div className="space-y-2">
              {SOCIAL_PLATFORMS.map(({ key, label, placeholder }) => (
                <div key={key} className="flex items-center gap-2">
                  <span className="w-6 text-center text-sm text-gray-400 shrink-0">{SOCIAL_ICONS[key]}</span>
                  <input
                    type="url"
                    value={(form.socialLinks as Record<string, string>)[key] ?? ""}
                    onChange={(e) => handleSocialChange(key, e.target.value)}
                    placeholder={placeholder}
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-[#0057FF] transition-colors font-mono text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          <ModalActions onCancel={close} isPending={createPlayer.isPending || updatePlayer.isPending} isEditing={!!modal.editing} />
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
