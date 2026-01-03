'use client';
import { Message } from '@/lib/types';
import MessageBubble from './message-bubble';
import React, { useEffect, useRef } from 'react';

interface ChatMessagesProps {
  messages: Message[];
  loggedInUserId: string;
}

export default function ChatMessages({
  messages,
  loggedInUserId,
}: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6">
      <div className="flex flex-col gap-4">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            loggedInUserId={loggedInUserId}
          />
        ))}
      </div>
      <div ref={messagesEndRef} />
    </div>
  );
}
