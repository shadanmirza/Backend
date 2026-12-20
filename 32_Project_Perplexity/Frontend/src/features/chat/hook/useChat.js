import { initializedSocketConnection } from "../service/chat.socket";
import { getChats, getMessages, sendMessage } from "../service/chat.api";
import { setIsLoading, setError, setChats, setCurrentChatId, addNewMessage, createNewChat, addMessages } from "../chat.slice";
import { useDispatch } from "react-redux";
import { useCallback } from "react";

export const useChat = () => {
  const dispatch = useDispatch();

  const handleSendMessage = useCallback(async ({ message, chatId }) => {
    dispatch(setIsLoading(true));
    dispatch(setError(""));

    try {
      // API returns: { ai_message: string, title: string|null, ai_messages: messageDoc }
      const data = await sendMessage({ message, chatId });
      const { ai_message: content, title, ai_messages } = data;

      // Resolve the chat id: the id passed in (existing chat), or the id carried on
      // the persisted AI message when the server created a brand-new chat.
      const resolvedChatId = chatId || (ai_messages && ai_messages.chat);

      // Only create a brand-new chat entry; existing chats already exist in state.
      if (!chatId) {
        dispatch(createNewChat({ chatId: resolvedChatId, title: title || "New chat" }));
      }

      dispatch(addNewMessage({ chatId: resolvedChatId, content: message, role: "user" }));
      dispatch(addNewMessage({ chatId: resolvedChatId, content, role: ai_messages?.role || "ai" }));
      dispatch(setCurrentChatId(resolvedChatId));
    } catch (err) {
      dispatch(setError(err.response?.data?.message || "Unable to send message"));
    } finally {
      dispatch(setIsLoading(false));
    }
  }, [dispatch]);

  const handleGetChats = useCallback(async () => {
    dispatch(setIsLoading(true));
    dispatch(setError(""));
    try {
      // getChats() already resolves to response.data.chats (an array)
      const chats = await getChats();
      dispatch(
        setChats(
          chats.reduce((acc, chat) => {
            acc[chat._id] = {
              id: chat._id,
              title: chat.title,
              messages: [],
              lastUpdated: chat.updatedAt,
            };
            return acc;
          }, {})
        )
      );
    } catch (err) {
      dispatch(setError(err.response?.data?.message || "Unable to load chats"));
    } finally {
      dispatch(setIsLoading(false));
    }
  }, [dispatch]);

  const handleOpenChat = useCallback(async (chatId) => {
    dispatch(setIsLoading(true));
    dispatch(setError(""));
    try {
      const data = await getMessages(chatId);
      // getMessages() resolves to response.data.messages (an array)
      const messages = (data || []).map((msg) => ({
        content: msg.content,
        role: msg.role,
      }));
      dispatch(addMessages({ chatId, messages }));
      dispatch(setCurrentChatId(chatId));
    } catch (err) {
      dispatch(setError(err.response?.data?.message || "Unable to load messages"));
    } finally {
      dispatch(setIsLoading(false));
    }
  }, [dispatch]);

  return {
    initializedSocketConnection,
    handleSendMessage,
    handleGetChats,
    handleOpenChat,
  };
}; 