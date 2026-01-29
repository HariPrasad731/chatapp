import Sidebar from "../components/Sidebar"
import {
  MagnifyingGlassIcon,
  PhoneIcon,
  VideoCameraIcon,
  ChevronDownIcon,
  PaperAirplaneIcon,
  FaceSmileIcon,
  PaperClipIcon,
} from "@heroicons/react/24/outline"

export default function CallLog({
  onProfileClick,
  onChatsClick,
  onGroupsClick,
  onSettingsClick,
  onCall,
  onVideoCall,
}) {
  return (
    <div className="flex h-screen bg-white">
      {/* SIDEBAR */}
      <Sidebar
        active="calllog"
        onProfileClick={onProfileClick}
        onChatsClick={onChatsClick}
        onGroupsClick={onGroupsClick}
        onCallLogClick={() => {}}
        onSettingsClick={onSettingsClick} // ✅ FIXED: Passed to Sidebar
      />

      <div className="flex w-full">
        {/* ================= LEFT : CALL LOG LIST ================= */}
        <div className="w-[420px] bg-[#F8FAFC] border-r px-5 py-6">
          <h1 className="text-2xl font-semibold mb-5">Call Log</h1>

          {/* Search */}
          <div className="flex items-center bg-[#EAF1FF] rounded-full px-4 py-2.5 mb-5">
            <MagnifyingGlassIcon className="w-4 h-4 text-blue-500" />
            <span className="ml-2 text-sm text-blue-500">Search</span>
          </div>

          {/* Start new */}
          <div className="flex items-center justify-between text-blue-500 text-sm mb-4">
            <span>Start new conversation</span>
            <button onClick={onCall}>
              <PhoneIcon className="w-4 h-4" />
            </button>
          </div>

          <div className="h-px bg-gray-200 mb-4" />

          {/* Call items */}
          <CallItem name="Dinesh" img="12" onCall={onCall} />
          <CallItem name="Dog Hat" img="5" onCall={onCall} />
          <CallItem name="Cute Turtle" img="32" onCall={onCall} />
          <CallItem name="Cool spirit" img="45" onCall={onCall} />
          <CallItem name="strange cat" img="15" onCall={onCall} />
        </div>

        {/* ================= RIGHT : CONVERSATION ================= */}
        <div className="flex-1 flex flex-col bg-[#F3F6FB]">
          {/* Header */}
          <div className="h-16 bg-[#F8FAFC] border-b flex items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/100?img=12"
                className="w-9 h-9 rounded-full"
                alt="Pink Panda"
              />
              <div>
                <p className="text-sm font-semibold">Pink Panda</p>
                <p className="text-xs text-green-500">Online</p>
              </div>
            </div>

            {/* ✅ HEADER ACTIONS */}
            <div className="flex items-center gap-5 text-gray-500">
              <button onClick={onVideoCall}>
                <VideoCameraIcon className="w-5 h-5 hover:text-blue-500" />
              </button>

              <button onClick={onCall}>
                <PhoneIcon className="w-5 h-5 hover:text-blue-500" />
              </button>

              <MagnifyingGlassIcon className="w-5 h-5 cursor-pointer" />
              <ChevronDownIcon className="w-5 h-5 cursor-pointer" />
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 px-6 py-4 space-y-6 overflow-auto">
            <div className="max-w-xs bg-white rounded-xl px-4 py-2 text-sm">
              Hi 👋 How are ya ?
              <span className="block text-xs text-gray-400 mt-1">0:12</span>
            </div>

            <div className="max-w-xs ml-auto bg-blue-500 text-white rounded-xl px-4 py-2 text-sm">
              Hi 👋 Panda, not bad, u ?
            </div>

            <div className="max-w-xs ml-auto bg-blue-500 text-white rounded-xl px-4 py-2 text-sm">
              Can you send me an abstract image?
            </div>

            <div className="max-w-xs">
              <img
                src="https://images.unsplash.com/photo-1557683316-973673baf926"
                className="rounded-xl"
                alt="abstract"
              />
              <span className="text-xs text-gray-400">10:35</span>
            </div>

            <div className="bg-white rounded-xl p-3 flex items-center gap-3 w-64">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                📄
              </div>
              <div className="flex-1">
                <p className="text-sm">Abstract.png</p>
                <p className="text-xs text-gray-400">11:25</p>
              </div>
            </div>

            <div className="max-w-xs ml-auto bg-blue-500 text-white rounded-xl px-4 py-2 text-sm">
              Thnx!
            </div>
          </div>

          {/* Input */}
          <div className="h-16 bg-[#F8FAFC] border-t flex items-center px-4 gap-3">
            <PaperClipIcon className="w-5 h-5 text-gray-400" />
            <input
              placeholder="Write a message..."
              className="flex-1 bg-[#EAF1FF] rounded-full px-4 py-2 text-sm outline-none"
            />
            <FaceSmileIcon className="w-5 h-5 text-gray-400" />
            <button className="w-9 h-9 bg-blue-500 rounded-full flex items-center justify-center text-white">
              <PaperAirplaneIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ================= CALL ITEM ================= */

function CallItem({ name, img, onCall }) {
  return (
    <div className="flex items-center bg-white rounded-xl px-4 py-3 mb-3">
      <img
        src={`https://i.pravatar.cc/100?img=${img}`}
        className="w-10 h-10 rounded-full"
        alt={name}
      />
      <div className="ml-3 flex-1">
        <p className="text-sm font-semibold">{name}</p>
        <p className="text-xs text-gray-400">Yesterday, 16:53</p>
      </div>

      {/* ✅ CALL ICON WORKS */}
      <button onClick={onCall}>
        <PhoneIcon className="w-5 h-5 text-green-500 hover:scale-110 transition" />
      </button>
    </div>
  )
}