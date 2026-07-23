"use client";

import { useEffect, useState } from "react";
import socket from "@/app/socket";

export default function ChatPage() {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);


  // SEND MESSAGE
  const sendMessage = () => {

    if (!message.trim()) return;

    socket.emit("send_message", {
      text: message,
    });

    setMessage("");
  };


  // RECEIVE MESSAGE
  useEffect(() => {

    socket.on("receive_message", (data) => {

      setMessages((prev) => [...prev, data]);

    });

    return () => {
      socket.off("receive_message");
    };

  }, []);


  return (

    <div className="min-h-screen flex flex-col items-center p-5">

      <h1 className="text-3xl font-bold mb-5">
        Real Time Chat
      </h1>


      <div className="w-full max-w-md border rounded p-4 h-[400px] overflow-y-auto">

        {messages.map((msg, index) => (

          <div
            key={index}
            className="bg-gray-200 rounded p-2 mb-2"
          >
            {msg.text}
          </div>

        ))}

      </div>


      <div className="flex gap-2 mt-4 w-full max-w-md">

        <input
          type="text"
          placeholder="Type message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-2 rounded flex-1"
        />

        <button
          onClick={sendMessage}
          className="bg-black text-white px-4 rounded"
        >
          Send
        </button>

      </div>

    </div>
  );
}