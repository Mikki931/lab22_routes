export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ background: "#1e293b", color: "white", padding: "40px" }}>
      <h2>Admin Panel</h2>
      {children}
    </div>
  );
}
