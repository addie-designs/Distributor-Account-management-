import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Joi from "joi";
import {
  UserRound,
  Store,
  Mail,
  Phone,
  LockKeyhole,
  Check,
  ShieldCheck,
  Building2,
  History,
  Beer,
  CircleCheck,
  Copy,
  Eye,
  EyeOff,
} from "lucide-react";

import API_URL from "../lib/api.js";
import { useAuth } from "../context/AuthContext";

const waveSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'><g fill='none' stroke='white' stroke-opacity='0.08' stroke-width='2'><path d='M0 40 Q40 080 40 T160 40'/><path d='M0 100 Q40 60 80 100 T160 100'/><circle cx='120' cy='130' r='18'/><circle cx='120' cy='130' r='10'/></g></svg>`;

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
  { icon: LockKeyhole, label: "Encrypted passwords" },
  { icon: Building2, label: "Data isolated per organization" },
  { icon: History, label: "Every action logged" },
];

const strengthLabels = ["Too weak", "Weak", "Fair", "Good", "Strong"];

const strengthColors = [
  "bg-red-500",
  "bg-red-500",
  "bg-amber-500",
  "bg-green-500",
  "bg-green-600",
];

const passwordScore = (password) =>
  [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

const inputClass =
  "w-full rounded-xl border bg-white dark:bg-slate-800 pl-11 pr-4 py-3 text-sm text-slate-900 dark:text-slate-100 outline-none transition focus:border-green-700 focus:ring-4 focus:ring-green-700/15";

// Backend Joi registration schema.
const registrationSchema = Joi.object({
  fullName: Joi.string().trim().min(3).max(100).required().messages({
    "string.empty": "Enter your full name",
    "string.min": "Your name must contain at least 3 characters",
    "string.max": "Your name cannot exceed 100 characters",
    "any.required": "Enter your full name",
  }),

  organizationName: Joi.string().trim().min(2).max(150).required().messages({
    "string.empty": "Enter your business name",
    "string.min": "Business name must contain at least 2 characters",
    "string.max": "Business name cannot exceed 150 characters",
    "any.required": "Enter your business name",
  }),

  email: Joi.string().trim().email().lowercase().required().messages({
    "string.empty": "Enter your email",
    "string.email": "Enter a valid email",
    "any.required": "Enter your email",
  }),

  phone: Joi.string()
    .trim()
    .pattern(/^[+0-9\s()-]{7,20}$/)
    .allow("", null)
    .optional()
    .messages({
      "string.pattern.base": "Enter a valid phone number",
    }),

  password: Joi.string().min(8).max(128).required().messages({
    "string.empty": "Enter a password",
    "string.min": "Use at least 8 characters",
    "string.max": "Password cannot exceed 128 characters",
    "any.required": "Enter a password",
  }),

  confirmPassword: Joi.any().valid(Joi.ref("password")).required().messages({
    "any.only": "Passwords do not match",
    "any.required": "Confirm your password",
  }),

  agree: Joi.boolean().valid(true).required().messages({
    "any.only": "Please accept the terms to continue",
    "any.required": "Please accept the terms to continue",
  }),
});

function Field({ label, icon, error, hint, children }) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
        {label}
      </label>

      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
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
  const { establishSession } = useAuth();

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

  // Registration success screen.
  const [created, setCreated] = useState(null);
  const [copied, setCopied] = useState(false);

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

  const score = passwordScore(form.password);

  const validate = () => {
    const { error, value } = registrationSchema.validate(
      {
        ...form,
        agree,
      },
      {
        abortEarly: false,
        stripUnknown: true,
      },
    );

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
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: validatedData.fullName,
          organizationName: validatedData.organizationName,
          email: validatedData.email,
          phone: validatedData.phone || undefined,
          password: validatedData.password,
        }),
      });

      const body = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          body.message || "Could not create your account. Please try again.",
        );
      }

      const data = body.data ?? body;

      if (!data.token || !data.user || !data.organization?.slug) {
        throw new Error(
          "The server returned incomplete registration information.",
        );
      }

      // Keep the registration success screen visible.
      // Authentication is established only when the user continues.
      setCreated(data);

      toast.success("Your organisation has been registered successfully!");
    } catch (error) {
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copySlug = async () => {
    if (!created?.organization?.slug) return;

    try {
      await navigator.clipboard.writeText(created.organization.slug);

      setCopied(true);
      toast.success("Organization ID copied!");

      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info("Select the ID and copy it manually");
    }
  };

  const continueToApp = () => {
    if (!created) return;

    try {
      establishSession(created);

      localStorage.setItem("lastOrg", created.organization.slug);

      navigate("/dailySales", { replace: true });
    } catch {
      toast.error("Unable to establish your session. Please log in.");
      navigate("/login", { replace: true });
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
            Start your
            <br />
            free trial
          </h1>

          <p className="text-lg text-white/85 leading-relaxed">
            Set up in minutes. Every sale updates your stock, your books and
            your reports automatically.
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

          <div className="grid grid-cols-3 gap-4 mt-2">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 border border-white/15 rounded-2xl p-4 text-center backdrop-blur-sm"
              >
                <div className="text-3xl font-black">{stat.value}</div>

                <div className="text-[11px] font-bold uppercase tracking-wider text-white/75 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3 pt-10 text-xs font-bold uppercase tracking-wider text-white/80">
          {trust.map((item) => {
            const Icon = item.icon;

            return (
              <span key={item.label} className="flex items-center gap-2">
                <Icon size={18} />
                {item.label}
              </span>
            );
          })}
        </div>
      </aside>

      {/* Right */}
      <main className="flex items-center justify-center px-6 py-12 sm:py-16">
        <div className="w-full max-w-md">
          {/* Mobile-only brand header */}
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

          {created ? (
            /* Registration success screen */
            <div className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl">
                  check_circle
                </span>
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
            /* Sign-up form */
            <>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                Create your account
              </h2>

              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Free for 14 days. No credit card required.
              </p>

              <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                <Field
                  label="Full name"
                  icon={<UserRound size={18} />}
                  error={errors.fullName}
                >
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={onChange}
                    autoComplete="name"
                    placeholder="Your full name"
                    className={`${inputClass} ${
                      errors.fullName
                        ? "border-red-500"
                        : "border-slate-300 dark:border-slate-700"
                    }`}
                  />
                </Field>

                <Field
                  label="Business name"
                  icon={<Store size={18} />}
                  error={errors.organizationName}
                >
                  <input
                    name="organizationName"
                    value={form.organizationName}
                    onChange={onChange}
                    autoComplete="organization"
                    placeholder="e.g. Isaac Ayewa & Sons"
                    className={`${inputClass} ${
                      errors.organizationName
                        ? "border-red-500"
                        : "border-slate-300 dark:border-slate-700"
                    }`}
                  />
                </Field>

                <Field
                  label="Email"
                  icon={<Mail size={18} />}
                  error={errors.email}
                >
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

                <Field
                  label="Phone (optional)"
                  icon={<Phone size={18} />}
                  error={errors.phone}
                >
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    autoComplete="tel"
                    placeholder="+234 800 000 0000"
                    className={`${inputClass} ${
                      errors.phone
                        ? "border-red-500"
                        : "border-slate-300 dark:border-slate-700"
                    }`}
                  />
                </Field>

                <div>
                  <Field
                    label="Password"
                    icon={<LockKeyhole size={18} />}
                    error={errors.password}
                  >
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={onChange}
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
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
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      <span className="material-symbols-outlined text-xl">
                        {showPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </span>
                    </button>
                  </Field>

                  {form.password && (
                    <div className="mt-2">
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4].map((number) => (
                          <div
                            key={number}
                            className={`h-1.5 flex-1 rounded-full ${
                              number <= score
                                ? strengthColors[score]
                                : "bg-slate-200 dark:bg-slate-700"
                            }`}
                          />
                        ))}
                      </div>

                      <p className="mt-1 text-xs text-slate-500">
                        {strengthLabels[score]}
                      </p>
                    </div>
                  )}
                </div>

                <Field
                  label="Confirm password"
                  icon={<LockKeyhole size={18} />}
                  error={errors.confirmPassword}
                >
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={onChange}
                    autoComplete="new-password"
                    placeholder="Repeat your password"
                    className={`${inputClass} ${
                      errors.confirmPassword
                        ? "border-red-500"
                        : "border-slate-300 dark:border-slate-700"
                    }`}
                  />
                </Field>

                <div>
                  <label className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agree}
                      onChange={(e) => {
                        setAgree(e.target.checked);

                        if (errors.agree) {
                          setErrors((previous) => ({
                            ...previous,
                            agree: undefined,
                          }));
                        }
                      }}
                      className="mt-1 w-4 h-4 accent-green-700"
                    />

                    <span>
                      I agree to the Terms of Service and Privacy Policy.
                    </span>
                  </label>

                  {errors.agree && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.agree}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 disabled:opacity-70 disabled:cursor-not-allowed text-white text-base font-bold py-3.5 rounded-xl shadow-lg transition-all"
                >
                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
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
