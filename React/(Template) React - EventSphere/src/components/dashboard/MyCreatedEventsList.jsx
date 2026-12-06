import { Link } from 'react-router-dom';

export default function MyCreatedEventsList() {
  return (
    <div className="bg-white rounded-3xl border border-[#EBE8DF] shadow-subtle overflow-hidden space-y-4">
      <div className="p-6 border-b border-[#F2EFE8] flex items-center justify-between">
        <div>
          <h3 className="font-bold text-base text-stone-900">Events You're Organizing</h3>
          <p className="text-xs text-stone-500">Manage submissions, capacity, and attendee check-ins</p>
        </div>
        <Link
          to="/create-event"
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-[#E65100] text-white hover:bg-[#D84315] shadow-sm"
        >
          <span>➕</span> Host New Event
        </Link>
      </div>

      <div className="divide-y divide-[#F2EFE8]">
        {/* Event 1 */}
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-stone-50/50 transition-colors">
          <div className="flex items-start gap-4">
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=400&q=80"
              alt="Next-Gen React & Server Components Summit"
              className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-stone-200"
            />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-bold text-stone-900 text-sm">
                  Next-Gen React & Server Components Summit
                </h4>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#EBF3ED] text-[#245436] border border-[#CFE2D4] text-[11px] px-2 py-0.5 rounded-full font-medium tracking-tight">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-emerald-500" />
                  Live & Approved
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs text-stone-500">
                <span className="flex items-center gap-1">
                  <span>📅</span> Sat, Nov 15, 2026
                </span>
                <span className="flex items-center gap-1">
                  <span>📍</span> Bengaluru (In-Person)
                </span>
                <span className="font-semibold text-stone-800">
                  ₹1,499
                </span>
              </div>

              {/* Capacity progress bar */}
              <div className="w-full max-w-xs pt-1">
                <div className="flex justify-between text-[11px] text-stone-500 mb-1">
                  <span>85 / 100 registered</span>
                  <span className="font-semibold">85%</span>
                </div>
                <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#E65100] rounded-full transition-all"
                    style={{ width: '85%' }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-center">
            <Link
              to="/events/next-gen-react-summit"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-[#F2F1EC] hover:bg-[#E7E5DC] text-[#222] border border-[#DDD9CE]"
            >
              <span>🔗</span> View
            </Link>
            <button
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200"
            >
              <span>🗑️</span> Delete
            </button>
          </div>
        </div>

        {/* Event 2 */}
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-stone-50/50 transition-colors">
          <div className="flex items-start gap-4">
            <img
              src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80"
              alt="Acoustic Sunset Indie Showcase"
              className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-stone-200"
            />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-bold text-stone-900 text-sm">
                  Acoustic Sunset Indie Showcase
                </h4>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#FEF7EC] text-[#9A5B00] border border-[#F9E2BA] text-[11px] px-2 py-0.5 rounded-full font-medium tracking-tight">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-amber-500" />
                  Under Admin Review
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs text-stone-500">
                <span className="flex items-center gap-1">
                  <span>📅</span> Fri, Nov 22, 2026
                </span>
                <span className="flex items-center gap-1">
                  <span>📍</span> Mumbai (In-Person)
                </span>
                <span className="font-semibold text-stone-800">
                  ₹799
                </span>
              </div>

              {/* Capacity progress bar */}
              <div className="w-full max-w-xs pt-1">
                <div className="flex justify-between text-[11px] text-stone-500 mb-1">
                  <span>42 / 60 registered</span>
                  <span className="font-semibold">70%</span>
                </div>
                <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#E65100] rounded-full transition-all"
                    style={{ width: '70%' }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-center">
            <Link
              to="/events/acoustic-sunset-indie-showcase"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-[#F2F1EC] hover:bg-[#E7E5DC] text-[#222] border border-[#DDD9CE]"
            >
              <span>🔗</span> View
            </Link>
            <button
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200"
            >
              <span>🗑️</span> Delete
            </button>
          </div>
        </div>

        {/* Event 3 */}
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-stone-50/50 transition-colors">
          <div className="flex items-start gap-4">
            <img
              src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=400&q=80"
              alt="Founders & Angel Pitch Conclave"
              className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-stone-200"
            />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-bold text-stone-900 text-sm">
                  Founders & Angel Pitch Conclave
                </h4>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#EBF3ED] text-[#245436] border border-[#CFE2D4] text-[11px] px-2 py-0.5 rounded-full font-medium tracking-tight">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-emerald-500" />
                  Live & Approved
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs text-stone-500">
                <span className="flex items-center gap-1">
                  <span>📅</span> Sat, Dec 05, 2026
                </span>
                <span className="flex items-center gap-1">
                  <span>📍</span> Delhi NCR (Hybrid)
                </span>
                <span className="font-semibold text-stone-800">
                  Free
                </span>
              </div>

              {/* Capacity progress bar */}
              <div className="w-full max-w-xs pt-1">
                <div className="flex justify-between text-[11px] text-stone-500 mb-1">
                  <span>140 / 150 registered</span>
                  <span className="font-semibold">93%</span>
                </div>
                <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#E65100] rounded-full transition-all"
                    style={{ width: '93%' }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-center">
            <Link
              to="/events/founders-angel-pitch-conclave"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-[#F2F1EC] hover:bg-[#E7E5DC] text-[#222] border border-[#DDD9CE]"
            >
              <span>🔗</span> View
            </Link>
            <button
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200"
            >
              <span>🗑️</span> Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
