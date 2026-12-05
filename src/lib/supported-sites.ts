export type SupportedSite = {
  id: string;
  name: string;
  /** Lower-cased domains that match this service */
  domains: string[];
  /** Short marketing tagline */
  tagline: string;
  /** Approximate success rate (display only) */
  successRate: number;
};

export const SUPPORTED_SITES: SupportedSite[] = [
  {
    id: "delta",
    name: "Delta Key System",
    domains: ["auth.platorelay.com", "platoboost.com"],
    tagline: "Roblox executor keys",
    successRate: 100,
  },
  {
    id: "linkvertise",
    name: "Linkvertise",
    domains: ["linkvertise.com", "linkvertise.net", "link-to.net", "direct-link.net", "file-link.net", "filemail.com"],
    tagline: "Ad-link gate",
    successRate: 100,
  },
  {
    id: "rekonise",
    name: "Rekonise",
    domains: ["rekonise.com"],
    tagline: "Social-gated content",
    successRate: 97,
  },
];

export type BypassDetection = {
  detected: boolean;
  site?: SupportedSite;
};

export function detectSite(rawUrl: string): BypassDetection {
  if (!rawUrl) return { detected: false };
  try {
    const normalized = rawUrl.toLowerCase().trim();
    const withProto = /^https?:\/\//i.test(normalized)
      ? normalized
      : `https://${normalized}`;
    const host = new URL(withProto).hostname.replace(/^www\./, "");
    for (const site of SUPPORTED_SITES) {
      for (const domain of site.domains) {
        if (host === domain || host.endsWith(`.${domain}`)) {
          return { detected: true, site };
        }
      }
    }
    return { detected: false };
  } catch {
    return { detected: false };
  }
}
