import { useState } from "react"
import { XMarkIcon } from "@heroicons/react/24/solid"

export default function CreateGroupModal({ onClose, onCreate }) {
  const [groupName, setGroupName] = useState("")

  function handleCreate() {
    if (!groupName.trim()) return
    onCreate(groupName)
    setGroupName("")
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />

      {/* Modal */}
      <div className="relative w-[420px] bg-white rounded-2xl p-6 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Create New Group</h2>
          <button onClick={onClose}>
            <XMarkIcon className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Group Name */}
        <div className="mb-5">
          <label className="block text-xs text-blue-500 mb-1">
            Name
          </label>
          <input
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Group Name"
            className="w-full border rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Members (UI only for now) */}
        <div className="mb-8">
          <label className="block text-xs text-gray-400 mb-2">
            Members
          </label>

          <div className="flex flex-wrap gap-2 border rounded-lg px-3 py-2">
            <MemberChip name="Chip" />
            <MemberChip name="Chip" />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end">
          <button
            onClick={handleCreate}
            disabled={!groupName.trim()}
            className="bg-blue-500 disabled:opacity-50 text-white text-sm font-medium px-6 py-2 rounded-lg shadow"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- MEMBER CHIP ---------- */

function MemberChip({ name }) {
  return (
    <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1">
      <img
        src="https://i.pravatar.cc/100?img=12"
        className="w-5 h-5 rounded-full"
        alt={name}
      />
      <span className="text-xs">{name}</span>
      <button className="text-gray-400 text-xs">×</button>
    </div>
  )
}
