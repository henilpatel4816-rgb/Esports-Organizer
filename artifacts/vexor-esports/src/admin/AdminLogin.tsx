import { useState } from "react";
import { motion } from "framer-motion";
import { useAdminLogin } from "@workspace/api-client-react";
import { useAdmin } from "./AdminContext";

export function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAdmin();
  const { mutate, isPending } = useAdminLogin({
    mutation: {
      onSuccess(data) {
        if (data.success && data.token) {
          login(data.token);
        } else {
          setError(data.message ?? "Login failed");
        }
      },
      onError() {
        setError("Invalid password. Try: vexoradmin2025");
      },
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    mutate({ data: { password } });
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="glass-card rounded-2xl p-8 w-full max-w-md relative z-10"
        style={{ border: "1px solid #0057FF30" }}
      >
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4"
            style={{ background: "linear-gradient(135deg, #0057FF, #00C6FF)" }}
          >
            <span className="text-2xl font-black font-['Orbitron'] text-white">V</span>
          </div>
          <h1 className="text-2xl font-black font-['Orbitron'] text-white glow-text">
            ADMIN PANEL
          </h1>
          <p className="text-gray-500 text-sm mt-2 font-mono">Vexor Esports Command Center</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-gray-400 font-mono uppercase tracking-widest block mb-2">
              Admin Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#0057FF] transition-colors font-mono"
              required
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm font-mono bg-red-400/10 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 rounded-lg font-bold font-['Orbitron'] text-sm tracking-widest uppercase transition-all duration-200 disabled:opacity-50"
            style={{
              background: "linear-gradient(135deg, #0057FF, #00C6FF)",
              color: "#fff",
            }}
          >
            {isPending ? "AUTHENTICATING..." : "ENTER COMMAND CENTER"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-600 mt-6 font-mono">
          Default password: vexoradmin2025
        </p>
      </motion.div>
    </div>
  );
}
