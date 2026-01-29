import { PhoneXMarkIcon } from "@heroicons/react/24/solid"

export default function VideoCallModal({ onClose }) {
  return (
    <div className="fixed top-6 right-6 z-50 w-[420px] h-[260px] rounded-2xl overflow-hidden shadow-2xl bg-black">
      {/* Video background */}
      <div
        className="relative w-full h-full bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91)",
        }}
      >
        {/* Self preview */}
        <img
          src="https://i.pravatar.cc/100?img=32"
          className="absolute top-3 right-3 w-20 h-20 rounded-xl border-2 border-white object-cover"
          alt="self"
        />

        {/* Hang up */}
        <button
          onClick={onClose}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-red-500 hover:bg-red-600 text-white p-3 rounded-full"
        >
          <PhoneXMarkIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
