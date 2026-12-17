import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import Alert from "../../../components/ui/Alert";
import { useChat } from "../hook/useChat";
import ChatSidebar from "../ui/ChatSidebar";
import MessageBubble from "../ui/MessageBubble";
import Button from "../../../components/ui/Button";

const Dashboard = () => {
  const chat = useChat();
  const { initializedSocketConnection, getChats } = chat;
  const { user } = useSelector((state) => state.auth);
  const messagesEndRef = useRef(null);

  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const socket = initializedSocketConnection();

    getChats()
      .then(setChats)
      .catch((requestError) => {
        setError(requestError.response?.data?.message || "Unable to load chats");
      });

    return () => socket.disconnect();
  }, [initializedSocketConnection, getChats]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const selectChat = async (chatId) => {
    setActiveChatId(chatId);
    setError("");

    try {
      const chatMessages = await chat.getMessages(chatId);
      setMessages(chatMessages);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load messages");
    }
  };

  const startNewChat = () => {
    setActiveChatId(null);
    setMessages([]);
    setMessage("");
    setError("");
  };

  const submitMessage = async (event) => {
    event.preventDefault();

    const content = message.trim();
    if (!content || loading) return;

    setLoading(true);
    setError("");

    const previousMessageCount = messages.length;
    setMessages((current) => [
      ...current,
      { _id: `local-user-${Date.now()}`, role: "user", content },
    ]);
    setMessage("");

    try {
      const data = await chat.sendMessage({
        message: content,
        chatId: activeChatId,
      });

      if (!activeChatId) {
        setActiveChatId(data.ai_messages?.chat || null);
        await chat.getChats().then(setChats).catch(() => {});
      }

      setMessages((current) => [
        ...current.slice(0, previousMessageCount + 1),
        { _id: `ai-${Date.now()}`, role: "ai", content: data.ai_message },
      ]);
    } catch (requestError) {
      setMessages((current) => current.slice(0, previousMessageCount));
      setError(requestError.response?.data?.message || "Unable to send message");
    } finally {
      setLoading(false);
    }
  };
    
  return (
    <main className="h-screen overflow-hidden bg-[#0b1220] text-slate-100">
      <div className="flex h-full overflow-hidden">
        <ChatSidebar
          chats={chats}
          activeChatId={activeChatId}
          onSelectChat={selectChat}
          onNewChat={startNewChat}
          user={user}
        />

        <section className="relative flex min-w-0 flex-1 flex-col bg-[#111827]">
          <header className="absolute right-0 top-0 z-10 h-14" />

          <div className="flex-1 overflow-y-auto px-4 pb-44 pt-6 md:px-10">
            {error && <Alert type="error">{error}</Alert>}

            {messages.length === 0 && !error && (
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

            {messages.length > 0 && (
              <div className="mx-auto max-w-3xl space-y-4 pt-10">
                {messages.map((item) => (
                  <MessageBubble key={item._id} message={item} />
                ))}
              </div>
            )}
            {loading && (
              <div className="mx-auto flex max-w-3xl justify-start">
                <div className="rounded-2xl rounded-bl-md border border-[#26344a] bg-[#151f30] px-4 py-3 text-sm text-slate-500">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 px-4 md:px-8">
            <form
              onSubmit={submitMessage}
              className="pointer-events-auto mx-auto flex min-h-22 max-w-155 flex-col rounded-xl border border-[#2b3749] bg-[#171f2d] px-3 py-2 shadow-2xl shadow-black/20"
            >
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                placeholder="Type / for search modes"
                disabled={loading}
                rows={2}
                className="min-h-10.5 w-full resize-none border-0 bg-transparent px-1 py-1 text-sm text-slate-100 outline-none placeholder:text-slate-600"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <button type="button" className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#202b3d]">
                    +
                  </button>
                  <button type="button" className="flex h-8 items-center gap-2 rounded-md px-2 hover:bg-[#202b3d]">
                    <Icon name="search" />
                    Search
                  </button>
                  <button type="button" className="hidden h-8 items-center gap-2 rounded-md px-2 hover:bg-[#202b3d] sm:flex">
                    <Icon name="computer" />
                    Computer
                  </button>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <button type="button" className="rounded-md px-2 py-1.5 hover:bg-[#202b3d]">Model</button>
                  <button type="button" className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-[#202b3d]" aria-label="Microphone">
                    <Icon name="mic" />
                  </button>
                  <Button
                    type="submit"
                    loading={loading}
                    disabled={!message.trim()}
                    className="h-8 w-8 rounded-full bg-slate-100 px-0 py-0 text-slate-900 shadow-none hover:bg-white"
                    aria-label="Send message"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <path d="m5 12 7-7 7 7M12 5v14" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Button>
                </div>
              </div>
            </form>
          </div>

          <footer className="pointer-events-none absolute bottom-2 inset-x-0 hidden text-center text-[10px] text-slate-600 md:block">
            Terms of Service · Privacy Notice
          </footer>
        </section>
      </div>
    </main>
  );
};

export default Dashboard;

function Icon({ name }) {
  const paths = {
    search: "m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z",
    computer: "M3 5h18v12H3zM8 21h8M12 17v4",
    mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11v1a7 7 0 0 0 14 0v-1M12 19v3",
    media: "M4 7h16v10H4zM8 7V5h8v2",
    menu: "M4 6h16M4 12h16M4 18h16",
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}