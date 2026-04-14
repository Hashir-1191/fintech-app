import { useState } from "react";

export default function Profile({ setScreen, user, setUser }) {
  const [notifications, setNotifications] = useState(true);
  const [faceId, setFaceId] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex justify-center p-4">
      <div className="w-full max-w-sm space-y-6">

        {/* HEADER */}
        <h1 className="text-xl font-semibold">Profile</h1>

        {/* USER CARD */}
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-2">
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm text-gray-500">{user.email}</p>

          <button
            onClick={() =>
              setUser({ ...user, name: "Updated User" })
            }
            className="text-indigo-600 text-sm"
          >
            Edit Profile
          </button>
        </div>

        {/* SETTINGS */}
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">

          <h2 className="font-semibold">Settings</h2>

          {/* NOTIFICATIONS */}
          <div className="flex justify-between items-center">
            <span>Notifications</span>
            <Toggle value={notifications} setValue={setNotifications} />
          </div>

          {/* FACE ID */}
          <div className="flex justify-between items-center">
            <span>Face ID / Biometrics</span>
            <Toggle value={faceId} setValue={setFaceId} />
          </div>

        </div>

        {/* LINKED ACCOUNTS */}
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-2">
          <h2 className="font-semibold">Linked Accounts</h2>

          <div className="flex justify-between">
            <span>Google</span>
            <span className="text-green-500 text-sm">Connected</span>
          </div>

          <div className="flex justify-between">
            <span>Apple</span>
            <span className="text-gray-400 text-sm">Not Connected</span>
          </div>
        </div>

        {/* LOGOUT */}
        <button
          onClick={() => setScreen("auth")}
          className="w-full bg-red-500 text-white py-3 rounded-xl"
        >
          Logout
        </button>

      </div>
    </div>
  );
}

// 🔥 Toggle Component (clean reusable)
function Toggle({ value, setValue }) {
  return (
    <div
      onClick={() => setValue(!value)}
      className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition ${
        value ? "bg-indigo-600" : "bg-gray-300"
      }`}
    >
      <div
        className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
          value ? "translate-x-6" : ""
        }`}
      />
    </div>
  );
}