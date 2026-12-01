import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "InstituteOS — Coaching Institute Management Software",
    short_name: "InstituteOS",
    description:
      "Run your entire coaching institute from one place: admissions, attendance, online tests, fees, parent updates, and your institute website.",
    start_url: "/",
    display: "standalone",
    background_color: "#090d16",
    theme_color: "#4338ca",
  };
}
