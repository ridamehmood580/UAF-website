'use client';

import React, { useMemo, useState } from 'react';
import { ArrowDownToLine, FileText, Search, X } from 'lucide-react';

const catalog = `General|SOPs for Processing Vehicle Requisition through e FOAS|2dd024d5-2bf7-4fba-9ec6-4ff80c94c669.pdf
General|Application Form for Fee Refund 1st Semester|9c4afd9e-98e3-4105-b649-0afb42a1b844.docx
General|Fee Refund Policy|ce6f2981-fe4f-4a05-8dc2-53b70eae76a8.pdf
General|Nomination Form for Elections|9ffd3c71-a1c7-47ee-a97b-32dd2372852b.docx
General|Energey Audit Performa 2026|5a2f5851-27d1-4cd7-91de-4acb41e2716f.pdf
Application Forms|Job Application Form for Development Projects (PDF)|ca0607c6-49f1-447d-b66a-148d9bafca26.pdf
Application Forms|Job Application Form for Visiting Faculty (Ms word)|a89d7787-cb97-4570-b5ed-ea7ed25290c4.docx
Application Forms|E 30 Form|c4c2a623-30b5-4810-8939-6c4a831c467b.pdf
Application Forms|Performa for course work program GS-12|ad5a4bc1-34e3-4a46-b4ce-caacd713bf39.pdf
Application Forms|Guidelines for preparation of Thesis|7547d0bc-72bd-4e21-9148-06dd50f5048d.pdf
Application Forms|Check List for the Thesis Submission|eba66fcf-acdd-49bd-8c5a-0acb81e68b3b.pdf
Application Forms|Application for Discontinuation of Studies|64c28914-340e-4315-ae06-943e3f80a692.jpg
Application Forms|Application for Rejoining|47e8db58-e9cb-4247-a415-69f4f06ec1e6.jpg
Application Forms|GS-5 Performa for Synopsis|906d95c1-1b2d-4308-9dd3-8940c9e43a15.jpg
Application Forms|Observation form of Thesis|5622581d-7280-4c27-8a5a-719525776b0d.pdf
Application Forms|Performa for Course Work|872d51fb-1572-4f01-b562-825a2dde7351.jpg
Application Forms|Affidavit-1|d9820d81-f20d-45ca-bc11-2f6771d0edc6.jpg
Application Forms|Affidavit-II|95433df0-a2d0-475f-88d9-3f8230b45739.jpg
Application Forms|Affidavit- Sports|94874e12-d5f3-4a55-806e-97ab4df2f4ab.jpg
Application Forms|List of Academically-Technologically Advance Countries|b2f5417f-c189-4340-afa3-0f47242126f8.pdf
Application Forms|Ph.D. Scholarship Form (Faculty Development) (MS Word)|f525b889-6ce5-437b-8235-0edb1250eecd.doc
Application Forms|Ph.D. Scholarship Form (Faculty Development) (PDF)|1a57bf96-db7f-458c-a83c-306e21e92b20.pdf
Application Forms|Proforma and Guidelines for the Ph.D Research Grants|42225b89-4511-4ab9-9901-fbe802bd8970.pdf
Application Forms|GRE (Subject) test|2df2bc8a-d6d9-4fed-a5b5-512f33cc75b3.pdf
Self Assessment Reports (SAR)|Self-Assessment Reports SARs proformas|2185e63a-d80b-4fe0-8882-2d5158396dd8.pdf
Smart Wifi Configuration|Configuration for Windows 7|eb2116d7-4316-4add-95bf-896893633222.pdf
Smart Wifi Configuration|Smart wifi-form: Staff|971c40a9-003d-4852-92df-0fd5383d841b.xlsx
Smart Wifi Configuration|Smart wifi-form: Students|10d85b46-0194-4561-b888-530e46b46979.xlsx
Admissions|Specimen of MCQs for Short Listing Test|7e0c9efa-fbf6-4f37-8176-8418d43e332c.docx
Admissions|Sample paper for entry test at UAF for 1st degree programs|6442883e-6e04-423b-8ccf-4733389f1882.docx
Admissions|Specimen of MCQs for Admission to PhD|c40099c8-2efa-4319-971d-a71d4a2949e1.docx
Admissions|Specimen of MCQs for Admission to M.Phil|e64457cf-d6d6-47a5-96be-f48f74ce9268.docx
Admissions|Specimen of MCQs for-Short Listing Test (Urdu)|aca93b48-9caa-462b-a8c7-fc58a5641905.docx
Miscellaneous|List of Registered Graduate|d979021c-b036-43df-8ee1-febeb49b15ea.pdf
Miscellaneous|Incubate Application Form|fa631bda-387b-4189-9c35-2019ff0f7ff5.pdf
Miscellaneous|Proforma Regarding Dual Nationality|0530d6e9-9472-4598-a935-cd45bc709b61.xlsx
Miscellaneous|Performa for Updating of Non-Teaching Officials/officers database|f669aaeb-d8c7-4877-937a-a663a9e992a0.jpg
Miscellaneous|Department Information Performa for Website (MS Word)|d0fd22cb-c088-413e-9d64-7c1ef3b52f51.doc
Miscellaneous|Department Information Performa for Website (PDF)|486b2368-b63e-4a58-8f89-228b82948ca5.pdf
Miscellaneous|Employee Information Performa for Website (MS Word)|4ce899af-9489-41b8-add7-e934389073cd.xlsx
Miscellaneous|Employee Information Performa for Website (PDF)|0f651bb0-4dbf-4630-aa40-624fe4b455b5.pdf
Miscellaneous|SOPs and TimeLine for Book Publishing|31a393ce-4359-4a4a-b567-e77a7ab6c5ca.pdf
Miscellaneous|Ph.D Approved Supervisor List|1d76be00-6094-475a-8961-70308d501b0e.pdf
Miscellaneous|Research Publications 2005, 2006, 2007-2008|f7cc627d-3ca8-4180-8e7b-16f50ecd6bcd.pdf
Miscellaneous|Performa for bicycle|adb6ce93-8474-4c9c-982b-2a5bb5b32379.pdf
Miscellaneous|UAF Bank Account for Wired Transfer of Funds|9fa6a6b4-70ab-4d1d-9eba-e8a9d76b3d67.jpg
Miscellaneous|Postgraduate Stay Request Form for Summer-2025|fd0f953e-ac69-4809-a5c3-b3eb84307c9c.pdf
Download Forms & Performa|Undergraduate boarder students Internee (Ms Word)|e3be1873-c48b-4847-bd2a-68baa5c1a4ad.docx
Download Forms & Performa|Undergraduate boarder students Internee|7045d688-bc6b-40e7-af4b-44c361e406f5.doc
Download Forms & Performa|Fee Schedule form|6eafcc80-4a38-4aeb-96e1-9cef7dd1781f.docx
Download Forms & Performa|Instructions for Fee Refund|586f2f9a-de0d-4d36-8ce4-1bce550cf811.docx
Download Forms & Performa|Stay Request Summer|81285125-7e08-4637-b0b5-257f9b8e54ae.docx
Download Forms & Performa|Stay Application Form|c06e0ff8-6789-4462-b0b5-a4b69bcbc32f.docx
Download Forms & Performa|No Marrage & Life Certificate|53bb1c84-4b93-49f1-bc59-eff536410d4c.pdf
Download Forms & Performa|V.P FUND New Acc opening Form|eef0cb4e-9b26-45c8-b766-dba60366daad.pdf
Download Forms & Performa|V.P Fund Advances Bill|d684aa6c-9667-469c-84ce-b774b918cead.docx
Download Forms & Performa|V.P FUND Advance Form|c152fa4e-4a65-4978-a28a-a88ab8df175a.pdf
Download Forms & Performa|Application Form|3431a870-3be6-4fcd-8ea0-0bdbb45b06fd.docx
Download Forms & Performa|Clearance Certificate for Pension|0095458f-9c1e-4955-8466-f78d4433b8cb.pdf
Download Forms & Performa|Proforma to get Official Email ID for Staff|e0ac1285-b28c-4daa-a149-b5ab1673b980.pdf
Download Forms & Performa|Proforma to get Official Email ID for Student|0b66b88c-d45c-4bee-a5f4-66292943009d.pdf
Download Forms & Performa|LMS Account Request Form|630ad497-17ad-4029-94c8-6b1cbafdad4e.pdf
Download Forms & Performa|MSDNA Form|1b1bf45d-0324-44ac-b483-8bcbd9f103e0.pdf
Download Forms & Performa|Concent Letter|f7cf7d8e-bbbf-4f29-a894-8642277a11ad.pdf
Download Forms & Performa|Health Profile Form|b23300e2-fddb-4244-b969-5f70acb26bb5.pdf
Download Forms & Performa|GS-12|74f3b80d-7b10-471a-8bef-d52bd3bb859f.pdf
Download Forms & Performa|Job Form (MS Word)|04ae551e-aff5-4388-974c-e2502d7401cd.doc
Download Forms & Performa|Job Form (PDF)|9da174e6-35da-4617-9476-e7c91a10dfcc.pdf
Download Forms & Performa|Book Bank Membership Form|f4d3b00d-90ab-4230-afe9-fe85e8da99ab.pdf
Download Forms & Performa|Staff Membership Form|d843ccd5-c058-44a7-83cf-0301cab3cbc8.pdf
Download Forms & Performa|Registration as Registered Graduate Form|92a148b6-1172-40d6-884f-333b2735df42.pdf
Download Forms & Performa|Paper format for PhD comprehensive examination|64765c97-64c5-4f82-ba6e-2d2ebef18baa.docx
Download Forms & Performa|Registration form E-2|3a78aa95-a4ee-4687-b801-8e35ae4f43a3.jpg
Download Forms & Performa|IA-I-UG-I|ccb88cb6-aad5-4cbb-b728-3c0a8d8af65d.pdf
Download Forms & Performa|UG-1 form BBA|4132edbc-9638-4b67-80d9-ce71433278e9.pdf
Download Forms & Performa|UG-1 form BBA (Agribusiness)|f0cede41-117d-4cf9-b209-9cf6e7d6da7c.pdf
Download Forms & Performa|Registration Form from newly admitted students (Form E-2)|87abe7b6-b53b-4e90-a130-62729b866372.pdf
Download Forms & Performa|Registration numbers from newly admitted students|4712b8ba-2541-440b-b288-6ab40d9ee35e.xlsx
Download Forms & Performa|Medium of Instruction Certificate Form|a50cee1b-e5f3-4b56-9e7b-7ff2e512069e.pdf
Download Forms & Performa|Educational Schalorship to Inservice University Employees out of BF Part-1|0b5a7c0d-af94-476a-b0c8-ea03e67d557c.pdf
Download Forms & Performa|Verification of Degree/Diploma/Certificate/Transcript form|5924b3ff-77a8-423f-9a8f-872f9adc60c3.pdf
Download Forms & Performa|NOC Prior to Launching New MS/M.Phil/Ph.D/Equivalent Programs at Universities/DAIs|525e701d-8656-4324-8fd3-55948eb19881.jpg
Download Forms & Performa|Application form Incomplete DMC|f028cbc3-4cc0-463d-961a-68ce894feb44.pdf
Download Forms & Performa|Application for Provisional Certificate|743be9bc-3f86-4d40-a014-b99e878808e1.pdf
Download Forms & Performa|Application form Final DMC|688c9723-968b-456e-a836-fd6619f1a00d.pdf
Download Forms & Performa|Application form Degree Absentia|675370e7-bcd4-4ce5-b255-eccc6bc9de91.pdf
Download Forms & Performa|Application form Duplicate/Revised Degree/Diploma/Certificate|3bd0ed56-18ec-4ef0-bf4f-2d3a767a4699.pdf
Download Forms & Performa|Application form Migration Certificate|82908d5c-b165-4f90-a9f8-bebe0bdad96e.pdf
Download Forms & Performa|Application Form for Agricultural Operations/Services (For Residents of UAF Housing Units)|8925028a-68db-4ffe-8b9e-070a744a4322.jpg
Download Forms & Performa|Two Years Associate Degree Programme (ADP) In Renewable Energy Technology (RET)|667a92e7-6ff3-4e95-b231-2649f8a4d1c6.PDF
Download Forms & Performa|Library Membership Form|0832e091-6fb4-4936-8671-2a3210376623.pdf
Download Forms & Performa|Library Clearance Form - if membership card is lost|c4bb75be-bdcf-4f29-b141-65b02bd6892d.pdf
Templates & Logos|UAF Logo (Transparent)|4d66dc5d-c153-4fd7-9384-b37cd46a5177.gif
Templates & Logos|UAF Logo with Text|0113fc4b-433b-4345-8843-72b16054ea12.gif
Templates & Logos|UAF Logo Black & White|d3f706c0-fb93-4d87-9756-a9f7d497ae81.jfif
Templates & Logos|UAF Logo Black & White (Transparent)|a6262bb5-7af5-450b-9dac-94ae11729a33.jfif
Award Lists|Presentation Award Soft v15.2 for Preparation and Submission of Results|e08ab076-2d1d-437f-8af8-c20cdeed3ed6.pdf`;

const files = catalog.split('\n').map((row) => {
  const [category, title, file] = row.split('|');
  return { category, title, file, url: `https://web.uaf.edu.pk/UploadFiles/Downloads/${file}` };
});
const categories = [...new Set(files.map((file) => file.category))];

export function DownloadsPage() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All downloads');
  const visibleFiles = useMemo(() => files.filter((file) =>
    (activeCategory === 'All downloads' || file.category === activeCategory) &&
    file.title.toLowerCase().includes(query.trim().toLowerCase())
  ), [activeCategory, query]);
  const grouped = useMemo(() => categories.map((category) => ({
    category,
    files: visibleFiles.filter((file) => file.category === category)
  })).filter((group) => group.files.length), [visibleFiles]);

  return <main className="min-h-screen bg-[#f7f8fa] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738]/40 bg-[#071b2d] text-white md:min-h-[430px]">
      <div className="absolute inset-0"><img src="/uaf_facade_no_road.jpg" alt="University of Agriculture Faisalabad campus" className="h-full w-full scale-105 object-cover object-center"/><div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/75 via-[#071b2d]/50 to-[#071b2d]/25"/></div>
      <div className="relative z-10 w-full px-6 py-12 sm:px-12"><div className="max-w-4xl space-y-4">
        <span className="inline-flex rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-300">University resources</span>
        <h1 className="font-serif-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px]">Downloads &amp; <span className="font-medium italic text-[#e8a62a]">Forms</span></h1>
        <p className="max-w-3xl text-base leading-7 text-white">Find official UAF applications, academic forms, admission resources, templates, and other downloadable files.</p>
      </div></div>
    </section>

    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#bd8421]">UAF document library</p><h2 className="mt-2 text-3xl font-bold text-[#173879]">Browse downloads</h2></div>
        <label className="flex h-12 w-full items-center gap-3 rounded-xl border border-[#d9e0e8] bg-white px-4 shadow-sm focus-within:border-[#173879] lg:max-w-md"><Search className="h-5 w-5 shrink-0 text-[#173879]"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search forms and files" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"/>{query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X className="h-4 w-4 text-slate-500"/></button>}</label>
      </div>
      <div className="mb-9 flex gap-2 overflow-x-auto pb-2" aria-label="Download categories">
        {['All downloads', ...categories].map((category) => <button key={category} type="button" onClick={() => setActiveCategory(category)} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCategory === category ? 'border-[#173879] bg-[#173879] text-white shadow-sm' : 'border-[#d9e0e8] bg-white text-[#173879] hover:border-[#c99738]'}`}>{category}</button>)}
      </div>
      {grouped.length ? <div className="space-y-10">
        {grouped.map(({ category, files: groupFiles }) => <section key={category}>
          <div className="mb-4 flex items-center justify-between border-b border-[#dce2e9] pb-3"><h3 className="text-xl font-bold text-[#173879]">{category}</h3><span className="rounded-full bg-[#e9edf3] px-3 py-1 text-xs font-bold text-[#526171]">{groupFiles.length}</span></div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{groupFiles.map((file) => <a key={file.file} href={file.url} target="_blank" rel="noreferrer" className="group flex min-h-[94px] items-center gap-3 rounded-xl border border-[#e1e6ec] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#c99738] hover:shadow-md">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173879] text-[#f4bb4b]"><FileText className="h-5 w-5"/></span>
            <span className="min-w-0 flex-1"><span className="block text-sm font-semibold leading-5 text-[#142c43]">{file.title}</span><span className="mt-1 block text-xs uppercase tracking-wide text-slate-500">{file.file.split('.').pop()} file</span></span>
            <ArrowDownToLine className="h-4 w-4 shrink-0 text-[#bd8421] transition group-hover:translate-y-0.5"/>
          </a>)}</div>
        </section>)}
      </div> : <div className="rounded-2xl border border-dashed border-[#cbd5df] bg-white px-6 py-14 text-center"><p className="font-semibold text-[#173879]">No files match that search.</p><button type="button" onClick={() => { setQuery(''); setActiveCategory('All downloads'); }} className="mt-3 text-sm font-bold text-[#a36f17] underline underline-offset-4">Show all downloads</button></div>}
    </section>
  </main>;
}
