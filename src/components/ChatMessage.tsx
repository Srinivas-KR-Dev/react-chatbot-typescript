import ProjectChatbotImage from "../assets/project-chatbot.svg";
import UserProfileImage from "../assets/profile-1.jpeg";
import dayjs from "dayjs";
import type { ReactNode } from "react";
import { useTheme } from "../context/useTheme.ts";

type ChatMessageProps = {
  message: string | ReactNode;
  sender: string;
  time?: number;
  isLoading?: boolean;
};

function ChatMessage({ message, sender, time, isLoading }: ChatMessageProps) {
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";

  const bubbleClassName = isLoading
    ? isDarkMode
      ? "mx-2 mb-3.5 inline-flex min-h-12 items-center justify-center rounded-[10px] bg-slate-800 px-3 py-2 text-slate-100 max-sm:mx-1.5 max-sm:mb-3"
      : "mx-2 mb-3.5 inline-flex min-h-12 items-center justify-center rounded-[10px] bg-slate-100 px-3 py-2 text-slate-900 max-sm:mx-1.5 max-sm:mb-3"
    : sender === "user"
      ? isDarkMode
        ? "mx-2 mb-3.5 max-w-95 rounded-[10px] bg-blue-950 px-4 py-3 text-[0.95rem] leading-[1.45] text-blue-100 max-sm:mx-1.5 max-sm:mb-3 max-sm:max-w-60 max-sm:px-3.5 max-sm:py-3"
        : "mx-2 mb-3.5 max-w-95 rounded-[10px] bg-blue-100 px-4 py-3 text-[0.95rem] leading-[1.45] text-blue-900 max-sm:mx-1.5 max-sm:mb-3 max-sm:max-w-60 max-sm:px-3.5 max-sm:py-3"
      : isDarkMode
        ? "mx-2 mb-3.5 max-w-95 rounded-[10px] bg-slate-800 px-4 py-3 text-[0.95rem] leading-[1.45] text-slate-100 max-sm:mx-1.5 max-sm:mb-3 max-sm:max-w-60 max-sm:px-3.5 max-sm:py-3"
        : "mx-2 mb-3.5 max-w-95 rounded-[10px] bg-slate-100 px-4 py-3 text-[0.95rem] leading-[1.45] text-slate-900 max-sm:mx-1.5 max-sm:mb-3 max-sm:max-w-60 max-sm:px-3.5 max-sm:py-3";

  return (
    <div
      className={
        sender === "user" ? "flex items-start justify-end" : "flex items-start"
      }
    >
      {sender === "robot" && (
        <img
          src={ProjectChatbotImage}
          alt="project chatbot"
          width="45"
          height="45"
          className="h-11.25 w-11.25 rounded-full border border-slate-200 object-cover max-sm:h-10 max-sm:w-10"
        />
      )}
      <div className={bubbleClassName}>
        {message}
        {time && (
          <div
            className={
              isDarkMode
                ? "mt-1.5 text-[0.68rem] text-slate-400"
                : "mt-1.5 text-[0.68rem] text-slate-500"
            }
          >
            {dayjs(time).format("h:mma")}
          </div>
        )}
      </div>

      {sender === "user" && (
        <img
          src={UserProfileImage}
          alt="user"
          width="45"
          height="45"
          className="h-11.25 w-11.25 rounded-full border border-slate-200 object-cover max-sm:h-10 max-sm:w-10"
        />
      )}
    </div>
  );
}

export default ChatMessage;
