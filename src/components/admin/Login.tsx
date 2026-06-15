"use client";

import { useState } from "react";

export default function Login({ heroImage }: { heroImage?: string }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErr("");
    const r = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pw }),
    });
    if (r.ok) window.location.reload();
    else { setErr("Wrong password."); setLoading(false); }
  };

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-ink px-4 text-bone">
      {heroImage && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-ink/70" />
        </>
      )}
      <form onSubmit={submit} className="relative w-full max-w-sm">
        <div className="font-display text-3xl">TRASHTOPIA<span className="text-acid">*</span></div>
        <p className="mono mb-6 text-xs uppercase tracking-widest text-bone/50">Admin access</p>
        <input
          type="password"
          autoFocus
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          placeholder="Password"
          className="w-full border-2 border-bone bg-transparent px-4 py-3 text-bone outline-none placeholder:text-bone/30 focus:border-acid"
        />
        <button disabled={loading || !pw} className="mt-3 w-full bg-acid py-3 font-display text-lg text-ink disabled:opacity-40">
          {loading ? "…" : "ENTER"}
        </button>
        {err && <p className="mono mt-3 text-xs text-magenta">{err}</p>}
        <a href="/" className="mono mt-6 block text-center text-[10px] uppercase tracking-widest text-bone/40 hover:text-acid">← back to site</a>
      </form>
    </div>
  );
}
