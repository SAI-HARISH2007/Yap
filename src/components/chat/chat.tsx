'use client';
import React, { useState } from 'react';
import { Chat as ChatType, User } from '@/lib/types';
import ChatList from './chat-list';
import ChatMessages from './chat-messages';
import ChatTopbar from './chat-topbar';
import ChatBottombar from './chat-bottombar';

interface ChatProps {
  chats: ChatType[];
  loggedInUserId: string;
}

export function Chat({ chats: initialChats, loggedInUserId }: ChatProps) {
  const [chats, setChats] = useState(initialChats);
  const [selectedChat, setSelectedChat] = useState<ChatType | null>(
    chats[0] || null
  );

  const selectedUser =
    selectedChat?.users.find((user) => user.id !== loggedInUserId) || null;

  const handleSendMessage = (newMessageContent: string) => {
    if (!selectedChat || !selectedUser) return;

    const newMessage = {
      id: `msg-${Date.now()}`,
      senderId: loggedInUserId,
      receiverId: selectedUser.id,
      content: newMessageContent,
      timestamp: new Date(),
      status: 'sent' as const,
    };

    const updatedChats = chats.map((chat) => {
      if (chat.id === selectedChat.id) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
        };
      }
      return chat;
    });

    setChats(updatedChats);
    const updatedSelectedChat = updatedChats.find(
      (chat) => chat.id === selectedChat.id
    );
    if (updatedSelectedChat) setSelectedChat(updatedSelectedChat);
  };

  return (
    <div className="flex h-screen w-full bg-card">
      <div className="w-[350px] min-w-[350px] border-r bg-background/50">
        <ChatList
          chats={chats}
          selectedChat={selectedChat}
          onSelectChat={(chat) => setSelectedChat(chat)}
          loggedInUserId={loggedInUserId}
        />
      </div>
      <div className="flex flex-1 flex-col">
        {selectedChat && selectedUser ? (
          <>
            <ChatTopbar user={selectedUser} />
            <ChatMessages
              messages={selectedChat.messages}
              loggedInUserId={loggedInUserId}
            />
            <ChatBottombar onSendMessage={handleSendMessage} />
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Select a chat to start messaging
          </div>
        )}
      </div>
    </div>
  );
}
