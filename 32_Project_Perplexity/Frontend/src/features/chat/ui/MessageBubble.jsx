import ReactMarkdown from "react-markdown";

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm md:max-w-[70%] ${
          isUser
            ? "rounded-br-md bg-indigo-600 text-white"
            : "rounded-bl-md border border-slate-800 bg-slate-900/90 text-slate-200"
        }`}
      >
        <ReactMarkdown
          components={{
            p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
            ul: ({ children }) => <ul className="mb-2 ml-5 list-disc last:mb-0">{children}</ul>,
            ol: ({ children }) => <ol className="mb-2 ml-5 list-decimal last:mb-0">{children}</ol>,
            li: ({ children }) => <li className="mb-1 last:mb-0">{children}</li>,
            strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
            em: ({ children }) => <em className="italic">{children}</em>,
            code: ({ children, className, ...props }) =>
              className ? (
                <code className={`${className} text-xs`} {...props}>
                  {children}
                </code>
              ) : (
                <code className="rounded bg-black/20 px-1 py-0.5 text-xs" {...props}>
                  {children}
                </code>
              ),
            pre: ({ children }) => (
              <pre className="mb-2 max-w-full overflow-x-auto rounded-lg bg-black/30 p-3 last:mb-0">
                {children}
              </pre>
            ),
            a: ({ children, ...props }) => (
              <a
                className="underline underline-offset-2"
                target="_blank"
                rel="noopener noreferrer"
                {...props}
              >
                {children}
              </a>
            ),
          }}
        >
          {message.content || ""}
        </ReactMarkdown>
      </div>
    </div>
  );
}
