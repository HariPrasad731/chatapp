import { useState, useEffect } from "react"
import Sidebar from "../components/Sidebar"
import CreateGroupModal from "../components/CreateGroupModal"
import {
  MagnifyingGlassIcon,
  PlusIcon,
  VideoCameraIcon,
  PhoneIcon,
  PaperClipIcon,
  FaceSmileIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline"

/* ---------------- DEFAULT DATA ---------------- */

const DEFAULT_GROUPS = [
  {
    id: 1,
    name: "Animal Kingdom",
    message: "You: thnx!",
    time: "9:36",
    avatar: "https://i.pravatar.cc/100?img=12",
    active: true,
    pinned: true,
  },
  {
    id: 2,
    name: "Dog Hat",
    message: "It's so quite outside 😴",
    time: "9:36",
    avatar: "https://i.pravatar.cc/100?img=5",
    pinned: true,
  },
  {
    id: 3,
    name: "Cute Turtle",
    message: "That’s it. Goodbye!",
    time: "9:36",
    avatar: "https://i.pravatar.cc/100?img=32",
  },
]

/* ---------------- PAGE ---------------- */

export default function Groups({
  onProfileClick,
  onChatsClick,
  onCallLogClick,
  onGroupsClick,
  onSettingsClick,
  onVideoCall, // ✅ ADD THIS
}) {
  const [showCreateGroup, setShowCreateGroup] = useState(false)

  // ✅ LOAD FROM LOCAL STORAGE
  const [groups, setGroups] = useState(() => {
    const saved = localStorage.getItem("groups")
    return saved ? JSON.parse(saved) : DEFAULT_GROUPS
  })

  // ✅ SAVE TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("groups", JSON.stringify(groups))
  }, [groups])

  function handleCreateGroup(name) {
    setGroups((prev) =>
      prev
        .map((g) => ({ ...g, active: false }))
        .concat({
          id: Date.now(),
          name,
          message: "Group created",
          time: "now",
          avatar: "https://i.pravatar.cc/100?img=68",
          active: true,
          pinned: true,
        })
    )

    setShowCreateGroup(false)
  }

  const activeGroup = groups.find((g) => g.active)

  return (
    <div className="flex h-screen bg-white">
      {/* SIDEBAR */}
      <Sidebar
        active="groups"
        onProfileClick={onProfileClick}
        onChatsClick={onChatsClick}
        onCallLogClick={onCallLogClick}
        onGroupsClick={onGroupsClick}
        onSettingsClick={onSettingsClick}
      />

      <div className="flex w-full">
        {/* ================= LEFT PANEL ================= */}
        <div className="w-[420px] bg-[#F8FAFC] border-r px-5 py-6">
          <h1 className="text-2xl font-semibold mb-6">Groups</h1>

          <div className="flex items-center bg-[#EAF1FF] rounded-full px-4 py-2.5 mb-5">
            <MagnifyingGlassIcon className="w-4 h-4 text-blue-500" />
            <span className="ml-2 text-sm text-blue-500">Search</span>
          </div>

          <div
            onClick={() => setShowCreateGroup(true)}
            className="flex items-center justify-between text-blue-500 text-sm mb-4 cursor-pointer"
          >
            <span>Create New Group</span>
            <PlusIcon className="w-5 h-5" />
          </div>

          <div className="h-px bg-gray-200 mb-4" />

          <p className="text-xs text-gray-500 mb-3">Pinned</p>
          <div className="space-y-3 mb-6">
            {groups.filter((g) => g.pinned).map(GroupItem)}
          </div>

          <p className="text-xs text-gray-500 mb-3">All Chats</p>
          <div className="space-y-3">
            {groups.filter((g) => !g.pinned).map(GroupItem)}
          </div>
        </div>

        {/* ================= RIGHT PANEL ================= */}
        <div className="flex-1 flex flex-col bg-[#F3F6FB]">
          {/* HEADER */}
          <div className="h-16 bg-[#F8FAFC] border-b flex items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <img
                src={activeGroup?.avatar}
                className="w-9 h-9 rounded-full"
                alt="group"
              />
              <div>
                <p className="text-sm font-semibold">
                  {activeGroup?.name}
                </p>
                <p className="text-xs text-gray-400">
                  Pink Panda, Turtle, 212 others
                </p>
              </div>
            </div>

            {/* 🎥 VIDEO CALL BUTTON */}
            <div className="flex items-center gap-4 text-gray-500">
              <button onClick={onVideoCall}>
                <VideoCameraIcon className="w-5 h-5 hover:text-blue-500" />
              </button>

              <PhoneIcon className="w-5 h-5" />
              <MagnifyingGlassIcon className="w-5 h-5" />
            </div>
          </div>

          {/* MESSAGES */}
          <div className="flex-1 px-6 py-4 space-y-4 overflow-auto">
            <div className="max-w-xs bg-white rounded-xl px-4 py-2 text-sm">
              Hi 👋 How are ya ?
            </div>

            <div className="max-w-xs ml-auto bg-blue-500 text-white rounded-xl px-4 py-2 text-sm">
              Group created
            </div>
          </div>

          {/* INPUT */}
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

      {/* CREATE GROUP MODAL */}
      {showCreateGroup && (
        <CreateGroupModal
          onClose={() => setShowCreateGroup(false)}
          onCreate={handleCreateGroup}
        />
      )}
    </div>
  )
}

/* ---------------- GROUP ITEM ---------------- */

function GroupItem(group) {
  return (
    <div
      key={group.id}
      className={`flex items-center gap-3 rounded-xl px-4 py-3 shadow-sm ${
        group.active ? "bg-[#5B8DF7] text-white" : "bg-white"
      }`}
    >
      <img
        src={group.avatar}
        className="w-10 h-10 rounded-full object-cover"
        alt={group.name}
      />

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate">
          {group.name}
        </p>
        <p
          className={`text-xs truncate ${
            group.active ? "text-blue-100" : "text-gray-400"
          }`}
        >
          {group.message}
        </p>
      </div>

      <div
        className={`text-xs ${
          group.active ? "text-blue-100" : "text-gray-400"
        }`}
      >
        {group.time}
      </div>
    </div>
  )
}
