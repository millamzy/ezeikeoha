import { Landmark, TrendingUp, Users, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CONTRIBUTION_DRIVES, BRANCH_SUMMARY_METRICS } from "@/lib/admin-data";

function formatNaira(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function AdminFinancialsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
          Welfare &amp; Contribution Drives
        </h2>
        <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
          Executive oversight of family development funds, scholarship endowments, and branch dues compliance. Strictly confidential to authenticated administrators.
        </p>
      </div>

      {/* Active Contribution Drives */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {CONTRIBUTION_DRIVES.map((drive) => {
          const pct = Math.round((drive.raisedAmount / drive.targetAmount) * 100);
          return (
            <Card key={drive.id} className="border-sand-border bg-white flex flex-col">
              <CardHeader className="p-6 pb-3">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="gold" className="text-[10px]">
                    {drive.status}
                  </Badge>
                  <span className="text-xs font-mono text-charcoal-muted">{drive.id}</span>
                </div>
                <CardTitle className="text-lg font-bold text-forest leading-snug">
                  {drive.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="p-6 pt-2 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-2xl font-bold text-forest">
                      {formatNaira(drive.raisedAmount)}
                    </span>
                    <span className="text-xs font-bold text-gold-dark">{pct}%</span>
                  </div>
                  <p className="text-xs text-charcoal-muted">
                    Target: {formatNaira(drive.targetAmount)}
                  </p>
                  <div className="w-full h-2.5 rounded-full bg-sand-dark overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-forest to-gold"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-sand-border flex items-center justify-between text-xs text-charcoal-muted">
                  <span className="flex items-center space-x-1">
                    <Users className="w-3.5 h-3.5 text-gold-dark" />
                    <span>{drive.contributorsCount} Contributors</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                    <span>{drive.deadline}</span>
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Branch Compliance Summary */}
      <Card className="border-sand-border bg-white">
        <CardHeader className="p-6 pb-4 border-b border-sand-border/70">
          <CardTitle className="text-xl font-bold text-forest flex items-center space-x-2">
            <Landmark className="w-5 h-5 text-gold-dark" />
            <span>Branch Assessment Compliance</span>
          </CardTitle>
          <CardDescription className="text-xs">
            Prepared for ContributionAssignment &amp; Payment verification models in Phase 2.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {BRANCH_SUMMARY_METRICS.map((branch) => (
            <div
              key={branch.branchId}
              className="p-4 rounded-xl bg-sand-light border border-sand-border space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif font-bold text-forest">{branch.name}</span>
                <span className="text-xs font-bold text-gold-dark flex items-center space-x-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{branch.contributionRate}% Fulfilled</span>
                </span>
              </div>
              <p className="text-xs text-charcoal-muted">
                Branch Financial Liaison: {branch.branchAdmin}
              </p>
              <div className="w-full h-2 rounded-full bg-sand-dark overflow-hidden">
                <div
                  className="h-full rounded-full bg-forest"
                  style={{ width: `${branch.contributionRate}%` }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
