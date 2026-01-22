import React from 'react';

const PharmacistPortalPage: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-gray-100 overflow-hidden h-screen flex flex-col">
      <div className="flex h-full w-full overflow-hidden">
        {/* Sidebar Navigation */}
        <div className="w-64 flex-shrink-0 bg-white dark:bg-[#1a2632] border-r border-gray-200 dark:border-gray-800 flex flex-col h-full z-10">
          <div className="p-6 pb-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-primary aspect-square rounded-full size-10 flex items-center justify-center text-white font-bold text-xl">
                M
              </div>
              <div className="flex flex-col">
                <h1 className="text-gray-900 dark:text-white text-base font-bold leading-normal">MediStore</h1>
                <p className="text-gray-500 dark:text-gray-400 text-xs font-medium leading-normal">Pharmacist Portal</p>
              </div>
            </div>
          </div>
          <div className="flex-1 px-4 flex flex-col gap-2">
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 group transition-colors" href="#">
              <span className="material-symbols-outlined text-gray-500 group-hover:text-primary">grid_view</span>
              <span className="text-sm font-medium">Dashboard</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary dark:text-blue-400" href="#">
              <span className="material-symbols-outlined fill-1">fact_check</span>
              <span className="text-sm font-medium">Verification Queue</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 group transition-colors" href="#">
              <span className="material-symbols-outlined text-gray-500 group-hover:text-primary">history</span>
              <span className="text-sm font-medium">Order History</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 group transition-colors" href="#">
              <span className="material-symbols-outlined text-gray-500 group-hover:text-primary">inventory_2</span>
              <span className="text-sm font-medium">Inventory</span>
            </a>
          </div>
          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
              <div className="relative">
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDxcLsBvtwpKNSTdaYodTg81ed04540LyOq3JzKUQnHdmZA_c0UIQA5Mx-dNE4Ls2bVURxCsJM3XXzdMpPk3jYNgE8r62q2Hliwu46_cWhEaZ1Cl-WhegEmol9BLuBeMcmSeuQcrAvlrj4o4S63NtGGkd8jW9HSUyeCPlcaONEJiMZ_gZ-SmTIV3EKYpnYaePoIItpcF3BRxQMbT85NzzEE4ccAnp2noWzz6qgH2ZTATkauT8zmWTge2h_U8ZlcuHaIFe8buP3V997e")' }}></div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-[#1a2632] rounded-full"></span>
              </div>
              <div className="flex flex-col">
                <p className="text-gray-900 dark:text-white text-sm font-medium">Dr. John Doe</p>
                <p className="text-gray-500 dark:text-gray-400 text-xs">Senior Pharmacist</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Workspace */}
        <main className="flex-1 flex overflow-hidden bg-background-light dark:bg-background-dark">
          {/* Left Panel: Order Queue */}
          <div className="w-[400px] flex-shrink-0 flex flex-col border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a2632]">
            <div className="p-5 pb-0">
              <h3 className="text-gray-900 dark:text-white text-xl font-bold leading-tight mb-4">Verification Queue</h3>
              {/* Search Bar */}
              <div className="mb-4">
                <div className="flex w-full items-center rounded-lg bg-background-light dark:bg-gray-800 border border-transparent focus-within:border-primary/50 transition-colors">
                  <span className="material-symbols-outlined text-gray-500 pl-3">search</span>
                  <input className="w-full bg-transparent border-none focus:ring-0 text-sm py-2.5 text-gray-900 dark:text-white placeholder-gray-500" placeholder="Search Patient or Order ID" />
                </div>
              </div>
              {/* Filter Chips */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-white text-xs font-medium whitespace-nowrap">
                  All
                  <span className="bg-white/20 px-1.5 py-0.5 rounded text-[10px]">12</span>
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 text-xs font-medium whitespace-nowrap transition-colors">
                  Urgent
                  <span className="bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-[10px]">3</span>
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 text-xs font-medium whitespace-nowrap transition-colors">
                  Pending
                </button>
              </div>
            </div>
            {/* Order List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-3 flex flex-col gap-2">
              {/* Active Item */}
              <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 cursor-pointer relative group">
                <div className="absolute right-3 top-3 w-2 h-2 rounded-full bg-primary"></div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">Order #4921</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Alice Smith • 4m ago</p>
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                    Standard
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-gray-500 bg-white dark:bg-gray-800 px-2 py-1 rounded border border-gray-100 dark:border-gray-700">3 Items</span>
                  <span className="text-xs text-gray-500 bg-white dark:bg-gray-800 px-2 py-1 rounded border border-gray-100 dark:border-gray-700">Rx Upload</span>
                </div>
              </div>
              {/* List Item */}
              <div className="p-3 rounded-xl bg-white dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 hover:border-primary/30 cursor-pointer transition-all">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">Order #4920</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Robert Fox • 12m ago</p>
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300">
                    Urgent
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-gray-500 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded">1 Item</span>
                </div>
              </div>
              {/* List Item */}
              <div className="p-3 rounded-xl bg-white dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 hover:border-primary/30 cursor-pointer transition-all">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">Order #4918</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Esther Howard • 25m ago</p>
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                    Pending
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-gray-500 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded">5 Items</span>
                </div>
              </div>
              {/* List Item */}
              <div className="p-3 rounded-xl bg-white dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 hover:border-primary/30 cursor-pointer transition-all opacity-70">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">Order #4915</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Guy Hawkins • 42m ago</p>
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                    Verified
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Verification Workspace */}
          <div className="flex-1 flex flex-col h-full overflow-hidden relative">
            {/* Patient Header */}
            <header className="bg-white dark:bg-[#1a2632] border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex justify-between items-center shadow-sm z-10">
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 rounded-full h-12 w-12 flex items-center justify-center text-primary font-bold text-lg">
                  AS
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Alice Smith</h2>
                    <span className="bg-blue-100 text-primary text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wide">Patient</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mt-1">
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-base">calendar_today</span> 34 Years</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-base">female</span> Female</span>
                    <span className="flex items-center gap-1 text-red-500 bg-red-50 dark:bg-red-900/10 px-2 rounded-full"><span className="material-symbols-outlined text-base">warning</span> Allergies: Penicillin</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Order ID</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white font-mono">#4921</p>
              </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
              {/* Document Viewer (Main) */}
              <div className="flex-1 bg-gray-100 dark:bg-black flex flex-col relative">
                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-md text-white px-4 py-1.5 rounded-full flex gap-4 text-sm z-10 shadow-lg">
                  <button className="hover:text-primary transition-colors flex items-center gap-1"><span className="material-symbols-outlined text-sm">zoom_in</span> Zoom</button>
                  <button className="hover:text-primary transition-colors flex items-center gap-1"><span className="material-symbols-outlined text-sm">rotate_right</span> Rotate</button>
                  <button className="hover:text-primary transition-colors flex items-center gap-1"><span className="material-symbols-outlined text-sm">crop_free</span> Fit</button>
                </div>
                <div className="flex-1 p-8 overflow-auto flex items-center justify-center">
                  {/* Prescription Image Placeholder */}
                  <div className="bg-white shadow-2xl w-full max-w-2xl aspect-[3/4] relative overflow-hidden rounded-sm">
                    <div className="absolute inset-0 bg-cover bg-center opacity-90" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD_ZpUKhLOcmLHBOL6b1E-ZJ_VFwTB4QbRCGNAoFxYs9WdsetQV9UXGCJssgQlg449ivc6Jqi0hFbzFCPBX9Q9gQhSAoTc9ThFmy_DL0OlTtstDK4CZubfo4w6pTMaYEfWKB9S1_szaBOTzRyIFUNCJYVKy6GCNXepL_xrFsH2Plx-SUjzMVuo-uhTvA-_R8El7zBoOP7qZIrRinm5F_Gh2WhNnGhOgKjb4C_f862a30neTBC4FU8vK-RAO4PWpJKA1_cSY46S_K4B1")' }}></div>
                    {/* Overlay simulating scan lines/texture */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none"></div>
                  </div>
                </div>
              </div>

              {/* Right Sidebar: Medication Matcher */}
              <div className="w-[380px] bg-white dark:bg-[#1a2632] border-l border-gray-200 dark:border-gray-800 flex flex-col shadow-xl z-20">
                <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-[#15202b]">
                  <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">medication</span>
                    Detected Meds
                  </h3>
                  <span className="text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 px-2 py-0.5 rounded-full font-bold">2 Found</span>
                </div>
                <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                  {/* Medication Card 1 */}
                  <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-gray-800">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg">Amoxicillin</h4>
                      <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 text-xs px-2 py-1 rounded font-medium flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> In Stock
                      </span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-gray-600 dark:text-gray-400">
                        <span>Dosage:</span>
                        <span className="font-medium text-gray-900 dark:text-white">500mg</span>
                      </div>
                      <div className="flex justify-between text-gray-600 dark:text-gray-400">
                        <span>Frequency:</span>
                        <span className="font-medium text-gray-900 dark:text-white">Twice daily</span>
                      </div>
                      <div className="flex justify-between text-gray-600 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-700">
                        <span>Inventory:</span>
                        <span className="font-mono text-gray-900 dark:text-white">450 units</span>
                      </div>
                    </div>
                    <div className="mt-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded p-2 flex gap-2 items-start">
                      <span className="material-symbols-outlined text-red-500 text-sm mt-0.5">warning</span>
                      <p className="text-xs text-red-600 dark:text-red-300 leading-tight">Interaction Warning: Patient allergic to Penicillin. Verify carefully.</p>
                    </div>
                  </div>
                  {/* Medication Card 2 */}
                  <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-gray-800">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg">Paracetamol</h4>
                      <span className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 text-xs px-2 py-1 rounded font-medium flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span> Low Stock
                      </span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-gray-600 dark:text-gray-400">
                        <span>Dosage:</span>
                        <span className="font-medium text-gray-900 dark:text-white">500mg</span>
                      </div>
                      <div className="flex justify-between text-gray-600 dark:text-gray-400">
                        <span>Frequency:</span>
                        <span className="font-medium text-gray-900 dark:text-white">PRN (As needed)</span>
                      </div>
                      <div className="flex justify-between text-gray-600 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-gray-700">
                        <span>Inventory:</span>
                        <span className="font-mono text-gray-900 dark:text-white">20 units</span>
                      </div>
                    </div>
                  </div>
                  {/* Add Manual Entry Button */}
                  <button className="w-full border border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-3 text-gray-500 hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2 text-sm font-medium">
                    <span className="material-symbols-outlined">add_circle</span>
                    Add Medication Manually
                  </button>
                </div>
                {/* Action Bar */}
                <div className="p-5 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a2632] space-y-3">
                  <div className="flex gap-3">
                    <button className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-transparent border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-4 py-3 rounded-lg font-bold hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors">
                      <span className="material-symbols-outlined">close</span>
                      Reject
                    </button>
                    <button className="flex-[2] flex items-center justify-center gap-2 bg-primary text-white px-4 py-3 rounded-lg font-bold shadow-lg hover:bg-blue-600 hover:shadow-primary/30 transition-all">
                      <span className="material-symbols-outlined">check</span>
                      Approve Order
                    </button>
                  </div>
                  <p className="text-center text-xs text-gray-400">
                    By approving, you certify verification of dosage & interaction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PharmacistPortalPage;