import React from 'react'

const Input = ({ label, type, name, value, onChange, placeholder })=> {
  return (
    <div className="space-y-1.5">
      {label && <label className='block text-sm font-medium text-slate-300 ml-1'>{label}</label>}
      <input 
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className='w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-300'
      />
    </div>
  );
};

export default Input