import { useState, type JSX } from "react";
import {
  Briefcase,
  Eye,
  Users,
  BarChart2,
  MapPin,
  Clock,
  Trash2,
  Pencil,
} from "lucide-react";

export default function JobManagement() {
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [sortFilter, setSortFilter] = useState("Newest First");

  // Empty state jobs
  const jobs: any[] = [];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Job Management</h1>
          <p className="text-sm text-gray-500">
            Manage your job postings and track applications
          </p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700">
          + Post New Job
        </button>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          icon={<Briefcase className="w-5 h-5 text-blue-600" />}
          title="Total Jobs"
          value="6"
        />
        <StatCard
          icon={<Users className="w-5 h-5 text-green-600" />}
          title="Total Applications"
          value="0"
        />
        <StatCard
          icon={<Eye className="w-5 h-5 text-purple-600" />}
          title="Total Views"
          value="0"
        />
        <StatCard
          icon={<BarChart2 className="w-5 h-5 text-orange-500" />}
          title="Active Jobs"
          value="1"
        />
      </div>

      {/* Search + Filters */}
      <div className="bg-white border border-gray-200 rounded-md p-4 mb-4 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <input
            type="text"
            placeholder="Search jobs by title or department..."
            className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full md:w-[350px] focus:outline-none focus:ring-1 focus:ring-blue-500"
          />

          <div className="flex flex-wrap gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-300 rounded-md text-sm px-2 py-2 focus:ring-1 focus:ring-blue-500"
            >
              <option>All Status</option>
              <option>Active</option>
              <option>Draft</option>
              <option>Paused</option>
              <option>Closed</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="border border-gray-300 rounded-md text-sm px-2 py-2 focus:ring-1 focus:ring-blue-500"
            >
              <option>All Types</option>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
              <option>Internship</option>
            </select>

            <select
              value={sortFilter}
              onChange={(e) => setSortFilter(e.target.value)}
              className="border border-gray-300 rounded-md text-sm px-2 py-2 focus:ring-1 focus:ring-blue-500"
            >
              <option>Newest First</option>
              <option>Oldest First</option>
              <option>Most Applications</option>
              <option>Most Views</option>
            </select>
          </div>
        </div>
      </div>

      {/* Job List */}
      {jobs.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-md p-6 text-center text-gray-400 text-sm shadow-sm">
          No jobs found.
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- Components ---------------- */

function StatCard({
  icon,
  title,
  value,
}: {
  icon: JSX.Element;
  title: string;
  value: string | number;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-md p-4 flex items-center gap-3 shadow-sm">
      <div className="flex items-center justify-center bg-gray-50 p-2 rounded-md">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-lg font-semibold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

function JobCard({ job }: { job: any }) {
  return (
    <div className="bg-white border border-gray-200 rounded-md p-4 shadow-sm flex justify-between items-center">
      <div>
        <h3 className="font-medium text-gray-800">{job.title}</h3>
        <div className="flex gap-4 text-sm text-gray-500 mt-1">
          <span className="flex items-center gap-1">
            <Briefcase className="w-4 h-4" /> {job.department}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" /> {job.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" /> {job.type}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="text-gray-400 hover:text-blue-600">
          <Eye className="w-4 h-4" />
        </button>
        <button className="text-gray-400 hover:text-green-600">
          <Pencil className="w-4 h-4" />
        </button>
        <button className="text-gray-400 hover:text-red-500">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
