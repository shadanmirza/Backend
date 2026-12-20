import { useEffect, useMemo, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Alert from "../../../components/ui/Alert";
import { useChat } from "../hook/useChat";
import ChatSidebar from "../ui/ChatSidebar";
import MessageBubble from "../ui/MessageBubble";
import ChatComposer from "../ui/ChatComposer";
import { setCurrentChatId, setError } from "../chat.slice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { initializedSocketConnection, handleGetChats, handleOpenChat, handleSendMessage } = useChat();
  const { user } = useSelector((state) => state.auth);
  const { chats, currentChatId, isLoading, error } = useSelector((state) => state.chat);

  const messagesEndRef = useRef(null);
  const [draft, setDraft] = useState("");

  // Messages of the currently opened chat (empty until a chat is selected)
  const currentMessages = useMemo(
    () => chats[currentChatId]?.messages || [],
    [chats, currentChatId]
  );

  useEffect(() => {
    const socket = initializedSocketConnection();
    handleGetChats();

    return () => socket.disconnect();
  }, [initializedSocketConnection, handleGetChats]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentMessages]);

  const selectChat = (chatId) => {
    dispatch(setError(""));
    handleOpenChat(chatId);
  };

  const startNewChat = () => {
    dispatch(setCurrentChatId(null));
    dispatch(setError(""));
    setDraft("");
  };

  const submitMessage = async (event) => {
    event.preventDefault();

    const content = draft.trim();
    if (!content || isLoading) return;

    setDraft("");
    await handleSendMessage({ message: content, chatId: currentChatId });
  };

  return (
    <main className="h-screen overflow-hidden bg-[#0b1220] text-slate-100">
      <div className="flex h-full overflow-hidden">
        <ChatSidebar
          chats={Object.values(chats || {})}
          activeChatId={currentChatId}
          onSelectChat={selectChat}
          onNewChat={startNewChat}
          user={user}
        />

        <section className="relative flex min-w-0 flex-1 flex-col bg-[#111827]">
          <header className="absolute right-0 top-0 z-10 h-14" />

          <div className="flex-1 overflow-y-auto px-4 pb-44 pt-6 md:px-10">
            {error && <Alert type="error">{error}</Alert>}

            {!currentChatId && !error && (
              <div className="flex h-full items-center justify-center pb-16">
                <div className="text-center">
                  <div className="mx-auto mb-5 flex h-8 w-8 items-center justify-center">
                    <svg viewBox="0 0 32 32" className="h-8 w-8 text-slate-300" fill="none" stroke="currentColor" strokeWidth="1.3">
                      <path d="M16 3v26M3 16h26M6.8 6.8l18.4 18.4M25.2 6.8 6.8 25.2" />
                    </svg>
                  </div>
                  <h1 className="text-[21px] font-medium tracking-tight text-slate-100 md:text-[26px]">
                    What do you want to know?
                  </h1>
                </div>
              </div>
            )}

            {currentChatId && currentMessages.length > 0 && (
              <div className="mx-auto max-w-3xl space-y-4 pt-10">
                {currentMessages.map((item, index) => (
                  <MessageBubble key={index} message={item} />
                ))}
              </div>
            )}

            {isLoading && currentChatId && (
              <div className="mx-auto flex max-w-3xl justify-start">
                <div className="rounded-2xl rounded-bl-md border border-[#26344a] bg-[#151f30] px-4 py-3 text-sm text-slate-500">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 px-4 md:px-8">
            <ChatComposer
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onSubmit={submitMessage}
              loading={isLoading}
            />
          </div>

          {/* <footer className="pointer-events-none absolute bottom-2 inset-x-0 hidden text-center text-[10px] text-slate-600 md:block">
            Terms of Service · Privacy Notice
          </footer> */}
        </section>
      </div>
    </main>
  );
};

export default Dashboard;