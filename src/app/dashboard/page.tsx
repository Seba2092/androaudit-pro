export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
                    Dashboard
                </h1>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-neon-blue/10 border border-neon-blue/50 text-neon-blue rounded-md hover:bg-neon-blue/20 transition-all font-medium text-sm box-glow-hover">
                        Generate Report
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Stat Card 1 */}
                <div className="p-6 rounded-xl bg-card-bg border border-white/5 box-glow transition-all hover:-translate-y-1">
                    <h3 className="text-gray-400 text-sm font-medium mb-1">Total Scans</h3>
                    <p className="text-3xl font-bold text-white">1,248</p>
                    <div className="mt-4 text-xs text-neon-green flex items-center">
                        <span className="inline-block w-2 h-2 rounded-full bg-neon-green mr-2 shadow-[0_0_8px_rgba(10,255,10,0.8)]"></span>
                        +12% from last week
                    </div>
                </div>

                {/* Stat Card 2 */}
                <div className="p-6 rounded-xl bg-card-bg border border-white/5 box-glow transition-all hover:-translate-y-1">
                    <h3 className="text-gray-400 text-sm font-medium mb-1">Vulnerabilities Found</h3>
                    <p className="text-3xl font-bold text-white">42</p>
                    <div className="mt-4 text-xs text-red-400 flex items-center">
                        <span className="inline-block w-2 h-2 rounded-full bg-red-500 mr-2 shadow-[0_0_8px_rgba(255,50,50,0.8)]"></span>
                        3 Critical
                    </div>
                </div>

                {/* Stat Card 3 */}
                <div className="p-6 rounded-xl bg-card-bg border border-white/5 box-glow transition-all hover:-translate-y-1">
                    <h3 className="text-gray-400 text-sm font-medium mb-1">System Health</h3>
                    <p className="text-3xl font-bold text-white text-glow">98%</p>
                    <div className="mt-4 text-xs text-neon-blue flex items-center">
                        <span className="inline-block w-2 h-2 rounded-full bg-neon-blue mr-2 shadow-[0_0_8px_rgba(0,243,255,0.8)]"></span>
                        Operational
                    </div>
                </div>
            </div>

            {/* Main Panel Placeholder */}
            <div className="w-full h-96 rounded-xl bg-card-bg border border-white/5 p-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <h2 className="text-xl font-semibold mb-4 text-white">Recent Activity</h2>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border-l-2 border-neon-purple">
                            <div>
                                <p className="text-sm font-medium text-white">Scan completed for app.release.apk</p>
                                <p className="text-xs text-gray-500">2 hours ago</p>
                            </div>
                            <span className="text-xs px-2 py-1 rounded bg-green-500/20 text-green-300 border border-green-500/30">Safe</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
