"use client";

import StepperForm from "@/components/form/StepperForm";
import { formConfig } from "@/config/formConfig";

// app/admin/page.tsx (Dashboard Page)
export default function AdminDashboard() {
  const stats = [
    { label: "Total Schools", value: "48", change: "+12%", color: "primary" },
    { label: "Active Modules", value: "24", change: "+3", color: "blue" },
    {
      label: "Pending Payments",
      value: "₹1.2L",
      change: "+8%",
      color: "orange",
    },
    { label: "New Registrations", value: "6", change: "+2", color: "purple" },
  ];

  const recentSchools = [
    { name: "Green Valley School", date: "2 hours ago", status: "pending" },
    { name: "Sunrise Academy", date: "Yesterday", status: "approved" },
    { name: "Metropolitan School", date: "3 days ago", status: "approved" },
    { name: "Oxford International", date: "5 days ago", status: "pending" },
  ];
  const handleFormComplete = (data: any) => {
    console.log("Form completed with data:", data);
    // You can add additional logic here like redirecting or showing a success modal
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="rounded-2xl bg-white/70 p-6 shadow-sm backdrop-blur-lg">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, Admin
        </h1>
        <p className="mt-1 text-gray-600">
          Here's what's happening with your schools today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group rounded-2xl bg-white/70 p-5 shadow-sm backdrop-blur-lg transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-sm text-gray-600">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {stat.value}
            </p>
            <p className={`mt-2 text-xs text-${stat.color}-600`}>
              {stat.change} from last month
            </p>
          </div>
        ))}
      </div>
      <StepperForm config={formConfig} onComplete={handleFormComplete} />

      {/* Recent Activity & Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent School Registrations */}
        <div className="rounded-2xl bg-white/70 p-6 shadow-sm backdrop-blur-lg">
          <h3 className="text-lg font-semibold text-gray-900">
            Recent School Registrations
          </h3>
          <div className="mt-4 space-y-3">
            {recentSchools.map((school) => (
              <div
                key={school.name}
                className="flex items-center justify-between border-b border-gray-200/50 pb-3 last:border-0"
              >
                <div>
                  <p className="font-medium text-gray-900">{school.name}</p>
                  <p className="text-xs text-gray-500">{school.date}</p>
                </div>
                <span
                  className={`rounded-full px-2 py-1 text-xs font-medium ${
                    school.status === "approved"
                      ? "bg-primary-100 text-primary-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {school.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-2xl bg-white/70 p-6 shadow-sm backdrop-blur-lg">
          <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
          <div className="mt-4 grid gap-3">
            <button className="rounded-xl bg-primary-600 px-4 py-3 text-left text-white transition-all hover:bg-primary-700 hover:shadow-lg">
              + Register New School
            </button>
            <button className="rounded-xl border border-primary-200 bg-white/50 px-4 py-3 text-left text-gray-700 transition-all hover:bg-primary-50">
              💰 Manage Module Pricing
            </button>
            <button className="rounded-xl border border-primary-200 bg-white/50 px-4 py-3 text-left text-gray-700 transition-all hover:bg-primary-50">
              📊 View Payment Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
