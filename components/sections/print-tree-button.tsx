"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintTreeButton() {
  return (
    <Button
      type="button"
      variant="gold"
      size="sm"
      onClick={() => window.print()}
      className="print:hidden shadow-sm flex items-center space-x-2"
    >
      <Printer className="w-4 h-4" />
      <span>Print / Save as PDF</span>
    </Button>
  );
}
