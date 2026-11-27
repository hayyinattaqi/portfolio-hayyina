/** Placeholder-cover ground for a work's accent. Neutral, with the lily tint as the one accent. Server- and client-safe. */
export const tintFor = (accent: string) =>
  ({ matcha: "#f2f3f0", strawberry: "#fbe9f0", sage: "#f4f4f3", lily: "#fbeef3" })[accent] ?? "#f4f4f3";
