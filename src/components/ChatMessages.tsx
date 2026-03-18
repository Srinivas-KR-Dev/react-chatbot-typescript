import { useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import type { ReactNode } from "react";
import { useTheme } from "../context/useTheme.ts";

function useAutoScroll(dependency: unknown) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const containerElem = containerRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [dependency]);

  return containerRef;
}

type ChatMessagesProps = {
  chatMessages: {
    message: string | ReactNode;
    sender: string;
    id: string;
    time?: number;
    isLoading?: boolean;
  }[];
};

function ChatMessages({ chatMessages }: ChatMessagesProps) {
  const chatMessageRef = useAutoScroll(chatMessages);
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";

  return (
    <div
      className={
        isDarkMode
          ? "mt-4 min-h-0 grow overflow-y-auto overflow-x-hidden rounded-xl border border-slate-800 bg-slate-900 px-[0.85rem] py-4 [scrollbar-width:none] max-sm:px-2"
          : "mt-4 min-h-0 grow overflow-y-auto overflow-x-hidden rounded-xl border border-slate-200 bg-white px-[0.85rem] py-4 [scrollbar-width:none] max-sm:px-2"
      }
      ref={chatMessageRef}
    >
      {chatMessages.map((chatMessages) => {
        return (
          <ChatMessage
            message={chatMessages.message}
            sender={chatMessages.sender}
            key={chatMessages.id}
            time={chatMessages.time}
            isLoading={chatMessages.isLoading}
          />
        );
      })}
    </div>
  );
}

export default ChatMessages;
