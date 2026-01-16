"use client";

import React from "react";
import { MessageSquare } from "lucide-react";

interface TextTemplateProps {
    children: React.ReactNode;
}

export default function TextTemplate({ children }: TextTemplateProps) {
    return (
        <div className="crypto-card fade-in-up">
            {/* Gradient Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

            <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="relative">
                        <div className="absolute inset-0 rounded-xl blur-md bg-indigo-500/30" />
                        <div className="relative p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
                            <MessageSquare className="w-5 h-5 text-indigo-400" />
                        </div>
                    </div>
                    <span className="text-sm font-medium text-gray-400">AI Response</span>
                </div>

                {/* Content */}
                <div className="prose-glass prose prose-invert max-w-none">
                    <div className="text-gray-200 whitespace-pre-wrap leading-relaxed">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
