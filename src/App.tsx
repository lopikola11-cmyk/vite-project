import { useState, useEffect } from 'react'
import { Chat_input } from './components/Chat_input';
import { Chat_Message } from './components/Chat_Message';
import { AiStyling } from './components/AiStyling';
import { chatMessages1 } from './components/Chat_Message';

/* WELCOME */
const WelcomeMessage = ({ show }: { show: boolean }) => {
  if (!show) return null;
  return (
    <div className="welcome-message absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-800/95 text-white px-[8px] py-[15px] rounded-2xl text-center text-[28px] font-bold shadow-[0_10px_30px_rgba(0,0,0,0.3)] z-[100] pointer-events-none transition-opacity duration-400 max-sm:w-[60%] max-sm:text-[20px]">
      Welcome, User!
    </div>
  );
};

export const Lola = () => {
  const [chatData, setChatData] = useState({});
  const [ID, setID] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<chatMessages1[]>([]);
  const [showWelcome, setShowWelcome] = useState(true);
  const [hasSentFirst, setHasSentFirst] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("chat_data") || "{}");
    setChatData(stored);

    const urlID: string | null = new URLSearchParams(window.location.search).get("id");
    if (urlID && stored[urlID]) {
      setID(urlID);
      setChatMessages(stored[urlID].messages || []);
      setShowWelcome(false);
    }
  }, []);

  const handleFirstSend = () => {
    if (!hasSentFirst) {
      setShowWelcome(false);
      setHasSentFirst(true);
    }
  };

  return (
    <div className="app-layout All h-screen w-full flex">
      <button
        className="hamburger-btn fixed top-3 left-3 z-50 md:hidden w-10 h-10 flex items-center justify-center bg-slate-800 text-white rounded-lg shadow-lg cursor-pointer border-none"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open sidebar"
      >
        ☰
      </button>

      <AiStyling
        chatData={chatData}
        setChatData={setChatData}
        currentID={ID}
        setID={setID}
        setChatMessages={setChatMessages}
        sidebarOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="chat-column relative ml-auto mr-auto flex flex-col items-center flex-1 pt-14 md:pt-0">
        <WelcomeMessage show={showWelcome} />
        <Chat_input
          setChatMessages={setChatMessages}
          chatMessages={chatMessages}
          ID={ID} setID={setID}
          chatData={chatData} setChatData={setChatData}
          onFirstSend={handleFirstSend}
        />
        <Chat_Message chatMessages={chatMessages} />
      </div>
    </div>
  );
};

export default Lola;