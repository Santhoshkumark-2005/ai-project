import React from 'react';
import { Bell, Search, Settings } from 'lucide-react';

const Navbar = ({ user }) => {
    return (
        <header className="h-20 bg-surface/50 backdrop-blur-xl border-b border-slate-800 flex items-center justify-between px-8 sticky top-0 z-10">
            <div className="flex items-center gap-4 bg-slate-800/50 px-4 py-2 rounded-xl border border-slate-700/50 w-96">
                <Search size={18} className="text-slate-500" />
                <input 
                    type="text" 
                    placeholder="Search operations, tasks, employees..." 
                    className="bg-transparent border-none outline-none text-sm w-full placeholder:text-slate-500"
                />
            </div>

            <div className="flex items-center gap-6">
                <button className="text-slate-400 hover:bg-slate-800 p-2 rounded-lg transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-surface"></span>
                </button>
                <div className="h-6 w-px bg-slate-800"></div>
                <div className="flex items-center gap-3">
                    <div className="text-right">
                        <p className="text-sm font-medium">{user?.name}</p>
                        <p className="text-[10px] text-primary font-bold tracking-widest uppercase">{user?.role}</p>
                    </div>
                </div>
                <button className="text-slate-400 hover:bg-slate-800 p-2 rounded-lg transition-colors">
                    <Settings size={20} />
                </button>
            </div>
        </header>
    );
};

export default Navbar;
