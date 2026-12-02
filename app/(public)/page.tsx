import "./home.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  EyeOff,
  FileText,
  Fingerprint,
  LockKeyhole,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import familyPhoto from "@/public/images/editorial/family-voa-2016.jpg";
import protestPhoto from "@/public/images/editorial/student-protest-2024.jpg";

export const metadata: Metadata = {
  title: "প্যান্ডেকোরা — আপনার অভিজ্ঞতা, আপনার কণ্ঠ",
  description:
    "গুম, সহিংসতা, হুমকি বা হয়রানির ঘটনা ও প্রমাণ নথিভুক্ত করুন। নাম প্রকাশ না করেও রিপোর্ট জমা দিন এবং গোপন কোডে তার অবস্থা জানুন।",
};

const SOURCES = {
  family:
    "https://commons.wikimedia.org/wiki/File:Forced_disappearance-bangladesh-1.jpg",
  protest:
    "https://commons.wikimedia.org/wiki/File:1._Quota_reform_movement_2024_in_Bangladesh.jpg",
  voa: "https://www.voanews.com/a/enforced-disappearances-rise-in-bangladesh/3574161.html",
  hrw: "https://www.hrw.org/report/2021/08/16/where-no-sun-can-enter/decade-enforced-disappearances-bangladesh",
};

const CATEGORIES = [
  {
    number: "০১",
    title: "গুম, অপহরণ ও খুন",
    text: "নিখোঁজ হওয়া, তুলে নিয়ে যাওয়া বা প্রাণহানির ঘটনার তথ্য।",
  },
  {
    number: "০২",
    title: "হামলা ও নির্যাতন",
    text: "শারীরিক আঘাত, সহিংসতা ও সম্পত্তি ধ্বংসের ঘটনা।",
  },
  {
    number: "০৩",
    title: "হুমকি ও ব্ল্যাকমেইল",
    text: "ভয় দেখানো, চাপ দেওয়া বা ব্যক্তিগত তথ্য দিয়ে হুমকি।",
  },
  {
    number: "০৪",
    title: "হয়রানি ও বৈষম্য",
    text: "শিক্ষাপ্রতিষ্ঠান, কর্মক্ষেত্র বা অন্য কোথাও হয়রানির অভিজ্ঞতা।",
  },
  {
    number: "০৫",
    title: "ঘুষ ও চাঁদাবাজি",
    text: "জোর করে অর্থ আদায়, ক্ষমতার অপব্যবহার বা দুর্নীতির অভিযোগ।",
  },
  {
    number: "০৬",
    title: "অন্যান্য অন্যায়",
    text: "বহিষ্কার, অনিয়ম কিংবা তালিকায় নেই এমন কোনো ঘটনা।",
  },
];

const STEPS = [
  {
    number: "০১",
    title: "যা ঘটেছে, লিখে রাখুন",
    text: "কখন, কোথায়, কী ঘটেছে—নিজের ভাষায় লিখুন। নিজে দেখা ঘটনা আর অন্যের কাছে শোনা তথ্য আলাদা করে বলুন।",
    Icon: FileText,
  },
  {
    number: "০২",
    title: "প্রাসঙ্গিক প্রমাণ দিন",
    text: "ঘটনার পক্ষে এবং অভিযুক্তের তথ্যের পক্ষে অন্তত একটি করে ছবি, ভিডিও, নথি বা প্রাসঙ্গিক লিংক দিন। অনুমান করে কারও নাম বা পরিচয় লিখবেন না।",
    Icon: MapPin,
  },
  {
    number: "০৩",
    title: "কোডটি নিজের কাছে রাখুন",
    text: "জমা দেওয়ার পর একটি গোপন ট্র্যাকিং কোড পাবেন। পরে সেই কোড দিয়েই রিপোর্টের অবস্থা দেখতে পারবেন।",
    Icon: Fingerprint,
  },
];

const FAQ = [
  {
    q: "নাম না জানিয়েও কি রিপোর্ট করতে পারব?",
    a: "হ্যাঁ। রিপোর্ট করতে অ্যাকাউন্ট খুলতে বা লগইন করতে হয় না। পরিচয় গোপন রাখার বিকল্প বেছে নিতে পারেন। তবে বর্ণনা বা সংযুক্ত নথিতে নিজের পরিচয় আছে কি না, পাঠানোর আগে দেখে নিন।",
  },
  {
    q: "সব প্রমাণ হাতে না থাকলে কী করব?",
    a: "আপনার জানা তথ্যটুকু স্পষ্ট করে লিখুন। রিপোর্ট জমা দিতে ঘটনার বিবরণ ও অভিযুক্তের তথ্য, এই দুই অংশে অন্তত একটি করে প্রাসঙ্গিক প্রমাণ লাগে। ছবি বা নথির বদলে ঘটনার নির্ভরযোগ্য সংবাদ বা অন্য প্রাসঙ্গিক লিংকও দিতে পারেন।",
  },
  {
    q: "জমা দেওয়া রিপোর্ট কি সবাই দেখতে পাবে?",
    a: "না। জমা দেওয়া বিবরণ ও প্রমাণ সাধারণ দর্শকের জন্য প্রকাশ করা হয় না। দায়িত্বপ্রাপ্ত পর্যালোচকরা কাজের প্রয়োজন অনুযায়ী সেগুলো দেখতে পারেন।",
  },
  {
    q: "রিপোর্ট করলেই কি তদন্ত বা বিচার শুরু হবে?",
    a: "এই প্ল্যাটফর্মে রিপোর্ট জমা দেওয়া সরকারি অভিযোগ বা মামলা দায়ের করার সমান নয়। এখানে তথ্য নথিভুক্ত ও পর্যালোচনা করা হয়; তদন্ত, নির্দিষ্ট সময়ে উত্তর বা বিচার পাওয়ার নিশ্চয়তা দেওয়া হয় না।",
  },
  {
    q: "ট্র্যাকিং কোড দিয়ে কী দেখা যায়?",
    a: "রিপোর্ট অপেক্ষমাণ, পর্যালোচনাধীন নাকি নিষ্পত্তি হয়েছে, তা দেখা যায়। রিপোর্টের বিবরণ বা প্রমাণ দেখানো হয় না। কোডটি নিরাপদে রাখুন এবং অন্যের সঙ্গে শেয়ার করবেন না।",
  },
];

function SourceLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 underline decoration-current/30 underline-offset-4 hover:decoration-current ${className}`}
    >
      {children}
      <ArrowUpRight size={13} aria-hidden="true" />
      <span className="sr-only"> (নতুন ট্যাবে খুলবে)</span>
    </a>
  );
}

export default function HomePage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        মূল বিষয়বস্তুতে যান
      </a>
      <Header />
      <main id="main-content" className="editorial-home">
        <section className="editorial-hero" aria-labelledby="hero-heading">
          <div className="editorial-container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow light">
                <span className="red-dot" /> মানুষের কথা। ঘটনার নথি।
              </p>
              <h1 id="hero-heading">
                ঘটনার পেছনে
                <br />
                মানুষ আছে।
                <br />
                <span>তাঁর কথা থাকুক।</span>
              </h1>
              <p className="hero-description">
                প্রিয়জন হারানো, গুম, হামলা কিংবা হয়রানি—প্রতিটি অভিজ্ঞতা শোনা
                জরুরি। যা ঘটেছে, তার বিবরণ ও প্রমাণ এখানে লিখে রাখুন। চাইলে
                নিজের নাম না জানিয়েও।
              </p>
              <div className="hero-actions">
                <Link href="/report" className="editorial-button primary">
                  ঘটনা জানান <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
                <a href="#how-it-works" className="editorial-button outline">
                  কীভাবে জানাবেন <ArrowDown size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="hero-reassurance">
                <LockKeyhole size={14} aria-hidden="true" /> লগইন লাগে না{" "}
                <span aria-hidden="true">·</span> পরিচয় দেওয়া আপনার ইচ্ছা
              </p>
            </div>
            <div
              className="hero-collage"
              aria-label="প্রকাশিত আলোকচিত্র ও প্রতিবেদনের কোলাজ"
            >
              <span className="collage-index" aria-hidden="true">
                ছবি · স্মৃতি · সাক্ষ্য
              </span>
              <figure className="archive-photo family-photo">
                <span className="photo-tape" aria-hidden="true" />
                <Image
                  src={familyPhoto}
                  alt="গুমের শিকার ছেলের ছবি হাতে বসে আছেন এক মা; ভয়েস অব আমেরিকার আর্কাইভ ছবি"
                  sizes="(max-width: 640px) 85vw, (max-width: 1023px) 520px, 40vw"
                  priority
                  placeholder="blur"
                />
                <figcaption>
                  <span>ছেলের ছবি হাতে এক মা</span>
                  <span>VOA · ২০১৬</span>
                </figcaption>
              </figure>
              <figure className="archive-photo protest-photo">
                <Image
                  src={protestPhoto}
                  alt="বাংলাদেশের পতাকা হাতে ২০২৪ সালের কোটা সংস্কার আন্দোলনে অংশগ্রহণকারীরা"
                  sizes="(max-width: 640px) 45vw, 260px"
                  placeholder="blur"
                />
                <figcaption>জুলাই ২০২৪ · Rayhan Ahmed</figcaption>
              </figure>
              <a href="#published-stories" className="hero-clipping">
                <span className="clipping-kicker">
                  প্রকাশিত প্রতিবেদন / ২০২১
                </span>
                <span className="clipping-heading">
                  গুমের অভিযোগ,
                  <br />
                  স্বজনদের অপেক্ষা।
                </span>
                <span className="clipping-rule" />
                <span className="clipping-source">
                  Human Rights Watch
                  <br />
                  প্রতিবেদনের সারাংশ{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
              <a href="#image-sources" className="collage-credit">
                আর্কাইভ ছবি · উৎস ও ছবির বিবরণ{" "}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="hero-bottom editorial-container">
            <span>একটি ঘটনা। একটি পরিবার। একটি অসমাপ্ত গল্প।</span>
            <a href="#why-document">
              কেন নথি রাখবেন <ArrowDown size={14} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="assurance-strip" aria-label="রিপোর্ট করার সুবিধা">
          <div className="editorial-container assurance-grid">
            {[
              {
                Icon: EyeOff,
                title: "নাম না বলেও জানাতে পারেন",
                text: "পরিচয় দেওয়া বাধ্যতামূলক নয়",
              },
              {
                Icon: LockKeyhole,
                title: "তথ্য এনক্রিপ্ট করে রাখা হয়",
                text: "অনুমোদিত পর্যালোচকদের জন্য",
              },
              {
                Icon: Fingerprint,
                title: "নিজেই জানুন রিপোর্টের অবস্থা",
                text: "আপনার গোপন ট্র্যাকিং কোড দিয়ে",
              },
            ].map(({ Icon, title, text }) => (
              <div key={title}>
                <Icon size={23} aria-hidden="true" />
                <div>
                  <h2>{title}</h2>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="why-document" className="editorial-section bg-white">
          <div className="editorial-container story-grid">
            <figure className="story-photo">
              <Image
                src={protestPhoto}
                alt="কোটা সংস্কারের দাবিতে সমবেত মানুষ, ১১ জুলাই ২০২৪"
                sizes="(max-width: 767px) 100vw, 48vw"
                placeholder="blur"
              />
              <figcaption>
                <span>বাংলাদেশ, ১১ জুলাই ২০২৪</span>
                <SourceLink href={SOURCES.protest}>
                  Rayhan Ahmed · CC BY-SA 4.0
                </SourceLink>
              </figcaption>
            </figure>
            <div className="story-copy">
              <p className="eyebrow">কেন নথি রাখা জরুরি</p>
              <h2 className="section-heading">
                খবর পুরোনো হয়।
                <br />
                <span>কষ্টটা থেকে যায়।</span>
              </h2>
              <p>
                একটি ঘটনার পর অনেক কথা হয়। সময়ের সঙ্গে তারিখ ভুলে যায় মানুষ,
                হারিয়ে যায় ছবি, চাপা পড়ে প্রত্যক্ষদর্শীর কথা। অথচ একটি
                পরিবারের কাছে ঘটনাটি প্রতিদিনের বাস্তবতা।
              </p>
              <p>
                প্যান্ডেকোরা সেই অভিজ্ঞতা ও প্রমাণ এক জায়গায় জমা রাখার সুযোগ
                দেয়। আপনি ভুক্তভোগী, স্বজন কিংবা প্রত্যক্ষদর্শী—যা জানেন, তা
                গুছিয়ে জানাতে পারেন।
              </p>
              <Link href="/report" className="text-link">
                আপনার জানা ঘটনাটি লিখুন{" "}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section
          id="published-stories"
          className="editorial-section paper-section"
        >
          <div className="editorial-container">
            <div className="section-intro">
              <div>
                <p className="eyebrow">প্রকাশিত সংবাদ ও নথি</p>
                <h2 className="section-heading">
                  শিরোনামের ওপারে
                  <br />
                  মানুষের জীবন।
                </h2>
              </div>
              <p>
                সংবাদমাধ্যম ও মানবাধিকার প্রতিবেদনে উঠে আসা কিছু অভিজ্ঞতা। এখানে
                সংক্ষিপ্তসার দেওয়া হয়েছে; পুরো প্রেক্ষাপট জানতে মূল উৎস পড়ুন।
              </p>
            </div>
            <div className="press-grid">
              <article className="press-card press-card-photo">
                <div className="press-masthead">
                  <span>VOICE OF AMERICA</span>
                  <time dateTime="2016-11-01">১ নভেম্বর ২০১৬</time>
                </div>
                <div className="press-card-body">
                  <div>
                    <p className="press-category">গুম ও নিখোঁজ</p>
                    <h3>
                      স্বজনের খোঁজে
                      <br />
                      একেকটি পরিবারের অপেক্ষা
                    </h3>
                    <p>
                      বাংলাদেশে গুমের অভিযোগ নিয়ে VOA-র প্রতিবেদনে স্বজনদের
                      অনিশ্চয়তা, খোঁজাখুঁজি ও উত্তর না পাওয়ার অভিজ্ঞতা উঠে
                      এসেছে।
                    </p>
                    <SourceLink href={SOURCES.voa} className="press-read">
                      মূল সংবাদ পড়ুন
                    </SourceLink>
                  </div>
                  <Image
                    src={familyPhoto}
                    alt="ছেলের আলোকচিত্র হাতে এক মা, VOA আর্কাইভ"
                    sizes="(max-width: 640px) 85vw, 230px"
                    placeholder="blur"
                  />
                </div>
                <p className="press-footnote">
                  সংবাদসার · ছবি: VOA / Wikimedia Commons
                </p>
              </article>
              <article className="press-card press-card-report">
                <div className="press-masthead">
                  <span>HUMAN RIGHTS WATCH</span>
                  <time dateTime="2021-08-16">১৬ আগস্ট ২০২১</time>
                </div>
                <p className="press-category">মানবাধিকার প্রতিবেদন</p>
                <h3>
                  গুমের অভিযোগের
                  <br />
                  এক দশকের নথি
                </h3>
                <p className="report-original-title" lang="en">
                  “Where No Sun Can Enter”
                </p>
                <p>
                  ভুক্তভোগী, স্বজন ও সাক্ষীদের সাক্ষাৎকারের ভিত্তিতে বাংলাদেশে
                  গুমের অভিযোগ এবং পরিবারগুলোর ওপর তার প্রভাব তুলে ধরেছে Human
                  Rights Watch।
                </p>
                <SourceLink href={SOURCES.hrw} className="press-read">
                  মূল প্রতিবেদন পড়ুন
                </SourceLink>
                <p className="press-footnote">
                  প্রতিবেদনের সারাংশ · অভিযোগ ও সাক্ষ্যের ভিত্তিতে প্রস্তুত
                </p>
              </article>
            </div>
            <p className="source-context">
              এগুলো বাইরের উৎসে প্রকাশিত প্রতিবেদন; প্যান্ডেকোরায় জমা পড়া
              অভিযোগ বা এখানে রিপোর্ট করার ফলাফল নয়।
            </p>
          </div>
        </section>

        <section id="categories" className="editorial-section bg-white">
          <div className="editorial-container">
            <div className="section-intro">
              <div>
                <p className="eyebrow">যেসব ঘটনা জানাতে পারেন</p>
                <h2 className="section-heading">
                  অন্যায়ের ধরন আলাদা।
                  <br />
                  কথা বলার জায়গা এক।
                </h2>
              </div>
              <p>
                কোনো ঘটনার তথ্য জানেন? সংশ্লিষ্ট ব্যক্তির পরিচয়, ঘটনার বিবরণ ও
                আপনার কাছে থাকা প্রমাণ দিয়ে রিপোর্ট করুন।
              </p>
            </div>
            <div className="category-grid">
              {CATEGORIES.map(({ number, title, text }) => (
                <Link href="/report" className="category-card" key={number}>
                  <span className="category-number">{number}</span>
                  <ArrowUpRight
                    className="category-arrow"
                    size={21}
                    aria-hidden="true"
                  />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </Link>
              ))}
            </div>
            <p className="category-note">
              গুম, খুন, অপহরণ বা তালিকায় না থাকা ঘটনার জন্য ফর্মে “অন্যান্য
              অপরাধ / নীতি লঙ্ঘন” বেছে নিয়ে বিস্তারিত লিখুন।
            </p>
          </div>
        </section>

        <section id="how-it-works" className="editorial-section how-section">
          <div className="editorial-container">
            <div className="section-intro">
              <div>
                <p className="eyebrow">শুরু করুন এখান থেকেই</p>
                <h2 className="section-heading">
                  যতটুকু জানেন,
                  <br />
                  স্পষ্ট করে লিখুন।
                </h2>
              </div>
              <p>
                বড় করে লিখতেই হবে, এমন নয়। ঘটনার দরকারি তথ্যগুলো থাকলে
                পর্যালোচনা করা সহজ হয়।
              </p>
            </div>
            <div className="steps-grid">
              {STEPS.map(({ number, title, text, Icon }) => (
                <article key={number}>
                  <div className="step-top">
                    <span>{number}</span>
                    <Icon size={23} aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <Link href="/report" className="editorial-button primary">
              রিপোর্ট লেখা শুরু করুন{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section id="privacy" className="editorial-section privacy-section">
          <div className="editorial-container privacy-grid">
            <div>
              <p className="eyebrow light">আপনার তথ্য, আপনার সিদ্ধান্ত</p>
              <h2 className="section-heading">
                বলতে পারেন।
                <br />
                <span>নাম না বলেও।</span>
              </h2>
              <p>
                নিজের অভিজ্ঞতা জানানো সহজ নয়। কতটুকু ব্যক্তিগত তথ্য দেবেন, সেই
                সিদ্ধান্ত আপনার। পাঠানোর আগে একবার দেখে নিন।
              </p>
              <ShieldCheck
                className="privacy-mark"
                size={92}
                strokeWidth={1}
                aria-hidden="true"
              />
            </div>
            <div className="privacy-list">
              {[
                {
                  title: "যতটুকু প্রয়োজন, ততটুকুই দিন",
                  text: "নাম ও যোগাযোগের তথ্য দিতে না চাইলে পরিচয় গোপন রাখার বিকল্পটি বেছে নিন।",
                },
                {
                  title: "ছবি ও নথি ভালো করে দেখুন",
                  text: "ছবিতে মুখ, ঠিকানা বা ফোন নম্বর থাকলে পরিচয় বোঝা যেতে পারে। অপ্রয়োজনীয় ব্যক্তিগত তথ্য বাদ দিন।",
                },
                {
                  title: "কারা দেখতে পারবেন, জেনে রাখুন",
                  text: "রিপোর্টের সংবেদনশীল তথ্য ও ফাইল সার্ভারে এনক্রিপ্ট করে রাখা হয়। অনুমোদিত পর্যালোচকরা দায়িত্ব অনুযায়ী সেগুলো পড়তে পারেন।",
                },
              ].map(({ title, text }) => (
                <article key={title}>
                  <Check size={20} aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-section faq-section">
          <div className="editorial-container faq-grid">
            <div>
              <p className="eyebrow">জানতে চাইতে পারেন</p>
              <h2 className="section-heading">
                কিছু প্রশ্ন,
                <br />
                সোজা উত্তর।
              </h2>
              <p>
                আরও কিছু জানতে চাইলে{" "}
                <Link href="/contact" className="text-link">
                  আমাদের লিখুন <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </p>
            </div>
            <div className="faq-list">
              {FAQ.map(({ q, a }) => (
                <details key={q}>
                  <summary>
                    {q}
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-invitation">
          <div className="editorial-container">
            <p className="eyebrow light">আপনার কথা গুরুত্বপূর্ণ</p>
            <h2>
              যা ঘটেছে,
              <br />
              তা হারিয়ে যেতে দেবেন না।
            </h2>
            <p>
              একটি বিবরণ, একটি ছবি, একটি তারিখ—ঘটনাটি নথিতে থাকার শুরু এখান
              থেকেই।
            </p>
            <div className="hero-actions">
              <Link href="/report" className="editorial-button white">
                ঘটনা জানান <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
              <Link href="/track" className="editorial-button outline">
                আগের রিপোর্টের অবস্থা দেখুন{" "}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <div id="image-sources" className="image-sources">
          <div className="editorial-container">
            <details>
              <summary>
                ছবি ও তথ্যের উৎস <ChevronDown size={16} aria-hidden="true" />
              </summary>
              <div className="source-list">
                <p>
                  ছবিগুলো প্রকাশিত আর্কাইভ থেকে নেওয়া। ছবির মানুষদের
                  প্যান্ডেকোরার ব্যবহারকারী বা সমর্থক হিসেবে দেখানো হচ্ছে না।
                  সংবাদসারগুলো নতুন করে সাজানো; এগুলো মূল সংবাদপত্রের স্ক্যান
                  নয়।
                </p>
                <p>
                  <strong>ছেলের ছবি হাতে মা:</strong> VOA, ১ নভেম্বর ২০১৬।
                  Wikimedia Commons-এ Public Domain হিসেবে চিহ্নিত।{" "}
                  <SourceLink href={SOURCES.family}>ছবির মূল পাতা</SourceLink> ·{" "}
                  <SourceLink href="https://creativecommons.org/publicdomain/mark/1.0/">
                    ব্যবহারের শর্ত
                  </SourceLink>
                  ।
                </p>
                <p>
                  <strong>কোটা সংস্কার আন্দোলন:</strong> Rayhan Ahmed
                  (Rayhan9d), ১১ জুলাই ২০২৪।{" "}
                  <SourceLink href={SOURCES.protest}>ছবির মূল পাতা</SourceLink>{" "}
                  ·{" "}
                  <SourceLink href="https://creativecommons.org/licenses/by-sa/4.0/">
                    CC BY-SA 4.0
                  </SourceLink>
                  । মূল ছবি রাখা হয়েছে; বিভিন্ন পর্দায় দেখানোর জন্য আকার ও
                  দৃশ্যমান ফ্রেম সামঞ্জস্য করা হয়। ছবির যেকোনো অভিযোজনে একই
                  লাইসেন্স প্রযোজ্য।
                </p>
              </div>
            </details>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
