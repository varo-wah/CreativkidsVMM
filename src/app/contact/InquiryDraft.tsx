"use client";

import { useRef, useState } from "react";
import { Copy, Share2 } from "lucide-react";
import { programs } from "@/data/programs";
import { events } from "@/data/events";

export function InquiryDraft() {
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");
  const draft = useRef<HTMLTextAreaElement>(null);
  const message = [
    "Hello Creativkids VMM!",
    topic ? `I’m interested in ${topic}. Could you share the experience needed, schedule, and fees?` :
      "Could you help me choose a robotics class and share the schedule and fees?",
    notes.trim()
  ].filter(Boolean).join("\n\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Copied. Paste the message into your conversation to send it.");
    } catch {
      draft.current?.select();
      setStatus("Select Copy on your device to copy the highlighted message.");
    }
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ text: message });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    setStatus("Sharing is unavailable here. Use Copy message instead.");
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-5 rounded-3xl border border-slate-200 bg-white p-5 sm:p-8">
      <label className="text-sm font-bold">
        Program or event
        <select className="mt-2 block w-full min-w-0 rounded-xl border border-slate-300 bg-white p-3 text-base font-normal"
          value={topic} onChange={(event) => { setTopic(event.target.value); setStatus(""); }}>
          <option value="">Help me choose</option>
          <optgroup label="Programs">{programs.map(({ title }) => <option key={title}>{title}</option>)}</optgroup>
          <optgroup label="Events">{events.map(({ title }) => <option key={title}>{title}</option>)}</optgroup>
        </select>
      </label>
      <label className="text-sm font-bold">
        Interests or questions (optional)
        <textarea className="mt-2 block w-full min-w-0 rounded-xl border border-slate-300 p-3 text-base font-normal"
          placeholder="My child enjoys LEGO and is new to coding." rows={3}
          value={notes} onChange={(event) => { setNotes(event.target.value); setStatus(""); }} />
      </label>
      <label className="text-sm font-bold">
        Your message
        <textarea ref={draft} readOnly rows={6} className="mt-2 block w-full min-w-0 rounded-xl bg-slate-100 p-3 text-base font-normal" value={message} />
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={copy} className="action action-red"><Copy size={18} /> Copy message</button>
        <button type="button" onClick={share} className="action action-outline"><Share2 size={18} /> Share</button>
      </div>
      <p role="status" className="text-sm text-slate-600">{status}</p>
    </div>
  );
}
