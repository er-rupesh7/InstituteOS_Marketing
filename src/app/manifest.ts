import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "InstituteOS — Coaching Institute Management Platform",
    short_name: "InstituteOS",
    description:
      "Coaching institute management software & mobile-first platform uniting admissions, academics, exams, fees, and white-label websites.",
    start_url: "/",
    display: "standalone",
    background_color: "#090d16",
    theme_color: "#4338ca",
  };
}
