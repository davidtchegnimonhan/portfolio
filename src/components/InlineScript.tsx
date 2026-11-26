export default function InlineScript({ html, nonce }: { html: string; nonce?: string }) {
  return <script id="theme-init" nonce={nonce} dangerouslySetInnerHTML={{ __html: html }} />;
}
