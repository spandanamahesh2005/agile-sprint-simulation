'use client';
import { Users, UserPlus, Mail, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TeamPage() {
    const team = [
        { id: 1, name: "Admin User", email: "admin@agilesim.com", role: "Agile Coach", status: "Active" },
        { id: 2, name: "John Doe", email: "john@example.com", role: "Product Owner", status: "Active" },
        { id: 3, name: "Jane Smith", email: "jane@example.com", role: "Developer", status: "Offline" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Team Management</h1>
                    <p className="text-slate-400">Manage users and roles in your organization.</p>
                </div>
                <Button>
                    <UserPlus className="w-5 h-5" /> Invite Member
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {team.map((member) => (
                    <div key={member.id} className="glass-card p-6 rounded-2xl flex items-start gap-4 group hover:border-indigo-500/50 transition-all">
                        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-xl font-bold text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            {member.name[0]}
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold">{member.name}</h3>
                            <p className="text-sm text-slate-500 flex items-center gap-1.5 mb-3">
                                <Mail className="w-3 h-3" /> {member.email}
                            </p>

                            <div className="flex gap-2">
                                <span className="px-2 py-1 bg-indigo-500/10 text-indigo-400 text-xs rounded-md border border-indigo-500/20 flex items-center gap-1">
                                    <Shield className="w-3 h-3" /> {member.role}
                                </span>
                                <span className={`px-2 py-1 text-xs rounded-md border flex items-center gap-1 ${member.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-slate-700/50 text-slate-400 border-slate-600'}`}>
                                    {member.status}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
