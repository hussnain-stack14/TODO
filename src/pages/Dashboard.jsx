import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, CheckCircle2, Circle, Clock, Trash2, Calendar, LayoutGrid, List } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

const Dashboard = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Design premium UI components", status: "Completed" },
    { id: 2, text: "Implement framer-motion animations", status: "Pending" },
    { id: 3, text: "Review dark mode accessibility", status: "Pending" },
  ]);
  const [newTask, setNewTask] = useState("");

  const handleAddTask = () => {
    if (newTask.trim() === "") return;
    const task = {
      id: Date.now(),
      text: newTask,
      status: "Pending",
    };

    setTasks([task, ...tasks]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === "Completed" ? "Pending" : "Completed" } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const stats = [
    { label: "Total Tasks", value: tasks.length, icon: LayoutGrid, color: "text-indigo-400" },
    { label: "Completed", value: tasks.filter(t => t.status === "Completed").length, icon: CheckCircle2, color: "text-emerald-400" },
    { label: "Pending", value: tasks.filter(t => t.status === "Pending").length, icon: Clock, color: "text-amber-400" },
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="p-8 space-y-8 overflow-y-auto">
          {/* Header Section */}
          <div className="flex items-end justify-between">
            <div>
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl font-bold text-white mb-2"
              >
                Welcome Back, Hussnain Ali 👋
              </motion.h1>
              <p className="text-slate-400 font-medium">Here's what's on your plate for today.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Today</span>
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-3xl"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                    <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                  </div>
                  <div className={`p-3 rounded-2xl bg-white/5 border border-white/5 ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input Section */}
          <motion.div 
            className="glass-card p-2 rounded-2xl flex gap-2 items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <input
              type="text"
              placeholder="What needs to be done?"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
              className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder:text-slate-500 px-4 py-2 font-medium"
            />
            <Button onClick={handleAddTask} className="py-2! px-4! flex items-center gap-2">
              <Plus className="w-5 h-5" />
              <span>Add Task</span>
            </Button>
          </motion.div>

          {/* Task List */}
          <div className="space-y-4 pb-10">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 px-2">
              <List className="w-5 h-5 text-indigo-400" />
              Recent Tasks
            </h2>
            
            <div className="grid gap-3">
              <AnimatePresence mode="popLayout">
                {tasks.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20 glass-card rounded-3xl"
                  >
                    <CheckCircle2 className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                    <p className="text-slate-400 font-medium text-lg">All caught up! Time for a break.</p>
                  </motion.div>
                ) : (
                  tasks.map((task) => (
                    <motion.div
                      layout
                      key={task.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                      className={`group flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 ${
                        task.status === "Completed" 
                          ? "bg-slate-900/30 border-white/5 opacity-60" 
                          : "glass-card border-white/5 hover:border-indigo-500/30"
                      }`}
                    >
                      <button 
                        onClick={() => toggleTask(task.id)}
                        className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                          task.status === "Completed"
                            ? "bg-emerald-500 text-white"
                            : "border-2 border-slate-700 hover:border-indigo-500"
                        }`}
                      >
                        {task.status === "Completed" && <CheckCircle2 className="w-4 h-4" />}
                      </button>
                      
                      <span className={`flex-1 font-medium transition-all ${
                        task.status === "Completed" ? "line-through text-slate-500" : "text-white"
                      }`}>
                        {task.text}
                      </span>

                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => deleteTask(task.id)}
                          className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        task.status === "Completed" 
                          ? "bg-emerald-500/10 text-emerald-400" 
                          : "bg-amber-500/10 text-amber-400"
                      }`}>
                        {task.status}
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
