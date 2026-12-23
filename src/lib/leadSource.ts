const sources = ["linkedin", "email-outreach", "google-business", "instagram"] as const;
type LeadSource = (typeof sources)[number];

export function leadSource(value: unknown): LeadSource | undefined {
  return sources.find((source) => source === value);
}

export function sourceFromSearch(search: string) {
  const refs = new URLSearchParams(search).getAll("ref");
  return refs.length === 1 ? leadSource(refs[0]) : undefined;
}
