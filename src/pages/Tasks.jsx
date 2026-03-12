import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckSquare, Search, Filter, MoreVertical, Trash2, CheckCircle2 } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Design premium UI components", status: "Completed", priority: "High" },
    { id: 2, text: "Implement framer-motion animations", status: "Pending", priority: "Medium" },
    { id: 3, text: "Review dark mode accessibility", status: "Pending", priority: "Low" },
  ]);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-white">All Tasks</h1>
            <div className="flex gap-2">
              <button className="glass p-2 rounded-lg text-slate-400 hover:text-white transition-colors">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="glass-card rounded-3xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/5">
                  <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500">Status</th>
                  <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500">Task Name</th>
                  <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500">Priority</th>
                  <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {tasks.map((task) => (
                    <motion.tr 
                      key={task.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors group"
                    >
                      <td className="p-4">
                        {task.status === "Completed" ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        ) : (
                          <div className="w-5 h-5 rounded border-2 border-slate-700" />
                        )}
                      </td>
                      <td className={`p-4 font-medium ${task.status === "Completed" ? "text-slate-500 line-through" : "text-white"}`}>
                        {task.text}
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                          task.priority === "High" ? "bg-red-500/10 text-red-500" :
                          task.priority === "Medium" ? "bg-amber-500/10 text-amber-500" :
                          "bg-slate-500/10 text-slate-500"
                        }`}>
                          {task.priority}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button className="text-slate-500 hover:text-white transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Tasks;
