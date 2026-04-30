import { withSentryConfig } from "@sentry/nextjs";
import type { NextConfig } from "next";
import { validateEnv } from "./lib/env";

validateEnv();

const nextConfig: NextConfig = {
  /* config options here */
};

const sentryConfig = {
  org: process.env.SENTRY_ORG || "",
  project: process.env.SENTRY_PROJECT || "",
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: true,
  widenClientFileUpload: true,
  tunnelRoute: "/monitoring-tunnel",
};

const hasSentryConfig = !!(
  process.env.NEXT_PUBLIC_SENTRY_DSN &&
  process.env.SENTRY_ORG &&
  process.env.SENTRY_PROJECT
);

export default hasSentryConfig
  ? withSentryConfig(nextConfig, sentryConfig)
  : nextConfig;
