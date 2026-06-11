import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    Briefcase, 
    Plus, 
    Search, 
    Clock, 
    CheckCircle2, 
    AlertCircle,
    Calendar,
    User,
    BrainCircuit,
    MoreHorizontal,
    X,
    Filter
} from 'lucide-react';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [prediction, setPrediction] = useState(null);
    const [newTask, setNewTask] = useState({ 
        title: '', description: '', assigned_to: '', deadline: '', status: 'pending', estimated_hours: 0 
    });

    const user = JSON.parse(localStorage.getItem('user'));
    const isAdmin = user?.role === 'Admin';
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [tasksRes, employeesRes] = await Promise.all([
                axios.get('http://localhost:5000/api/tasks', { headers }),
                axios.get('http://localhost:5000/api/employees', { headers })
            ]);
            setTasks(tasksRes.data);
            setEmployees(employeesRes.data);
        } catch (err) {
            console.error('Error fetching data', err);
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                window.location.href = '/login';
            }
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/tasks', newTask, { headers });
            setShowModal(false);
            setNewTask({ title: '', description: '', assigned_to: '', deadline: '', status: 'pending', estimated_hours: 0 });
            fetchData();
        } catch (err) {
            alert('Failed to create task');
        }
    };

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await axios.put(`http://localhost:5000/api/tasks/${id}`, { status: newStatus }, { headers });
            fetchData();
        } catch (err) {
            alert('Status update failed');
        }
    };

    const predictDelay = async (employeeId, estimatedHours) => {
        try {
            const res = await axios.post('http://localhost:5000/api/ai/predict-delay', { 
                employeeId, 
                availableHours: 40 // Assuming standard 40h week
            }, { headers });
            setPrediction(res.data);
        } catch (err) {
            console.error('AI prediction failed', err);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed': return <CheckCircle2 size={16} className="text-emerald-500" />;
            case 'in-progress': return <Clock size={16} className="text-amber-500" />;
            default: return <AlertCircle size={16} className="text-slate-400" />;
        }
    };

    return (
        <div className="space-y-6">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                        <Briefcase size={32} className="text-primary" />
                        Operational Workflows
                    </h2>
                    <p className="text-slate-400 mt-1">Assign mission-critical tasks and track execution velocity</p>
                </div>
                {isAdmin && (
                    <button 
                        onClick={() => setShowModal(true)}
                        className="bg-primary hover:bg-primary/90 text-white px-6 py-4 rounded-2xl flex items-center gap-2 font-bold shadow-lg shadow-primary/20 transition-all active:scale-95"
                    >
                        <Plus size={20} />
                        New Directive
                    </button>
                )}
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Filters Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-surface border border-slate-800/50 p-6 rounded-3xl">
                        <h4 className="font-bold flex items-center gap-2 mb-4 text-sm uppercase tracking-widest text-slate-500">
                            <Filter size={14} /> Intelligence Filters
                        </h4>
                        <div className="space-y-2">
                             {['All Tasks', 'High Priority', 'Due Soon', 'Overloaded'].map((f) => (
                                <button key={f} className={`w-full text-left px-4 py-2 text-sm rounded-xl transition-all ${f === 'All Tasks' ? 'bg-primary/10 text-primary font-bold border border-primary/20' : 'text-slate-400 hover:bg-slate-800'}`}>
                                    {f}
                                </button>
                             ))}
                        </div>
                    </div>

                    {prediction && (
                        <div className="bg-gradient-to-br from-slate-900 to-primary/10 border border-primary/20 p-6 rounded-3xl animate-in slide-in-from-left duration-500 shadow-2xl">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-primary/20 p-2 rounded-xl border border-primary/30">
                                    <BrainCircuit size={20} className="text-primary" />
                                </div>
                                <h4 className="font-black text-xs uppercase tracking-tighter text-white">AI Prediction Engine</h4>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs text-slate-500">Delay Probability</p>
                                    <div className="flex items-end gap-2 mt-1">
                                        <h3 className="text-3xl font-black text-white">{prediction.delayRisk}%</h3>
                                        <span className={`text-[10px] font-black px-1.5 py-0.5 rounded tracking-widest uppercase ${prediction.riskLevel === 'High' ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`}>
                                            {prediction.riskLevel} Risk
                                        </span>
                                    </div>
                                </div>
                                <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800 text-[10px] text-slate-500 leading-relaxed italic">
                                    The estimated workload for this employee is {prediction.currentWorkload}h. 
                                    {prediction.riskLevel === 'High' ? ' Critical impact detected.' : ' Within operational tolerance.'}
                                </div>
                                <button 
                                    onClick={() => setPrediction(null)}
                                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-400 rounded-lg transition-all"
                                >
                                    Dismiss Insight
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Tasks List */}
                <div className="lg:col-span-3 space-y-4">
                    <div className="bg-slate-800/20 p-1 rounded-2xl border border-slate-800/50 flex w-max">
                        {['pending', 'in-progress', 'completed'].map((s) => (
                            <button key={s} className="px-5 py-2 text-xs font-bold capitalize text-slate-500 hover:text-slate-300 transition-all rounded-xl">{s}</button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {loading ? (
                            <div className="col-span-full p-20 text-center animate-pulse text-slate-600">Syncing task distribution...</div>
                        ) : tasks.length === 0 ? (
                            <div className="col-span-full p-20 text-center text-slate-600">Mission catalog is empty.</div>
                        ) : tasks.map((task) => (
                            <div key={task.id} className="bg-surface border border-slate-800/50 p-6 rounded-3xl hover:border-primary/30 transition-all group relative overflow-hidden">
                                {task.status === 'completed' && <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-full blur-2xl -mr-8 -mt-8"></div>}
                                <div className="flex justify-between items-start mb-4">
                                    <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                        task.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                                        task.status === 'in-progress' ? 'bg-amber-500/10 text-amber-500' : 'bg-slate-800/50 text-slate-500'
                                    }`}>
                                        {getStatusIcon(task.status)}
                                        {task.status.replace('-', ' ')}
                                    </span>
                                    <button className="text-slate-700 group-hover:text-slate-500 p-1"><MoreHorizontal size={18} /></button>
                                </div>

                                <h3 className="text-lg font-bold text-slate-100 group-hover:text-primary transition-colors">{task.title}</h3>
                                <p className="text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">{task.description}</p>

                                <div className="mt-6 flex flex-wrap gap-3 items-center text-xs text-slate-500">
                                    <div className="flex items-center gap-1.5 bg-slate-800/50 px-3 py-1.5 rounded-xl border border-slate-700/50">
                                        <Calendar size={14} className="text-primary" />
                                        {new Date(task.deadline).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center gap-1.5 bg-slate-800/50 px-3 py-1.5 rounded-xl border border-slate-700/50">
                                        <User size={14} className="text-secondary" />
                                        {task.assigned_to_name || 'Unassigned'}
                                    </div>
                                    <div className="flex items-center gap-1.5 bg-slate-800/50 px-3 py-1.5 rounded-xl border border-slate-700/50">
                                        <Clock size={14} className="text-amber-500" />
                                        {task.estimated_hours}h
                                    </div>
                                </div>

                                <div className="mt-6 pt-6 border-t border-slate-800/50 flex justify-between items-center">
                                    {isAdmin && task.assigned_to && (
                                        <button 
                                            onClick={() => predictDelay(task.assigned_to, task.estimated_hours)}
                                            className="text-[10px] font-bold text-primary flex items-center gap-1.5 hover:underline"
                                        >
                                            <BrainCircuit size={14} /> Predict Delay Risk
                                        </button>
                                    )}
                                    <div className="flex gap-2 ml-auto">
                                        {task.status !== 'completed' && (
                                            <button 
                                                onClick={() => handleStatusUpdate(task.id, task.status === 'pending' ? 'in-progress' : 'completed')}
                                                className="bg-slate-800 hover:bg-primary hover:text-white px-4 py-2 rounded-xl text-[10px] font-bold transition-all border border-slate-700 hover:border-primary/50"
                                            >
                                                Advance Status
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Create Task Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={() => setShowModal(false)}></div>
                    <div className="w-full max-w-xl bg-surface border border-slate-700 p-8 rounded-3xl z-10 shadow-2xl relative animate-in zoom-in duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-bold flex items-center gap-3">
                                <Plus size={24} className="text-primary" />
                                Deploy New Directive
                            </h3>
                            <button onClick={() => setShowModal(false)} className="text-slate-500 hover:text-white p-2">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleCreate} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Directive Title</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary outline-none px-5 py-3.5 rounded-xl text-sm transition-all"
                                    value={newTask.title}
                                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Operation Description</label>
                                <textarea 
                                    className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary outline-none px-5 py-3.5 rounded-xl text-sm transition-all min-h-[100px]"
                                    value={newTask.description}
                                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Assign Lead</label>
                                    <select 
                                        className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary outline-none px-5 py-3.5 rounded-xl text-sm transition-all appearance-none"
                                        value={newTask.assigned_to}
                                        onChange={(e) => setNewTask({...newTask, assigned_to: e.target.value})}
                                        required
                                    >
                                        <option value="">{employees.length === 0 ? 'No talent onboarded yet' : 'Select Personnel'}</option>
                                        {employees.map((emp) => (
                                            <option key={emp.id} value={emp.id}>{emp.name} ({emp.role})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Operational Deadline</label>
                                    <input 
                                        type="date" 
                                        className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary outline-none px-5 py-3.5 rounded-xl text-sm transition-all"
                                        value={newTask.deadline}
                                        onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Estimated Intensity (H)</label>
                                    <input 
                                        type="number" 
                                        className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary outline-none px-5 py-3.5 rounded-xl text-sm transition-all"
                                        value={newTask.estimated_hours || ''}
                                        onChange={(e) => setNewTask({...newTask, estimated_hours: parseInt(e.target.value) || 0})}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button 
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-4 rounded-xl transition-all"
                                >
                                    Abort
                                </button>
                                <button 
                                    type="submit" 
                                    className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95"
                                >
                                    Deploy Now
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tasks;
