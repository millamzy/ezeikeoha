import type { Metadata } from "next";
import { BranchAdminShell } from "@/components/admin/branch-admin-shell";

export const metadata: Metadata = {
  title: "Branch Administrator Dashboard | Ezeikeoha Ndefo Family",
  description:
    "Branch Secretariat portal for managing branch lineage records, member verification, and welfare compliance.",
};

export default function BranchAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <BranchAdminShell>{children}</BranchAdminShell>;
}
