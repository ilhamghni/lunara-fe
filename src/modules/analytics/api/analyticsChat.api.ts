import { AnalyticsChatReq, AnalyticsChatRes } from "../types";
import { getAccessToken } from "@/modules/auth/utils";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export async function analyticsChat(
  data: AnalyticsChatReq
): Promise<AnalyticsChatRes> {
  const token = getAccessToken();

  const res = await fetch(`${apiUrl}/api/analytics/ask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    let message = "Analytics request failed";
    try {
      const errorData = await res.json();
      message = errorData.message || message;
    } catch {}
    throw new Error(message);
  }

  return res.json();
}
