"use client";

import React from "react";
import {
    Sparkles,
    TrendingUp,
    BarChart3,
    Search,
    ArrowRight,
    Zap,
    Globe,
    PieChart,
} from "lucide-react";
import type { FollowUpSuggestions } from "@/lib/schemas";

interface FollowUpSuggestionsTemplateProps extends FollowUpSuggestions { }

// Icon mapping for different suggestion types
const ICON_MAP: Record<string, React.ReactNode> = {
    chart: <BarChart3 className="w-4 h-4" />,
    trending: <TrendingUp className="w-4 h-4" />,
    search: <Search className="w-4 h-4" />,
    sparkles: <Sparkles className="w-4 h-4" />,
    zap: <Zap className="w-4 h-4" />,
    globe: <Globe className="w-4 h-4" />,
    pie: <PieChart className="w-4 h-4" />,
};

export default function FollowUpSuggestionsTemplate(props: FollowUpSuggestionsTemplateProps) {
    const { context, suggestions } = props;

    const getIcon = (iconName?: string) => {
        if (!iconName) return <ArrowRight className="w-4 h-4" />;
        return ICON_MAP[iconName.toLowerCase()] || <ArrowRight className="w-4 h-4" />;
    };

    const handleSuggestionClick = (query: string) => {
        // Find the chat input and set its value
        const chatInput = document.querySelector('textarea, input[type="text"]') as
            | HTMLInputElement
            | HTMLTextAreaElement;

        if (chatInput) {
            // Set the value
            chatInput.value = query;
            // Trigger input event for React controlled components
            const event = new Event("input", { bubbles: true });
            chatInput.dispatchEvent(event);
            // Focus the input
            chatInput.focus();
        }
    };

    return (
        <div className="fade-in-up">
            {/* Context Message */}
            <div className="flex items-start gap-3 mb-4">
                <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 rounded-lg blur-sm bg-indigo-500/20" />
                    <div className="relative p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                        <Sparkles className="w-4 h-4 text-indigo-400" />
                    </div>
                </div>
                <p className="text-sm text-gray-400 pt-1">{context}</p>
            </div>

            {/* Suggestion Buttons */}
            <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion, index) => (
                    <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion.query)}
                        className="group/btn flex items-center gap-2 px-4 py-2.5 rounded-xl 
                            bg-white/[0.03] border border-white/10 
                            hover:bg-indigo-500/10 hover:border-indigo-500/30 
                            transition-all duration-300 ease-out
                            hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]"
                        style={{ animationDelay: `${index * 50}ms` }}
                    >
                        <span className="text-indigo-400 group-hover/btn:text-indigo-300 transition-colors">
                            {getIcon(suggestion.icon)}
                        </span>
                        <span className="text-sm text-gray-300 group-hover/btn:text-white transition-colors">
                            {suggestion.label}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-gray-600 group-hover/btn:text-indigo-400 group-hover/btn:translate-x-0.5 transition-all" />
                    </button>
                ))}
            </div>
        </div>
    );
}
