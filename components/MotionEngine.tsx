"use client";

import { useEffect } from "react";
import { startReveals } from "@/lib/motion";

/* Starts the site's entrances (lib/motion) once, for every page. */
export function MotionEngine() {
  useEffect(() => startReveals(), []);
  return null;
}
