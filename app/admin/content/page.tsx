"use client";

import * as React from "react";
import { CalendarDays, Bell, Eye, EyeOff } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FAMILY_EVENTS, FAMILY_ANNOUNCEMENTS } from "@/lib/data";

export default function AdminContentPage() {
  const [eventVisibility, setEventVisibility] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(FAMILY_EVENTS.map((e) => [e.id, e.isPublic]))
  );

  const [announcementVisibility, setAnnouncementVisibility] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(FAMILY_ANNOUNCEMENTS.map((a) => [a.id, true]))
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
          Public Content &amp; Events Control
        </h2>
        <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
          Approve which events and Secretariat dispatches appear on the public Ezeikeoha Ndefo website.
        </p>
      </div>

      {/* Events Approval */}
      <Card className="border-sand-border bg-white">
        <CardHeader className="p-6 pb-4 border-b border-sand-border/70">
          <CardTitle className="text-xl font-bold text-forest flex items-center space-x-2">
            <CalendarDays className="w-5 h-5 text-gold-dark" />
            <span>Sanctioned Family Events</span>
          </CardTitle>
          <CardDescription className="text-xs">
            Only approved public events are rendered on the public landing page.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          {FAMILY_EVENTS.map((evt) => {
            const isPublic = eventVisibility[evt.id];
            return (
              <div
                key={evt.id}
                className="p-4 rounded-xl bg-sand-light border border-sand-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-sm text-forest">{evt.title}</span>
                    <Badge variant={isPublic ? "gold" : "outline"} className="text-[10px]">
                      {isPublic ? "Publicly Visible" : "Hidden (Internal)"}
                    </Badge>
                  </div>
                  <p className="text-xs text-charcoal-muted">
                    {evt.date} • {evt.location} • {evt.category}
                  </p>
                </div>

                <Button
                  size="sm"
                  variant={isPublic ? "outline" : "forest"}
                  className="text-xs"
                  onClick={() =>
                    setEventVisibility((prev) => ({ ...prev, [evt.id]: !prev[evt.id] }))
                  }
                >
                  {isPublic ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5 mr-1.5" />
                      Set Internal
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5 mr-1.5" />
                      Approve Public
                    </>
                  )}
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Announcements Approval */}
      <Card className="border-sand-border bg-white">
        <CardHeader className="p-6 pb-4 border-b border-sand-border/70">
          <CardTitle className="text-xl font-bold text-forest flex items-center space-x-2">
            <Bell className="w-5 h-5 text-gold-dark" />
            <span>Official Secretariat Dispatches</span>
          </CardTitle>
          <CardDescription className="text-xs">
            Manage public updates and educational grant notices.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          {FAMILY_ANNOUNCEMENTS.map((ann) => {
            const isPublic = announcementVisibility[ann.id];
            return (
              <div
                key={ann.id}
                className="p-4 rounded-xl bg-sand-light border border-sand-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-sm text-forest">{ann.title}</span>
                    <Badge variant={isPublic ? "gold" : "outline"} className="text-[10px]">
                      {isPublic ? "Published" : "Draft"}
                    </Badge>
                  </div>
                  <p className="text-xs text-charcoal-muted">
                    {ann.date} • {ann.category}
                  </p>
                </div>

                <Button
                  size="sm"
                  variant={isPublic ? "outline" : "forest"}
                  className="text-xs"
                  onClick={() =>
                    setAnnouncementVisibility((prev) => ({
                      ...prev,
                      [ann.id]: !prev[ann.id],
                    }))
                  }
                >
                  {isPublic ? "Unpublish" : "Publish"}
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
