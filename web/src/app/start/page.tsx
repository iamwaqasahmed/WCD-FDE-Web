import type { Metadata } from "next";
import { StartHere } from "@/components/academy/StartHere";

export const metadata: Metadata = {
  title: "Start here — Forward Deployed Engineering",
  description: "A short diagnostic that recommends a first page. Nothing is locked.",
};

export default function StartPage() {
  return <StartHere />;
}
