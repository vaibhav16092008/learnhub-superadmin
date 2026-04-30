"use client";

export default function SuperAdminLoginPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#F0F4FF] via-[#F0F4FF] to-[#E8F0FE] font-['Huninn',sans-serif] antialiased">
      {/* Animated Floating Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-20 h-96 w-96 rounded-full bg-primary-500/10 blur-3xl animate-float-slow" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-primary-300/10 blur-3xl animate-float-reverse" />
        <div className="absolute top-1/3 left-1/4 h-64 w-64 rounded-full bg-primary-400/5 blur-2xl animate-float" />
        <div className="absolute bottom-1/4 right-1/3 h-72 w-72 rounded-full bg-primary-200/5 blur-2xl animate-float-slow" />
      </div>

      {/* Left Side - Full Background Image with Overlay Text */}
      <div className="hidden lg:block fixed left-0 top-0 h-full w-1/2">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url("https://schoolingpro.in/assets/images/banner/banner2.jfif")',
          }}
        />

        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 via-primary-800/70 to-primary-900/80" />

        {/* Content Overlay */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-12 text-center">
          {/* Logo/Badge */}
          <div className="mb-8">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md border border-white/30">
              <svg
                className="h-10 w-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
          </div>

          <h2 className="text-5xl font-bold text-white drop-shadow-lg mb-4">
            School ERP
          </h2>

          <p className="text-xl text-primary-100 max-w-md leading-relaxed">
            Centralized Management Platform for Educational Excellence
          </p>

          {/* Stats Section */}
          <div className="mt-12 grid grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">98%</div>
              <div className="text-sm text-primary-100">
                Parent Satisfaction
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-sm text-primary-100">System Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">1M+</div>
              <div className="text-sm text-primary-100">Users Managed</div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="mt-12 w-20 h-0.5 bg-white/40 rounded-full" />
          <p className="mt-4 text-sm text-primary-100/80">
            Secure Access for Authorized Personnel Only
          </p>
        </div>
      </div>

      {/* Main Content - Centered Login Card */}
      <div className="relative flex min-h-screen items-center justify-center p-4 lg:ml-auto lg:w-1/2">
        {/* Login Card with Claymorphism + Glass overlay */}
        <div
          className="w-full max-w-[420px] rounded-[32px] bg-white/80 backdrop-blur-sm p-8 transition-all duration-300 hover:shadow-xl"
          style={{
            boxShadow:
              "0 25px 45px -12px rgba(16,185,129,0.2), inset 0 -4px 8px rgba(255,255,255,0.8), inset 0 2px 4px rgba(255,255,255,0.5)",
          }}
        >
          {/* Logo Placeholder (Soft Clay Style) */}
          <div className="mb-6 flex justify-center">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 transition-all duration-300 hover:scale-105"
              style={{
                boxShadow:
                  "0 10px 20px -5px rgba(16,185,129,0.4), inset 0 -2px 0 rgba(0,0,0,0.1), inset 0 2px 0 rgba(255,255,255,0.5)",
              }}
            >
              <svg
                className="h-8 w-8 text-white drop-shadow-sm"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
          </div>

          {/* Header Section */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Super Admin Login
            </h1>
            <p className="mt-2 text-sm font-medium text-gray-500">
              School ERP Dashboard Access
            </p>
          </div>

          {/* Form */}
          <form className="space-y-6">
            {/* Email / Username Field */}
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Email or Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="email"
                  name="email"
                  placeholder="admin@school.edu"
                  className="w-full rounded-2xl border-none bg-[#F0F4FF] px-4 py-3.5 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all duration-200"
                  style={{
                    boxShadow:
                      "inset 4px 4px 10px rgba(0,0,0,0.05), inset -4px -4px 10px rgba(255,255,255,0.8)",
                  }}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="mb-1 flex justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
              </div>
              <div className="relative">
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  className="w-full rounded-2xl border-none bg-[#F0F4FF] px-4 py-3.5 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all duration-200"
                  style={{
                    boxShadow:
                      "inset 4px 4px 10px rgba(0,0,0,0.05), inset -4px -4px 10px rgba(255,255,255,0.8)",
                  }}
                />
              </div>
            </div>

            {/* Emerald Clay Button */}
            <button
              type="submit"
              className="group relative w-full rounded-2xl bg-primary-500 py-3.5 font-semibold text-white transition-all duration-150 active:translate-y-1"
              style={{
                boxShadow:
                  "0 8px 0 #047857, 0 10px 20px -5px rgba(16,185,129,0.4)",
              }}
              onMouseDown={(e) => {
                const target = e.currentTarget;
                target.style.boxShadow =
                  "0 4px 0 #047857, 0 10px 20px -5px rgba(16,185,129,0.4)";
              }}
              onMouseUp={(e) => {
                const target = e.currentTarget;
                target.style.boxShadow =
                  "0 8px 0 #047857, 0 10px 20px -5px rgba(16,185,129,0.4)";
              }}
              onMouseLeave={(e) => {
                const target = e.currentTarget;
                target.style.boxShadow =
                  "0 8px 0 #047857, 0 10px 20px -5px rgba(16,185,129,0.4)";
              }}
            >
              Sign In
            </button>

            {/* Secondary Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                className="text-sm font-medium text-primary-600 transition-all duration-200 hover:text-primary-700 hover:underline"
              >
                Forgot Password?
              </button>
              <button
                type="button"
                className="text-sm font-medium transition-all duration-200 hover:underline"
                style={{ color: "#FF6B6B" }}
              >
                Need Help?
              </button>
            </div>
          </form>

          {/* Footer note */}
          <p className="mt-8 text-center text-xs text-gray-400">
            Secure access for authorized personnel only
          </p>
        </div>
      </div>

      {/* Custom CSS for floating animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) translateX(10px) rotate(5deg);
          }
        }
        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateY(30px) translateX(-15px) rotate(-3deg);
          }
        }
        @keyframes float-reverse {
          0%,
          100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-25px) translateX(-20px) rotate(4deg);
          }
        }
        .animate-float {
          animation: float 12s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 18s ease-in-out infinite;
        }
        .animate-float-reverse {
          animation: float-reverse 15s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
