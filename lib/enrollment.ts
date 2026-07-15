export type EnrollmentPayload = { name:string; phone:string; whatsapp:string; email:string; institution:string; department:string; year:string; district:string; program:string; language:string };

export async function submitEnrollment(payload: EnrollmentPayload) {
  const endpoint = process.env.NEXT_PUBLIC_ENROLLMENT_ENDPOINT;
  if (!endpoint) return; // Local preview remains usable until the Sheets endpoint is configured.
  const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
  if (!response.ok) throw new Error("Unable to send enrolment");
}
