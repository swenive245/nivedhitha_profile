import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Headphones,
  Layers,
  Mic,
  MousePointerClick,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Target,
  Video,
} from 'lucide-react';
import type { ShowcaseItem } from '../data/showcase';

interface ShowcaseCardProps {
  item: ShowcaseItem;
}

function MetaAdsVisual() {
  const placements = ['Instagram Reels', 'Facebook Feed', 'Stories', 'Threads Feed'];
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-[#54A5FF]/20 bg-[#071426] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#54A5FF]/15 pb-2.5">
          <span className="text-xs font-semibold text-white">
            Ads Manager — Multi-Placement Creative Preview
          </span>
          <span className="rounded-full bg-[#2878FF]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#54A5FF]">
            Advantage+ Ready
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {placements.map((placement) => (
            <div
              key={placement}
              className="rounded-lg border border-[#54A5FF]/15 bg-[#0B1D35] p-2.5"
            >
              <div className="flex items-center justify-between text-[10px] text-[#A9B8CC]">
                <span className="truncate font-medium text-white">{placement}</span>
                <Smartphone className="h-3 w-3 shrink-0 text-[#54A5FF]" aria-hidden="true" />
              </div>
              <div className="mt-2 flex aspect-[4/5] flex-col justify-between rounded-md border border-[#2878FF]/25 bg-gradient-to-b from-[#102642] to-[#071426] p-2">
                <span className="inline-block w-fit rounded bg-[#2878FF]/25 px-1.5 py-0.5 text-[9px] font-semibold text-[#54A5FF]">
                  Sponsored
                </span>
                <div className="space-y-1">
                  <div className="h-1.5 w-4/5 rounded bg-white/75" />
                  <div className="h-1.5 w-3/5 rounded bg-[#A9B8CC]/45" />
                </div>
                <div className="rounded bg-[#2878FF] py-1 text-center text-[9px] font-semibold text-white">
                  Learn More
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-4">
        {['Awareness', 'Traffic', 'Engagement', 'Leads'].map((obj) => (
          <div
            key={obj}
            className="flex items-center gap-2 rounded-xl border border-[#54A5FF]/15 bg-[#071426]/85 px-3 py-2 text-xs font-medium text-white"
          >
            <Target className="h-3.5 w-3.5 shrink-0 text-[#54A5FF]" aria-hidden="true" />
            <span>{obj}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function GoogleAdsVisual() {
  const campaignTypes = [
    { name: 'Search', desc: 'High-intent text ads on Google Search', icon: Search },
    { name: 'Performance Max', desc: 'Cross-channel reach across Google surfaces', icon: Sparkles },
    { name: 'Demand Gen', desc: 'Visual discovery on YouTube & Discover', icon: Layers },
    { name: 'Video Ads', desc: 'Targeted YouTube awareness & action ads', icon: Video },
    { name: 'Display', desc: 'Visual banner & remarketing reach', icon: MousePointerClick },
    { name: 'Shopping', desc: 'Product feed visibility for e-commerce', icon: ShoppingBag },
  ];

  return (
    <div className="rounded-xl border border-emerald-400/20 bg-[#071426] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-400/15 pb-2.5">
        <span className="text-xs font-semibold text-white">
          Google Ads — Campaign Objective & Format Selector
        </span>
        <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
          Conversion Tracked
        </span>
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {campaignTypes.map((type) => {
          const Icon = type.icon;
          return (
            <div
              key={type.name}
              className="rounded-xl border border-[#54A5FF]/15 bg-[#0B1D35] p-3"
            >
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span className="text-xs font-bold text-white">{type.name}</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#A9B8CC]">{type.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WebEcommerceVisual() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl border border-cyan-400/20 bg-[#071426] p-3.5">
        <div className="flex items-center justify-between text-[11px] text-[#A9B8CC]">
          <span className="font-semibold text-white">E-Commerce Homepage Concept</span>
          <Globe className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
        </div>
        <div className="mt-3 rounded-lg border border-cyan-400/15 bg-[#0B1D35] p-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-[11px] font-bold text-white">Brand Storefront</span>
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              WhatsApp Order
            </span>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2.5">
            <div className="col-span-2 flex items-center justify-center rounded-md border border-cyan-400/20 bg-[#102642] p-3">
              <ShoppingBag className="h-7 w-7 text-cyan-300" aria-hidden="true" />
            </div>
            <div className="col-span-3 space-y-2">
              <div className="h-2.5 w-4/5 rounded bg-white/80" />
              <div className="h-2 w-full rounded bg-[#A9B8CC]/30" />
              <div className="h-2 w-2/3 rounded bg-[#A9B8CC]/25" />
              <div className="flex gap-1.5 pt-1">
                <span className="rounded bg-cyan-500 px-2 py-1 text-[10px] font-semibold text-[#071426]">
                  Order Now
                </span>
                <span className="rounded border border-[#54A5FF]/30 px-2 py-1 text-[10px] text-white">
                  Explore
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-cyan-400/20 bg-[#071426] p-3.5">
        <div className="flex items-center justify-between text-[11px] text-[#A9B8CC]">
          <span className="font-semibold text-white">Product Series Landing Page</span>
          <Smartphone className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
        </div>
        <div className="mt-3 space-y-2 rounded-lg border border-cyan-400/15 bg-[#0B1D35] p-3">
          <span className="inline-block rounded-full bg-cyan-400/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
            Conversion-Focused UI
          </span>
          <p className="text-xs font-semibold text-white">
            Clear Offer • Trust Badges • Fast Mobile Checkout
          </p>
          <p className="text-[11px] leading-relaxed text-[#A9B8CC]">
            Structured for Shopify, WordPress, or custom React frontends with clean SEO metadata
            and mobile-first product highlights.
          </p>
        </div>
      </div>
    </div>
  );
}

function VoiceOverVisual() {
  const blocks = [
    {
      num: '01',
      title: 'Commercials & Ad Promos',
      desc: 'Persuasive voice overs tailored for Meta & YouTube video ads, Instagram Reels and promotional campaigns.',
    },
    {
      num: '02',
      title: 'Explainer & Brand Videos',
      desc: 'Clear, engaging narration for product demos, website walkthroughs, app launches and brand storytelling.',
    },
    {
      num: '03',
      title: 'Corporate & E-Learning',
      desc: 'Well-paced, authoritative delivery for training modules, educational lessons and business presentations.',
    },
    {
      num: '04',
      title: 'Podcasts & Phone IVR',
      desc: 'Crisp podcast intros/outros, automated welcome greetings, on-hold messages and announcements.',
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-violet-400/25 bg-[#071426] px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
            <Mic className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">Studio Voice Recording & Audio Production</p>
            <p className="text-[11px] text-[#A9B8CC]">Tamil & English • Custom Tone & Pacing</p>
          </div>
        </div>
        <Headphones className="h-5 w-5 text-violet-300" aria-hidden="true" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {blocks.map((block) => (
          <div
            key={block.num}
            className="rounded-xl border border-violet-400/20 bg-[#071426]/90 p-3.5"
          >
            <div className="flex items-center gap-2">
              <span className="rounded bg-violet-500/25 px-1.5 py-0.5 text-[10px] font-bold text-violet-200">
                {block.num}
              </span>
              <h4 className="text-xs font-bold text-white">{block.title}</h4>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#A9B8CC]">{block.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ShowcaseCard({ item }: ShowcaseCardProps) {
  return (
    <div className="surface-card relative overflow-hidden rounded-3xl p-5 sm:p-8">
      <div className="pointer-events-none absolute inset-0 bg-agency-grid opacity-45" aria-hidden="true" />

      <div className="relative z-10">
        {/* Top Badge & Title */}
        <div className="text-center">
          <span
            className="inline-flex items-center rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white"
            style={{ backgroundColor: item.accentHex }}
          >
            {item.badge}
          </span>
          <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {item.title}
          </h3>
          <p className="mx-auto mt-1.5 max-w-2xl text-sm text-[#A9B8CC]">{item.subtitle}</p>
        </div>

        {/* Visual Demonstration Frame */}
        <div className="mt-6">
          {item.visualType === 'meta-ads' && <MetaAdsVisual />}
          {item.visualType === 'google-ads' && <GoogleAdsVisual />}
          {item.visualType === 'web-ecommerce' && <WebEcommerceVisual />}
          {item.visualType === 'voice-over' && <VoiceOverVisual />}
        </div>

        {/* Capability Notes */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {item.capabilityNotes.map((note) => (
            <div
              key={note.label}
              className="rounded-xl border border-[#54A5FF]/15 bg-[#071426]/75 p-4"
            >
              <p className="flex items-center gap-2 text-xs font-bold text-white">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#54A5FF]" aria-hidden="true" />
                <span>{note.label}</span>
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A9B8CC]">{note.detail}</p>
            </div>
          ))}
        </div>

        {/* Bottom Capability Pill Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#54A5FF]/20 bg-[#071426] px-4 py-3 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-semibold text-white">
            {item.highlights.map((highlight, idx) => (
              <span key={highlight} className="inline-flex items-center gap-2">
                {idx > 0 && <span className="text-[#54A5FF]">•</span>}
                <span>{highlight}</span>
              </span>
            ))}
          </div>
          <Link
            to={`/contact?service=${encodeURIComponent(item.title)}`}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#54A5FF] hover:text-white"
          >
            <span>Enquire Now</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
