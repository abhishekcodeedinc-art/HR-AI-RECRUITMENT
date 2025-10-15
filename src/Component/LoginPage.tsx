import { useState,  type FormEvent, type ReactNode } from "react";
import { Eye, EyeOff, Building2, User2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
// import { Link } from "react-router-dom";

type Role = "Job Seeker" | "Company" | "Super Admin";

interface RoleOption {
  label: Role;
  icon: ReactNode;
}

export default function LoginPage() {
  const [role, setRole] = useState<Role>("Job Seeker");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );


  const roles: RoleOption[] = [
    { label: "Job Seeker", icon: <User2 size={18} /> },
    { label: "Company", icon: <Building2 size={18} /> },
    { label: "Super Admin", icon: <Sparkles size={18} /> },
  ];

  // Simple email regex
  const isValidEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert(` Logged in as ${role} with ${email}`);
      // Handle your login API call here
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-white">
      <div className="w-full max-w-md p-8 border border-gray-200 rounded-xl shadow-sm text-center">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Sparkles className="text-blue-600 w-8 h-8" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Welcome to AI Recruitment
        </h1>
        <p className="text-[12px] text-gray-600 mb-6">
          Sign in to access your personalized dashboard
        </p>

        <p className="text-left font-semibold mb-1.5">I am a</p>

        {/* Role Selection */}
        <div className="flex gap-2 justify-between mb-6">
          {roles.map((r) => (
            <button
              key={r.label}
              type="button"
              onClick={() => setRole(r.label)}
              className={`flex-1 flex flex-col items-center justify-center gap-2 py-1 border-2 rounded-lg font-medium text-sm transition-all
                ${
                  role === r.label
                    ? "border-blue-500 text-blue-500 bg-blue-50 focus:outline-none "
                    : "border-gray-200 text-gray-700 hover:border-gray-400"
                }`}
            >
              {r.icon}
              {r.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div className="text-left mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((prev) => ({ ...prev, email: "" }));
              }}
              className={`w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 ${
                errors.email
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="text-left mb-4 relative">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((prev) => ({ ...prev, password: "" }));
              }}
              className={`w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 ${
                errors.password
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password}</p>
            )}
          </div>

          {/* Remember me + Forgot password */}
          <div className="flex items-center justify-between mb-6 text-sm">
            <label className="flex items-center gap-2 text-gray-700">
              <input
                type="checkbox"
                className="accent-blue-600 w-4 h-4 items-center mt-[1px] rounded border-gray-300"
              />
              Remember me
            </label>
            <button type="button" className="text-blue-600 hover:underline">
              Forgot your password?
            </button>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 transition"
          >
            Sign in
          </button>
        </form>

        {/* Create Account */}
        <p className="text-[12px] text-gray-600 mt-5">
          Don’t have an account?{" "}
          <Link className="text-blue-600 hover:underline font-medium" to="/job-seeker">Create one here</Link>

        </p>
      </div>
    </div>
  );
}
