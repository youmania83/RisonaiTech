"use client";

import { useSyncExternalStore } from "react";
import { getPricing, type ServiceKey } from "@/lib/pricing";

interface PriceTagProps {
  service: ServiceKey;
  /** "from" | "range" — defaults to "from" */
  variant?: "from" | "range";
  className?: string;
}

function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

const emptySubscribe = () => () => {};
const getCountrySnapshot = () => getCookie("visitor-country") ?? "IN";
const getServerCountrySnapshot = () => "IN";

export default function PriceTag({
  service,
  variant = "from",
  className,
}: PriceTagProps) {
  const country = useSyncExternalStore(emptySubscribe, getCountrySnapshot, getServerCountrySnapshot);
  const pricing = getPricing(service, country);

  return <span className={className}>{variant === "range" ? pricing.range : pricing.from}</span>;
}
