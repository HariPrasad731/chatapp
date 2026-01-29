import Sidebar from "../components/Sidebar"
import ProfileForm from "../components/ProfileForm"
import EmptyState from "../components/EmptyState"

export default function Profile({ onSave, onNewConversation }) {
  return (
    <div className="flex h-screen bg-white">
      {/* Left sidebar */}
      <Sidebar />

      <div className="flex w-full">
        {/* Profile form */}
        <div className="w-[420px] border-r bg-[#F9FAFB] px-8 py-6">
          <ProfileForm onSave={onSave} />
        </div>

        {/* Right empty state */}
        <div className="flex-1 flex items-center justify-center">
          <EmptyState onNewConversation={onNewConversation} />
        </div>
      </div>
    </div>
  )
}
