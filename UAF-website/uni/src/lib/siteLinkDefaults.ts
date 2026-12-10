const destinations: Record<string, string> = {
  'VISION 2050 & HERITAGE': '/?section=vision',
  'VISION 2050': '/?section=vision',
  'FACULTIES & PROGRAMS': '/?page=faculty-staff',
  'FACULTY & PROGRAMS': '/?page=faculty-staff',
  'FACULTY AND STAFF': '/?page=faculty-staff',
  'FACULTY & STAFF': '/?page=faculty-staff',
  'RESEARCH & INNOVATION': 'https://oric.uaf.edu.pk/',
  'RESEARCH AND INNOVATION': 'https://oric.uaf.edu.pk/',
  'ORIC': 'https://oric.uaf.edu.pk/',
  'CAMPUS LIFE & GREEN SPACES': '/?section=explore-uaf',
  'CAMPUS LIFE AND GREEN SPACES': '/?section=explore-uaf',
  'EXPLORE YOUR FUTURE': '/?section=explore-uaf',
  'UNIVERSITY ADMINISTRATION': '/?section=administration',
  'LATEST NEWS & EVENTS': '/?section=latest-events',
  'MERIT CALCULATOR': '#merit-calculator',
  'ASK UAF GUIDE': '#advisor',
  'NEWS AND EVENTS': '/?page=news-and-events',
  'ANNUAL REPORTS': '/?page=annual-reports',
  'CAMPUS NEWS': '/?page=campus-news',
  'AGROMET BULLETIN': '/?page=agromet-bulletin',
  'AGROMENT BULLETIN': '/?page=agromet-bulletin',
  'JOURNALS': '/?page=journals',
  'SUSTAINABILITY POLICY': '/?page=sustainability-policy',
  'DOWNLOADS': '/?page=downloads',
  'JOBS': '/?page=jobs',
  'CAREERS & TENDERS': '/?page=jobs',
  'FACULTY AND STAFF DIRECTORY': '/?page=faculty-staff',
  'RTI': '/?page=rti',
  'RIGHT TO INFORMATION': '/?page=rti',
  'ACT, STATUES, RULES AND REGULATIONS': '/?page=act-statues-rules',
  'FORMER VICE CHANCELLORS': '/?page=former-vice-chancellors',
  'CONTROLLER OF EXAMINATIONS': '/?page=controller-examinations',
  'PUBLIC RELATIONS AND MEDIA': '/?page=public-relations',
  'DIRECTORATE OF PRESS & PUBLICATIONS': '/?page=press-publications',
  'DIRECTORATE OF ITRCDB': '/?page=itrcdb',
  'DIRECTORATE OF GRADUATE STUDIES': '/?page=graduate-studies',
  'DIRECTORATE OF PROCUREMENT AND INVENTORY CONTROL': '/?page=procurement-inventory',
  'DIRECTORATE OF STUDENT AFFAIRS': '/?page=student-affairs',
  'DIRECTORATE OF EXTERNAL LINKAGES': '/?page=external-linkages',
  'DIRECTORATE OF SPORTS': '/?page=sports',
  'DIRECTORATE OF FARMS': '/?page=farms',
  'DIRECTORATE OF OUTREACH': '/?page=outreach',
  'DIRECTORATE OF FINANCIAL ASSISTANCE AND UNIVERSITY ADVANCEMENT': '/?page=dfaua',
  'DIRECTORATE OF PLANNING AND DEVELOPMENT': '/?page=planning-development',
  'DIRECTORATE OF MONITORING & EVALUATION': '/?page=monitoring-evaluation',
  'BUSINESS INCUBATION CENTER': '/?page=business-incubation',
  'QUALITY ENHANCEMENT CELL': '/?page=quality-enhancement-cell',
  'SENIOR TUTOR OFFICE': '/?page=senior-tutor-office',
  "FOREIGN STUDENTS' ADVISOR": '/?page=foreign-students-advisor',
  'AGRI LEARN LMS': 'https://lms.uaf.edu.pk',
  'AGRILEARN LMS': 'https://lms.uaf.edu.pk',
  'SIS STUDENT PORTAL': 'https://sis.uaf.edu.pk',
  'ALUMNI': 'https://alumni.uaf.edu.pk/',
  'PKNC': 'https://pkncuaf.com/',
  'COMPLAINTS / SUGGESTIONS': 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=bAnfdXKL5Eibkcv3nYfuOumKB54nspVDniZ1E3aNzBNUN1hBMk9LS09DWlEwVFdZRzRUOVRQVDJBWS4u',
  'COMPLAINTS/SUGGESTIONS': 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=bAnfdXKL5Eibkcv3nYfuOumKB54nspVDniZ1E3aNzBNUN1hBMk9LS09DWlEwVFdZRzRUOVRQVDJBWS4u',
  'SCHEDULE A MEETING WITH VC': 'https://bookings.cloud.microsoft/book/ViceChancellorUAF@pern.onmicrosoft.com/s/WPAVUqvazU-frhK7rH1RvA2?ismsaljsauthenabled',
  'SCHEDULE A PERSONAL APPOINTMENT WITH VICE CHANCELLOR': 'https://bookings.cloud.microsoft/book/ViceChancellorUAF@pern.onmicrosoft.com/s/WPAVUqvazU-frhK7rH1RvA2?ismsaljsauthenabled',
};

export const normalizeSiteLinkLabel = (label?: string) => String(label || '')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&amp;/gi, '&')
  .replace(/[▾▼⌄]/g, '')
  .replace(/\s+/g, ' ')
  .trim()
  .toUpperCase();

export const getSiteLinkDestination = (label?: string) => destinations[normalizeSiteLinkLabel(label)];

export const withDefaultSiteLink = <T extends { text?: string; label?: string; url?: string; iconName?: string }>(element: T): T => {
  const iconDestination: Record<string, string> = {
    YouTube: 'https://www.youtube.com/channel/UCitvld56lqE3V1phrPrikyg',
    Facebook: 'https://www.facebook.com/UniversityOfAgricultureFaisalabadPakistan/',
    LinkedIn: 'https://www.linkedin.com/school/university-of-agriculture-faisalabad/',
  };
  const socialTarget = element.iconName ? iconDestination[element.iconName] : undefined;
  if (socialTarget) return { ...element, url: socialTarget };
  const target = getSiteLinkDestination(element.text || element.label);
  return target ? { ...element, url: target } : element;
};

export const refreshUniversityFooterDraft = <T extends { meta?: any; elements?: any[] }>(page: T): T => {
  const isUniversityFooter = page.meta?.template === 'site-footer' ||
    String(page.meta?.title || '').trim().toLowerCase() === 'university footer';
  if (!isUniversityFooter || !Array.isArray(page.elements)) return page;
  const socialX: Record<string, number> = { YouTube: 56, Facebook: 104, LinkedIn: 152 };
  const elements = page.elements
    .filter((element) => !(element.iconName === 'Instagram' || /instagram|meet vc secretariat/i.test(`${element.text || ''} ${element.label || ''}`)))
    .map((element) => {
      const refreshed = withDefaultSiteLink(element);
      if (element.iconName && socialX[element.iconName] !== undefined) {
        return { ...refreshed, x: socialX[element.iconName] };
      }
      if (element.type === 'hyperlink' && element.text === 'Faculties & Programs') {
        return { ...refreshed, text: 'Faculty & Staff', url: '/?page=faculty-staff' };
      }
      return refreshed;
    });
  return { ...page, meta: { ...page.meta, template: 'site-footer' }, elements };
};
