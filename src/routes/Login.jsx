import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Joi from "joi";

import API_URL from "../lib/api.js";
import { useAuth } from "../context/AuthContext";

const waveSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'><g fill='none' stroke='white' stroke-opacity='0.08' stroke-width='2'><path d='M0 40 Q40 080 40 T160 40'/><path d='M0 100 Q40 60 80 100 T160 100'/><circle cx='120' cy='130' r='18'/><circle cx='120' cy='130' r='10'/></g></svg>`;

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

const loginSchema = Joi.object({
  organizationSlug: Joi.string().trim().lowercase().required().messages({
    "string.empty": "Enter your Organization ID",
    "any.required": "Enter your Organization ID",
  }),
  email: Joi.string().trim().email().lowercase().required().messages({
    "string.empty": "Enter your email",
    "string.email": "Enter a valid email",
    "any.required": "Enter your email",
  }),
  password: Joi.string().min(8).max(128).required().messages({
    "string.empty": "Enter your password",
    "string.min": "Password must be at least 8 characters",
    "string.max": "Password cannot exceed 128 characters",
    "any.required": "Enter your password",
  }),
});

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
  const location = useLocation();
  const { establishSession } = useAuth();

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

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: undefined,
      }));
    }
  };

  const validate = () => {
    const { error, value } = loginSchema.validate(form, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (!error) {
      setErrors({});
      return value;
    }

    const fieldErrors = {};

    error.details.forEach((detail) => {
      const field = detail.path[0];

      if (!fieldErrors[field]) {
        fieldErrors[field] = detail.message;
      }
    });

    setErrors(fieldErrors);
    return null;
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const validatedData = validate();

    if (!validatedData) return;

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validatedData),
      });

      const body = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(body.message || "Login failed. Please try again.");
      }

      const data = body.data ?? body;

      if (!data.token || !data.user || !data.organization) {
        throw new Error("The server returned an incomplete login response.");
      }

      // AuthContext manages the authenticated application state.
      establishSession(data);

      // Retain the organisation slug for the next login.
      localStorage.setItem("lastOrg", validatedData.organizationSlug);

      toast.success(
        `Welcome back, ${data.user.fullName?.split(" ")[0] || "User"}!`,
      );

      // Return users to the protected page they originally requested.
      const destination = location.state?.from || "/dailySales";

      navigate(destination, { replace: true });
    } catch (error) {
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-[70px] grid lg:grid-cols-2 bg-white dark:bg-slate-900">
      {/* Left: green pitch panel */}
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
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3 items-start">
                <span className="shrink-0 w-6 h-6 mt-0.5 rounded-full bg-white text-green-800 flex items-center justify-center">
                  <span className="material-symbols-outlined text-base font-bold">
                    check
                  </span>
                </span>

                <span className="text-white/95">{benefit}</span>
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
          {trust.map((item) => (
            <span key={item.label} className="flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">
                {item.icon}
              </span>
              {item.label}
            </span>
          ))}
        </div>
      </aside>

      {/* Right: login form */}
      <main className="flex items-center justify-center px-6 py-12 sm:py-16">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 text-center">
            <div className="inline-flex w-14 h-14 rounded-full bg-green-800 text-white items-center justify-center">
              <span className="material-symbols-outlined text-3xl">
                sports_bar
              </span>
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
                className={`${inputClass} ${
                  errors.organizationSlug
                    ? "border-red-500"
                    : "border-slate-300 dark:border-slate-700"
                }`}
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
                className={`${inputClass} ${
                  errors.email
                    ? "border-red-500"
                    : "border-slate-300 dark:border-slate-700"
                }`}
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
                className={`${inputClass} pr-12 ${
                  errors.password
                    ? "border-red-500"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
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
                  <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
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
