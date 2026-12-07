"use client";

import * as React from "react";
import { Mail, CheckCircle2, Archive, Phone, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ADMIN_INQUIRIES, AdminInquiryRecord } from "@/lib/admin-data";

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = React.useState<AdminInquiryRecord[]>(ADMIN_INQUIRIES);
  const [filter, setFilter] = React.useState<"ALL" | "UNREAD" | "REVIEWED" | "ARCHIVED">("ALL");
  const [selectedId, setSelectedId] = React.useState<string>(ADMIN_INQUIRIES[0].id);

  const filtered = inquiries.filter((inq) => filter === "ALL" || inq.status === filter);
  const selected = inquiries.find((i) => i.id === selectedId) ?? filtered[0] ?? null;

  const updateStatus = (id: string, status: AdminInquiryRecord["status"]) => {
    setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
            Secretariat Inquiries Inbox
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Review correspondence submitted via the public Contact form (PostgreSQL ContactInquiry model).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["ALL", "UNREAD", "REVIEWED", "ARCHIVED"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                filter === status
                  ? "bg-forest text-sand-light border-forest"
                  : "bg-white text-charcoal-muted border-sand-border hover:text-forest"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Inquiries List */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.map((inq) => (
            <button
              key={inq.id}
              type="button"
              onClick={() => setSelectedId(inq.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selected?.id === inq.id
                  ? "bg-white border-gold shadow-heritage ring-1 ring-gold/40"
                  : "bg-white/80 border-sand-border hover:border-gold/50"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-forest">{inq.fullName}</span>
                <Badge
                  variant={inq.status === "UNREAD" ? "gold" : "sand"}
                  className="text-[10px]"
                >
                  {inq.status}
                </Badge>
              </div>
              <p className="text-xs font-semibold text-gold-dark line-clamp-1">
                {inq.subject}
              </p>
              <p className="text-xs text-charcoal-muted line-clamp-2 mt-1">
                {inq.message}
              </p>
              <span className="text-[10px] text-charcoal-light mt-2 inline-flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {inq.date}
              </span>
            </button>
          ))}
        </div>

        {/* Selected Inquiry Detail */}
        <div className="lg:col-span-7">
          {selected ? (
            <Card className="border-sand-border bg-white">
              <CardHeader className="p-6 pb-4 border-b border-sand-border">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-charcoal-muted">
                    Ticket: {selected.id}
                  </span>
                  <Badge variant={selected.status === "UNREAD" ? "gold" : "default"}>
                    {selected.status}
                  </Badge>
                </div>
                <CardTitle className="text-xl sm:text-2xl text-forest">
                  {selected.subject}
                </CardTitle>
                <CardDescription className="text-xs pt-1">
                  From <strong className="text-forest">{selected.fullName}</strong> • {selected.date}
                </CardDescription>
              </CardHeader>

              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-sand-light border border-sand-border text-xs">
                  <div className="flex items-center space-x-2 text-charcoal">
                    <Mail className="w-4 h-4 text-gold-dark" />
                    <span>{selected.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-charcoal">
                    <Phone className="w-4 h-4 text-gold-dark" />
                    <span>{selected.phone}</span>
                  </div>
                </div>

                <div className="text-sm text-charcoal leading-relaxed whitespace-pre-line">
                  {selected.message}
                </div>

                <div className="pt-4 border-t border-sand-border flex flex-wrap gap-3">
                  <Button
                    size="sm"
                    variant="forest"
                    onClick={() => updateStatus(selected.id, "REVIEWED")}
                    disabled={selected.status === "REVIEWED"}
                  >
                    <CheckCircle2 className="w-4 h-4 mr-1.5 text-gold-soft" />
                    Mark as Reviewed
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(selected.id, "ARCHIVED")}
                    disabled={selected.status === "ARCHIVED"}
                  >
                    <Archive className="w-4 h-4 mr-1.5" />
                    Archive Dispatch
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-sand-border bg-white p-10 text-center text-sm text-charcoal-muted">
              No inquiries match the selected status filter.
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
