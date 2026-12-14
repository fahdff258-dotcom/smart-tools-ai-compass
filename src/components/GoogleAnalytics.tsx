import { useEffect } from "react";
import { GA_MEASUREMENT_ID } from "@/lib/site";

// Loads GA4 only when a measurement ID is configured. Consent Mode defaults set in
// __root.tsx keep analytics storage denied until the visitor allows it.
export function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID || document.getElementById("ga4-script")) return;
    const script = document.createElement("script");
    script.id = "ga4-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
    const gtag: unknown = Reflect.get(window, "gtag");
    if (typeof gtag !== "function") return;
    gtag("set", "developer_id.dZjgwMW", true);
    gtag("js", new Date());
    gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });
  }, []);
  return null;
}
