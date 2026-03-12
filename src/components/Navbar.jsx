import React from "react";
import { Search, Bell, Menu, ChevronDown } from "lucide-react";

const Navbar = () => {
  return (
    <div className="w-full h-20 glass border-b border-white/10 px-8 flex justify-between items-center sticky top-0 z-40">
      <div className="flex items-center gap-6 flex-1">
        <div className="relative max-w-md w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Search tasks or projects..." 
            className="w-full bg-slate-900/40 border border-white/5 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all border border-white/5">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-[#0f172a]" />
        </button>
        
        <div className="h-8 w-px bg-white/10" />
        
        <div className="flex items-center gap-3 pl-2 group cursor-pointer">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white leading-none mb-1">Hussnain Ali</p>
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Premium Member</p>
          </div>
          <div className="relative">
            <div className="w-10 h-10 rounded-xl btn-primary p-px">
              <div className="w-full h-full rounded-[11px] bg-slate-900 flex items-center justify-center overflow-hidden">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Hussnain" 
                  alt="Avatar" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-[#0f172a]" />
          </div>
          <ChevronDown className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;