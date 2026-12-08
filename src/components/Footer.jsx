import React from "react";
import { FaHospital } from "react-icons/fa";

function Footer() {
  return (
    <footer className="w-full bg-slate-50 text-slate-700 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* <!-- Column 1: Branding & Info --> */}
          <div className="flex flex-col items-start gap-4">
            <a
              className="flex items-center gap-3 text-xl font-bold text-slate-900 dark:text-white"
              href="#"
            >
              <span className="material-symbols-outlined text-primary text-3xl">
                <FaHospital />
              </span>
              <span>Hopewell Medical Center</span>
            </a>
            <p className="text-sm leading-relaxed">
              Dedicated to providing compassionate care and advancing medicine
              for our community.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-4">
              © {new Date().getFullYear()} Hopewell Medical Center. All Rights Reserved.
            </p>
          </div>
          {/* <!-- Column 2: Quick Links --> */}
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
              Our Hospital
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  href="#"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  href="#"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  href="#"
                >
                  News
                </a>
              </li>
              <li>
                <a
                  className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  href="#"
                >
                  For Medical Professionals
                </a>
              </li>
            </ul>
          </div>
          {/* <!-- Column 3: Patient Resources --> */}
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
              For Patients &amp; Visitors
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  href="#"
                >
                  Find a Doctor
                </a>
              </li>
              <li>
                <a
                  className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  href="#"
                >
                  Locations
                </a>
              </li>
              <li>
                <a
                  className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  href="#"
                >
                  Customer Portal
                </a>
              </li>
              <li>
                <a
                  className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  href="#"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
          {/* <!-- Column 4: Connect & Legal --> */}
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
              Follow Us
            </h3>
            <div className="flex items-center gap-4 mb-6">
              <a
                aria-label="Facebook"
                className="text-slate-500 hover:text-primary dark:hover:text-primary transition-colors"
                href="#"
              >
                <svg
                  aria-hidden="true"
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    clipRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    fillRule="evenodd"
                  ></path>
                </svg>
              </a>
              <a
                aria-label="Twitter"
                className="text-slate-500 hover:text-primary dark:hover:text-primary transition-colors"
                href="#"
              >
                <svg
                  aria-hidden="true"
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                </svg>
              </a>
              <a
                aria-label="LinkedIn"
                className="text-slate-500 hover:text-primary dark:hover:text-primary transition-colors"
                href="#"
              >
                <svg
                  aria-hidden="true"
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    clipRule="evenodd"
                    d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                    fillRule="evenodd"
                  ></path>
                </svg>
              </a>
            </div>
            <ul className="space-y-3">
              <li>
                <a
                  className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  href="#"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  href="#"
                >
                  Terms of Use
                </a>
              </li>
              <li>
                <a
                  className="text-sm hover:text-primary dark:hover:text-primary transition-colors"
                  href="#"
                >
                  Accessibility Statement
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
