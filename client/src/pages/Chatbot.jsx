import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Bot, User, Minimize2, Maximize2, X } from 'lucide-react';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm your Operational Intelligence assistant. How can I help you today?", sender: 'bot', time: new Date() }
    ]);
    const [input, setInput] = useState('');
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const newUserMsg = { id: Date.now(), text: input, sender: 'user', time: new Date() };
        setMessages(prev => [...prev, newUserMsg]);
        setInput('');

        // Simple rule-based logic
        setTimeout(() => {
            let botResponse = "I'm not sure about that. Try asking about 'workload', 'tasks', or 'delay risk'.";
            const query = input.toLowerCase();

            if (query.includes('workload')) botResponse = "You can view the workload distribution on the Dashboard. High risk employees are highlighted in red.";
            else if (query.includes('task')) botResponse = "The Task Management page allows you to assign, track, and update status for all operational directives.";
            else if (query.includes('delay')) botResponse = "Delay risk is calculated by comparing an employee's estimated task hours against their 40-hour weekly capacity.";
            else if (query.includes('simulate')) botResponse = "The Simulation module allows you to run 'What-If' scenarios for employee absence or overload.";
            else if (query.includes('hello') || query.includes('hi')) botResponse = "Greetings! Ready to optimize your operations? What's on your mind?";

            const newBotMsg = { id: Date.now() + 1, text: botResponse, sender: 'bot', time: new Date() };
            setMessages(prev => [...prev, newBotMsg]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-8 right-8 z-50">
            {isOpen ? (
                <div className="w-[400px] bg-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in slide-in-from-bottom-10 duration-300">
                    {/* Header */}
                    <div className="bg-primary p-6 flex justify-between items-center bg-gradient-to-r from-primary to-secondary">
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-2 rounded-xl border border-white/30 backdrop-blur-sm">
                                <Bot size={24} className="text-white" />
                            </div>
                            <div>
                                <h4 className="text-white font-bold leading-tight">Digital Twin Assistant</h4>
                                <p className="text-[10px] text-white/60 font-black uppercase tracking-tighter">Ops-Intelligence Active</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                            <Minimize2 size={24} />
                        </button>
                    </div>

                    {/* Messages Body */}
                    <div 
                        ref={scrollRef}
                        className="h-96 overflow-y-auto p-6 space-y-4 bg-slate-900/50 scroll-smooth"
                    >
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border border-slate-700 ${msg.sender === 'user' ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'}`}>
                                        {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                                    </div>
                                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.sender === 'user' ? 'bg-secondary/10 text-slate-100 border border-secondary/20 rounded-tr-none' : 'bg-slate-800 text-slate-300 border border-slate-700 rounded-tl-none'}`}>
                                        {msg.text}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-slate-900 border-t border-slate-800">
                        <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl px-4 py-3 flex items-center gap-3 focus-within:border-primary transition-all">
                            <input 
                                type="text"
                                placeholder="How can I optimize our workflow?"
                                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-slate-600"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            />
                            <button 
                                onClick={handleSend}
                                className="bg-primary hover:bg-primary/90 p-2 rounded-xl text-white transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <button 
                    onClick={() => setIsOpen(true)}
                    className="w-16 h-16 bg-primary hover:bg-primary/90 text-white rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/40 transition-all transform hover:scale-110 active:scale-90 animate-bounce cursor-pointer group"
                >
                    <MessageSquare size={32} className="group-hover:rotate-12 transition-transform" />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-background"></span>
                </button>
            )}
        </div>
    );
};

export default Chatbot;
