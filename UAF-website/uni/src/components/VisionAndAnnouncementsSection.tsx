'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';

interface VisionAndAnnouncementsSectionProps {
  onOpenCalculator: () => void;
}

export const VisionAndAnnouncementsSection: React.FC<VisionAndAnnouncementsSectionProps> = ({
  onOpenCalculator
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const ANNOUNCEMENTS_LIST = [
    { day: '9', month: 'Dec', title: 'Schedule for Registration of University Graduates', subtext: 'Graduate registration schedule and application details', link: 'https://web.uaf.edu.pk/UploadFiles/Announcements/894c8d15-c988-4b83-8eaf-be4abea59333.pdf', isNew: true },
    { day: '8', month: 'Dec', title: 'Postgraduate Admission Spring 2026-27', subtext: 'Postgraduate programmes, eligibility, and spring admission schedule', link: 'https://web.uaf.edu.pk/UploadFiles/Announcements/6de17db1-8a5c-4061-ba89-04ec69caf0b8.pdf', isNew: true },
    { day: '20', month: 'Nov', title: 'Date Sheet for Mid Examinations (Theory), Winter Semester 2026-27', subtext: 'Theory examination schedule for the Winter semester', link: 'https://web.uaf.edu.pk/UploadFiles/Announcements/f00a7e52-d978-4d28-ba38-0728bd7b8ed4.PDF', isNew: true },
    { day: '3', month: 'Nov', title: 'Undergraduate First Semester Fee Voucher', subtext: 'Undergraduate fee voucher information', link: 'https://appserver1.uaf.edu.pk/', isNew: false },
    { day: '21', month: 'Oct', title: "Chief Minister's Honhaar Scholarship Program 2026", subtext: 'Scholarship announcement for eligible students', link: 'https://web.uaf.edu.pk/UploadFiles/Announcements/b4ab2fc4-b2be-4ba7-add7-7df6e15d7761.jpg', isNew: false },
    { day: '9', month: 'Oct', title: '4th Entry Test for Winter Semester 2026-27', subtext: 'Entry test notice for Winter Semester admissions', link: 'https://web.uaf.edu.pk/UploadFiles/Announcements/c919331c-1027-4103-adc5-cda08cda08cf.pdf', isNew: false }
  ];

  // Scroll Slide Effect #1: Slides in from Left-to-Right when scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28 bg-white border-b border-[#e5eaee] overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* Left Column: Vision 2050 Text Only (Slides Left-to-Right on Scroll) */}
          <div
            className={`lg:col-span-7 space-y-6 transition-all duration-1000 ease-out ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-24'
            }`}
          >
            {/* Main Top Heading (Increased Size) */}
            <div className="inline-flex items-center gap-3 text-[#1e3a7a] text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[2px] uppercase">
              <span className="w-10 h-[3.5px] bg-[#e8a62a] inline-block"></span>
              <span>Vision 2050</span>
            </div>

            {/* Sub-Heading Below (Reduced Size) */}
            <h2 className="font-serif-heading text-base sm:text-lg lg:text-xl font-bold text-[#071b2d] leading-snug tracking-tight">
              Rooted in history. Building for 2050.
            </h2>

            {/* Body Text */}
            <div className="space-y-4 text-[#46505a] text-[15px] sm:text-[16px] leading-[1.85] text-justify font-normal">
              <p>
                The foundation stone of UAF was laid in 1906 with the name of Punjab Agricultural College and Research Institute, Lyallpur which was upgraded as the West Pakistan Agricultural University, Lyallpur in 1961 and now the University of Agriculture, Faisalabad since 1973. In the 21st century, UAF will push across the frontiers of knowledge to create, in service to the public, unique interdisciplinary programs of teaching, research, and outreach essential for agricultural and rural development. UAF will become an exemplar of a university that prepares citizens as work force and for leadership in a diverse, global and technology-driven environment.
              </p>
              <p className="text-[#46505a] font-normal">
                For a knowledge-based economy, the university becomes a key element of innovation systems both as a creator of new knowledge and ideas based on research, and as a provider of human capital. The purpose of the Vision 2050 Strategic Framework is to articulate an action plan that defines a path to elevate UAF's position as one of the internationally recognized research universities and a gateway to knowledge for agricultural and rural development in Pakistan. It provides the overarching themes for more detailed plans that will be based on imperatives current for the time and that will shape strategic thinking during the respective planning cycles in the future years.
              </p>
            </div>

            {/* Read More Link */}
            <div className="pt-3">
              <a
                href="https://web.uaf.edu.pk/UploadFiles/Announcements/970f97f8-77b6-47c5-96e2-0d7e0b8bb45a.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 text-[#102a43] hover:text-blue-700 font-bold text-sm sm:text-base group transition-colors"
              >
                <span className="w-12 h-12 rounded-full bg-[#1d4e89] group-hover:bg-[#102a43] text-white flex items-center justify-center transition-all group-hover:translate-x-1.5 shadow-md">
                  <ArrowRight className="w-5 h-5" />
                </span>
                <span>Read the full Vision 2050 framework</span>
              </a>
            </div>

            {/* 4 Pillars Mini Highlight Badges (Staggered Slide + Hover Lift) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-[#e5eaee]">
              {[
                { num: '1906', label: '119+ Yrs Legacy', color: 'text-[#102a43]' },
                { num: 'Top 100', label: 'QS Agri Ranking', color: 'text-black' },
                { num: '7+', label: 'Main Faculties', color: 'text-[#e8a62a]' },
                { num: '150+', label: 'Degrees Offered', color: 'text-[#102a43]' }
              ].map((item, idx) => (
                <div
                  key={item.num}
                  style={{ transitionDelay: `${idx * 120}ms` }}
                  className={`bg-[#f7f5f0] p-3 rounded-lg border border-[#ddd6c9] text-center transition-all duration-700 hover:-translate-y-1.5 hover:border-[#1d4e89] hover:shadow-md cursor-pointer ${
                    isVisible
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-12'
                  }`}
                >
                  <span className={`font-serif-heading text-xl font-bold ${item.color} block`}>
                    {item.num}
                  </span>
                  <span className="text-[11px] text-[#46505a] font-semibold">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Announcements Card (Slides Left-to-Right with Delay on Scroll + Hover Slide) */}
          <div
            className={`lg:col-span-5 w-full transition-all duration-1000 delay-200 ease-out ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-20'
            }`}
          >
            <div className="bg-white border-t-4 border-[#1d4e89] rounded-sm shadow-xl p-6 sm:p-7 border-x border-b border-[#e5eaee] flex flex-col max-h-[580px] hover:shadow-2xl transition-shadow duration-500">

              <div className="flex items-center justify-between border-b border-[#e5eaee] pb-4 mb-4">
                <h3 className="font-serif-heading text-2xl sm:text-[28px] font-bold text-[#071b2d]">
                  Announcements
                </h3>
                <span className="text-[11px] font-bold text-black bg-[#e8eef9] px-2 py-0.5 rounded">
                  Live Feed 2026
                </span>
              </div>

              {/* Scrollable List */}
              <div className="overflow-y-auto pr-2 space-y-4 divide-y divide-[#e5eaee] max-h-[420px] custom-scrollbar">
                {ANNOUNCEMENTS_LIST.map((item, idx) => (
                  <div
                    key={idx}
                    className="pt-4 first:pt-0 flex gap-4 items-start group transition-transform duration-300 hover:translate-x-2"
                  >
                    {/* Date Block */}
                    <div className="shrink-0 w-12 h-12 bg-[#071b2d] text-white rounded flex flex-col items-center justify-center leading-none group-hover:bg-[#1d4e89] transition-colors shadow-xs">
                      <strong className="text-base font-bold">{item.day}</strong>
                      <span className="text-[10px] uppercase font-semibold mt-0.5">{item.month}</span>
                    </div>

                    {/* Announcement Content */}
                    <div className="flex-1 space-y-1">
                      <a
                        href={item.link}
                        target={item.link.startsWith('http') ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        className="font-bold text-sm text-[#18212b] group-hover:text-blue-700 transition-colors line-clamp-2 leading-snug flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>{item.title}</span>
                        {item.link.startsWith('http') && <ExternalLink className="w-3 h-3 text-stone-400 shrink-0 inline" />}
                      </a>
                      <p className="text-xs text-[#8b95a1] line-clamp-1">
                        {item.subtext}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fast Action Footer */}
              <div className="pt-4 mt-4 border-t border-[#e5eaee] flex items-center justify-between">
                <button
                  onClick={onOpenCalculator}
                  className="text-xs font-bold text-black hover:text-[#071b2d] flex items-center gap-1 cursor-pointer"
                >
                  <span>Admission Merit Calculator 2026</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href="#latest-events"
                  className="text-xs font-bold text-[#46505a] hover:text-blue-700"
                >
                  View All Notices →
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
