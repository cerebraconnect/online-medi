import React from 'react';

const ArchitecturePage: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white transition-colors duration-200 min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        {/* TopNavBar */}
        <div className="border-b border-solid border-[#f0f2f4] dark:border-[#2a3441] bg-white dark:bg-[#1a2632]">
          <div className="layout-container flex h-full grow flex-col">
            <div className="px-5 md:px-10 flex flex-1 justify-center py-3">
              <div className="layout-content-container flex flex-col w-full max-w-[1200px] flex-1">
                <header className="flex items-center justify-between whitespace-nowrap">
                  <div className="flex items-center gap-4 text-[#111418] dark:text-white">
                    <div className="size-8 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-3xl">dns</span>
                    </div>
                    <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">MediStore Architecture</h2>
                  </div>
                  <div className="hidden md:flex flex-1 justify-end gap-8">
                    <div className="flex items-center gap-6">
                      <a className="text-[#111418] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Overview</a>
                      <a className="text-[#111418] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Frontend</a>
                      <a className="text-[#111418] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Backend</a>
                      <a className="text-[#111418] dark:text-gray-300 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Security</a>
                    </div>
                    <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary hover:bg-primary/90 text-white text-sm font-bold leading-normal tracking-[0.015em] transition-all">
                      <span className="truncate">Download PDF</span>
                    </button>
                  </div>
                  {/* Mobile Menu Icon */}
                  <div className="md:hidden text-[#111418] dark:text-white">
                    <span className="material-symbols-outlined">menu</span>
                  </div>
                </header>
              </div>
            </div>
          </div>
        </div>

        <div className="layout-container flex h-full grow flex-col">
          <div className="px-5 md:px-10 flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col w-full max-w-[1200px] flex-1 gap-8">
              {/* PageHeading */}
              <div className="flex flex-wrap justify-between gap-3 p-4">
                <div className="flex min-w-72 flex-col gap-2">
                  <h1 className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">System Architecture</h1>
                  <p className="text-[#617589] dark:text-[#9ca3af] text-base font-normal leading-normal">High-level view of data flow, service integration, and infrastructure topology.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-[#1a2632] rounded border border-[#e5e7eb] dark:border-[#334155]">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                    <span className="text-xs font-medium text-[#617589] dark:text-[#9ca3af]">Sync</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-[#1a2632] rounded border border-[#e5e7eb] dark:border-[#334155]">
                    <div className="w-3 h-3 rounded-full border-2 border-dashed border-[#617589]"></div>
                    <span className="text-xs font-medium text-[#617589] dark:text-[#9ca3af]">Async</span>
                  </div>
                </div>
              </div>

              {/* Custom Diagram Section */}
              <div className="w-full bg-[#f8fafc] dark:bg-[#151f28] rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 md:p-12 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: "radial-gradient(#64748b 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
                
                {/* Diagram Grid */}
                <div className="relative z-10 flex flex-col gap-16 md:gap-20">
                  {/* Layer 1: Frontend Clients */}
                  <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 relative">
                    {/* Node 1 */}
                    <div className="flex-1 max-w-sm relative flex flex-col items-center">
                      <div className="bg-white dark:bg-[#1a2632] p-5 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary hover:shadow-md transition-all group cursor-pointer h-full w-full z-10">
                        <div className="flex items-start justify-between mb-4">
                          <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-md text-primary">
                            <span className="material-symbols-outlined">laptop_chromebook</span>
                          </div>
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Client</span>
                        </div>
                        <h3 className="text-lg font-bold text-[#111418] dark:text-white mb-1 group-hover:text-primary transition-colors">Public Storefront</h3>
                        <p className="text-sm text-[#617589] dark:text-slate-400">Next.js application serving product catalog and shopping cart.</p>
                      </div>
                      {/* Flow Line */}
                      <div className="hidden md:block absolute top-full left-1/2 -translate-x-1/2 h-20 w-px bg-slate-300 dark:bg-slate-700 -z-0"></div>
                      <span className="material-symbols-outlined text-3xl hidden md:block absolute -bottom-[4.5rem] left-1/2 -translate-x-1/2 text-slate-400 z-0">arrow_downward</span>
                    </div>

                    {/* Node 2 */}
                    <div className="flex-1 max-w-sm relative flex flex-col items-center">
                      <div className="bg-white dark:bg-[#1a2632] p-5 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary hover:shadow-md transition-all group cursor-pointer h-full w-full z-10">
                        <div className="flex items-start justify-between mb-4">
                          <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-md text-primary">
                            <span className="material-symbols-outlined">person_filled</span>
                          </div>
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Client</span>
                        </div>
                        <h3 className="text-lg font-bold text-[#111418] dark:text-white mb-1 group-hover:text-primary transition-colors">Patient Portal</h3>
                        <p className="text-sm text-[#617589] dark:text-slate-400">Secure React dashboard for prescription management & history.</p>
                      </div>
                      {/* Flow Line */}
                      <div className="hidden md:block absolute top-full left-1/2 -translate-x-1/2 h-20 w-px bg-slate-300 dark:bg-slate-700 -z-0"></div>
                      <span className="material-symbols-outlined text-3xl hidden md:block absolute -bottom-[4.5rem] left-1/2 -translate-x-1/2 text-slate-400 z-0">arrow_downward</span>
                    </div>
                  </div>

                  {/* Layer 2: API Gateway / Load Balancer */}
                  <div className="flex justify-center relative">
                    <div className="w-full max-w-2xl relative flex flex-col items-center">
                       <div className="bg-white dark:bg-[#1a2632] p-6 rounded-lg shadow-md border-l-4 border-l-primary border-y border-r border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all cursor-pointer w-full z-10 relative">
                        <div className="flex flex-col md:flex-row items-center gap-6">
                          <div className="p-3 bg-primary/10 rounded-full text-primary shrink-0">
                            <span className="material-symbols-outlined text-3xl">hub</span>
                          </div>
                          <div className="flex-1 text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                              <h3 className="text-xl font-bold text-[#111418] dark:text-white">API Gateway & Backend Core</h3>
                              <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300">Node.js</span>
                            </div>
                            <p className="text-sm text-[#617589] dark:text-slate-400">Handles authentication, request routing, order processing logic, and acts as the central orchestration layer.</p>
                          </div>
                          <div className="flex gap-4 border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-700 pt-4 md:pt-0 md:pl-6 shrink-0">
                            <div className="text-center">
                              <div className="text-xs text-slate-400 font-medium mb-1">Requests</div>
                              <div className="text-lg font-bold text-[#111418] dark:text-white">2.4k/s</div>
                            </div>
                            <div className="text-center">
                              <div className="text-xs text-slate-400 font-medium mb-1">Uptime</div>
                              <div className="text-lg font-bold text-green-600">99.9%</div>
                            </div>
                          </div>
                        </div>
                      </div>
                       {/* Flow Line */}
                      <div className="hidden md:block absolute top-full left-1/2 -translate-x-1/2 h-20 w-px bg-slate-300 dark:bg-slate-700 -z-0"></div>
                      <span className="material-symbols-outlined text-3xl hidden md:block absolute -bottom-[4.5rem] left-1/2 -translate-x-1/2 text-slate-400 z-0">arrow_downward</span>
                    </div>
                  </div>

                  {/* Layer 3: Services & Data */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full">
                    {/* Admin Panel */}
                    <div className="bg-white dark:bg-[#1a2632] p-5 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary transition-all group cursor-pointer flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-md text-indigo-600 dark:text-indigo-400">
                          <span className="material-symbols-outlined">admin_panel_settings</span>
                        </div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Internal</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#111418] dark:text-white group-hover:text-primary transition-colors">Admin Panel</h3>
                        <p className="text-xs text-[#617589] dark:text-slate-400 mt-1">Pharmacist verification workflow & inventory tools.</p>
                      </div>
                    </div>

                    {/* Database */}
                    <div className="bg-white dark:bg-[#1a2632] p-5 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary transition-all group cursor-pointer flex flex-col gap-3 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-2 opacity-10 pointer-events-none">
                        <span className="material-symbols-outlined text-6xl">database</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-md text-emerald-600 dark:text-emerald-400">
                          <span className="material-symbols-outlined">storage</span>
                        </div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Storage</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#111418] dark:text-white group-hover:text-primary transition-colors">Primary Database</h3>
                        <p className="text-xs text-[#617589] dark:text-slate-400 mt-1">PostgreSQL cluster storing PHI, orders, and products.</p>
                      </div>
                    </div>

                    {/* External Services */}
                    <div className="bg-white dark:bg-[#1a2632] p-5 rounded-lg shadow-sm border border-dashed border-slate-300 dark:border-slate-600 hover:border-primary dark:hover:border-primary transition-all group cursor-pointer flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-md text-amber-600 dark:text-amber-400">
                          <span className="material-symbols-outlined">cloud_sync</span>
                        </div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">3rd Party</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#111418] dark:text-white group-hover:text-primary transition-colors">External Services</h3>
                        <p className="text-xs text-[#617589] dark:text-slate-400 mt-1">Stripe Payments & FedEx/UPS Shipping APIs.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SectionHeader */}
              <div className="pt-8">
                <h2 className="text-[#111418] dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3">Component Breakdown</h2>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4">
                {/* Card 1: Frontend */}
                <div className="flex items-stretch justify-between gap-4 rounded-lg bg-white dark:bg-[#1a2632] p-5 shadow-[0_0_4px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800">
                  <div className="flex flex-[2_2_0px] flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <p className="text-[#111418] dark:text-white text-base font-bold leading-tight">Frontend Ecosystem</p>
                      <p className="text-[#617589] dark:text-slate-400 text-sm font-normal leading-normal">React / Next.js / Tailwind</p>
                    </div>
                    <p className="text-sm text-[#617589] dark:text-slate-400 line-clamp-2">
                      Optimized for SEO and accessibility. Uses SSR for fast initial loads and client-side hydration for interactivity.
                    </p>
                    <button className="flex items-center justify-center rounded-lg h-8 px-4 flex-row-reverse bg-[#f0f2f4] dark:bg-slate-700 text-[#111418] dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors pr-2 gap-1 text-sm font-medium leading-normal w-fit">
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      <span className="truncate">View Specs</span>
                    </button>
                  </div>
                  <div className="hidden sm:block w-32 bg-center bg-no-repeat bg-cover rounded-lg flex-1 bg-blue-50 dark:bg-slate-800" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAJT1uBINnhqYVDeqWU4-y8WGa-C8yn_AUK6GgWUceGIkDzeSA9XQM_DBSu8ZbbAQYTd1tSUvGwy5vZmJOGJMvJLLZOIBmk5kzuMIXDIl7MFAg3BBhbE-UTDDJAkKOhSZdVjZnAq87skl7xGOg71j7tnhC3-N2bcx28OMOkaYg2d6w5IW2wreFHXhFg3XWRxkfoebnlHeFWNeq97A1rYAkdPUluRfwzkh82WtZ3-NAIZG-uNoXeiTcVG5tAxn893vAyrIZrfMiIIdPd")' }}></div>
                </div>
                {/* Card 2: Backend */}
                <div className="flex items-stretch justify-between gap-4 rounded-lg bg-white dark:bg-[#1a2632] p-5 shadow-[0_0_4px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800">
                  <div className="flex flex-[2_2_0px] flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <p className="text-[#111418] dark:text-white text-base font-bold leading-tight">Backend API & Logic</p>
                      <p className="text-[#617589] dark:text-slate-400 text-sm font-normal leading-normal">Node.js / Express / Redis</p>
                    </div>
                    <p className="text-sm text-[#617589] dark:text-slate-400 line-clamp-2">
                      Restful API architecture with Redis caching layer for high-frequency inventory queries.
                    </p>
                    <button className="flex items-center justify-center rounded-lg h-8 px-4 flex-row-reverse bg-[#f0f2f4] dark:bg-slate-700 text-[#111418] dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors pr-2 gap-1 text-sm font-medium leading-normal w-fit">
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      <span className="truncate">View Specs</span>
                    </button>
                  </div>
                  <div className="hidden sm:block w-32 bg-center bg-no-repeat bg-cover rounded-lg flex-1 bg-purple-50 dark:bg-slate-800" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC-udjNM32DMG-OzBBd0KhHEndNxq70ZfEzU3nqiAKWD4AoXbwAWw_hzjOo__6-l1U5BybD1QmivbBj_9XVNNocjNwrS5gOEBzCU1ku7qT91h3GVd4GJTkO9Ln56J5lJ0MYXJVdl6ZAxh8LXBYlG4RYDNUwt-m1rdF7KKxnRHxz7_8_0hax3mAf5233uYfHG4pfEX3v3_wo-nDRyuCoPGqbAHTRutNctbyABpju_sd3oMH6Ch6F-1HmpGXaNJl-sDyOMGcCMl79uPzj")' }}></div>
                </div>
                {/* Card 3: Database */}
                <div className="flex items-stretch justify-between gap-4 rounded-lg bg-white dark:bg-[#1a2632] p-5 shadow-[0_0_4px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800">
                  <div className="flex flex-[2_2_0px] flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <p className="text-[#111418] dark:text-white text-base font-bold leading-tight">Data Persistence</p>
                      <p className="text-[#617589] dark:text-slate-400 text-sm font-normal leading-normal">PostgreSQL / AWS RDS</p>
                    </div>
                    <p className="text-sm text-[#617589] dark:text-slate-400 line-clamp-2">
                      Managed relational database with automated backups and read-replicas for scalability.
                    </p>
                    <button className="flex items-center justify-center rounded-lg h-8 px-4 flex-row-reverse bg-[#f0f2f4] dark:bg-slate-700 text-[#111418] dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors pr-2 gap-1 text-sm font-medium leading-normal w-fit">
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      <span className="truncate">View Specs</span>
                    </button>
                  </div>
                  <div className="hidden sm:block w-32 bg-center bg-no-repeat bg-cover rounded-lg flex-1 bg-emerald-50 dark:bg-slate-800" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA-sfiVjAUYHNn7PUyXgyq0TQ7JVhiGP3FqI4Te1ay6LkZ9OV8pP19z4THrUQuPZ9RGzxUfN0RUMPwXCttUZnuiIOeXsTBqwOfUQG7ewKrabcfjMqEYJEcLGoti817ZFD_xj-nvl_I08owUENrBDUxlMn_YDMMmRRtxGHWRYz7htdi2SpgcjopGsBMPB2zb1QARsbk4pTm5mXP2jq_96VfbPkLQKga9iPungVidXBaWndkOgiEbz4WjfEUYpSR_rcfGt9haAAeDtT7r")' }}></div>
                </div>
                {/* Card 4: Security */}
                <div className="flex items-stretch justify-between gap-4 rounded-lg bg-white dark:bg-[#1a2632] p-5 shadow-[0_0_4px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800">
                  <div className="flex flex-[2_2_0px] flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <p className="text-[#111418] dark:text-white text-base font-bold leading-tight">Security & Compliance</p>
                      <p className="text-[#617589] dark:text-slate-400 text-sm font-normal leading-normal">HIPAA / AES-256</p>
                    </div>
                    <p className="text-sm text-[#617589] dark:text-slate-400 line-clamp-2">
                      End-to-end encryption for patient data. Regular audits and intrusion detection systems.
                    </p>
                    <button className="flex items-center justify-center rounded-lg h-8 px-4 flex-row-reverse bg-[#f0f2f4] dark:bg-slate-700 text-[#111418] dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors pr-2 gap-1 text-sm font-medium leading-normal w-fit">
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      <span className="truncate">View Specs</span>
                    </button>
                  </div>
                  <div className="hidden sm:block w-32 bg-center bg-no-repeat bg-cover rounded-lg flex-1 bg-red-50 dark:bg-slate-800" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDCuaaPdk6I-ZKg_gXRjRWzwKDai8AY7q-Ie68KleN92FtX4KJhd2EThTOMVva3HBWWKIANH6QjcdjIwh-YMrDJlYMQ6SdwCxWS7QMqkeK5mPUxQYtAJc6V2XdWStdtplKXNoj9-1OH-dzWtftn7Potke9ImjQ_Et-zkX8OPvFRA842Y2v60dtNqYuTNWwbYzMX9AsQTwIpez-QVOpkP4id87HvQGrDmVT64V2EGIUk2vFMS480FpzEpG01wVgbstJUFxr7KWrurD12")' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitecturePage;