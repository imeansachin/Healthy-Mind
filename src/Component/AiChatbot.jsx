import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Send, Stethoscope, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";

function AiChatbot() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! I’m your Healthy Mind Assistant. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const GenerateAns = async (question) => {
    try {
      const result = await axios({
        url: "YOUR_GEMINI_API_URL",
        method: "post",
        data: {
          contents: [
            {
              parts: [
                {
                  text: `You are a kind and helpful mental wellness assistant.
                  Give short and clear answers.
                  If user speaks Hinglish, reply in Hinglish.
                  Question: ${question}`,
                },
              ],
            },
          ],
        },
      });

      return result.data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error(error);
      return "⚠️ Sorry, I am unable to respond right now.";
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    const question = input;
    setInput("");
    setIsTyping(true);

    const response = await GenerateAns(question);

    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: response,
      },
    ]);

    setIsTyping(false);
  };

  return (
    <div className="md:ml-80 min-h-screen bg-gradient-to-br from-blue-100 via-teal-100 to-green-100 flex justify-center items-center p-2 sm:p-4">

      <div className="w-full max-w-5xl h-[100vh] md:h-[95vh] bg-white/80 backdrop-blur-lg shadow-2xl rounded-none md:rounded-3xl flex flex-col overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4 flex items-center justify-center relative">

          <button
            onClick={() => navigate("/Profile")}
            className="absolute left-4"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-2">
            <Stethoscope className="w-6 h-6 md:w-7 md:h-7" />

            <h1 className="font-bold text-base sm:text-lg md:text-2xl">
              Healthy Mind Assistant
            </h1>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 bg-gradient-to-b from-white to-blue-50 space-y-4">

          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={`flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[80%] px-4 py-3 rounded-2xl shadow-md ${
                  msg.sender === "user"
                    ? "bg-teal-600 text-white rounded-br-none"
                    : "bg-gray-100 text-gray-800 rounded-bl-none"
                }`}
              >
                <ReactMarkdown>
                  {msg.text}
                </ReactMarkdown>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <div className="text-gray-500 italic animate-pulse">
              🤖 Typing...
            </div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        {/* Input */}
        <div className="p-3 border-t bg-white flex items-center gap-2">

          <input
            type="text"
            placeholder="Ask anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && handleSend()
            }
            className="flex-1 border rounded-full px-4 py-3 text-sm sm:text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
          />

          <button
            onClick={handleSend}
            className="bg-teal-600 hover:bg-teal-700 text-white p-3 rounded-full transition duration-300"
          >
            <Send className="w-5 h-5 md:w-6 md:h-6" />
          </button>

        </div>

      </div>
    </div>
  );
}

export default AiChatbot;