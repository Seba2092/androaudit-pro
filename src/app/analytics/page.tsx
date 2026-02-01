export default function AnalyticsPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
                Analytics
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-6 rounded-xl bg-card-bg border border-white/5 box-glow min-h-[300px] flex items-center justify-center relative">
                    <h3 className="absolute top-6 left-6 text-lg font-medium text-white">Vulnerability Trends</h3>
                    <div className="text-gray-500 italic">Chart Placeholder</div>
                </div>

                <div className="p-6 rounded-xl bg-card-bg border border-white/5 box-glow min-h-[300px] flex items-center justify-center relative">
                    <h3 className="absolute top-6 left-6 text-lg font-medium text-white">Risk Distribution</h3>
                    <div className="text-gray-500 italic">Pie Chart Placeholder</div>
                </div>
            </div>

            <div className="w-full p-6 rounded-xl bg-card-bg border border-white/5">
                <h3 className="text-lg font-medium text-white mb-4">Detailed Metrics</h3>
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-white/5 text-white uppercase font-bold text-xs">
                        <tr>
                            <th className="px-4 py-3 rounded-l-lg">Metric</th>
                            <th className="px-4 py-3">Value</th>
                            <th className="px-4 py-3 rounded-r-lg">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                        <tr>
                            <td className="px-4 py-3">Code Coverage</td>
                            <td className="px-4 py-3 text-white">84%</td>
                            <td className="px-4 py-3 text-neon-green">Good</td>
                        </tr>
                        <tr>
                            <td className="px-4 py-3">Dependencies</td>
                            <td className="px-4 py-3 text-white">214</td>
                            <td className="px-4 py-3 text-yellow-400">Warning</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
