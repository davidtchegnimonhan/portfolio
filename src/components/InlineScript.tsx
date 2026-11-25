"use client";

export default function InlineScript({ html, nonce }: { html: string; nonce?: string }) {
  return (
    <script
      id="theme-init"
      nonce={nonce}
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
