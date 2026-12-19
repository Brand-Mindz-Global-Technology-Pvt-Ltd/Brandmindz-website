import type { Enquiry } from "./admin-api";

export function selectedService(enquiry: Enquiry): string {
  const savedService = enquiry.message?.match(/(?:^|\r?\n)Service(?: required)?:[ \t]*([^\r\n]+)/i)?.[1]?.trim();
  if (savedService) return savedService;
  for (const key of ["serviceRequired", "service_required", "service"]) {
    const value = enquiry[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "-";
}
