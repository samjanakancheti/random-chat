import React, { useEffect, useState, useRef, useContext } from "react";
import { io } from "socket.io-client";
import getBackendURL from "../config.js";
import logo from "../assets/logo.png";
import { ThemeContext } from "../theme.js";

export default function ChatPage() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const [strangerConnected, setStrangerConnected] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const s = io(getBackendURL(), {
      transports: ["polling", "websocket"],
      upgrade: true,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 500,
      withCredentials: false,
    });

    setSocket(s);

    // Tell backend we want to join queue
    s.on("connect", () => {
      s.emit("join-queue");
    });

    s.on("waiting", () => setConnected(true));
    s.on("connected", () => setStrangerConnected(true));

    s.on("message", (msg) =>
      setMessages((prev) => [...prev, { from: "stranger", text: msg }])
    );

    s.on("typing", () => {
      setTyping(true);
      setTimeout(() => setTyping(false), 1500);
    });

    s.on("stranger-disconnected", () => {
      alert("Stranger disconnected.");
      window.location.reload();
    });

    return () => s.disconnect();
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;
    socket.emit("message", input);
    setMessages((prev) => [...prev, { from: "me", text: input }]);
    setInput("");
  };

  if (!connected)
    return <h2 style={{ padding: 30 }}>⏳ Connecting to MeetNew servers…</h2>;

  if (connected && !strangerConnected)
    return <h2 style={{ padding: 30 }}>🔍 Finding a stranger…</h2>;

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <header
        style={{
          padding: 10,
          background: theme.primary,
          color: "white",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <img src={logo} style={{ width: 40 }} />
          <strong>MeetNew</strong>
        </div>

        <button onClick={toggleTheme} style={{ padding: 6 }}>
          Theme
        </button>
      </header>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: 10,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              alignSelf: m.from === "me" ? "flex-end" : "flex-start",
              background: m.from === "me" ? theme.primary : "#eee",
              color: m.from === "me" ? "white" : "black",
              padding: 10,
              borderRadius: 8,
              maxWidth: "70%",
            }}
          >
            {m.text}
          </div>
        ))}

        {typing && <div style={{ opacity: 0.6 }}>Stranger is typing…</div>}

        <div ref={chatEndRef}></div>
      </div>

      <div style={{ padding: 10, display: "flex", gap: 10 }}>
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            socket.emit("typing");
          }}
          style={{ flex: 1, padding: 10 }}
          placeholder="Say something..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
