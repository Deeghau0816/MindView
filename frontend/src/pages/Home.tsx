import { useState, type CSSProperties, type ReactElement } from "react";
import {
  ArrowRight,
  Brain,
  CircleHelp,
  Heart,
  Puzzle,
  Shapes,
  Sparkles,
  X,
} from "lucide-react";

/*
  All animations live here as plain CSS so the component stays self-contained.
  Everything is switched off for children who prefer reduced motion.
*/
const animationStyles = `
  /* ---------- Entrance ---------- */
  @keyframes mv-fade-up {
    from { opacity: 0; translate: 0 24px; }
    to   { opacity: 1; translate: 0 0; }
  }
  @keyframes mv-fade-in {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes mv-pop-in {
    0%   { opacity: 0; transform: scale(0.5); }
    70%  { opacity: 1; transform: scale(1.08); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes mv-dialog-pop {
    0%   { opacity: 0; transform: translateY(24px) scale(0.85); }
    60%  { opacity: 1; transform: translateY(-4px) scale(1.03); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }

  .mv-fade-up   { animation: mv-fade-up 0.7s ease-out backwards; }
  .mv-fade-in   { animation: mv-fade-in 0.8s ease-out backwards; }
  .mv-pop-in    { animation: mv-pop-in 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s backwards; }
  .mv-backdrop  { animation: mv-fade-in 0.25s ease-out; }
  .mv-dialog    { animation: mv-dialog-pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1); }

  /* ---------- Owl ---------- */
  @keyframes mv-float {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-10px); }
  }
  @keyframes mv-shadow {
    0%, 100% { transform: scale(1);    opacity: 1; }
    50%      { transform: scale(0.86); opacity: 0.7; }
  }
  @keyframes mv-blink {
    0%, 92%, 100% { transform: scaleY(1); }
    95%           { transform: scaleY(0.08); }
  }
  @keyframes mv-flap-left {
    0%, 68%, 100% { transform: rotate(0deg); }
    75%           { transform: rotate(14deg); }
    82%           { transform: rotate(0deg); }
    89%           { transform: rotate(14deg); }
  }
  @keyframes mv-flap-right {
    0%, 68%, 100% { transform: rotate(0deg); }
    75%           { transform: rotate(-14deg); }
    82%           { transform: rotate(0deg); }
    89%           { transform: rotate(-14deg); }
  }
  @keyframes mv-hop {
    0%   { transform: translateY(0) scale(1, 1); }
    12%  { transform: translateY(0) scale(1.06, 0.92); }
    35%  { transform: translateY(-34px) scale(0.96, 1.05); }
    60%  { transform: translateY(0) scale(1.05, 0.94); }
    78%  { transform: translateY(-10px) scale(1, 1); }
    100% { transform: translateY(0) scale(1, 1); }
  }

  .mv-owl-body  { animation: mv-float 4s ease-in-out infinite; }
  .mv-owl-shadow,
  .mv-owl-eyes,
  .mv-owl-wing  { transform-box: fill-box; }
  .mv-owl-shadow { transform-origin: center; animation: mv-shadow 4s ease-in-out infinite; }
  .mv-owl-eyes   { transform-origin: center; animation: mv-blink 5s ease-in-out infinite; }
  .mv-owl-wing-left  { transform-origin: 50% 5%; animation: mv-flap-left 6s ease-in-out infinite; }
  .mv-owl-wing-right { transform-origin: 50% 5%; animation: mv-flap-right 6s ease-in-out infinite; }
  .mv-hop { animation: mv-hop 0.7s ease-out; }

  /* ---------- Little decorations ---------- */
  @keyframes mv-twinkle {
    0%, 100% { transform: scale(1) rotate(0deg);    opacity: 1; }
    50%      { transform: scale(1.3) rotate(20deg); opacity: 0.65; }
  }
  @keyframes mv-heartbeat {
    0%, 60%, 100% { transform: scale(1); }
    15%           { transform: scale(1.22); }
    30%           { transform: scale(1); }
    45%           { transform: scale(1.14); }
  }
  @keyframes mv-drift-a {
    from { transform: translate(0, 0) scale(1); }
    to   { transform: translate(40px, 30px) scale(1.08); }
  }
  @keyframes mv-drift-b {
    from { transform: translate(0, 0) scale(1); }
    to   { transform: translate(-36px, -26px) scale(1.1); }
  }
  @keyframes mv-bob {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-5px); }
  }

  .mv-twinkle   { animation: mv-twinkle 2.4s ease-in-out infinite; }
  .mv-heartbeat { animation: mv-heartbeat 1.8s ease-in-out infinite; }
  .mv-drift-a   { animation: mv-drift-a 14s ease-in-out infinite alternate; }
  .mv-drift-b   { animation: mv-drift-b 17s ease-in-out infinite alternate; }
  .mv-bob       { animation: mv-bob 2.6s ease-in-out infinite; }

  /* ---------- Buttons & cards ---------- */
  @keyframes mv-pulse {
    0%, 100% { scale: 1; }
    50%      { scale: 1.05; }
  }
  @keyframes mv-nudge {
    from { transform: translateX(0); }
    to   { transform: translateX(6px); }
  }
  @keyframes mv-wiggle {
    0%, 100% { transform: rotate(0deg) scale(1); }
    25%      { transform: rotate(-12deg) scale(1.1); }
    50%      { transform: rotate(10deg) scale(1.1); }
    75%      { transform: rotate(-6deg) scale(1.05); }
  }

  /* Gentle "tap me" pulse that starts after the page has settled */
  .mv-pulse { animation: mv-pulse 2.2s ease-in-out 2.5s infinite; }
  .mv-pulse:hover,
  .mv-pulse:focus-visible,
  .mv-pulse:active { animation: none; }
  .mv-arrow { animation: mv-nudge 0.8s ease-in-out infinite alternate; }

  .mv-card:hover .mv-card-icon { animation: mv-wiggle 0.6s ease-in-out; }

  /* ---------- Reduced motion ---------- */
  @media (prefers-reduced-motion: reduce) {
    .mv-fade-up, .mv-fade-in, .mv-pop-in, .mv-backdrop, .mv-dialog,
    .mv-owl-body, .mv-owl-shadow, .mv-owl-eyes,
    .mv-owl-wing-left, .mv-owl-wing-right, .mv-hop,
    .mv-twinkle, .mv-heartbeat, .mv-drift-a, .mv-drift-b, .mv-bob,
    .mv-pulse, .mv-arrow,
    .mv-card:hover .mv-card-icon {
      animation: none !important;
    }
  }
`;

const delay = (seconds: number): CSSProperties => ({
  animationDelay: `${seconds}s`,
});

export default function Home(): ReactElement {
  const [showHelp, setShowHelp] = useState<boolean>(false);
  const [owlHopping, setOwlHopping] = useState<boolean>(false);

  const handleStart = (): void => {
    setShowHelp(true);
  };

  const closeHelp = (): void => {
    setShowHelp(false);
  };

  const handleOwlClick = (): void => {
    setOwlHopping(true);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-b from-sky-50 via-white to-teal-50">
      <style>{animationStyles}</style>

      {/* Background decorations */}
      <div
        aria-hidden="true"
        className="mv-drift-a pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-teal-100/50"
      />

      <div
        aria-hidden="true"
        className="mv-drift-b pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sky-100/60"
      />

      <div
        aria-hidden="true"
        className="mv-drift-a pointer-events-none absolute top-1/3 left-10 h-24 w-24 rounded-full bg-yellow-100/50"
      />

      {/* Navigation */}
      <header className="mv-fade-in relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-12">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600 shadow-md">
            <Brain
              size={28}
              className="text-white"
              strokeWidth={2}
            />
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 md:text-3xl">
            Mind
            <span className="text-teal-600">View</span>
          </h1>
        </div>

        {/* Help button */}
        <button
          type="button"
          onClick={() => setShowHelp(true)}
          className="flex items-center gap-2 rounded-full border border-teal-100 bg-white px-5 py-3 font-bold text-teal-700 shadow-sm transition-colors hover:bg-teal-50"
        >
          <CircleHelp size={21} />
          Help
        </button>

      </header>

      {/* Main section */}
      <main className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pt-6 pb-16 text-center md:pt-10">

        {/* Owl mascot (tap the owl for a happy hop) */}
        <div className="mv-pop-in mb-5">
          <button
            type="button"
            aria-label="Say hi to the owl"
            onClick={handleOwlClick}
            onAnimationEnd={(event) => {
              if (event.animationName === "mv-hop") {
                setOwlHopping(false);
              }
            }}
            className={`relative block cursor-pointer rounded-full focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-teal-300 ${
              owlHopping ? "mv-hop" : ""
            }`}
          >

            <div className="absolute inset-0 m-auto h-44 w-44 rounded-full bg-teal-100" />

            <Sparkles
              aria-hidden="true"
              className="mv-twinkle absolute top-4 -left-6 text-amber-400"
              size={32}
            />

            <Heart
              aria-hidden="true"
              className="mv-heartbeat absolute top-10 -right-5 fill-rose-300 text-rose-300"
              size={28}
            />

            <svg
              viewBox="0 0 220 220"
              className="relative h-48 w-48 md:h-56 md:w-56"
              aria-hidden="true"
            >
              {/* Shadow (stays on the ground, shrinks as the owl floats up) */}
              <ellipse
                className="mv-owl-shadow"
                cx="110"
                cy="201"
                rx="67"
                ry="10"
                fill="#CDEDE8"
              />

              {/* Everything else floats gently */}
              <g className="mv-owl-body">

                {/* Left ear */}
                <path
                  d="M45 77 L35 29 Q65 32 81 51"
                  fill="#0D9488"
                />

                {/* Right ear */}
                <path
                  d="M175 77 L185 29 Q155 32 139 51"
                  fill="#0D9488"
                />

                {/* Body */}
                <rect
                  x="38"
                  y="42"
                  width="144"
                  height="153"
                  rx="65"
                  fill="#14B8A6"
                />

                {/* Left wing */}
                <g className="mv-owl-wing mv-owl-wing-left">
                  <ellipse
                    cx="45"
                    cy="148"
                    rx="20"
                    ry="39"
                    fill="#0D9488"
                    transform="rotate(15 45 148)"
                  />
                </g>

                {/* Right wing */}
                <g className="mv-owl-wing mv-owl-wing-right">
                  <ellipse
                    cx="175"
                    cy="148"
                    rx="20"
                    ry="39"
                    fill="#0D9488"
                    transform="rotate(-15 175 148)"
                  />
                </g>

                {/* Tummy */}
                <ellipse
                  cx="110"
                  cy="151"
                  rx="48"
                  ry="39"
                  fill="#CCFBF1"
                />

                {/* Eyes (blink together) */}
                <g className="mv-owl-eyes">

                  {/* White eyes */}
                  <circle
                    cx="80"
                    cy="92"
                    r="38"
                    fill="white"
                  />

                  <circle
                    cx="140"
                    cy="92"
                    r="38"
                    fill="white"
                  />

                  {/* Pupils */}
                  <circle
                    cx="83"
                    cy="94"
                    r="17"
                    fill="#1E293B"
                  />

                  <circle
                    cx="137"
                    cy="94"
                    r="17"
                    fill="#1E293B"
                  />

                  {/* Eye highlights */}
                  <circle
                    cx="88"
                    cy="88"
                    r="6"
                    fill="white"
                  />

                  <circle
                    cx="142"
                    cy="88"
                    r="6"
                    fill="white"
                  />

                </g>

                {/* Cheeks */}
                <ellipse
                  cx="62"
                  cy="115"
                  rx="11"
                  ry="6"
                  fill="#FDA4AF"
                />

                <ellipse
                  cx="158"
                  cy="115"
                  rx="11"
                  ry="6"
                  fill="#FDA4AF"
                />

                {/* Beak */}
                <path
                  d="M99 111 Q110 102 121 111 L110 125 Z"
                  fill="#FBBF24"
                />

                {/* Feather details */}
                <path
                  d="M85 147 Q92 156 99 147
                     M121 147 Q128 156 135 147
                     M103 165 Q110 174 117 165"
                  stroke="#5EEAD4"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />

                {/* Feet */}
                <ellipse
                  cx="83"
                  cy="191"
                  rx="17"
                  ry="8"
                  fill="#FBBF24"
                />

                <ellipse
                  cx="137"
                  cy="191"
                  rx="17"
                  ry="8"
                  fill="#FBBF24"
                />

              </g>
            </svg>
          </button>
        </div>

        {/* Welcome badge */}
        <div
          style={delay(0.3)}
          className="mv-fade-up mb-5 inline-flex items-center gap-2 rounded-full bg-teal-100 px-5 py-2 text-sm font-bold text-teal-700"
        >
          <Sparkles size={17} className="mv-twinkle" />
          Welcome to MindView
        </div>

        {/* Main heading */}
        <h2
          style={delay(0.4)}
          className="mv-fade-up max-w-3xl text-4xl leading-tight font-extrabold tracking-tight text-slate-800 md:text-6xl"
        >
          Let's explore
          <br />

          <span className="text-teal-600">
            shapes and patterns!
          </span>
        </h2>

        {/* Description */}
        <p
          style={delay(0.55)}
          className="mv-fade-up mt-5 max-w-lg text-lg leading-relaxed font-medium text-slate-600 md:text-xl"
        >
          Look at the pictures, find the missing shape,
          and choose your answer.
        </p>

        {/* Start button */}
        <div style={delay(0.7)} className="mv-fade-up mt-9">
          <button
            type="button"
            onClick={handleStart}
            className="mv-pulse flex min-h-16 items-center justify-center gap-4 rounded-3xl bg-teal-600 px-14 py-5 text-xl font-extrabold text-white shadow-[0_6px_0_#0f766e] transition-colors hover:bg-teal-700 active:translate-y-1 active:shadow-none"
          >
            Let's Start

            <span className="mv-arrow flex">
              <ArrowRight
                size={26}
                strokeWidth={3}
              />
            </span>
          </button>
        </div>

        {/* Instruction cards */}
        <div className="mt-16 grid w-full max-w-3xl grid-cols-1 gap-5 sm:grid-cols-3">

          {/* Look card */}
          <div
            style={delay(0.9)}
            className="mv-fade-up mv-card flex flex-col items-center rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >

            <div className="mv-card-icon mb-4 rounded-2xl bg-sky-100 p-4">
              <Shapes
                className="text-sky-600"
                size={32}
              />
            </div>

            <h3 className="text-lg font-extrabold text-slate-700">
              Look
            </h3>

            <p className="mt-1 text-sm font-medium text-slate-500">
              Look at the shapes.
            </p>
          </div>

          {/* Think card */}
          <div
            style={delay(1.05)}
            className="mv-fade-up mv-card flex flex-col items-center rounded-3xl border border-purple-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >

            <div className="mv-card-icon mb-4 rounded-2xl bg-purple-100 p-4">
              <Puzzle
                className="text-purple-600"
                size={32}
              />
            </div>

            <h3 className="text-lg font-extrabold text-slate-700">
              Think
            </h3>

            <p className="mt-1 text-sm font-medium text-slate-500">
              Find the pattern.
            </p>
          </div>

          {/* Choose card */}
          <div
            style={delay(1.2)}
            className="mv-fade-up mv-card flex flex-col items-center rounded-3xl border border-amber-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >

            <div className="mv-card-icon mb-4 rounded-2xl bg-amber-100 p-4">
              <Sparkles
                className="text-amber-600"
                size={32}
              />
            </div>

            <h3 className="text-lg font-extrabold text-slate-700">
              Choose
            </h3>

            <p className="mt-1 text-sm font-medium text-slate-500">
              Tap your answer.
            </p>
          </div>

        </div>

        {/* Encouragement message */}
        <p
          style={delay(1.4)}
          className="mv-fade-up mt-10 flex items-center gap-2 text-sm font-semibold text-slate-500"
        >
          <Heart
            size={17}
            className="mv-heartbeat fill-rose-300 text-rose-300"
          />

          Take your time. There's no rush!
        </p>

      </main>

      {/* Help popup */}
      {showHelp && (
        <div
          className="mv-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-5 backdrop-blur-sm"
          onClick={closeHelp}
        >
          <div
            role="dialog"
            aria-labelledby="help-title"
            onClick={(event) => event.stopPropagation()}
            className="mv-dialog relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl"
          >
            {/* Close button */}
            <button
              type="button"
              aria-label="Close"
              onClick={closeHelp}
              className="absolute top-4 right-4 rounded-full bg-slate-100 p-3 text-slate-600 transition-colors hover:bg-slate-200"
            >
              <X size={20} />
            </button>

            {/* Popup icon */}
            <div className="mv-bob mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-teal-100">
              <Puzzle
                size={40}
                className="text-teal-600"
              />
            </div>

            <h2
              id="help-title"
              className="text-2xl font-extrabold text-slate-800"
            >
              Ready to explore?
            </h2>

            <p className="mt-4 leading-relaxed text-slate-600">
              Look carefully at each picture and choose
              the shape you think belongs in the empty space.
            </p>

            <p className="mt-4 font-semibold text-teal-700">
              Ask your helper when you're ready to begin.
            </p>

            <button
              type="button"
              onClick={closeHelp}
              className="mt-7 w-full rounded-2xl bg-teal-600 px-6 py-4 text-lg font-bold text-white transition-colors hover:bg-teal-700"
            >
              Got it!
            </button>

          </div>
        </div>
      )}

    </div>
  );
}