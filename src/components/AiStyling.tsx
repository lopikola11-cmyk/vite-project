import type { chatInputProps } from './Chat_input.tsx';
import type { chatMessages1 } from './Chat_Message.tsx';
import { ChatDataType } from './Chat_input.tsx';

type chatbot = Pick<chatInputProps, "setChatData" | "chatData" | "setID" | "setChatMessages"> & {
  currentID: string | null;
  sidebarOpen: boolean;
  onClose: () => void;
};

export const AiStyling = ({ chatData, setChatData, currentID, setID, setChatMessages, sidebarOpen, onClose }: chatbot) => {

  const deleteChat = (idToDelete: string, e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const updated = { ...chatData };
    delete updated[idToDelete];
    setChatData(updated);
    localStorage.setItem("chat_data", JSON.stringify(updated));

    if (currentID === idToDelete) {
      setID('');
      setChatMessages([]);
      history.pushState({}, "", window.location.pathname);
    }
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="sidebar-overlay fixed inset-0 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <div
        className={`sidebar-root fixed md:static top-0 left-0 h-screen w-[140px] shrink-0 flex flex-col bg-slate-800 shadow-[6px_0_20px_rgba(0,0,0,0.25)] z-50 overflow-hidden transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Close button — mobile only, inside the sidebar */}
        <button
          className="sidebar-close md:hidden w-full flex justify-end items-center px-3 pt-3 pb-1 bg-slate-800 text-white text-lg cursor-pointer border-none"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          ✕
        </button>

        <div className="sidebar-menu flex flex-col items-center w-full py-4 bg-slate-800 gap-1">
          <a
            href={window.location.origin + window.location.pathname}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-menu-item sidebar-menu-item--active w-4/5 text-center text-[13px] text-white no-underline rounded-lg px-3 py-2.5 mx-2 my-1 transition-colors bg-blue-500 font-bold"
          >
            New chat
          </a>
          <a href="#" className="sidebar-menu-item w-4/5 text-center text-[13px] text-white no-underline rounded-lg px-3 py-2.5 mx-2 my-1 transition-colors hover:bg-slate-700">
            Search chats
          </a>
          <a href="#" className="sidebar-menu-item w-4/5 text-center text-[13px] text-white no-underline rounded-lg px-3 py-2.5 mx-2 my-1 transition-colors hover:bg-slate-700">
            Library
          </a>
          <a href="#" className="sidebar-menu-item w-4/5 text-center text-[13px] text-white no-underline rounded-lg px-3 py-2.5 mx-2 my-1 transition-colors hover:bg-slate-700">
            Chats
          </a>
        </div>

        <div className="sidebar-chats flex-1 overflow-y-auto px-1 py-2 text-white">
          {Object.keys(chatData).map(id => (
            <div key={id} className="sidebar-chat-row flex items-center justify-between w-full mb-1 px-1">
              <a
                href={`${window.location.pathname}?id=${id}`}
                className="sidebar-chat-link flex-1 px-2.5 py-[7px] text-white no-underline text-[12.5px] whitespace-nowrap overflow-hidden text-ellipsis rounded-md transition-colors hover:bg-slate-700"
                title={chatData[id].name}
                onClick={onClose}
              >
                {chatData[id].name}
              </a>
              <button
                className="sidebar-chat-delete bg-red-500 text-white border-none w-[58px] h-7 rounded-md text-[11px] font-bold cursor-pointer ml-1 shrink-0 transition-colors hover:bg-red-600"
                onClick={(e) => deleteChat(id, e)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};