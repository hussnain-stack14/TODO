import React from "react";
import { User, Bell, Shield, Palette, Globe, HelpCircle } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

const Settings = () => {
  const sections = [
    { title: "Profile", icon: User, desc: "Personal information and avatar settings" },
    { title: "Notifications", icon: Bell, desc: "Manage how you receive alerts" },
    { title: "Security", icon: Shield, desc: "Password and authentication settings" },
    { title: "Appearance", icon: Palette, desc: "Theme and display preferences" },
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-8 max-w-4xl space-y-8">
          <h1 className="text-3xl font-bold text-white">Settings</h1>
          
          <div className="space-y-4">
            {sections.map((section) => (
              <div key={section.title} className="glass-card p-6 rounded-3xl flex items-center justify-between group hover:border-indigo-500/30 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                    <section.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{section.title}</h3>
                    <p className="text-slate-400 text-sm">{section.desc}</p>
                  </div>
                </div>
                <Button variant="secondary" className="py-2!">Manage</Button>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/5 flex gap-4">
            <Button>Save All Changes</Button>
            <Button variant="secondary">Reset Defaults</Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
