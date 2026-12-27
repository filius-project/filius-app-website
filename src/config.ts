export type Locale = "de" | "en" | "fr";
export type NavKey =
  "overview" | "quickstart" | "docs" | "schools" | "news" | "faq" | "support";

export const locales: Locale[] = ["de", "en", "fr"];
export const defaultLocale: Locale = "de";

const env = import.meta.env;
const envText = (name: string, fallback = "") => {
  const value = String(env[name] ?? "").trim();
  return value || fallback;
};
const envFlag = (name: string, fallback = false) => {
  const value = envText(name);
  return value ? value.toLowerCase() === "true" : fallback;
};
const envDays = (name: string, fallback: number) => {
  const value = Number.parseInt(envText(name), 10);
  return Number.isFinite(value) && value > 0 ? value : fallback;
};

const emailProviderModeValue = envText(
  "PUBLIC_EMAIL_PROVIDER_MODE",
  "mailbox-provider",
);
const emailProviderMode = [
  "consumer-gmail",
  "google-workspace",
  "mailbox-provider",
].includes(emailProviderModeValue)
  ? (emailProviderModeValue as
      "consumer-gmail" | "google-workspace" | "mailbox-provider")
  : null;

const analyticsScriptUrl = envText("PUBLIC_UMAMI_SCRIPT_URL");
const analyticsWebsiteId = envText("PUBLIC_UMAMI_WEBSITE_ID");
const analyticsAllowedUrl = (() => {
  if (!analyticsScriptUrl) return false;
  if (analyticsScriptUrl.startsWith("/")) return true;
  try {
    return (
      new URL(analyticsScriptUrl).origin === "https://analytics.filius.app"
    );
  } catch {
    return false;
  }
})();

export const site = {
  name: "Filius on iPad",
  origin: "https://filius.app",
  supportEmail: "support@filius.app",
  minimumOS: "iPadOS 17",
  appStore: {
    status: "available" as "coming-soon" | "available",
    url: "https://apps.apple.com/app/id6846769928",
    appId: "6846769928",
  },
  pricing: {
    // Store price per licence, and whether the 50% Apple School Manager
    // discount for 20+ licences is switched on in App Store Connect.
    price: { de: "4,99 €", en: "€4.99", fr: "4,99 €" },
    educationPrice: { de: "2,49 €", en: "€2.49", fr: "2,49 €" },
    educationDiscount: true,
  },
  bundleId: "com.filius.pad",
  pressEmail: "info@bitmeadow.de",
  source: {
    appUrl: "https://github.com/filius-project/filius-ipad",
    javaUrl: "https://gitlab.com/filius1/filius",
    websiteUrl: "https://github.com/filius-project/filius-app-website",
  },
  legal: {
    controllerName: envText("PUBLIC_LEGAL_CONTROLLER_NAME", "Sören Schröder"),
    controllerAddress: envText(
      "PUBLIC_LEGAL_CONTROLLER_ADDRESS",
      "Max-Brauer-Allee 167f, 22765 Hamburg, Deutschland",
    ),
    controllerEmail: envText(
      "PUBLIC_LEGAL_CONTROLLER_EMAIL",
      "support@filius.app",
    ),
    controllerPhone: envText("PUBLIC_LEGAL_CONTROLLER_PHONE"),
    vatId: envText("PUBLIC_LEGAL_VAT_ID"),
    registerEntry: envText("PUBLIC_LEGAL_REGISTER_ENTRY"),
    hostingProviderName: envText(
      "PUBLIC_HOSTING_PROVIDER_NAME",
      "Oracle Cloud Infrastructure (Oracle Deutschland B.V. & Co. KG)",
    ),
    hostingProviderAddress: envText(
      "PUBLIC_HOSTING_PROVIDER_ADDRESS",
      "Riesstraße 25, 80992 München",
    ),
    hostingCountry: envText("PUBLIC_HOSTING_COUNTRY", "Germany"),
    hostingRegion: envText("PUBLIC_HOSTING_REGION", "eu-frankfurt-1"),
    cloudflareProxyEnabled: envFlag("PUBLIC_CLOUDFLARE_PROXY_ENABLED", true),
    accessLogRetentionDays: envDays("PUBLIC_ACCESS_LOG_RETENTION_DAYS", 35),
    errorLogRetentionDays: envDays("PUBLIC_ERROR_LOG_RETENTION_DAYS", 77),
    emailProviderName: envText(
      "PUBLIC_EMAIL_PROVIDER_NAME",
      "the configured mailbox provider",
    ),
    emailProviderAddress: envText("PUBLIC_EMAIL_PROVIDER_ADDRESS", ""),
    emailProviderCountry: envText("PUBLIC_EMAIL_PROVIDER_COUNTRY", ""),
    emailProviderMode,
    supportRetentionDays: envDays("PUBLIC_SUPPORT_RETENTION_DAYS", 180),
    contactRateLimitWindowMinutes: envDays(
      "PUBLIC_CONTACT_RATE_LIMIT_WINDOW_MINUTES",
      15,
    ),
    analyticsRetentionDays: envDays("PUBLIC_ANALYTICS_RETENTION_DAYS", 180),
    privacyNoticeDate: envText(
      "PUBLIC_PRIVACY_NOTICE_DATE",
      "10 December 2026",
    ),
  },
  analytics: {
    enabled: analyticsAllowedUrl && Boolean(analyticsWebsiteId),
    provider: "Umami",
    scriptUrl: analyticsAllowedUrl ? analyticsScriptUrl : "",
    websiteId: analyticsAllowedUrl ? analyticsWebsiteId : "",
    domains: envText("PUBLIC_UMAMI_DOMAINS", "filius.app,www.filius.app"),
    consentStorageDays: 180,
  },
} as const;

export const legalNoticeReady = Boolean(
  site.legal.controllerName &&
  site.legal.controllerAddress &&
  site.legal.controllerEmail,
);

export const privacyNoticeReady = Boolean(
  legalNoticeReady &&
  site.legal.hostingProviderName &&
  site.legal.hostingProviderAddress,
);

export function localePrefix(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

export function localizedPath(locale: Locale, path = ""): string {
  const normalized =
    path === "/" ? "" : path.replace(/^\//, "").replace(/\/$/, "");
  const prefix = localePrefix(locale).replace(/^\//, "");
  const segments = [prefix, normalized].filter(Boolean);
  return segments.length ? `/${segments.join("/")}/` : "/";
}

export function localeFromPath(pathname: string): Locale {
  const segment = pathname.split("/").filter(Boolean)[0];
  return segment === "en" || segment === "fr" ? segment : defaultLocale;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "en" || parts[0] === "fr") parts.shift();
  const rest = parts.join("/");
  return localizedPath(target, rest);
}
