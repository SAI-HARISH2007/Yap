import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { users } from '@/lib/data';
import { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Check, CheckCheck } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
  loggedInUserId: string;
}

export default function MessageBubble({
  message,
  loggedInUserId,
}: MessageBubbleProps) {
  const isSender = message.senderId === loggedInUserId;
  const senderDetails = users.find((u) => u.id === message.senderId);

  const ReadReceipt = () => {
    if (!isSender) return null;

    if (message.status === 'read') {
      return <CheckCheck className="h-4 w-4 text-primary" />;
    }
    if (message.status === 'delivered') {
      return <CheckCheck className="h-4 w-4 text-muted-foreground" />;
    }
    return <Check className="h-4 w-4 text-muted-foreground" />;
  };

  return (
    <div
      className={cn(
        'flex items-end gap-3',
        isSender ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {!isSender && (
        <Avatar className="h-8 w-8">
          <AvatarImage src={senderDetails?.avatar} alt={senderDetails?.name} data-ai-hint="person portrait" />
          <AvatarFallback>{senderDetails?.name.charAt(0)}</AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-[75%] rounded-lg p-3 shadow-sm',
          isSender
            ? 'bg-sender text-sender-foreground rounded-br-none'
            : 'bg-muted rounded-bl-none'
        )}
      >
        <p className="text-sm">{message.content}</p>
        <div className="mt-1 flex items-center justify-end gap-2">
          <p className="text-xs text-muted-foreground">
            {format(new Date(message.timestamp), 'p')}
          </p>
          <ReadReceipt />
        </div>
      </div>
    </div>
  );
}
