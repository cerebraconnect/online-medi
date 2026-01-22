import React from 'react';

const LandingPage: React.FC = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col font-display">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-sm">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto">
          <div className="flex items-center gap-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-2xl">local_pharmacy</span>
            </div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">MedFlow Pro</h2>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Catalog</a>
            <a className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">About Us</a>
            <a className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Investors</a>
            <a className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Support</a>
          </nav>
          <div className="flex gap-3">
            <button className="hidden sm:flex h-9 items-center justify-center rounded-lg px-4 text-sm font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors">
              Log in
            </button>
            <button className="flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-white shadow-sm hover:bg-primary/90 transition-colors">
              Register
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 max-w-[1280px] mx-auto">
        <div className="@container">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
            {/* Text Content */}
            <div className="flex flex-1 flex-col gap-6 lg:pr-10">
              <div className="flex flex-col gap-4">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary dark:bg-primary/10 dark:border-primary/30">
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                  <span>HIPAA Compliant Platform</span>
                </div>
                <h1 className="text-4xl font-black leading-[1.1] tracking-tighter text-slate-900 dark:text-white sm:text-5xl xl:text-6xl">
                  Secure Medical Supply <span className="text-primary">Procurement</span>
                </h1>
                <p className="text-lg font-normal leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
                  Streamline your pharmacy inventory with our compliant, digital-first ordering platform designed specifically for healthcare professionals and hospital networks.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all hover:-translate-y-0.5">
                  <span>Start Ordering</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
                <button className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 text-base font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-surface-dark dark:text-white dark:hover:bg-slate-800 transition-colors">
                  <span>View Catalog</span>
                </button>
              </div>
              <div className="mt-4 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex -space-x-2">
                  <div className="h-8 w-8 rounded-full bg-slate-200 border-2 border-white dark:border-background-dark bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCy3dxqqLIn7WVRSlfICjGbMajZCsGD6Rw-F2z_2CFLQK1IFlQ5N4aQPq6Qnjq9VMsCk3rOdD9hl0VATNREYsl1kTG2_7e2Bp96z_OKEaVBoo0Ctm4MN4Cbyrzhn-JjtmOP1PYUBUzFs-cCd9RCEkeFN1_YZ7wA2A1ICIzLiNpMn3SBN8XEu_-6hOFMTu_fCoTLa8lp2xAQZgVhlTf59EHMUy4WZnllbgCK5WxLQC2L6SiBWJ2GFSQab0fcOGiuDW8WBBD4HOJYBfrS')" }}></div>
                  <div className="h-8 w-8 rounded-full bg-slate-300 border-2 border-white dark:border-background-dark bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC-PfqM_6G81Ls3WRlw46BgYmN9UwlWQv8bjY_QOvv-qUbevGUZodmu6hW6wKBayY-XSiZ590Fsov_oJBdWZLav6dziGWirrKF0Rlx6ZRZNoeVqdx0usv9KJD_UJBYexqqV7YCEH6iIolzy5nsvgLCCVMkkbZQoC9wCB7oqLsYFU-H-9AuCX1Pr_oifsNKGlr3JEp2rbYt5ORPmJQxT9fRpQfCKYntNcPP8fkv-7iahJiRGBuo9F072YN8eKE2Jvg4skSLPkQ2Pg4Ev')" }}></div>
                  <div className="h-8 w-8 rounded-full bg-slate-400 border-2 border-white dark:border-background-dark bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBC7hmViqhGigjLwRgn_-kUv6tHFDHfWOT_9F4IRj3sEER_ErlLo7N4BA_DDrFADF4qoeRMrAQL_MFoCGJlt4EMF4NjZUPafWWQOLTUXQ2LBUEnig4ReokX1uTFUlmqQZ0R7kgO-m4CqX_XWlqs5GEOpMwU10KpQUCA9EJ8J1_lBJkJhnEjEBXPbdoGTA4Fv4GzD9_U1k1U80X_ILw7xEHXnXqZGi8k88I9-ixg-Zbe_huzBrQ9AZhdF2Zz_NulGGc620mSgXr-d1gX')" }}></div>
                </div>
                <p>Trusted by 2,000+ Pharmacists</p>
              </div>
            </div>
            {/* Hero Image */}
            <div className="flex-1 lg:h-auto">
              <div className="relative w-full overflow-hidden rounded-2xl bg-slate-100 shadow-2xl dark:bg-slate-800 aspect-[4/3]">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBju4brIkAorwFlmT8B6Lf0O2kp41U6hcPCL-oqBoJV0sD0S3gfHJPwaHIqCB_5hbQXWW9f9wg8AYqEQJVDDYvJgrR5n5EwgRix4Qq459cs09gzRdP00-CJAZAhVKwB97UsEttfT6EEYVf4P5nQjHbd_OfZ8pBLy1sAdByrPRkGq25EsSNqzRFyK0VBt5tCEjUmBTm_ROnNqSp3Xm1jqn37pt4-LBI4uLu9YNN4-bpW8kO1xoCe9JnVbR4_YYxi9_b3OjLDVQcgVhuW')" }}></div>
                {/* Floating Card Overlay */}
                <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-white/90 p-4 backdrop-blur-md dark:bg-surface-dark/90 sm:bottom-8 sm:left-8 sm:right-auto sm:max-w-xs border border-white/20 shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                      <span className="material-symbols-outlined">check_circle</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">Order Verified</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Ready for dispatch</p>
                    </div>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-700">
                    <div className="h-1.5 w-3/4 rounded-full bg-primary"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works / Workflow Section */}
      <div className="w-full bg-white py-16 dark:bg-surface-dark border-y border-slate-100 dark:border-slate-800">
        <div className="px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto">
          <div className="mb-12 flex flex-col items-center text-center">
            <span className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">Workflow Overview</span>
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Streamlined Ordering Process
            </h2>
            <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-300">
              Our 5-step digital workflow ensures regulatory compliance, inventory accuracy, and rapid speed from catalog to cold-chain delivery.
            </p>
          </div>
          {/* Workflow Steps Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {/* Step 1 */}
            <div className="step-connector group relative flex flex-col rounded-xl border border-slate-200 bg-background-light p-6 transition-all hover:border-primary/50 hover:shadow-lg dark:border-slate-700 dark:bg-background-dark dark:hover:border-primary/50">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-primary dark:bg-primary/20">
                  <span className="material-symbols-outlined text-2xl">search</span>
                </div>
                <span className="text-4xl font-black text-slate-100 dark:text-slate-800 group-hover:text-primary/10 transition-colors">01</span>
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">Browse</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Access real-time inventory and search thousands of verified SKUs.
              </p>
            </div>
            {/* Step 2 */}
            <div className="step-connector group relative flex flex-col rounded-xl border border-slate-200 bg-background-light p-6 transition-all hover:border-primary/50 hover:shadow-lg dark:border-slate-700 dark:bg-background-dark dark:hover:border-primary/50">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                  <span className="material-symbols-outlined text-2xl">upload_file</span>
                </div>
                <span className="text-4xl font-black text-slate-100 dark:text-slate-800 group-hover:text-indigo-500/10 transition-colors">02</span>
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">Upload</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Securely submit digital prescriptions or purchase orders (PO).
              </p>
            </div>
            {/* Step 3 */}
            <div className="step-connector group relative flex flex-col rounded-xl border border-slate-200 bg-background-light p-6 transition-all hover:border-primary/50 hover:shadow-lg dark:border-slate-700 dark:bg-background-dark dark:hover:border-primary/50">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400">
                  <span className="material-symbols-outlined text-2xl">fact_check</span>
                </div>
                <span className="text-4xl font-black text-slate-100 dark:text-slate-800 group-hover:text-purple-500/10 transition-colors">03</span>
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">Verify</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Automated AI checks against FDA & DEA regulatory databases.
              </p>
            </div>
            {/* Step 4 */}
            <div className="step-connector group relative flex flex-col rounded-xl border border-slate-200 bg-background-light p-6 transition-all hover:border-primary/50 hover:shadow-lg dark:border-slate-700 dark:bg-background-dark dark:hover:border-primary/50">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400">
                  <span className="material-symbols-outlined text-2xl">verified_user</span>
                </div>
                <span className="text-4xl font-black text-slate-100 dark:text-slate-800 group-hover:text-teal-500/10 transition-colors">04</span>
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">Approve</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Final digital sign-off by licensed pharmacists or admins.
              </p>
            </div>
            {/* Step 5 */}
            <div className="step-connector group relative flex flex-col rounded-xl border border-slate-200 bg-background-light p-6 transition-all hover:border-primary/50 hover:shadow-lg dark:border-slate-700 dark:bg-background-dark dark:hover:border-primary/50">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400">
                  <span className="material-symbols-outlined text-2xl">local_shipping</span>
                </div>
                <span className="text-4xl font-black text-slate-100 dark:text-slate-800 group-hover:text-green-500/10 transition-colors">05</span>
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">Deliver</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Same-day shipping via secured cold-chain logistics partners.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust / Partners Section */}
      <div className="w-full py-10 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto">
        <h3 className="text-center text-sm font-semibold uppercase tracking-wider text-slate-400 mb-8">
          Trusted Partners & Compliance Standards
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-70 grayscale transition-all hover:grayscale-0">
          <div className="flex items-center gap-2 text-xl font-bold text-slate-800 dark:text-slate-200">
            <span className="material-symbols-outlined text-3xl">security</span>
            <span>ISO 27001</span>
          </div>
          <div className="flex items-center gap-2 text-xl font-bold text-slate-800 dark:text-slate-200">
            <span className="material-symbols-outlined text-3xl">medical_services</span>
            <span>HIPAA Ready</span>
          </div>
          <div className="flex items-center gap-2 text-xl font-bold text-slate-800 dark:text-slate-200">
            <span className="material-symbols-outlined text-3xl">local_hospital</span>
            <span>FDA Compliant</span>
          </div>
          <div className="flex items-center gap-2 text-xl font-bold text-slate-800 dark:text-slate-200">
            <span className="material-symbols-outlined text-3xl">shield_person</span>
            <span>SOC2 Type II</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;