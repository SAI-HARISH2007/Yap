'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Chat } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, isToday, isYesterday } from 'date-fns';
import { CircleUserRound, Search } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

interface ChatListProps {
  chats: Chat[];
  selectedChat: Chat | null;
  onSelectChat: (chat: Chat) => void;
  loggedInUserId: string;
}

export default function ChatList({
  chats,
  selectedChat,
  onSelectChat,
  loggedInUserId,
}: ChatListProps) {
  const formatTimestamp = (timestamp: Date) => {
    if (isToday(timestamp)) {
      return format(timestamp, 'p');
    }
    if (isYesterday(timestamp)) {
      return 'Yesterday';
    }
    return format(timestamp, 'P');
  };

  return (
    <div className="flex h-full flex-col">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold font-headline">Chats</h1>
          <Button variant="ghost" size="icon">
            <CircleUserRound className="h-6 w-6" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search chats..." className="pl-9" />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <nav className="p-2">
          {chats.map((chat) => {
            const user = chat.users.find((u) => u.id !== loggedInUserId);
            if (!user) return null;

            const lastMessage = chat.messages[chat.messages.length - 1];

            return (
              <button
                key={chat.id}
                onClick={() => onSelectChat(chat)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg p-3 text-left transition-all hover:bg-accent/50',
                  selectedChat?.id === chat.id && 'bg-accent'
                )}
              >
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="person portrait" />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {user.online && (
                    <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-online border-2 border-background" />
                  )}
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold truncate">{user.name}</p>
                    {lastMessage && (
                      <p className="text-xs text-muted-foreground">
                        {formatTimestamp(new Date(lastMessage.timestamp))}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-sm text-muted-foreground truncate">
                      {lastMessage?.content}
                    </p>
                    {chat.unreadCount > 0 && (
                      <Badge
                        variant="default"
                        className="bg-primary h-5 w-5 p-0 flex items-center justify-center text-xs"
                      >
                        {chat.unreadCount}
                      </Badge>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>
      </ScrollArea>
    </div>
  );
}
