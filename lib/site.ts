export const site = {
  // Full public URL, including the sub-path (e.g. https://idmasoft.com/water-saver). No trailing slash.
  url: (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/+$/, ""),
  // Sub-path the app is served under ("" locally). Set in next.config.ts from NEXT_PUBLIC_APP_URL.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.idmasoft.watersaver",
  privacyUrl: "https://idmasoft.github.io/privacy-policy/water-saver/",
  contactEmail: "idmasoft.dev@gmail.com",
  developerUrl: "https://idmasoft.com",
  developer: "IdmaSoft",
} as const;
