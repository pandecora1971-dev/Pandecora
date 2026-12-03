"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, ChevronDown, GraduationCap, Search, X } from "lucide-react";
import { matchesUniversity } from "@/lib/report-universities";
import logos from "@/lib/university-logos.json";

const universityLogos: Record<string, number> = logos;

function UniversityMark({ name }: { name: string }) {
  const index = universityLogos[name];
  return (
    <span aria-hidden="true" className="university-mark">
      {index === undefined ? <GraduationCap size={20} strokeWidth={1.65} /> : (
        <span className="university-mark-image"
          style={{ backgroundPosition: `${-(index % 8) * 36}px ${-Math.floor(index / 8) * 36}px` }} />
      )}
    </span>
  );
}

export function UniversityPicker({
  universities, value, onChange,
}: {
  universities: readonly string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const matches = universities.filter((name) => matchesUniversity(name, search));
  const label = value === "other" ? "তালিকায় নেই — নাম লিখুন" : value;

  function choose(name: string) {
    onChange(name);
    setOpen(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={(next) => {
      setOpen(next);
      if (next) setSearch("");
    }}>
      <Dialog.Trigger id="incidentUniversity" type="button" className="university-trigger">
        <UniversityMark key={value} name={value} />
        <span className="min-w-0 flex-1 text-left">{label || "বিশ্ববিদ্যালয় বেছে নিন…"}</span>
        <ChevronDown size={18} className="shrink-0 text-zinc-500" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="university-overlay" />
        <Dialog.Content className="university-dialog">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-lg font-bold text-[#25282b]">বিশ্ববিদ্যালয় বেছে নিন</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-zinc-600">
                নাম বা সংক্ষিপ্ত রূপ দিয়ে খুঁজুন।
              </Dialog.Description>
            </div>
            <Dialog.Close type="button" aria-label="বন্ধ করুন" className="university-close"><X size={20} /></Dialog.Close>
          </div>
          <label className="university-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">বিশ্ববিদ্যালয় খুঁজুন</span>
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)}
              maxLength={100} placeholder="যেমন NSTU, বুয়েট, North South" />
          </label>
          <div className="university-results">
            {matches.map((name) => (
              <button type="button" key={name} className="university-option"
                aria-pressed={name === value} onClick={() => choose(name)}>
                <UniversityMark name={name} />
                <span className="min-w-0 flex-1 text-left">{name}</span>
                {name === value && <Check size={18} className="shrink-0 text-red-700" aria-hidden="true" />}
              </button>
            ))}
            {!matches.length && <p className="p-4 text-sm text-zinc-600" role="status">কোনো বিশ্ববিদ্যালয় মেলেনি।</p>}
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-zinc-200 pt-3">
            <button type="button" className="university-link" onClick={() => choose("other")}>তালিকায় নেই — নাম লিখুন</button>
            {value && <button type="button" className="university-link" onClick={() => choose("")}>নির্বাচন মুছুন</button>}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
