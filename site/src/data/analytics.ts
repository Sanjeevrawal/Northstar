const configuredIds = {
  gaMeasurementId: "",
  clarityProjectId: "",
  googleSiteVerification: "",
  bingSiteVerification: ""
};

export const analytics = {
  enabled: true,
  consentVersion: "2026-06-17",
  gaMeasurementId:
    import.meta.env.PUBLIC_GA_MEASUREMENT_ID || configuredIds.gaMeasurementId,
  clarityProjectId:
    import.meta.env.PUBLIC_CLARITY_PROJECT_ID || configuredIds.clarityProjectId,
  googleSiteVerification:
    import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION || configuredIds.googleSiteVerification,
  bingSiteVerification:
    import.meta.env.PUBLIC_BING_SITE_VERIFICATION || configuredIds.bingSiteVerification
} as const;
