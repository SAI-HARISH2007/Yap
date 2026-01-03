'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Paperclip, Send, Smile } from 'lucide-react';
import React, { useState, useRef } from 'react';

interface ChatBottombarProps {
  onSendMessage: (message: string) => void;
}

export default function ChatBottombar({ onSendMessage }: ChatBottombarProps) {
  const [message, setMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
      inputRef.current?.focus();
    }
  };

  return (
    <div className="border-t p-4 bg-background/50">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <Button variant="ghost" size="icon" type="button">
          <Smile className="h-5 w-5" />
          <span className="sr-only">Add emoji</span>
        </Button>
        <Button variant="ghost" size="icon" type="button">
          <Paperclip className="h-5 w-5" />
          <span className="sr-only">Attach file</span>
        </Button>
        <Input
          ref={inputRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          autoComplete="off"
          className="flex-1"
        />
        <Button type="submit" size="icon">
          <Send className="h-5 w-5" />
          <span className="sr-only">Send message</span>
        </Button>
      </form>
    </div>
  );
}
