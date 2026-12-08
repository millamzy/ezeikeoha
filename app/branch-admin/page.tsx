"use client";

import * as React from "react";
import Link from "next/link";
import {
  Users,
  GitFork,
  Landmark,
  CheckCircle2,
  Clock,
  Info,
  Send,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COMPLETE_WIVES_GENEALOGY } from "@/lib/genealogy-data";
import { FAMILY_EVENTS } from "@/lib/data";
import { ADMIN_MEMBER_RECORDS, BRANCH_SUMMARY_METRICS } from "@/lib/admin-data";

const WIFE_TO_BRANCH_MAP: Record<string, { branchName: string; summaryId: string }> = {
  "wife-1": { branchName: "Family Branch A", summaryId: "branch-a" },
  "wife-2": { branchName: "Family Branch B", summaryId: "branch-b" },
  "wife-3": { branchName: "Family Branch C", summaryId: "branch-c" },
  "wife-4": { branchName: "Family Branch D", summaryId: "branch-d" },
};

export default function BranchAdminDashboardPage() {
  const [selectedWifeId, setSelectedWifeId] = React.useState<string>("wife-2");
  const [members, setMembers] = React.useState(ADMIN_MEMBER_RECORDS);
  const [updateNote, setUpdateNote] = React.useState("");
  const [submittedNote, setSubmittedNote] = React.useState<string | null>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const branchParam = params.get("branch");
    if (branchParam && WIFE_TO_BRANCH_MAP[branchParam]) {
      setSelectedWifeId(branchParam);
    }
  }, []);

  const activeWife =
    COMPLETE_WIVES_GENEALOGY.find((w) => w.id === selectedWifeId) ??
    COMPLETE_WIVES_GENEALOGY[0];

  const mappedBranch = WIFE_TO_BRANCH_MAP[activeWife.id];
  const branchMetric =
    BRANCH_SUMMARY_METRICS.find((b) => b.branchId === mappedBranch.summaryId) ??
    BRANCH_SUMMARY_METRICS[0];

  const branchMembers = members.filter((m) => m.branch === mappedBranch.branchName);

  const handleVerifyMember = (id: string) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: "VERIFIED" } : m))
    );
  };

  const handleSubmitUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updateNote.trim()) return;
    setSubmittedNote(
      `Lineage update request logged for ${activeWife.wifeTitle} (${
        activeWife.isNameUnknown ? "Name Unknown" : activeWife.wifeName
      }) and queued for Executive Council review.`
    );
    setUpdateNote("");
  };

  return (
    <div className="space-y-8">
      {/* Preview Banner + Branch Switcher */}
      <div className="p-5 rounded-2xl bg-forest-dark text-sand-light border border-gold/40 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-heritage">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-gold-soft">
              Branch Administrator Console — {activeWife.wifeTitle}:{" "}
              {activeWife.isNameUnknown ? "(Name Unknown)" : activeWife.wifeName}
            </p>
            <p className="text-xs text-sand/80">
              Manage branch-level lineage records, member verifications, and welfare compliance. Switch branches below to preview any of the four lineages.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {COMPLETE_WIVES_GENEALOGY.map((wife) => (
            <button
              key={wife.id}
              type="button"
              onClick={() => setSelectedWifeId(wife.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                selectedWifeId === wife.id
                  ? "bg-gold text-forest-dark border-gold"
                  : "bg-forest text-sand-light border-gold/30 hover:border-gold"
              }`}
            >
              {wife.wifeTitle}: {wife.isNameUnknown ? "Unknown" : wife.wifeName}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-sand-border bg-white">
          <CardHeader className="p-5 pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription className="text-xs font-bold uppercase tracking-wider">
              Verified Kin
            </CardDescription>
            <Users className="w-4 h-4 text-gold-dark" />
          </CardHeader>
          <CardContent className="p-5 pt-1">
            <div className="font-serif text-3xl font-bold text-forest">
              {branchMetric.verifiedMembers}
            </div>
            <p className="text-xs text-charcoal-muted mt-1">
              Lead: {branchMetric.branchAdmin}
            </p>
          </CardContent>
        </Card>

        <Card className="border-sand-border bg-white">
          <CardHeader className="p-5 pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription className="text-xs font-bold uppercase tracking-wider">
              Primary Houses
            </CardDescription>
            <GitFork className="w-4 h-4 text-gold-dark" />
          </CardHeader>
          <CardContent className="p-5 pt-1">
            <div className="font-serif text-3xl font-bold text-forest">
              {activeWife.overviewChildren.length}
            </div>
            <p className="text-xs text-charcoal-muted mt-1">
              Documented under {activeWife.wifeTitle}
            </p>
          </CardContent>
        </Card>

        <Card className="border-sand-border bg-white">
          <CardHeader className="p-5 pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription className="text-xs font-bold uppercase tracking-wider">
              Dues Compliance
            </CardDescription>
            <Landmark className="w-4 h-4 text-gold-dark" />
          </CardHeader>
          <CardContent className="p-5 pt-1">
            <div className="font-serif text-3xl font-bold text-forest">
              {branchMetric.contributionRate}%
            </div>
            <p className="text-xs text-charcoal-muted mt-1">
              2026 Welfare &amp; Civic Assessment
            </p>
          </CardContent>
        </Card>

        <Card className="border-sand-border bg-white">
          <CardHeader className="p-5 pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription className="text-xs font-bold uppercase tracking-wider">
              Dec 2026 Events
            </CardDescription>
            <Calendar className="w-4 h-4 text-gold-dark" />
          </CardHeader>
          <CardContent className="p-5 pt-1">
            <div className="font-serif text-3xl font-bold text-forest">
              {FAMILY_EVENTS.length}
            </div>
            <Link
              href="/events"
              className="text-xs text-gold-dark font-semibold mt-1 inline-flex items-center hover:underline"
            >
              <span>View Schedule</span>
              <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Branch Lineages Overview */}
      <Card id="lineages" className="border-sand-border bg-white scroll-mt-24">
        <CardHeader className="p-6 pb-4 border-b border-sand-border flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-forest">
              Documented Lineages — {activeWife.wifeTitle} (
              {activeWife.isNameUnknown ? "Name Unknown" : activeWife.wifeName})
            </CardTitle>
            <CardDescription className="text-xs">
              Primary children and sub-families from the NDEFO FAMILY TREE brochure.
            </CardDescription>
          </div>
          <Link href="/family-branches">
            <Button variant="outline" size="sm" className="text-xs">
              Full Tree View
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeWife.maleLineages.map((node) => (
            <div
              key={node.id}
              className="p-4 rounded-xl bg-[#FEF3C7] border border-[#D97706] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif font-bold text-sm text-[#78350F]">
                  {node.parents}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-[#D97706]/40 text-[#78350F]">
                  {node.sourcePage}
                </span>
              </div>
              {node.children.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {node.children.map((child, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded bg-white border border-sand-border font-medium text-charcoal"
                    >
                      {child}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Member Verification & Update Submission */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Card id="members" className="lg:col-span-7 border-sand-border bg-white scroll-mt-24">
          <CardHeader className="p-6 pb-4 border-b border-sand-border">
            <CardTitle className="text-xl font-bold text-forest">
              Branch Member Verification Queue
            </CardTitle>
            <CardDescription className="text-xs">
              Verify members belonging to {mappedBranch.branchName}.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-3">
            {branchMembers.map((member) => (
              <div
                key={member.id}
                className="p-4 rounded-xl bg-sand-light border border-sand-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-sm text-forest">
                      {member.fullName}
                    </span>
                    <Badge
                      variant={member.status === "VERIFIED" ? "default" : "gold"}
                      className="text-[10px]"
                    >
                      {member.status === "VERIFIED" ? (
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                      ) : (
                        <Clock className="w-3 h-3 mr-1" />
                      )}
                      {member.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-charcoal-muted mt-0.5">
                    {member.location} • {member.lineageHead}
                  </p>
                </div>

                {member.status !== "VERIFIED" ? (
                  <Button
                    size="sm"
                    variant="forest"
                    className="text-xs h-8"
                    onClick={() => handleVerifyMember(member.id)}
                  >
                    Approve Member
                  </Button>
                ) : (
                  <span className="text-xs font-semibold text-emerald-700">
                    Verified
                  </span>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Welfare & Lineage Update Request */}
        <Card id="welfare" className="lg:col-span-5 border-sand-border bg-white scroll-mt-24">
          <CardHeader className="p-6 pb-4 border-b border-sand-border">
            <CardTitle className="text-xl font-bold text-forest">
              Submit Lineage Update to Secretariat
            </CardTitle>
            <CardDescription className="text-xs">
              Report new births, marriages, or corrections for Super Admin approval.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="p-4 rounded-xl bg-sand-light border border-sand-border space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-forest">Branch Dues Progress</span>
                <span className="font-bold text-gold-dark">{branchMetric.contributionRate}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-sand-dark overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-forest to-gold"
                  style={{ width: `${branchMetric.contributionRate}%` }}
                />
              </div>
            </div>

            {submittedNote && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-300 text-xs text-emerald-900">
                {submittedNote}
              </div>
            )}

            <form onSubmit={handleSubmitUpdate} className="space-y-3">
              <textarea
                rows={3}
                value={updateNote}
                onChange={(e) => setUpdateNote(e.target.value)}
                placeholder="Describe the family lineage update, marriage, or new birth to record..."
                className="w-full p-3 rounded-lg bg-sand-light border border-sand-border text-xs focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
              />
              <Button type="submit" variant="forest" size="sm" className="w-full">
                <Send className="w-3.5 h-3.5 mr-1.5 text-gold-soft" />
                <span>Send to Central Secretariat</span>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
