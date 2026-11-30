"use client";

import React, { useEffect, useState } from "react";

const LOGO_SRC =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAIAAAAiOjnJAAAWfmNhQlgAABZ+anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAFlhqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOmVlZmZlYTYxLWI1NmMtNDJkMi1hNzM3LTI5MDQ5ZWM4NWIyMgAAAAOTanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuGp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNoI5exqAUtxV3/UaHCFz9eegAAAGxjYm9yo2lkYzpmb3JtYXRpaW1hZ2UvcG5namluc3RhbmNlSUR4LHhtcDppaWQ6NGFlN2E0MjAtYjdmMC00NGU5LTk4NTQtNmVlZDAzMWU4YjEybHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaGAI0dx73kOt6gqKfbyTAwsAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIAkuP9z/fairfvv/Itb169EazEezfC5piOTeQzPSrYXRpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2hPu3mez3voKUrLY+woupqCAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTQAAAAAAAAAAAAAAAABkaGFzaFggXX6Vfwzg5NMzQTvK8imVKEevTI4acwdu4Gi/7K3huCNkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQYIWZsZW5ndGgZFooAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTplZWZmZWE2MS1iNTZjLTQyZDItYTczNy0yOTA0OWVjODViMjIvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDozYjU3MzgyMy1kMjFjLTRiYTEtYmMzMy1lMTI1ODE1NjVmYThyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggCS4/3P99qKt++/8i1vXr0RrMR7N8LmmI5N5DM9KthdGiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIMaTg3B0V0i/uBphK/Yz6o0DIJ++uyektTJkPugXfmTjomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIDi8Ridlp1cuKDhja6gHLIvyzLhX7euQsSKCil79dcf8dGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2WEB9UlsrN94UKdPpYgpBDbRqV74F+gj/UzWzwGfImNgy+8awU83UCppBh+rnIQFHB/jMo8dTrt+MT+7Y/wQxeZKF5pMVagAAAl9JREFUeNrt3EGSwjAMRUHf/9Jmx4oqCic4+nL3CTTWqwGSwJjwB8MRICyEhbBAWAgLYYGwEBbCAmEhLIQFwkJYCAuEhbAQFggLYSEsEBbCQlggLISFsEBYCAthgbAQFsICYSEshAXCQlgIC4SFsBAWCAthISwQFsJCWCAshIWwQFgIC2GBsBAWwgJhISyEBcJCWAgLhIWwEBYIC2EhLBAWwkJYICyEhbBAWAhr7Q8bw5zCWlzJFeYU1m1L2ra8lDmPDmvs1X5OYe1e1fLaUuYU1pOr+mltKXMKq8qqvq4tZU5hVVzVx7WlzCmsgG29d5Yyp7AyVpXo6LCsv2tbQ1XaahWW90Pb5hSWq+S1TikvLPf10g+tYlg1TyflpSelrYywUl6gneFjYWW8P0h5H1N4yNJhpVwKMaewzHl8WCm3BObThCUsYakq6xmVgp9bHYH/WMIyp7B82vKp0EGY86ywXHnPPUz3Cq/O5l5hcFiebih+eiXCmp7Hyj+0omFNT5AmnNK5YXnmXVjP/9vwLZ1TwtJW16qmb0Krqm1YQXlNv90QF9b0azONqpp+H2t5VZIKC6vU2trMKawqa2s5p7DOvUreIKmYsE67r5cbU3BYNy7PnMJaXKc5hYWwQFgIC2GBsBAWwgJhISyEBcJCWAgLhIWwEBYIC2EhLBAWwkJYICyEhbBAWAgLYYGwEBbCAmEhLIQFwkJYCAthOQKEhbAQFggLYSEsEBbCQlggLISFsEBYCAthgbAQFsICYSEshAXCQlgIC4SFsBAWCAthISwQFsJCWCAshIWwQFgIi75ekbaW6QiDbagAAAAASUVORK5CYII=";

export default function HomePage() {
  const [progress, setProgress] = useState(0);
  const [loaderDone, setLoaderDone] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);
  const [ready, setReady] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [clockText, setClockText] = useState("Local time");

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const eio = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

    let t0: number | null = null;
    let rafId = 0;
    let outTimer: ReturnType<typeof setTimeout> | undefined;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;

    const step = (ts: number) => {
      if (t0 === null) t0 = ts;
      const k = Math.min((ts - t0) / 1400, 1);
      const p = Math.round(eio(k) * 100);
      setProgress(p);

      if (k < 1) {
        rafId = requestAnimationFrame(step);
        return;
      }

      setLoaderDone(true);
      outTimer = setTimeout(() => {
        setLoaderGone(true);
        setReady(true);
      }, 800);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      if (outTimer) clearTimeout(outTimer);
      if (removeTimer) clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    const locked = !ready || navOpen || modalOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ready, navOpen, modalOpen]);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const h = d.getHours();
      const str =
        (h % 12 || 12) +
        ":" +
        String(d.getMinutes()).padStart(2, "0") +
        (h < 12 ? "am" : "pm");
      setClockText("Local time — " + str);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const els = [...document.querySelectorAll<HTMLElement>(".rv:not(.hero-rv)")];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ready]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setNavOpen(false);
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const resetModal = () => {
    setSubmitted(false);
    setSubmitting(false);
    setErrorMsg("");
    setUsername("");
    setEmail("");
    setPassword("");
  };

  const openModalWithMessage = (msg = "") => {
    setNavOpen(false);
    setSubmitted(false);
    setErrorMsg(msg);
    setModalOpen(true);
  };

  const closeOverlays = () => {
    setNavOpen(false);
    setModalOpen(false);
    setTimeout(resetModal, 350);
  };

  const handleNavGo = (target: string) => {
    if (target === "modal") {
      openModalWithMessage("");
      return;
    }
    setNavOpen(false);
    setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const cleanUsername = username.toLowerCase().replace(/[^a-z0-9_]/g, "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const u = username.trim().toLowerCase();
    const em = email.trim();
    const pw = password;

    if (!/^[a-z0-9_]{3,20}$/.test(u)) {
      setErrorMsg(
        "Username must be 3–20 characters using only letters, numbers and underscores."
      );
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (pw.length < 8) {
      setErrorMsg("Password must be at least 8 characters.");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <>
      <style jsx global>{`
        *,
        *::before,
        *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        html {
          font-size: 16px;
          -webkit-font-smoothing: antialiased;
          scroll-behavior: smooth;
        }
        body {
          background: #fff;
          color: #111;
          font-family: "Inter", system-ui, -apple-system, sans-serif;
          overflow-x: hidden;
        }
        a {
          color: inherit;
          text-decoration: none;
        }
        button {
          font: inherit;
          color: inherit;
          background: none;
          border: none;
          cursor: pointer;
        }
        ul {
          list-style: none;
        }
        img,
        svg {
          display: block;
        }
        input,
        textarea {
          font: inherit;
        }
        :focus-visible {
          outline: 2px solid #7c3aed;
          outline-offset: 2px;
        }
        :root {
          --accent: #7c3aed;
          --a1: #8b5cf6;
          --a2: #5b21b6;
          --surface: #f5f3ff;
          --line: #e5e7eb;
          --muted: #6b7280;
          --ink: #0d0d12;
        }

        .wrap {
          max-width: 68rem;
          margin-inline: auto;
          padding-inline: 1.5rem;
        }

        #loader {
          position: fixed;
          inset: 0;
          z-index: 200;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          background: #0d0d12;
          color: #fff;
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        }
        #loader.out {
          transform: translateY(-100%);
        }
        #loader.out .lc {
          opacity: 0;
          transform: translateY(-10px);
          transition: all 0.4s;
        }
        .lc {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          text-align: center;
        }
        .lbrand {
          display: flex;
          align-items: center;
          gap: 0.625rem;
          font-size: 1.375rem;
          font-weight: 700;
        }
        .lbrand .logo {
          width: 2rem;
          height: 2rem;
          background: #fff;
          border-radius: 0.4rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lbrand .logo img {
          width: 1.5rem;
          height: 1.5rem;
        }
        .lsub {
          font-size: 0.8125rem;
          color: rgba(255, 255, 255, 0.45);
          max-width: 24ch;
        }
        .lbar {
          width: min(20rem, 70vw);
        }
        .ltrack {
          height: 2px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 9999px;
          overflow: hidden;
        }
        .lfill {
          height: 100%;
          background: #8b5cf6;
          transition: width 0.08s linear;
        }
        .lmeta {
          display: flex;
          justify-content: space-between;
          margin-top: 0.5rem;
          font-size: 0.6875rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: rgba(255, 255, 255, 0.3);
        }
        .lcount {
          color: rgba(255, 255, 255, 0.65);
          font-variant-numeric: tabular-nums;
        }

        header {
          position: fixed;
          inset-inline: 0;
          top: 0;
          z-index: 100;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--line);
          opacity: 0;
          transform: translateY(-8px);
          transition: opacity 0.6s 0.1s, transform 0.6s 0.1s;
        }
        body.ready header {
          opacity: 1;
          transform: none;
        }
        .hbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.875rem 1.5rem;
          max-width: 68rem;
          margin: auto;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: -0.01em;
        }
        .brand .logowrap {
          width: 1.75rem;
          height: 1.75rem;
          background: #111;
          border-radius: 0.375rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .brand .logowrap img {
          width: 1.25rem;
          height: 1.25rem;
          filter: invert(1);
        }
        .hnav {
          display: none;
          gap: 1.75rem;
          font-size: 0.875rem;
          font-weight: 500;
        }
        @media (min-width: 720px) {
          .hnav {
            display: flex;
          }
        }
        .hnav a {
          color: var(--muted);
          transition: color 0.2s;
        }
        .hnav a:hover {
          color: #111;
        }
        .hbtns {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          border-radius: 0.625rem;
          font-size: 0.875rem;
          font-weight: 500;
          padding: 0.5rem 1rem;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
          border: none;
        }
        .ghost {
          color: var(--muted);
        }
        .ghost:hover {
          color: #111;
          background: #f9fafb;
        }
        .primary {
          background: var(--accent);
          color: #fff;
          box-shadow: 0 1px 3px rgba(124, 58, 237, 0.25);
        }
        .primary:hover {
          background: #6d28d9;
          transform: translateY(-1px);
        }
        .outline {
          border: 1.5px solid var(--line);
          color: #111;
          background: transparent;
        }
        .outline:hover {
          border-color: #9ca3af;
          background: #fafafa;
        }
        .menubtn {
          display: flex;
          align-items: center;
          gap: 0.375rem;
          padding: 0.5rem 0.875rem;
          border: 1.5px solid var(--line);
          border-radius: 0.625rem;
          font-size: 0.8125rem;
          font-weight: 500;
          color: var(--muted);
          transition: all 0.2s;
        }
        .menubtn:hover {
          border-color: #9ca3af;
          color: #111;
        }
        .menubtn .menutext {
          display: none;
        }
        @media (min-width: 480px) {
          .menubtn .menutext {
            display: inline;
          }
        }

        .rv {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
            transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: var(--d, 0ms);
        }
        .rv.show {
          opacity: 1;
          transform: none;
        }
        .hero-rv.reveal-now {
          opacity: 1;
          transform: none;
        }

        .hero {
          position: relative;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 7rem 1.5rem 4rem;
          text-align: center;
          background: radial-gradient(ellipse 90% 55% at 50% -10%, #ede9fe 0%, #fff 65%);
        }
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #fff;
          border: 1px solid #ddd6fe;
          border-radius: 9999px;
          padding: 0.375rem 1rem;
          font-size: 0.8125rem;
          font-weight: 500;
          color: #5b21b6;
          margin-bottom: 1.5rem;
        }
        .badge span {
          width: 0.4rem;
          height: 0.4rem;
          border-radius: 50%;
          background: var(--a1);
        }
        .hero h1 {
          font-size: clamp(2.25rem, 5.5vw, 3.5rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1.08;
          max-width: 16ch;
          color: var(--ink);
        }
        .hero h1 em {
          font-style: normal;
          background: linear-gradient(135deg, #7c3aed, #5b21b6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero p {
          margin-top: 1.125rem;
          font-size: 1rem;
          color: var(--muted);
          max-width: 34ch;
          line-height: 1.65;
        }
        .herocta {
          margin-top: 2rem;
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          justify-content: center;
        }
        .btn-lg {
          padding: 0.75rem 1.75rem;
          font-size: 0.9375rem;
          border-radius: 9999px;
        }

        .phone {
          margin-top: 3.5rem;
          width: 100%;
          max-width: 19rem;
          background: #fff;
          border-radius: 1.75rem;
          box-shadow: 0 0 0 1px var(--line), 0 24px 64px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        .phone-top {
          background: linear-gradient(145deg, #7c3aed, #5b21b6);
          padding: 1.75rem 1.25rem 1.25rem;
          text-align: center;
          color: #fff;
        }
        .phone-ava {
          width: 3.25rem;
          height: 3.25rem;
          border-radius: 50%;
          border: 2.5px solid rgba(255, 255, 255, 0.35);
          margin: 0 auto 0.625rem;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .phone-ava img {
          width: 2.5rem;
          height: 2.5rem;
        }
        .phone-top h3 {
          font-size: 0.9375rem;
          font-weight: 600;
        }
        .phone-top p {
          font-size: 0.6875rem;
          opacity: 0.65;
          margin-top: 0.2rem;
        }
        .phone-links {
          padding: 0.875rem 0.875rem 1rem;
        }
        .pl {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.5625rem 0.875rem;
          border-radius: 0.75rem;
          border: 1px solid var(--line);
          font-size: 0.8125rem;
          font-weight: 500;
          margin-bottom: 0.4375rem;
          color: #111;
          transition: all 0.2s;
        }
        .pl:hover {
          border-color: #a78bfa;
          background: var(--surface);
        }
        .pl:last-child {
          margin-bottom: 0;
        }
        .purl {
          text-align: center;
          padding: 0.625rem;
          font-size: 0.6875rem;
          color: var(--muted);
          border-top: 1px solid var(--line);
        }
        .purl strong {
          color: var(--accent);
        }

        .section {
          padding: 5rem 1.5rem;
        }
        @media (min-width: 768px) {
          .section {
            padding: 6.5rem 1.5rem;
          }
        }
        .slabel {
          display: inline-flex;
          align-items: center;
          gap: 0.4375rem;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.09em;
          color: var(--accent);
          margin-bottom: 0.75rem;
        }
        .slabel::before {
          content: "";
          width: 0.3125rem;
          height: 0.3125rem;
          border-radius: 50%;
          background: currentColor;
        }
        .stitle {
          font-size: clamp(1.625rem, 3.5vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          line-height: 1.15;
          color: var(--ink);
        }
        .ssub {
          margin-top: 0.875rem;
          font-size: 0.9375rem;
          color: var(--muted);
          max-width: 40ch;
          line-height: 1.65;
        }

        .steps {
          display: grid;
          gap: 1rem;
          margin-top: 2.5rem;
        }
        @media (min-width: 540px) {
          .steps {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (min-width: 860px) {
          .steps {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .step {
          background: #fafafa;
          border: 1px solid var(--line);
          border-radius: 1.125rem;
          padding: 1.375rem;
        }
        .stepn {
          width: 1.875rem;
          height: 1.875rem;
          border-radius: 50%;
          background: var(--ink);
          color: #fff;
          font-size: 0.75rem;
          font-weight: 700;
          display: grid;
          place-items: center;
          margin-bottom: 0.875rem;
        }
        .step h3 {
          font-size: 0.9375rem;
          font-weight: 600;
          margin-bottom: 0.3125rem;
        }
        .step p {
          font-size: 0.8125rem;
          color: var(--muted);
          line-height: 1.6;
        }

        .feats {
          display: grid;
          gap: 0.875rem;
          margin-top: 2.5rem;
        }
        @media (min-width: 540px) {
          .feats {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (min-width: 860px) {
          .feats {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .feat {
          background: #fafafa;
          border: 1px solid var(--line);
          border-radius: 1.125rem;
          padding: 1.375rem;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .feat:hover {
          border-color: #c4b5fd;
          box-shadow: 0 2px 16px rgba(124, 58, 237, 0.07);
        }
        .feat-ico {
          width: 2.25rem;
          height: 2.25rem;
          border-radius: 0.625rem;
          background: var(--surface);
          border: 1px solid #ddd6fe;
          display: grid;
          place-items: center;
          font-size: 1rem;
          margin-bottom: 0.875rem;
        }
        .feat h3 {
          font-size: 0.9375rem;
          font-weight: 600;
          margin-bottom: 0.3125rem;
        }
        .feat p {
          font-size: 0.8125rem;
          color: var(--muted);
          line-height: 1.6;
        }

        .pgrid {
          display: grid;
          gap: 1.125rem;
          margin-top: 2.5rem;
          max-width: 44rem;
          margin-inline: auto;
        }
        @media (min-width: 540px) {
          .pgrid {
            grid-template-columns: 1fr 1fr;
          }
        }
        .pcard {
          border: 1.5px solid var(--line);
          border-radius: 1.375rem;
          padding: 1.75rem;
          position: relative;
        }
        .pcard.hot {
          border-color: #a78bfa;
          background: linear-gradient(160deg, #faf9ff, #ede9fe);
        }
        .pbadge {
          position: absolute;
          top: 0.875rem;
          right: 0.875rem;
          background: var(--accent);
          color: #fff;
          font-size: 0.6875rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          border-radius: 9999px;
          padding: 0.25rem 0.75rem;
        }
        .pname {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--muted);
          margin-bottom: 0.625rem;
        }
        .pprice {
          font-size: 2.25rem;
          font-weight: 700;
          letter-spacing: -0.03em;
          color: var(--ink);
        }
        .pprice small {
          font-size: 0.9375rem;
          font-weight: 400;
          color: var(--muted);
        }
        .plist {
          margin: 1.125rem 0 1.375rem;
          display: flex;
          flex-direction: column;
          gap: 0.4375rem;
        }
        .plist li {
          font-size: 0.875rem;
          display: flex;
          gap: 0.5rem;
          line-height: 1.45;
        }
        .plist li::before {
          content: "✓";
          color: var(--accent);
          font-weight: 700;
          flex-shrink: 0;
        }
        .wbtn {
          width: 100%;
          justify-content: center;
          border-radius: 0.75rem;
          padding: 0.625rem 1rem;
        }

        .faqlist {
          max-width: 42rem;
          margin: 2rem auto 0;
        }
        details {
          border-top: 1px solid var(--line);
          padding: 1.125rem 0;
        }
        details:last-child {
          border-bottom: 1px solid var(--line);
        }
        summary {
          cursor: pointer;
          font-size: 0.9375rem;
          font-weight: 600;
          list-style: none;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
        }
        summary::-webkit-details-marker {
          display: none;
        }
        .sico {
          font-size: 1.125rem;
          color: var(--accent);
          flex-shrink: 0;
          line-height: 1;
          transition: transform 0.2s;
          margin-left: 0.75rem;
        }
        details[open] .sico {
          transform: rotate(45deg);
        }
        details p {
          margin-top: 0.625rem;
          font-size: 0.875rem;
          color: var(--muted);
          line-height: 1.65;
        }

        footer {
          background: var(--ink);
          color: #fff;
          border-radius: 1.5rem 1.5rem 0 0;
          margin-top: 2rem;
        }
        .finner {
          padding: 3rem 1.5rem 2rem;
          max-width: 68rem;
          margin: auto;
        }
        .ftop {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          padding-bottom: 2.25rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        @media (min-width: 640px) {
          .ftop {
            flex-direction: row;
            align-items: flex-end;
            justify-content: space-between;
          }
        }
        .fbrand .brand {
          color: #fff;
          margin-bottom: 0.5rem;
        }
        .fbrand .logowrap {
          background: #fff;
        }
        .fbrand .logowrap img {
          filter: invert(0);
        }
        .fbrand p {
          font-size: 0.8125rem;
          color: rgba(255, 255, 255, 0.4);
          max-width: 22ch;
          line-height: 1.65;
        }
        .fcols {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          padding-top: 2.25rem;
        }
        @media (min-width: 540px) {
          .fcols {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .fcol h4 {
          font-size: 0.6875rem;
          text-transform: uppercase;
          letter-spacing: 0.09em;
          color: rgba(255, 255, 255, 0.3);
          margin-bottom: 0.875rem;
          font-weight: 600;
        }
        .fcol li {
          margin-bottom: 0.4375rem;
        }
        .fcol a {
          font-size: 0.8125rem;
          color: rgba(255, 255, 255, 0.5);
          transition: color 0.2s;
        }
        .fcol a:hover {
          color: #fff;
        }
        .fbar {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding-top: 1.75rem;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.3);
        }
        @media (min-width: 540px) {
          .fbar {
            flex-direction: row;
            justify-content: space-between;
          }
        }
        .fbar a {
          color: inherit;
          transition: color 0.2s;
        }
        .fbar a:hover {
          color: rgba(255, 255, 255, 0.65);
        }

        #nav {
          position: fixed;
          inset: 0;
          z-index: 150;
          background: var(--ink);
          color: #fff;
          display: flex;
          flex-direction: column;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.25s;
        }
        #nav.on {
          opacity: 1;
          pointer-events: auto;
        }
        .ntop {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
        }
        .nlinks {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 2rem 1.5rem;
          gap: 0.125rem;
        }
        .nlink {
          display: flex;
          align-items: center;
          gap: 0.875rem;
          padding: 0.5rem 0;
          font-size: clamp(1.75rem, 5vw, 2.75rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          color: rgba(255, 255, 255, 0.45);
          transition: color 0.25s;
          text-align: left;
        }
        .nlink:hover {
          color: #fff;
        }
        .nlink small {
          font-size: 0.875rem;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.2);
          flex-shrink: 0;
        }
        .nbot {
          padding: 1.25rem 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8125rem;
        }
        .nbot span {
          color: rgba(255, 255, 255, 0.3);
        }
        .nbot button {
          color: rgba(255, 255, 255, 0.55);
          font-weight: 500;
          transition: color 0.2s;
        }
        .nbot button:hover {
          color: #fff;
        }
        .closebtn {
          display: flex;
          align-items: center;
          gap: 0.375rem;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 0.625rem;
          padding: 0.5rem 1rem;
          font-size: 0.8125rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.6);
          transition: all 0.2s;
        }
        .closebtn:hover {
          border-color: rgba(255, 255, 255, 0.35);
          color: #fff;
        }

        #md {
          position: fixed;
          inset: 0;
          z-index: 160;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(6px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.25s;
        }
        @media (min-width: 540px) {
          #md {
            align-items: center;
          }
        }
        #md.on {
          opacity: 1;
          pointer-events: auto;
        }
        .mbox {
          position: relative;
          width: 100%;
          max-width: 28rem;
          background: #fff;
          border-radius: 1.5rem;
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.18);
          padding: 1.75rem;
          transform: translateY(20px);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        #md.on .mbox {
          transform: none;
        }
        .mclosebtn {
          position: absolute;
          right: 0.875rem;
          top: 0.875rem;
          width: 1.875rem;
          height: 1.875rem;
          border-radius: 50%;
          background: #f3f4f6;
          color: #6b7280;
          display: grid;
          place-items: center;
          font-size: 0.8125rem;
          transition: all 0.2s;
        }
        .mclosebtn:hover {
          background: #e5e7eb;
          color: #111;
        }
        .mlabel {
          display: inline-flex;
          align-items: center;
          gap: 0.375rem;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--accent);
          text-transform: uppercase;
          letter-spacing: 0.07em;
          margin-bottom: 0.5rem;
        }
        .mlabel::before {
          content: "";
          width: 0.3125rem;
          height: 0.3125rem;
          border-radius: 50%;
          background: currentColor;
        }
        .mbox h2 {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-bottom: 1.125rem;
        }
        .field {
          margin-bottom: 0.75rem;
        }
        .field label {
          display: block;
          font-size: 0.6875rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.07em;
          color: var(--muted);
          margin-bottom: 0.3125rem;
        }
        .field input {
          width: 100%;
          border: 1.5px solid var(--line);
          border-radius: 0.6875rem;
          padding: 0.5625rem 0.875rem;
          font-size: 0.875rem;
          outline: none;
          transition: border-color 0.2s;
          background: #fff;
          color: #111;
        }
        .field input:focus {
          border-color: var(--accent);
        }
        .field .hint {
          font-size: 0.6875rem;
          color: var(--muted);
          margin-top: 0.25rem;
        }
        .mfoot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-top: 1rem;
        }
        .mfoot span {
          font-size: 0.6875rem;
          color: var(--muted);
        }
        .errmsg {
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 0.625rem;
          padding: 0.625rem 0.875rem;
          font-size: 0.8125rem;
          color: #b91c1c;
          margin-bottom: 0.75rem;
          line-height: 1.45;
        }
        .okstate {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 1.25rem 0;
          gap: 0.75rem;
        }
        .okico {
          width: 3.25rem;
          height: 3.25rem;
          border-radius: 50%;
          background: var(--ink);
          color: #8b5cf6;
          display: grid;
          place-items: center;
          font-size: 1.375rem;
          margin: 0 auto;
        }
        .okstate h2 {
          font-size: 1.125rem;
          font-weight: 700;
        }
        .okstate p {
          font-size: 0.875rem;
          color: var(--muted);
          max-width: 26ch;
          line-height: 1.5;
        }
      `}</style>

      {!loaderGone && (
        <div id="loader" className={loaderDone ? "out" : ""}>
          <div className="lc">
            <div className="lbrand">
              <div className="logo">
                <img src={LOGO_SRC} alt="LinkHub logo" width={24} height={24} />
              </div>
              LinkHub
            </div>
            <p className="lsub">Everything you share. One beautiful link.</p>
          </div>
          <div className="lbar">
            <div className="ltrack">
              <div className="lfill" style={{ width: `${progress}%` }} />
            </div>
            <div className="lmeta">
              <span>Loading</span>
              <span className="lcount">{String(progress).padStart(3, "0")}</span>
            </div>
          </div>
        </div>
      )}

      <header>
        <div className="hbar">
          <a
            href="#home"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <div className="logowrap">
              <img src={LOGO_SRC} alt="" width={20} height={20} />
            </div>
            LinkHub
          </a>
          <nav className="hnav">
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="hbtns">
            <button
              type="button"
              className="btn ghost"
              onClick={() =>
                openModalWithMessage(
                  "Log in is part of the full app — connect Supabase auth to sign in."
                )
              }
            >
              Log in
            </button>
            <button
              type="button"
              className="btn primary"
              onClick={() => openModalWithMessage("")}
            >
              Get started free
            </button>
            <button
              type="button"
              className="menubtn"
              onClick={() => setNavOpen(true)}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              <span className="menutext">Menu</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div
            className={`rv hero-rv ${ready ? "reveal-now" : ""}`}
            style={{ "--d": "100ms" } as React.CSSProperties}
          >
            <div className="badge">
              <span />
              Free forever plan — no credit card needed
            </div>
          </div>
          <h1
            className={`rv hero-rv ${ready ? "reveal-now" : ""}`}
            style={{ "--d": "220ms" } as React.CSSProperties}
          >
            Everything you share.
            <br />
            <em>One beautiful link.</em>
          </h1>
          <p
            className={`rv hero-rv ${ready ? "reveal-now" : ""}`}
            style={{ "--d": "340ms" } as React.CSSProperties}
          >
            Bring all your important links together in one beautiful page. Create
            your LinkHub and share it everywhere.
          </p>
          <div
            className={`herocta rv hero-rv ${ready ? "reveal-now" : ""}`}
            style={{ "--d": "460ms" } as React.CSSProperties}
          >
            <button
              type="button"
              className="btn primary btn-lg"
              onClick={() => openModalWithMessage("")}
            >
              Get started — it&apos;s free
            </button>
            <a href="#how" className="btn outline btn-lg">
              See how it works
            </a>
          </div>
          <div
            className={`phone rv hero-rv ${ready ? "reveal-now" : ""}`}
            style={{ "--d": "600ms" } as React.CSSProperties}
            aria-hidden="true"
          >
            <div className="phone-top">
              <div className="phone-ava">
                <img src={LOGO_SRC} alt="" width={40} height={40} />
              </div>
              <h3>Your Name</h3>
              <p>Creator · linkhubbb.vercel.app/you</p>
            </div>
            <div className="phone-links">
              <div className="pl">🎥 My latest video</div>
              <div className="pl">📸 Follow on Instagram</div>
              <div className="pl">🛒 Shop my products</div>
              <div className="pl">📩 Book a session</div>
            </div>
            <p className="purl">
              linkhubbb.vercel.app/<strong>yourname</strong>
            </p>
            <div style={{ height: ".5rem" }} />
          </div>
        </section>

        <section className="section" id="how" style={{ background: "#fafafa" }}>
          <div className="wrap" style={{ textAlign: "center" }}>
            <div className="slabel rv">How it works</div>
            <h2 className="stitle rv" style={{ "--d": "80ms" } as React.CSSProperties}>
              Live in about two minutes
            </h2>
            <p
              className="ssub rv"
              style={{ "--d": "160ms", marginInline: "auto" } as React.CSSProperties}
            >
              No technical skills needed.
            </p>
            <div className="steps">
              <div className="step rv">
                <div className="stepn">1</div>
                <h3>Create your account</h3>
                <p>
                  Sign up with your email and choose a username. Your page lives at{" "}
                  <strong>linkhubbb.vercel.app/you</strong>.
                </p>
              </div>
              <div className="step rv" style={{ "--d": "70ms" } as React.CSSProperties}>
                <div className="stepn">2</div>
                <h3>Add your links</h3>
                <p>
                  YouTube, Instagram, your shop, your booking page — anything you
                  want people to find.
                </p>
              </div>
              <div className="step rv" style={{ "--d": "140ms" } as React.CSSProperties}>
                <div className="stepn">3</div>
                <h3>Choose a theme</h3>
                <p>Pick a clean theme. Customise colours with Premium.</p>
              </div>
              <div className="step rv" style={{ "--d": "210ms" } as React.CSSProperties}>
                <div className="stepn">4</div>
                <h3>Share one link</h3>
                <p>Put your LinkHub URL in every social media bio. That&apos;s it.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="features">
          <div className="wrap">
            <div className="slabel rv">Features</div>
            <h2 className="stitle rv" style={{ "--d": "80ms" } as React.CSSProperties}>
              Everything you need
            </h2>
            <div className="feats">
              <div className="feat rv">
                <div className="feat-ico">🔗</div>
                <h3>Unlimited links</h3>
                <p>
                  Add as many links as you need on Premium. Toggle any link on or
                  off instantly.
                </p>
              </div>
              <div className="feat rv" style={{ "--d": "60ms" } as React.CSSProperties}>
                <div className="feat-ico">🎨</div>
                <h3>Beautiful themes</h3>
                <p>Handcrafted themes. Add your profile picture, name and bio.</p>
              </div>
              <div className="feat rv" style={{ "--d": "120ms" } as React.CSSProperties}>
                <div className="feat-ico">📊</div>
                <h3>Real analytics</h3>
                <p>
                  See exactly how many people visit and which links they click —
                  real data, nothing fake.
                </p>
              </div>
              <div className="feat rv" style={{ "--d": "180ms" } as React.CSSProperties}>
                <div className="feat-ico">🌍</div>
                <h3>Your own URL</h3>
                <p>
                  Claim linkhubbb.vercel.app/yourname and share it everywhere.
                </p>
              </div>
              <div className="feat rv" style={{ "--d": "240ms" } as React.CSSProperties}>
                <div className="feat-ico">📱</div>
                <h3>Mobile-first</h3>
                <p>
                  Your page looks perfect on every phone. Most visitors come from
                  social media.
                </p>
              </div>
              <div className="feat rv" style={{ "--d": "300ms" } as React.CSSProperties}>
                <div className="feat-ico">🚫</div>
                <h3>Remove branding</h3>
                <p>Hide the LinkHub badge on Premium for a fully clean page.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="pricing" style={{ background: "#fafafa" }}>
          <div className="wrap" style={{ textAlign: "center" }}>
            <div className="slabel rv">Pricing</div>
            <h2 className="stitle rv" style={{ "--d": "80ms" } as React.CSSProperties}>
              Start free. Upgrade when you&apos;re ready.
            </h2>
            <p
              className="ssub rv"
              style={{ "--d": "160ms", marginInline: "auto" } as React.CSSProperties}
            >
              No credit card to get started. Cancel Premium any time.
            </p>
            <div className="pgrid">
              <div className="pcard rv">
                <div className="pname">Free</div>
                <div className="pprice">
                  R0 <small>/month</small>
                </div>
                <ul className="plist">
                  <li>1 public profile</li>
                  <li>Up to 5 links</li>
                  <li>Basic themes</li>
                  <li>Basic analytics</li>
                  <li>LinkHub branding shown</li>
                </ul>
                <button
                  type="button"
                  className="btn outline wbtn"
                  onClick={() => openModalWithMessage("")}
                >
                  Get started free
                </button>
              </div>
              <div className="pcard hot rv" style={{ "--d": "100ms" } as React.CSSProperties}>
                <span className="pbadge">Most popular</span>
                <div className="pname">Premium</div>
                <div className="pprice">
                  R49 <small>/month</small>
                </div>
                <ul className="plist">
                  <li>Unlimited links</li>
                  <li>All themes + custom colours</li>
                  <li>Remove LinkHub branding</li>
                  <li>Advanced analytics</li>
                  <li>Priority support</li>
                </ul>
                <button
                  type="button"
                  className="btn primary wbtn"
                  onClick={() => openModalWithMessage("")}
                >
                  Go Premium — R49/mo
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap" style={{ textAlign: "center" }}>
            <div className="slabel rv">FAQ</div>
            <h2 className="stitle rv" style={{ "--d": "80ms" } as React.CSSProperties}>
              Common questions
            </h2>
            <div
              className="faqlist rv"
              style={{ "--d": "160ms", textAlign: "left" } as React.CSSProperties}
            >
              <details>
                <summary>
                  How fast can I get started? <span className="sico">+</span>
                </summary>
                <p>
                  Create your account, choose a username and add your links. Most
                  people are live in about two minutes.
                </p>
              </details>
              <details>
                <summary>
                  Is the free plan really free forever? <span className="sico">+</span>
                </summary>
                <p>
                  Yes. R0 per month, forever. You get one profile and up to five
                  links with basic themes and basic analytics.
                </p>
              </details>
              <details>
                <summary>
                  What is linkhubbb.vercel.app/yourname? <span className="sico">+</span>
                </summary>
                <p>
                  That&apos;s your personal public page — the single URL you put in
                  every social bio so people can find all your links.
                </p>
              </details>
              <details>
                <summary>
                  How does Premium billing work? <span className="sico">+</span>
                </summary>
                <p>
                  R49 per month, billed through PayFast. Cancel any time and your
                  page stays live on the free plan.
                </p>
              </details>
              <details>
                <summary>
                  Is my data safe? <span className="sico">+</span>
                </summary>
                <p>
                  Your data is stored on Supabase with row-level security — only
                  you can edit your profile and links. Payments go directly through
                  PayFast; we never store your card details.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="finner">
          <div className="ftop">
            <div className="fbrand">
              <div className="brand" style={{ color: "#fff" }}>
                <div className="logowrap">
                  <img src={LOGO_SRC} alt="" width={20} height={20} />
                </div>
                LinkHub
              </div>
              <p>Everything you share. One beautiful link.</p>
            </div>
            <button
              type="button"
              className="btn primary btn-lg"
              onClick={() => openModalWithMessage("")}
            >
              Start for free
            </button>
          </div>
          <div className="fcols">
            <div className="fcol">
              <h4>Product</h4>
              <ul>
                <li>
                  <a href="#how">How it works</a>
                </li>
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#pricing">Pricing</a>
                </li>
              </ul>
            </div>
            <div className="fcol">
              <h4>Company</h4>
              <ul>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
                <li>
                  <a
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      openModalWithMessage("");
                    }}
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div className="fcol">
              <h4>Legal</h4>
              <ul>
                <li>
                  <a href="#faq">Privacy policy</a>
                </li>
                <li>
                  <a href="#faq">Terms of service</a>
                </li>
              </ul>
            </div>
            <div className="fcol">
              <h4>Built with</h4>
              <ul>
                <li>
                  <a
                    href="https://supabase.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Supabase
                  </a>
                </li>
                <li>
                  <a
                    href="https://vercel.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Vercel
                  </a>
                </li>
                <li>
                  <a
                    href="https://payfast.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    PayFast
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="fbar">
            <span>© 2026 LinkHub. All rights reserved.</span>
            <span>
              <a href="#faq">Privacy</a> · <a href="#faq">Terms</a>
            </span>
          </div>
        </div>
      </footer>

      <div
        id="nav"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={navOpen ? "on" : ""}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeOverlays();
        }}
      >
        <div className="ntop">
          <div className="brand" style={{ color: "#fff" }}>
            <div className="logowrap" style={{ background: "#fff" }}>
              <img src={LOGO_SRC} alt="" width={20} height={20} />
            </div>
            LinkHub
          </div>
          <button type="button" className="closebtn" onClick={closeOverlays}>
            ✕ Close
          </button>
        </div>
        <div className="nlinks">
          <button
            type="button"
            className="nlink"
            onClick={() => handleNavGo("how")}
          >
            <small>01</small>How it works
          </button>
          <button
            type="button"
            className="nlink"
            onClick={() => handleNavGo("features")}
          >
            <small>02</small>Features
          </button>
          <button
            type="button"
            className="nlink"
            onClick={() => handleNavGo("pricing")}
          >
            <small>03</small>Pricing
          </button>
          <button
            type="button"
            className="nlink"
            onClick={() => handleNavGo("faq")}
          >
            <small>04</small>FAQ
          </button>
          <button
            type="button"
            className="nlink"
            onClick={() => handleNavGo("modal")}
          >
            <small>05</small>Get started
          </button>
        </div>
        <div className="nbot">
          <span>{clockText}</span>
          <button type="button" onClick={() => handleNavGo("modal")}>
            Start for free →
          </button>
        </div>
      </div>

      <div
        id="md"
        role="dialog"
        aria-modal="true"
        aria-label="Create account"
        className={modalOpen ? "on" : ""}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeOverlays();
        }}
      >
        <div className="mbox">
          <button
            type="button"
            className="mclosebtn"
            aria-label="Close"
            onClick={closeOverlays}
          >
            ✕
          </button>

          {!submitted ? (
            <div>
              <div className="mlabel">Get started free</div>
              <h2>Create your LinkHub</h2>
              {errorMsg && <div className="errmsg">{errorMsg}</div>}
              <form onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="fu">Username</label>
                  <input
                    id="fu"
                    type="text"
                    placeholder="yourname"
                    required
                    autoComplete="username"
                    spellCheck={false}
                    autoCapitalize="none"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                  <div className="hint">
                    linkhubbb.vercel.app/
                    <strong>{cleanUsername || "yourname"}</strong> &nbsp;·&nbsp;
                    letters, numbers, underscores, 3–20 chars
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="fe">Email</label>
                  <input
                    id="fe"
                    type="email"
                    placeholder="you@email.com"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="fp">Password</label>
                  <input
                    id="fp"
                    type="password"
                    placeholder="At least 8 characters"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="mfoot">
                  <span>No credit card needed</span>
                  <button
                    className="btn primary"
                    type="submit"
                    disabled={submitting}
                    style={{ borderRadius: "9999px" }}
                  >
                    {submitting ? "Creating…" : "Create my page →"}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="okstate">
              <div className="okico">🔗</div>
              <h2>You&apos;re all set!</h2>
              <p>
                Your page will be live at linkhubbb.vercel.app/
                {cleanUsername || "yourname"} once wired to Supabase sign-up.
              </p>
              <button
                type="button"
                className="btn primary"
                onClick={closeOverlays}
                style={{ marginTop: ".25rem" }}
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}