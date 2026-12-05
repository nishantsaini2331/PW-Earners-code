import { Link } from 'react-router';

export default function MyRegistrationsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-24">
      {/* Page Header */}
      <div className="space-y-2 border-b border-[#EBE8DF] pb-6">
        <h1 className="text-3xl font-extrabold text-[#111] tracking-tight">
          My Tickets & Digital Passes
        </h1>
        <p className="text-sm text-stone-600">
          Access your confirmed passes, digital QR codes, and event check-in details.
        </p>
      </div>

      <div className="space-y-6">
        {/* Pass 1 */}
        <div className="group relative bg-white rounded-3xl border border-[#E8E5DC] overflow-hidden shadow-subtle flex flex-col md:flex-row hover:border-[#D0CBC0] transition-all">
          {/* Left side ticket info */}
          <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C2410C] bg-orange-50 px-2.5 py-1 rounded-md border border-orange-100">
                  ESP-892401
                </span>

                <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#EBF3ED] text-[#245436] border border-[#CFE2D4] text-xs px-2.5 py-1 rounded-full font-medium">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-emerald-500" />
                  Confirmed
                </span>
              </div>

              <h3 className="text-xl font-bold text-stone-900 leading-snug">
                <Link
                  to="/events/next-gen-react-summit"
                  className="hover:text-[#E65100] transition-colors"
                >
                  Next-Gen React & Server Components Summit
                </Link>
              </h3>

              <div className="flex items-center gap-4 text-xs text-stone-600 font-medium flex-wrap pt-1">
                <span className="flex items-center gap-1.5 text-stone-800">
                  <span>📅</span>
                  Sat, Nov 15, 2026
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5 text-stone-800">
                  <span>📍</span>
                  Bangalore International Centre, Domlur, Bengaluru
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F2EFE8] flex items-center justify-between text-xs text-stone-500">
              <div>
                <p className="text-[10px] uppercase font-bold text-stone-400">Attendee</p>
                <p className="font-semibold text-stone-900">
                  Rohit Verma (1 Pass)
                </p>
              </div>

              <div>
                <p className="text-[10px] uppercase font-bold text-stone-400 text-right">
                  Total
                </p>
                <p className="font-bold text-stone-900 text-right">
                  ₹1,499
                </p>
              </div>
            </div>
          </div>

          {/* Perforated ticket tear line */}
          <div className="hidden md:flex flex-col justify-between items-center py-2 px-1 relative">
            <div className="w-5 h-5 rounded-full bg-[#FAF9F5] -mt-5 -ml-2 border-b border-[#DDD9CE]" />
            <div className="w-px h-full border-r border-dashed border-[#DDD9CE]" />
            <div className="w-5 h-5 rounded-full bg-[#FAF9F5] -mb-5 -ml-2 border-t border-[#DDD9CE]" />
          </div>

          {/* Right side QR stub */}
          <div className="bg-[#FAF9F5] p-6 sm:p-7 md:w-64 border-t md:border-t-0 md:border-l border-[#EBE8DF] flex flex-col items-center justify-between text-center gap-4">
            <div className="space-y-1">
              <p className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
                Digital Pass
              </p>
              <div className="w-24 h-24 bg-white p-2 rounded-2xl border border-[#DDD9CE] shadow-sm flex items-center justify-center mx-auto text-4xl">
                🏁
              </div>
              <p className="text-[10px] text-stone-400 font-mono">Present at venue entrance</p>
            </div>

            <button
              type="button"
              className="text-xs text-rose-600 hover:text-rose-800 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>🗑️</span> Cancel Booking
            </button>
          </div>
        </div>

        {/* Pass 2 */}
        <div className="group relative bg-white rounded-3xl border border-[#E8E5DC] overflow-hidden shadow-subtle flex flex-col md:flex-row hover:border-[#D0CBC0] transition-all">
          <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C2410C] bg-orange-50 px-2.5 py-1 rounded-md border border-orange-100">
                  ESP-419823
                </span>

                <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#EBF3ED] text-[#245436] border border-[#CFE2D4] text-xs px-2.5 py-1 rounded-full font-medium">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-emerald-500" />
                  Confirmed
                </span>
              </div>

              <h3 className="text-xl font-bold text-stone-900 leading-snug">
                <Link
                  to="/events/acoustic-sunset-indie-showcase"
                  className="hover:text-[#E65100] transition-colors"
                >
                  Acoustic Sunset Indie Showcase
                </Link>
              </h3>

              <div className="flex items-center gap-4 text-xs text-stone-600 font-medium flex-wrap pt-1">
                <span className="flex items-center gap-1.5 text-stone-800">
                  <span>📅</span>
                  Fri, Nov 22, 2026
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5 text-stone-800">
                  <span>📍</span>
                  Kala Ghoda Amphitheatre, Mumbai
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F2EFE8] flex items-center justify-between text-xs text-stone-500">
              <div>
                <p className="text-[10px] uppercase font-bold text-stone-400">Attendee</p>
                <p className="font-semibold text-stone-900">
                  Rohit Verma (2 Passes)
                </p>
              </div>

              <div>
                <p className="text-[10px] uppercase font-bold text-stone-400 text-right">
                  Total
                </p>
                <p className="font-bold text-stone-900 text-right">
                  ₹1,598
                </p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex flex-col justify-between items-center py-2 px-1 relative">
            <div className="w-5 h-5 rounded-full bg-[#FAF9F5] -mt-5 -ml-2 border-b border-[#DDD9CE]" />
            <div className="w-px h-full border-r border-dashed border-[#DDD9CE]" />
            <div className="w-5 h-5 rounded-full bg-[#FAF9F5] -mb-5 -ml-2 border-t border-[#DDD9CE]" />
          </div>

          <div className="bg-[#FAF9F5] p-6 sm:p-7 md:w-64 border-t md:border-t-0 md:border-l border-[#EBE8DF] flex flex-col items-center justify-between text-center gap-4">
            <div className="space-y-1">
              <p className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
                Digital Pass
              </p>
              <div className="w-24 h-24 bg-white p-2 rounded-2xl border border-[#DDD9CE] shadow-sm flex items-center justify-center mx-auto text-4xl">
                🏁
              </div>
              <p className="text-[10px] text-stone-400 font-mono">Present at venue entrance</p>
            </div>

            <button
              type="button"
              className="text-xs text-rose-600 hover:text-rose-800 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>🗑️</span> Cancel Booking
            </button>
          </div>
        </div>

        {/* Pass 3 */}
        <div className="group relative bg-white rounded-3xl border border-[#E8E5DC] overflow-hidden shadow-subtle flex flex-col md:flex-row hover:border-[#D0CBC0] transition-all">
          <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C2410C] bg-orange-50 px-2.5 py-1 rounded-md border border-orange-100">
                  ESP-103847
                </span>

                <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#EBF3ED] text-[#245436] border border-[#CFE2D4] text-xs px-2.5 py-1 rounded-full font-medium">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-emerald-500" />
                  Confirmed
                </span>
              </div>

              <h3 className="text-xl font-bold text-stone-900 leading-snug">
                <Link
                  to="/events/founders-angel-pitch-conclave"
                  className="hover:text-[#E65100] transition-colors"
                >
                  Founders & Angel Pitch Conclave
                </Link>
              </h3>

              <div className="flex items-center gap-4 text-xs text-stone-600 font-medium flex-wrap pt-1">
                <span className="flex items-center gap-1.5 text-stone-800">
                  <span>📅</span>
                  Sat, Dec 05, 2026
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5 text-stone-800">
                  <span>📍</span>
                  India Habitat Centre, Lodhi Road, Delhi NCR
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F2EFE8] flex items-center justify-between text-xs text-stone-500">
              <div>
                <p className="text-[10px] uppercase font-bold text-stone-400">Attendee</p>
                <p className="font-semibold text-stone-900">
                  Rohit Verma (1 Pass)
                </p>
              </div>

              <div>
                <p className="text-[10px] uppercase font-bold text-stone-400 text-right">
                  Total
                </p>
                <p className="font-bold text-stone-900 text-right">
                  Free
                </p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex flex-col justify-between items-center py-2 px-1 relative">
            <div className="w-5 h-5 rounded-full bg-[#FAF9F5] -mt-5 -ml-2 border-b border-[#DDD9CE]" />
            <div className="w-px h-full border-r border-dashed border-[#DDD9CE]" />
            <div className="w-5 h-5 rounded-full bg-[#FAF9F5] -mb-5 -ml-2 border-t border-[#DDD9CE]" />
          </div>

          <div className="bg-[#FAF9F5] p-6 sm:p-7 md:w-64 border-t md:border-t-0 md:border-l border-[#EBE8DF] flex flex-col items-center justify-between text-center gap-4">
            <div className="space-y-1">
              <p className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
                Digital Pass
              </p>
              <div className="w-24 h-24 bg-white p-2 rounded-2xl border border-[#DDD9CE] shadow-sm flex items-center justify-center mx-auto text-4xl">
                🏁
              </div>
              <p className="text-[10px] text-stone-400 font-mono">Present at venue entrance</p>
            </div>

            <button
              type="button"
              className="text-xs text-rose-600 hover:text-rose-800 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>🗑️</span> Cancel Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
