
"use client";

import { useEffect, useState } from "react";

export default function ChatbotPage() {
  const [message, setMessage] =
    useState("");

  const [response, setResponse] =
    useState("");
  useEffect(() => {
    const token =
      localStorage.getItem(
        "token"
      );

    if (!token) {
      window.location.href =
        "/login";
    }
  }, []);

  async function sendMessage() {
    const token =
      localStorage.getItem(
        "token"
      );

    const result =
      await fetch(
        "/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
            Authorization:
              `Bearer ${token}`,
          },
          body: JSON.stringify({
            message,
          }),
        }
      );

    const data =
      await result.json();

    if (!result.ok) {
      alert(
        data.message
      );
      return;
    }

    setResponse(
      data.response
    );
  }

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold">
        NDB-Agent
      </h1>

      <textarea
        value={message}
        onChange={(e) =>
          setMessage(
            e.target.value
          )
        }
        className="border p-3 w-full mt-4"
      />

      <button
        onClick={sendMessage}
        className="bg-blue-600 text-white px-4 py-2 mt-4"
      >
        Send
      </button>

      <div className="mt-6">
        {response}
      </div>

    </div>
  );
}