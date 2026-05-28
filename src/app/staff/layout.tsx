// Eigenes Layout für /staff — überschreibt das Root-Layout (kein Header, kein Footer)
export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
