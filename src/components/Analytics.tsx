/**
 * Env-gated cookieless analytics loader.
 *
 * Precedence:
 *   1. Plausible Analytics when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is a valid hostname
 *   2. Cloudflare Web Analytics when NEXT_PUBLIC_CF_BEACON_TOKEN is a valid token
 *   3. null (zero third-party scripts) when neither is configured
 */

import Script from "next/script";

const DOMAIN_PATTERN = /^(?!-)[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+$/;
const CF_TOKEN_PATTERN = /^[a-zA-Z0-9]{16,128}$/;

export default function Analytics() {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim() ?? "";
  if (DOMAIN_PATTERN.test(plausibleDomain)) {
    return (
      <Script
        src="https://plausible.io/js/script.js"
        data-domain={plausibleDomain}
        strategy="afterInteractive"
        defer
      />
    );
  }

  const cfBeaconToken = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN?.trim() ?? "";
  if (CF_TOKEN_PATTERN.test(cfBeaconToken)) {
    return (
      <Script
        src="https://static.cloudflareinsights.com/beacon.min.js"
        data-cf-beacon={JSON.stringify({ token: cfBeaconToken })}
        strategy="afterInteractive"
        defer
      />
    );
  }

  return null;
}
