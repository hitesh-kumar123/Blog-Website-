import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "yortnlki",
  dataset: "production",
  apiVersion: "2026-07-20",
  useCdn: false,
});