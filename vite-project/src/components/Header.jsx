import { useSelector } from "react-redux"

export default function Header() {
     const count = useSelector((state) => state.notifications.count);

     return (
          <header className="w-full flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-700 text-white">
               <div className="text-lg font-semibold">My App</div>
               
               <button className="relative text-2xl">
                    🔔
                    <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-1.5 py-0.5">
                         {count}
                    </span>
               </button>
          </header>
     );
}