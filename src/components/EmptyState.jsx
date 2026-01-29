export default function EmptyState({ onNewConversation }) {
  return (
    <div className="flex flex-col items-center text-center">
      <img
        src="/images/call-service.png"
        alt="Empty conversation"
        className="w-[260px]"
      />

      <p className="mt-6 text-sm text-gray-700">
        Select a conversation or start a{" "}
        <span
          onClick={onNewConversation}
          className="text-blue-500 font-medium cursor-pointer"
        >
          new one
        </span>
      </p>
    </div>
  )
}
