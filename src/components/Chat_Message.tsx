import { useEffect, useRef } from 'react'
import RobotPicture from '../assets/robot.png'
import UserPicture from '../assets/user.png'

export type chatMessages1 = {
  id: string,
  sender: string,
  message: string
}

export const Chat_Message = ({ chatMessages }: { chatMessages: chatMessages1[] }) => {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [chatMessages]);

  return (
    <div
      ref={listRef}
      className="message-list flex flex-col w-full max-w-[1000px] flex-1 overflow-y-auto pt-5 pr-5 pb-[100px] pl-5 gap-5 box-border"
    >
      {chatMessages.map(chat => (
        <div
          key={chat.id}
          className={
            chat.sender === 'robot'
              ? 'message-bubble message-bubble--robot flex items-start gap-3 max-w-[800px] px-4 py-3 rounded-[18px] text-[15px] leading-normal break-words self-start bg-slate-200 rounded-bl-[4px] text-slate-800'
              : 'message-bubble message-bubble--user flex items-start gap-3 max-w-[800px] px-4 py-3 rounded-[18px] text-[15px] leading-normal break-words self-end bg-blue-500 text-white rounded-br-[4px] flex-row-reverse'
          }
        >
          {chat.sender === 'robot' && <img src={RobotPicture} width="30" className="message-avatar w-[38px] h-[38px] rounded-full shrink-0 object-cover" />}
          {chat.message}
          {chat.sender === 'user' && <img src={UserPicture} width="30" className="message-avatar w-[38px] h-[38px] rounded-full shrink-0 object-cover" />}
        </div>
      ))}
    </div>
  );
};