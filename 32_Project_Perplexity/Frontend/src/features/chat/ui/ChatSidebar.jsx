export default function ChatSidebar({
  chats,
  activeChatId,
  onSelectChat,
  onNewChat,
  user,
}) {
  return (
    <aside className="hidden h-full w-62 shrink-0 flex-col border-r border-[#1b2737] bg-[#0d1524] px-3 py-3 text-[#cbd5e1] md:flex">
      <div className="flex h-10 items-center justify-between px-1">
        <button type="button" className="text-[17px] font-semibold tracking-tight text-white">
          perplexity
        </button>
      </div>

      <nav className="mt-3 space-y-0.5">
        <SidebarAction icon="plus" label="New session" onClick={onNewChat} />
      </nav>

      <div className="mt-5 min-h-0 flex-1">
        <p className="px-2 text-xs font-medium text-slate-400">Sessions</p>
        <div className="mt-1 max-h-36 space-y-0.5 overflow-y-auto">
          {Object.values(chats || {}).map((chat) => (
            <button
              type="button"
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={`w-full truncate rounded-md px-2 py-2 text-left text-xs transition ${
                activeChatId === chat.id
                  ? "bg-[#19253a] text-white"
                  : "text-slate-500 hover:bg-[#121d2e] hover:text-slate-300"
              }`}
            >
              {chat.title || "New chat"}
            </button>
          ))}
          {Object.values(chats || {}).length === 0 && (
            <p className="px-2 py-2 text-xs text-slate-600">No recent sessions</p>
          )}
        </div>
      </div>

      <button
        type="button"
        className="flex h-12 items-center justify-between border-t border-[#1b2737] px-2 text-xs"
      >
        <span className="flex items-center gap-2 text-slate-300">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-600 text-[10px]">
            {user?.username?.[0]?.toUpperCase() || "S"}
          </span>
          {user?.username || "User"}
        </span>
        <span className="text-slate-500">View plans</span>
      </button>
    </aside>
  );
}

function SidebarAction({ icon, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-8 w-full items-center gap-3 rounded-md px-2 text-sm text-slate-300 hover:bg-[#121d2e] hover:text-white"
    >
      <Icon name={icon} />
      <span>{label}</span>
    </button>
  );
}

function Icon({ name }) {
  const paths = {
    plus: "M12 5v14M5 12h14",
    bolt: "m13 2-9 12h7l-1 8 9-12h-7l1-8Z",
    artifacts: "M12 3v18M5 8l7-5 7 5M5 16l7 5 7-5",
    plugins: "M8 3v4H4v5h4v7h4v-7h4V7h-4V3",
    dots: "M5 12h.01M12 12h.01M19 12h.01",
    search: "m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z",
    panel: "M4 4h16v16H4zM9 4v16",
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
