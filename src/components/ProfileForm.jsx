export default function ProfileForm({ onSave }) {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <span className="text-xl cursor-pointer text-gray-700">←</span>
        <h1 className="text-xl font-semibold text-gray-900">Profile</h1>
      </div>

      {/* Profile Image */}
      <div className="flex justify-center mb-8">
        <div className="w-28 h-28 rounded-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=300&h=300&fit=crop&crop=faces"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Name */}
      <div className="mb-5">
        <label className="block text-sm text-gray-500 mb-1">Name</label>
        <input
          defaultValue="Shreyansh shah"
          className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-400 mt-1">
          This name is visible to your contacts
        </p>
      </div>

      {/* About */}
      <div className="mb-8">
        <label className="block text-sm text-gray-500 mb-1">About</label>
        <textarea
          rows={3}
          defaultValue="Hey there, I am learning from coding monk"
          className="w-full rounded-lg border px-4 py-2 resize-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Save */}
      <button
        onClick={onSave}
        className="w-full rounded-lg border border-blue-500 text-blue-500 py-2 font-medium hover:bg-blue-50 transition"
      >
        Save
      </button>
    </div>
  )
}
