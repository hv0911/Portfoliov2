"use client";

import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";

export function PrintButton() {
  return (
    <Button
      asChild
      variant="accent"
      className="flex items-center gap-2 cursor-pointer shadow-md no-print"
    >
      <a href="/HARSH_VERMA_RESUME.pdf" download>
        <FileDown className="h-4 w-4" />
        Download Original Resume
      </a>
    </Button>
  );
}
