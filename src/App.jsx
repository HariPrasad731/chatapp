import { useState, useEffect } from "react"

import Profile from "./pages/Profile"
import Chats from "./pages/Chats"
import CallLog from "./pages/CallLog"
import Groups from "./pages/Groups"
import Settings from "./pages/Settings"

import NewConversationModal from "./components/NewConversationModal"
import AudioCallModal from "./components/AudioCallModal"
import VideoCallModal from "./components/VideoCallModal"

export default function App() {
  const [screen, setScreen] = useState(
    () => localStorage.getItem("screen") || "profile"
  )

  const [showNewConversation, setShowNewConversation] = useState(false)
  const [showAudioCall, setShowAudioCall] = useState(false)
  const [showVideoCall, setShowVideoCall] = useState(false)

  /* ------------------ PERSIST SCREEN ------------------ */
  useEffect(() => {
    localStorage.setItem("screen", screen)
  }, [screen])

  return (
    <>
      {/* ================= PROFILE ================= */}
      {screen === "profile" && (
        <Profile onSave={() => setScreen("chats")} />
      )}

      {/* ================= CHATS ================= */}
      {screen === "chats" && (
        <Chats
          onProfileClick={() => setScreen("profile")}
          onChatsClick={() => setScreen("chats")}
          onGroupsClick={() => setScreen("groups")}
          onCallLogClick={() => setScreen("calllog")}
          onSettingsClick={() => setScreen("settings")}
          onNewConversation={() => setShowNewConversation(true)}
          onCall={() => setShowAudioCall(true)}
          onVideoCall={() => setShowVideoCall(true)}
        />
      )}

      {/* ================= GROUPS ================= */}
      {screen === "groups" && (
        <Groups
          onProfileClick={() => setScreen("profile")}
          onChatsClick={() => setScreen("chats")}
          onGroupsClick={() => setScreen("groups")}
          onCallLogClick={() => setScreen("calllog")}
          onSettingsClick={() => setScreen("settings")}
          onCall={() => setShowAudioCall(true)}
          onVideoCall={() => setShowVideoCall(true)}
        />
      )}

      {/* ================= CALL LOG ================= */}
      {screen === "calllog" && (
        <CallLog
          onProfileClick={() => setScreen("profile")}
          onChatsClick={() => setScreen("chats")}
          onGroupsClick={() => setScreen("groups")}
          onCallLogClick={() => setScreen("calllog")}
          onSettingsClick={() => setScreen("settings")}
          onCall={() => setShowAudioCall(true)}
          onVideoCall={() => setShowVideoCall(true)}
        />
      )}

      {/* ================= SETTINGS ================= */}
      {screen === "settings" && (
        <Settings
          onBack={() => setScreen("chats")}
          onProfileClick={() => setScreen("profile")}
          onChatsClick={() => setScreen("chats")}
          onGroupsClick={() => setScreen("groups")}
          onCallLogClick={() => setScreen("calllog")}
        />
      )}

      {/* ================= MODALS ================= */}
      {showNewConversation && (
        <NewConversationModal
          onClose={() => setShowNewConversation(false)}
        />
      )}

      {showAudioCall && (
        <AudioCallModal
          onClose={() => setShowAudioCall(false)}
        />
      )}

      {showVideoCall && (
        <VideoCallModal
          onClose={() => setShowVideoCall(false)}
        />
      )}
    </>
  )
}
