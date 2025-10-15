// Recruitment.tsx
import { useState, type JSX, type FormEvent } from "react";
import { Eye, EyeOff,  Sparkles, User, Building } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

type Role = "Job Seeker" | "Company";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  jobTitle: string;
  company: string;
  linkedin: string;
  github: string;
  website: string;
  summary: string;
  password: string;
  confirmPassword: string;
}

interface Errors extends Partial<FormData> {}

export default function Recruitment(): JSX.Element {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("Job Seeker");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    jobTitle: "",
    company: "",
    linkedin: "",
    github: "",
    website: "",
    summary: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Errors>({});

  const roles = [
    {
      label: "Job Seeker",
      icon: <User size={18} />,
      subtitle: "Looking for opportunities",
    },
    {
      label: "Company",
      icon: <Building size={18} />,
      subtitle: "Hiring talent",
    },
  ];

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Errors = {};

    if (!form.firstName.trim()) newErrors.firstName = "First name is required.";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!isValidEmail(form.email)) newErrors.email = "Enter a valid email address.";
    if (!form.password.trim()) newErrors.password = "Password is required.";
    else if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters.";
    if (!form.confirmPassword.trim()) newErrors.confirmPassword = "Please confirm your password.";
    else if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Replace with real registration flow
      alert(`${role} account created successfully for ${form.email}`);
    }
  };

  const handleRoleChange = (selectedRole: Role) => {
    setRole(selectedRole);
    // Navigate to company form if Company selected
    if (selectedRole === "Company") {
      navigate("/company-form");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full max-w-3xl bg-white p-10 rounded-lg shadow-sm border border-gray-200">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Sparkles className="text-blue-600 w-8 h-8" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-1">Join AI Recruitment</h1>
        <p className="text-center text-[12px] text-gray-600 mb-6">Create your account to get started</p>

        {/* Role Selection */}
        <div className="mb-6">
          <p className="text-left font-semibold mb-2">I am a</p>
          <div className="flex gap-4">
            {roles.map((r) => (
              <button
                key={r.label}
                type="button"
                onClick={() => handleRoleChange(r.label as Role)}
                className={`flex-1 flex flex-col items-center justify-center gap-2 py-4 border-2 rounded-lg text-sm font-medium transition-all ${
                  role === r.label ? "border-blue-500 text-blue-600 bg-blue-50" : "border-gray-200 text-gray-700 hover:border-gray-300 bg-white"
                }`}
              >
                {r.icon}
                <span className="font-medium text-sm mt-1">{r.label}</span>
                <span className="text-xs text-gray-500">{r.subtitle}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form className="space-y-4 text-left" onSubmit={handleSubmit} noValidate>
          {/* First & Last Name */}
          <div className="grid grid-cols-2 gap-4">
            {["firstName", "lastName"].map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field === "firstName" ? "First Name *" : "Last Name *"}
                </label>
                <input
                  id={field}
                  value={form[field as keyof FormData]}
                  onChange={handleChange}
                  placeholder={field === "firstName" ? "Enter your first name" : "Enter your last name"}
                  className={`w-full border rounded-lg px-3 py-2 text-sm ${
                    errors[field as keyof FormData] ? "border-2 border-red-500" : " border-2 border-gray-300 focus:outline-none focus:border-blue-500"
                  }`}
                />
                {errors[field as keyof FormData] && <p className="text-xs text-red-500 mt-1">{errors[field as keyof FormData]}</p>}
              </div>
            ))}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email address *</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={`w-full border rounded-lg px-3 py-2 text-sm ${
                errors.email ? "border-2 border-red-500" : "border-2 border-gray-300 focus:outline-none focus:border-blue-500"
              }`}
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>

          {/* Phone & Location */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "phone", label: "Phone", placeholder: "Your phone number" },
              { id: "location", label: "Location", placeholder: "City, State/Country" },
            ].map((f) => (
              <div key={f.id}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                <input
                  id={f.id}
                  value={form[f.id as keyof FormData]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            ))}
          </div>

          {/* Job Title & Company */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "jobTitle", label: "Current Job Title", placeholder: "Your current position" },
              { id: "company", label: "Current Company", placeholder: "Your current employer" },
            ].map((f) => (
              <div key={f.id}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                <input
                  id={f.id}
                  value={form[f.id as keyof FormData]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { id: "linkedin", label: "LinkedIn", placeholder: "LinkedIn URL" },
              { id: "github", label: "GitHub", placeholder: "GitHub profile URL" },
              { id: "website", label: "Website", placeholder: "Personal website" },
            ].map((f) => (
              <div key={f.id}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                <input
                  id={f.id}
                  type="url"
                  value={form[f.id as keyof FormData]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            ))}
          </div>

          {/* Professional Summary */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Professional Summary</label>
            <textarea
              id="summary"
              value={form.summary}
              onChange={handleChange}
              placeholder="Brief description of your professional background and goals"
              rows={1}
              className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Password Fields */}
          <div className="grid grid-cols-1 gap-4">
            {/* Password */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                className={`w-full border rounded-lg px-3 py-2 text-sm pr-10 ${
                  errors.password ? "border-2 border-red-500" : " border-2 border-gray-300 focus:outline-none focus:border-blue-500"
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
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password *</label>
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className={`w-full border rounded-lg px-3 py-2 text-sm pr-10 ${
                  errors.confirmPassword ? "border-2 border-red-500" : " border-2 border-gray-300 focus:outline-none focus:border-blue-500"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
            </div>
          </div>

          {/* Submit */}
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2  transition">
            Create {role} Account
          </button>
        </form>

        {/* Sign In Link */}
        <p className="text-sm text-gray-600 text-center mt-6">
          Already have an account?{" "}
          <Link className="text-blue-600 hover:underline font-medium" to="/loginpage">Sign in here</Link>
        </p>
      </div>
    </div>
  );
}
