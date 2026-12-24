interface ExternalUrlConfig {
  id: "youtube" | "instagram" | "github";
  label: string;
  hostnames: Record<string, string>;
}

const githubUrlConfig: ExternalUrlConfig = {
  id: "github",
  label: "GitHub",
  hostnames: { default: "github.com" },
};
const instagramUrlConfig: ExternalUrlConfig = {
  id: "instagram",
  label: "Instagram",
  hostnames: { default: "instagram.com" },
};
const youtubeUrlConfig: ExternalUrlConfig = {
  id: "youtube",
  label: "YouTube",
  hostnames: {
    default: "youtube.com",
    short: "youtu.be",
    mobile: "m.youtube.com",
  },
};

const externalUrlConfigs: ExternalUrlConfig[] = [
  youtubeUrlConfig,
  githubUrlConfig,
  instagramUrlConfig,
];

const getRawHostname = (url: string) => {
  try {
    const hostname = new URL(url.trim()).hostname
      .toLowerCase()
      .replace(/^www\./, "");

    return hostname;
  } catch {
    return null;
  }
};

export const getExternalUrl = (url: string | null | undefined) => {
  if (!url?.trim()) return null;

  const hostname = getRawHostname(url);
  if (!hostname) return null;

  const config = externalUrlConfigs.find((entry) => {
    if (
      Object.entries(entry.hostnames).some(
        ([, domain]) => hostname === domain || hostname.endsWith(`.${domain}`),
      )
    )
      return entry;
  });

  if (!config) return null;

  return { ...config, hostname };
};

export const getYouTubeVideoId = (url: string) => {
  const externalUrl = getExternalUrl(url);
  if (externalUrl?.id !== "youtube") return null;

  const parsedUrl = new URL(url.trim());

  if (externalUrl.hostname === youtubeUrlConfig.hostnames.short)
    return parsedUrl.pathname.split("/")[1] || null;

  if (externalUrl.hostname === youtubeUrlConfig.hostnames.default) {
    if (parsedUrl.pathname === "/watch") return parsedUrl.searchParams.get("v");
    return (
      parsedUrl.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1] ?? null
    );
  }

  return null;
};
