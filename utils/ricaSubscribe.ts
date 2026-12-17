export type RicaSubscribeSource =
  | "RICA Platform"
  | "RICA Ideas Forum"
  | "The RICA Notebook";

export interface RicaSubscribeResult {
  ok: boolean;
  alreadySubscribed?: boolean;
  error?: string;
}

export async function subscribeToRica(
  email: string,
  source: RicaSubscribeSource,
): Promise<RicaSubscribeResult> {
  try {
    const res = await fetch("/api/rica-subscribe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email: email.trim(),
        source,
      }),
    });

    const data = (await res.json().catch(() => ({}))) as RicaSubscribeResult;

    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error: data.error || "Something went wrong. Please try again shortly.",
      };
    }

    return {
      ok: true,
      alreadySubscribed: Boolean(data.alreadySubscribed),
    };
  } catch {
    return {
      ok: false,
      error: "Unable to submit right now. Please try again shortly.",
    };
  }
}
