"use client";

import React from "react";

interface TextTemplateProps {
    children: React.ReactNode;
}

export default function TextTemplate({ children }: TextTemplateProps) {
    return (
        <div className="prose prose-invert max-w-none">
            <div className="text-gray-200 whitespace-pre-wrap">{children}</div>
        </div>
    );
}
