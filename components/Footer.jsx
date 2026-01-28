import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="font-semibold text-lg">Home Service Platform</div>
          <p className="text-white/60 text-sm mt-2">
            Find verified service providers, manage bookings, chat, and grow with
            paid ranking + wallet + referral system.
          </p>
        </div>

        <div>
          <div className="font-semibold">Quick Links</div>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <Link className="text-white/70 hover:text-white" href="/">
              Home
            </Link>
            <Link className="text-white/70 hover:text-white" href="/auth/login">
              Login
            </Link>
            <Link className="text-white/70 hover:text-white" href="/auth/signup">
              Signup
            </Link>
          </div>
        </div>

        <div>
          <div className="font-semibold">Support</div>
          <div className="mt-3 text-sm text-white/60">
            Email: support@example.com <br />
            Hours: 10 AM – 7 PM
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Home Service Platform. All rights reserved.
      </div>
    </footer>
  );
}
