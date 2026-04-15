interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  as?: "input" | "select" | "textarea";
  options?: string[];
}

export function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
  required = false,
  as = "input",
  options = [],
}: FormFieldProps) {
  const baseClass =
    "w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-[#0057FF] transition-colors font-mono text-sm";

  return (
    <div>
      <label className="text-xs text-gray-400 font-mono uppercase tracking-widest block mb-1.5">
        {label}
      </label>
      {as === "select" ? (
        <select name={name} value={value} onChange={onChange} required={required} className={baseClass + " cursor-pointer"}>
          <option value="" disabled>
            Select {label}
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="bg-[#0F0F1A]">
              {o}
            </option>
          ))}
        </select>
      ) : as === "textarea" ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={3}
          className={baseClass + " resize-none"}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={baseClass}
        />
      )}
    </div>
  );
}
