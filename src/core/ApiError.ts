export class ApiError extends Error {
  constructor(public message: string, public status?: number, public data?: any) {
    super(message);
    this.name = "ApiError";
  }

  public static async buildErrorData(response: Response): Promise<Record<string, unknown>> {
    const contentType = response.headers.get("content-type");

    // Check if the response is actually JSON before parsing
    if (contentType?.includes("application/json")) {
      return await response.json().catch(() => ({}));
    }

    // If it's text/html or plain text, grab the raw text instead
    const rawText = await response.text().catch(() => "");
    return { rawResponse: rawText };
  }
}
