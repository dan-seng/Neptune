"use client";

import { Code2 } from "lucide-react";

export function TechStackIcon({
  name,
  size = 28,
}: {
  name: string;
  size?: number;
}) {
  const key = name.trim().toLowerCase();

  if (key === "typescript" || key === "ts") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <rect width="32" height="32" rx="6" fill="#3178C6" />
        <path
          d="M19.2 17.5h-3.6v10.2h-2.8V17.5H9.2v-2.4h10v2.4Zm1.5 9.6v-2.6c.7.4 1.6.7 2.6.7 1.1 0 1.6-.4 1.6-1 0-.6-.5-.9-1.8-1.4-1.9-.7-2.8-1.6-2.8-3.2 0-1.9 1.5-3.2 3.9-3.2 1.1 0 2.1.2 2.8.5v2.5c-.6-.4-1.5-.6-2.4-.6-1 0-1.5.4-1.5.9 0 .6.4.8 1.6 1.3 2 .7 3 1.7 3 3.3 0 2-1.5 3.3-4.1 3.3-1.2 0-2.3-.2-2.9-.5Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === "javascript" || key === "js") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <rect width="32" height="32" rx="6" fill="#F7DF1E" />
        <path
          d="M17.2 24.4c0 2.3-1.3 3.6-3.5 3.6-1.4 0-2.4-.6-3.1-1.6l2-1.3c.3.5.7.8 1.2.8.6 0 .9-.3.9-1.2V16h2.5v8.4Zm3.2 1.8c.7.6 1.6 1 2.7 1 1 0 1.6-.4 1.6-1 0-.6-.5-.9-1.8-1.4-1.9-.7-2.9-1.6-2.9-3.2 0-1.9 1.5-3.3 3.9-3.3 1.2 0 2.2.3 2.9.8l-1 2c-.6-.4-1.3-.6-2-.6-.9 0-1.4.4-1.4.9 0 .6.5.9 1.7 1.3 2 .7 3 1.7 3 3.4 0 2-1.5 3.3-4.2 3.3-1.4 0-2.6-.4-3.4-1l1-2Z"
          fill="#18181B"
        />
      </svg>
    );
  }

  if (key === "python" || key === "py") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <path
          d="M15.9 3C11.2 3 11.5 5 11.5 5v2.2h4.6v.8H9.6S6 7.6 6 12.6s3.1 4.8 3.1 4.8h1.8v-2.4s-.1-3.1 3.1-3.1h5s2.8 0 2.8-2.7V5.6S22.2 3 15.9 3Zm-2.6 1.7c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9Z"
          fill="#3776AB"
        />
        <path
          d="M16.1 29c4.7 0 4.4-2 4.4-2v-2.2h-4.6V24h6.5S26 24.4 26 19.4s-3.1-4.8-3.1-4.8h-1.8V17s.1 3.1-3.1 3.1h-5s-2.8 0-2.8 2.7v3.6S9.8 29 16.1 29Zm2.6-1.7c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9Z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  if (key === "dart") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <path d="M7.5 10.5 16 4l10 10-4.5 4.5L7.5 10.5Z" fill="#00D2B8" />
        <path d="M7.5 10.5 21.5 18.5 16 28 6 18l1.5-7.5Z" fill="#0175C2" />
        <path d="M21.5 18.5 26 14v10l-4.5 4-5.5-5.5 5.5-4Z" fill="#13B9FD" />
      </svg>
    );
  }

  if (key === "flutter") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <path d="M18.2 3 6.2 15l3.7 3.7L25.6 3h-7.4Z" fill="#54C5F8" />
        <path d="M18.2 16.6 11.7 23l3.7 3.7 10.2-10.1h-7.4Z" fill="#54C5F8" />
        <path d="M15.4 26.7 18.2 29.5h7.4l-6.5-6.5-3.7 3.7Z" fill="#01579B" />
        <path d="M11.7 23l3.7-3.7 3.7 3.7-3.7 3.7-3.7-3.7Z" fill="#29B6F6" />
      </svg>
    );
  }

  if (key === "react" || key === "react.js" || key === "reactjs") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
        <ellipse cx="16" cy="16" rx="12" ry="4.6" fill="none" stroke="#61DAFB" strokeWidth="1.6" />
        <ellipse cx="16" cy="16" rx="12" ry="4.6" fill="none" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="12" ry="4.6" fill="none" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(120 16 16)" />
      </svg>
    );
  }

  if (key === "next.js" || key === "nextjs") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="#000000" stroke="#FFFFFF" strokeWidth="1.8" />
        <path d="M11.5 21.5V10.5L23 24.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20.5 10.5V16.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === "html" || key === "html5") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <path d="M5 4h22l-2 21-9 3-9-3L5 4Z" fill="#E34F26" />
        <path d="M16 6v20l7.2-2.4L24.8 6H16Z" fill="#EF652A" />
        <path d="M10.2 10.5h11.6l-.3 3H13.5l.3 3h7.5l-.7 6.8-4.6 1.4-4.6-1.4-.3-3.3h2.9l.2 1.5 1.8.5 1.8-.5.2-2.4H11l-.8-8.6Z" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key === "css" || key === "css3") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <path d="M5 4h22l-2 21-9 3-9-3L5 4Z" fill="#1572B6" />
        <path d="M16 6v20l7.2-2.4L24.8 6H16Z" fill="#33A9DC" />
        <path d="M10.2 10.5h11.6l-.3 3H13.5l.2 2.2h7.6l-.6 7.5-4.7 1.4-4.7-1.4-.3-3.2h2.9l.2 1.4 1.9.5 1.9-.5.3-2.9H11l-.8-8Z" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key === "tailwind" || key === "tailwindcss" || key === "tailwind css") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <path
          d="M16 8c-3.7 0-6 1.9-7 5.6 1.4-1.9 3-2.6 4.9-2.1 1.1.3 1.8 1.1 2.7 2 1.4 1.4 3 3 6.4 3 3.7 0 6-1.9 7-5.6-1.4 1.9-3 2.6-4.9 2.1-1.1-.3-1.8-1.1-2.7-2C21 9.6 19.4 8 16 8ZM9 16.4c-3.7 0-6 1.9-7 5.6 1.4-1.9 3-2.6 4.9-2.1 1.1.3 1.8 1.1 2.7 2 1.4 1.4 3 3 6.4 3 3.7 0 6-1.9 7-5.6-1.4 1.9-3 2.6-4.9 2.1-1.1-.3-1.8-1.1-2.7-2-1.4-1.4-3-3-6.4-3Z"
          fill="#38BDF8"
        />
      </svg>
    );
  }

  if (key === "java") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <path d="M17.5 4c1.2 2.2-2.2 3.8-1.2 6.2.7 1.6 2.8 2.1 1.4 4.3-.4.6-1.2 1-1.2 1s2.6-.7 2.8-2.8c.2-2-2.2-2.9-2-4.7.2-1.6 1.5-2.5.2-4Z" fill="#EA2D2E" />
        <path d="M10.5 17.5h10.5c2.2 0 3.5 1 3.5 2.4 0 1.4-1.3 2.3-3.5 2.3h-1.2c-.8 2.1-2.5 3.3-4.8 3.3-2.9 0-4.5-2-4.5-5v-3Zm10.5 3.3c1.1 0 1.8-.4 1.8-1s-.7-1-1.8-1h-.8v2h.8Z" fill="#5382A1" />
        <path d="M9 27.5c4.5 1.1 10 1.1 14 0" stroke="#EA2D2E" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === "php") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <ellipse cx="16" cy="16" rx="14" ry="8.5" fill="#777BB4" />
        <text
          x="16"
          y="19.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="900"
          fontFamily="sans-serif"
          fontStyle="italic"
        >
          php
        </text>
      </svg>
    );
  }

  if (key === "go" || key === "golang") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#00ADD8" />
        <text
          x="16"
          y="20.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="900"
          fontFamily="sans-serif"
          fontStyle="italic"
        >
          GO
        </text>
      </svg>
    );
  }

  if (key === "rust") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <circle cx="16" cy="16" r="11" fill="none" stroke="#DEA584" strokeWidth="3" strokeDasharray="3 2.2" />
        <circle cx="16" cy="16" r="5" fill="#DEA584" />
      </svg>
    );
  }

  if (key === "swift") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#F05138" />
        <path
          d="M23.8 20.6c.9-2.7.2-6-2.1-8.8 1.1 2.4.7 4.9-.5 6.8-2.5-1.5-5.6-4.1-8.2-6.9 1.7 2.5 3.8 4.8 5.9 6.5-2.6-.9-5.6-2.7-8.1-4.9 1.9 2.6 4.7 5 7.9 6.5-2.1.8-4.7.6-7.2-.6 2.7 2.7 6.8 3.8 10.5 2.4 1.1.4 2.1 1 2.7 1.7.1-1-.3-2-.9-2.7Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === "kotlin") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <defs>
          <linearGradient id="kotlinGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E44857" />
            <stop offset="50%" stopColor="#C711E1" />
            <stop offset="100%" stopColor="#7F52FF" />
          </linearGradient>
        </defs>
        <path d="M5 5h22L16 16l11 11H5V5Z" fill="url(#kotlinGrad)" />
      </svg>
    );
  }

  if (key === "vue" || key === "vue.js" || key === "vuejs") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <path d="M3 5h5.2L16 18.5 23.8 5H29L16 27.5 3 5Z" fill="#41B883" />
        <path d="M8.2 5h4.8L16 10.2 19 5h4.8L16 18.5 8.2 5Z" fill="#35495E" />
      </svg>
    );
  }

  if (key === "shell" || key === "bash" || key === "sh") {
    return (
      <svg viewBox="0 0 32 32" style={{ width: size, height: size }} aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#1E293B" />
        <path d="M8 11l5 5-5 5" fill="none" stroke="#4ADE80" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 21h8" stroke="#4ADE80" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  return <Code2 size={size * 0.78} className="text-[#2DD4BF]" />;
}

