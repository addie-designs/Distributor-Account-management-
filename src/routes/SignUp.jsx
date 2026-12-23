import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

// Set VITE_API_URL in your .env (e.g. http://localhost:5000/api/v1)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

const waveSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'><g fill='none' stroke='white' stroke-opacity='0.08' stroke-width='2'><path d='M0 40 Q40 0 80 40 T160 40'/><path d='M0 100 Q40 60 80 100 T160 100'/><circle cx='120' cy='130' r='18'/><circle cx='120' cy='130' r='10'/></g></svg>`;
const wavePattern = `url("data:image/svg+xml,${encodeURIComponent(waveSvg)}")`;

const benefits = [
  "Record sales, payments and stock in one place",
  "Know who owes you, down to the last naira",
  "Set it up yourself. No IT team, no setup cost",
];

const stats = [
  { value: "14", label: "Days free" },
  { value: "0", label: "Cards needed" },
  { value: "5 min", label: "To set up" },
];

const trust = [
  { icon: "lock", label: "Encrypted passwords" },
  { icon: "domain", label: "Data isolated per organization" },
  { icon: "history", label: "Every action logged" },
];

const strengthLabels = ["Too weak", "Weak", "Fair", "Good", "Strong"];
const strengthColors = ["bg-red-500", "bg-red-500", "bg-amber-500", "bg-green-500", "bg-green-600"];

const passwordScore = (pw) =>
  [
    pw.length >= 8,
    /[a-z]/.test(pw) && /[A-Z]/.test(pw),
    /\d/.test(pw),
    /[^A-Za-z0-9]/.test(pw),
  ].filter(Boolean).length;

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

function SignUp() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    organizationName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Filled after a successful registration (shows the success screen)
  const [created, setCreated] = useState(null);
  const [copied, setCopied] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const score = passwordScore(form.password);

  const validate = () => {
    const er = {};
    if (form.fullName.trim().length < 2) er.fullName = "Enter your full name";
    if (form.organizationName.trim().length < 2) er.organizationName = "Enter your business name";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = "Enter a valid email";
    if (form.phone && !/^[+\d][\d\s-]{6,17}$/.test(form.phone.trim())) er.phone = "Enter a valid phone number";
    if (form.password.length < 8) er.password = "Use at least 8 characters";
    else if (score < 2) er.password = "Choose a stronger password";
    if (form.confirmPassword !== form.password) er.confirmPassword = "Passwords do not match";
    if (!agree) er.agree = "Please accept the terms to continue";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (loading || !validate()) return;

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          organizationName: form.organizationName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || undefined,
          password: form.password,
        }),
      });

      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message || "Could not create your account. Please try again.");

      const data = body.data ?? body;
      if (!data.token) throw new Error("Registration response did not include a token");

      // Do NOT save the token yet: saving it would switch the app to the
      // logged-in view and hide the success screen below.
      setCreated(data);
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const copySlug = async () => {
    try {
      await navigator.clipboard.writeText(created.organization.slug);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info("Select the ID and copy it manually");
    }
  };

  const continueToApp = () => {
    localStorage.setItem("token", created.token);
    localStorage.setItem("user", JSON.stringify(created.user));
    localStorage.setItem("organization", JSON.stringify(created.organization));
    localStorage.setItem("lastOrg", created.organization.slug);
    window.dispatchEvent(new Event("auth-change"));
    navigate("/dailySales", { replace: true });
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
            Start your
            <br />
            free trial
          </h1>
          <p className="text-lg text-white/85 leading-relaxed">
            Set up in minutes. Every sale updates your stock, your books and
            your reports automatically.
          </p>

          <ul className="space-y-4">
            {benefits.map((b) => (
              <li key={b} className="flex gap-3 items-start">
                <span className="shrink-0 w-6 h-6 mt-0.5 rounded-full bg-white text-green-800 flex items-center justify-center">
                  <span className="material-symbols-outlined text-base font-bold">check</span>
                </span>
                <span className="text-white/95">{b}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-3 gap-4 mt-2">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white/10 border border-white/15 rounded-2xl p-4 text-center backdrop-blur-sm"
              >
                <div className="text-3xl font-black">{s.value}</div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-white/75 mt-1">
                  {s.label}
                </div>
              </div>
            ))}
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

      {/* ============ Right ============ */}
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

          {created ? (
            /* ---------- Success screen ---------- */
            <div className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl">check_circle</span>
              </div>
              <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                You're all set!
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                <strong>{created.organization.name}</strong> is ready. Keep your
                Organization ID safe, because you need it every time you log in.
              </p>

              <div className="mt-6 rounded-2xl border-2 border-dashed border-green-700/40 bg-green-50 dark:bg-slate-800 p-5">
                <div className="text-[11px] font-bold uppercase tracking-widest text-green-800 dark:text-green-400">
                  Your Organization ID
                </div>
                <div className="mt-2 font-mono text-lg font-bold break-all select-all text-slate-900 dark:text-white">
                  {created.organization.slug}
                </div>
                <button
                  type="button"
                  onClick={copySlug}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-green-700 dark:text-green-400 hover:underline"
                >
                  <span className="material-symbols-outlined text-lg">
                    {copied ? "done" : "content_copy"}
                  </span>
                  {copied ? "Copied" : "Copy ID"}
                </button>
              </div>

              <button
                type="button"
                onClick={continueToApp}
                className="mt-8 w-full bg-green-700 hover:bg-green-800 text-white text-base font-bold py-3.5 rounded-xl shadow-lg transition-all"
              >
                Continue to dashboard
              </button>
            </div>
          ) : (
            /* ---------- Sign-up form ---------- */
            <>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                Create your account
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Free for 14 days. No credit card required.
              </p>

              <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                <Field label="Full name" icon="person" error={errors.fullName}>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={onChange}
                    autoComplete="name"
                    placeholder="Your full name"
                    className={`${inputClass} ${errors.fullName ? "border-red-500" : "border-slate-300 dark:border-slate-700"}`}
                  />
                </Field>

                <Field label="Business name" icon="storefront" error={errors.organizationName}>
                  <input
                    name="organizationName"
                    value={form.organizationName}
                    onChange={onChange}
                    autoComplete="organization"
                    placeholder="e.g. Isaac Ayewa & Sons"
                    className={`${inputClass} ${errors.organizationName ? "border-red-500" : "border-slate-300 dark:border-slate-700"}`}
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

                <Field label="Phone (optional)" icon="call" error={errors.phone}>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    autoComplete="tel"
                    placeholder="+234 800 000 0000"
                    className={`${inputClass} ${errors.phone ? "border-red-500" : "border-slate-300 dark:border-slate-700"}`}
                  />
                </Field>

                <div>
                  <Field label="Password" icon="lock" error={errors.password}>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={onChange}
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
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

                  {form.password && (
                    <div className="mt-2">
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4].map((n) => (
                          <div
                            key={n}
                            className={`h-1.5 flex-1 rounded-full ${
                              n <= score ? strengthColors[score] : "bg-slate-200 dark:bg-slate-700"
                            }`}
                          ></div>
                        ))}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{strengthLabels[score]}</p>
                    </div>
                  )}
                </div>

                <Field label="Confirm password" icon="lock_reset" error={errors.confirmPassword}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={onChange}
                    autoComplete="new-password"
                    placeholder="Repeat your password"
                    className={`${inputClass} ${errors.confirmPassword ? "border-red-500" : "border-slate-300 dark:border-slate-700"}`}
                  />
                </Field>

                <div>
                  <label className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agree}
                      onChange={(e) => {
                        setAgree(e.target.checked);
                        if (errors.agree) setErrors((er) => ({ ...er, agree: undefined }));
                      }}
                      className="mt-1 w-4 h-4 accent-green-700"
                    />
                    <span>I agree to the Terms of Service and Privacy Policy.</span>
                  </label>
                  {errors.agree && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.agree}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 disabled:opacity-70 disabled:cursor-not-allowed text-white text-base font-bold py-3.5 rounded-xl shadow-lg transition-all"
                >
                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                      Creating your account...
                    </>
                  ) : (
                    "Start my free trial"
                  )}
                </button>
              </form>

              <p className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-bold text-green-700 dark:text-green-400 hover:underline"
                >
                  Log in
                </Link>
              </p>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default SignUp;