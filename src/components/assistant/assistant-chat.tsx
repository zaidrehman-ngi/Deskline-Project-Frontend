"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { ask } from "@/actions/assistant";

type Message = {
  id: number;
  from: "user" | "assistant" | "error";
  text: string;
};

const MAX_LENGTH = 500;

const EXAMPLES = [
  "What is still open for me?",
  "What did the agent say about my latest ticket?",
  "How do I clear my browser cache?",
];

const bubbleClass: Record<Message["from"], string> = {
  user: "ml-auto rounded-br-sm bg-blue-600 text-white",
  assistant: "mr-auto rounded-bl-sm border bg-white text-gray-800 shadow-sm",
  error: "mr-auto rounded-bl-sm border border-red-200 bg-red-50 text-red-700",
};

export default function AssistantChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [isPending, startTransition] = useTransition();
  const nextId = useRef(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isPending]);

  function addMessage(from: Message["from"], text: string) {
    const id = nextId.current++;
    setMessages((current) => [...current, { id, from, text }]);
  }

  function pickExample(text: string) {
    setQuestion(text);
    inputRef.current?.focus();
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = question.trim();
    if (!text || isPending) {
      return;
    }

    addMessage("user", text);
    setQuestion("");

    startTransition(async () => {
      const result = await ask(text);
      if ("answer" in result) {
        addMessage("assistant", result.answer);
      } else {
        addMessage("error", result.error);
        setQuestion(text);
      }
    });
  }

  return (
    <div className="card flex h-[70vh] flex-col overflow-hidden">
      <div
        className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-4"
        aria-live="polite"
      >
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
            <p className="text-sm text-gray-500">
              Ask a question about an IT problem to get started.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {EXAMPLES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => pickExample(example)}
                  className="rounded-full border bg-white px-3 py-1.5 text-sm text-gray-700 shadow-sm hover:border-blue-300 hover:text-blue-700"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((message) => (
          <p
            key={message.id}
            role={message.from === "error" ? "alert" : undefined}
            className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${bubbleClass[message.from]}`}
          >
            {message.text}
          </p>
        ))}
        {isPending && (
          <p className="mr-auto max-w-[80%] rounded-2xl rounded-bl-sm border bg-white px-4 py-2.5 text-sm text-gray-500 shadow-sm">
            Thinking...
          </p>
        )}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2 border-t bg-white p-3">
        <label htmlFor="question" className="sr-only">
          Your question
        </label>
        <input
          ref={inputRef}
          id="question"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={MAX_LENGTH}
          placeholder="Type your question..."
          autoComplete="off"
          className="field flex-1"
        />
        <button
          type="submit"
          disabled={isPending || !question.trim()}
          className="btn-primary"
        >
          {isPending ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}
