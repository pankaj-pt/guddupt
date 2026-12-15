const categories = [
  ["Latest Jobs", "नई सरकारी भर्तियां", "/latest-jobs"],
  ["Results", "सरकारी परीक्षा परिणाम", "/results"],
  ["Admit Cards", "एडमिट कार्ड अपडेट", "/admit-card"],
  ["Answer Keys", "उत्तर कुंजी", "/answer-key"],
  ["Syllabus", "सिलेबस और परीक्षा पैटर्न", "/syllabus"],
  ["State Jobs", "राज्यवार सरकारी नौकरियां", "/state"]
];

const demoJobs = [
  { title: "SSC Recruitment – Demo Listing", dept: "Staff Selection Commission", type: "Central Government", note: "Illustrative sample – not an active vacancy" },
  { title: "State Police Recruitment – Demo Listing", dept: "State Police Department", type: "State Government", note: "Illustrative sample – verify official notification" },
  { title: "Railway Recruitment – Demo Listing", dept: "Railway Recruitment Boards", type: "Central Government", note: "Illustrative sample – not an active vacancy" }
];

export default function Home() {
  return <main className="mx-auto min-h-screen max-w-7xl px-4 py-5 sm:px-6">
    <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 shadow-sm">
      <a href="/" className="text-3xl font-black tracking-tight text-blue-800">JOB<span className="text-orange-500">DOST</span></a>
      <nav className="flex flex-wrap gap-4 text-sm font-semibold text-slate-600">
        <a href="/latest-jobs">Latest Jobs</a><a href="/results">Results</a><a href="/admit-card">Admit Cards</a><a href="/state">State Jobs</a>
      </nav>
      <div className="rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800">हिंदी | English</div>
    </header>

    <section className="mt-6 rounded-3xl bg-gradient-to-r from-blue-950 to-blue-700 px-6 py-12 text-white sm:px-10">
      <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-200">Your Government Job Companion</p>
      <h1 className="max-w-3xl text-3xl font-black leading-tight sm:text-5xl">Find Government Jobs, Results & Exam Updates</h1>
      <p className="mt-4 max-w-2xl text-blue-100">केंद्र और राज्य सरकार की नौकरियां, रिजल्ट, एडमिट कार्ड और पूरी भर्ती प्रक्रिया – एक ही जगह।</p>
      <form action="/search" className="mt-7 flex max-w-2xl gap-2 rounded-xl bg-white p-2">
        <input name="q" aria-label="Search jobs" placeholder="Search jobs, exams, departments..." className="min-w-0 flex-1 px-3 py-2 text-slate-900 outline-none" />
        <button className="rounded-lg bg-orange-500 px-5 py-2 font-bold text-white">Search</button>
      </form>
    </section>

    <section className="mt-8">
      <div className="mb-4 flex items-end justify-between"><div><h2 className="text-2xl font-extrabold">Explore JOBDOST</h2><p className="text-sm text-slate-500">सरकारी नौकरी से जुड़ी हर जरूरी जानकारी</p></div></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{categories.map(([title, hindi, href]) => <a key={title} href={href} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><h3 className="text-lg font-bold text-blue-900">{title}</h3><p className="mt-1 text-sm text-slate-500">{hindi}</p></a>)}</div>
    </section>

    <section className="mt-9">
      <div className="mb-4 flex items-center justify-between"><h2 className="text-2xl font-extrabold">Latest Government Jobs</h2><span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">Demo data</span></div>
      <div className="grid gap-3 lg:grid-cols-3">{demoJobs.map(job => <article key={job.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-xs font-bold uppercase tracking-wide text-blue-700">{job.type}</p><h3 className="mt-2 text-lg font-bold">{job.title}</h3><p className="mt-1 text-sm text-slate-600">{job.dept}</p><p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs text-amber-900">{job.note}</p></article>)}</div>
    </section>

    <section className="mt-9 rounded-2xl bg-white p-6 shadow-sm"><h2 className="text-xl font-extrabold">Complete Recruitment Guidance</h2><p className="mt-2 text-slate-600">Understand eligibility, age limits, application steps, exam pattern, syllabus, admit cards, results and document verification. Always confirm dates and conditions from the official notification.</p></section>
    <footer className="mt-10 border-t border-slate-200 py-6 text-sm text-slate-500">© {new Date().getFullYear()} JOBDOST. Independent information portal; not a government website. <span className="mx-2">·</span><a href="/privacy-policy">Privacy</a><span className="mx-2">·</span><a href="/about">About</a></footer>
  </main>;
}
