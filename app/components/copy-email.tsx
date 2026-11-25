"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">
      {copied ? "Copied to clipboard" : "Copy email"}
      <span aria-hidden="true">{copied ? "✓" : "⧉"}</span>
    </button>
  );
}
