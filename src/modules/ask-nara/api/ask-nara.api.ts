import { getAccessToken } from "@/modules/auth/utils";
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token = getAccessToken?.();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// Create Chat
export async function createChat(data: {
  title?: string;
  context?: string;
  chat_history?: {
    sender: string;
    text: string;
    timestamp?: string;
  }[];
}) {
  const res = await fetch(`${apiUrl}/api/chat`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Get All Chats by User
export async function getAllChats() {
  const res = await fetch(`${apiUrl}/api/chats`, {
    method: "GET",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Update Chat
export async function updateChat(
  id: number,
  data: {
    title?: string;
    context: string; 
    chat_history: {
      sender: string;
      text: string;
      timestamp?: string;
    }[];
  }
) {
  const res = await fetch(`${apiUrl}/api/chat/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Update chat error:", errorText);
    throw new Error(errorText);
  }
  return res.json();
}

// Delete Chat
export async function deleteChat(id: number) {
  const res = await fetch(`${apiUrl}/api/chat/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
