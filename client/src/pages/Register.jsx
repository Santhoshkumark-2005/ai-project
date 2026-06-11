import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { UserPlus, Mail, Lock, User, ShieldCheck, ArrowRight } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Employee' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-background overflow-hidden relative">
            <div className="absolute top-0 -left-64 w-128 h-128 bg-primary/20 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 -right-64 w-128 h-128 bg-secondary/10 rounded-full blur-3xl opacity-30"></div>

            <div className="w-full max-w-md bg-surface border border-slate-700/50 p-10 rounded-3xl z-10 shadow-2xl relative overflow-hidden">
                <div className="mb-8 text-center">
                    <div className="w-16 h-16 bg-primary/20 flex items-center justify-center rounded-2xl mx-auto mb-4 border border-primary/30">
                        <UserPlus className="text-primary" size={32} />
                    </div>
                    <h1 className="text-3xl font-bold mb-2">Create Account</h1>
                    <p className="text-slate-400">Join the digital twin ecosystem</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm mb-6 flex items-center gap-3">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                            <input 
                                type="text" 
                                name="name"
                                placeholder="John Doe"
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none px-12 py-3 rounded-xl transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                            <input 
                                type="email" 
                                name="email"
                                placeholder="name@company.com"
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none px-12 py-3 rounded-xl transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                            <input 
                                type="password" 
                                name="password"
                                placeholder="••••••••"
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none px-12 py-3 rounded-xl transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Account Role</label>
                        <div className="relative">
                            <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                            <select 
                                name="role"
                                onChange={handleChange}
                                className="w-full bg-slate-800/50 border border-slate-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none px-12 py-3 rounded-xl transition-all text-sm appearance-none"
                            >
                                <option value="Employee">Employee</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 mt-4 rounded-xl flex items-center justify-center gap-2 group transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                    >
                        {loading ? 'Creating Account...' : 'Register'}
                        {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                    </button>
                </form>

                <p className="mt-8 text-center text-slate-400 text-sm">
                    Already have an account? <Link to="/login" className="text-primary hover:text-primary/80 font-semibold transition-colors">Sign In</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
