"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAnalysis } from "@/context/AnalysisContext";
import { AndromedaEngine, AdMetadata, AdFormat } from "@/lib/andromeda-engine";

export default function AnalysisPage() {
    const router = useRouter();
    const { items, updateItemProgress, completeItemAnalysis } = useAnalysis();
    const processingRef = useRef(false);
    const [batchMetadata, setBatchMetadata] = useState<AdMetadata[]>([]);

    useEffect(() => {
        if (items.length === 0) {
            router.push("/");
            return;
        }

        // 1. Generate Metadata for ALL items first to form the "Batch Portfolio"
        if (batchMetadata.length === 0) {
            const generated = items.map(item => generateMockMetadata(item.id));
            setBatchMetadata(generated);
        }

        // 2. Start processing queue
        if (!processingRef.current && batchMetadata.length > 0) {
            processingRef.current = true;
            processQueue(batchMetadata);
        }
    }, [items.length, router, batchMetadata.length]); // eslint-disable-line

    const processQueue = async (portfolio: AdMetadata[]) => {
        for (const item of items) {
            if (item.status === "COMPLETED") continue;

            // Find self metadata
            const myMetadata = portfolio.find(p => p.id === item.id);
            if (!myMetadata) continue;

            // Filter out self from portfolio for comparison
            const otherAds = portfolio.filter(p => p.id !== item.id);

            // Simulate Analysis
            await simulateProgress(item.id, 0, 40, 500);
            await simulateProgress(item.id, 40, 90, 600);

            // Run Engine: Compare 'myMetadata' against 'otherAds' (Cross-Analysis)
            // If otherAds is empty (only 1 item uploaded), engine handles it gracefully (100% score)
            const analysis = AndromedaEngine.analyzeAd(myMetadata, otherAds);

            completeItemAnalysis(item.id, analysis);
        }
        processingRef.current = false;
    };

    const simulateProgress = (id: string, start: number, end: number, duration: number) => {
        return new Promise<void>((resolve) => {
            let startTime: number;
            const animate = (time: number) => {
                if (!startTime) startTime = time;
                const elapsed = time - startTime;
                const t = Math.min(elapsed / duration, 1);
                const ease = 1 - Math.pow(1 - t, 4);

                updateItemProgress(id, start + (end - start) * ease);

                if (t < 1) {
                    requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            };
            requestAnimationFrame(animate);
        });
    };

    const generateMockMetadata = (id: string): AdMetadata => {
        // Get user input from context if available
        const contextItem = items.find(i => i.id === id);
        const userPersona = contextItem?.userMetadata?.persona || "Unknown Persona";
        const userAngle = contextItem?.userMetadata?.angle || "Unknown Angle";

        const formats: AdFormat[] = ['UGC', 'DEMO', 'CINEMATIC'];

        // Simulation: Create "Visual Clouds" based on ID to be deterministic but varied
        const scenes = ["SceneA", "SceneB", "SceneC"];
        const baseScene = scenes[Math.floor(Math.random() * scenes.length)];
        const variant = Math.floor(Math.random() * 3); // 0, 1, 2

        const mockHash = `${baseScene}_${variant}`;

        return {
            id: id,
            format: formats[Math.floor(Math.random() * formats.length)],
            visualHash: mockHash,
            pda: {
                persona: userPersona, // Use USER INPUT
                desire: userAngle,    // Use USER INPUT
                awarenessLevel: "PRODUCT_AWARE"
            },
            hookText: "Simulated Hook"
        };
    };

    return (
        <div className="min-h-screen p-6 max-w-5xl mx-auto">
            <div className="w-full flex justify-between items-center mb-12">
                <button onClick={() => router.push("/")} className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                    </svg>
                    Upload More
                </button>
                <h1 className="text-xl font-bold tracking-tight">Batch Analysis Report</h1>
                <div className="w-24"></div>
            </div>

            <div className="flex flex-col gap-4">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="group relative bg-card-bg/50 border border-white/10 rounded-xl p-4 flex items-center gap-6 hover:border-white/20 transition-all overflow-hidden"
                    >
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0 border border-white/10">
                            <Image src={item.preview} alt="preview" fill className="object-cover" />
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-1">
                                <span className="text-white font-medium truncate">Creative {item.id.slice(-4)}</span>
                                {item.result && (
                                    <span className="text-xs text-gray-400 uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded">
                                        {item.result.details.formatDetected}
                                    </span>
                                )}
                            </div>

                            {item.status !== "COMPLETED" ? (
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs text-gray-500">
                                        <span>Analyzing Batch Context...</span>
                                        <span>{Math.round(item.progress)}%</span>
                                    </div>
                                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden w-full max-w-sm">
                                        <div
                                            className="h-full bg-neon-blue transition-all"
                                            style={{ width: `${item.progress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center gap-6">
                                    <div className="flex flex-col">
                                        <span className="text-xs text-gray-500 uppercase">Traffic Status</span>
                                        <span className={`text-xl font-black ${item.result?.status === 'GREEN' ? 'text-neon-green text-glow' :
                                            item.result?.status === 'YELLOW' ? 'text-yellow-400' : 'text-red-500'
                                            }`}>
                                            {item.result?.status}
                                        </span>
                                    </div>

                                    <div className="hidden md:flex flex-col">
                                        <span className="text-xs text-gray-500 uppercase">Score</span>
                                        <span className="text-xl font-mono text-white">{item.result?.score}/100</span>
                                    </div>

                                    <div className="hidden lg:block text-sm text-gray-400 border-l border-white/10 pl-6">
                                        {item.result?.reasons.length === 0 ? (
                                            <span className="text-neon-green">Distinctive in this batch</span>
                                        ) : (
                                            <span className="text-gray-400 line-clamp-1">{item.result?.reasons[0]}</span>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="shrink-0">
                            {item.status === "COMPLETED" ? (
                                <button
                                    onClick={() => router.push(`/analysis/${item.id}`)}
                                    className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors border border-white/10"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-white">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                    </svg>
                                </button>
                            ) : (
                                <div className="w-10 h-10 flex items-center justify-center">
                                    <div className="w-5 h-5 border-2 border-white/20 border-t-neon-blue rounded-full animate-spin"></div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
