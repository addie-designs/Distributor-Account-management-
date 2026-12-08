import React, { useState } from "react";
import { IoMail } from "react-icons/io5";
import { FaLock } from "react-icons/fa6";
import { MdOutlineVisibilityOff } from "react-icons/md";
import { MdOutlineVisibility } from "react-icons/md";

import { Link } from "react-router-dom";



function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="font-display mt-17 bg-background-light dark:bg-background-dark antialiased">
      <div className="relative min-h-screen w-full">
        <div className="grid min-h-screen w-full lg:grid-cols-2">
          
          {/* ==== LEFT SIDE FORM ==== */}
          <div className="flex flex-col items-center justify-center p-8 lg:p-16">
            <div className="mx-auto w-full max-w-md">
              
              {/* Header */}
              <div className="mb-10 flex flex-col items-center">
             
                <h1 className="text-3xl font-bold text-text-light dark:text-text-dark">
                  Welcome Back
                </h1>
                <p className="mt-2 text-text-light/70 dark:text-text-dark/70 text-center">
                  Log in to your distributor account.
                </p>
              </div>

              {/* Form */}
              <form className="signUp flex flex-col gap-6">
                
                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-sm font-medium text-text-light dark:text-text-dark"
                    htmlFor="email"
                  >
                    Email Address
                  </label>

                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined text-amber-500  absolute left-4 text-text-light/50 dark:text-text-dark/50">
                     <IoMail />
                    </span>
                    <input
                      className="w-full rounded-lg border border-border-light bg-field-light py-3 pl-12 pr-4 text-text-light placeholder:text-placeholder-light focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-border-dark dark:bg-field-dark dark:text-text-dark dark:placeholder:text-placeholder-dark"
                      id="email"
                      placeholder="you@example.com"
                      type="email"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      className="text-sm font-medium text-text-light dark:text-text-dark"
                      htmlFor="password"
                    >
                      Password
                    </label>
                    <a className="text-sm text-primary hover:underline" href="#">
                      Forgot Password?
                    </a>
                  </div>

                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined text-amber-500 absolute left-4 text-text-light/50 dark:text-text-dark/50">
                     <FaLock />
                    </span>

                    <input
                      className="w-full rounded-lg border border-border-light bg-field-light py-3 pl-12 pr-12 text-text-light placeholder:text-placeholder-light focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-border-dark dark:bg-field-dark dark:text-text-dark dark:placeholder:text-placeholder-dark"
                      id="password"
                      placeholder="Enter your password"
                      type={showPassword ? "text" : "password"}
                    />

                    <button
                      aria-label="Toggle password visibility"
                      className="absolute right-4 text-text-light/60 dark:text-text-dark/50 hover:text-primary transition"
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <span className="material-symbols-outlined">
                        {showPassword ? <MdOutlineVisibility />: <MdOutlineVisibilityOff />
}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  className="flex bg-emerald-400 w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-semibold text-white transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark"
                  type="submit"
                >
                  Log In
                </button>
              </form>
            </div>
          </div>

          {/* ==== RIGHT SIDE IMAGE ==== */}
          <div className="relative hidden bg-gray-100 lg:block">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBodLYGuRzoaTUsOMd_4BRhpF6Yp_Acb_sbcp9dLOkeCEwCssyVRGQNgfIHuAP8_nKgtKP66fR3al-mTPXWR0Y1p5TKuW6RZ2nwJHW0o5nsyQuihZP27A8kwDPCq0jljyuHBm02OwzBIWUI9sDGD5y3WuqO_oWC989ox7Y6IVpCMA1sJ8TjUKZXDAZIYQKLU-ypYkgXC-r5SU8zU2GrPxXf4hcc36qiAU5cRICEHVp3nU7QULG41V-OH9I2MGON4KsdBqmTl0OzuAcG"
              alt="Login Image"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

            {/* Text */}
            <div className="relative flex h-full flex-col justify-end p-12 text-white">
              <h2 className="text-4xl font-bold leading-tight">
                Streamlining Distribution,
                <br />
                One Keg at a Time.
              </h2>
              <p className="mt-4 max-w-lg text-lg text-white/80">
                Your central hub for managing orders, inventory, and deliveries
                with efficiency and precision.
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

export default Login;
