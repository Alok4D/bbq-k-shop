import UserShell from "./_components/UserShell";

export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <UserShell>{children}</UserShell>;
}
