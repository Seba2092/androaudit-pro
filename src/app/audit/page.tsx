"use client";

import { useState } from "react";
// Adjust the import path if your file structure is different. 
// Assuming `src/lib/andromeda-engine.ts` exists relative to `@/lib/andromeda-engine`.
import { AndromedaEngine, AdMetadata, AdFormat, ValidationResult } from "@/lib/andromeda-engine";
import Image from "next/image";

export default function AuditPage() {
    const [result, setResult] = useState<ValidationResult | null>(null);
    const [format, setFormat] = useState<AdFormat>("UGC");
    const [persona, setPersona] = useState("Busy Mom");
    const [preview, setPreview] = useState<string | null>(null);

    // Mock Portfolio for comparison
    const mockPortfolio: AdMetadata[] = [
        {
            id: "ad-001",
            format: "UGC",
            visualHash: "hash_abc123",
            pda: { persona: "Athlete", desire: "Health", awarenessLevel: "SOLUTION_AWARE" },
            hookText: "Stop wasting time"
        },
        {
            id: "ad-002",
            format: "INFOGRAPHIC",
            visualHash: "hash_xyz789",
            pda: { persona: "Student", desire: "Save Time", awarenessLevel: "PROBLEM_AWARE" },
            hookText: "Study smarter"
        }
    ];

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAudit = () => {
        // Construct a mock new ad based on input
        const newAd: AdMetadata = {
            id: `new-ad-${Date.now()}`,
            format: format,
            visualHash: `hash_random_${Math.random()}`, // Simulating a new visual based on the uploaded image
            pda: {
                persona: persona,
                desire: "Health",
                awarenessLevel: "PRODUCT_AWARE"
            },
            hookText: "New ad hook"
        };

        const analysis = AndromedaEngine.analyzeAd(newAd, mockPortfolio);
        setResult(analysis);
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight text-white mb-2 text-glow">
                Andromeda Security Audit
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Input Panel */}
                <div className="p-6 rounded-xl bg-card-bg border border-white/5 box-glow">
                    <h2 className="text-xl font-semibold text-white mb-6">New Creative Parameters</h2>

                    <div className="space-y-4">
                        {/* Image Upload Area */}
                        <div className="w-full">
                            <label className="block text-sm text-gray-400 mb-2">Creative Asset</label>
                            <div className="relative w-full h-48 rounded-lg border-2 border-dashed border-white/20 hover:border-neon-blue/50 transition-colors flex flex-col items-center justify-center bg-black/20 overflow-hidden group cursor-pointer">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer"
                                />
                                {preview ? (
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={preview}
                                            alt="Ad Preview"
                                            fill
                                            className="object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <p className="text-white font-medium">Click to change</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center p-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-gray-400 mx-auto mb-2 group-hover:text-neon-blue transition-colors">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                                        </svg>
                                        <p className="text-sm text-gray-400">Click or Drag to Upload Image</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Ad Format</label>
                            <select
                                value={format}
                                onChange={(e) => setFormat(e.target.value as AdFormat)}
                                className="w-full bg-dark-bg border border-white/10 rounded-lg p-3 text-white focus:border-neon-blue outline-none transition-colors"
                            >
                                <option value="UGC">UGC (User Generated)</option>
                                <option value="DEMO">Product Demo</option>
                                <option value="LIFESTYLE">Lifestyle</option>
                                <option value="INFOGRAPHIC">Infographic</option>
                                <option value="MEME">Meme / Trend</option>
                                <option value="CINEMATIC">Cinematic</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm text-gray-400 mb-2">Target Persona</label>
                            <input
                                type="text"
                                value={persona}
                                onChange={(e) => setPersona(e.target.value)}
                                className="w-full bg-dark-bg border border-white/10 rounded-lg p-3 text-white focus:border-neon-blue outline-none transition-colors"
                            />
                        </div>

                        <div className="pt-4">
                            <button
                                onClick={handleAudit}
                                disabled={!preview}
                                className={`w-full py-3 border font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${preview
                                        ? "bg-neon-blue/10 border-neon-blue text-neon-blue hover:bg-neon-blue/20 box-glow-hover cursor-pointer"
                                        : "bg-gray-800 border-gray-700 text-gray-500 cursor-not-allowed"
                                    }`}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                                </svg>
                                Run Andromeda Analysis
                            </button>
                            {!preview && <p className="text-xs text-center text-gray-500 mt-2">Upload an image to start analysis</p>}
                        </div>
                    </div>
                </div>

                {/* Results Panel */}
                <div className="p-6 rounded-xl bg-card-bg border border-white/5 box-glow min-h-[400px] flex flex-col">
                    <h2 className="text-xl font-semibold text-white mb-6">Analysis Result</h2>

                    {result ? (
                        <div className="flex-1 animate-in fade-in zoom-in duration-300">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex flex-col">
                                    <span className="text-sm text-gray-400">Traffic Status</span>
                                    <span className={`text-2xl font-bold ${result.status === 'GREEN' ? 'text-neon-green text-glow' :
                                            result.status === 'YELLOW' ? 'text-yellow-400' : 'text-red-500'
                                        }`}>
                                        {result.status}
                                    </span>
                                </div>
                                <div className="flex flex-col text-right">
                                    <span className="text-sm text-gray-400">Total Score</span>
                                    <span className="text-4xl font-mono text-white">{result.score}/100</span>
                                </div>
                            </div>

                            <div className="space-y-4 mb-6">
                                <div className="bg-white/5 rounded-lg p-3">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-300">Visual Differentiation</span>
                                        <span className="text-white font-mono">{Math.round(result.details.visualDifferentiationScore)}%</span>
                                    </div>
                                    <div className="w-full bg-black/50 h-2 rounded-full overflow-hidden">
                                        <div className="h-full bg-neon-blue" style={{ width: `${result.details.visualDifferentiationScore}%` }}></div>
                                    </div>
                                </div>

                                <div className="bg-white/5 rounded-lg p-3">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-300">Format Diversity</span>
                                        <span className="text-white font-mono">{Math.round(result.details.formatDiversityScore)}%</span>
                                    </div>
                                    <div className="w-full bg-black/50 h-2 rounded-full overflow-hidden">
                                        <div className="h-full bg-neon-purple" style={{ width: `${result.details.formatDiversityScore}%` }}></div>
                                    </div>
                                </div>

                                <div className="bg-white/5 rounded-lg p-3">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-300">P.D.A. Uniqueness</span>
                                        <span className="text-white font-mono">{Math.round(result.details.pdaUniquenessScore)}%</span>
                                    </div>
                                    <div className="w-full bg-black/50 h-2 rounded-full overflow-hidden">
                                        <div className="h-full bg-neon-green" style={{ width: `${result.details.pdaUniquenessScore}%` }}></div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-sm font-medium text-white mb-2">Engine Feedback:</h4>
                                <ul className="space-y-2">
                                    {result.reasons.map((r, i) => (
                                        <li key={i} className="text-xs text-gray-400 flex gap-2 items-start">
                                            <span className="text-neon-blue mt-0.5">›</span>
                                            {r}
                                        </li>
                                    ))}
                                    {result.reasons.length === 0 && (
                                        <li className="text-xs text-gray-500 italic">No warnings. Creative is optimal.</li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-gray-500 opacity-50">
                            <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-600 mb-4 animate-spin-slow"></div>
                            <p>Waiting for input data...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
