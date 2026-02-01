"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";
import { useAnalysis } from "@/context/AnalysisContext";

export default function AnalysisDetailPage() {
    const router = useRouter();
    const params = useParams();
    const { getItem } = useAnalysis();
    const [item, setItem] = useState<any>(null);

    useEffect(() => {
        if (params.id) {
            const found = getItem(params.id as string);
            if (found) {
                setItem(found);
            } else {
                router.push("/analysis");
            }
        }
    }, [params.id, getItem, router]);

    if (!item || !item.result) return null;

    const { result, preview } = item;

    return (
        <div className="min-h-screen p-6 max-w-5xl mx-auto flex flex-col items-center justify-center">
            {/* Navigation / Header */}
            <div className="w-full flex justify-between items-center mb-12">
                <button onClick={() => router.back()} className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                    </svg>
                    Back to List
                </button>
                <h1 className="text-xl font-bold tracking-tight">Detail Report</h1>
                <div className="w-24"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full animate-in fade-in zoom-in duration-300">
                {/* Left: Creative Asset */}
                <div className="flex flex-col gap-6">
                    <div className="relative aspect-square w-full rounded-2xl overflow-hidden box-glow border border-white/20">
                        <Image src={preview} alt="Analyzed Ad" fill className="object-cover" />
                        <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs text-gray-400 uppercase tracking-wider">Detected Format</span>
                                <span className="text-sm font-bold text-white px-2 py-0.5 rounded bg-white/10">{result.details.formatDetected}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-400 uppercase tracking-wider">Detected Persona</span>
                                <span className="text-sm font-bold text-neon-blue">{result.details.personaDetected}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Results */}
                <div className={`
                flex flex-col justify-center p-8 rounded-3xl border border-white/10 bg-card-bg/50
                ${result.status === 'GREEN' ? 'shadow-[0_0_50px_-10px_rgba(10,255,10,0.2)]' :
                        result.status === 'YELLOW' ? 'shadow-[0_0_50px_-10px_rgba(255,220,10,0.2)]' :
                            'shadow-[0_0_50px_-10px_rgba(255,10,10,0.2)]'}
            `}>
                    <div className="text-center mb-10">
                        <h2 className="text-gray-400 text-sm uppercase tracking-[0.2em] mb-2">Traffic Light Status</h2>
                        <div className={`
                        text-6xl font-black tracking-tighter
                        ${result.status === 'GREEN' ? 'text-neon-green text-glow' :
                                result.status === 'YELLOW' ? 'text-yellow-400' : 'text-red-500'}
                    `}>
                            {result.status}
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Visual Meter */}
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-white font-medium">Visual Differentiation</span>
                                <span className="text-neon-blue">{Math.round(result.details.visualDifferentiationScore)}/100</span>
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-2">
                                <div
                                    className="h-full bg-neon-blue"
                                    style={{ width: `${result.details.visualDifferentiationScore}%` }}
                                ></div>
                            </div>
                            <p className="text-xs text-gray-400 italic border-l-2 border-neon-blue/20 pl-2">
                                {result.feedback?.visual || "Analyzing..."}
                            </p>
                        </div>

                        {/* Format Meter */}
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-white font-medium">Format Diversity contribution</span>
                                <span className="text-neon-purple">{Math.round(result.details.formatDiversityScore)}/100</span>
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-2">
                                <div
                                    className="h-full bg-neon-purple"
                                    style={{ width: `${result.details.formatDiversityScore}%` }}
                                ></div>
                            </div>
                            <p className="text-xs text-gray-400 italic border-l-2 border-neon-purple/20 pl-2">
                                {result.feedback?.format || "Analyzing..."}
                            </p>
                        </div>

                        {/* PDA Meter */}
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-white font-medium">P.D.A. Uniqueness</span>
                                <span className="text-neon-green">{Math.round(result.details.pdaUniquenessScore)}/100</span>
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-2">
                                <div
                                    className="h-full bg-neon-green"
                                    style={{ width: `${result.details.pdaUniquenessScore}%` }}
                                ></div>
                            </div>
                            <p className="text-xs text-gray-400 italic border-l-2 border-neon-green/20 pl-2">
                                {result.feedback?.pda || "Analyzing..."}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/10">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 2.625a3.375 3.375 0 0 0-3.375-3.375h-7.5a3.375 3.375 0 0 0-3.375 3.375v.75c0 .721.27 1.405.75 1.937v3.213c0 .597.537 1.05 1.125 1.05h12.75c.588 0 1.125-.453 1.125-1.05v-3.213c.48-.532.75-1.216.75-1.937v-.75Z" />
                            </svg>
                            Andromeda Intelligence - Actionable Suggestions
                        </h3>

                        <div className="grid gap-4">
                            {/* Visual Suggestions */}
                            {result.suggestions?.visual && result.suggestions.visual.length > 0 && (
                                <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                                    <h4 className="text-neon-blue text-xs font-bold uppercase mb-2">Visual Optimization</h4>
                                    <ul className="list-disc list-inside space-y-1">
                                        {result.suggestions.visual.map((s: string, i: number) => (
                                            <li key={i} className="text-sm text-gray-300">{s}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Format Suggestions */}
                            {result.suggestions?.format && result.suggestions.format.length > 0 && (
                                <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                                    <h4 className="text-neon-purple text-xs font-bold uppercase mb-2">Format Diversification</h4>
                                    <ul className="list-disc list-inside space-y-1">
                                        {result.suggestions.format.map((s: string, i: number) => (
                                            <li key={i} className="text-sm text-gray-300">{s}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* PDA Suggestions */}
                            {result.suggestions?.pda && result.suggestions.pda.length > 0 && (
                                <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                                    <h4 className="text-neon-green text-xs font-bold uppercase mb-2">Angle & Strategy (P.D.A.)</h4>
                                    <ul className="list-disc list-inside space-y-1">
                                        {result.suggestions.pda.map((s: string, i: number) => (
                                            <li key={i} className="text-sm text-gray-300">{s}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Gemini Nano Banana Prompt Generator */}
                    <div className="mt-8 pt-8 border-t border-white/10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                        <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 font-bold mb-4 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-yellow-400">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                            </svg>
                            Gemini Nano Banana Prompt
                        </h3>
                        <div className="bg-gradient-to-br from-yellow-400/10 to-orange-500/10 border border-yellow-400/20 rounded-xl p-6 relative group">
                            <p className="text-gray-200 text-sm font-mono leading-relaxed">
                                {result.genAiPrompt}
                            </p>
                            <button
                                onClick={() => navigator.clipboard.writeText(result.genAiPrompt)}
                                className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 rounded-lg text-yellow-400 transition-colors opacity-0 group-hover:opacity-100"
                                title="Copy Prompt"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
