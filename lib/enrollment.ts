export type EnrollmentPayload = { name:string; phone:string; whatsapp:string; email:string; institution:string; department:string; year:string; district:string; program:string; language:string };

export async function submitEnrollment(payload: EnrollmentPayload) {
  const endpoint = process.env.NEXT_PUBLIC_ENROLLMENT_ENDPOINT;
  if (!endpoint) return; // Local preview remains usable until the Sheets endpoint is configured.
  // Google Apps Script web apps do not provide browser-readable CORS responses.
  // A simple no-cors POST still reaches doPost(e) and writes to the connected Sheet.
  await fetch(endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
}
