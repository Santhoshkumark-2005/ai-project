import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    PlayCircle, 
    Users, 
    AlertTriangle, 
    ArrowRightCircle, 
    CheckCircle2, 
    HelpCircle,
    RotateCcw,
    Activity
} from 'lucide-react';

const Simulation = () => {
    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState('');
    const [simulationResult, setSimulationResult] = useState(null);
    const [simulating, setSimulating] = useState(false);

    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/employees', { headers });
            setEmployees(res.data);
        } catch (err) {
            console.error('Error fetching employees', err);
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                window.location.href = '/login';
            }
        }
    };

    const runSimulation = async () => {
        if (!selectedEmployee) return;
        setSimulating(true);
        setSimulationResult(null);
        
        try {
            // Artificial delay for "calculating" effect
            await new Promise(r => setTimeout(r, 1500));
            
            const res = await axios.post('http://localhost:5000/api/ai/simulate', { 
                employeeId: selectedEmployee,
                isAbsent: true
            }, { headers });
            
            setSimulationResult(res.data);
        } catch (err) {
            alert('Simulation failed');
        } finally {
            setSimulating(false);
        }
    };

    const resetSimulation = () => {
        setSimulationResult(null);
        setSelectedEmployee('');
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="text-center space-y-4 py-8">
                <div className="bg-primary/20 w-max mx-auto p-4 rounded-3xl border border-primary/30 text-primary">
                    <PlayCircle size={48} />
                </div>
                <h2 className="text-4xl font-black text-white tracking-tight">Operations Simulator</h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                    Execute high-fidelity "What-If" scenarios to predict operational bottlenecks and optimize resource redistribution.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Control Panel */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-surface border border-slate-800/50 p-8 rounded-3xl shadow-xl">
                        <h3 className="font-bold flex items-center gap-2 mb-6 text-slate-200">
                            <Activity size={18} className="text-primary" />
                            Scenario Parameters
                        </h3>
                        
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Target Personnel</label>
                                <select 
                                    className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary outline-none px-5 py-4 rounded-2xl text-sm transition-all appearance-none"
                                    value={selectedEmployee}
                                    onChange={(e) => setSelectedEmployee(e.target.value)}
                                    disabled={simulating || simulationResult}
                                >
                                    <option value="">Select Target...</option>
                                    {employees.map(emp => (
                                        <option key={emp.id} value={emp.id}>{emp.name} ({emp.role})</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Fault Scenario</label>
                                <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50 flex items-center justify-between opacity-50 cursor-not-allowed">
                                    <span className="text-sm font-medium">Sudden Absence / Sick Leave</span>
                                    <CheckCircle2 size={18} className="text-primary" />
                                </div>
                            </div>

                            {!simulationResult ? (
                                <button 
                                    onClick={runSimulation}
                                    disabled={!selectedEmployee || simulating}
                                    className="w-full bg-primary hover:bg-primary/90 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50 shadow-lg shadow-primary/20 mt-4 group"
                                >
                                    {simulating ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            Calculating Impact...
                                        </>
                                    ) : (
                                        <>
                                            <PlayCircle size={20} className="group-hover:rotate-12 transition-transform" />
                                            Execute Simulation
                                        </>
                                    )}
                                </button>
                            ) : (
                                <button 
                                    onClick={resetSimulation}
                                    className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all"
                                >
                                    <RotateCcw size={20} />
                                    Reset Simulator
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="bg-slate-900/50 border border-slate-800/50 p-6 rounded-3xl">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <HelpCircle size={14} /> Intelligence Note
                        </h4>
                        <p className="text-xs text-slate-500 leading-relaxed italic">
                            Simulations use real-time workload data across all departments to suggest the most efficient unassigned task redistribution with minimal delay impact.
                        </p>
                    </div>
                </div>

                {/* Results Area */}
                <div className="lg:col-span-2">
                    {!simulationResult && !simulating && (
                        <div className="h-full min-h-[400px] border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center text-slate-600 gap-4">
                            <PlayCircle size={64} className="opacity-10" />
                            <p className="font-medium">Define parameters to begin impact analysis.</p>
                        </div>
                    )}

                    {simulating && (
                        <div className="h-full min-h-[400px] bg-surface/50 border border-slate-800 rounded-3xl flex flex-col items-center justify-center gap-6">
                            <div className="relative">
                                <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                                <PlayCircle size={32} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary animate-pulse" />
                            </div>
                            <div className="text-center space-y-2">
                                <h4 className="font-bold text-slate-200">Processing Node Graphs</h4>
                                <p className="text-xs text-slate-500">Recalculating task dependencies and resource availability...</p>
                            </div>
                        </div>
                    )}

                    {simulationResult && (
                        <div className="space-y-6 animate-in zoom-in duration-500">
                            {/* Impact Overview Card */}
                            <div className="bg-red-500/10 border border-red-500/20 p-8 rounded-3xl flex items-start gap-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                                <div className="bg-red-500/20 p-4 rounded-2xl border border-red-500/30 text-red-500">
                                    <AlertTriangle size={32} />
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-red-500 font-black uppercase text-xs tracking-widest">Impact Detected: High</h4>
                                    <h3 className="text-2xl font-bold text-white">Personnel Inavailability Alert</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
                                        The sudden absence of this talent directly affects <span className="text-red-400 font-bold">{simulationResult.affectedTasks.length} active directives</span>. 
                                        Immediate redistribution is required to maintain operational velocity.
                                    </p>
                                </div>
                            </div>

                            {/* Redistribution Plan */}
                            <div className="bg-surface border border-slate-800/50 rounded-3xl overflow-hidden shadow-2xl">
                                <div className="p-6 border-b border-slate-800/50 bg-slate-800/20 flex justify-between items-center">
                                    <h3 className="font-bold flex items-center gap-2">
                                        <ArrowRightCircle size={18} className="text-emerald-500" />
                                        Optimized Redistribution Plan
                                    </h3>
                                    <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full uppercase tracking-tighter">AI SUgested</span>
                                </div>
                                
                                <div className="divide-y divide-slate-800/50">
                                    {simulationResult.suggestedReassignments.map((item, idx) => (
                                        <div key={idx} className="p-6 group hover:bg-emerald-500/5 transition-all">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                <div className="space-y-1">
                                                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Affected Directive</p>
                                                    <h4 className="text-lg font-bold text-white">{item.taskTitle}</h4>
                                                </div>
                                                <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl group-hover:border-emerald-500/30 transition-all">
                                                    <div className="text-right">
                                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Suggested Lead</p>
                                                        <p className="text-emerald-400 font-black">{item.suggestedEmployee?.name || 'Critical Backlog'}</p>
                                                    </div>
                                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 font-black border border-emerald-500/30">
                                                        {item.suggestedEmployee?.name?.charAt(0) || '!'}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest italic opacity-0 group-hover:opacity-100 transition-opacity">
                                                <CheckCircle2 size={12} className="text-emerald-500" /> Lowest relative workload delta detected
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Simulation;
