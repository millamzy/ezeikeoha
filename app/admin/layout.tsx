import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";

export const metadata: Metadata = {
  title: "Super Admin Dashboard | Ezeikeoha Ndefo Family",
  description:
    "Executive Council governance portal for member verification, branch coordination, welfare drives, and secretariat inquiries.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
