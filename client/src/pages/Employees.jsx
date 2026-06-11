import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    Users, 
    Plus, 
    Search, 
    MoreVertical, 
    Edit2, 
    Trash2, 
    Target,
    Shield,
    X,
    Check
} from 'lucide-react';

const Employees = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [newEmployee, setNewEmployee] = useState({ name: '', role: '', workload_hours: 0, performance_score: 0 });
    
    const user = JSON.parse(localStorage.getItem('user'));
    const isAdmin = user?.role === 'Admin';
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
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/employees', newEmployee, { headers });
            setShowModal(false);
            setNewEmployee({ name: '', role: '', workload_hours: 0, performance_score: 0 });
            fetchEmployees();
        } catch (err) {
            alert('Failed to create employee');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this employee? All assigned tasks will be unassigned.')) {
            try {
                await axios.delete(`http://localhost:5000/api/employees/${id}`, { headers });
                fetchEmployees();
            } catch (err) {
                alert('Deletion failed');
            }
        }
    };

    const filteredEmployees = employees.filter(emp => 
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        emp.role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                        <Users size={32} className="text-secondary" />
                        Personnel Management
                    </h2>
                    <p className="text-slate-400 mt-1">Manage cross-functional teams and monitor throughput</p>
                </div>
                {isAdmin && (
                    <button 
                        onClick={() => setShowModal(true)}
                        className="bg-primary hover:bg-primary/90 text-white px-6 py-4 rounded-2xl flex items-center gap-2 font-bold shadow-lg shadow-primary/20 transition-all active:scale-95"
                    >
                        <Plus size={20} />
                        Add New Talent
                    </button>
                )}
            </header>

            <div className="bg-surface border border-slate-800/50 rounded-3xl overflow-hidden shadow-xl">
                <div className="p-6 border-b border-slate-800/50 flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-800/20">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input 
                            type="text" 
                            placeholder="Find an associate..." 
                            className="w-full bg-background border border-slate-700/50 outline-none px-12 py-3 rounded-xl text-sm focus:border-primary transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 text-[10px] uppercase tracking-wider font-bold text-slate-400 hover:text-slate-200">All</button>
                        <button className="px-4 py-2 text-[10px] uppercase tracking-wider font-bold text-slate-400 hover:text-slate-200">Engineering</button>
                        <button className="px-4 py-2 text-[10px] uppercase tracking-wider font-bold text-slate-400 hover:text-slate-200">Design</button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-900/50 text-[10px] uppercase tracking-widest text-slate-500 font-black border-b border-slate-800/50">
                            <tr>
                                <th className="px-8 py-5">Employee</th>
                                <th className="px-6 py-5 text-center">Workload (H)</th>
                                <th className="px-6 py-5 text-center">Performance Score</th>
                                <th className="px-6 py-5 text-center">Status</th>
                                {isAdmin && <th className="px-8 py-5 text-right">Actions</th>}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50">
                            {loading ? (
                                <tr><td colSpan="5" className="p-20 text-center text-slate-600 animate-pulse font-medium">Scanning personnel database...</td></tr>
                            ) : filteredEmployees.length === 0 ? (
                                <tr><td colSpan="5" className="p-20 text-center text-slate-600 font-medium font-medium">No personnel matches found.</td></tr>
                            ) : filteredEmployees.map((emp) => (
                                <tr key={emp.id} className="hover:bg-slate-800/20 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center font-bold text-secondary border border-secondary/20">
                                                {emp.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-100">{emp.name}</p>
                                                <p className="text-xs text-slate-500 mt-0.5">{emp.role}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 text-center">
                                        <div className="flex flex-col items-center gap-1.5">
                                            <span className="font-bold">{emp.workload_hours}h</span>
                                            <div className="w-16 h-1 bg-slate-800 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-primary"
                                                    style={{ width: `${Math.min((emp.workload_hours/40)*100, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 text-center">
                                        <div className="inline-flex items-center gap-1 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700/50">
                                            <Target size={12} className="text-amber-500" />
                                            <span className="text-sm font-bold text-amber-500">{parseFloat(emp.performance_score).toFixed(2)}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6 text-center">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                            emp.workload_hours > 35 ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'
                                        }`}>
                                            <div className={`w-1.5 h-1.5 rounded-full ${emp.workload_hours > 35 ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`}></div>
                                            {emp.workload_hours > 35 ? 'At Risk' : 'Optimal'}
                                        </span>
                                    </td>
                                    {isAdmin && (
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button className="p-2.5 bg-slate-800/50 rounded-xl text-slate-400 hover:text-primary transition-all border border-slate-700/50">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(emp.id)}
                                                    className="p-2.5 bg-red-500/5 rounded-xl text-red-500/40 hover:text-red-500 hover:bg-red-500/10 transition-all border border-red-500/5"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create Employee Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={() => setShowModal(false)}></div>
                    <div className="w-full max-w-lg bg-surface border border-slate-700 p-8 rounded-3xl z-10 shadow-2xl relative animate-in zoom-in duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-bold flex items-center gap-3">
                                <Shield size={24} className="text-primary" />
                                Onboard Personnel
                            </h3>
                            <button onClick={() => setShowModal(false)} className="text-slate-500 hover:text-white p-2">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleCreate} className="space-y-6">
                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Full Identity</label>
                                    <input 
                                        type="text" 
                                        placeholder="Ex: Sarah Connor"
                                        className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary outline-none px-5 py-3.5 rounded-xl text-sm transition-all"
                                        value={newEmployee.name}
                                        onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Functional Role</label>
                                    <input 
                                        type="text" 
                                        placeholder="Ex: Senior Data Analyst"
                                        className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary outline-none px-5 py-3.5 rounded-xl text-sm transition-all"
                                        value={newEmployee.role}
                                        onChange={(e) => setNewEmployee({...newEmployee, role: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Initial Workload (H)</label>
                                        <input 
                                            type="number" 
                                            className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary outline-none px-5 py-3.5 rounded-xl text-sm transition-all"
                                            value={newEmployee.workload_hours || ''}
                                            onChange={(e) => setNewEmployee({...newEmployee, workload_hours: parseInt(e.target.value) || 0})}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Score Matrix</label>
                                        <input 
                                            type="number" 
                                            step="0.1"
                                            className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary outline-none px-5 py-3.5 rounded-xl text-sm transition-all"
                                            value={newEmployee.performance_score || ''}
                                            onChange={(e) => setNewEmployee({...newEmployee, performance_score: parseFloat(e.target.value) || 0})}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button 
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-4 rounded-xl transition-all"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95"
                                >
                                    Onboard Now
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Employees;
