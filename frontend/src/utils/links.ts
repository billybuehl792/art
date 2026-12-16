const externalLinkTypes = {
  GitHub: ["github.com"],
  Instagram: ["instagram.com"],
  YouTube: ["youtube.com", "youtu.be"],
} as const;

type ExternalLinkType = keyof typeof externalLinkTypes;

export const getExternalLinkType = (
  href: string | null | undefined,
): ExternalLinkType | undefined => {
  if (!href?.trim()) return undefined;

  try {
    const hostname = new URL(href.trim()).hostname
      .toLowerCase()
      .replace(/^www\./, "");

    return Object.entries(externalLinkTypes).find(([, domains]) =>
      domains.some(
        (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
      ),
    )?.[0] as ExternalLinkType | undefined;
  } catch {
    return undefined;
  }
};
