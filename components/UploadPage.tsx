import React from 'react';

const UploadPage: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main-light dark:text-white font-display min-h-screen flex flex-col">
      {/* TopNavBar */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-800 bg-surface-light dark:bg-surface-dark px-6 py-4 lg:px-10 sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 text-primary dark:text-primary">
            <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg text-primary">
              <span className="material-symbols-outlined text-2xl">local_pharmacy</span>
            </div>
            <h2 className="text-text-main-light dark:text-white text-xl font-bold leading-tight tracking-tight">MediStore Pro</h2>
          </div>
          <nav className="hidden md:flex items-center gap-6 ml-4">
            <a className="text-text-sub-light dark:text-text-sub-light hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium leading-normal" href="#">Dashboard</a>
            <a className="text-primary font-bold text-sm leading-normal border-b-2 border-primary pb-0.5" href="#">Prescriptions</a>
            <a className="text-text-sub-light dark:text-text-sub-light hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium leading-normal" href="#">Orders</a>
            <a className="text-text-sub-light dark:text-text-sub-light hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium leading-normal" href="#">Support</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex w-64 items-center rounded-lg bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-700 px-3 py-2">
            <span className="material-symbols-outlined text-text-sub-light dark:text-text-sub-light text-[20px]">search</span>
            <input className="flex w-full bg-transparent px-2 text-sm text-text-main-light dark:text-white placeholder:text-text-sub-light focus:outline-none" placeholder="Search orders..." />
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-text-sub-light hover:text-primary transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-2 size-2 bg-red-500 rounded-full border-2 border-surface-light dark:border-surface-dark"></span>
            </button>
            <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-white dark:border-gray-700 shadow-sm relative group cursor-pointer">
              <div className="bg-center bg-no-repeat w-full h-full bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC07xPJIhbH6cd_PDGzCC0vLY-EV_iz3aeghWYM6J5thlOXUYz4hYdt7SYt9aqPCy_SvCun1jqWIoVKG8LQbpbhn-CXB7ToMlficW2hWQXqWImpI6n3uD_rX66HLClUSJyj3WJivss3CaMYQMlWKfCIURG6t-vFzT26xuycUur7EdilNWvWgJddeQRW1ZNgknJ3j_xuIiLoVJXzvNbWhAiat7nqMV-Jd65scPHMd4H6bRuHJPiNidr-XRkqtP2YcRuwra6LZByj-m2Y")' }}></div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 layout-container flex flex-col w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex mb-6">
          <ol className="flex items-center space-x-2">
            <li><a className="text-text-sub-light dark:text-text-sub-light hover:text-primary text-sm font-medium" href="#">Home</a></li>
            <li><span className="text-text-sub-light dark:text-text-sub-light text-sm">/</span></li>
            <li><a className="text-text-sub-light dark:text-text-sub-light hover:text-primary text-sm font-medium" href="#">My Prescriptions</a></li>
            <li><span className="text-text-sub-light dark:text-text-sub-light text-sm">/</span></li>
            <li><span className="text-primary font-medium text-sm">Upload New</span></li>
          </ol>
        </nav>

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-text-main-light dark:text-white text-3xl md:text-4xl font-extrabold tracking-tight mb-2">Upload New Prescription</h1>
          <p className="text-text-sub-light dark:text-text-sub-light text-base md:text-lg max-w-2xl">Securely upload your doctor's prescription for review. Our pharmacists will verify and process your order within 24 hours.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Upload & Form */}
          <div className="lg:col-span-8 space-y-8">
            {/* Upload Zone */}
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 sm:p-8">
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-primary/30 hover:border-primary/60 dark:border-primary/20 dark:hover:border-primary/50 rounded-xl bg-background-light/50 dark:bg-background-dark/30 py-12 px-6 transition-colors group cursor-pointer">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <span className="material-symbols-outlined text-primary text-4xl">cloud_upload</span>
                </div>
                <h3 className="text-text-main-light dark:text-white text-lg font-bold mb-2 text-center">Drag & drop your prescription here</h3>
                <p className="text-text-sub-light dark:text-text-sub-light text-sm text-center mb-6">Supports JPG, PNG, PDF up to 5MB.</p>
                <button className="bg-primary hover:bg-blue-600 text-white font-bold py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-[20px]">folder_open</span>
                  Select File
                </button>
              </div>
              {/* Trust Signals */}
              <div className="flex flex-wrap gap-3 mt-6 justify-center sm:justify-start">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border border-green-100 dark:border-green-800">
                  <span className="material-symbols-outlined text-[18px]">verified_user</span>
                  <span className="text-xs font-bold uppercase tracking-wide">HIPAA Compliant</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800">
                  <span className="material-symbols-outlined text-[18px]">lock</span>
                  <span className="text-xs font-bold uppercase tracking-wide">256-bit Encryption</span>
                </div>
              </div>
            </div>

            {/* Recent Activity / Upload History */}
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-text-main-light dark:text-white">Recent Uploads</h3>
                <a className="text-primary text-sm font-medium hover:underline" href="#">View All</a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-gray-800">
                      <th className="pb-3 text-xs font-semibold text-text-sub-light dark:text-text-sub-light uppercase tracking-wider pl-2">File Name</th>
                      <th className="pb-3 text-xs font-semibold text-text-sub-light dark:text-text-sub-light uppercase tracking-wider">Date</th>
                      <th className="pb-3 text-xs font-semibold text-text-sub-light dark:text-text-sub-light uppercase tracking-wider">Status</th>
                      <th className="pb-3 text-xs font-semibold text-text-sub-light dark:text-text-sub-light uppercase tracking-wider pr-2 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="group hover:bg-background-light dark:hover:bg-background-dark/50 transition-colors">
                      <td className="py-4 pl-2 border-b border-gray-50 dark:border-gray-800">
                        <div className="flex items-center gap-3">
                          <div className="bg-red-50 dark:bg-red-900/20 text-red-500 p-2 rounded-lg">
                            <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
                          </div>
                          <div>
                            <p className="font-medium text-text-main-light dark:text-white">Rx-Cardiology-Sep.pdf</p>
                            <p className="text-xs text-text-sub-light">2.4 MB</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-text-sub-light dark:text-text-sub-light border-b border-gray-50 dark:border-gray-800">Oct 24, 2023</td>
                      <td className="py-4 border-b border-gray-50 dark:border-gray-800">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
                          <span className="size-1.5 rounded-full bg-yellow-500"></span>
                          Under Review
                        </span>
                      </td>
                      <td className="py-4 pr-2 text-right border-b border-gray-50 dark:border-gray-800">
                        <button className="text-text-sub-light hover:text-primary transition-colors">
                          <span className="material-symbols-outlined">visibility</span>
                        </button>
                      </td>
                    </tr>
                    <tr className="group hover:bg-background-light dark:hover:bg-background-dark/50 transition-colors">
                      <td className="py-4 pl-2 border-b border-gray-50 dark:border-gray-800">
                        <div className="flex items-center gap-3">
                          <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-500 p-2 rounded-lg">
                            <span className="material-symbols-outlined text-[20px]">image</span>
                          </div>
                          <div>
                            <p className="font-medium text-text-main-light dark:text-white">IMG_20231010.jpg</p>
                            <p className="text-xs text-text-sub-light">4.1 MB</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-text-sub-light dark:text-text-sub-light border-b border-gray-50 dark:border-gray-800">Oct 10, 2023</td>
                      <td className="py-4 border-b border-gray-50 dark:border-gray-800">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                          <span className="size-1.5 rounded-full bg-green-500"></span>
                          Approved
                        </span>
                      </td>
                      <td className="py-4 pr-2 text-right border-b border-gray-50 dark:border-gray-800">
                        <button className="text-text-sub-light hover:text-primary transition-colors">
                          <span className="material-symbols-outlined">visibility</span>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column: Status & Instructions */}
          <div className="lg:col-span-4 space-y-6">
            {/* Status Tracker */}
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-6">
              <h3 className="text-lg font-bold text-text-main-light dark:text-white mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">timeline</span>
                Workflow Status
              </h3>
              <div className="relative pl-4 border-l-2 border-gray-100 dark:border-gray-700 space-y-8">
                {/* Step 1: Active */}
                <div className="relative group">
                  <span className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-white dark:ring-surface-dark"></span>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-primary">Uploaded</span>
                    <span className="text-xs text-text-sub-light dark:text-text-sub-light mt-1">Prescription received securely</span>
                  </div>
                </div>
                {/* Step 2: Pending */}
                <div className="relative group">
                  <span className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-gray-300 dark:bg-gray-600 ring-4 ring-white dark:ring-surface-dark"></span>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-text-sub-light dark:text-gray-400">Pharmacist Review</span>
                    <span className="text-xs text-text-sub-light/70 dark:text-gray-500 mt-1">Verification of details</span>
                  </div>
                </div>
                {/* Step 3: Pending */}
                <div className="relative group">
                  <span className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-gray-300 dark:bg-gray-600 ring-4 ring-white dark:ring-surface-dark"></span>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-text-sub-light dark:text-gray-400">Approved</span>
                    <span className="text-xs text-text-sub-light/70 dark:text-gray-500 mt-1">Ready for fulfillment</span>
                  </div>
                </div>
                {/* Step 4: Pending */}
                <div className="relative group">
                  <span className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-gray-300 dark:bg-gray-600 ring-4 ring-white dark:ring-surface-dark"></span>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-text-sub-light dark:text-gray-400">Preparing Order</span>
                    <span className="text-xs text-text-sub-light/70 dark:text-gray-500 mt-1">Packing and shipping</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Guidelines Card */}
            <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6 border border-blue-100 dark:border-blue-900/30">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-primary text-white p-1.5 rounded-md shadow-sm">
                  <span className="material-symbols-outlined text-[20px] block">lightbulb</span>
                </div>
                <h3 className="text-base font-bold text-text-main-light dark:text-white">Validation Checklist</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-text-sub-light dark:text-blue-100/80">
                  <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[18px] mt-0.5 shrink-0">check_circle</span>
                  <span>Doctor's signature and stamp must be clearly visible.</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-text-sub-light dark:text-blue-100/80">
                  <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[18px] mt-0.5 shrink-0">check_circle</span>
                  <span>Patient name must match the account holder.</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-text-sub-light dark:text-blue-100/80">
                  <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[18px] mt-0.5 shrink-0">check_circle</span>
                  <span>Prescription date must be within valid range (usually 30 days).</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-text-sub-light dark:text-blue-100/80">
                  <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[18px] mt-0.5 shrink-0">check_circle</span>
                  <span>Ensure the photo is not blurry or dark.</span>
                </li>
              </ul>
            </div>

            {/* Pharmacist Support */}
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 flex flex-col items-center text-center">
              <div className="h-14 w-14 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden mb-3 border-2 border-white dark:border-gray-600 shadow-md">
                <div className="w-full h-full bg-center bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuABUQU4ZQ9TBL-Q1NQUG1DCv_u7cfXxWSoSNFWGGHzH0tiB3U6KFvybnVdhtmAwjGq06X47Ti_hhox2Z70MKF03Kv8ak_P9DuXAeBzp2rUmeGrvB8f6k_KGKVhGbRVX7rMCeLNTwV6k_5Cf06KrvVGuGbmTtUlAC2IqUWa7nN6WyYiuOK_BRjUZnW5Tzk6sSc2MgVYZLNr9qGLOdXEBNMu1yFuoGetVelCZq1Bamme2HKNTU3n0ryWxySw7RyydM6xOzxqHQbLt6eYj")' }}></div>
              </div>
              <h4 className="font-bold text-text-main-light dark:text-white">Need help?</h4>
              <p className="text-xs text-text-sub-light mb-4">Our pharmacists are available 24/7</p>
              <button className="text-primary text-sm font-bold border border-primary/20 hover:bg-primary/5 rounded-lg px-4 py-2 w-full transition-colors">
                Start Chat
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-40">
        <button className="bg-primary hover:bg-blue-600 text-white p-4 rounded-full shadow-lg shadow-primary/30 transition-all hover:scale-105 flex items-center justify-center">
          <span className="material-symbols-outlined text-2xl">support_agent</span>
        </button>
      </div>
    </div>
  );
};

export default UploadPage;