import Link from "next/link";
import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#25282b] text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold"
            >
              <Shield size={20} className="text-[#ff4b4b]" aria-hidden="true" />{" "}
              প্যান্ডেকোরা
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              মানুষের কথা। ঘটনার নথি।
            </p>
          </div>
          <nav
            aria-label="ফুটার মেনু"
            className="flex flex-wrap items-start gap-x-7 gap-y-4 text-xs text-white/75"
          >
            <Link href="/report" className="hover:text-white">
              ঘটনা জানান
            </Link>
            <Link href="/track" className="hover:text-white">
              রিপোর্টের অবস্থা
            </Link>
            <Link href="/contact" className="hover:text-white">
              যোগাযোগ
            </Link>
            <Link href="/#image-sources" className="hover:text-white">
              ছবি ও তথ্যের উৎস
            </Link>
          </nav>
        </div>
        <div className="mt-9 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-[11px] leading-relaxed text-white/55">
          <p>এই প্ল্যাটফর্ম জরুরি সেবা বা সরকারি অভিযোগ গ্রহণের বিকল্প নয়।</p>
          <p>
            ©{" "}
            {new Date()
              .getFullYear()
              .toLocaleString("bn-BD", { useGrouping: false })}{" "}
            Pandecora। ব্যবহৃত আলোকচিত্রের স্বত্ব সংশ্লিষ্ট উৎসের।
          </p>
        </div>
      </div>
    </footer>
  );
}
