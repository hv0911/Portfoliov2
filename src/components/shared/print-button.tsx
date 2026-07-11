"use client";

import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <Button
      onClick={() => window.print()}
      variant="accent"
      className="flex items-center gap-2 cursor-pointer shadow-md no-print"
    >
      <Printer className="h-4 w-4" />
      Print Resume / PDF
    </Button>
  );
}
