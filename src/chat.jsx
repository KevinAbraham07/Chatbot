import { useState, useRef, useEffect } from "react";
import axios from "axios";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const messageToSend = input;
    setLoading(true);
    setInput("");

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: messageToSend,
      });

      const replyArray = res.data.reply;

      const newMessages = replyArray.map((text, idx) => ({
        text,
        sender: idx === 0 ? "user" : "bot",
      }));

      setMessages((prev) => [...prev, ...newMessages]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { text: `Error: ${err.message}`, sender: "bot" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="w-full border">
      <div
        className="w-full max-w-[1600px] mx-auto" // <- wider and centered
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          borderRadius: "8px",
          height: "400px", // optional: taller chat box
          overflowY: "auto",
          marginBottom: "10px",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className="pb-2"
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              marginBottom: "5px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "6px 12px",
                borderRadius: "15px",
                backgroundColor: msg.sender === "user" ? "#1c6ce4ff" : "#eee",
                color: msg.sender === "user" ? "#fff" : "#000",
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div style={{ display: "flex" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: "8px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
          disabled={loading}
        />
        <button
          onClick={handleSend}
          style={{
            marginLeft: "5px",
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#4caf50",
            color: "#fff",
            cursor: loading ? "not-allowed" : "pointer",
          }}
          disabled={loading}
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
};

export default Chat;
