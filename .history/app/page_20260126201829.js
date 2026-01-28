import Link from "next/link";

export default function HomePage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
            Find trusted workers for{" "}
            <span className="text-yellow-400">home services</span>
          </h1>

          <p className="text-white/70 mt-4 text-lg">
            User login → approved workers list → chat. Worker dashboard → profile
            + paid ranking. Admin → approve workers. Wallet + referral system
            included in roadmap.
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <Link
              href="/auth/signup"
              className="px-5 py-3 rounded-xl bg-yellow-500 text-gray-900 font-semibold hover:bg-yellow-400 transition"
            >
              Get Started
            </Link>

            <Link
              href="/auth/login"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 transition"
            >
              Login
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="font-semibold">Admin Approval</div>
              <div className="text-sm text-white/60 mt-1">
                Only approved workers are visible.
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="font-semibold">Wallet System</div>
              <div className="text-sm text-white/60 mt-1">
                Balance + wallet history (credit/debit).
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="font-semibold">Paid Ranking</div>
              <div className="text-sm text-white/60 mt-1">
                Workers can pay to boost visibility.
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 blur-3xl bg-yellow-500/10 rounded-full" />
          <div className="relative rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm text-white/70">Demo Flow</div>
            <div className="mt-4 space-y-3 text-sm">
              <div className="p-3 rounded-xl bg-gray-900/60 border border-white/10">
                1) User Signup/Login
              </div>
              <div className="p-3 rounded-xl bg-gray-900/60 border border-white/10">
                2) See Active Workers (Approved only)
              </div>
              <div className="p-3 rounded-xl bg-gray-900/60 border border-white/10">
                3) Chat with Worker
              </div>
              <div className="p-3 rounded-xl bg-gray-900/60 border border-white/10">
                4) Worker uses Wallet → Paid Ranking
              </div>
              <div className="p-3 rounded-xl bg-gray-900/60 border border-white/10">
                5) Referral Bonus → Wallet History
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Link
                href="/auth/signup"
                className="flex-1 text-center px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 transition"
              >
                Signup
              </Link>
              <Link
                href="/auth/login"
                className="flex-1 text-center px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 transition"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
