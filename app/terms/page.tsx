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
    absolute: 'শর্তাবলী | Funny Chobi',
  },
  description:
    'Funny Chobi ব্যবহারের শর্তাবলী পড়ুন — কনটেন্টের মালিকানা, ব্যক্তিগত ব্যবহারের নিয়ম, নিষিদ্ধ কার্যক্রম, বাহ্যিক লিঙ্ক ও দায়মুক্তির বিবরণ।',
  keywords: ['শর্তাবলী', 'Terms and Conditions', 'Funny Chobi'],
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    siteName: 'Funny Chobi',
    title: 'শর্তাবলী | Funny Chobi',
    description:
      'Funny Chobi ব্যবহারের নিয়মাবলী, ব্যক্তিগত শেয়ারিং ও কপিরাইট সংক্রান্ত শর্তাবলী।',
    url: '/terms',
  },
  twitter: {
    card: 'summary',
    title: 'শর্তাবলী | Funny Chobi',
    description:
      'Funny Chobi ব্যবহারের নিয়মাবলী, ব্যক্তিগত শেয়ারিং ও কপিরাইট সংক্রান্ত শর্তাবলী।',
  },
};

export default function TermsPage() {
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
            <p className="text-xs font-medium text-neutral-500">ব্যবহারের নিয়ম ও নীতিমালা</p>
            <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
              শর্তাবলী (Terms &amp; Conditions)
            </h1>
            <p className="mt-2 font-mono text-xs text-neutral-600">
              সর্বশেষ হালনাগাদ: {config.termsLastUpdated}
            </p>
          </header>

          <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-neutral-800">
            <section aria-labelledby="terms-acceptance" className="space-y-3">
              <h2
                id="terms-acceptance"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ১. শর্তাবলীর স্বীকৃতি
              </h2>
              <p>
                {config.brandName} ({config.websiteUrl}) ভিজিট, ব্রাউজ, ডাউনলোড বা কনটেন্ট শেয়ার করার মাধ্যমে আপনি এই শর্তাবলীতে সম্মতি প্রদান করছেন। আপনি যদি এই শর্তাবলীর কোনো অংশের সাথে একমত না হন, তবে অনুগ্রহ করে ওয়েবসাইটটি ব্যবহার থেকে বিরত থাকুন।
              </p>
            </section>

            <section aria-labelledby="terms-content" className="space-y-3">
              <h2
                id="terms-content"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ২. ওয়েবসাইটের কনটেন্ট
              </h2>
              <p>
                {config.brandName} সাধারণ বিনোদনের উদ্দেশ্যে বাংলা মজার ছবি, মিম, হাসির পোস্ট, ছোট ক্যাপশন ও সংশ্লিষ্ট বিনোদনমূলক কনটেন্ট প্রকাশ করে। ওয়েবসাইটটিতে ভিজিটরদের সরাসরি পোস্ট বা মন্তব্য প্রকাশের সুযোগ নেই; সব কনটেন্ট ওয়েবসাইট মালিকের মাধ্যমে প্রকাশিত ও হালনাগাদ করা হয়।
              </p>
            </section>

            <section aria-labelledby="terms-copyright" className="space-y-3">
              <h2
                id="terms-copyright"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৩. কপিরাইট ও মালিকানা
              </h2>
              <p>
                ব্যবহারকারীদের অবশ্যই কপিরাইট ও মেধাস্বত্ব আইন মেনে চলতে হবে। {config.brandName}-এর নিজস্ব ব্র্যান্ডিং, উপস্থাপনা, নকশা এবং মৌলিক পোস্টসমূহ সংশ্লিষ্ট নির্মাতার স্বত্বাধীন।
              </p>
              <p>
                তৃতীয় পক্ষের কোনো ট্রেডমার্ক, বাহ্যিক মিডিয়া বা সৃজনশীল কাজের মালিকানা {config.brandName} দাবি করে না। আপনি যদি কোনো কনটেন্টের বৈধ স্বত্বাধিকারী হন এবং মনে করেন আপনার অধিকার লঙ্ঘিত হয়েছে, তবে অনুগ্রহ করে আমাদের যোগাযোগ পেজের মাধ্যমে জানালে আমরা দ্রুত তা পর্যালোচনা ও সমাধান করব।
              </p>
            </section>

            <section aria-labelledby="terms-permitted" className="space-y-3">
              <h2
                id="terms-permitted"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৪. অনুমোদিত ব্যবহার
              </h2>
              <p>
                প্রযোজ্য আইন ও স্বত্বাধিকারের শর্ত সাপেক্ষে, ভিজিটররা ব্যক্তিগত ও অবাণিজ্যিক বিনোদনের জন্য {config.brandName}-এর উন্মুক্ত পোস্টগুলো দেখতে, লেখা কপি করতে, বন্ধু বা সোশ্যাল মিডিয়ায় শেয়ার করতে এবং ছবি ডাউনলোড করতে পারবেন।
              </p>
            </section>

            <section aria-labelledby="terms-prohibited" className="space-y-3">
              <h2
                id="terms-prohibited"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৫. নিষিদ্ধ কার্যক্রম
              </h2>
              <p>{config.brandName} ব্যবহারের সময় আপনি নিচের কাজগুলো না করার বিষয়ে সম্মত থাকবেন:</p>
              <ul className="list-disc space-y-1.5 pl-5 text-neutral-700">
                <li>
                  অননুমোদিতভাবে বিপুল পরিমাণ কনটেন্ট কপি করা, স্বয়ংক্রিয় স্ক্র্যাপিং বা নিজের সেবা হিসেবে পুনর্বণ্টন করা
                </li>
                <li>
                  সংশ্লিষ্ট স্বত্বাধিকারীর অনুমতি ছাড়া কনটেন্ট বাণিজ্যিকভাবে ব্যবহার, পুনঃবিক্রয় বা অর্থের বিনিময়ে লাইসেন্স করা
                </li>
                <li>
                  ওয়েবসাইট, এর API বা হোস্টিং অবকাঠামোর নিরাপত্তা ভাঙার চেষ্টা, অতিরিক্ত চাপ সৃষ্টি বা অপব্যবহার করা
                </li>
                <li>
                  অবৈধ, মানহানিকর, প্রতারণামূলক বা ক্ষতিকর উদ্দেশ্যে {config.brandName}-এর কনটেন্ট ব্যবহার করা
                </li>
              </ul>
            </section>

            <section aria-labelledby="terms-external" className="space-y-3">
              <h2
                id="terms-external"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৬. বাহ্যিক লিঙ্ক
              </h2>
              <p>
                {config.brandName}-এ Facebook, Instagram বা WhatsApp-এর মতো তৃতীয় পক্ষের ওয়েবসাইট ও সোশ্যাল প্ল্যাটফর্মের লিঙ্ক বা শেয়ার বাটন থাকতে পারে। এসব বাহ্যিক সাইট আমাদের নিয়ন্ত্রণাধীন নয় এবং তাদের কনটেন্ট বা কার্যক্রমের জন্য আমরা দায়ী নই। প্রতিটি বাহ্যিক সাইট তাদের নিজস্ব শর্তাবলী ও গোপনীয়তা নীতি অনুসারে পরিচালিত হয়।
              </p>
            </section>

            <section aria-labelledby="terms-disclaimer" className="space-y-3">
              <h2
                id="terms-disclaimer"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৭. দায়মুক্তি (Disclaimer)
              </h2>
              <p>
                {config.brandName}-এ প্রকাশিত সব ছবি, ক্যাপশন ও পোস্ট শুধুমাত্র বিনোদন ও হাস্যরসের উদ্দেশ্যে &ldquo;যেমন আছে&rdquo; এবং &ldquo;প্রাপ্যতা সাপেক্ষে&rdquo; সরবরাহ করা হয়। আমরা সাইটটি নিরবচ্ছিন্ন ও নির্ভুল রাখার চেষ্টা করি, তবে সেবা সর্বদা বিরতিহীন বা সম্পূর্ণ ত্রুটিমুক্ত থাকবে এমন কোনো নিশ্চয়তা দেওয়া হয় না।
              </p>
            </section>

            <section aria-labelledby="terms-liability" className="space-y-3">
              <h2
                id="terms-liability"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৮. দায়বদ্ধতার সীমাবদ্ধতা
              </h2>
              <p>
                প্রযোজ্য আইনের সর্বোচ্চ অনুমোদিত সীমা পর্যন্ত, এই ওয়েবসাইট বা এতে প্রকাশিত কোনো কনটেন্ট ব্যবহার, ব্যবহারে অক্ষমতা বা প্রবেশের কারণে উদ্ভূত কোনো পরোক্ষ, আনুষঙ্গিক, বিশেষ বা ফলস্বরূপ ক্ষতির জন্য {config.brandName} বা এর মালিক দায়ী থাকবেন না।
              </p>
            </section>

            <section aria-labelledby="terms-changes" className="space-y-3">
              <h2
                id="terms-changes"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ৯. শর্তাবলীর পরিবর্তন
              </h2>
              <p>
                ওয়েবসাইটের উন্নয়ন, পরিচালনাগত পরিবর্তন বা প্রয়োজন অনুসারে {config.brandName} যেকোনো সময় এই শর্তাবলী সংশোধন বা হালনাগাদ করতে পারে। সংশোধিত শর্তাবলী এই পেজে নতুন &ldquo;সর্বশেষ হালনাগাদ&rdquo; তারিখসহ প্রকাশিত হওয়ার সাথে সাথেই কার্যকর হবে।
              </p>
            </section>

            <section aria-labelledby="terms-contact" className="space-y-3">
              <h2
                id="terms-contact"
                className="font-display text-xl font-bold tracking-tight text-neutral-950"
              >
                ১০. যোগাযোগ
              </h2>
              <p>
                এই শর্তাবলী, কপিরাইট বিষয়ক প্রশ্ন বা সাধারণ যেকোনো মতামতের জন্য আমাদের{' '}
                <Link
                  href="/contact"
                  className="font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-700"
                >
                  যোগাযোগ
                </Link>{' '}
                পেজ ব্যবহার করুন অথবা আমাদের{' '}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-700"
                >
                  গোপনীয়তা নীতি
                </Link>{' '}
                পড়ুন।
              </p>
            </section>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
