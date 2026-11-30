"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function HomePage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    const cleanUser = username.toLowerCase().trim().replace(/[^a-z0-9_-]/g, "");
    if (!cleanUser) {
      setErrorMsg("Enter a valid username.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("profiles").insert({
      username: cleanUser,
      full_name: fullName.trim() || null,
      bio: bio.trim() || null,
    });

    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    router.push(`/${cleanUser}`);
  }

  return (
    <main style={{ minHeight: "100vh", padding: "3rem 1.5rem", fontFamily: "system-ui, sans-serif" }}>
      <form
        onSubmit={handleCreate}
        style={{ maxWidth: "26rem", margin: "0 auto", display: "flex", flexDirection: "column", gap: "0.75rem" }}
      >
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>Create your LinkHub page</h1>
        <input
          type="text"
          placeholder="username (e.g. humayun)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{ padding: "0.65rem 0.85rem", border: "1px solid #ccc", borderRadius: "0.5rem" }}
        />
        <input
          type="text"
          placeholder="Display name (optional)"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          style={{ padding: "0.65rem 0.85rem", border: "1px solid #ccc", borderRadius: "0.5rem" }}
        />
        <input
          type="text"
          placeholder="Short bio (optional)"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          style={{ padding: "0.65rem 0.85rem", border: "1px solid #ccc", borderRadius: "0.5rem" }}
        />
        {errorMsg && <p style={{ color: "#dc2626", fontSize: "0.875rem" }}>{errorMsg}</p>}
        <button
          type="submit"
          disabled={loading}
          style={{ padding: "0.75rem 1rem", borderRadius: "0.5rem", background: "#7c3aed", color: "#fff", fontWeight: 600 }}
        >
          {loading ? "Creating..." : "Create Page"}
        </button>
      </form>
    </main>
  );
}