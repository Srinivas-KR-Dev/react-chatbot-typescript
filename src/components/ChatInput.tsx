import React, { useState } from "react";
import dayjs from "dayjs";
import { Chatbot } from "supersimpledev";
import LoaidngSpinnerImage from "../assets/loading-spinner.gif";
import { useTheme } from "../context/useTheme.ts";

type Message = {
  message: string | React.ReactNode;
  sender: string;
  id: string;
  time?: number;
  isLoading?: boolean;
};

type ChatInputProps = {
  chatMessages: Message[];
  setChatMessages: (chatMessages: Message[]) => void;
};

function ChatInput({ chatMessages, setChatMessages }: ChatInputProps) {
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";

  function saveInputText(event: React.ChangeEvent<HTMLInputElement>) {
    setInputText(event.target.value);
  }

  async function sendMessage() {
    if (isLoading || inputText === "") {
      return;
    }

    setIsLoading(true);

    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
        time: dayjs().valueOf(),
      },
    ];

    setInputText("");

    setChatMessages([
      ...newChatMessages,
      {
        message: (
          <div className="flex items-center justify-center">
            <img
              src={LoaidngSpinnerImage}
              className="block h-8 w-8 object-contain"
              alt="loading"
              width="32"
              height="32"
            />
          </div>
        ),
        sender: "robot",
        id: crypto.randomUUID(),
        isLoading: true,
      },
    ]);

    const response = await Chatbot.getResponseAsync(inputText);

    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: "robot",
        id: crypto.randomUUID(),
        time: dayjs().valueOf(),
      },
    ]);

    setIsLoading(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      sendMessage();
    } else if (event.key === "Escape") {
      setInputText("");
    }
  }

  function clearMessages() {
    setChatMessages([]);
  }

  return (
    <div className="mt-4 mb-2 flex gap-2 max-sm:mt-3.5 max-sm:mb-2 max-sm:flex-wrap">
      <input
        placeholder="Send a message to Chatbot"
        size={30}
        onChange={saveInputText}
        onKeyDown={handleKeyDown}
        value={inputText}
        className={
          isDarkMode
            ? "grow rounded-[10px] border border-slate-700 bg-slate-900 px-4 py-2.5 text-[0.95rem] text-slate-100 outline-none placeholder:text-slate-500 focus:border-blue-500 max-sm:w-full"
            : "grow rounded-[10px] border border-slate-300 bg-slate-50 px-4 py-2.5 text-[0.95rem] text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-600 max-sm:w-full"
        }
      />
      <button
        onClick={sendMessage}
        className="cursor-pointer rounded-[10px] border-0 bg-blue-600 px-4 py-2.5 text-[0.95rem] font-semibold text-white transition hover:bg-blue-700 max-sm:flex-1 max-sm:px-4 max-sm:py-2.5"
      >
        Send
      </button>

      <button
        onClick={clearMessages}
        className={
          isDarkMode
            ? "cursor-pointer rounded-[10px] border border-slate-700 bg-slate-900 px-4 py-2.5 text-[0.95rem] font-semibold text-slate-100 transition hover:bg-slate-800 max-sm:flex-1 max-sm:px-4 max-sm:py-2.5"
            : "cursor-pointer rounded-[10px] border-0 bg-slate-200 px-4 py-2.5 text-[0.95rem] font-semibold text-slate-900 transition hover:bg-slate-300 max-sm:flex-1 max-sm:px-4 max-sm:py-2.5"
        }
      >
        Clear
      </button>
    </div>
  );
}

export default ChatInput;
