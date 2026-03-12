import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { LogIn, Mail, Lock } from 'lucide-react'
import Input from '../components/Input'
import Button from '../components/Button'
import { Link } from 'react-router-dom'

const Login = () => {
  const [formData, setFormData] = useState({email:"", password:""});
  
  const handleChange = (e) =>{
    setFormData({...formData, [e.target.name]:e.target.value});
  };
  
  const handleSubmit = (e)=>{
      e.preventDefault();
      console.log("data", formData)
  };
  
  return (
    <div className='min-h-screen flex items-center justify-center p-4'>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card p-8 rounded-3xl w-full max-w-md relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/20 mb-4 border border-indigo-500/30">
            <LogIn className="w-8 h-8 text-indigo-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-slate-400">Please enter your details to sign in</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
          />
          <Input
            label="Password"
            type="password"
            name="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
          />
          
          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </form>
        
        <p className="text-sm text-slate-400 mt-8 text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
            Create account
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

export default Login