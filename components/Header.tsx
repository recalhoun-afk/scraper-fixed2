"use client";
import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-blue-600">
            <path d="M4 10l8-6 8 6v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8z" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
          <span className="font-bold">Southeast RE News</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <Link href="/sc" className="btn btn-ghost">South Carolina</Link>
          <Link href="/sources" className="btn btn-ghost">Sources</Link>
          <a href="mailto:hello@example.com" className="btn btn-primary">Get in touch</a>
        </nav>

        <button onClick={() => setOpen(v => !v)} className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border hover:bg-gray-100">
          <span className="sr-only">Open menu</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="container py-3 space-y-2">
            <Link href="/sc" className="block btn btn-ghost w-full text-left">South Carolina</Link>
            <Link href="/sources" className="block btn btn-ghost w-full text-left">Sources</Link>
            <a href="mailto:hello@example.com" className="block btn btn-primary w-full text-center">Get in touch</a>
          </div>
        </div>
      )}
    </header>
  );
}
