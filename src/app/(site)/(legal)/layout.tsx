
export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="landing-shell">
      <main id="main" className="legal-shell">
        <div className="container">{children}</div>
      </main>
    </div>
  );
}
