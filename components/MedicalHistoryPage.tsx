import React from 'react';
import CatalogPage from './CatalogPage'; // Assuming we share the navbar component or structure, but for this page we'll rebuild the layout to match the mockup perfectly.

const MedicalHistoryPage: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white overflow-x-hidden flex flex-col min-h-screen">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-[#f0f2f4] dark:border-[#2a3b4d] bg-white dark:bg-[#1a2632] px-4 md:px-10 py-3 shadow-sm">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4 text-[#111418] dark:text-white">
            <div className="size-8 flex items-center justify-center bg-primary rounded-lg text-white">
              <span className="material-symbols-outlined">local_pharmacy</span>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] hidden md:block">MediStore Pro</h2>
          </div>
          {/* Search Bar */}
          <label className="hidden md:flex flex-col min-w-40 !h-10 max-w-64">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div className="text-[#617589] dark:text-[#9ca3af] flex border-none bg-[#f0f2f4] dark:bg-[#253341] items-center justify-center pl-4 rounded-l-lg border-r-0">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-0 border-none bg-[#f0f2f4] dark:bg-[#253341] focus:border-none h-full placeholder:text-[#617589] dark:placeholder:text-[#9ca3af] px-4 rounded-l-none border-l-0 pl-2 text-sm font-normal leading-normal" placeholder="Search medicines..." />
            </div>
          </label>
        </div>
        <div className="flex flex-1 justify-end gap-6 items-center">
          <div className="hidden lg:flex items-center gap-6">
            <a className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Shop Medicines</a>
            <a className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Lab Tests</a>
            <a className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Offers</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center justify-center size-10 rounded-full hover:bg-[#f0f2f4] dark:hover:bg-[#253341] text-[#111418] dark:text-white">
              <span className="material-symbols-outlined">shopping_cart</span>
            </button>
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-white dark:border-[#1a2632] shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCXusCxnpenL6LqrQUXzJ1rn2B1IZniqqvPJvCSLHygRV3STEz9qoFvIuH_nLM9mmVL9siCCzTPx7o5pHqexwAgUXm3clHHx9uQ0N7jcUrzCQxcfL6oZOAB5Jy9yW1hT8mfERvs5uwRNW0mQotAt2zdpfdVDaSQfLpmPSl-2tzSABftrYqf22hjzOztr6fsfb1TriymY_APY0afS8q53ZzZEZfXQZO_xYHoem8t78-S3EWN1l9pjVd3T_i3MoghvoaLDadS5GScDJlS")' }}></div>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="layout-container flex flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-10 py-8 gap-8">
        {/* Side Navigation (Left Column) */}
        <aside className="hidden lg:flex w-72 flex-col gap-6 shrink-0">
          {/* User Summary Card */}
          <div className="flex flex-col gap-4 p-5 bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3b4d]">
            <div className="flex gap-4 items-center">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfcjdP2MpjSFkSuysZaq52s8XhT1OO79letrq5ueJa-6lazPuJo3krzT8Nt2ElMa8QsixdKQ_4bcyBuq2gxmPt_opab8xaok3hWLKfSfjb8bw74yCKSDDqxHRExy4Ys2d9rGnktgrdrlHfGwDMpAttYbhYimGU3ti-gsf5imLn6rqt2-do9vuKF57VUa6Oj3n-xRgXQZCoiGbgK3NZcTQOu2nN804Ujgczsai2f66N-ei9EVP68tA_aWNrB5M_dDCBuo9FNtf6SuV8")' }}></div>
              <div className="flex flex-col">
                <h1 className="text-[#111418] dark:text-white text-base font-bold leading-normal">John Doe</h1>
                <p className="text-[#617589] dark:text-[#9ca3af] text-xs font-normal leading-normal">ID: #882109</p>
              </div>
            </div>
            <div className="h-px bg-[#f0f2f4] dark:bg-[#2a3b4d] w-full"></div>
            <div className="flex items-center gap-2 text-[#137fec] text-xs font-medium">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              <span>Verified Patient</span>
            </div>
          </div>
          {/* Navigation Links */}
          <nav className="flex flex-col gap-2 p-3 bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3b4d]">
            <a className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#f0f2f4] dark:hover:bg-[#253341] transition-colors group" href="#">
              <span className="material-symbols-outlined text-[#617589] dark:text-[#9ca3af] group-hover:text-[#111418] dark:group-hover:text-white">person</span>
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium">Profile</p>
            </a>
            <a className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#f0f2f4] dark:hover:bg-[#253341] transition-colors group" href="#">
              <span className="material-symbols-outlined text-[#617589] dark:text-[#9ca3af] group-hover:text-[#111418] dark:group-hover:text-white">location_on</span>
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium">Addresses</p>
            </a>
            <a className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary" href="#">
              <span className="material-symbols-outlined filled">description</span>
              <p className="text-primary text-sm font-bold">Medical History</p>
            </a>
            <a className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#f0f2f4] dark:hover:bg-[#253341] transition-colors group" href="#">
              <span className="material-symbols-outlined text-[#617589] dark:text-[#9ca3af] group-hover:text-[#111418] dark:group-hover:text-white">settings</span>
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium">Settings</p>
            </a>
          </nav>
          {/* Secure Badge */}
          <div className="flex items-center justify-center gap-2 p-4 mt-auto rounded-xl bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-100 dark:border-green-800/30">
            <span className="material-symbols-outlined text-sm">lock</span>
            <span className="text-xs font-medium">HIPAA Compliant & Secure</span>
          </div>
        </aside>

        {/* Main Content Area (Right Column) */}
        <main className="flex-1 flex flex-col gap-6 min-w-0">
          {/* Page Heading & Actions */}
          <div className="flex flex-wrap justify-between items-end gap-4 p-6 bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3b4d]">
            <div className="flex flex-col gap-2">
              <h1 className="text-[#111418] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">Medical History & Records</h1>
              <p className="text-[#617589] dark:text-[#9ca3af] text-base font-normal leading-normal max-w-xl">Manage your active prescriptions, view past orders, and track your key health metrics securely.</p>
            </div>
            <button className="flex items-center gap-2 px-5 h-11 bg-primary hover:bg-blue-600 text-white text-sm font-bold rounded-lg transition-all shadow-md hover:shadow-lg shrink-0">
              <span className="material-symbols-outlined text-[20px]">download</span>
              <span>Download Summary</span>
            </button>
          </div>

          {/* Vitals / Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Blood Type */}
            <div className="flex flex-col gap-1 p-6 bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3b4d] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-red-500">bloodtype</span>
              </div>
              <div className="flex items-center gap-2 text-[#617589] dark:text-[#9ca3af]">
                <span className="material-symbols-outlined text-red-500 text-sm filled">favorite</span>
                <p className="text-sm font-medium uppercase tracking-wider">Blood Type</p>
              </div>
              <p className="text-[#111418] dark:text-white text-3xl font-bold mt-2">O+</p>
              <p className="text-xs text-[#617589] dark:text-[#9ca3af] mt-1">Universal Donor</p>
            </div>
            {/* Allergies */}
            <div className="flex flex-col gap-1 p-6 bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3b4d] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-orange-500">warning</span>
              </div>
              <div className="flex items-center gap-2 text-[#617589] dark:text-[#9ca3af]">
                <span className="material-symbols-outlined text-orange-500 text-sm">warning</span>
                <p className="text-sm font-medium uppercase tracking-wider">Allergies</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="px-2 py-1 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 text-xs font-bold rounded">Penicillin</span>
                <span className="px-2 py-1 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 text-xs font-bold rounded">Peanuts</span>
              </div>
            </div>
            {/* Conditions */}
            <div className="flex flex-col gap-1 p-6 bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3b4d] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-primary">monitor_heart</span>
              </div>
              <div className="flex items-center gap-2 text-[#617589] dark:text-[#9ca3af]">
                <span className="material-symbols-outlined text-primary text-sm">monitor_heart</span>
                <p className="text-sm font-medium uppercase tracking-wider">Chronic Conditions</p>
              </div>
              <div className="flex items-center justify-between mt-2">
                <p className="text-[#111418] dark:text-white text-xl font-bold">Hypertension</p>
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded-full flex items-center gap-1">
                  <span className="size-1.5 bg-green-500 rounded-full"></span> Managed
                </span>
              </div>
            </div>
          </div>

          {/* Saved Prescriptions */}
          <div className="flex flex-col bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3b4d]">
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#f0f2f4] dark:border-[#2a3b4d]">
              <h2 className="text-[#111418] dark:text-white text-lg font-bold">Saved Prescriptions</h2>
              <a className="text-primary text-sm font-bold hover:underline" href="#">View All</a>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Upload New Card */}
                <button className="flex flex-col items-center justify-center gap-3 aspect-[3/4] rounded-lg border-2 border-dashed border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors group cursor-pointer">
                  <div className="size-12 rounded-full bg-white dark:bg-[#253341] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-primary text-2xl">add_a_photo</span>
                  </div>
                  <span className="text-primary font-bold text-sm">Upload New</span>
                </button>
                {/* Prescription 1 */}
                <div className="relative group cursor-pointer overflow-hidden rounded-lg aspect-[3/4] border border-[#e5e7eb] dark:border-[#2a3b4d]">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCduij9cyG7_SAPaw9urcFYp8xVF-I3HNuIR16O9ToiuJt46hLVtrUYdCd9nYioFpGdEcYq34NOE8JGVNPEAQF7BUs3kLQ8LUbvYUjHH0jsIitpuAmeYFBELhZpG5p89NcleQkRIKxSpH5Z-ZLHnjh7ahXn5gM-ENJea8boAc-Z-46sSoJJLNcI7zWfVbgIyl6VylOjsqI08Zzujo0s78Fd9cKRbObm4Ok_dSTyNVhFSNo9VM9ApBownh_pNPq25DeStTGQp49fusC8")' }}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
                  <div className="absolute bottom-0 left-0 w-full p-3">
                    <p className="text-white text-sm font-bold truncate">Rx - Oct 12, 2023</p>
                    <p className="text-white/70 text-xs truncate">Dr. S. Williams</p>
                  </div>
                </div>
                {/* Prescription 2 */}
                <div className="relative group cursor-pointer overflow-hidden rounded-lg aspect-[3/4] border border-[#e5e7eb] dark:border-[#2a3b4d]">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBYbPvrGEEMIfmOncHk07UoC-U9_7PGJpx6PWClCUx0VBrW3K4fZ67whPJgwz9lykCua-aYoBbngmxnyrFq4XakZMciRPu9jvUVn7FyaSIN7oDar3ImiO_Nca2T3S8y0EZCmeBj2Ewif8TGrx0c_bsWOAsHeIwuXP2iqsOqCAbmwh26bSlUvg441_Db4XIp_225BYbqEirhRde155DTYbRWpCM7bbKAlnD2qmBLWs-3EdObRnPCLVt-hBZ0IiEAEAsVe4zy-9B4w8M-")' }}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
                  <div className="absolute bottom-0 left-0 w-full p-3">
                    <p className="text-white text-sm font-bold truncate">Rx - Aug 05, 2023</p>
                    <p className="text-white/70 text-xs truncate">Cardiology Dept</p>
                  </div>
                </div>
                {/* Prescription 3 */}
                <div className="relative group cursor-pointer overflow-hidden rounded-lg aspect-[3/4] border border-[#e5e7eb] dark:border-[#2a3b4d]">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDW9wCkqpKQ1LsLTaEI-UlzqFYF6RPOIRDPQa-lpgtFY_vQuXOUxnlAqYB7Y4Ct4WQKA2MW04IVLkHPuxe1nQwhQOojr-nAttv-ys_UbNgwxFt2NTvLQ0h9_MNo5oYe6mAEsdbxMzFI-tw7X2fS80to8Rz0lo3J5_RpaY3ZTOyHZJo7s7HTnjBCrG_TPIyY6s-GGxAz6YPflCj6ryofbKyG92z43EdS-pucUFav5vtvHMVEU7gWBR72C7zEM5-iKFkrr8aM_3_RkgaK")' }}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
                  <div className="absolute bottom-0 left-0 w-full p-3">
                    <p className="text-white text-sm font-bold truncate">Rx - Jan 22, 2023</p>
                    <p className="text-white/70 text-xs truncate">Dr. Emily Chen</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order History Timeline */}
          <div className="flex flex-col bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3b4d]">
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#f0f2f4] dark:border-[#2a3b4d]">
              <h2 className="text-[#111418] dark:text-white text-lg font-bold">Past Orders</h2>
              {/* Filter/Sort */}
              <button className="flex items-center gap-1 text-[#617589] dark:text-[#9ca3af] text-sm font-medium hover:text-[#111418] dark:hover:text-white">
                <span>Last 6 Months</span>
                <span className="material-symbols-outlined text-[18px]">expand_more</span>
              </button>
            </div>
            <div className="flex flex-col">
              {/* Order Item 1 */}
              <div className="flex flex-col md:flex-row gap-4 p-6 border-b border-[#f0f2f4] dark:border-[#2a3b4d] hover:bg-[#f8fafc] dark:hover:bg-[#253341] transition-colors">
                <div className="flex flex-col md:w-48 shrink-0 gap-1">
                  <span className="text-[#111418] dark:text-white font-bold text-base">Oct 15, 2023</span>
                  <span className="text-[#617589] dark:text-[#9ca3af] text-sm">Order #4921</span>
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#617589] dark:text-[#9ca3af] text-[20px]">medication</span>
                    <span className="text-[#111418] dark:text-white font-medium">3 Items</span>
                    <span className="text-[#617589] dark:text-[#9ca3af] mx-1">•</span>
                    <span className="text-[#111418] dark:text-white font-bold">$45.00</span>
                  </div>
                  <p className="text-[#617589] dark:text-[#9ca3af] text-sm">Lisinopril 10mg, Aspirin 81mg, Multivitamins</p>
                </div>
                <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                    <span className="size-1.5 rounded-full bg-green-500"></span> Delivered
                  </span>
                  <button className="flex items-center justify-center px-4 py-2 border border-primary text-primary text-sm font-bold rounded-lg hover:bg-primary/5 transition-colors">
                    Reorder
                  </button>
                </div>
              </div>
              {/* Order Item 2 */}
              <div className="flex flex-col md:flex-row gap-4 p-6 border-b border-[#f0f2f4] dark:border-[#2a3b4d] hover:bg-[#f8fafc] dark:hover:bg-[#253341] transition-colors">
                <div className="flex flex-col md:w-48 shrink-0 gap-1">
                  <span className="text-[#111418] dark:text-white font-bold text-base">Sept 01, 2023</span>
                  <span className="text-[#617589] dark:text-[#9ca3af] text-sm">Order #4800</span>
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#617589] dark:text-[#9ca3af] text-[20px]">medication</span>
                    <span className="text-[#111418] dark:text-white font-medium">1 Item</span>
                    <span className="text-[#617589] dark:text-[#9ca3af] mx-1">•</span>
                    <span className="text-[#111418] dark:text-white font-bold">$12.50</span>
                  </div>
                  <p className="text-[#617589] dark:text-[#9ca3af] text-sm">Cetirizine (Allergy Relief) 10mg</p>
                </div>
                <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                    <span className="size-1.5 rounded-full bg-green-500"></span> Delivered
                  </span>
                  <button className="flex items-center justify-center px-4 py-2 border border-primary text-primary text-sm font-bold rounded-lg hover:bg-primary/5 transition-colors">
                    Reorder
                  </button>
                </div>
              </div>
              {/* Order Item 3 */}
              <div className="flex flex-col md:flex-row gap-4 p-6 hover:bg-[#f8fafc] dark:hover:bg-[#253341] transition-colors">
                <div className="flex flex-col md:w-48 shrink-0 gap-1">
                  <span className="text-[#111418] dark:text-white font-bold text-base">July 12, 2023</span>
                  <span className="text-[#617589] dark:text-[#9ca3af] text-sm">Order #4512</span>
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#617589] dark:text-[#9ca3af] text-[20px]">medication</span>
                    <span className="text-[#111418] dark:text-white font-medium">2 Items</span>
                    <span className="text-[#617589] dark:text-[#9ca3af] mx-1">•</span>
                    <span className="text-[#111418] dark:text-white font-bold">$28.90</span>
                  </div>
                  <p className="text-[#617589] dark:text-[#9ca3af] text-sm">Omega-3 Fish Oil, Vitamin D3</p>
                </div>
                <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                    <span className="size-1.5 rounded-full bg-green-500"></span> Delivered
                  </span>
                  <button className="flex items-center justify-center px-4 py-2 border border-primary text-primary text-sm font-bold rounded-lg hover:bg-primary/5 transition-colors">
                    Reorder
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MedicalHistoryPage;