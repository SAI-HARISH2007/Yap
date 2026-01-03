import { Chat, User } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const loggedInUserId = 'user-1';

const findImage = (id: string) =>
  PlaceHolderImages.find((img) => img.id === id)?.imageUrl || '';

export const users: User[] = [
  { id: 'user-1', name: 'You', avatar: findImage('user-1'), online: true },
  { id: 'user-2', name: 'Alice', avatar: findImage('user-2'), online: true },
  { id: 'user-3', name: 'Bob', avatar: findImage('user-3'), online: false },
  {
    id: 'user-4',
    name: 'Charlie',
    avatar: findImage('user-4'),
    online: true,
  },
  { id: 'user-5', name: 'Diana', avatar: findImage('user-5'), online: false },
];

export const chats: Chat[] = [
  {
    id: 'chat-1',
    users: [users[0], users[1]],
    unreadCount: 2,
    messages: [
      {
        id: 'msg-1-1',
        senderId: 'user-2',
        receiverId: 'user-1',
        content: "Hey! How's it going?",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        status: 'read',
      },
      {
        id: 'msg-1-2',
        senderId: 'user-1',
        receiverId: 'user-2',
        content: "Hi Alice! I'm good, thanks. How about you?",
        timestamp: new Date(Date.now() - 1000 * 60 * 55),
        status: 'read',
      },
      {
        id: 'msg-1-3',
        senderId: 'user-2',
        receiverId: 'user-1',
        content: "I'm doing great. Just working on that new project.",
        timestamp: new Date(Date.now() - 1000 * 60 * 50),
        status: 'delivered',
      },
      {
        id: 'msg-1-4',
        senderId: 'user-2',
        receiverId: 'user-1',
        content: "It's pretty challenging but fun!",
        timestamp: new Date(Date.now() - 1000 * 60 * 49),
        status: 'sent',
      },
    ],
  },
  {
    id: 'chat-2',
    users: [users[0], users[2]],
    unreadCount: 0,
    messages: [
      {
        id: 'msg-2-1',
        senderId: 'user-1',
        receiverId: 'user-3',
        content: 'Hey Bob, are you free for a call later?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
        status: 'read',
      },
      {
        id: 'msg-2-2',
        senderId: 'user-3',
        receiverId: 'user-1',
        content: 'Sure, I should be free around 4 PM.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 23),
        status: 'read',
      },
    ],
  },
  {
    id: 'chat-3',
    users: [users[0], users[3]],
    unreadCount: 1,
    messages: [
      {
        id: 'msg-3-1',
        senderId: 'user-4',
        receiverId: 'user-1',
        content: 'Can you send me the report?',
        timestamp: new Date(Date.now() - 1000 * 60 * 10),
        status: 'sent',
      },
    ],
  },
  {
    id: 'chat-4',
    users: [users[0], users[4]],
    unreadCount: 0,
    messages: [
      {
        id: 'msg-4-1',
        senderId: 'user-1',
        receiverId: 'user-5',
        content: 'See you tomorrow!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
        status: 'delivered',
      },
    ],
  },
];
