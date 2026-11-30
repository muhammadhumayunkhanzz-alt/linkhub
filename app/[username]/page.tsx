import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

type Props = {
  params: Promise<{ username: string }>;
};

async function ProfileContent({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const cleanUser = username.toLowerCase().trim();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return (
      <div style={{ maxWidth: "28rem", margin: "0 auto", background: "#fff", border: "1px solid #e5e7eb", borderRadius: "1.25rem", padding: "2rem", textAlign: "center" }}>
        <h1>@{cleanUser}</h1>
        <p style={{ marginTop: "0.75rem", color: "#555" }}>
          Missing Supabase environment variables in Vercel. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, then redeploy.
        </p>
        <Link href="/" style={{ display: "inline-block", marginTop: "1.25rem", color: "#7c3aed", fontWeight: 600 }}>
          ← Back to LinkHub
        </Link>
      </div>
    );
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, username, full_name, bio")
    .eq("username", cleanUser)
    .maybeSingle();

  if (!profile) {
    notFound();
  }

  const { data: links } = await supabase
    .from("links")
    .select("id, title, url")
    .eq("user_id", profile.id);

  return (
    <div style={{ maxWidth: "28rem", margin: "0 auto", background: "#fff", border: "1px solid #e5e7eb", borderRadius: "1.25rem", padding: "2rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
        {profile.full_name || `@${profile.username}`}
      </h1>
      <p style={{ color: "#6b7280", fontSize: "0.9rem", marginTop: "0.25rem" }}>
        linkhubbb.vercel.app/{profile.username}
      </p>
      {profile.bio && (
        <p style={{ marginTop: "1rem", fontSize: "0.95rem", color: "#374151" }}>
          {profile.bio}
        </p>
      )}

      <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
        {links && links.length > 0 ? (
          links.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                padding: "0.75rem 1rem",
                borderRadius: "0.75rem",
                border: "1px solid #ddd6fe",
                background: "#f5f3ff",
                color: "#4c1d95",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              {item.title}
            </a>
          ))
        ) : (
          <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>
            No links added yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default function UserProfilePage({ params }: Props) {
  return (
    <main style={{ minHeight: "100vh", padding: "3rem 1.5rem", background: "#fafafa", fontFamily: "system-ui, sans-serif" }}>
      <Suspense
        fallback={
          <div style={{ maxWidth: "28rem", margin: "0 auto", background: "#fff", border: "1px solid #e5e7eb", borderRadius: "1.25rem", padding: "2rem", textAlign: "center", color: "#6b7280" }}>
            Loading profile...
          </div>
        }
      >
        <ProfileContent params={params} />
      </Suspense>
    </main>
  );
}