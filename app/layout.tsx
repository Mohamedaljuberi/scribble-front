export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: 16 }}>
          <h1 style={{ fontSize: 20, marginBottom: 8 }}>Doomsday SOP</h1>
          <nav style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            <a href="/">Home</a>
            <a href="/projects">Projects</a>
            <a href="/recordings">Recordings</a>
            <a href="/sops">SOPs</a>
            <a href="/auth/login" style={{ marginLeft: "auto" }}>Login</a>
          </nav>
          {children}
        </div>
      </body>
    </html>
  );
}
