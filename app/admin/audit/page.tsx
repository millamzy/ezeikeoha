import { ShieldCheck, Lock, Clock, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AUDIT_LOGS } from "@/lib/admin-data";

const RBAC_ROLES = [
  {
    role: "SUPER_ADMIN",
    title: "Super Administrator (Executive Council)",
    permissions: [
      "Full system oversight across all 4 family branches",
      "Approve or revoke Branch & Secretariat Admin accounts",
      "Authorize public events, announcements, and financial audits",
      "Access full AuditLog & governance compliance records",
    ],
  },
  {
    role: "BRANCH_ADMIN",
    title: "Branch Administrator (Branch Secretariat)",
    permissions: [
      "Manage member verifications within assigned branch",
      "Coordinate branch-level welfare & meeting attendance",
      "Submit lineage updates for Central Secretariat review",
    ],
  },
  {
    role: "SECRETARIAT_ADMIN",
    title: "General Secretariat (Records & Welfare)",
    permissions: [
      "Manage public ContactInquiry inbox and dispatches",
      "Prepare draft events and announcements for approval",
      "Maintain archival heritage and oral history records",
    ],
  },
];

export default function AdminAuditPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
          Audit Trail &amp; RBAC Governance
        </h2>
        <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
          Role-Based Access Control matrix for the three administrative roles and security activity log.
        </p>
      </div>

      {/* 3 Administrative Roles Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {RBAC_ROLES.map((item) => (
          <Card key={item.role} className="border-sand-border bg-white">
            <CardHeader className="p-6 pb-3 border-b border-sand-border/70">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="gold" className="text-[10px] font-bold">
                  {item.role}
                </Badge>
                <Lock className="w-4 h-4 text-gold-dark" />
              </div>
              <CardTitle className="text-lg font-bold text-forest">
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-2.5">
              {item.permissions.map((perm, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-xs text-charcoal/85">
                  <CheckCircle2 className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
                  <span>{perm}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Audit Log Table */}
      <Card className="border-sand-border bg-white overflow-hidden">
        <CardHeader className="p-6 pb-4 border-b border-sand-border/70">
          <CardTitle className="text-xl font-bold text-forest flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-gold-dark" />
            <span>Administrative Audit Log</span>
          </CardTitle>
          <CardDescription className="text-xs">
            Immutable governance activity trail prepared for PostgreSQL AuditLog persistence.
          </CardDescription>
        </CardHeader>

        <div className="divide-y divide-sand-border/70">
          {AUDIT_LOGS.map((log) => (
            <div
              key={log.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-sand-light/50 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs text-charcoal-muted">{log.id}</span>
                  <Badge
                    variant={log.severity === "SECURITY" ? "gold" : "sand"}
                    className="text-[10px]"
                  >
                    {log.severity}
                  </Badge>
                  <span className="text-sm font-bold text-forest">{log.action}</span>
                </div>
                <p className="text-xs text-charcoal/80">{log.target}</p>
                <p className="text-[11px] font-semibold text-gold-dark">
                  Actor: {log.actor} • Role: {log.role}
                </p>
              </div>
              <div className="text-xs text-charcoal-muted flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1.5 text-gold-dark" />
                <span>{log.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
