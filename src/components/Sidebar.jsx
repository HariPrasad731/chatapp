import {
  ChatBubbleLeftRightIcon,
  UserGroupIcon,
  PhoneIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline"

export default function Sidebar({
  onProfileClick = () => {},
  onChatsClick = () => {},
  onCallLogClick = () => {},
  onGroupsClick = () => {},
  onSettingsClick = () => {}, // ✅ SETTINGS HANDLER
  active = "chats",
}) {
  const activeBox = "bg-[#4F7BFF] text-white"
  const inactiveBox = "text-gray-500 hover:text-blue-500"

  return (
    <aside className="w-[72px] bg-[#F8FAFC] border-r flex flex-col items-center py-5">
      {/* Logo */}
      <div className="w-10 h-10 bg-[#E6EDFF] rounded-xl flex items-center justify-center mb-8">
        🐦
      </div>

      {/* Chats */}
      <button
        type="button"
        onClick={onChatsClick}
        className={`w-10 h-10 rounded-xl flex items-center justify-center mb-6 ${
          active === "chats" ? activeBox : inactiveBox
        }`}
      >
        <ChatBubbleLeftRightIcon showing className="w-5 h-5" />
      </button>

      {/* Groups */}
      <button
        type="button"
        onClick={onGroupsClick}
        className={`w-10 h-10 rounded-xl flex items-center justify-center mb-6 ${
          active === "groups" ? activeBox : inactiveBox
        }`}
      >
        <UserGroupIcon className="w-5 h-5" />
      </button>

      {/* Call Log */}
      <button
        type="button"
        onClick={onCallLogClick}
        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
          active === "calllog" ? activeBox : inactiveBox
        }`}
      >
        <PhoneIcon className="w-5 h-5" />
      </button>

      {/* Divider */}
      <div className="w-8 h-px bg-gray-300 my-6" />

      {/* Settings */}
      <button
        type="button"
        onClick={onSettingsClick}
        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
          active === "settings" ? activeBox : inactiveBox
        }`}
      >
        <Cog6ToothIcon className="w-5 h-5" />
      </button>

      <div className="flex-1" />

      {/* Toggle */}
      <div className="w-9 h-5 bg-blue-500 rounded-full relative mb-6">
        <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5" />
      </div>

      {/* Profile */}
      <button
        type="button"
        onClick={onProfileClick}
        className="w-9 h-9 rounded-full overflow-hidden mb-1"
      >
        <img
          src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&h=200&fit=crop&crop=faces"
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </button>
    </aside>
  )
}
