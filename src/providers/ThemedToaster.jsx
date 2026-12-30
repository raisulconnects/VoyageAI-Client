"use client";

import { Toaster } from "sonner";
import { useTheme } from "@/lib/theme";

export default function ThemedToaster() {
  return <Toaster theme={useTheme()} position="top-center" richColors />;
}
