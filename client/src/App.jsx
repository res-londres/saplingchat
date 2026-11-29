import { useState } from "react";
import Composer from "./components/Composer";
import MessageArea from "./components/MessageArea/MessageArea";
import Sidebar from "./components/Sidebar";
import { useChatSocket } from "./hooks/useChatSocket";

function App() {
  const wsUrl = import.meta.env.VITE_WS_URL || "ws://localhost:8080";
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { messages, users, thisUser, messageAreaState, hasMore, fetchOlderMessages, sendMessage, changeUsername } = useChatSocket(wsUrl);

  const otherUsers = thisUser
  ? users.filter((u) => u.id !== thisUser.id)
  : users;

  return (
    <div className="flex h-dvh flex-col bg-[#F5FEF9] font-sans text-[#0D160E]">
      <header className="flex justify-between bg-[#32BF84] p-4 font-semibold tracking-widest text-[#F5FEF9]">
        <button className="md:hidden" onClick={() => setIsSidebarOpen(true)}>
          <span className="icon-[ph--list-bold] text-3xl"></span>
        </button>
        <div className="flex gap-2 items-center">
          <img className="size-10" src="../public/favicon.png"></img>
          <h1 className="text-2xl">SaplingChat</h1>
        </div>
        <div>
          <span className="icon-[ph--list-bold] text-3xl text-[#32bf84]"></span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          thisUser={thisUser}
          otherUsers={otherUsers}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          changeUsername={changeUsername}
        />
        <main className="flex flex-1 flex-col">
          <MessageArea messages={messages} thisUser={thisUser} messageAreaState={messageAreaState} hasMore={hasMore} fetchOlderMessages={fetchOlderMessages}/>
          <Composer onSend={sendMessage} />
        </main>
      </div>
    </div>
  );
}

export default App;
