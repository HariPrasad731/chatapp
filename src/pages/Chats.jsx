import { useState, useEffect } from "react"
import Sidebar from "../components/Sidebar"
import AudioCallModal from "../components/AudioCallModal"
import VideoCallModal from "../components/VideoCallModal"
import {
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  ArchiveBoxIcon,
  PhoneIcon,
  VideoCameraIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  XMarkIcon,
  StarIcon,
  BellIcon,
  PaperClipIcon,
  FaceSmileIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline"

/* ------------------ DATA ------------------ */

const PINNED_CHATS = [
  {
    id: 1,
    name: "Pink Panda",
    message: "You: thnx!",
    time: "9:36",
    avatar: "https://i.pravatar.cc/100?img=12",
    online: true,
    unread: false,
    archived: false,
  },
  {
    id: 2,
    name: "Dog Hat",
    message: "It's so quite outside 😴",
    time: "9:36",
    avatar: "https://i.pravatar.cc/100?img=5",
    unread: true,
    archived: false,
  },
]

const ALL_CHATS = [
  {
    id: 3,
    name: "Cute Turtle",
    message: "That’s it. Goodbye!",
    time: "9:36",
    avatar: "https://i.pravatar.cc/100?img=32",
    unread: true,
    archived: true,
  },
  {
    id: 4,
    name: "Cool spirit",
    message: "Look what I found",
    time: "9:36",
    avatar: "https://i.pravatar.cc/100?img=45",
  },
  {
    id: 5,
    name: "strange cat",
    message: "You: Hi, sorry to bother you…",
    time: "9:36",
    avatar: "https://i.pravatar.cc/100?img=15",
  },
  {
    id: 6,
    name: "Fire Fox",
    message: "What does the fox says?",
    time: "9:36",
    avatar: "https://i.pravatar.cc/100?img=20",
  },
]

/* ------------------ PAGE ------------------ */

export default function Chats({
  onProfileClick,
  onCallLogClick,
  onGroupsClick,
  onChatsClick,
  onSettingsClick, // ✅ ADDED: Catch the settings click from App.jsx
}) {
  const [activeChat, setActiveChat] = useState(null)
  const [showAudioCall, setShowAudioCall] = useState(false)
  const [showVideoCall, setShowVideoCall] = useState(false)
  const [showContactInfo, setShowContactInfo] = useState(false)
  const [showMediaPanel, setShowMediaPanel] = useState(false)
  
  // ✅ FIXED: Added missing state variable
  const [showStarredPanel, setShowStarredPanel] = useState(false)

  const [mediaTab, setMediaTab] = useState("media")

  const [filter, setFilter] = useState("all")
  const [filterOpen, setFilterOpen] = useState(false)

  const chats =
    filter === "unread"
      ? [...PINNED_CHATS, ...ALL_CHATS].filter((c) => c.unread)
      : filter === "archived"
      ? [...PINNED_CHATS, ...ALL_CHATS].filter((c) => c.archived)
      : [...PINNED_CHATS, ...ALL_CHATS]

  /* ✅ CRITICAL FIX: never lose active chat */
  useEffect(() => {
    if (!activeChat && chats.length > 0) {
      setActiveChat(chats[0])
    }
  }, [filter])

  return (
    <div className="flex h-screen bg-white">
      <Sidebar
        active="chats"
        onProfileClick={onProfileClick}
        onCallLogClick={onCallLogClick}
        onGroupsClick={onGroupsClick}
        onChatsClick={onChatsClick}
        onSettingsClick={onSettingsClick} // ✅ ADDED: Pass it down to the Sidebar
      />

      <div className="flex w-full overflow-hidden">
        {/* ================= LEFT PANEL ================= */}
        <div className="w-[420px] bg-[#F8FAFC] border-r px-5 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              {filter !== "all" && (
                <button onClick={() => setFilter("all")}>
                  <ChevronLeftIcon className="w-5 h-5" />
                </button>
              )}
              <h1 className="text-2xl font-semibold capitalize">
                {filter === "all" ? "Chats" : filter}
              </h1>
            </div>
            <div className="w-6 h-6 border-2 border-dashed rounded-full border-gray-400" />
          </div>

          <div className="relative mb-5">
            <div className="flex items-center bg-[#EAF1FF] rounded-full px-4 py-2.5">
              <MagnifyingGlassIcon className="w-4 h-4 text-blue-500" />
              <span className="ml-2 text-sm text-blue-500">Search</span>
              <button
                className="ml-auto"
                onClick={() => setFilterOpen(!filterOpen)}
              >
                <AdjustmentsHorizontalIcon className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {filterOpen && (
              <div className="absolute right-0 mt-2 bg-white rounded-xl shadow-md w-40 z-10">
                {["all", "unread", "archived"].map((f) => (
                  <button
                    key={f}
                    onClick={() => {
                      setFilter(f)
                      setFilterOpen(false)
                    }}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 capitalize"
                  >
                    {f}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filter === "all" && (
            <div
              onClick={() => setFilter("archived")}
              className="flex items-center gap-2 text-sm text-blue-500 mb-4 cursor-pointer"
            >
              <ArchiveBoxIcon className="w-4 h-4" />
              Archived
            </div>
          )}

          <div className="h-px bg-gray-200 mb-4" />

          <div className="space-y-3">
            {chats.map((chat) => (
              <ChatItem
                key={chat.id}
                chat={chat}
                active={activeChat?.id === chat.id}
                onClick={() => {
                  setActiveChat(chat)
                  setShowContactInfo(false)
                }}
              />
            ))}
          </div>
        </div>

        {/* ================= CENTER CHAT ================= */}
        <div className="flex-1 flex flex-col bg-[#F3F6FB] relative">
          {activeChat && (
            <>
              {/* Header */}
              <div className="h-16 bg-[#F8FAFC] border-b flex items-center justify-between px-6">
                <div
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setShowContactInfo(true)}
                >
                  <img
                    src={activeChat.avatar}
                    className="w-9 h-9 rounded-full"
                    alt={activeChat.name}
                  />
                  <div>
                    <p className="text-sm font-semibold">{activeChat.name}</p>
                    {activeChat.online && (
                      <p className="text-xs text-green-500">Online</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-5 text-gray-500">
                  <VideoCameraIcon
                    onClick={() => setShowVideoCall(true)}
                    className="w-5 h-5 cursor-pointer hover:text-blue-500"
                  />
                  <PhoneIcon
                    onClick={() => setShowAudioCall(true)}
                    className="w-5 h-5 cursor-pointer hover:text-blue-500"
                  />
                  <MagnifyingGlassIcon className="w-5 h-5 cursor-pointer" />
                  <ChevronDownIcon
                    onClick={() => setShowContactInfo(true)}
                    className="w-5 h-5 cursor-pointer"
                  />
                </div>
              </div>

              {/* ================= CHAT HISTORY ================= */}
              <div className="flex-1 px-6 py-4 overflow-auto">
                <div className="max-w-xs bg-white rounded-2xl px-4 py-2 text-sm mb-4">
                  Hi 👋 How are ya ?
                  <span className="block text-[11px] text-gray-400 mt-1">
                    0:12
                  </span>
                </div>

                <div className="flex items-center gap-4 my-6">
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="text-xs text-gray-400">Today</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>

                <div className="flex justify-end mb-4">
                  <div className="max-w-xs bg-blue-500 text-white rounded-2xl px-4 py-2 text-sm">
                    Hi 👋 Panda, not bad, u ?
                    <span className="block text-[11px] text-blue-200 mt-1 text-right">
                      8:17
                    </span>
                  </div>
                </div>

                <div className="flex justify-end mb-6">
                  <div className="max-w-xs bg-blue-500 text-white rounded-2xl px-4 py-2 text-sm">
                    Can you send me an abstract image?
                  </div>
                </div>

                <div className="mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1557683316-973673baf926"
                    className="w-56 rounded-2xl"
                    alt="abstract"
                  />
                  <div className="text-xs text-gray-400 mt-1">10:35</div>
                  <div className="text-xs mt-1">🔥 1</div>
                </div>

                <div className="bg-white rounded-2xl px-4 py-3 flex items-center gap-3 w-64 mb-6">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    🖼️
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">Abstract.png</p>
                    <p className="text-xs text-gray-400">11:25</p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-blue-500 text-white rounded-2xl px-4 py-2 text-sm">
                    Thnx!
                    <span className="block text-[11px] text-blue-200 mt-1 text-right">
                      11:28
                    </span>
                  </div>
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
            </>
          )}
        </div>

        {/* ================= CONTACT INFO PANEL ================= */}
        {showContactInfo && activeChat && (
          <div className="w-[360px] bg-white border-l overflow-hidden relative">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-semibold">Contact info</h2>
              <XMarkIcon
                onClick={() => setShowContactInfo(false)}
                className="w-5 h-5 cursor-pointer"
              />
            </div>

            {/* Profile */}
            <div className="flex flex-col items-center text-center px-6 py-6">
              <img
                src={activeChat.avatar}
                className="w-20 h-20 rounded-full mb-3"
                alt=""
              />
              <p className="font-semibold">{activeChat.name}</p>
              <p className="text-sm text-gray-400">+91 6265 081 928</p>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-4 px-6 mb-6">
              <button className="border rounded-xl py-3 flex flex-col items-center gap-1">
                <VideoCameraIcon className="w-5 h-5" />
                <span className="text-sm">Audio</span>
              </button>
              <button className="border rounded-xl py-3 flex flex-col items-center gap-1">
                <PhoneIcon className="w-5 h-5" />
                <span className="text-sm">Voice</span>
              </button>
            </div>

            {/* CONTENT */}
            <div className="space-y-4 text-sm px-6 pb-6">
              {/* About */}
              <div>
                <p className="text-gray-400 mb-1">About</p>
                <p>Hi there, I am using</p>
              </div>

              {/* Media Preview */}
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setShowMediaPanel(true)}
              >
                <span>Media, links and docs</span>
                <span className="text-gray-400">201</span>
              </div>

              <div className="flex gap-2">
                <img
                  src="https://picsum.photos/60?1"
                  className="rounded-lg"
                  alt=""
                />
                <img
                  src="https://picsum.photos/60?2"
                  className="rounded-lg"
                  alt=""
                />
                <img
                  src="https://picsum.photos/60?3"
                  className="rounded-lg"
                  alt=""
                />
              </div>

              {/* Starred */}
              <div 
                // ✅ FIXED: Added onClick to open the panel
                className="flex items-center gap-3 cursor-pointer hover:text-blue-500"
                onClick={() => setShowStarredPanel(true)}
              >
                <StarIcon className="w-5 h-5" />
                <span>Starred Messages</span>
              </div>

              {/* Mute */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <BellIcon className="w-5 h-5" />
                  <span>Mute Notifications</span>
                </div>
                <input type="checkbox" defaultChecked />
              </div>

              {/* Actions */}
              <div className="mt-6 flex gap-3">
                <button className="flex-1 border border-blue-500 text-blue-500 rounded-xl py-2">
                  Block
                </button>
                <button className="flex-1 border border-blue-500 text-blue-500 rounded-xl py-2">
                  Delete
                </button>
              </div>
            </div>

            {/* ================= MEDIA PANEL OVERLAY ================= */}
            {showMediaPanel && (
              <div className="absolute inset-0 bg-white z-20 px-6 py-6 overflow-y-auto">
                {/* Media Header */}
                <div className="flex items-center gap-3 mb-6">
                  <ChevronLeftIcon
                    onClick={() => setShowMediaPanel(false)}
                    className="w-5 h-5 cursor-pointer"
                  />
                  <h2 className="font-semibold">Media, links and docs</h2>
                </div>

                {/* Tabs */}
                <div className="flex gap-6 border-b mb-4 text-sm">
                  {["media", "links", "docs"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setMediaTab(tab)}
                      className={`pb-2 capitalize ${
                        mediaTab === tab
                          ? "border-b-2 border-blue-500 text-blue-500"
                          : "text-gray-400"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Media */}
                {mediaTab === "media" && (
                  <>
                    <p className="text-xs text-gray-400 mb-2">27th Oct 22</p>
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <img
                          key={i}
                          src={`https://picsum.photos/120?media${i}`}
                          className="rounded-lg"
                          alt=""
                        />
                      ))}
                    </div>

                    <p className="text-xs text-gray-400 mb-2">24th Oct 22</p>
                    <div className="grid grid-cols-3 gap-2">
                      {[7, 8, 9, 10].map((i) => (
                        <img
                          key={i}
                          src={`https://picsum.photos/120?media${i}`}
                          className="rounded-lg"
                          alt=""
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Links */}
                {mediaTab === "links" && (
                  <div className="space-y-3 text-sm">
                    <div className="p-3 border rounded-lg">
                      https://react.dev
                    </div>
                    <div className="p-3 border rounded-lg">
                      https://tailwindcss.com
                    </div>
                  </div>
                )}

                {/* Docs */}
                {mediaTab === "docs" && (
                  <div className="space-y-3 text-sm">
                    <div className="p-3 border rounded-lg">
                      📄 Abstract.png
                    </div>
                    <div className="p-3 border rounded-lg">
                      📄 Invoice.pdf
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ================= STARRED MESSAGES PANEL ================= */}
      {showStarredPanel && (
        <div className="w-[360px] bg-white border-l overflow-hidden relative">
          {/* Header */}
          <div className="flex items-center gap-3 px-6 py-4 border-b">
            <ChevronLeftIcon
              onClick={() => setShowStarredPanel(false)}
              className="w-5 h-5 cursor-pointer"
            />
            <h2 className="font-semibold">Starred Messages</h2>
          </div>

          {/* Content */}
          <div className="px-6 py-4 space-y-6 overflow-y-auto h-full">
            {/* Date */}
            <p className="text-xs text-gray-400">27th Oct 22</p>

            {/* Incoming message */}
            <div className="max-w-[85%] bg-gray-100 rounded-2xl px-4 py-2 text-sm">
              Hi 👋 How are ya ?
              <span className="block text-[11px] text-gray-400 mt-1">
                0:12
              </span>
            </div>

            {/* Outgoing message */}
            <div className="flex justify-end">
              <div className="max-w-[85%] bg-blue-500 text-white rounded-2xl px-4 py-2 text-sm">
                Hi 👋 Panda, not bad, u ?
                <span className="block text-[11px] text-blue-200 mt-1 text-right">
                  8:17
                </span>
              </div>
            </div>

            {/* Another outgoing */}
            <div className="flex justify-end">
              <div className="max-w-[85%] bg-blue-500 text-white rounded-2xl px-4 py-2 text-sm">
                Can you send it as file ?
                <span className="block text-[11px] text-blue-200 mt-1 text-right">
                  11:12
                </span>
              </div>
            </div>

            {/* File message */}
            <div className="bg-white border rounded-2xl px-4 py-3 flex items-center gap-3 max-w-[90%]">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                🖼️
              </div>
              <div className="flex-1">
                <p className="text-sm">Abstract.png</p>
                <p className="text-xs text-gray-400">11:25</p>
              </div>
              <span className="cursor-pointer">⬇️</span>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODALS ================= */}
      {showAudioCall && (
        <AudioCallModal onClose={() => setShowAudioCall(false)} />
      )}
      {showVideoCall && (
        <VideoCallModal onClose={() => setShowVideoCall(false)} />
      )}
    </div>
  )
}

function ChatItem({ chat, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-white ${
        active ? "bg-white shadow-sm" : ""
      }`}
    >
      <div className="relative">
        <img
          src={chat.avatar}
          className="w-12 h-12 rounded-full"
          alt={chat.name}
        />
        {chat.online && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
        )}
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="flex justify-between items-center mb-1">
          <h3 className="font-semibold text-sm truncate">{chat.name}</h3>
          <span className="text-xs text-gray-400">{chat.time}</span>
        </div>
        <p
          className={`text-sm truncate ${
            chat.unread ? "font-semibold text-black" : "text-gray-500"
          }`}
        >
          {chat.message}
        </p>
      </div>
      {chat.unread && (
        <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0" />
      )}
    </div>
  )
}