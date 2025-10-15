// JoiningForm.tsx
import React, { useState, type JSX } from "react";
import { Eye, EyeOff, Sparkles,  Building } from "lucide-react";
import { CiUser } from "react-icons/ci";
import { Link, useNavigate } from "react-router-dom";

type Role = "Job Seeker" | "Company";

interface FormData {
  companyName: string;
  companyEmail: string;
  industry: string;
  companySize: string;
  website: string;
  description: string;
  contactPerson: string;
  contactTitle: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  foundedYear: string;
  employeeCount: string;
  password: string;
  confirmPassword: string;
}

const initialState: FormData = {
  companyName: "",
  companyEmail: "",
  industry: "",
  companySize: "",
  website: "",
  description: "",
  contactPerson: "",
  contactTitle: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  country: "",
  postalCode: "",
  foundedYear: "",
  employeeCount: "",
  password: "",
  confirmPassword: "",
};

export default function JoiningForm(): JSX.Element {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("Company");
  const [form, setForm] = useState<FormData>(initialState);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const roles = [
    {
      label: "Job Seeker",
      icon: <CiUser  size={18} />,
      subtitle: "Looking for opportunities",
    },
    {
      label: "Company",
      icon: <Building size={18} />,
      subtitle: "Hiring talent",
    },
  ];

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const temp: Partial<FormData> = {};

    if (!form.companyName.trim()) temp.companyName = "Company name is required.";
    if (!form.companyEmail.trim()) temp.companyEmail = "Company email is required.";
    else if (!isValidEmail(form.companyEmail)) temp.companyEmail = "Enter a valid email address.";
    if (!form.industry.trim()) temp.industry = "Industry is required.";
    if (!form.companySize.trim()) temp.companySize = "Company size is required.";
    if (!form.contactPerson.trim()) temp.contactPerson = "Contact person is required.";

    if (!form.password.trim()) temp.password = "Password is required.";
    else if (form.password.length < 6) temp.password = "Password must be at least 6 characters.";
    if (!form.confirmPassword.trim()) temp.confirmPassword = "Please confirm your password.";
    else if (form.password !== form.confirmPassword) temp.confirmPassword = "Passwords do not match.";

    if (form.foundedYear && !/^\d{4}$/.test(form.foundedYear)) temp.foundedYear = "Enter a valid year (YYYY).";
    if (form.employeeCount && !/^\d+$/.test(form.employeeCount)) temp.employeeCount = "Enter a valid number.";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      alert(`${role} account created for ${form.companyEmail || "(no-email)"}`);
      console.log("Submitted form:", form);
      setForm(initialState);
    }
  };

  const baseInput = "w-full rounded-lg px-3 py-2 text-sm";
  const validBorder = "border-2 border-gray-300 focus:outline-none focus:border-blue-500";
  const errorBorder = "border-2 border-red-500";

  const fieldClass = (key?: keyof FormData) => `${baseInput} ${key && errors[key] ? errorBorder : validBorder}`;

  const handleRoleChange = (selected: Role) => {
    setRole(selected);
    if (selected === "Job Seeker") {
      navigate("/job-seeker");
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

        {/* Form card */}
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Company Name */}
          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1">Company Name *</label>
            <input id="companyName" name="companyName" value={form.companyName} onChange={handleChange} placeholder="Enter your company name" className={fieldClass("companyName")} />
            {errors.companyName && <p className="text-xs text-red-500 mt-1">{errors.companyName}</p>}
          </div>

          {/* Company Email */}
          <div>
            <label htmlFor="companyEmail" className="block text-sm font-medium text-gray-700 mb-1">Company Email *</label>
            <input id="companyEmail" name="companyEmail" type="email" value={form.companyEmail} onChange={handleChange} placeholder="Enter company email" className={fieldClass("companyEmail")} />
            {errors.companyEmail && <p className="text-xs text-red-500 mt-1">{errors.companyEmail}</p>}
          </div>

          {/* Industry & Company Size */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-1">Industry *</label>
              <select id="industry" name="industry" value={form.industry} onChange={handleChange} className={fieldClass("industry")}>
                <option value="">Select Industry</option>
                <option>Technology</option>
                <option>Finance</option>
                <option>Healthcare</option>
                <option>Education</option>
                <option>Marketing</option>
                <option>Retail</option>
                <option>Other</option>
              </select>
              {errors.industry && <p className="text-xs text-red-500 mt-1">{errors.industry}</p>}
            </div>

            <div>
              <label htmlFor="companySize" className="block text-sm font-medium text-gray-700 mb-1">Company Size *</label>
              <select id="companySize" name="companySize" value={form.companySize} onChange={handleChange} className={fieldClass("companySize")}>
                <option value="">Select size</option>
                <option>1-10</option>
                <option>11-50</option>
                <option>51-200</option>
                <option>201-500</option>
                <option>500+</option>
              </select>
              {errors.companySize && <p className="text-xs text-red-500 mt-1">{errors.companySize}</p>}
            </div>
          </div>

          {/* Website */}
          <div>
            <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-1">Company Website</label>
            <input id="website" name="website" value={form.website} onChange={handleChange} placeholder="https://yourcompany.com" className={`${baseInput} ${validBorder}`} />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Company Description</label>
            <textarea id="description" name="description" value={form.description} onChange={handleChange} placeholder="Brief description of your company" rows={1} className={`${baseInput} ${validBorder} resize-none`} />
          </div>

          {/* Contact Person & Title */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="contactPerson" className="block text-sm font-medium text-gray-700 mb-1">Contact Person *</label>
              <input id="contactPerson" name="contactPerson" value={form.contactPerson} onChange={handleChange} placeholder="Primary contact name" className={fieldClass("contactPerson")} />
              {errors.contactPerson && <p className="text-xs text-red-500 mt-1">{errors.contactPerson}</p>}
            </div>

            <div>
              <label htmlFor="contactTitle" className="block text-sm font-medium text-gray-700 mb-1">Contact Title</label>
              <input id="contactTitle" name="contactTitle" value={form.contactTitle} onChange={handleChange} placeholder="Job title" className={`${baseInput} ${validBorder}`} />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="Company phone number" className={`${baseInput} ${validBorder}`} />
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input id="address" name="address" value={form.address} onChange={handleChange} placeholder="Street address" className={`${baseInput} ${validBorder}`} />
          </div>

          {/* City / State / Country */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input id="city" name="city" value={form.city} onChange={handleChange} placeholder="City" className={`${baseInput} ${validBorder}`} />
            </div>

            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">State/Province</label>
              <input id="state" name="state" value={form.state} onChange={handleChange} placeholder="State" className={`${baseInput} ${validBorder}`} />
            </div>

            <div>
              <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">Country</label>
              <input id="country" name="country" value={form.country} onChange={handleChange} placeholder="Country" className={`${baseInput} ${validBorder}`} />
            </div>
          </div>

          {/* Postal / Founded / Employees */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
              <input id="postalCode" name="postalCode" value={form.postalCode} onChange={handleChange} placeholder="ZIP / Postal code" className={`${baseInput} ${validBorder}`} />
            </div>

            <div>
              <label htmlFor="foundedYear" className="block text-sm font-medium text-gray-700 mb-1">Founded Year</label>
              <input id="foundedYear" name="foundedYear" value={form.foundedYear} onChange={handleChange} placeholder="YYYY" className={fieldClass("foundedYear")} />
              {errors.foundedYear && <p className="text-xs text-red-500 mt-1">{errors.foundedYear}</p>}
            </div>

            <div>
              <label htmlFor="employeeCount" className="block text-sm font-medium text-gray-700 mb-1">Employee Count</label>
              <input id="employeeCount" name="employeeCount" value={form.employeeCount} onChange={handleChange} placeholder="Number of employees" className={fieldClass("employeeCount")} />
              {errors.employeeCount && <p className="text-xs text-red-500 mt-1">{errors.employeeCount}</p>}
            </div>
          </div>

          {/* Password */}
          <div className="relative">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
            <input id="password" name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="Create a strong password" className={`${fieldClass("password")} pr-10`} />
            <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-9 text-gray-500" aria-label="Toggle password visibility">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Confirm Password *</label>
            <input id="confirmPassword" name="confirmPassword" type={showConfirm ? "text" : "password"} value={form.confirmPassword} onChange={handleChange} placeholder="Confirm your password" className={`${fieldClass("confirmPassword")} pr-10`} />
            <button type="button" onClick={() => setShowConfirm((s) => !s)} className="absolute right-3 top-9 text-gray-500" aria-label="Toggle confirm password visibility">
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
          </div>

          {/* Submit */}
          <div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3  transition">
              Create {role} Account
            </button>
          </div>
        </form>

        {/* Footer */}
        <p className="text-sm text-gray-600 text-center mt-6">
          Already have an account?{" "}
          <Link to="/loginpage" className="text-blue-600 hover:underline font-medium">Sign in here</Link>
        </p>
      </div>
    </div>
  );
}
