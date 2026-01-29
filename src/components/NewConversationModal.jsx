import {
  MagnifyingGlassIcon,
  PhoneIcon,
  VideoCameraIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline"

const CONTACTS = [
  { name: "Dinesh", time: "Yesterday, 21:29", img: 12 },
  { name: "Dog Hat", time: "Yesterday, 16:53", img: 5 },
  { name: "Cute Turtle", time: "Yesterday, 16:53", img: 32 },
  { name: "Cool spirit", time: "Yesterday, 16:53", img: 45 },
  { name: "strange cat", time: "Yesterday, 16:53", img: 15 },
]

export default function NewConversationModal({ onClose }) {
  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div className="w-[420px] bg-white rounded-2xl p-6 shadow-xl relative">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>

          {/* Search */}
          <div className="flex items-center bg-[#EAF1FF] rounded-full px-4 py-2 mb-6">
            <MagnifyingGlassIcon className="w-4 h-4 text-blue-500" />
            <span className="ml-2 text-sm text-blue-500">Search</span>
          </div>

          {/* List */}
          <div className="space-y-4 max-h-[360px] overflow-auto">
            {CONTACTS.map((c) => (
              <div
                key={c.name}
                className="flex items-center bg-white rounded-xl px-4 py-3 border"
              >
                {/* Avatar */}
                <img
                  src={`https://i.pravatar.cc/100?img=${c.img}`}
                  className="w-10 h-10 rounded-full object-cover"
                />

                {/* Info */}
                <div className="ml-3 flex-1">
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="text-xs text-gray-400">{c.time}</p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 text-green-500">
                  <PhoneIcon className="w-5 h-5 cursor-pointer" />
                  <VideoCameraIcon className="w-5 h-5 cursor-pointer" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
