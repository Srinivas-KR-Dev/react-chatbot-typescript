import { useEffect, useState } from "react";
import { Chatbot } from "supersimpledev";
import dayjs from "dayjs";
import ChatInput from "./components/ChatInput.tsx";
import ChatMessages from "./components/ChatMessages.tsx";
import ProjectChatbotImage from "./assets/project-chatbot.svg";
import { useTheme } from "./context/useTheme.ts";

function App() {
  const { theme, toggleTheme } = useTheme();
  const [chatMessages, setChatMessages] = useState(
    JSON.parse(localStorage.getItem("saveMessages")!) || [],
  );

  useEffect(() => {
    const todayDate = dayjs().format("dddd, MMM D");
    const tomorrowDate = dayjs().add(1, "day").format("dddd, MMM D");
    const currentTime = dayjs().format("h:mm A");

    Chatbot.addResponses({
      hello: "Hello! How can I help you today?",
      hi: "Hi! Ask me anything about this chatbot project.",
      hey: "Hey! Nice to see you here.",
      "good morning": "Good morning! Hope you are having a productive day.",
      "what Is Your Name": "ChatBot",
      "what is your name": "ChatBot",
      "who are you": "I am ChatBot, a simple rule-based React chatbot demo.",
      "good Afternoon": "Good Afternoon",
      "good afternoon": "Good Afternoon",
      "good evening": "Good evening!",
      "how are you": "I am doing well. Thanks for asking!",
      "what can you do":
        "I can answer simple questions about dates, time, this project, and a few fun prompts.",
      help: "Try asking about my name, today's date, tomorrow's date, the time, skills, projects, or a unique ID.",
      "what is today date": `Today's date is ${todayDate}.`,
      "what is today's date": `Today's date is ${todayDate}.`,
      "what Is Tomorrows Date": tomorrowDate,
      "what is tomorrows date": tomorrowDate,
      "what is tomorrow's date": tomorrowDate,
      "what time is it": `The current time is ${currentTime}.`,
      time: `The current time is ${currentTime}.`,
      goodbye: "Goodbye. Have a great day!",
      bye: "Bye! Have a great day!",
      "see you": "See you later!",
      "give me a unique id": () =>
        `Sure! Here's a unique ID: ${crypto.randomUUID()}`,
      "can you give me a unique id": () =>
        `Sure! Here's a unique ID: ${crypto.randomUUID()}`,
      "what is react":
        "React is a JavaScript library for building user interfaces.",
      "what is typescript":
        "TypeScript is JavaScript with static typing added on top.",
      "what is vite":
        "Vite is a fast frontend build tool for modern web projects.",
      "what skills do you have":
        "This project shows basic React, TypeScript, CSS, component structure, state management, and localStorage usage.",
      skills:
        "This chatbot project uses React, TypeScript, Vite, CSS, reusable components, and localStorage.",
      "tell me about this project":
        "This is a beginner-friendly chatbot project built with React TypeScript and Vite.",
      project:
        "This project is a simple chatbot web app with custom responses and saved chat history.",
      "what projects do you have":
        "Right now, I can tell you about this chatbot project and the frontend skills used to build it.",
      "who made you":
        "I was configured inside this React project as a beginner chatbot demo.",
      "tell me a joke":
        "Why do programmers prefer dark mode? Because light attracts bugs.",
      joke: "Why did the developer go broke? Because he used up all his cache.",
      "favorite language":
        "For this project, JavaScript and TypeScript are the stars.",
      "what is localstorage":
        "localStorage lets the browser save small pieces of data, like your chat history.",
    });

    (
      Chatbot as typeof Chatbot & { unsuccessfulResponse: string }
    ).unsuccessfulResponse =
      "Sorry, I did not understand that. Try asking about greetings, the date, the time, this project, skills, jokes, or a unique ID.";
  }, []);

  useEffect(() => {
    localStorage.setItem("saveMessages", JSON.stringify(chatMessages));
  }, [chatMessages]);

  const title = `${chatMessages.length} Messages`;
  const isDarkMode = theme === "dark";

  return (
    <>
      <title>{chatMessages.length === 0 ? "Chatbot Project" : title}</title>

      <link rel="icon" href={ProjectChatbotImage} type="image/svg+xml" />

      <div
        className={
          isDarkMode
            ? "mx-auto flex h-dvh w-full max-w-180 flex-col overflow-hidden rounded-[14px] bg-slate-950 px-4 pt-7 pb-2 shadow-[0_8px_22px_rgba(2,6,23,0.35)] max-sm:rounded-none max-sm:px-3 max-sm:pt-4 max-sm:pb-2"
            : "mx-auto flex h-dvh w-full max-w-180 flex-col overflow-hidden rounded-[14px] bg-white px-4 pt-7 pb-2 shadow-[0_3px_12px_rgba(15,23,42,0.07)] max-sm:rounded-none max-sm:px-3 max-sm:pt-4 max-sm:pb-2"
        }
      >
        <div className="mb-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src={ProjectChatbotImage}
                alt="Project chatbot icon"
                className="h-8 w-8 shrink-0 max-sm:h-7 max-sm:w-7"
              />
              <h1
                className={
                  isDarkMode
                    ? "m-0 text-2xl font-semibold text-slate-100 max-sm:text-[1.3rem]"
                    : "m-0 text-2xl font-semibold text-slate-900 max-sm:text-[1.3rem]"
                }
              >
                Project Chatbot
              </h1>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className={
                isDarkMode
                  ? "cursor-pointer rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm font-medium text-slate-100 transition hover:bg-slate-800"
                  : "cursor-pointer rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              }
            >
              {isDarkMode ? "Light mode" : "Dark mode"}
            </button>
          </div>
          <p
            className={
              isDarkMode
                ? "mt-1.5 text-[0.95rem] text-slate-400"
                : "mt-1.5 text-[0.95rem] text-slate-500"
            }
          >
            A simple rule-based React chatbot project.
          </p>
        </div>

        {chatMessages.length === 0 && (
          <p
            className={
              isDarkMode
                ? "mb-4 text-center text-[0.95rem] leading-6 text-slate-400 max-sm:mb-3 max-sm:text-[0.9rem]"
                : "mb-4 text-center text-[0.95rem] leading-6 text-slate-500 max-sm:mb-3 max-sm:text-[0.9rem]"
            }
          >
            Welcome to the chatbot project! Send a message using the textbox
            below.
          </p>
        )}

        <ChatMessages chatMessages={chatMessages} />

        <ChatInput
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
        />
      </div>
    </>
  );
}

export default App;
