import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, CheckSquare, Settings, LogIn, UserPlus, Zap } from 'lucide-react'

function Sidebar() {
  const navItems = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/tasks", label: "Tasks", icon: CheckSquare },
    { to: "/settings", label: "Settings", icon: Settings },
  ];

  const authItems = [
    { to: "/login", label: "Sign In", icon: LogIn },
    { to: "/register", label: "Register", icon: UserPlus },
  ];

  return (
    <div className='w-72 h-screen glass border-r border-white/10 flex flex-col p-6 sticky top-0'>
      <div className='flex items-center gap-3 mb-10 px-2'>
        <div className="w-10 h-10 rounded-xl btn-primary flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Zap className="w-6 h-6 text-white fill-white/20" />
        </div>
        <h2 className='text-xl font-bold tracking-tight text-white'>TaskFlow <span className="text-indigo-400">Pro</span></h2>
      </div>
      
      <nav className="flex-1 space-y-2">
        <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">Main Menu</p>
        {navItems.map((item) => (
          <NavLink 
            key={item.to}
            to={item.to} 
            className={({ isActive }) => `
              flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300
              ${isActive 
                ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-sm" 
                : "text-slate-400 hover:bg-white/5 hover:text-white border border-transparent"}
            `}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="space-y-2 pt-6 border-t border-white/5">
        <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">Account</p>
        {authItems.map((item) => (
          <NavLink 
            key={item.to}
            to={item.to} 
            className={({ isActive }) => `
              flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300
              ${isActive 
                ? "bg-white/10 text-white border border-white/20" 
                : "text-slate-400 hover:bg-white/5 hover:text-white border border-transparent"}
            `}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default Sidebar