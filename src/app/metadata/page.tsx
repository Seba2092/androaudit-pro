"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAnalysis } from "@/context/AnalysisContext";

export default function MetadataPage() {
    const router = useRouter();
    const { items, updateItemMetadata } = useAnalysis();

    // Local state to manage inputs before saving to context
    const [inputs, setInputs] = useState<Record<string, { persona: string, angle: string }>>({});

    useEffect(() => {
        if (items.length === 0) {
            router.push("/");
        }
    }, [items.length, router]);

    const handleInputChange = (id: string, field: 'persona' | 'angle', value: string) => {
        setInputs(prev => ({
            ...prev,
            [id]: {
                ...prev[id],
                [field]: value
            }
        }));
    };

    const handleApplyAll = () => {
        // Apply the first item's data to all (convenience)
        if (items.length > 0) {
            const firstId = items[0].id;
            const firstData = inputs[firstId];
            if (firstData) {
                const newInputs = { ...inputs };
                items.forEach(item => {
                    newInputs[item.id] = { ...firstData };
                });
                setInputs(newInputs);
            }
        }
    };

    const handleAnalyze = () => {
        // Save all to context and proceed
        items.forEach(item => {
            const data = inputs[item.id] || { persona: "General Audience", angle: "Generic Benefit" };
            updateItemMetadata(item.id, {
                persona: data.persona || "General Audience",
                angle: data.angle || "Generic Benefit"
            });
        });
        router.push("/analysis");
    };

    return (
        <div className="min-h-screen p-6 max-w-5xl mx-auto">
            <div className="w-full flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-white">Define Strategy Context</h1>
                <div className="flex gap-4">
                    {items.length > 1 && (
                        <button
                            onClick={handleApplyAll}
                            className="text-sm text-neon-blue hover:text-white transition-colors"
                        >
                            Apply First to All
                        </button>
                    )}
                    <button
                        onClick={handleAnalyze}
                        className="bg-white text-black px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform"
                    >
                        Run Analysis
                    </button>
                </div>
            </div>

            <p className="text-gray-400 mb-8">
                To improve analysis accuracy, please specify the **Target Persona** (e.g. "Busy Mom") and **Ad Angle** (e.g. "Save Time") you intended for each creative.
            </p>

            <div className="grid gap-6">
                {items.map((item) => (
                    <div key={item.id} className="bg-card-bg/50 border border-white/10 rounded-xl p-6 flex gap-6 items-start">
                        <div className="relative w-32 h-32 rounded-lg overflow-hidden shrink-0 border border-white/10">
                            <Image src={item.preview} alt="Ad Preview" fill className="object-cover" />
                        </div>

                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs text-gray-500 uppercase font-bold">Target Persona (Who is this for?)</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Gamer, Student, CEO..."
                                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none transition-colors"
                                    value={inputs[item.id]?.persona || ""}
                                    onChange={(e) => handleInputChange(item.id, 'persona', e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs text-gray-500 uppercase font-bold">Ad Angle (Desire / Hook)</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Save Money, Status, Fear of Missing Out..."
                                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-purple focus:outline-none transition-colors"
                                    value={inputs[item.id]?.angle || ""}
                                    onChange={(e) => handleInputChange(item.id, 'angle', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
