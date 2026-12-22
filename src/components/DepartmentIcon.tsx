import React from "react";
import {
  Accessibility,
  Activity,
  Baby,
  Bone,
  Ear,
  HeartPulse,
  Microscope,
  Scissors,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import type { DepartmentItem } from "@/data/hospital";

export function DepartmentIcon({
  name,
  className = "h-5 w-5",
}: {
  name: DepartmentItem["icon"];
  className?: string;
}) {
  switch (name) {
    case "stethoscope":
      return <Stethoscope className={className} aria-hidden="true" />;
    case "scissors":
      return <Scissors className={className} aria-hidden="true" />;
    case "bone":
      return <Bone className={className} aria-hidden="true" />;
    case "heartPulse":
      return <HeartPulse className={className} aria-hidden="true" />;
    case "baby":
      return <Baby className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "ear":
      return <Ear className={className} aria-hidden="true" />;
    case "microscope":
      return <Microscope className={className} aria-hidden="true" />;
    case "activity":
      return <Activity className={className} aria-hidden="true" />;
    case "accessibility":
      return <Accessibility className={className} aria-hidden="true" />;
    default:
      return <Stethoscope className={className} aria-hidden="true" />;
  }
}
