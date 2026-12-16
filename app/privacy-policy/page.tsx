import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { actionButtonClasses } from '@/components/ui/ActionButton';
import { getSiteConfig } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: {
    absolute: 'গোপনীয়তা নীতি | Funny Chobi',
  },
  description:
    'Funny Chobi-এর গোপনীয়তা নীতি পড়ুন — ভিজিটর অ্যাক্সেস, হোস্টিং লগ, Cloudinary ছবি সরবরাহ, অ্যাডমিন সেশন ও বাহ্যিক সোশ্যাল লিঙ্ক সম্পর্কে বিস্তারিত।',
  keywords: ['গোপনীয়তা নীতি', 'Privacy Policy', 'Funny Chobi'],
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    siteName: 'Funny Chobi',
    title: 'গোপনীয়তা নীতি | Funny Chobi',
    description:
      'Funny Chobi কীভাবে কারিগরি রিকোয়েস্ট তথ্য, হোস্টিং অবকাঠামো এবং ছবি সরবরাহ পরিচালনা করে তা জানুন।',
    url: '/privacy-policy',
  },
  twitter: {
    card: 'summary',
    title: 'গোপনীয়তা নীতি | Funny Chobi',
    description:
      'Funny Chobi কীভাবে কারিগরি রিকোয়েস্ট তথ্য, হোস্টিং অবকাঠামো এবং ছবি সরবরাহ পরিচালনা করে তা জানুন।',
  },
};

export default function PrivacyPolicyPage() {
  const config = getSiteConfig();

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <SiteHeader logoUrl={config.logoUrl} />

      <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="mb-5">
          <Link
            href="/"
            className={actionButtonClasses({ variant: 'ghost', size: 'sm', className: '-ml-2.5' })}
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>হোমে ফিরে যান</span>
          </Link>
        </div>

        <article className="rounded-xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-8">
          <header className="border-b border-neutral-200 pb-5">
            <p className="text-xs font-medium text-neutral-500">আইনগত ও স্বচ্ছতা তথ্য</p>
            <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
              গোপনীয়তা নীতি (Privacy Policy)
            </h1>
            <p className="mt-2 font-mono text-xs text-neutral-600">
              সর্বশেষ হালনাগাদ: {config.privacyPolicyLastUpdated}
            </p>
          </header>

          <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-neutral-800">
            <section aria-labelledby="section-introduction" className="space-y-3">
              <h2
                id="section-introduction"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ১. ভূমিকা
              </h2>
              <p>
                {config.brandName} ({config.websiteUrl})-এ স্বাগতম। {config.brandName} একটি স্বাধীন ও সহজবোধ্য বিনোদনমূলক প্রকাশনা ওয়েবসাইট, যেখানে বাংলা মজার ছবি, মিম ও ছোট হাসির পোস্ট প্রকাশ করা হয়। এই গোপনীয়তা নীতিতে ব্যাখ্যা করা হয়েছে আপনি ওয়েবসাইট ভিজিট করলে কোন কোন কারিগরি তথ্য প্রক্রিয়াকৃত হতে পারে, তৃতীয় পক্ষের অবকাঠামো কীভাবে কাজ করে এবং প্রয়োজনে কীভাবে আমাদের সাথে যোগাযোগ করবেন।
              </p>
            </section>

            <section aria-labelledby="section-info-collect" className="space-y-3">
              <h2
                id="section-info-collect"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ২. আমরা কী তথ্য সংগ্রহ করি
              </h2>
              <p>
                {config.brandName} সরাসরি সবার জন্য উন্মুক্ত পাঠ ও ব্রাউজিংয়ের উদ্দেশ্যে নির্মিত। পোস্ট দেখা, ছবি ডাউনলোড করা, লেখা কপি করা বা লিঙ্ক শেয়ার করার জন্য ভিজিটরদের কোনো অ্যাকাউন্ট খোলা বা লগইন করার প্রয়োজন হয় না।
              </p>
              <p>
                ভিজিটররা এই ওয়েবসাইটে কোনো পোস্ট প্রকাশ করতে বা মন্তব্য জমা দিতে পারেন না। পাবলিক সাবমিশন ফর্ম, ইউজার প্রোফাইল বা কমেন্ট থ্রেড না থাকায় আমরা ভিজিটরদের কাছ থেকে নাম, ফোন নম্বর বা পাসওয়ার্ডের মতো ব্যক্তিগত তথ্য চাই না।
              </p>
              <p>
                তবে আপনি যদি সরাসরি আমাদের ইমেইলে যোগাযোগ করেন, তাহলে উত্তর দেওয়ার জন্য আপনার প্রেরিত ইমেইল ঠিকানা এবং বার্তার বিষয়বস্তু আমরা গ্রহণ করি।
              </p>
            </section>

            <section aria-labelledby="section-auto-info" className="space-y-3">
              <h2
                id="section-auto-info"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৩. স্বয়ংক্রিয়ভাবে সংগৃহীত কারিগরি তথ্য
              </h2>
              <p>
                ইন্টারনেটের অধিকাংশ ওয়েবসাইটের মতোই, আপনার ব্রাউজার যখন {config.brandName} থেকে কোনো পেজ, ছবি বা ডাউনলোড রিকোয়েস্ট করে, তখন আমাদের হোস্টিং ও নেটওয়ার্ক সেবাদানকারীরা স্বয়ংক্রিয়ভাবে সাধারণ কারিগরি অনুরোধ তথ্য সাময়িকভাবে প্রক্রিয়াকরণ করতে পারে। এর মধ্যে থাকতে পারে:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
                <li>আপনার IP ঠিকানা এবং তা থেকে প্রাপ্ত সম্ভাব্য নেটওয়ার্ক অঞ্চল</li>
                <li>ব্রাউজারের ধরন, ডিভাইসের অপারেটিং সিস্টেম ও সাধারণ রিকোয়েস্ট হেডার</li>
                <li>অনুরোধকৃত পেজের URL, রেফারিং পেজ ও অনুরোধের তারিখ-সময়</li>
                <li>সার্ভার ত্রুটি নির্ণয় ও অপব্যবহার রোধ সংক্রান্ত নিরাপত্তা লগ</li>
              </ul>
              <p>
                আমরা এসব সার্ভার লগ থেকে ভিজিটরদের ব্যক্তিগত প্রোফাইল তৈরি করি না বা আচরণগত ট্র্যাকিং করি না।
              </p>
            </section>

            <section aria-labelledby="section-cookies" className="space-y-3">
              <h2
                id="section-cookies"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৪. কুকি ও অনুরূপ প্রযুক্তি
              </h2>
              <p>
                সাধারণ ভিজিটরদের {config.brandName} ব্যবহার করার জন্য কোনো বিজ্ঞাপন বা ট্র্যাকিং কুকি গ্রহণ করতে হয় না। আমরা কোনো বিজ্ঞাপন নেটওয়ার্ক, তৃতীয় পক্ষের অ্যাড ট্র্যাকিং পিক্সেল বা মার্কেটিং অ্যানালিটিক্স কুকি ব্যবহার করি না।
              </p>
              <p>
                অথেনটিকেশন কুকি শুধুমাত্র ওয়েবসাইট মালিকের ব্যক্তিগত অ্যাডমিন ড্যাশবোর্ডে অনুমোদিত লগইন সেশন বজায় রাখার জন্য ব্যবহৃত হয়। এছাড়া নেটওয়ার্ক নিরাপত্তা, DDoS সুরক্ষা ও বট প্রতিরোধের জন্য হোস্টিং ও নিরাপত্তা সেবাদানকারীরা অত্যাবশ্যকীয় কারিগরি কুকি বা টোকেন ব্যবহার করতে পারে।
              </p>
            </section>

            <section aria-labelledby="section-third-party" className="space-y-3">
              <h2
                id="section-third-party"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৫. তৃতীয় পক্ষের সেবা
              </h2>
              <p>
                ওয়েবসাইটটি নির্ভরযোগ্যভাবে পরিচালনা করা, প্রকাশিত কনটেন্ট সংরক্ষণ করা এবং দ্রুত ছবি প্রদর্শনের জন্য {config.brandName} নির্ভরযোগ্য অবকাঠামো ও মিডিয়া হোস্টিং সেবার ওপর নির্ভর করে। পেজ বা ছবি লোড করার সময় স্বাভাবিক ওয়েব ডেলিভারির অংশ হিসেবে অনুরোধগুলো এই সেবাগুলোর মাধ্যমে প্রেরিত হয়।
              </p>
            </section>

            <section aria-labelledby="section-cloudflare" className="space-y-3">
              <h2
                id="section-cloudflare"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৬. Cloudflare সেবা
              </h2>
              <p>
                {config.brandName} Cloudflare Workers ও Cloudflare নেটওয়ার্ক অবকাঠামোর মাধ্যমে হোস্ট ও পরিবেশিত হয় এবং প্রকাশিত পোস্টের তথ্য Cloudflare D1-এ সংরক্ষিত থাকে। রিকোয়েস্ট রাউটিং, ফাইল সরবরাহ, সাইবার সুরক্ষা ও সাইটের স্থিতিশীলতা বজায় রাখতে Cloudflare ওয়েব ট্রাফিক প্রক্রিয়াকরণ করে। এর অংশ হিসেবে Cloudflare তাদের নিজস্ব গোপনীয়তা নীতি অনুযায়ী IP ঠিকানা, নিরাপত্তা ইভেন্ট এবং HTTP রিকোয়েস্ট লগের মতো সাধারণ সংযোগ তথ্য প্রক্রিয়াকরণ করতে পারে।
              </p>
            </section>

            <section aria-labelledby="section-cloudinary" className="space-y-3">
              <h2
                id="section-cloudinary"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৭. Cloudinary ছবি হোস্টিং
              </h2>
              <p>
                যখন ছবির পোস্টগুলো Cloudinary-এর মাধ্যমে হোস্ট করা হয়, তখন ছবিগুলো Cloudinary-এর কনটেন্ট ডেলিভারি নেটওয়ার্ক (CDN) থেকে সরবরাহ করা হয়। আপনার ব্রাউজার যখন Cloudinary-তে থাকা কোনো ছবি লোড বা ডাউনলোড করে, তখন ফাইলটি পাঠানোর জন্য প্রয়োজনীয় সাধারণ HTTP তথ্য (যেমন IP ঠিকানা ও user-agent) Cloudinary গ্রহণ করে, যা তাদের নিজস্ব গোপনীয়তা নীতির আওতাধীন।
              </p>
            </section>

            <section aria-labelledby="section-social-links" className="space-y-3">
              <h2
                id="section-social-links"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৮. বাহ্যিক সোশ্যাল মিডিয়া লিঙ্ক
              </h2>
              <p>
                {config.brandName}-এ Facebook, Instagram ও WhatsApp-এর মতো তৃতীয় পক্ষের সোশ্যাল প্ল্যাটফর্মে শেয়ার বাটন ও অফিসিয়াল পেজের লিঙ্ক রয়েছে। এসব লিঙ্কে ক্লিক করলে আপনি {config.brandName} থেকে বের হয়ে সংশ্লিষ্ট বাহ্যিক প্ল্যাটফর্মে চলে যাবেন, যা আমাদের নিয়ন্ত্রণাধীন নয়। প্রতিটি সোশ্যাল প্ল্যাটফর্ম তাদের নিজস্ব শর্তাবলী ও গোপনীয়তা নীতি অনুসারে পরিচালিত হয়।
              </p>
            </section>

            <section aria-labelledby="section-use-info" className="space-y-3">
              <h2
                id="section-use-info"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৯. তথ্য ব্যবহারের উদ্দেশ্য
              </h2>
              <p>প্রক্রিয়াকৃত কারিগরি ও যোগাযোগ সংক্রান্ত তথ্য শুধুমাত্র নিচের উদ্দেশ্যে ব্যবহৃত হয়:</p>
              <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
                <li>ওয়েব পেজ, টেক্সট পোস্ট ও ছবি ডাউনলোড নির্ভরযোগ্যভাবে সরবরাহ করা</li>
                <li>ওয়েবসাইট ও অ্যাডমিন প্যানেলকে স্প্যাম, অপব্যবহার বা অননুমোদিত প্রবেশ থেকে রক্ষা করা</li>
                <li>কারিগরি ত্রুটি শনাক্ত করা ও সেবার মান স্থিতিশীল রাখা</li>
                <li>আমাদের পাবলিক ইমেইলে পাঠানো প্রশ্নের উত্তর দেওয়া</li>
              </ul>
            </section>

            <section aria-labelledby="section-security" className="space-y-3">
              <h2
                id="section-security"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ১০. তথ্যের নিরাপত্তা
              </h2>
              <p>
                একটি স্বাধীন প্রকাশনা সাইটের উপযোগী হিসেবে আমরা HTTPS এনক্রিপশন, হ্যাশ করা অ্যাডমিন পাসওয়ার্ড, রেট-লিমিটেড লগইন এবং মালিক-নির্ধারিত HTTP-only সেশন কুকির মতো কারিগরি সুরক্ষা ব্যবস্থা ব্যবহার করি। তবে ইন্টারনেটে তথ্য আদান-প্রদান বা ইলেকট্রনিক সংরক্ষণ শতভাগ ঝুঁকিমুক্ত নয়, তাই নিরঙ্কুশ নিরাপত্তার নিশ্চয়তা দেওয়া সম্ভব নয়।
              </p>
            </section>

            <section aria-labelledby="section-children" className="space-y-3">
              <h2
                id="section-children"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ১১. শিশুদের গোপনীয়তা
              </h2>
              <p>
                {config.brandName} একটি সাধারণ দর্শকদের উপযোগী বিনোদন ওয়েবসাইট এবং এটি ১৩ বছরের কম বয়সী শিশুদের লক্ষ্য করে তৈরি নয়। আমরা অ্যাকাউন্ট বা ফর্মের মাধ্যমে সচেতনভাবে শিশুদের কোনো ব্যক্তিগত তথ্য সংগ্রহ করি না। কোনো অভিভাবক যদি মনে করেন তার সন্তান ইমেইলের মাধ্যমে ব্যক্তিগত তথ্য পাঠিয়েছে, অনুগ্রহ করে আমাদের সাথে যোগাযোগ করলে আমরা তা মুছে ফেলব।
              </p>
            </section>

            <section aria-labelledby="section-changes" className="space-y-3">
              <h2
                id="section-changes"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ১২. গোপনীয়তা নীতির পরিবর্তন
              </h2>
              <p>
                পরিচালনাগত, কারিগরি বা সেবার প্রয়োজনে আমরা সময়ে সময়ে এই গোপনীয়তা নীতি হালনাগাদ করতে পারি। কোনো পরিবর্তন করা হলে এই পেজের উপরের &ldquo;সর্বশেষ হালনাগাদ&rdquo; তারিখ সংশোধন করা হবে।
              </p>
            </section>

            <section aria-labelledby="section-contact" className="space-y-3">
              <h2
                id="section-contact"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ১৩. যোগাযোগের তথ্য
              </h2>
              <p>
                এই গোপনীয়তা নীতি বা {config.brandName} কীভাবে কাজ করে সে বিষয়ে কোনো প্রশ্ন থাকলে সরাসরি যোগাযোগ করুন:
              </p>
              <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-800">
                <p>
                  <span className="font-semibold text-neutral-950">ইমেইল: </span>
                  <a
                    href={`mailto:${config.contactEmail}`}
                    className="font-mono underline underline-offset-4 hover:text-neutral-950"
                  >
                    {config.contactEmail}
                  </a>
                </p>
                <p className="mt-2">
                  <span className="font-semibold text-neutral-950">যোগাযোগ পেজ: </span>
                  <Link
                    href="/contact"
                    className="underline underline-offset-4 hover:text-neutral-950"
                  >
                    {config.websiteUrl}/contact
                  </Link>
                </p>
              </div>
            </section>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
