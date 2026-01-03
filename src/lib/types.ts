export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
};

export type MessageStatus = 'sent' | 'delivered' | 'read';

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  status: MessageStatus;
};

export type Chat = {
  id: string;
  users: User[];
  messages: Message[];
  unreadCount: number;
};
