// Dashboard.tsx
import { useState, type JSX } from "react";
import {
  Search,
  Bell,
  Plus,
  Home,
  Briefcase,
  FileText,
  Users,
  BarChart2,
  Calendar,
  Building,
  LogOut,
  Eye,
  Clock,
  Cog,
  ChevronRight,
  ChevronDown
} from "lucide-react";
import JobManagement from "../Pages/JobManagement";

const [openDropdown, setOpenDropdown] = useState<string | null>(null);

const toggleDropdown = (key: string) => {
  setOpenDropdown((prev) => (prev === key ? null : key));
};


type TabKey =
  | "overview"
  | "jobs"
  | "applications"
  | "analytics"
  | "management"
  | "team";

export default function Dashboard(): JSX.Element {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [query, setQuery] = useState<string>("");
  

  const stats = {
    activeJobs: 0,
    totalApplications: 0,
    totalViews: 0,
    newToday: 0,
    avgApplications: 0,
  };

  // const recentJobs: any[] = [];
  // const recentApplications: any[] = [];
  // const notifications: string[] = [];

  const tabs: { key: TabKey; label: string; icon: JSX.Element }[] = [
    {
      key: "overview",
      label: "Overview",
      icon: <BarChart2 className="w-5 h-5" />,
    },
    { key: "jobs", label: "Jobs", icon: <Briefcase className="w-5 h-5" /> },
    {
      key: "applications",
      label: "Applications",
      icon: <FileText className="w-5 h-5" />,
    },
    {
      key: "analytics",
      label: "Analytics",
      icon: <BarChart2 className="w-5 h-5" />,
    },
    {
      key: "management",
      label: "Management",
      icon: <Cog className="w-5 h-5" />,
    },
    { key: "team", label: "Team", icon: <Users className="w-5 h-5" /> },
  ];

 const navItems = [
  { key: "overview", label: "Dashboard", icon: <Home className="w-5 h-5" />, showChevron: false },
  {
    key: "jobs",
    label: "Job Management",
    icon: <Briefcase className="w-5 h-5" />,
    showChevron: true,
    subItems: [
      { key: "all-jobs", label: "All Jobs" },
      { key: "create-job", label: "Create Job" },
      { key: "job-templates", label: "Job Templates" },
    ],
  },
  {
    key: "candidates",
    label: "Candidates",
    icon: <Users className="w-5 h-5" />,
    showChevron: true,
    subItems: [
      { key: "all-candidates", label: "All Candidates" },
      { key: "ai-matching", label: "AI Matching" },
      { key: "talent-pool", label: "Talent Pool" },
    ],
  },
  {
    key: "applications",
    label: "Applications",
    icon: <FileText className="w-5 h-5" />,
    showChevron: false,
  },
  {
    key: "calendar",
    label: "Interviews",
    icon: <Calendar className="w-5 h-5" />,
    showChevron: true,
  },
  {
    key: "analytics",
    label: "Analytics",
    icon: <BarChart2 className="w-5 h-5" />,
    showChevron: true,
  },
  { key: "team", label: "Team", icon: <Users className="w-5 h-5" />, showChevron: true },
  { key: "settings", label: "Settings", icon: <Cog className="w-5 h-5" />, showChevron: false },
];


  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="h-16 flex items-center px-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className=" text-blue-600 p-2 rounded">
              <Building className="w-7 h-7" />
            </div>
            <span className="font-semibold text-gray-800 text-sm">
              HR AI Recruitment
            </span>
          </div>
        </div>

<nav className="flex-1 px-2 py-4">
  <ul className="space-y-1">
    {navItems.map((item) => (
      <li key={item.key}>
        <button
          onClick={() => {
            if (item.subItems) toggleDropdown(item.key);
            else setActiveTab(item.key as TabKey);
          }}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded text-sm font-medium transition ${
            activeTab === item.key
              ? "bg-blue-50 text-blue-600"
              : "text-gray-700 hover:bg-gray-50"
          }`}
        >
          <div className="flex-1 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {item.icon}
              <span>{item.label}</span>
            </div>

            {item.showChevron && (
              <ChevronRight
                className={`w-4 h-4 text-gray-400 transition-transform ${
                  openDropdown === item.key ? "rotate-90" : ""
                }`}
              />
            )}
          </div>
        </button>

        {/* Dropdown Menu */}
        {item.subItems && openDropdown === item.key && (
          <ul className="ml-9 mt-1 space-y-1">
            {item.subItems.map((sub) => (
              <li key={sub.key}>
                <button
                  onClick={() => setActiveTab(sub.key as TabKey)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition ${
                    activeTab === sub.key
                      ? "bg-blue-100 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {sub.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </li>
    ))}
  </ul>
</nav>

      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="relative w-[380px]">
            <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search candidates, jobs, applications..."
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm">
              <Plus className="w-4 h-4" />
              Post Job
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-blue-200 text-blue-600 w-8 h-8 flex items-center justify-center rounded-full">
                <Building className="w-4 h-4" />
              </div>
              <span className="text-sm text-gray-600">stage@tupmail.com</span>
              <LogOut className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </header>

        {/* Page header */}
        <div className="bg-white border-t border-gray-200 ">
          <div className="flex items-center justify-between border-b border-gray-200  px-24 py-3">
            <div className="flex items-center gap-3">
              <div className=" text-blue-600 w-8 h-8 flex items-center justify-center rounded">
                <Building className="w-7 h-7" />
              </div>
              <h2 className="text-sm font-semibold text-gray-800">
                Company Dashboard
              </h2>
            </div>
            <button className="flex  items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm">
              <Plus className="w-4 h-4" /> Post New Job
            </button>
          </div>

          <div className=" px-24">
            <nav className="flex gap-6  border-b border-gray-200 ">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setActiveTab(t.key)}
                  className={`text-sm flex gap-2   ${
                    activeTab === t.key
                      ? "text-blue-600 border-b-2 py-3 border-blue-600 font-medium"
                      : "text-gray-400 py-3 hover:text-blue-600"
                  }`}
                >
                  {t.icon}
                  {t.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Overview Content */}
        <main className="p-6">
          {activeTab === "overview" ? (
            <section className="space-y-6 px-18">
              {/* Stat cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  icon={<Briefcase color="blue" />}
                  title="Active Jobs"
                  value={stats.activeJobs}
                />
                <StatCard
                  icon={<FileText color="green" />}
                  title="Total Applications"
                  value={stats.totalApplications}
                />
                <StatCard
                  icon={<Eye color="purple" />}
                  title="Total Views"
                  value={stats.totalViews}
                />
                <StatCard
                  icon={<Clock color="orange" />}
                  title="New Today"
                  value={stats.newToday}
                />
              </div>

              {/* Avg Applications */}
              <div className="grid grid-row-1 lg:grid-cols-1 gap-6">
                <div className=" flex  gap-4  items-center bg-white border border-gray-200 rounded-md p-4 shadow-sm">
                  <div>
                    <BarChart2 color="red " />
                  </div>
                  <div>
                    <h4 className="text-sm text-gray-500 mb-2">
                      Avg Applications
                    </h4>
                    <div className="text-2xl font-semibold text-gray-800 ">
                      {stats.avgApplications}
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-md p-4 shadow-sm">
                  <h4 className="text-sm text-gray-800 font-semibold mb-2">
                    Recent Jobs
                  </h4>
                  <EmptyState label="" />
                </div>

                <div className="bg-white border border-gray-200 rounded-md p-4 shadow-sm">
                  <h4 className="text-sm text-gray-800 font-semibold mb-2">
                    Recent Applications
                  </h4>
                  <EmptyState label="" />
                </div>

                <div className="bg-white border border-gray-200 rounded-md p-4 col-span-3 lg:col-span-1">
                  <h4 className="text-sm text-gray-800 font-semibold mb-2">
                    Recent Notifications
                  </h4>
                  <EmptyState label="" />
                </div>
              </div>
            </section>
        ) : activeTab === "jobs" ? (
    <JobManagement /> // ⬅️ this line loads the new Job Management screen
  ) : (
            <section>
              <div className="bg-white border border-gray-200 rounded-md p-6">
                <h3 className="text-lg font-semibold capitalize">
                  {activeTab}
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  Placeholder for <strong>{activeTab}</strong> tab.
                </p>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

/* Stat card component */
function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number | string;
  icon?: JSX.Element;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-md p-4 flex items-center gap-4 shadow-sm">
      <div className="text-gray-300">{icon}</div>

      <div>
        <div className="text-sm text-gray-500">{title}</div>
        <div className="text-2xl font-semibold text-gray-800">{value}</div>
      </div>
    </div>
  );
}

/* Empty placeholder */
function EmptyState({ label }: { label: string }) {
  return (
    <div className="text-sm text-gray-400 py-4 text-center border-t border-gray-100">
      {label}
    </div>
  );
}
