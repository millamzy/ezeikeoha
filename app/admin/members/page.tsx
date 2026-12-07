"use client";

import * as React from "react";
import { Search, CheckCircle2, Clock, ShieldAlert, Users, Plus, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ADMIN_MEMBER_RECORDS, AdminMemberRecord } from "@/lib/admin-data";

const BRANCH_FILTERS = [
  "All",
  "Family Branch A",
  "Family Branch B",
  "Family Branch C",
  "Family Branch D",
] as const;

export default function AdminMembersPage() {
  const [members, setMembers] = React.useState<AdminMemberRecord[]>(ADMIN_MEMBER_RECORDS);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [branchFilter, setBranchFilter] = React.useState<string>("All");
  const [showAddMember, setShowAddMember] = React.useState(false);
  const [newMemberName, setNewMemberName] = React.useState("");
  const [newMemberBranch, setNewMemberBranch] = React.useState<AdminMemberRecord["branch"]>("Family Branch A");

  const filteredMembers = React.useMemo(() => {
    return members.filter((m) => {
      const matchesBranch = branchFilter === "All" || m.branch === branchFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        m.fullName.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q);
      return matchesBranch && matchesSearch;
    });
  }, [members, branchFilter, searchQuery]);

  const updateStatus = (id: string, status: AdminMemberRecord["status"]) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
  };

  const addNewMember = (event: React.FormEvent) => {
    event.preventDefault();
    const name = newMemberName.trim();
    if (!name) return;

    const id = `MEM-${Date.now()}`;
    const branchMap: Record<AdminMemberRecord["branch"], string> = {
      "Family Branch A": "branch-a",
      "Family Branch B": "branch-b",
      "Family Branch C": "branch-c",
      "Family Branch D": "branch-d",
    };

    const member: AdminMemberRecord = {
      id,
      fullName: name,
      branch: newMemberBranch,
      location: "Registry Entry",
      lineageHead: "Family Registry",
      joinedDate: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      status: "PENDING",
    };

    setMembers((previous) => [member, ...previous]);

    const stored = JSON.parse(window.localStorage.getItem("ndefo-family-members") || "[]") as Array<{ id: string; name: string; parentId: string | null; branchId: string; role: string }>;
    const branchId = branchMap[newMemberBranch];
    window.localStorage.setItem("ndefo-family-members", JSON.stringify([
      ...stored,
      { id, name, parentId: `${branchId}-head`, branchId, role: "Family Member" },
    ]));

    setNewMemberName("");
    setShowAddMember(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
            Member Verification &amp; Registry
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Review kinship lineage claims and verify member registrations across all four branches.
          </p>
        </div>
        <Badge variant="gold" className="self-start sm:self-auto text-xs">
          {members.filter((m) => m.status === "VERIFIED").length} / {members.length} Verified (Sample)
        </Badge>
      </div>

      {/* Filters & Search */}
      <Card className="border-sand-border bg-white">
        <CardContent className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-charcoal-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, ID, or location..."
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-sand-light border border-sand-border text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BRANCH_FILTERS.map((branch) => (
              <button
                key={branch}
                type="button"
                onClick={() => setBranchFilter(branch)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  branchFilter === branch
                    ? "bg-forest text-sand-light border-forest"
                    : "bg-sand-light text-charcoal-muted border-sand-border hover:text-forest"
                }`}
              >
                {branch === "All" ? "All Branches" : branch.replace("Family ", "")}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Member Table */}
      <Card className="border-sand-border bg-white overflow-hidden">
        <CardHeader className="p-6 pb-3 border-b border-sand-border/70">
          <CardTitle className="text-lg font-bold text-forest flex items-center space-x-2">
            <Users className="w-4 h-4 text-gold-dark" />
            <span>Kinship Directory Records ({filteredMembers.length})</span>
          </CardTitle>
          <CardDescription className="text-xs">
            Confidential member records are restricted strictly to authenticated administrative roles.
          </CardDescription>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-sand-light border-b border-sand-border text-[11px] uppercase tracking-wider text-charcoal-muted">
                <th className="py-3.5 px-5 font-bold">Member &amp; ID</th>
                <th className="py-3.5 px-5 font-bold">Branch &amp; Lineage</th>
                <th className="py-3.5 px-5 font-bold">Location</th>
                <th className="py-3.5 px-5 font-bold">Status</th>
                <th className="py-3.5 px-5 font-bold text-right">Council Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-border/70 text-sm">
              {filteredMembers.map((member) => (
                <tr key={member.id} className="hover:bg-sand-light/50 transition-colors">
                  <td className="py-4 px-5">
                    <p className="font-semibold text-forest">{member.fullName}</p>
                    <p className="text-xs font-mono text-charcoal-muted">{member.id}</p>
                  </td>
                  <td className="py-4 px-5">
                    <p className="font-medium text-charcoal text-xs">{member.branch}</p>
                    <p className="text-[11px] text-charcoal-muted">{member.lineageHead}</p>
                  </td>
                  <td className="py-4 px-5 text-xs text-charcoal-muted">
                    <p>{member.location}</p>
                    <p className="text-[11px] opacity-75">Submitted {member.joinedDate}</p>
                  </td>
                  <td className="py-4 px-5">
                    <Badge
                      variant={
                        member.status === "VERIFIED"
                          ? "default"
                          : member.status === "PENDING"
                          ? "gold"
                          : "outline"
                      }
                      className="text-[10px]"
                    >
                      {member.status === "VERIFIED" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                      {member.status === "PENDING" && <Clock className="w-3 h-3 mr-1" />}
                      {member.status === "REVIEW" && <ShieldAlert className="w-3 h-3 mr-1" />}
                      {member.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-5 text-right space-x-2">
                    {member.status !== "VERIFIED" ? (
                      <>
                        <Button
                          size="sm"
                          variant="forest"
                          className="h-8 text-xs px-3"
                          onClick={() => updateStatus(member.id, "VERIFIED")}
                        >
                          Verify
                        </Button>
                        {member.status !== "REVIEW" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 text-xs px-3"
                            onClick={() => updateStatus(member.id, "REVIEW")}
                          >
                            Flag Review
                          </Button>
                        )}
                      </>
                    ) : (
                      <span className="text-xs text-emerald-700 font-semibold">
                        Approved
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Member Dialog */}
      {showAddMember && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg max-w-sm w-full p-6">
            <h3 className="text-lg font-semibold text-forest mb-4">Add New Member</h3>
            <form onSubmit={addNewMember} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal-muted mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg bg-sand-light border border-sand-border text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal-muted mb-1">
                  Branch
                </label>
                <select
                  value={newMemberBranch}
                  onChange={(e) => setNewMemberBranch(e.target.value as AdminMemberRecord["branch"])}
                  className="w-full h-10 px-3 rounded-lg bg-sand-light border border-sand-border text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                >
                  <option value="Family Branch A">Family Branch A</option>
                  <option value="Family Branch B">Family Branch B</option>
                  <option value="Family Branch C">Family Branch C</option>
                  <option value="Family Branch D">Family Branch D</option>
                </select>
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="h-10 text-xs px-4"
                  onClick={() => setShowAddMember(false)}
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="forest"
                  className="h-10 text-xs px-4"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Member
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Member Button */}
      <div className="flex justify-end">
        <Button
          variant="gold"
          className="h-10 text-xs px-4"
          onClick={() => setShowAddMember(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Member
        </Button>
      </div>
    </div>
  );
}
