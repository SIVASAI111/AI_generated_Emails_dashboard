

export function getSentiment(text = "") {
  const t = text.toLowerCase();
  const neg = ["cannot", "can't", "unable", "not working", "error", "fail", "downtime", "frustrat", "charged twice"];
  const pos = ["thank", "thanks", "resolved", "appreciate", "works"];
  if (neg.some(w => t.includes(w))) return "Negative";
  if (pos.some(w => t.includes(w))) return "Positive";
  return "Neutral";
}

export function getPriority(text = "") {
  const t = text.toLowerCase();
  const urgent = ["immediately","urgent","critical","asap","cannot access","blocked","downtime","highly critical"];
  return urgent.some(w => t.includes(w)) ? "Urgent" : "Not urgent";
}

export function extractInfo(text = "") {
  const phones = Array.from(new Set((text.match(/\+?\d[\d\s\-]{6,15}\d/g) || [])));
  const emails = Array.from(new Set((text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || [])));
  const intent = [];
  if (/refund|charge|billing|price|pricing/i.test(text)) intent.push("billing");
  if (/login|password|reset|verify|verification/i.test(text)) intent.push("auth");
  if (/integration|api|crm/i.test(text)) intent.push("integration");
  if (intent.length === 0) intent.push("other");
  return { phones, emails, intent };
}
