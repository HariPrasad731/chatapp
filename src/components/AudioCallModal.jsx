export default function AudioCallModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />

      {/* Modal */}
      <div className="relative w-[520px] bg-white rounded-3xl p-10 shadow-xl text-center">
        {/* Avatars */}
        <div className="flex justify-center gap-16 mb-8">
          <UserAvatar
            name="Camel"
            img="https://images.unsplash.com/photo-1527980965255-d3b416303d12"
          />
          <UserAvatar
            name="Horse"
            img="https://images.unsplash.com/photo-1527980965255-d3b416303d12"
          />
        </div>

        {/* Status */}
        <p className="text-green-500 font-medium mb-2">
          Connected
        </p>

        {/* Timer */}
        <p className="text-2xl font-semibold mb-6">
          12:32
        </p>

        {/* Hang Up */}
        <button
          onClick={onClose}
          className="border border-red-400 text-red-500 px-8 py-2 rounded-lg hover:bg-red-50"
        >
          Hang Up
        </button>
      </div>
    </div>
  )
}

/* -------- Avatar -------- */

function UserAvatar({ name, img }) {
  return (
    <div className="text-center">
      <div className="w-32 h-32 rounded-full border flex items-center justify-center">
        <img
          src={img}
          className="w-24 h-24 rounded-full object-cover"
          alt={name}
        />
      </div>
      <p className="mt-3 text-sm font-medium">
        {name}
      </p>
    </div>
  )
}
