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
import demolition from "@/public/images/editorial/dhanmondi-demolition.webp";
import aftermath from "@/public/images/editorial/dhanmondi-aftermath.webp";
import lalmonirhat from "@/public/images/editorial/lalmonirhat-protest.webp";

export const metadata: Metadata = {
  title: "প্যান্ডেকোরা | ৫ আগস্ট ২০২৪ থেকে সহিংসতার নথি",
  description:
    "৫ আগস্ট ২০২৪ থেকে বাংলাদেশে রাজনৈতিক সহিংসতা, হত্যাকাণ্ড, অবিচার ও চাঁদাবাজির ঘটনাগুলো পড়ুন। নিজের জানা ঘটনাও প্রমাণসহ জানান।",
};

const PHOTOS = [
  {
    src: demolition,
    alt: "ভাঙচুর চলাকালে ধানমন্ডি ৩২ নম্বরের বাড়ি",
    caption: "ধানমন্ডি ৩২ · ৬ ফেব্রুয়ারি ২০২৫",
    credit: "FahimHP",
    license: "CC BY-SA 4.0",
    file: "Prime_minister_house_in_Dhanmondi_32.jpg",
  },
  {
    src: aftermath,
    alt: "জুন ২০২৫-এ ধানমন্ডি ৩২ নম্বরে বঙ্গবন্ধু স্মৃতি জাদুঘরের ধ্বংসাবশেষ",
    caption: "বঙ্গবন্ধু স্মৃতি জাদুঘর · ১৯ জুন ২০২৫",
    credit: "Faisal Dewan",
    license: "CC BY-SA 4.0",
    file: "Destroyed_Dhanmondi_32_in_June_2025.jpg",
  },
  {
    src: lalmonirhat,
    alt: "লালমনিরহাটে সংখ্যালঘুদের ওপর হামলার প্রতিবাদে সমাবেশ",
    caption: "লালমনিরহাট · ১১ আগস্ট ২০২৪",
    credit: "Sristi Sarkar",
    license: "CC0",
    file: "Protest_in_Lalmonirhat_2024-08-11_at_3.58.43_PM.jpg",
  },
] as const;

const RECORDS = [
  {
    category: "রাজনৈতিক প্রতিশোধ",
    date: "আগস্ট ২০২৪",
    title: "আওয়ামী লীগের নেতা-কর্মী ও সমর্থকদের ওপর হামলা",
    text: "জাতিসংঘের মানবাধিকার দপ্তর ৫ আগস্ট ও তার পরের দিনগুলোতে আওয়ামী লীগের নেতা-কর্মী, সমর্থক বলে ধারণা করা ব্যক্তি এবং পুলিশ সদস্যদের ওপর প্রতিশোধমূলক হামলার ঘটনা নথিভুক্ত করেছে। আওয়ামী লীগের দেওয়া নিহত ব্যক্তিদের তালিকার সব ঘটনা জাতিসংঘ স্বাধীনভাবে যাচাই করতে পারেনি।",
    publisher: "জাতিসংঘের মানবাধিকার দপ্তর",
    url: "https://www.ecoi.net/en/file/local/2121740/ohchr-fftb-hr-violations-bd.pdf#page=63",
  },
  {
    category: "ভাঙচুর ও অগ্নিসংযোগ",
    date: "৫–৬ ফেব্রুয়ারি ২০২৫",
    title: "ধ্বংস করা হয় ধানমন্ডি ৩২ নম্বরের বাড়ি",
    text: "৫ ফেব্রুয়ারি রাতে ঢাকায় বঙ্গবন্ধু শেখ মুজিবুর রহমানের বাড়িতে ভাঙচুর ও অগ্নিসংযোগ হয়। পরদিন সকালেও ভবনটি ভাঙা হয়। ঘটনাস্থলের ছবি ও বিবরণ প্রকাশ করেছে দ্য ডেইলি স্টার।",
    publisher: "দ্য ডেইলি স্টার",
    url: "https://online.thedailystar.net/news/bangladesh/news/pictures-demolition-dhanmondi-32-residence-3817416",
  },
  {
    category: "হত্যাকাণ্ড ও জবাবদিহি",
    date: "১৬ জুলাই ২০২৫",
    title: "গোপালগঞ্জে সংঘর্ষ ও গুলিতে প্রাণহানি",
    text: "এনসিপির কর্মসূচি ঘিরে হামলা, সংঘর্ষ ও গুলির পর গোপালগঞ্জে প্রাণহানি ঘটে। প্রথম আলোর প্রতিবেদনে হাসপাতালের তত্ত্বাবধায়ক জানান, হাসপাতালে আনা চারজন নিহত ব্যক্তির মরদেহের ময়নাতদন্ত হয়নি।",
    publisher: "প্রথম আলো",
    url: "https://en.prothomalo.com/bangladesh/local-news/w1xs73rxm5",
  },
  {
    category: "চাঁদাবাজির অভিযোগ",
    date: "আগস্ট ২০২৪ থেকে",
    title: "শাহবাগ ও পরীবাগের ব্যবসায়ীদের অভিযোগ",
    text: "স্থানীয় ব্যবসায়ীরা প্রথম আলোকে জানান, ৫ আগস্টের পর দোকান বন্ধ করে দেওয়া, জোর করে টাকা দাবি এবং টাকা না দিলে হুমকি বা হামলার ঘটনা ঘটেছে। ওষুধের দোকানের এক কর্মীকে মারধরের ঘটনায় মামলার কথাও প্রতিবেদনে এসেছে।",
    publisher: "প্রথম আলো",
    url: "https://www.prothomalo.com/bangladesh/crime/7x0t9zqypp",
  },
] as const;

const CATEGORIES = [
  {
    number: "০১",
    title: "হত্যাকাণ্ড ও প্রাণহানি",
    text: "প্রাণহানি, হত্যার অভিযোগ ও ঘটনার সঙ্গে সংশ্লিষ্ট প্রমাণ।",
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
                <span className="red-dot" /> ৫ আগস্ট ২০২৪ থেকে · বাংলাদেশের
                ঘটনাপঞ্জি
              </p>
              <h1 id="hero-heading">
                আগস্টের পর
                <br />
                <span>যা ঘটেছে।</span>
              </h1>
              <p className="hero-description">
                ৫ আগস্ট ২০২৪ থেকে রাজনৈতিক হামলা, হত্যাকাণ্ড, অবিচার ও
                চাঁদাবাজির ঘটনাগুলো এক জায়গায়। আওয়ামী লীগের নেতা-কর্মী,
                সমর্থক ও তাঁদের পরিবারসহ যাঁরা সহিংসতার শিকার হয়েছেন, তাঁদের
                অভিজ্ঞতা ও প্রমাণ নথিভুক্ত করুন।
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
              <figure className="archive-photo family-photo">
                <Image
                  src={demolition}
                  alt={PHOTOS[0].alt}
                  sizes="(max-width: 767px) 90vw, 45vw"
                  priority
                  placeholder="blur"
                />
                <figcaption>
                  <span>{PHOTOS[0].caption}</span>
                  <span>FahimHP</span>
                </figcaption>
              </figure>
              <figure className="archive-photo protest-photo">
                <Image
                  src={lalmonirhat}
                  alt={PHOTOS[2].alt}
                  sizes="(max-width: 767px) 45vw, 260px"
                  placeholder="blur"
                />
                <figcaption>লালমনিরহাট · আগস্ট ২০২৪</figcaption>
              </figure>
              <a href="#published-stories" className="hero-clipping">
                <span className="clipping-kicker">নথিভুক্ত ঘটনা</span>
                <span className="clipping-heading">
                  হামলা, প্রাণহানি ও চাঁদাবাজি
                </span>
                <span className="clipping-rule" />
                <span className="clipping-source">
                  ঘটনার উৎস পড়ুন <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
              <a href="#image-sources" className="collage-credit">
                আর্কাইভ ছবি · উৎস ও ছবির বিবরণ{" "}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="hero-bottom editorial-container">
            <span>প্রকাশিত প্রতিবেদনের ভিত্তিতে নির্বাচিত ঘটনা</span>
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
            <figure className="story-photo motion-card">
              <div className="documentary-frame">
                <Image
                  src={aftermath}
                  alt={PHOTOS[1].alt}
                  sizes="(max-width: 767px) 100vw, 48vw"
                  placeholder="blur"
                />
              </div>
              <figcaption>{PHOTOS[1].caption} · Faisal Dewan</figcaption>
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
            <div className="press-grid record-grid">
              {RECORDS.map((record) => (
                <article className="press-card motion-card" key={record.title}>
                  <div className="press-masthead">
                    <span>{record.category}</span>
                    <span>{record.date}</span>
                  </div>
                  <h3>{record.title}</h3>
                  <p>{record.text}</p>
                  <SourceLink href={record.url} className="press-read">
                    {record.publisher} · মূল প্রতিবেদন
                  </SourceLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-section documentary-gallery">
          <div className="editorial-container">
            <p className="eyebrow">আলোকচিত্রে ঘটনাপঞ্জি</p>
            <h2 className="section-heading">ঘটনা ও তার পরের দৃশ্য</h2>
            <div className="documentary-grid">
              {PHOTOS.map((photo) => (
                <figure className="motion-card" key={photo.file}>
                  <div className="documentary-frame">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      sizes="(max-width: 767px) 100vw, 33vw"
                      placeholder="blur"
                    />
                  </div>
                  <figcaption>
                    {photo.caption}
                    <br />
                    <SourceLink
                      href={`https://commons.wikimedia.org/wiki/File:${photo.file}`}
                    >
                      {photo.credit} · {photo.license}
                    </SourceLink>
                  </figcaption>
                </figure>
              ))}
            </div>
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
              হত্যাকাণ্ড বা তালিকায় না থাকা ঘটনার জন্য ফর্মে “অন্যান্য অপরাধ /
              নীতি লঙ্ঘন” বেছে নিয়ে বিস্তারিত লিখুন।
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
                {PHOTOS.map((photo) => (
                  <p key={photo.file}>
                    <strong>{photo.caption}:</strong> {photo.credit} ·{" "}
                    <SourceLink
                      href={`https://commons.wikimedia.org/wiki/File:${photo.file}`}
                    >
                      মূল ছবি
                    </SourceLink>{" "}
                    ·{" "}
                    <SourceLink
                      href={
                        photo.license === "CC0"
                          ? "https://creativecommons.org/publicdomain/zero/1.0/"
                          : "https://creativecommons.org/licenses/by-sa/4.0/"
                      }
                    >
                      {photo.license}
                    </SourceLink>
                    । ওয়েবের জন্য ছবির আকার কমানো হয়েছে, প্রদর্শনের সময় ফ্রেম
                    অনুযায়ী ক্রপ হতে পারে।
                  </p>
                ))}
              </div>
            </details>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
