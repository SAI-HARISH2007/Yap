import { Chat } from '@/components/chat/chat';
import { chats, loggedInUserId } from '@/lib/data';

export default function ChatPage() {
  return <Chat chats={chats} loggedInUserId={loggedInUserId} />;
}
