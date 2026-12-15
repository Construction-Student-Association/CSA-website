/** True when using Square sandbox application credentials. */
export function isSquareSandbox(applicationId: string): boolean {
  return applicationId.startsWith("sandbox-");
}

export function squareWebPaymentsScriptUrl(applicationId: string): string {
  return isSquareSandbox(applicationId)
    ? "https://sandbox.web.squarecdn.com/v1/square.js"
    : "https://web.squarecdn.com/v1/square.js";
}