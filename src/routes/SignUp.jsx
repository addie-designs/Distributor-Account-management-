import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { MdOutlineVisibilityOff } from "react-icons/md";
import { Link } from "react-router-dom";

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div>
      <main className="mt-17 bg-linear-gradient bg-amber-50 font-display">
        <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
          <div className="layout-container flex h-full grow flex-col">
            <div className="flex flex-1 justify-center items-center p-4 lg:p-8">
              <div className="layout-content-container grid grid-cols-1 lg:grid-cols-2 max-w-6xl w-full bg-background-light dark:bg-background-dark lg:border lg:border-border-light dark:lg:border-border-dark rounded-xl overflow-hidden lg:shadow-lg">

                {/* Left Image */}
                <div className="relative hidden lg:flex flex-col items-center justify-center bg-neutral-text-light p-10">
                  <img
                    className="w-full h-full object-cover rounded-lg"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqghA21hEuYL_FiapCMQAFUV0hHPT5Krj3Bqtz_eJkOOa7J9u6tw5JC16hGZQkXsebBKr2ZoOU3-l6gI1rXly15CYmxvU6t1cwfPGSyuF12tSwpPDjQWMK7ZFKZ7YglceaxPFyugORc25BarKqtnqUidZqcTMHOADUV8Hz0rbXbzCl9TClNyz-RzOhbjOHM3wUlqpCQHfw3A1YqQSNiR-5OCsi_2VKarFjW2h1DMjcCc-VKERoMy45JowKWrSpa2UzRiYwjHSjfDua"
                    alt=" Sign Up Image"
                  />
                </div>

                {/* Right Form */}
                <div className="flex flex-col justify-center p-8 sm:p-12 md:p-16">

                  <div className="flex flex-col gap-3 mb-8">
                    <p className="text-neutral-text-light dark:text-neutral-text-dark text-3xl sm:text-4xl font-black">
                      Create Your Account
                    </p>
                    <p className="text-subtle-text-light dark:text-subtle-text-dark text-base">
                      Access our full catalog and manage your orders.
                    </p>
                  </div>

                  <form className="signUp flex flex-col gap-6">

                    {/* Business Name */}
                    <label className="flex flex-col w-full">
                      <p className="text-neutral-text-light dark:text-neutral-text-dark font-medium pb-2">
                        Business Name
                      </p>
                      <input
                        className="form-input w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-14 p-[15px]"
                        placeholder="Enter your business name"
                      />
                    </label>

                    {/* Email */}
                    <label className="flex flex-col w-full">
                      <p className="text-neutral-text-light dark:text-neutral-text-dark font-medium pb-2">
                        Work Email
                      </p>
                      <input
                        className="form-input w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark h-14 p-[15px]"
                        placeholder="Enter your work email"
                        type="email"
                      />
                    </label>

                    {/* Password */}
                    <label className="flex flex-col w-full">
                      <p className="text-neutral-text-light dark:text-neutral-text-dark font-medium pb-2">
                        Create Password
                      </p>

                      <div className="flex items-center w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                        <input
                          className="flex-1 h-14 rounded-l-lg p-[15px] outline-none bg-transparent"
                          placeholder="Enter a secure password"
                          type={showPassword ? "text" : "password"}
                        />
                        <div
                          className="px-4 cursor-pointer"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <MdOutlineVisibilityOff className="text-xl text-neutral-text-light dark:text-neutral-text-dark" />
                          ) : (
                            <FaRegEye className="text-xl text-neutral-text-light dark:text-neutral-text-dark" />
                          )}
                        </div>
                      </div>
                    </label>

                    {/* Confirm Password */}
                    <label className="flex flex-col w-full">
                      <p className="text-neutral-text-light dark:text-neutral-text-dark font-medium pb-2">
                        Confirm Password
                      </p>

                      <div className="flex items-center w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                        <input
                          className="flex-1 h-14 rounded-l-lg p-[15px] outline-none bg-transparent"
                          placeholder="Re-enter your password"
                          type={showConfirmPassword ? "text" : "password"}
                        />
                        <div
                          className="px-4 cursor-pointer"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                        >
                          {showConfirmPassword ? (
                            <MdOutlineVisibilityOff className="text-xl text-neutral-text-light dark:text-neutral-text-dark" />
                          ) : (
                            <FaRegEye className="text-xl text-neutral-text-light dark:text-neutral-text-dark" />
                          )}
                        </div>
                      </div>

                      {/* Example error message */}
                      {/* <p className="text-error text-sm mt-2">Passwords do not match.</p> */}
                    </label>

                    {/* Terms */}
                    <div className="flex items-start gap-3 mt-2">
                      <input
                        className="h-5 w-5 rounded border-border-light dark:border-border-dark"
                        id="terms"
                        type="checkbox"
                      />
                      <label
                        className="text-sm text-subtle-text-light dark:text-subtle-text-dark"
                        htmlFor="terms"
                      >
                        I agree to the{" "}
                        <a className="font-medium text-primary">Terms &amp; Conditions</a>{" "}
                        and{" "}
                        <a className="font-medium text-primary">Privacy Policy</a>.
                      </label>
                    </div>

                    {/* Submit Button */}
                    <button className="h-14 rounded-lg bg-primary text-white font-bold hover:opacity-90 transition-opacity w-full mt-4">
                      Create Account
                    </button>
                  </form>

                  {/* Login Link */}
                  <div className="mt-8 text-center">
                    <p className="text-subtle-text-light dark:text-subtle-text-dark">
                      Already have an account?{" "}
                      <Link
                        to="/login"
                        className="font-bold text-primary hover:underline"
                      >
                        Log In
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default SignUp;
