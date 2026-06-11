import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    PieChart, Pie, Cell, Legend 
} from 'recharts';
import { 
    Activity, 
    CheckCircle2, 
    Clock, 
    AlertTriangle,
    Zap,
    TrendingUp,
    Download
} from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [workload, setWorkload] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem('token');
            const headers = { Authorization: `Bearer ${token}` };
            try {
                const [statsRes, workloadRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/dashboard/stats', { headers }),
                    axios.get('http://localhost:5000/api/dashboard/workload', { headers })
                ]);
                setStats(statsRes.data);
                setWorkload(workloadRes.data);
            } catch (err) {
                console.error('Error fetching dashboard data', err);
                if (err.response?.status === 401) {
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                }
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="flex items-center justify-center h-full text-slate-500 animate-pulse">Loading Dashboard Intelligence...</div>;

    const COLORS = ['#6366f1', '#a855f7', '#f43f5e', '#10b981'];

    const taskData = [
        { name: 'Completed', value: stats?.tasks?.completed_tasks || 0 },
        { name: 'In Progress', value: stats?.tasks?.in_progress_tasks || 0 },
        { name: 'Pending', value: stats?.tasks?.pending_tasks || 0 },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-white">Operations Overview</h2>
                    <p className="text-slate-400 mt-1">Real-time simulation & performance tracking</p>
                </div>
                <div className="flex gap-2 bg-slate-800/50 p-1 rounded-xl border border-slate-700/50 no-print">
                    <button 
                        onClick={() => window.print()}
                        className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-xs font-bold shadow-lg shadow-primary/20 transition-all"
                    >
                        <Download size={14} />
                        Export Report
                    </button>
                    <button className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold hover:bg-slate-700 transition-all">Real-time</button>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Tasks', value: stats?.tasks?.total_tasks, icon: <Activity className="text-blue-400" />, trend: '+12%', color: 'blue' },
                    { label: 'Completed', value: stats?.tasks?.completed_tasks, icon: <CheckCircle2 className="text-emerald-400" />, trend: '84%', color: 'emerald' },
                    { label: 'In Progress', value: stats?.tasks?.in_progress_tasks, icon: <Zap className="text-amber-400" />, trend: 'Active', color: 'amber' },
                    { label: 'Pending', value: stats?.tasks?.pending_tasks, icon: <Clock className="text-slate-400" />, trend: 'Queue', color: 'slate' }
                ].map((stat, i) => (
                    <div key={i} className="bg-surface border border-slate-800/50 p-6 rounded-3xl hover:border-slate-700 transition-all group relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-24 h-24 bg-${stat.color}-500/5 rounded-full -mr-8 -mt-8 blur-2xl group-hover:bg-${stat.color}-500/10 transition-all`}></div>
                        <div className="flex justify-between items-start mb-4">
                            <div className="bg-slate-800/50 p-3 rounded-2xl border border-slate-700/50">
                                {stat.icon}
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 bg-slate-800/50 px-2 py-1 rounded-lg border border-slate-700/50">{stat.trend}</span>
                        </div>
                        <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                        <h3 className="text-3xl font-bold mt-1 text-white">{stat.value || 0}</h3>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-surface border border-slate-800/50 p-8 rounded-3xl">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="font-bold flex items-center gap-2">
                            <TrendingUp size={18} className="text-primary" />
                            Task Progress Distribution
                        </h3>
                    </div>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={taskData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis 
                                    dataKey="name" 
                                    stroke="#64748b" 
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false} 
                                />
                                <YAxis 
                                    stroke="#64748b" 
                                    fontSize={12} 
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Tooltip 
                                    contentStyle={{ 
                                        backgroundColor: '#1e293b', 
                                        border: '1px solid #334155', 
                                        borderRadius: '12px',
                                        fontSize: '12px'
                                    }} 
                                />
                                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                                    {taskData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-surface border border-slate-800/50 p-8 rounded-3xl">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="font-bold flex items-center gap-2">
                            <AlertTriangle size={18} className="text-secondary" />
                            Workload Distribution
                        </h3>
                    </div>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={workload}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="total_workload"
                                    nameKey="name"
                                >
                                    {workload.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ 
                                        backgroundColor: '#1e293b', 
                                        border: '1px solid #334155', 
                                        borderRadius: '12px',
                                        fontSize: '12px'
                                    }} 
                                />
                                <Legend 
                                    verticalAlign="bottom" 
                                    height={36}
                                    formatter={(value) => <span className="text-xs text-slate-400 font-medium">{value}</span>}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Overload Heatmap/List */}
            <div className="bg-surface border border-slate-800/50 rounded-3xl overflow-hidden">
                <div className="p-8 border-b border-slate-800/50 flex items-center justify-between">
                    <h3 className="font-bold">Workload Insights (Overload Alert)</h3>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Safe</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Moderate</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Overloaded</span>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 divide-x divide-y md:divide-y-0 divide-slate-800/50">
                    {workload.map((emp) => {
                        const status = emp.total_workload > 40 ? 'Overloaded' : emp.total_workload > 20 ? 'Moderate' : 'Safe';
                        const colorClass = status === 'Overloaded' ? 'text-red-500 bg-red-500/10' : status === 'Moderate' ? 'text-amber-500 bg-amber-500/10' : 'text-emerald-500 bg-emerald-500/10';
                        
                        return (
                            <div key={emp.id} className="p-8 hover:bg-slate-800/20 transition-colors">
                                <div className="flex justify-between items-center mb-4">
                                    <h4 className="font-bold">{emp.name}</h4>
                                    <span className={`text-[10px] px-2 py-1 rounded-lg font-bold uppercase tracking-wider ${colorClass}`}>
                                        {status}
                                    </span>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-slate-500">Weekly Progress</span>
                                        <span className="font-bold">{emp.total_workload} / 40h</span>
                                    </div>
                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full transition-all duration-1000 ${
                                                emp.total_workload > 40 ? 'bg-red-500' : 
                                                emp.total_workload > 20 ? 'bg-amber-500' : 
                                                'bg-primary'
                                            }`}
                                            style={{ width: `${Math.min((emp.total_workload / 40) * 100, 100)}%` }}
                                        ></div>
                                    </div>
                                    <p className="text-xs text-slate-500 leading-relaxed italic">
                                        {status === 'Overloaded' 
                                            ? "Critical risk of delay. Suggest reassigning non-urgent tasks." 
                                            : status === 'Moderate' 
                                            ? "Workload nearing capacity. Monitor status closely."
                                            : "Capacity available for additional assignments."}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
