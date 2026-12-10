import {
  Image as ImageIcon,
  MapPin,
  Send,
} from "lucide-react";
import FeedStream from "./_components/feed-stream";
import { getIssueFeed } from "./service";
import CurrentUserAvatar from "../components/current-user-avatar";

export default async function Feed() {
  const initialFeed = await getIssueFeed();

  return (
    <div className="flex items-start gap-6 h-full text-slate-900 font-sans selection:bg-blue-100">
      {/* --- CENTER COLUMN: THE FEED --- */}
      <main className="flex-1 min-w-0 min-h-screen border-x border-slate-200 bg-slate-100">
        {/* 1. Header & Sticky Tabs */}
        <div className="sticky top-0 z-20 bg-slate-100/95 backdrop-blur-md border-b border-slate-200">
          <div className="px-4 py-3">
            <h2 className="text-lg font-bold text-slate-800">Home Feed</h2>
          </div>

          {/* Quick Area Filtering Tabs */}
          <div className="flex w-full px-2">
            <TabButton text="Nearby" active />
            <TabButton text="Trending" />
            <TabButton text="Resolved" />
          </div>
        </div>

        {/* 2. Post Input */}
        <div className="p-4 border-b border-slate-200 bg-white">
          <div className="flex gap-3">
            <CurrentUserAvatar />
            <div className="w-full">
              <textarea
                placeholder="Spot an issue? Describe it here..."
                className="w-full bg-transparent outline-none text-slate-700 text-lg resize-none h-20 placeholder:text-slate-400"
              />

              {/* Action Bar */}
              <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100">
                <div className="flex gap-2">
                  <IconButton
                    icon={<ImageIcon size={20} />}
                    tooltip="Add Photo"
                  />
                  <IconButton
                    icon={<MapPin size={20} />}
                    tooltip="Add Location"
                  />
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-bold text-sm transition flex items-center gap-2 shadow-sm">
                  Post <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. The Feed Stream */}
        <FeedStream initialFeed={initialFeed} />
      </main>

      {/* --- RIGHT COLUMN: COMMUNITY CONTEXT --- */}
      <aside className="hidden lg:block w-80 sticky top-6 h-fit space-y-6">
        {/* 1. Search (Simple) */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search issues..."
            className="w-full bg-white border border-slate-200 rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition shadow-sm"
          />
        </div>
      </aside>
    </div>
  );
}

// --- SUB-COMPONENTS FOR CLEANER CODE ---

function TabButton({ text, active }: any) {
  return (
    <div
      className={`flex-1 text-center py-3 cursor-pointer relative text-sm font-medium transition ${active
        ? "text-blue-600"
        : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/50 rounded-lg"
        }`}
    >
      {text}
      {active && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-blue-600 rounded-t-full" />
      )}
    </div>
  );
}

function IconButton({ icon, tooltip }: any) {
  return (
    <button
      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition"
      title={tooltip}
    >
      {icon}
    </button>
  );
}
