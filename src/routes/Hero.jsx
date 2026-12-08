import React from "react";

function Hero() {
  return (
    <div className="pt-[70px]">
      {" "}
      {/* Add padding-top to account for fixed navbar */}
      <section className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased">
        <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
          <div className="layout-container flex h-full grow flex-col">
            <main className="flex-1">
              {/* Hero Section */}
              <section className="max-w-[1200px] mx-auto px-6 py-16 md:py-24">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-4">
                      <span className="text-violet-600 font-bold tracking-widest text-xs uppercase">
                        Built for Modern Distribution
                      </span>
                      <h1 className="text-5xl md:text-6xl font-black leading-tight tracking-tight">
                        Smart Accounting for Brewery Distributors
                      </h1>
                      <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-[500px]">
                        Streamline your inventory, automate tax reporting, and
                        grow your distribution network with the industry's
                        leading financial platform.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      <button className="bg-violet-600 text-white text-base font-bold px-8 py-4 rounded-xl shadow-lg hover:translate-y-0.5 transition-all">
                        Get Started Free
                      </button>
                      <button className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-base font-bold px-8 py-4 rounded-xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2">
                        <span className="material-symbols-outlined">
                          play_circle
                        </span>
                        Request a Demo
                      </button>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <div className="flex -space-x-2">
                        <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-300"></div>
                        <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-400"></div>
                        <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-500"></div>
                      </div>
                      <span>Joined by 200+ craft breweries this month</span>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute -inset-4 bg-violet-600/10 blur-3xl rounded-full"></div>
                    <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden aspect-4/3">
                      {/* Dashboard Mockup Placeholder */}
                      <div className="p-6 h-full flex flex-col gap-6">
                        <div className="flex justify-between items-center">
                          <div className="h-4 w-32 bg-slate-100 dark:bg-slate-800 rounded"></div>
                          <div className="h-8 w-8 bg-slate-100 dark:bg-slate-800 rounded-full"></div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="h-24 bg-violet-600/5 border border-violet-600/20 rounded-xl p-3 flex flex-col justify-between">
                            <div className="text-[10px] font-bold text-violet-600 uppercase">
                              Revenue
                            </div>
                            <div className="text-lg font-bold">$42.5k</div>
                            <div className="h-1 bg-violet-600/20 rounded-full w-full">
                              <div className="h-full bg-violet-600 rounded-full w-2/3"></div>
                            </div>
                          </div>
                          <div className="h-24 bg-green-500/5 border border-green-500/20 rounded-xl p-3 flex flex-col justify-between">
                            <div className="text-[10px] font-bold text-green-600 uppercase">
                              Inventory
                            </div>
                            <div className="text-lg font-bold">1,240</div>
                            <div className="text-[10px] text-green-600">
                              ↑ 12% Kegs
                            </div>
                          </div>
                          <div className="h-24 bg-slate-100 dark:bg-slate-800 rounded-xl p-3"></div>
                        </div>
                        <div className="flex-1 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col p-4 gap-4">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-violet-600"></div>
                            <div className="h-2 w-24 bg-slate-200 dark:bg-slate-700 rounded"></div>
                          </div>
                          <div className="w-full h-full bg-center bg-no-repeat bg-cover rounded-lg">
                            <img
                              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKWf7iN2Hebh8VcQLDNOdhCr-m2D7C7vqKm69b7WJRoU3VxLQMg3S_BY2JxTG1UT1yU9_gp-8qQbeKhspdZeAa2J38c8yn8cXfs8nJsnGK8ts0_uh5bAOo9RvdsFj1idTq1A6V4HIyaJQFuULmGv8s4ml6n5BKxa-abDX8UgeNITxRwWCR49HtNur6AcH6v0mvAWL109QwFfQCDZB1-RIkUdoWBUZ0sowZ96KgAQYFONKPJufeu2rneZmAkqAWyyJfNFBpKAxp-enU"
                              alt="Brewery analytics dashboard with charts and tables"
                              className="w-full h-full object-cover rounded-lg"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Social Proof */}
              <section className="bg-white/50 dark:bg-slate-900/50 py-10 border-y border-slate-200 dark:border-slate-800">
                <div className="max-w-[1200px] mx-auto px-6">
                  <p className="text-center text-sm font-bold text-slate-500 uppercase tracking-widest mb-8">
                    Trusted by industry leaders
                  </p>
                  <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale">
                    <span className="text-2xl font-black">HOPFLOW</span>
                    <span className="text-2xl font-black">
                      BARREL &amp; CO.
                    </span>
                    <span className="text-2xl font-black">MALTWORKS</span>
                    <span className="text-2xl font-black">CRAFTLOGIC</span>
                  </div>
                </div>
              </section>

              {/* Feature Grid */}
              <section className="max-w-[1200px] mx-auto px-6 py-24">
                <div className="flex flex-col gap-4 text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-black tracking-tight">
                    Everything your brewery needs to scale
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Purpose-built tools designed to solve the specific financial
                    hurdles of the craft beverage industry.
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-violet-600/20 transition-all group">
                    <div className="w-12 h-12 bg-violet-600/10 text-violet-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined">
                        inventory_2
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-3">
                      Inventory Tracking
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Real-time keg levels and batch tracking across warehouses.
                      Know exactly what's in stock, what's aging, and what's
                      ready for dispatch.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-violet-600/20 transition-all group">
                    <div className="w-12 h-12 bg-violet-600/10 text-violet-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined">
                        point_of_sale
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-3">Sales Management</h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      CRM tailored for bars and restaurants. Track wholesale
                      accounts, manage recurring orders, and drive growth with
                      data-driven sales insights.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-violet-600/20 transition-all group">
                    <div className="w-12 h-12 bg-violet-600/10 text-violet-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined">
                        description
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-3">Tax Reporting</h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Automated TTB filings and industry-specific compliance
                      reports. Save 20+ hours a month on manual paperwork and
                      error-checking.
                    </p>
                  </div>
                </div>
              </section>

              {/* Dashboard Preview / Benefits */}
              <section className="bg-slate-900 text-white py-24">
                <div className="max-w-[1200px] mx-auto px-6">
                  <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="flex flex-col gap-8">
                      <h2 className="text-4xl font-black leading-tight">
                        Eliminate manual entry. <br />
                        <span className="text-violet-600">
                          Gain total visibility.
                        </span>
                      </h2>
                      <div className="space-y-6">
                        <div className="flex gap-4">
                          <div className="shrink-0 w-6 h-6 bg-violet-600 rounded-full flex items-center justify-center mt-1">
                            <span className="material-symbols-outlined text-white text-sm">
                              check
                            </span>
                          </div>
                          <div>
                            <h4 className="text-lg font-bold mb-1">
                              Reduce errors by 40%
                            </h4>
                            <p className="text-slate-400">
                              Automated syncing between sales, inventory, and
                              accounting ensures one source of truth.
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <div className="shrink-0 w-6 h-6 bg-violet-600 rounded-full flex items-center justify-center mt-1">
                            <span className="material-symbols-outlined text-white text-sm">
                              check
                            </span>
                          </div>
                          <div>
                            <h4 className="text-lg font-bold mb-1">
                              Real-time batch costing
                            </h4>
                            <p className="text-slate-400">
                              See your margins on every liter brewed,
                              considering labor, raw materials, and overhead.
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <div className="shrink-0 w-6 h-6 bg-violet-600 rounded-full flex items-center justify-center mt-1">
                            <span className="material-symbols-outlined text-white text-sm">
                              check
                            </span>
                          </div>
                          <div>
                            <h4 className="text-lg font-bold mb-1">
                              Instant TTB Compliance
                            </h4>
                            <p className="text-slate-400">
                              Generate quarterly reports in seconds instead of
                              days. Stress-free audit preparation.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-2xl">
                        <div className="w-full bg-center bg-no-repeat aspect-16/10 bg-cover rounded-lg">
                          <img
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCAmLGHzXN8E8Z4waobnaBSLSAGD37tWlx-41-LxvowIRiCJNLX9N7gG6xZba7aIbub7zj6xt7U867ldTU0Pl10hcVHC_lUpSP5s5vakW8NMr0wFrwtYpuINWA0a2QzAdvb5ptsiuUfmCWwezldJEJgSWGgtN26sytbV7Q0gi89wOqJ3xIrvRqt9m41gk45XwH1cBUW0VCHOjNvzVy36zlL7AyYsHIueVOgTn8HxWkG_K1OUIBW7OtxUGliNNkBaWD5S6-Qi2PJftq"
                            alt="Detailed financial charts showing revenue and expenses"
                            className="w-full h-full object-cover rounded-lg"
                          />
                        </div>
                      </div>
                      <div className="absolute -bottom-6 -left-6 bg-violet-600 p-6 rounded-xl shadow-xl hidden md:block">
                        <div className="text-xs font-bold uppercase mb-1 text-white/70">
                          Monthly Savings
                        </div>
                        <div className="text-3xl font-black">$2,400+</div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Testimonial */}
              <section className="py-24 max-w-[1200px] mx-auto px-6 text-center">
                <div className="max-w-3xl mx-auto flex flex-col items-center gap-8">
                  <div className="text-violet-600">
                    <span className="material-symbols-outlined text-6xl">
                      format_quote
                    </span>
                  </div>
                  <p className="text-2xl md:text-3xl font-medium leading-relaxed italic">
                    "BrewAccounting completely transformed how we handle our
                    distribution. We've scaled from 10 to 80 accounts without
                    adding a single administrative person."
                  </p>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-full bg-slate-200 border-2 border-violet-600 overflow-hidden">
                      <div
                        className="w-full h-full bg-center bg-no-repeat bg-cover"
                        style={{
                          backgroundImage:
                            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDZpvfbnSy8_gOTVV9GG7quB2pb4N-bjBjFESeYhudPgUUTZY6EU441AbCgNIvyPY6-lvE_VlKmtHqOm3pNuvkPNgIqrjwr1HbQOrPVHgzX35Xnu9COepgNxWXVpepot_1QTzLGbebj6ft5Bund8815jQJnuSWa0S65QkyRMdinAHg1m29by5EmRcaG6jXLigLzI2tXdjDISh3j0W_Y1_qNZRQByy6JS2oHpQZhhPGx7cBLD-BH40wSdGARQ0RBex-YDUgKtIDBsToT')",
                        }}
                        aria-label="Headshot of brewery owner"
                      ></div>
                    </div>
                    <div>
                      <div className="font-bold text-lg">Akinjeji Adeola</div>
                      <div className="text-slate-500 text-sm">
                        Founder, Isaac Ayewa &amp; Sons Brewing
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Bottom CTA */}
              <section className="max-w-[1200px] mx-auto px-6 py-16 mb-24">
                <div className="bg-violet-600 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
                  <div className="relative z-10 flex flex-col items-center gap-8">
                    <h2 className="text-4xl md:text-5xl font-black">
                      Ready to tap into better data?
                    </h2>
                    <p className="text-white/80 max-w-xl text-lg">
                      Join hundreds of breweries using BrewAccounting to
                      automate their finances and focus on the craft.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                      <button className="bg-white text-violet-600 text-base font-bold px-10 py-4 rounded-xl shadow-xl hover:bg-slate-50 transition-all">
                        Start Your 14-Day Free Trial
                      </button>
                      <button className="bg-violet-600 border border-white/30 text-white text-base font-bold px-10 py-4 rounded-xl hover:bg-white/10 transition-all">
                        Talk to Sales
                      </button>
                    </div>
                    <p className="text-xs font-medium text-white/60">
                      No credit card required. Cancel anytime.
                    </p>
                  </div>
                </div>
              </section>
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-16">
              <div className="max-w-[1200px] mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-16">
                  <div className="col-span-2">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-violet-600 p-1.5 rounded-lg text-white">
                        <span className="material-symbols-outlined">
                          sports_bar
                        </span>
                      </div>
                      <h2 className="text-xl font-extrabold tracking-tight">
                        BrewAccounting
                      </h2>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-xs mb-6">
                      The comprehensive financial engine for the modern craft
                      beverage industry. From grain to glass.
                    </p>
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-violet-600/10 hover:text-violet-600 transition-all cursor-pointer">
                        <span className="material-symbols-outlined text-lg">
                          public
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-violet-600/10 hover:text-violet-600 transition-all cursor-pointer">
                        <span className="material-symbols-outlined text-lg">
                          alternate_email
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
                      Product
                    </h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Inventory
                        </a>
                      </li>
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Sales CRM
                        </a>
                      </li>
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          TTB Reporting
                        </a>
                      </li>
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Integrations
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
                      Company
                    </h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          About Us
                        </a>
                      </li>
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Careers
                        </a>
                      </li>
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Blog
                        </a>
                      </li>
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Press Kit
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
                      Resources
                    </h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Help Center
                        </a>
                      </li>
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Case Studies
                        </a>
                      </li>
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          API Docs
                        </a>
                      </li>
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Tax Guides
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
                      Legal
                    </h4>
                    <ul className="space-y-4 text-sm text-slate-500">
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Privacy
                        </a>
                      </li>
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Terms
                        </a>
                      </li>
                      <li>
                        <a className="hover:text-violet-600" href="#">
                          Security
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
                  <p>© 2024 BrewAccounting Inc. All rights reserved.</p>
                  <div className="flex gap-6">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      System Status: Operational
                    </span>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;
