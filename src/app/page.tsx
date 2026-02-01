"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAnalysis } from "@/context/AnalysisContext";

export default function Home() {
  const router = useRouter();
  const { addItem, clearItems, items } = useAnalysis();
  const [uploadsLeft, setUploadsLeft] = useState(20);
  const [isDragging, setIsDragging] = useState(false);

  // Clear context on fresh load if needed, or handle persistence properly.
  // For this flow, we clear to allow fresh start on home.
  useEffect(() => {
    if (items.length === 0) {
      setUploadsLeft(20);
    } else {
      setUploadsLeft(20 - items.length);
    }
  }, [items.length]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files) {
      processFiles(Array.from(e.dataTransfer.files));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(Array.from(e.target.files));
    }
  };

  const processFiles = (files: File[]) => {
    const spaceLeft = 20 - items.length;
    if (spaceLeft <= 0) return;

    const filesToProcess = files.slice(0, spaceLeft);

    filesToProcess.forEach(file => {
      addItem(file);
    });
  };

  const startAnalysis = () => {
    if (items.length === 0) return;
    router.push("/metadata");
  };

  const clearSelection = () => {
    clearItems();
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 font-[family-name:var(--font-geist-sans)]">
      <div className="max-w-4xl w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">

        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple text-glow">
            AndroAudit
          </h1>
          <p className="text-gray-400 text-lg">
            Batch Intelligence Engine. Upload up to 20 creatives.
          </p>
        </div>

        {/* Upload Card */}
        <div
          className={`
                relative group rounded-3xl border-2 border-dashed transition-all duration-300 p-10
                flex flex-col items-center justify-center min-h-[400px]
                ${isDragging
              ? "border-neon-blue bg-neon-blue/10 scale-[1.02]"
              : "border-white/10 bg-card-bg/50 hover:border-white/20"
            }
            `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            accept="image/*,video/*"
            multiple
            onChange={handleChange}
            disabled={items.length >= 20}
          />

          {items.length > 0 ? (
            <div className="w-full">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="relative aspect-square rounded-xl overflow-hidden border border-white/20 shadow-lg">
                    <Image src={item.preview} alt="preview" fill className="object-cover" />
                  </div>
                ))}
              </div>
              {items.length < 20 && (
                <div className="flex items-center justify-center py-4 text-sm text-neon-blue">
                  <span className="bg-neon-blue/10 px-3 py-1 rounded-full border border-neon-blue/30 cursor-pointer hover:bg-neon-blue/20 transition-colors z-30 relative">
                    + Add More Files
                  </span>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="w-24 h-24 rounded-full bg-linear-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center mb-6 ring-1 ring-white/10 group-hover:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Bulk Analysis</h2>
              <p className="text-gray-400 max-w-sm">
                Drag & Drop or Click to Select Multiple Files.
                <br />
                <span className="text-sm opacity-70">Supports JPG, PNG, MP4</span>
              </p>
            </>
          )}
        </div>

        {/* Scoring Criteria Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left mt-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">

          {/* Card 1: Visual Differentiation */}
          <div className="bg-card-bg/30 border border-neon-blue/30 rounded-2xl p-6 hover:bg-card-bg/50 transition-colors group">
            <div className="w-12 h-12 rounded-lg bg-neon-blue/10 flex items-center justify-center mb-4 border border-neon-blue/20 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-neon-blue">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
            </div>
            <h3 className="text-neon-blue font-bold text-lg mb-2">Visual Differentiation</h3>
            <p className="text-gray-400 text-sm">
              Analyses visual similarity against the uploaded batch. Prevents ad fatigue by ensuring visual variety.
            </p>
          </div>

          {/* Card 2: Format Balance */}
          <div className="bg-card-bg/30 border border-neon-purple/30 rounded-2xl p-6 hover:bg-card-bg/50 transition-colors group">
            <div className="w-12 h-12 rounded-lg bg-neon-purple/10 flex items-center justify-center mb-4 border border-neon-purple/20 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-neon-purple">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
              </svg>
            </div>
            <h3 className="text-neon-purple font-bold text-lg mb-2">Format Balance</h3>
            <p className="text-gray-400 text-sm">
              Checks format diversity (UGC, Demo, Cinematic). Ensures a healthy mix for algorithmic distribution.
            </p>
          </div>

          {/* Card 3: P.D.A. Signals */}
          <div className="bg-card-bg/30 border border-neon-green/30 rounded-2xl p-6 hover:bg-card-bg/50 transition-colors group">
            <div className="w-12 h-12 rounded-lg bg-neon-green/10 flex items-center justify-center mb-4 border border-neon-green/20 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-neon-green">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 2.625a3.375 3.375 0 0 0-3.375-3.375h-7.5a3.375 3.375 0 0 0-3.375 3.375v.75c0 .721.27 1.405.75 1.937v3.213c0 .597.537 1.05 1.125 1.05h12.75c.588 0 1.125-.453 1.125-1.05v-3.213c.48-.532.75-1.216.75-1.937v-.75Z" />
              </svg>
            </div>
            <h3 className="text-neon-green font-bold text-lg mb-2">P.D.A. Signals</h3>
            <p className="text-gray-400 text-sm">
              Validates unique Angles (Persona-Desire-Awareness). Avoids overlapping strategies in the same batch.
            </p>
          </div>

        </div>

        {/* Footer / Action */}
        <div className="flex items-center justify-between px-4">
          <div className="flex flex-col items-start">
            <span className="text-sm text-gray-500">Selected</span>
            <div className="flex items-baseline gap-1">
              <span className={`text-2xl font-bold ${items.length > 0 ? 'text-white' : 'text-gray-500'}`}>
                {items.length}
              </span>
              <span className="text-gray-600">/ 20</span>
            </div>
          </div>

          <div className="flex gap-4">
            {items.length > 0 && (
              <button
                onClick={clearSelection}
                className="px-6 py-4 rounded-full font-medium text-gray-400 hover:text-white transition-colors"
              >
                Clear All
              </button>
            )}
            <button
              onClick={startAnalysis}
              disabled={items.length === 0}
              className={`
                        px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg
                        ${items.length > 0
                  ? "bg-white text-black hover:scale-105 hover:shadow-neon-blue/50"
                  : "bg-white/5 text-gray-500 cursor-not-allowed"
                }
                    `}
            >
              Analyze Batch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
