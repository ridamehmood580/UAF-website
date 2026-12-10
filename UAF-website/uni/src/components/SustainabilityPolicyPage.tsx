'use client';

import React from 'react';
import { ArrowDownToLine, Leaf, Sprout, Sun, Droplets, Recycle, Users, ShieldCheck, ExternalLink } from 'lucide-react';

const policyFiles = [
  { title: 'Climate Action Policy', file: '1_Climate_Action_Policy.pdf', icon: Sun, group: 'Climate & energy' },
  { title: 'Equity Policy', file: '2_Equity_Policy.pdf', icon: Users, group: 'People & community' },
  { title: 'Health Policy UAF', file: '3_Health_Policy_UAF.pdf', icon: ShieldCheck, group: 'People & community' },
  { title: 'Outreach Policy', file: '4_Outreach_Policy.pdf', icon: Sprout, group: 'People & community' },
  { title: 'Scholarship Policy for Sustainability', file: '5_Scholarship_Policy_for_Sustainability.pdf', icon: Leaf, group: 'People & community' },
  { title: 'Sustainability Policy Students Societies', file: '6_SUSTAINABILITY_POLICY_STUDENTS_SOCIETIES.pdf', icon: Users, group: 'People & community' },
  { title: 'Sustainable Investment Policy', file: '7_Sustainable_Investment_Policy.pdf', icon: Leaf, group: 'Operations' },
  { title: 'Sustainable Transportation Policy', file: '8_Sustainable_Transportation_Policy.pdf', icon: Sprout, group: 'Operations' },
  { title: 'Sustainable Anti Bribery and Anti Corruption Policy', file: '9_Sustainable_ANTI_BRIBERY_AND_ANTI_CORRUPTION_POLICY.pdf', icon: ShieldCheck, group: 'Operations' },
  { title: 'Sustainable Procurement Purchasing Policy', file: '10_Sustainible_Procurement_Purchasing_Policy.pdf', icon: Recycle, group: 'Operations' },
  { title: 'UAF Energy Policy 2024', file: '11_UAF_ENERGY_POLICY_2024.pdf', icon: Sun, group: 'Climate & energy' },
  { title: 'UAF Research on SDGs', file: '12_UAF_Research_on_SDGs.pdf', icon: Sprout, group: 'Research' },
  { title: 'Waste Policy', file: '13_Waste_Policy.pdf', icon: Recycle, group: 'Resources' },
  { title: 'Water Conservation and Rainwater Harvesting Policy', file: '14_WATER_CONSERVATION_AND_RAINWATER_HARVESTING_POLICY.pdf', icon: Droplets, group: 'Resources' },
  { title: "The Students' Council", file: '15_The_Students%27_Council.pdf', icon: Users, group: 'People & community' },
  { title: 'Harassment Committee', file: '16_Harassment_Committee.pdf', icon: ShieldCheck, group: 'People & community' },
  { title: 'Income & Expenditure Statement', file: '17_INCOME_%26_EXPENDITURE_STATEMENT.pdf', icon: ExternalLink, group: 'Governance' },
  { title: 'UAF Ethics Committee', file: '18_UAF_Ethics_Committee.pdf', icon: ShieldCheck, group: 'Governance' },
  { title: 'Anti Discrimination Policy', file: '19_Anti%20Discrimination%20policy.pdf', icon: Users, group: 'People & community' },
  { title: 'Disability Policy', file: '20_Disability%20policy.pdf', icon: Users, group: 'People & community' },
  { title: 'Distance Learning Policy', file: '21_Distance%20learning%20policy.pdf', icon: Leaf, group: 'Education' },
  { title: 'Outreach Projects', file: '22_Outreach%20Projects%20%28Education%2C%20Health%2C%20Information%20Services%2C%20reading%2C%20community%20engagement%2C%20tutorials%29.pdf', icon: Sprout, group: 'People & community' }
];

const officialFile = (file: string) => `https://web.uaf.edu.pk/UploadFiles/Misc/${file}`;

export function SustainabilityPolicyPage() {
  return <main className="min-h-screen bg-[#f7f8fa] text-[#10263a]">
    <section className="relative flex min-h-[440px] items-center overflow-hidden border-b border-[#c99738]/40 bg-[#071b2d] text-white md:min-h-[515px]">
      <div className="absolute inset-0"><img src="/uaf_facade_no_road.jpg" alt="University of Agriculture Faisalabad campus" className="h-full w-full scale-105 object-cover object-center" /><div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/75 via-[#071b2d]/50 to-[#071b2d]/25" /></div>
      <div className="relative z-10 w-full px-6 py-12 sm:px-12"><div className="max-w-4xl space-y-4">
        <span className="inline-flex rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-300">Sustainability &amp; Environment</span>
        <h1 className="font-serif-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px]">Sustainability <span className="font-medium italic text-[#e8a62a]">Policy</span></h1>
        <p className="max-w-3xl text-base leading-7 text-white">UAF policies and resources for climate action, energy, water, waste, equity, health, education, and community engagement.</p>
      </div></div>
    </section>

    <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div><p className="text-xs font-bold uppercase tracking-[.22em] text-[#bd8421]">Official UAF documents</p><h2 id="policy-library" className="mt-2 text-3xl font-bold text-[#173879] md:text-4xl">Sustainability policy library</h2></div>
        <span className="w-fit rounded-full border border-[#d9e0e8] bg-white px-4 py-2 text-sm font-semibold text-[#173879]">{policyFiles.length} documents</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {policyFiles.map(({ title, file, icon: Icon, group }, index) => <a key={file} href={officialFile(file)} target="_blank" rel="noreferrer" className="group flex min-h-36 items-start gap-4 rounded-2xl border border-[#e1e6ec] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#e8a62a] hover:shadow-lg">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#173879] text-[#f4bb4b] transition group-hover:bg-[#0a2135]"><Icon className="h-5 w-5" /></span>
          <span className="min-w-0 flex-1"><span className="block text-[11px] font-bold uppercase tracking-[.15em] text-[#bd8421]">{group} · {String(index + 1).padStart(2, '0')}</span><span className="mt-2 block font-semibold leading-5 text-[#142c43]">{title}</span><span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#173879]">Open policy <ArrowDownToLine className="h-4 w-4 text-[#bd8421]" /></span></span>
        </a>)}
      </div>
    </section>
  </main>;
}
