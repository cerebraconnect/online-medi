import React from 'react';

const products = [
  {
    id: 1,
    name: "Amoxicillin",
    manufacturer: "Pfizer Inc.",
    dosage: "500mg • 30 Capsules",
    price: 12.50,
    type: "Rx Required",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkMw6qzqjl55zF13jp3LBVOlh7c-EQ_FR6StpDqn31ObVVFIfqNJQRR6CvZLCxclQ6i6jgO9CXqm5UF-6_XXWVGRgp7ko3hOn_yrbG_4ihieRL5k1ucTCw5CKLXN95AW5xLTEB6T27zRR0AYWt0DrMvm5VIpAcCkhIMlGfubm5hA0WMoLCJp84tYGvysT9eb6VMbD2ih70H8KnOunje6fGXhpNIQR2uvM_tgKTmoBGTIJWL5hw0F7HV11qvLxjlKVfQDWTnIx6YdZm",
    color: "red"
  },
  {
    id: 2,
    name: "Ibuprofen",
    manufacturer: "Advil",
    dosage: "200mg • 50 Tablets",
    price: 5.99,
    type: "OTC",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKyd1yQc5rB1Jp8C5oqD4Khrw8wkoSLYENAvyV7MaERV0QLXs_u-nhPe1rrj_UQd7yUkPf70nr-leuu2FCR_2GBhUqXIqidJYmNv80Sly9N8R0wLLYmPy14H_ORI_Y7o_ZfyITu7nFRx1Shqs7mFc5w4NflsPMzwyvRH7y_gg2Jb5YuWY7tC7eDBrr-vP64oa5uk7WVNNUKkBVZOCAljx1ArlPB84NbfO2PkWBLU1axAs6huRwaXUIRRdq11hmrCsoXKyYVyGqsV9l",
    color: "green"
  },
  {
    id: 3,
    name: "Lipitor (Atorvastatin)",
    manufacturer: "Viatris",
    dosage: "20mg • 90 Tablets",
    price: 45.00,
    type: "Rx Required",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrqySuDauFJlxeV1jwYrRvFK2mbgczigj1umftkCu3Mt_MoxqguuiHbAVLyDkKr0rQYY3hlvYVzURLwpJ7iUMLXXIO6WxxqiwlTulC2e7vqMkv1sSisuWVZbGndzXR-aZevuVBJmxrrzLj5vEmRRk6pgDe7ClrEAv4QeXl_M2_lwm5e6ytE9yOvt0oLeMYvvD_Ll_iUZ-NRlvSc8yXn1E8jWH6kMdFobVO9dRxbuTjbaeCZzZyopY_2BAPbgJ0Zsq6bonn_TNYrJGN",
    color: "red"
  },
  {
    id: 4,
    name: "Vitamin D3",
    manufacturer: "Nature Made",
    dosage: "2000 IU • 200 Softgels",
    price: 14.25,
    type: "OTC",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHC1xM_vaPbkT8Jw9FWiY-ruv2X2loZigRbE7pXqUEF01PcW7GoMT284OJn-oulXlO8yvMRfg_CR56EZ5okwt-ewcQEXdceIrfPsnpQ4N_UU8bsDcoBIiIMekyuXqYQL1d9a0qcUPPVoB6Z8SIiE1_JU4KD2lFqCqfZrCjfmEC6p-C50AAK3ej6saYk0RmW9sj4Hi2dcfYcLR7H3thxzfdObec9Rr6ax4VoVtt2YywR8DXhQoYX4sndPSSVBV_HFxFVZFzFJj6j5Ga",
    color: "green"
  },
  {
    id: 5,
    name: "Azithromycin",
    manufacturer: "Sandoz",
    dosage: "250mg • 6 Tablets",
    price: 18.99,
    type: "Rx Required",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJHk9EezTf4ArAbq-M74GIh-wr3KEVRBfIhGiJZYBdzIPyZGKw3vE7sebPFC2Yyvcfib0wim2ly-iws6GizgmjH_LZENDgTlOZULkvpHuWgnV0UnKZVjqV7mIQ5HntXhvS7-ZMGfF5tNjnv6I5_muB8E8A1wSte1bOHb0Wf0zVnp2dlG4Hev5ADP3YmpOV45xTIY4Dz_MOPmgtWUNAY03U_TyfwaDNilvl8TMz0bCK8hQp7LyZRhW7C6sj5fh4MCnBgqGHcCMWB84R",
    color: "red"
  },
  {
    id: 6,
    name: "Zyrtec (Cetirizine)",
    manufacturer: "Johnson & Johnson",
    dosage: "10mg • 30 Tablets",
    price: 21.50,
    type: "OTC",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBg3kvhyurhbetjFemz6RUf2G0bqGTqLQUSC62R4SRhA1RItuBTAFj0mEpzUwaD18WHvuPBD4Bvn-rcusvWpe6UTH4qW6u6e_PULpT61XFGmVogXwWIlYcXRkFOXIFmQrA1KeFpWkfFW-leJ1DaiOzABaQohUitpVMvVpY4Jv1FIsuQEWBoFl4kcsbPXdl1ARw8ybRqgTClWfI4S_PBpbYNnp2TJt3ZVX5IshRYR9kVcHnBdaUSMDzGXoMLDg7W9HEKHx_yYm4m6t9",
    color: "green"
  }
];

const CatalogPage: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white flex flex-col min-h-screen overflow-x-hidden">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-[#f0f2f4] dark:border-[#2a3441] bg-white dark:bg-[#1a2632] px-4 md:px-10 py-3 shadow-sm">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4 text-[#111418] dark:text-white">
            <div className="size-8 text-primary">
              <span className="material-symbols-outlined text-4xl">local_pharmacy</span>
            </div>
            <h2 className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">Medical Store Pro</h2>
          </div>
          {/* Desktop Search (hidden on small mobile) */}
          <label className="hidden md:flex flex-col min-w-40 !h-10 max-w-96 w-full lg:w-96">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div className="text-[#617589] dark:text-[#9aaebf] flex border-none bg-[#f0f2f4] dark:bg-[#2a3441] items-center justify-center pl-4 rounded-l-lg border-r-0">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-0 border-none bg-[#f0f2f4] dark:bg-[#2a3441] focus:border-none h-full placeholder:text-[#617589] dark:placeholder:text-[#9aaebf] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal" placeholder="Search molecule or brand..." />
            </div>
          </label>
        </div>
        <div className="flex gap-4 items-center">
          <button className="flex items-center justify-center overflow-hidden rounded-lg h-10 w-10 bg-[#f0f2f4] dark:bg-[#2a3441] text-[#111418] dark:text-white hover:bg-[#e0e2e4] dark:hover:bg-[#354150] transition-colors relative">
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500"></span>
          </button>
          <button className="flex items-center justify-center overflow-hidden rounded-lg h-10 w-10 bg-[#f0f2f4] dark:bg-[#2a3441] text-[#111418] dark:text-white hover:bg-[#e0e2e4] dark:hover:bg-[#354150] transition-colors">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </header>

      <div className="layout-container flex grow flex-col md:flex-row max-w-[1600px] mx-auto w-full">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-80 flex-none px-6 py-6 border-r border-[#f0f2f4] dark:border-[#2a3441] bg-white dark:bg-[#1a2632] md:min-h-[calc(100vh-64px)] hidden md:block">
          <h3 className="text-[#111418] dark:text-white text-base font-bold leading-normal mb-4">Categories</h3>
          <div className="flex flex-col gap-2 mb-8">
            {["All Medicines", "Cardiology", "Neurology", "Vitamins & Supplements", "Pain Relief", "Antibiotics"].map((cat, i) => (
              <label key={cat} className="flex items-center gap-3 rounded-lg p-2 hover:bg-[#f0f2f4] dark:hover:bg-[#2a3441] cursor-pointer group transition-colors">
                <input defaultChecked={i === 0} className="peer h-4 w-4 border-2 border-[#dbe0e6] dark:border-[#4b5563] bg-transparent text-primary focus:ring-primary focus:ring-offset-0 checked:border-primary checked:bg-primary" name="category" type="radio" />
                <span className="text-[#111418] dark:text-[#9aaebf] font-medium text-sm peer-checked:text-[#111418] peer-checked:dark:text-white peer-checked:font-bold">{cat}</span>
              </label>
            ))}
          </div>
          <div className="h-px w-full bg-[#f0f2f4] dark:bg-[#2a3441] mb-8"></div>
          <h3 className="text-[#111418] dark:text-white text-base font-bold leading-normal mb-4">Prescription Status</h3>
          <div className="flex flex-col gap-3 mb-8">
            <label className="flex items-center gap-3">
              <input defaultChecked className="h-4 w-4 rounded border-[#dbe0e6] text-primary focus:ring-primary focus:ring-offset-0 bg-transparent dark:border-[#4b5563]" type="checkbox" />
              <span className="text-[#111418] dark:text-[#9aaebf] text-sm font-medium">Prescription Required</span>
            </label>
            <label className="flex items-center gap-3">
              <input defaultChecked className="h-4 w-4 rounded border-[#dbe0e6] text-primary focus:ring-primary focus:ring-offset-0 bg-transparent dark:border-[#4b5563]" type="checkbox" />
              <span className="text-[#111418] dark:text-[#9aaebf] text-sm font-medium">Over-the-Counter (OTC)</span>
            </label>
          </div>
          <div className="h-px w-full bg-[#f0f2f4] dark:bg-[#2a3441] mb-8"></div>
          <h3 className="text-[#111418] dark:text-white text-base font-bold leading-normal mb-2">Price Range</h3>
          <div className="relative flex w-full flex-col items-start justify-between gap-3 pt-2">
            <div className="flex h-[38px] w-full pt-1.5">
              <div className="flex h-1 w-full rounded-sm bg-[#dbe0e6] dark:bg-[#4b5563] pl-[10%] pr-[40%] relative">
                <div className="h-1 w-full rounded-sm bg-primary absolute top-0"></div>
                {/* Left Handle */}
                <div className="absolute left-[10%] -top-1.5 -ml-2 cursor-pointer group">
                  <div className="size-4 rounded-full bg-white border-2 border-primary shadow-sm group-hover:scale-110 transition-transform"></div>
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 text-xs font-medium text-[#111418] dark:text-white">$10</div>
                </div>
                {/* Right Handle */}
                <div className="absolute right-[40%] -top-1.5 -mr-2 cursor-pointer group">
                  <div className="size-4 rounded-full bg-white border-2 border-primary shadow-sm group-hover:scale-110 transition-transform"></div>
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 text-xs font-medium text-[#111418] dark:text-white">$150</div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col p-6 overflow-y-auto">
          {/* Breadcrumbs */}
          <div className="flex flex-wrap gap-2 pb-2">
            <a className="text-[#617589] dark:text-[#9aaebf] text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Home</a>
            <span className="text-[#617589] dark:text-[#9aaebf] text-sm font-medium leading-normal">/</span>
            <a className="text-[#617589] dark:text-[#9aaebf] text-sm font-medium leading-normal hover:text-primary transition-colors" href="#">Catalog</a>
            <span className="text-[#617589] dark:text-[#9aaebf] text-sm font-medium leading-normal">/</span>
            <span className="text-[#111418] dark:text-white text-sm font-medium leading-normal">All Medicines</span>
          </div>

          {/* Headline & Sorting */}
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-[#f0f2f4] dark:border-[#2a3441] mb-6">
            <div>
              <h1 className="text-[#111418] dark:text-white tracking-tight text-[32px] font-bold leading-tight text-left pt-2">Browse Medicines</h1>
              <p className="text-[#617589] dark:text-[#9aaebf] text-base mt-2">Showing 1-12 of 348 products</p>
            </div>
            <div className="mt-4 md:mt-0 flex gap-3">
              <select className="form-select bg-white dark:bg-[#1a2632] border border-[#dbe0e6] dark:border-[#4b5563] text-[#111418] dark:text-white text-sm rounded-lg focus:ring-primary focus:border-primary py-2.5 px-4 pr-10 cursor-pointer">
                <option>Sort by: Popularity</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Name: A-Z</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="group flex flex-col bg-white dark:bg-[#1a2632] rounded-xl border border-[#e5e7eb] dark:border-[#2a3441] overflow-hidden shadow-sm hover:shadow-md hover:border-primary/50 transition-all duration-300">
                <div className="relative h-48 w-full bg-white p-6 flex items-center justify-center">
                  <div className="absolute top-3 left-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${product.color === 'red'
                        ? 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 border-red-200 dark:border-red-900'
                        : 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 border-green-200 dark:border-green-900'
                      }`}>
                      {product.type}
                    </span>
                  </div>
                  <img alt={product.name} className="h-full w-auto object-contain mix-blend-multiply dark:mix-blend-normal" src={product.image} />
                </div>
                <div className="p-4 flex flex-col grow">
                  <div className="mb-1 text-xs font-medium text-[#617589] dark:text-[#9aaebf]">{product.manufacturer}</div>
                  <h3 className="text-lg font-bold text-[#111418] dark:text-white leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
                  <p className="text-sm text-[#617589] dark:text-[#9aaebf] mt-1">{product.dosage}</p>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-[#111418] dark:text-white">${product.price.toFixed(2)}</span>
                    {product.type === 'OTC' ? (
                      <button className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm shadow-blue-200 dark:shadow-none transition-colors duration-200 w-full ml-4">
                        Add
                      </button>
                    ) : (
                      <button aria-label="Add to cart" className="bg-primary/10 hover:bg-primary text-primary hover:text-white p-2 rounded-lg transition-colors duration-200">
                        <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex justify-center">
            <div className="flex items-center gap-2">
              <button className="flex items-center justify-center w-10 h-10 rounded-lg border border-[#dbe0e6] dark:border-[#4b5563] text-[#111418] dark:text-white hover:bg-[#f0f2f4] dark:hover:bg-[#2a3441]" disabled>
                <span className="material-symbols-outlined text-lg">chevron_left</span>
              </button>
              <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-white font-bold shadow-sm">1</button>
              <button className="flex items-center justify-center w-10 h-10 rounded-lg border border-[#dbe0e6] dark:border-[#4b5563] text-[#111418] dark:text-white hover:bg-[#f0f2f4] dark:hover:bg-[#2a3441] font-medium">2</button>
              <button className="flex items-center justify-center w-10 h-10 rounded-lg border border-[#dbe0e6] dark:border-[#4b5563] text-[#111418] dark:text-white hover:bg-[#f0f2f4] dark:hover:bg-[#2a3441] font-medium">3</button>
              <span className="flex items-center justify-center w-10 h-10 text-[#617589] dark:text-[#9aaebf]">...</span>
              <button className="flex items-center justify-center w-10 h-10 rounded-lg border border-[#dbe0e6] dark:border-[#4b5563] text-[#111418] dark:text-white hover:bg-[#f0f2f4] dark:hover:bg-[#2a3441] font-medium">12</button>
              <button className="flex items-center justify-center w-10 h-10 rounded-lg border border-[#dbe0e6] dark:border-[#4b5563] text-[#111418] dark:text-white hover:bg-[#f0f2f4] dark:hover:bg-[#2a3441]">
                <span className="material-symbols-outlined text-lg">chevron_right</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CatalogPage;