export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                <p className="text-slate-400">Welcome back, Recruit. Ready for your next sprint?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 rounded-2xl">
                    <h3 className="text-slate-400 text-sm font-medium mb-2">Current Level</h3>
                    <div className="flex items-end gap-3">
                        <span className="text-4xl font-bold">5</span>
                        <span className="text-emerald-400 text-sm mb-1">Apprentice</span>
                    </div>
                    <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full w-[60%] bg-indigo-500 rounded-full"></div>
                    </div>
                    <p className="text-xs text-right mt-1 text-slate-500">240/400 XP</p>
                </div>

                <div className="glass-card p-6 rounded-2xl">
                    <h3 className="text-slate-400 text-sm font-medium mb-2">Completed Sprints</h3>
                    <div className="text-4xl font-bold">12</div>
                    <p className="text-xs text-slate-500 mt-2">+2 this week</p>
                </div>

                <div className="glass-card p-6 rounded-2xl">
                    <h3 className="text-slate-400 text-sm font-medium mb-2">Team Velocity</h3>
                    <div className="text-4xl font-bold">34</div>
                    <p className="text-xs text-emerald-400 mt-2">▲ 12% vs last sprint</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-card p-6 rounded-2xl">
                    <h3 className="font-bold mb-4">Active Projects</h3>
                    <div className="space-y-4">
                        {[1, 2].map((i) => (
                            <div key={i} className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 flex justify-between items-center group hover:border-indigo-500/50 transition-colors cursor-pointer">
                                <div>
                                    <h4 className="font-semibold">E-Commerce Platform Redesign</h4>
                                    <p className="text-sm text-slate-400">Sprint 4 • Day 3/10</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                                    ➔
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
