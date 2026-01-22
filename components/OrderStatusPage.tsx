import React from 'react';

const OrderStatusPage: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white min-h-screen">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
        {/* Top Navigation */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e7eb] dark:border-[#2a3441] bg-white dark:bg-[#1a2632] px-10 py-3 sticky top-0 z-50">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 text-[#111418] dark:text-white">
              <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg text-primary">
                <span className="material-symbols-outlined icon-filled">medical_services</span>
              </div>
              <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">MediStore Pro</h2>
            </div>
            <nav className="hidden md:flex items-center gap-9">
              <a className="text-[#111418] dark:text-white text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Dashboard</a>
              <a className="text-primary text-sm font-bold leading-normal" href="#">Orders</a>
              <a className="text-[#111418] dark:text-white text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Inventory</a>
              <a className="text-[#111418] dark:text-white text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Settings</a>
            </nav>
          </div>
          <div className="flex flex-1 justify-end gap-8">
            <label className="hidden md:flex flex-col min-w-40 !h-10 max-w-64">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                <div className="text-[#617589] dark:text-[#9ca3af] flex border-none bg-[#f0f2f4] dark:bg-[#2a3441] items-center justify-center pl-4 rounded-l-lg border-r-0">
                  <span className="material-symbols-outlined text-[20px]">search</span>
                </div>
                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-0 border-none bg-[#f0f2f4] dark:bg-[#2a3441] focus:border-none h-full placeholder:text-[#617589] dark:placeholder:text-[#9ca3af] px-4 rounded-l-none border-l-0 pl-2 text-sm font-normal leading-normal" placeholder="Search orders..." />
              </div>
            </label>
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-white dark:border-[#2a3441] shadow-sm cursor-pointer" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDi47BUjFAf52DYqGhCk6O5vsItOqpiyJQ0MRBJ2r-0UOV2JaarNK6SjZZKpMa_HnJO-TenyLSDAjApvtxXu1MY8QbH2prgDVtbcIIWFLR4i-SOl0rAq_D7VSSw-cl5yF289QVDqYAH3PNt8PIwy1gsxKIZDphwUi_wpR4iFtNfa4mfbqchEvg8Z9H4CwXcA23QufskQ9rpOVuaRRbEwl9e4lZIDLYsx77sAKQ0XQSNgKfWeRTGn7Gx-igp-2LmOZJwS1sfoitRzm5D")' }}></div>
          </div>
        </header>

        <div className="layout-container flex h-full grow flex-col py-8 px-4 md:px-10 lg:px-20 xl:px-40 max-w-[1600px] mx-auto w-full">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[#617589] dark:text-[#9ca3af] mb-6">
            <a className="hover:text-primary hover:underline" href="#">Orders</a>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            <span className="text-[#111418] dark:text-white font-medium">#ORD-3492</span>
          </div>

          {/* Page Header */}
          <div className="flex flex-wrap justify-between items-start gap-4 mb-8 bg-white dark:bg-[#1a2632] p-6 rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3441]">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <h1 className="text-[#111418] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">Order #ORD-3492</h1>
                <span className="px-3 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-xs font-bold border border-yellow-200 dark:border-yellow-800">Processing</span>
              </div>
              <p className="text-[#617589] dark:text-[#9ca3af] text-sm font-normal leading-normal flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                Placed on Oct 24, 2023 at 10:30 AM
              </p>
            </div>
            <div className="flex gap-3">
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#f0f2f4] dark:bg-[#2a3441] text-[#111418] dark:text-white text-sm font-bold hover:bg-[#e5e7eb] dark:hover:bg-[#374151] transition-colors border border-transparent dark:border-[#374151]">
                <span className="mr-2 material-symbols-outlined text-[18px]">help</span>
                Need Help?
              </button>
              <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors shadow-md shadow-primary/20">
                <span className="mr-2 material-symbols-outlined text-[18px]">download</span>
                Invoice
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content: Timeline & Details */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              {/* Horizontal Visual Stepper */}
              <div className="bg-white dark:bg-[#1a2632] p-6 sm:p-8 rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3441]">
                <h2 className="text-lg font-bold text-[#111418] dark:text-white mb-8">Order Progress</h2>
                {/* Desktop Stepper */}
                <div className="hidden sm:block">
                  <div className="relative flex items-center justify-between w-full">
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-[#f0f2f4] dark:bg-[#374151] -translate-y-1/2 z-0 rounded-full"></div>
                    {/* Progress Bar Fill (First 3 steps completed) */}
                    <div className="absolute top-1/2 left-0 w-[50%] h-1 bg-green-500 -translate-y-1/2 z-0 rounded-full transition-all duration-1000 ease-out"></div>
                    
                    {/* Step 1: Created */}
                    <div className="relative z-10 flex flex-col items-center gap-2 group">
                      <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg ring-4 ring-white dark:ring-[#1a2632]">
                        <span className="material-symbols-outlined text-[16px] font-bold">check</span>
                      </div>
                      <span className="absolute top-10 text-xs font-bold text-green-600 dark:text-green-400 whitespace-nowrap">Created</span>
                    </div>
                    {/* Step 2: Verified */}
                    <div className="relative z-10 flex flex-col items-center gap-2 group">
                      <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg ring-4 ring-white dark:ring-[#1a2632]">
                        <span className="material-symbols-outlined text-[16px] font-bold">verified_user</span>
                      </div>
                      <span className="absolute top-10 text-xs font-bold text-green-600 dark:text-green-400 whitespace-nowrap">Verified</span>
                    </div>
                    {/* Step 3: Approved (Active) */}
                    <div className="relative z-10 flex flex-col items-center gap-2 group">
                      <div className="w-10 h-10 rounded-full bg-white dark:bg-[#1a2632] border-[3px] border-green-500 text-green-500 flex items-center justify-center shadow-lg shadow-green-500/20 ring-4 ring-white dark:ring-[#1a2632]">
                        <span className="material-symbols-outlined text-[20px] font-bold animate-pulse">thumbs_up_down</span>
                      </div>
                      <span className="absolute top-12 text-sm font-bold text-[#111418] dark:text-white whitespace-nowrap bg-white dark:bg-[#1a2632] px-2 py-0.5 rounded-full border border-green-200 dark:border-green-900 shadow-sm">Approved</span>
                    </div>
                    {/* Step 4: Packed */}
                    <div className="relative z-10 flex flex-col items-center gap-2 group">
                      <div className="w-8 h-8 rounded-full bg-[#f0f2f4] dark:bg-[#374151] border-2 border-[#d1d5db] dark:border-[#4b5563] text-[#9ca3af] flex items-center justify-center ring-4 ring-white dark:ring-[#1a2632]">
                        <span className="material-symbols-outlined text-[16px]">package_2</span>
                      </div>
                      <span className="absolute top-10 text-xs font-medium text-[#9ca3af] whitespace-nowrap">Packed</span>
                    </div>
                    {/* Step 5: Dispatched */}
                    <div className="relative z-10 flex flex-col items-center gap-2 group">
                      <div className="w-8 h-8 rounded-full bg-[#f0f2f4] dark:bg-[#374151] border-2 border-[#d1d5db] dark:border-[#4b5563] text-[#9ca3af] flex items-center justify-center ring-4 ring-white dark:ring-[#1a2632]">
                        <span className="material-symbols-outlined text-[16px]">local_shipping</span>
                      </div>
                      <span className="absolute top-10 text-xs font-medium text-[#9ca3af] whitespace-nowrap">Dispatched</span>
                    </div>
                    {/* Step 6: Delivered */}
                    <div className="relative z-10 flex flex-col items-center gap-2 group">
                      <div className="w-8 h-8 rounded-full bg-[#f0f2f4] dark:bg-[#374151] border-2 border-[#d1d5db] dark:border-[#4b5563] text-[#9ca3af] flex items-center justify-center ring-4 ring-white dark:ring-[#1a2632]">
                        <span className="material-symbols-outlined text-[16px]">home_pin</span>
                      </div>
                      <span className="absolute top-10 text-xs font-medium text-[#9ca3af] whitespace-nowrap">Delivered</span>
                    </div>
                  </div>
                </div>
                {/* Mobile Vertical Stepper Fallback */}
                <div className="block sm:hidden space-y-6 pl-2">
                  {/* Step 1 */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[16px]">check</span>
                      </div>
                      <div className="h-full w-0.5 bg-green-500 my-1"></div>
                    </div>
                    <div className="pb-4">
                      <p className="font-bold text-green-600 dark:text-green-400">Order Created</p>
                      <p className="text-xs text-[#617589] dark:text-[#9ca3af]">Oct 24, 10:30 AM</p>
                    </div>
                  </div>
                  {/* Step 2 */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[16px]">verified_user</span>
                      </div>
                      <div className="h-full w-0.5 bg-green-500 my-1"></div>
                    </div>
                    <div className="pb-4">
                      <p className="font-bold text-green-600 dark:text-green-400">Verified</p>
                      <p className="text-xs text-[#617589] dark:text-[#9ca3af]">Oct 24, 10:45 AM</p>
                    </div>
                  </div>
                  {/* Step 3 (Active) */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full border-2 border-green-500 bg-white dark:bg-[#1a2632] text-green-500 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[16px]">thumbs_up_down</span>
                      </div>
                      <div className="h-full w-0.5 bg-[#f0f2f4] dark:bg-[#374151] my-1"></div>
                    </div>
                    <div className="pb-4">
                      <p className="font-bold text-[#111418] dark:text-white">Approved</p>
                      <p className="text-xs text-[#617589] dark:text-[#9ca3af]">Pending packing</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Activity Log */}
              <div className="bg-white dark:bg-[#1a2632] p-6 rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3441]">
                <h2 className="text-lg font-bold text-[#111418] dark:text-white mb-6">Activity Log</h2>
                <div className="grid grid-cols-[40px_1fr] gap-x-2 px-0 md:px-4">
                  {/* Log Item 1 */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="size-8 rounded-full bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    </div>
                    <div className="w-[1.5px] bg-[#dbe0e6] dark:bg-[#374151] h-full grow min-h-[40px]"></div>
                  </div>
                  <div className="flex flex-1 flex-col pb-8 pt-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[#111418] dark:text-white text-base font-bold leading-normal">Order Approved</p>
                        <p className="text-[#617589] dark:text-[#9ca3af] text-sm font-normal leading-normal">Inventory check successful. Payment captured.</p>
                      </div>
                      <p className="text-[#617589] dark:text-[#9ca3af] text-xs font-medium whitespace-nowrap">11:00 AM</p>
                    </div>
                  </div>
                  {/* Log Item 2 (Highlighted for Verification) */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center ring-4 ring-white dark:ring-[#1a2632] z-10">
                      <span className="material-symbols-outlined icon-filled text-[18px]">verified</span>
                    </div>
                    <div className="w-[1.5px] bg-[#dbe0e6] dark:bg-[#374151] h-full grow min-h-[40px]"></div>
                  </div>
                  <div className="flex flex-1 flex-col pb-8 pt-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-[#111418] dark:text-white text-base font-bold leading-normal">Prescription Verified</p>
                          <span className="bg-primary/10 text-primary text-[10px] uppercase font-bold px-2 py-0.5 rounded">Compliance</span>
                        </div>
                        <p className="text-[#617589] dark:text-[#9ca3af] text-sm font-normal leading-normal mt-1">
                          Verified by <span className="font-medium text-[#111418] dark:text-white">Dr. Sarah Smith</span> (Lic #MD-9921).
                          Dosage confirmed appropriate.
                        </p>
                        {/* Prescription Thumbnail Card */}
                        <div className="mt-3 flex items-center gap-3 p-3 bg-background-light dark:bg-[#101922] rounded-lg border border-[#e5e7eb] dark:border-[#374151] max-w-sm cursor-pointer hover:border-primary/50 transition-colors group">
                          <div className="size-10 bg-white dark:bg-[#2a3441] rounded flex items-center justify-center text-primary shadow-sm">
                            <span className="material-symbols-outlined">description</span>
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-bold text-[#111418] dark:text-white group-hover:text-primary">prescription_upload_v2.pdf</p>
                            <p className="text-[10px] text-[#617589] dark:text-[#9ca3af]">2.4 MB • Uploaded by Patient</p>
                          </div>
                          <span className="material-symbols-outlined text-[#617589] dark:text-[#9ca3af] text-[18px]">visibility</span>
                        </div>
                      </div>
                      <p className="text-[#617589] dark:text-[#9ca3af] text-xs font-medium whitespace-nowrap">10:45 AM</p>
                    </div>
                  </div>
                  {/* Log Item 3 */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="size-8 rounded-full bg-[#f0f2f4] dark:bg-[#374151] text-[#617589] dark:text-[#9ca3af] flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
                    </div>
                    <div className="w-[1.5px] bg-transparent h-2 grow"></div> {/* End of line */}
                  </div>
                  <div className="flex flex-1 flex-col pt-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[#111418] dark:text-white text-base font-bold leading-normal">Order Created</p>
                        <p className="text-[#617589] dark:text-[#9ca3af] text-sm font-normal leading-normal">Order placed via Web Platform.</p>
                      </div>
                      <p className="text-[#617589] dark:text-[#9ca3af] text-xs font-medium whitespace-nowrap">10:30 AM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar: Order Summary */}
            <div className="lg:col-span-1 flex flex-col gap-6">
              {/* Items Card */}
              <div className="bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3441] overflow-hidden">
                <div className="p-5 border-b border-[#e5e7eb] dark:border-[#374151] flex justify-between items-center bg-[#f9fafb] dark:bg-[#1f2937]">
                  <h3 className="font-bold text-[#111418] dark:text-white">Items Ordered (2)</h3>
                  <span className="text-xs font-medium text-[#617589] dark:text-[#9ca3af]">Receipt #0034</span>
                </div>
                <div className="p-5 flex flex-col gap-4">
                  {/* Item 1 */}
                  <div className="flex gap-4">
                    <div className="size-16 rounded-lg bg-[#f0f2f4] dark:bg-[#374151] flex-shrink-0 bg-cover bg-center border border-[#e5e7eb] dark:border-[#374151]" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBwdchhiSIT5J3qV4iMzq6HU6rITQIF6qz7NEfwLDUCKd_EW23_3WRQWyfm-0eFMi94BdKNr8ivW1oBOJXQRdLTvYc6RpGrrqfPImybcBy1n5zSxwZ09ciqUc1YH45Snu1IW-iVN4TWfoYTPTTKNvYdv8NzVEUm-veWGkS66hrs-Zh2V_FUgc6AJl1qv3PJQbxThW91-DRj5g8LxTVpqXXDz7cFgwF5HSfMgnFA-iSCY7ZrytFGydc7PBwPeNWcccNgkRgCK9gqRO_W")' }}></div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-[#111418] dark:text-white leading-tight">Atorvastatin 10mg</p>
                      <p className="text-xs text-[#617589] dark:text-[#9ca3af] mt-1">3 Strips (10 tabs each)</p>
                      <div className="flex justify-between items-center mt-2">
                        <p className="text-xs font-bold text-primary">$12.50</p>
                        <p className="text-xs text-[#617589] dark:text-[#9ca3af]">Qty: 3</p>
                      </div>
                    </div>
                  </div>
                  <div className="h-px w-full bg-[#f0f2f4] dark:bg-[#374151]"></div>
                  {/* Item 2 */}
                  <div className="flex gap-4">
                    <div className="size-16 rounded-lg bg-[#f0f2f4] dark:bg-[#374151] flex-shrink-0 bg-cover bg-center border border-[#e5e7eb] dark:border-[#374151]" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBXAfcjYevmbdqkb3kG5g_4WKJ5Qfj8Q5zIKvJjicxm2dB6VugNwfPX1dqm0ETkZPR3_eD_4GmY9rSVBVdpiz150XaWEmZzI8eyPGLtfQxK0AJO0FMrn5MXMzXOya9_1HzS3kchDCe5EOfJf_xYHStN00qp_JJCccv9R6MP3T1wDmSil1LwkhM4Rqc_ZRcPqenvNyM8aWcRNTtm42LU-COSGbPqdHp6e7qWM8oMO7lVC4bfjsCRysiRlixdeAf1ij5-UIv86LeBqrqU")' }}></div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-[#111418] dark:text-white leading-tight">Metformin 500mg</p>
                      <p className="text-xs text-[#617589] dark:text-[#9ca3af] mt-1">1 Bottle (60 tabs)</p>
                      <div className="flex justify-between items-center mt-2">
                        <p className="text-xs font-bold text-primary">$8.00</p>
                        <p className="text-xs text-[#617589] dark:text-[#9ca3af]">Qty: 1</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 pt-4 border-t border-dashed border-[#d1d5db] dark:border-[#4b5563]">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-[#617589] dark:text-[#9ca3af]">Subtotal</span>
                      <span className="text-sm font-medium text-[#111418] dark:text-white">$45.50</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-[#617589] dark:text-[#9ca3af]">Shipping</span>
                      <span className="text-sm font-medium text-[#111418] dark:text-white">$5.00</span>
                    </div>
                    <div className="flex justify-between mt-3 pt-3 border-t border-[#f0f2f4] dark:border-[#374151]">
                      <span className="text-base font-bold text-[#111418] dark:text-white">Total</span>
                      <span className="text-base font-bold text-primary">$50.50</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Shipping Address Card */}
              <div className="bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3441] p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-8 rounded-full bg-[#f0f2f4] dark:bg-[#374151] flex items-center justify-center text-[#617589] dark:text-[#9ca3af]">
                    <span className="material-symbols-outlined text-[18px]">local_shipping</span>
                  </div>
                  <h3 className="font-bold text-[#111418] dark:text-white text-sm">Delivery Details</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-[#617589] dark:text-[#9ca3af] uppercase font-bold tracking-wider mb-1">Address</p>
                    <p className="text-sm font-medium text-[#111418] dark:text-white leading-relaxed">
                      Jane Doe<br />
                      4521 Maple Avenue, Apt 4B<br />
                      Springfield, IL 62704
                    </p>
                  </div>
                  <div className="h-px bg-[#f0f2f4] dark:bg-[#374151]"></div>
                  <div>
                    <p className="text-xs text-[#617589] dark:text-[#9ca3af] uppercase font-bold tracking-wider mb-1">Estimated Arrival</p>
                    <p className="text-sm font-bold text-green-600 dark:text-green-400">
                      Oct 26, 2023 by 6:00 PM
                    </p>
                  </div>
                </div>
              </div>
              {/* Patient Info Card */}
              <div className="bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#e5e7eb] dark:border-[#2a3441] p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-8 rounded-full bg-[#f0f2f4] dark:bg-[#374151] flex items-center justify-center text-[#617589] dark:text-[#9ca3af]">
                    <span className="material-symbols-outlined text-[18px]">person</span>
                  </div>
                  <h3 className="font-bold text-[#111418] dark:text-white text-sm">Patient Information</h3>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-[#e0f2fe] text-primary flex items-center justify-center font-bold text-sm">JD</div>
                  <div>
                    <p className="text-sm font-bold text-[#111418] dark:text-white">Jane Doe</p>
                    <p className="text-xs text-[#617589] dark:text-[#9ca3af]">Age: 34 • Female</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300 text-[10px] font-bold border border-red-100 dark:border-red-800">
                    Allergies: Penicillin
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderStatusPage;