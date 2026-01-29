import { useState, useEffect } from "react"
import Sidebar from "../components/Sidebar"
import {
  BellIcon,
  LockClosedIcon,
  ShieldCheckIcon,
  PaintBrushIcon,
  PhotoIcon,
  DocumentTextIcon,
  CommandLineIcon,
  QuestionMarkCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
  XMarkIcon,
  MagnifyingGlassIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  PhoneIcon,
  MapPinIcon,
  ArrowPathIcon,
  ClipboardDocumentListIcon,
  GlobeAltIcon,
  BookOpenIcon
} from "@heroicons/react/24/outline"

export default function Settings({
  onBack = () => {},
  onChatsClick = () => {},
  onGroupsClick = () => {},
  onCallLogClick = () => {},
  onProfileClick = () => {},
}) {
  // Navigation State
  const [subPage, setSubPage] = useState("main") 
  
  // Modals
  const [showThemeModal, setShowThemeModal] = useState(false)
  const [showShortcutsModal, setShowShortcutsModal] = useState(false)
  const [showBlockModal, setShowBlockModal] = useState(false)

  // Initialize Theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "System Default"
    applyThemeToDOM(savedTheme)
  }, [])

  /* ================= NAVIGATION ROUTER ================= */
  const renderLeftPanelContent = () => {
    switch (subPage) {
      case "main":
        return <MainSettingsList onNavigate={setSubPage} onBack={onBack} openTheme={() => setShowThemeModal(true)} openShortcuts={() => setShowShortcutsModal(true)} />
      
      case "notifications":
        return <NotificationsPanel onBack={() => setSubPage("main")} />
      
      case "privacy":
        return <PrivacyPanel onNavigate={setSubPage} onBack={() => setSubPage("main")} />
      
      case "security":
        return <SecurityPanel onBack={() => setSubPage("main")} />
      
      case "request-info":
        return <RequestInfoPanel onBack={() => setSubPage("main")} />
      
      case "help":
        return <HelpPanel onBack={() => setSubPage("main")} />

      /* --- PRIVACY SUB-PAGES --- */
      case "privacy-lastseen":
        return <RadioOptionPanel title="Last Seen" helper="If you don't share your Last Seen, you won't be able to see other people's Last Seen" options={["Everyone", "My Contacts", "Nobody"]} onBack={() => setSubPage("privacy")} />
      
      case "privacy-profile":
        return <RadioOptionPanel title="Profile Photo" helper="Who can see my profile photo" options={["Everyone", "My Contacts", "Nobody"]} onBack={() => setSubPage("privacy")} />
      
      case "privacy-about":
        return <RadioOptionPanel title="About" helper="Who can see my about" options={["Everyone", "My Contacts", "Nobody"]} onBack={() => setSubPage("privacy")} />
      
      case "privacy-groups":
        return <RadioOptionPanel title="Groups" helper="Who can add me to groups" options={["Everyone", "My Contacts", "Nobody"]} onBack={() => setSubPage("privacy")} />
      
      case "privacy-blocked":
        return <BlockedContactsPanel onBack={() => setSubPage("privacy")} onAddClick={() => setShowBlockModal(true)} />

      default:
        return null
    }
  }

  return (
    <div className="flex h-screen bg-white relative">
      <Sidebar
        active="settings"
        onChatsClick={onChatsClick}
        onGroupsClick={onGroupsClick}
        onCallLogClick={onCallLogClick}
        onProfileClick={onProfileClick}
      />

      {/* LEFT PANEL */}
      <div className="w-[420px] bg-[#F8FAFC] border-r px-6 py-6 overflow-y-auto">
        {renderLeftPanelContent()}
      </div>

      {/* RIGHT EMPTY STATE */}
      <div className="flex-1 flex flex-col items-center justify-center bg-gray-50">
        <div className="w-56 h-56 flex items-center justify-center mb-6">
          <img src="/images/call-service.png" alt="Settings Illustration" className="w-full h-full object-contain" />
        </div>
        <p className="text-sm text-gray-500">
          Select a conversation or start a{" "}
          <span className="text-blue-500 cursor-pointer">new one</span>
        </p>
      </div>

      {/* MODALS */}
      {showThemeModal && <ThemeModal onClose={() => setShowThemeModal(false)} />}
      {showShortcutsModal && <ShortcutsModal onClose={() => setShowShortcutsModal(false)} />}
      {showBlockModal && <BlockContactModal onClose={() => setShowBlockModal(false)} />}
    </div>
  )
}

/* ================= 1. MAIN SETTINGS LIST ================= */
function MainSettingsList({ onNavigate, onBack, openTheme, openShortcuts }) {
  return (
    <div className="animate-in slide-in-from-left-4 duration-200">
      <Header title="Settings" onBack={onBack} />
      
      <div className="flex items-center gap-4 mb-8">
        <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200" className="w-12 h-12 rounded-full" alt="" />
        <div>
          <p className="font-semibold">Shreyansh shah</p>
          <p className="text-sm text-gray-400">Exploring</p>
        </div>
      </div>

      <div className="space-y-6 text-sm">
        <SettingItem icon={BellIcon} label="Notifications" onClick={() => onNavigate("notifications")} />
        <SettingItem icon={LockClosedIcon} label="Privacy" onClick={() => onNavigate("privacy")} />
        <SettingItem icon={ShieldCheckIcon} label="Security" onClick={() => onNavigate("security")} />
        <SettingItem icon={PaintBrushIcon} label="Theme" onClick={openTheme} />
        <SettingItem icon={PhotoIcon} label="Chat Wallpaper" />
        <SettingItem icon={DocumentTextIcon} label="Request Account Info" onClick={() => onNavigate("request-info")} />
        <SettingItem icon={CommandLineIcon} label="Keyboard shortcuts" onClick={openShortcuts} />
        <SettingItem icon={QuestionMarkCircleIcon} label="Help" onClick={() => onNavigate("help")} />
      </div>
    </div>
  )
}

/* ================= 2. PRIVACY PANEL ================= */
function PrivacyPanel({ onBack, onNavigate }) {
  return (
    <div className="animate-in slide-in-from-left-4 duration-200">
      <Header title="Privacy" onBack={onBack} />
      <div className="space-y-6 text-sm text-gray-700">
        <ListItem label="Last Seen" value="Everyone" onClick={() => onNavigate("privacy-lastseen")} />
        <ListItem label="Profile Photo" value="Everyone" onClick={() => onNavigate("privacy-profile")} />
        <ListItem label="About" value="Everyone" onClick={() => onNavigate("privacy-about")} />
        
        <div className="py-2 border-t border-b border-gray-100">
          <div className="flex justify-between items-center mb-1">
            <span>Read receipts</span>
            <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-500 rounded" />
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">If turned off, you won't send or receive read receipts.</p>
        </div>

        <ListItem label="Groups" value="Everyone" onClick={() => onNavigate("privacy-groups")} />
        <ListItem label="Blocked contacts" value="9" onClick={() => onNavigate("privacy-blocked")} />
      </div>
    </div>
  )
}

/* ================= 3. SECURITY PANEL ================= */
function SecurityPanel({ onBack }) {
  return (
    <div className="animate-in slide-in-from-left-4 duration-200">
      <Header title="Security" onBack={onBack} />
      <div className="flex flex-col items-center text-center mb-8">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-500">
          <LockClosedIcon className="w-10 h-10" />
        </div>
        <h3 className="font-semibold mb-2">Your Chats and calls are private</h3>
        <p className="text-xs text-gray-500 leading-relaxed">
          End-to-end encryption keeps your personal messages & call between you and person you choose to communicate with.
        </p>
      </div>

      <div className="space-y-5 text-sm text-gray-600">
        <IconTextItem icon={ChatBubbleOvalLeftEllipsisIcon} text="Text and voice messages" />
        <IconTextItem icon={PhoneIcon} text="Audio & Video Calls" />
        <IconTextItem icon={PhotoIcon} text="Photos, videos & documents" />
        <IconTextItem icon={MapPinIcon} text="Location Sharing" />
        <IconTextItem icon={ArrowPathIcon} text="Status Updates" />
      </div>
    </div>
  )
}

/* ================= 4. REQUEST ACCOUNT INFO PANEL ================= */
function RequestInfoPanel({ onBack }) {
  return (
    <div className="animate-in slide-in-from-left-4 duration-200">
      <Header title="Request Account Info" onBack={onBack} />
      <div className="flex flex-col items-center text-center mb-10 mt-6">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-500">
          <ClipboardDocumentListIcon className="w-12 h-12" />
        </div>
        <div className="w-full text-left border-b pb-2 mb-4">
            <h3 className="font-semibold">Request Report</h3>
        </div>
        <p className="text-xs text-gray-500 text-left leading-relaxed">
          Create a report of your Talk Account Information and settings, which you can access or port to another app. This report does not include your messages.
        </p>
      </div>
    </div>
  )
}

/* ================= 5. HELP PANEL ================= */
function HelpPanel({ onBack }) {
  return (
    <div className="animate-in slide-in-from-left-4 duration-200">
      <Header title="Help" onBack={onBack} />
      <div className="flex justify-center mb-10 mt-6">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-500">
          <QuestionMarkCircleIcon className="w-12 h-12" />
        </div>
      </div>
      <div className="space-y-6 text-sm">
        <p className="pb-3 border-b border-gray-100 cursor-pointer hover:text-blue-500">Help Center</p>
        <p className="pb-3 border-b border-gray-100 cursor-pointer hover:text-blue-500">Contact Us</p>
        <p className="pb-3 border-b border-gray-100 cursor-pointer hover:text-blue-500">Licenses</p>
        <p className="cursor-pointer hover:text-blue-500">Terms and Privacy Policy</p>
      </div>
    </div>
  )
}

/* ================= 6. RADIO OPTION PANEL (Reusable) ================= */
function RadioOptionPanel({ title, helper, options, onBack }) {
  const [selected, setSelected] = useState(options[0])
  return (
    <div className="animate-in slide-in-from-left-4 duration-200">
      <Header title={title} onBack={onBack} />
      <p className="text-xs text-blue-500 mb-6">{helper}</p>
      <div className="space-y-6">
        {options.map((opt) => (
          <label key={opt} className="flex items-center gap-3 cursor-pointer group">
            <input type="radio" checked={selected === opt} onChange={() => setSelected(opt)} className="w-5 h-5 text-blue-500 border-gray-300 focus:ring-blue-500" />
            <span className="text-sm font-medium text-gray-700 group-hover:text-blue-500">{opt}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

/* ================= 7. NOTIFICATIONS PANEL ================= */
function NotificationsPanel({ onBack }) {
  return (
    <div className="animate-in slide-in-from-left-4 duration-200">
      <Header title="Notifications" onBack={onBack} />
      <div className="space-y-6 text-sm text-gray-700">
         <div className="py-2 border-b border-gray-100 pb-4">
          <div className="flex justify-between items-center mb-1">
            <span>Notifications</span>
            <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-500 rounded" />
          </div>
          <p className="text-xs text-gray-400">Show notifications for new messages</p>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <span>Show Previews</span>
          <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-500 rounded" />
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <span>Show Reaction Notifications</span>
          <input type="checkbox" className="w-4 h-4 text-blue-500 rounded" />
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-100">
          <span>Incoming call ringtone</span>
          <input type="checkbox" className="w-4 h-4 text-blue-500 rounded" />
        </div>
        <div className="py-2">
          <div className="flex justify-between items-center mb-1">
            <span>Sounds</span>
            <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-500 rounded" />
          </div>
          <p className="text-xs text-gray-400">Play sounds for incoming messages</p>
        </div>
      </div>
    </div>
  )
}

/* ================= 8. BLOCKED CONTACTS PANEL ================= */
function BlockedContactsPanel({ onBack, onAddClick }) {
  const users = [
    { name: "Dinesh", status: "Enjoy life to the fullest", img: "12" },
    { name: "Dog Hat", status: "You can call me at random...", img: "5" },
    { name: "Cute Turtle", status: "Almost there", img: "32" },
    { name: "Cool spirit", status: "Fiddling with ideas", img: "45" },
    { name: "strange cat", status: "Omw to discover myself", img: "15" },
  ]
  return (
    <div className="animate-in slide-in-from-left-4 duration-200">
      <Header title="Blocked Contacts" onBack={onBack} />
      <div onClick={onAddClick} className="flex items-center justify-between text-blue-500 cursor-pointer mb-6 hover:bg-blue-50 p-2 rounded-lg -mx-2">
        <span className="text-sm font-medium">Block New Contact</span>
        <PlusIcon className="w-5 h-5" />
      </div>
      <div className="space-y-4">
        {users.map((u, i) => (
          <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-gray-100 p-2 rounded-lg -mx-2">
            <div className="flex items-center gap-3">
              <img src={`https://i.pravatar.cc/100?img=${u.img}`} className="w-10 h-10 rounded-full" alt="" />
              <div>
                <p className="text-sm font-semibold">{u.name}</p>
                <p className="text-xs text-gray-400 truncate w-40">{u.status}</p>
              </div>
            </div>
            <XMarkIcon className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 hover:text-red-500" />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ================= REUSABLE COMPONENTS ================= */
const Header = ({ title, onBack }) => (
  <div className="flex items-center gap-3 mb-8">
    <ChevronLeftIcon onClick={onBack} className="w-5 h-5 cursor-pointer" />
    <h1 className="text-xl font-semibold">{title}</h1>
  </div>
)

const SettingItem = ({ icon: Icon, label, onClick }) => (
  <div onClick={onClick} className="flex items-center gap-4 text-gray-600 cursor-pointer hover:text-blue-500 transition-colors">
    <Icon className="w-5 h-5" />
    <span>{label}</span>
  </div>
)

const ListItem = ({ label, value, onClick }) => (
  <div onClick={onClick} className="flex items-center justify-between cursor-pointer group hover:bg-gray-50 p-2 -mx-2 rounded-lg transition-colors">
    <div>
      <p className="mb-0.5 text-gray-700 font-medium">{label}</p>
      <p className="text-xs text-gray-400">{value}</p>
    </div>
    <ChevronRightIcon className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
  </div>
)

const IconTextItem = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-3">
    <Icon className="w-5 h-5" />
    <span>{text}</span>
  </div>
)

/* ================= MODALS ================= */
function BlockContactModal({ onClose }) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-[400px] rounded-2xl p-6 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Block New Contact</h2>
          <XMarkIcon onClick={onClose} className="w-5 h-5 cursor-pointer text-gray-500 hover:text-gray-700" />
        </div>
        <div className="relative mb-6">
          <MagnifyingGlassIcon className="w-5 h-5 text-blue-500 absolute left-3 top-2.5" />
          <input placeholder="Search" className="w-full bg-blue-50 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
        </div>
        <div className="space-y-4 max-h-[300px] overflow-y-auto">
          {["Dinesh", "Dog Hat", "Cute Turtle", "Cool spirit", "strange cat"].map((name, i) => (
             <div key={i} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg">
                <img src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-10 h-10 rounded-full" alt="" />
                <div>
                   <p className="text-sm font-semibold">{name}</p>
                   <p className="text-xs text-gray-400">Available</p>
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ThemeModal({ onClose }) {
  const [selectedTheme, setSelectedTheme] = useState(() => localStorage.getItem("theme") || "System Default")
  const handleApply = () => {
    localStorage.setItem("theme", selectedTheme)
    applyThemeToDOM(selectedTheme)
    onClose()
  }
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-[400px] rounded-2xl p-6 shadow-2xl">
        <h2 className="text-lg font-semibold mb-4">Choose Theme</h2>
        <div className="space-y-4 mb-8">
          {["Light", "Dark", "System Default"].map((theme) => (
            <label key={theme} className="flex items-center gap-3 cursor-pointer">
              <input type="radio" checked={selectedTheme === theme} onChange={() => setSelectedTheme(theme)} className="w-5 h-5 text-blue-500 border-gray-300 focus:ring-blue-500" />
              <span className="text-gray-700">{theme}</span>
            </label>
          ))}
        </div>
        <div className="flex items-center justify-end gap-4">
          <button onClick={onClose} className="text-blue-500 font-medium">Cancel</button>
          <button onClick={handleApply} className="bg-blue-500 text-white px-8 py-2 rounded-lg font-medium shadow-md">Apply</button>
        </div>
      </div>
    </div>
  )
}

function ShortcutsModal({ onClose }) {
  const shortcuts = [
    { label: "Mark as unread", keys: ["Cmd", "Shift", "U"] },
    { label: "Mute", keys: ["Cmd", "Shift", "M"] },
    { label: "Archive Chat", keys: ["Cmd", "Shift", "E"] },
    { label: "Delete Chat", keys: ["Cmd", "Shift", "D"] },
    { label: "Pin Chat", keys: ["Cmd", "Shift", "P"] },
    { label: "Search", keys: ["Cmd", "F"] },
    { label: "Search Chat", keys: ["Cmd", "Shift", "F"] },
    { label: "New Chat", keys: ["Cmd", "N"] },
    { label: "Next Chat", keys: ["Ctrl", "Tab"] },
    { label: "Previous Chat", keys: ["Ctrl", "Shift", "Tab"] },
    { label: "New Group", keys: ["Cmd", "Shift", "N"] },
    { label: "Profile & About", keys: ["Cmd", "P"] },
    { label: "Increase speed", keys: ["Shift", "."] },
    { label: "Decrease speed", keys: ["Shift", ","] },
    { label: "Settings", keys: ["Cmd", ","] },
    { label: "Emoji Panel", keys: ["Cmd", "E"] },
  ]
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-[800px] rounded-2xl p-8 shadow-2xl">
        <h2 className="text-lg font-semibold mb-6">Keyboard Shortcuts</h2>
        <div className="grid grid-cols-2 gap-x-12 gap-y-4">
          {shortcuts.map((s, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{s.label}</span>
              <div className="flex gap-2">
                {s.keys.map((k) => <span key={k} className="px-2 py-1 bg-gray-100 border rounded text-xs text-gray-600 min-w-[30px] text-center font-medium">{k}</span>)}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-8">
          <button onClick={onClose} className="bg-blue-500 text-white px-6 py-2 rounded-lg text-sm font-medium">OK</button>
        </div>
      </div>
    </div>
  )
}

function applyThemeToDOM(theme) {
  const root = document.documentElement
  if (theme === "Dark") root.classList.add("dark")
  else if (theme === "Light") root.classList.remove("dark")
  else {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) root.classList.add("dark")
    else root.classList.remove("dark")
  }
}