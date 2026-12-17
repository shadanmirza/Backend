import { initializedSocketConnection } from "../service/chat.socket";
import { getChats, getMessages, sendMessage } from "../service/chat.api";

export const useChat = () => {
  return {
    initializedSocketConnection,
    getChats,
    getMessages,
    sendMessage,
  };
}