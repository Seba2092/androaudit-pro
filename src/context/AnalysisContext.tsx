"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { ValidationResult } from "@/lib/andromeda-engine";

export interface UserMetadata {
    persona: string;
    angle: string; // Desire/Hook
}

export interface AnalysisItem {
    id: string;
    file: File;
    preview: string;
    status: "PENDING" | "ANALYZING" | "COMPLETED";
    result?: ValidationResult;
    progress: number;
    userMetadata?: UserMetadata;
}

interface AnalysisContextType {
    items: AnalysisItem[];
    addItem: (file: File) => void;
    updateItemProgress: (id: string, progress: number) => void;
    updateItemMetadata: (id: string, metadata: UserMetadata) => void;
    completeItemAnalysis: (id: string, result: ValidationResult) => void;
    clearItems: () => void;
    getItem: (id: string) => AnalysisItem | undefined;
}

const AnalysisContext = createContext<AnalysisContextType | undefined>(undefined);

export function AnalysisProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<AnalysisItem[]>([]);

    const addItem = (file: File) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            setItems((prev) => [
                ...prev,
                {
                    id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    file,
                    preview: reader.result as string,
                    status: "PENDING",
                    progress: 0,
                },
            ]);
        };
        reader.readAsDataURL(file);
    };

    const updateItemProgress = (id: string, progress: number) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, progress, status: "ANALYZING" } : item
            )
        );
    };

    const updateItemMetadata = (id: string, metadata: UserMetadata) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, userMetadata: metadata } : item
            )
        );
    };

    const completeItemAnalysis = (id: string, result: ValidationResult) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, status: "COMPLETED", progress: 100, result }
                    : item
            )
        );
    };

    const clearItems = () => {
        setItems([]);
    };

    const getItem = (id: string) => items.find((item) => item.id === id);

    return (
        <AnalysisContext.Provider
            value={{
                items,
                addItem,
                updateItemProgress,
                updateItemMetadata,
                completeItemAnalysis,
                clearItems,
                getItem,
            }}
        >
            {children}
        </AnalysisContext.Provider>
    );
}

export function useAnalysis() {
    const context = useContext(AnalysisContext);
    if (context === undefined) {
        throw new Error("useAnalysis must be used within an AnalysisProvider");
    }
    return context;
}
