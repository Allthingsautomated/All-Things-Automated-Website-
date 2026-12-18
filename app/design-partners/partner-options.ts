// Answer lists for the /design-partners project form. The form and the lead handler (worker/lead.ts) both read
// these, so what the page offers and what the server accepts cannot drift apart. Plain text only, no prices.

export const partnerRoles = ["Custom home builder", "Remodeler / renovation contractor", "Architect", "Interior designer", "Developer / construction manager", "Other"];
export const partnerProjectTypes = ["Custom home", "Major renovation", "Several homes or a development", "Other"];
export const partnerHomeSizes = ["Under 2,000 sq. ft.", "2,000–4,000 sq. ft.", "4,000–7,000 sq. ft.", "Over 7,000 sq. ft."];
export const partnerStages = ["Concept / preliminary drawings", "Construction drawings complete", "Permitted, not yet framed", "Framing or rough-in underway"];
export const partnerSystems = ["Lighting control", "Motorized shades", "Whole-home automation", "Distributed audio / video", "Networking & prewire", "Cameras & security"];
export const partnerInvestment = ["Client has approved an investment allowance", "Allowance is being developed", "Exploring preliminary options"];
export const partnerConsidering = ["Yes", "Evaluating integration partners", "Seeking design services only"];
export const partnerAcknowledged = "yes";

// URL parameters the form copies into the lead, so cold emails and ads can be told apart without any tracking service.
export const partnerAttribution = [
  ["utmSource", "utm_source"],
  ["utmMedium", "utm_medium"],
  ["utmCampaign", "utm_campaign"],
  ["utmContent", "utm_content"],
] as const;
