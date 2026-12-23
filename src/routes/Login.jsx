
import { IoMail } from "react-icons/io5";
import { FaLock } from "react-icons/fa6";
import { MdOutlineVisibilityOff } from "react-icons/md";
import { MdOutlineVisibility } from "react-icons/md";

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

// Set VITE_API_URL in your .env (e.g. http://localhost:5000/api/v1)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

const waveSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'><g fill='none' stroke='white' stroke-opacity='0.08' stroke-width='2'><path d='M0 40 Q40 0 80 40 T160 40'/><path d='M0 100 Q40 60 80 100 T160 100'/><circle cx='120' cy='130' r='18'/><circle cx='120' cy='130' r='10'/></g></svg>`;
const wavePattern = `url("data:image/svg+xml,${encodeURIComponent(waveSvg)}")`;

const benefits = [
  "Every sale updates your stock and your books automatically",
  "Know your exact stock across every branch and warehouse",
  "See who owes you and collect payments faster",
];

const trust = [
  { icon: "lock", label: "Encrypted passwords" },
  { icon: "domain", label: "Data isolated per organization" },
  { icon: "history", label: "Every action logged" },
];

const inputClass =
  "w-full rounded-xl border bg-white dark:bg-slate-800 pl-11 pr-4 py-3 text-sm text-slate-900 dark:text-slate-100 outline-none transition focus:border-green-700 focus:ring-4 focus:ring-green-700/15";

function Field({ label, icon, error, hint, children }) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
        {label}
      </label>
      <div className="relative">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl pointer-events-none">
          {icon}
        </span>
        {children}
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    organizationSlug: localStorage.getItem("lastOrg") || "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.organizationSlug.trim()) er.organizationSlug = "Enter your Organization ID";
    if (!form.email.trim()) er.email = "Enter your email";
    else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = "Enter a valid email";
    if (!form.password) er.password = "Enter your password";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (loading || !validate()) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organizationSlug: form.organizationSlug.trim().toLowerCase(),
          email: form.email.trim(),
          password: form.password,
        }),
      });

      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message || "Login failed. Please try again.");

      // Works whether your API returns { data: {...} } or the object directly
      const data = body.data ?? body;
      if (!data.token) throw new Error("Login response did not include a token");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("organization", JSON.stringify(data.organization));
      localStorage.setItem("lastOrg", form.organizationSlug.trim().toLowerCase());

      // Tell App.jsx to switch to the logged-in navigation
      window.dispatchEvent(new Event("auth-change"));

      toast.success(`Welcome back, ${data.user?.fullName?.split(" ")[0] || ""}!`);
      navigate("/dailySales", { replace: true });
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-[70px] grid lg:grid-cols-2 bg-white dark:bg-slate-900">
      {/* ============ Left: green pitch panel ============ */}
      <aside
        className="hidden lg:flex flex-col justify-between bg-green-800 text-white px-12 xl:px-20 py-14"
        style={{ backgroundImage: wavePattern }}
      >
        <div className="flex flex-col gap-8 max-w-lg">
          <span className="text-xs font-extrabold tracking-[0.35em] uppercase text-white/80">
            Brewpize Accounting
          </span>
          <h1 className="text-5xl xl:text-6xl font-black uppercase leading-[0.98] tracking-tight">
            Welcome
            <br />
            back
          </h1>
          <p className="text-lg text-white/85 leading-relaxed">
            Sign in to see today's sales, your stock levels and who still owes
            you.
          </p>

          <ul className="space-y-4">
            {benefits.map((b) => (
              <li key={b} className="flex gap-3 items-start">
                <span className="shrink-0 w-6 h-6 mt-0.5 rounded-full bg-white text-green-800 flex items-center justify-center">
                  <span className="material-symbols-outlined text-base font-bold">
                    check
                  </span>
                </span>
                <span className="text-white/95">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-2 bg-white/10 border border-white/15 rounded-2xl p-6 backdrop-blur-sm">
            <p className="italic leading-relaxed text-white/95">
              "We've scaled from 10 to 80 accounts without adding a single
              administrative person."
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white text-green-800 flex items-center justify-center font-black text-sm">
                AA
              </div>
              <div className="text-sm">
                <div className="font-bold">Akinjeji Adeola</div>
                <div className="text-white/70">
                  Founder, Isaac Ayewa &amp; Sons Brewing
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3 pt-10 text-xs font-bold uppercase tracking-wider text-white/80">
          {trust.map((t) => (
            <span key={t.label} className="flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">{t.icon}</span>
              {t.label}
            </span>
          ))}
        </div>
      </aside>

      {/* ============ Right: form ============ */}
      <main className="flex items-center justify-center px-6 py-12 sm:py-16">
        <div className="w-full max-w-md">
          {/* Mobile-only brand header */}
          <div className="lg:hidden mb-8 text-center">
            <div className="inline-flex w-14 h-14 rounded-full bg-green-800 text-white items-center justify-center">
              <span className="material-symbols-outlined text-3xl">sports_bar</span>
            </div>
            <div className="mt-2 text-2xl font-extrabold tracking-tight text-green-800 dark:text-green-400">
              Brewpize
            </div>
          </div>

          <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            Log in to your account
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Enter your organization, email and password.
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
            <Field
              label="Organization ID"
              icon="domain"
              error={errors.organizationSlug}
              hint="The short name shown when you registered."
            >
              <input
                name="organizationSlug"
                value={form.organizationSlug}
                onChange={onChange}
                autoComplete="organization"
                autoCapitalize="none"
                placeholder="your-company-k3j9x"
                className={`${inputClass} ${errors.organizationSlug ? "border-red-500" : "border-slate-300 dark:border-slate-700"}`}
              />
            </Field>

            <Field label="Email" icon="mail" error={errors.email}>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                autoComplete="email"
                placeholder="you@company.com"
                className={`${inputClass} ${errors.email ? "border-red-500" : "border-slate-300 dark:border-slate-700"}`}
              />
            </Field>

            <Field label="Password" icon="lock" error={errors.password}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={onChange}
                autoComplete="current-password"
                placeholder="Your password"
                className={`${inputClass} pr-12 ${errors.password ? "border-red-500" : "border-slate-300 dark:border-slate-700"}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-green-700 transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <span className="material-symbols-outlined text-xl">
                  {showPassword ? "visibility_off" : "visibility"}
                </span>
              </button>
            </Field>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 disabled:opacity-70 disabled:cursor-not-allowed text-white text-base font-bold py-3.5 rounded-xl shadow-lg transition-all"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                  Logging in...
                </>
              ) : (
                "Log in"
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-bold text-green-700 dark:text-green-400 hover:underline"
            >
              Start your free trial
            </Link>
          </p>
          <p className="mt-2 text-center text-xs text-slate-500">
            No credit card required · Set up in minutes
          </p>
        </div>
      </main>
    </div>
  );
}

export default Login;