import { getAIResponse } from '../lib/ai';
import { useState } from 'react'
import { chatMessages1 } from './Chat_Message';

export type ChatDataType = {
  [id: string]: {
    name: string;
    messages: chatMessages1[];
  };
};

export type chatInputProps = {
  setChatMessages: (value: chatMessages1[]) => void,
  chatMessages: chatMessages1[],
  ID: string | null,
  setID: (value: string | null) => void,
  chatData: ChatDataType;
  setChatData: (value: ChatDataType) => void,
  onFirstSend?: () => void
}

export const Chat_input = ({
  setChatMessages, chatMessages,
  ID, setID,
  chatData, setChatData,
  onFirstSend
}: chatInputProps) => {

  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);

  function saveInputMessage(e: React.ChangeEvent<HTMLInputElement>) {
    setInputText(e.target.value);
  }

  async function sendMessage() {
    if (!inputText.trim() || isSending) return;

    setIsSending(true);
    if (onFirstSend) onFirstSend();

    const userMsg = { message: inputText, sender: 'user' as const, id: crypto.randomUUID() };
    const tempBotMsg = { message: '...', sender: 'robot' as const, id: crypto.randomUUID() };

    const newMessages = [
      ...chatMessages,
      userMsg,
      tempBotMsg
    ];

    setChatMessages(newMessages);
    setInputText('');

    let aiResponse = 'Sorry, I had trouble responding.';
    try {
      aiResponse = await getAIResponse(inputText);
    } catch (error) {
      console.error('AI error:', error);
    }

    const updatedMessages = newMessages.map(msg =>
      msg.id === tempBotMsg.id
        ? { ...msg, message: aiResponse }
        : msg
    );

    setChatMessages(updatedMessages);

    let activeID: string | null = ID;

    if (!ID) {
      const newID = crypto.randomUUID();
      setID(newID);
      activeID = newID;

      const newChatName = `Chat N:${Object.keys(chatData).length + 1}`;

      const newData = {
        ...chatData,
        [newID]: {
          name: newChatName,
          messages: updatedMessages
        }
      };

      setChatData(newData);
      localStorage.setItem("chat_data", JSON.stringify(newData));
      history.pushState({}, "", `${window.location.pathname}?id=${newID}`);
    } else {
      const updated = {
        ...chatData,
        [activeID!]: {
          ...chatData[activeID!],
          messages: updatedMessages
        }
      };

      setChatData(updated);
      localStorage.setItem("chat_data", JSON.stringify(updated));
    }

    setIsSending(false);
  }

  return (
    <div className="chat-input-wrapper flex flex-col justify-center items-center gap-3 w-full max-w-[1000px] mx-auto my-5 px-4 box-border">
      <input
        onChange={saveInputMessage}
        value={inputText}
        placeholder="Ask me"
        disabled={isSending}
        onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
        className="chat-input-field w-full max-w-[700px] h-12 px-4 md:px-[18px] text-base rounded-xl border-none outline-none transition-all duration-200 shadow-[0_4px_15px_rgba(0,0,0,0.1)] placeholder:text-slate-400 focus:-translate-y-px focus:shadow-[0_6px_20px_rgba(0,0,0,0.15)] disabled:opacity-60 bg-white"
      />
      <button
        onClick={sendMessage}
        className="chat-input-button w-[100px] h-11 bg-emerald-500 text-white font-bold text-[15px] rounded-xl border-none cursor-pointer transition-all duration-200 shadow-[0_4px_12px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-[0_8px_20px_rgba(16,185,129,0.4)] active:translate-y-0 disabled:opacity-60"
        disabled={isSending}
      >
        {isSending ? '...' : 'send'}
      </button>
    </div>
  );
};