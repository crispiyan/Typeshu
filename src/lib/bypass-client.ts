export type BypassResponse = {
  ok: boolean;
  error?: string;
  site?: { id: string; name: string; tagline: string; successRate: number };
  destination?: string;
  note?: string;
  elapsedMs?: number;
};

/**
 * UI-only placeholder. There is no backend in this build, so this just
 * simulates a short delay and returns a demo result.
 * Replace the body with your own request when you have a service to call.
 */
export async function submitLink(url: string): Promise<BypassResponse> {
  const startedAt = Date.now();
  await new Promise((r) => setTimeout(r, 1200));
  return {
    ok: true,
    destination: "https://example.com/demo-destination",
    note: "Demo result (UI only, no backend).",
    elapsedMs: Date.now() - startedAt,
  };
}
