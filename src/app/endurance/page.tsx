import { redirect } from "next/navigation";

// Riders clips is the only Endurance page so far
export default function EndurancePage() {
  redirect("/endurance/riders-clips");
}
