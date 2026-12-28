import React from 'react';
// Local SVG equivalents for the optional built-in illustrations.
export const FigmaIcon = <><circle cx="8" cy="6" r="3"/><circle cx="14" cy="6" r="3"/><circle cx="8" cy="12" r="3"/><circle cx="14" cy="12" r="3"/><circle cx="8" cy="18" r="3"/></>;
export const FingerPrintIcon = <><path d="M4 13a8 8 0 0 1 16 0M7 16v-3a5 5 0 0 1 10 0v5M10 19v-6a2 2 0 0 1 4 0v8"/></>;
export const GitBranchIcon = <><circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="6" r="2"/><path d="M6 7v10M18 8c0 6-12 3-12 9"/></>;
export const GithubIcon = <><path d="M8 19c-5 2-5-3-7-3m18 5v-4c0-2-1-3-2-4 5-1 6-7 3-10l-4 2a14 14 0 0 0-8 0L4 3c-3 3-2 9 3 10-1 1-2 2-2 4v4"/></>;
export const Key01Icon = <><circle cx="8" cy="8" r="5"/><path d="m12 12 9 9m-4-4 3-3m-6 0 3-3"/></>;
export const NotionIcon = <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 17V7l8 10V7"/></>;
export const SlackIcon = <><path d="M8 3v7M3 8h7m6-5v7m5-2h-7M8 14v7m-5-5h7m6-2v7m5-5h-7"/></>;
export const SparklesIcon = <><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/></>;
export const Tick02Icon = <path d="m5 12 5 5L19 7"/>;
export function HugeiconsIcon({icon,size=16,strokeWidth=1.8}) {
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>;
}
