interface TabHeaderProps {
  title: string;
  count: number;
  onAdd: () => void;
  addLabel: string;
}

export function TabHeader({ title, count, onAdd, addLabel }: TabHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-xl font-black font-['Orbitron'] text-white">{title}</h2>
        <p className="text-xs text-gray-500 font-mono mt-0.5">{count} record{count !== 1 ? "s" : ""}</p>
      </div>
      <button
        onClick={onAdd}
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono font-bold text-white transition-all hover:scale-105"
        style={{ background: "linear-gradient(135deg, #0057FF, #00C6FF)" }}
      >
        <span className="text-lg leading-none">+</span>
        {addLabel}
      </button>
    </div>
  );
}
