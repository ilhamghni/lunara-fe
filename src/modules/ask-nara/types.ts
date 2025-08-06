export interface ChatHistoryItem {
  sender: string;
  text: string;
  timestamp?: string;
}

export interface Chat {
  id: number;
  title?: string;
  context?: string;
  user_id: string;
  chat_history: ChatHistoryItem[]; 
}

export interface ChatUpdateResponse {
  message?: {
    sender: string;
    text: string;
    timestamp: string;
  };
  data?: {
    message?: string;
    chat?: Chat;
  };
  chat?: Chat;
}