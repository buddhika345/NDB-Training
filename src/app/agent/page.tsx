"use client";

import { useEffect } from "react";

export default function AgentPage() {

  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (!token) {
      window.location.href =
        "/login";
      return;
    }
  }, []);

  return (
    <iframe
      src="https://v0-ai-prompt-injection-lab.vercel.app/"
      className="w-full h-screen border-0"
    />
  );
}