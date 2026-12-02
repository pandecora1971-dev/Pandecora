import Link from "next/link";
import { Menu, Shield, ArrowUpRight } from "lucide-react";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME, validateSession } from "@/lib/session";
import { LogoutButton } from "./logout-button";
import { isStaff } from "@/lib/roles";

const NAVIGATION = [
  { href: "/#published-stories", label: "সংবাদ ও নথি" },
  { href: "/#how-it-works", label: "যেভাবে জানাবেন" },
  { href: "/track", label: "রিপোর্টের অবস্থা" },
  { href: "/contact", label: "যোগাযোগ" },
];

export async function Header() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  const session = token ? await validateSession(token) : null;

  return (
    <header className="relative z-20 border-b border-white/10 bg-[#25282b] text-white">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-3 px-5 sm:px-10">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label="প্যান্ডেকোরা — হোম"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#e60000]">
            <Shield size={19} aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-base font-bold leading-relaxed">
              প্যান্ডেকোরা
            </span>
            <span
              lang="en"
              className="text-[9px] tracking-[0.2em] text-white/55"
            >
              PANDECORA
            </span>
          </span>
        </Link>
        <nav
          aria-label="প্রধান মেনু"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAVIGATION.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-sm text-xs text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {session ? (
            <div className="hidden items-center gap-4 sm:flex">
              <Link
                href={isStaff(session.user.role) ? "/admin" : "/report"}
                className="text-xs text-white/75 hover:text-white"
              >
                {isStaff(session.user.role) ? "অ্যাডমিন প্যানেল" : "রিপোর্ট"}
              </Link>
              <LogoutButton className="text-xs text-white/75 hover:text-white disabled:opacity-40" />
            </div>
          ) : null}
          <Link
            href="/report"
            className="flex min-h-10 items-center gap-2 rounded bg-[#e60000] px-4 py-2 text-xs font-semibold transition-colors hover:bg-[#bd0000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            ঘটনা জানান <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <details className="group lg:hidden">
            <summary
              className="flex h-11 w-10 cursor-pointer list-none items-center justify-center rounded border border-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white [&::-webkit-details-marker]:hidden"
              aria-label="মেনু খুলুন"
            >
              <Menu size={20} aria-hidden="true" />
            </summary>
            <nav
              aria-label="মোবাইল মেনু"
              className="absolute inset-x-0 top-full flex flex-col border-b border-white/20 bg-[#25282b] px-6 py-4 shadow-xl"
            >
              {NAVIGATION.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded px-3 py-3 text-sm text-white/85 hover:bg-white/10"
                >
                  {label}
                </Link>
              ))}
              {session ? (
                <div className="flex items-center gap-6 border-t border-white/10 px-3 py-3 sm:hidden">
                  <Link
                    href={isStaff(session.user.role) ? "/admin" : "/report"}
                    className="text-sm"
                  >
                    {isStaff(session.user.role)
                      ? "অ্যাডমিন প্যানেল"
                      : "রিপোর্ট"}
                  </Link>
                  <LogoutButton />
                </div>
              ) : null}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
