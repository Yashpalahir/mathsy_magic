import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

export function formatRelativeTime(date: Date | string): string {
    const now = new Date();
    const d = new Date(date);
    const diffMs = now.getTime() - d.getTime();
    const diffMin = Math.floor(diffMs / 60000);
    const diffHr = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHr / 24);
    if (diffMin < 1) return "just now";
    if (diffMin < 60) return `${diffMin}m ago`;
    if (diffHr < 24) return `${diffHr}h ago`;
    return `${diffDay}d ago`;
}

export function getDifficultyColor(difficulty: string) {
    switch (difficulty) {
        case "EASY": return "bg-green-100 text-green-700";
        case "MEDIUM": return "bg-yellow-100 text-yellow-700";
        case "HARD": return "bg-red-100 text-red-700";
        default: return "bg-gray-100 text-gray-700";
    }
}

export function getImportanceStars(importance: string) {
    switch (importance) {
        case "THREE_STAR": return "★★★";
        case "FOUR_STAR": return "★★★★";
        case "FIVE_STAR": return "★★★★★";
        default: return "★★★";
    }
}

export function getImportanceWeight(importance: string): number {
    switch (importance) {
        case "THREE_STAR": return 20;
        case "FOUR_STAR": return 30;
        case "FIVE_STAR": return 50;
        default: return 20;
    }
}

export function weightedRandom<T>(items: T[], weights: number[]): T {
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    let random = Math.random() * totalWeight;
    for (let i = 0; i < items.length; i++) {
        random -= weights[i];
        if (random <= 0) return items[i];
    }
    return items[items.length - 1];
}
