"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { ask } from "@/actions/assistant";

type Message = {
  id: number;
  from: "user" | "assistant" | "error";
  text: string;
};

const MAX_LENGTH = 500;

const bubbleClass: Record<Message["from"], string> = {
  user: "ml-auto bg-blue-600 text-white",
  assistant: "mr-auto border bg-white",
  error: "mr-auto border border-red-200 bg-red-50 text-red-700",
};

export default function AssistantChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [isPending, startTransition] = useTransition();
  const nextId = useRef(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isPending]);

  function addMessage(from: Message["from"], text: string) {
    const id = nextId.current++;
    setMessages((current) => [...current, { id, from, text }]);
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
    <div className="flex h-[70vh] flex-col rounded border bg-gray-50">
      <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
        {messages.length === 0 && (
          <p className="text-center text-sm text-gray-500">
            Ask a question about an IT problem to get started.
          </p>
        )}
        {messages.map((message) => (
          <p
            key={message.id}
            role={message.from === "error" ? "alert" : undefined}
            className={`max-w-[80%] whitespace-pre-wrap rounded px-3 py-2 text-sm ${bubbleClass[message.from]}`}
          >
            {message.text}
          </p>
        ))}
        {isPending && (
          <p className="mr-auto max-w-[80%] rounded border bg-white px-3 py-2 text-sm text-gray-500">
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
          id="question"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={MAX_LENGTH}
          placeholder="Type your question..."
          autoComplete="off"
          className="flex-1 rounded border px-3 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={isPending || !question.trim()}
          className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isPending ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}
