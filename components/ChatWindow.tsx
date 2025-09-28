
import React, { useRef, useEffect } from 'react';
import type { Message } from '../types';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const endOfMessagesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 p-4 overflow-y-auto custom-scrollbar bg-center bg-cover" style={{ backgroundImage: "url('https://picsum.photos/seed/telegram-bg/800/1200')"}}>
      <div className="bg-black bg-opacity-50 p-2 rounded-lg">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            } mb-3`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-xl text-white ${
                msg.sender === 'user'
                  ? 'bg-sky-700 rounded-br-none'
                  : 'bg-[#26323e] rounded-bl-none'
              }`}
            >
              <div className="prose prose-sm prose-invert text-white">{msg.content}</div>
              <div className="text-right text-xs text-gray-400 mt-1">
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start mb-3">
            <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-xl bg-[#26323e] rounded-bl-none text-white flex items-center">
                <div className="typing-indicator">
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                </div>
            </div>
          </div>
        )}
        <div ref={endOfMessagesRef} />
         <style>{`
          .typing-indicator { display: flex; align-items: center; }
          .typing-indicator .dot { height: 8px; width: 8px; background-color: #888; border-radius: 50%; margin: 0 2px; animation: wave 1.3s linear infinite; }
          .typing-indicator .dot:nth-child(2) { animation-delay: -1.1s; }
          .typing-indicator .dot:nth-child(3) { animation-delay: -0.9s; }
          @keyframes wave { 0%, 60%, 100% { transform: initial; } 30% { transform: translateY(-8px); } }
        `}</style>
      </div>
    </div>
  );
};

export default ChatWindow;
