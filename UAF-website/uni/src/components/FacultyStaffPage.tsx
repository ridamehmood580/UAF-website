'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BriefcaseBusiness, Mail, Phone, Search, UserRound, Users, X } from 'lucide-react';

type Employee = { id: string; name: string; designation: string; email: string; phone: string; image?: string };
type EmployeeGroup = 'Academic & research' | 'Administration & services';
const groupFor = (designation: string): EmployeeGroup => /professor|lecturer|research|scientist|instructor|teaching/i.test(designation) ? 'Academic & research' : 'Administration & services';

export function FacultyStaffPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<'All employees' | EmployeeGroup>('All employees');
  const [visibleCount, setVisibleCount] = useState(24);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/faculty-staff', { cache: 'no-store' })
      .then(async (response) => { if (!response.ok) throw new Error('Could not load the directory'); return response.json(); })
      .then((data) => { if (!cancelled) setEmployees(Array.isArray(data.items) ? data.items : []); })
      .catch(() => { if (!cancelled) setError('The directory is temporarily unavailable. Please try again.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return employees.filter((employee) => {
      const text = `${employee.name} ${employee.designation} ${employee.email} ${employee.phone}`.toLowerCase();
      return (group === 'All employees' || groupFor(employee.designation) === group) && (!search || text.includes(search));
    });
  }, [employees, group, query]);
  useEffect(() => setVisibleCount(24), [group, query]);
  useEffect(() => {
    if (!selectedEmployee) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelectedEmployee(null); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedEmployee]);

  return <main className="min-h-screen bg-[#f7f8fa] text-[#10263a]">
    <section className="relative flex min-h-[380px] items-center overflow-hidden border-b border-[#c99738]/40 bg-[#071b2d] text-white sm:min-h-[440px] md:min-h-[500px]">
      <div className="absolute inset-0"><img src="/uaf_facade_no_road.jpg" alt="University of Agriculture Faisalabad campus" className="h-full w-full scale-105 object-cover object-center"/><div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/80 via-[#071b2d]/55 to-[#071b2d]/25"/></div>
      <div className="relative z-10 w-full px-6 py-12 sm:px-12"><div className="max-w-4xl space-y-4">
        <span className="inline-flex rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-300">People behind UAF</span>
        <h1 className="font-serif-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px]">Faculty <span className="font-medium italic text-[#e8a62a]">&amp; Staff</span></h1>
        <p className="max-w-3xl text-base leading-7 text-white">Find the University’s academic, research, administrative, and professional team members.</p>
      </div></div>
    </section>

    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
      <div className="mb-7 grid gap-4 sm:grid-cols-2">
        <article className="flex items-center gap-4 rounded-2xl border border-[#e1e6ec] border-l-4 border-l-[#c99738] bg-white p-5 shadow-sm"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#173879] text-[#f4bb4b]"><Users className="h-6 w-6"/></span><div><p className="text-xs font-bold uppercase tracking-widest text-[#bd8421]">UAF directory</p><p className="mt-1 text-2xl font-extrabold text-[#173879]">{loading ? '…' : employees.length.toLocaleString()}<span className="ml-2 text-sm font-semibold text-slate-500">people</span></p></div></article>
        <article className="flex items-center gap-4 rounded-2xl border border-[#e1e6ec] border-l-4 border-l-[#c99738] bg-white p-5 shadow-sm"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#173879] text-[#f4bb4b]"><BriefcaseBusiness className="h-6 w-6"/></span><div><p className="text-xs font-bold uppercase tracking-widest text-[#bd8421]">Contact listings</p><p className="mt-1 text-2xl font-extrabold text-[#173879]">{loading ? '…' : employees.filter((employee) => employee.email || employee.phone).length.toLocaleString()}<span className="ml-2 text-sm font-semibold text-slate-500">email or phone</span></p></div></article>
      </div>

      <div className="mb-6 flex flex-col gap-5 rounded-2xl border border-[#e1e6ec] bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#bd8421]">Employee directory</p><h2 className="mt-2 text-2xl font-bold text-[#173879]">Find a colleague</h2><p className="mt-1 text-sm text-slate-600">{loading ? 'Loading directory…' : `${filtered.length.toLocaleString()} matching people`}</p></div>
        <label className="flex h-12 w-full items-center gap-3 rounded-xl border border-[#d9e0e8] bg-[#f8f9fa] px-4 focus-within:border-[#173879] lg:max-w-md"><Search className="h-5 w-5 shrink-0 text-[#173879]"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, position, or email" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"/>{query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X className="h-4 w-4 text-slate-500"/></button>}</label>
      </div>
      <div className="mb-7 flex flex-wrap gap-2" aria-label="Filter directory">
        {(['All employees', 'Academic & research', 'Administration & services'] as const).map((option) => <button key={option} type="button" aria-pressed={group === option} onClick={() => setGroup(option)} className={`rounded-full px-4 py-2.5 text-sm font-bold transition ${group === option ? 'bg-[#173879] text-white shadow-sm' : 'border border-[#d9e0e8] bg-white text-[#173879] hover:border-[#c99738]'}`}>{option}</button>)}
      </div>

      {error ? <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center text-amber-950">{error}<div><button type="button" onClick={() => window.location.reload()} className="mt-4 rounded-lg bg-[#173879] px-4 py-2 text-sm font-bold text-white">Try again</button></div></div>
        : loading ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 9 }, (_, i) => <div key={i} className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white"/>)}</div>
        : filtered.length === 0 ? <div className="rounded-2xl border border-dashed border-[#cbd5df] bg-white px-6 py-14 text-center"><p className="font-semibold text-[#173879]">No directory entries match your search.</p><button type="button" onClick={() => { setQuery(''); setGroup('All employees'); }} className="mt-3 text-sm font-bold text-[#a36f17] underline underline-offset-4">Clear filters</button></div>
        : <><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.slice(0, visibleCount).map((employee) => <article key={employee.id} className="overflow-hidden rounded-2xl border border-[#e1e6ec] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#c99738] hover:shadow-md">
          <div className="relative flex h-40 items-center justify-center overflow-hidden bg-[#eef1f5]"><div className="absolute inset-x-0 top-0 h-1 bg-[#c99738]"/>{employee.image ? <img src={employee.image} alt={employee.name} loading="lazy" className="h-full w-full object-cover"/> : <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white bg-white text-[#173879] shadow-sm"><UserRound className="h-10 w-10" strokeWidth={1.4}/></div>}</div>
          <div className="p-5"><div className="mb-3 flex flex-wrap gap-2"><span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#173879]">{groupFor(employee.designation)}</span></div><h3 className="text-lg font-extrabold leading-snug text-[#173879]">{employee.name}</h3><p className="mt-1 min-h-10 text-sm leading-5 text-slate-600">{employee.designation || 'UAF employee'}</p>
            <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">{employee.email && <a href={`mailto:${employee.email}`} className="flex min-w-0 items-center gap-2 text-sm text-slate-600 hover:text-[#173879]"><Mail className="h-4 w-4 shrink-0 text-[#bd8421]"/><span className="truncate">{employee.email}</span></a>}{employee.phone && <a href={`tel:${employee.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-2 text-sm text-slate-600 hover:text-[#173879]"><Phone className="h-4 w-4 shrink-0 text-[#bd8421]"/><span>{employee.phone}</span></a>}</div>
            <button type="button" onClick={() => setSelectedEmployee(employee)} className="mt-5 inline-flex w-full items-center justify-between rounded-xl bg-[#071b2d] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#173879]">View profile <ArrowRight className="h-4 w-4 text-[#f4bb4b]"/></button>
          </div>
        </article>)}</div>{filtered.length > visibleCount && <div className="mt-8 text-center"><button type="button" onClick={() => setVisibleCount((value) => value + 24)} className="rounded-xl border border-[#173879] bg-white px-6 py-3 text-sm font-bold text-[#173879] transition hover:bg-[#173879] hover:text-white">Show more faculty &amp; staff</button></div>}</>}
    </section>

    {selectedEmployee && <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#071b2d]/65 p-4" role="presentation" onClick={() => setSelectedEmployee(null)}><section role="dialog" aria-modal="true" aria-labelledby="employee-profile-title" className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}><div className="flex items-center justify-between bg-[#071b2d] px-6 py-5 text-white"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#f4bb4b]">UAF employee profile</p><h2 id="employee-profile-title" className="mt-1 text-xl font-bold">Contact details</h2></div><button type="button" onClick={() => setSelectedEmployee(null)} aria-label="Close profile" className="rounded-full p-2 hover:bg-white/10"><X className="h-5 w-5"/></button></div><div className="p-6"><div className="flex items-center gap-4"><div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#eef1f5] text-[#173879]">{selectedEmployee.image ? <img src={selectedEmployee.image} alt={selectedEmployee.name} className="h-full w-full object-cover"/> : <UserRound className="h-8 w-8"/>}</div><div><h3 className="text-xl font-extrabold text-[#173879]">{selectedEmployee.name}</h3><p className="mt-1 text-sm text-slate-600">{selectedEmployee.designation || 'UAF employee'}</p></div></div><div className="mt-6 space-y-3 border-t border-slate-100 pt-5">{selectedEmployee.email && <a href={`mailto:${selectedEmployee.email}`} className="flex items-center gap-3 text-sm text-[#173879]"><Mail className="h-4 w-4 text-[#bd8421]"/>{selectedEmployee.email}</a>}{selectedEmployee.phone && <a href={`tel:${selectedEmployee.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-3 text-sm text-[#173879]"><Phone className="h-4 w-4 text-[#bd8421]"/>{selectedEmployee.phone}</a>}</div></div></section></div>}
  </main>;
}
