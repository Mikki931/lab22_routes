export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ background: "#16a8af", padding: "40px" }}>
      <h2>Client Layout</h2>
      {children}
    </div>
  );
}
