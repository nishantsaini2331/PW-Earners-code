import { Link } from 'react-router-dom';

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EBE8DF] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-extrabold text-[#111] tracking-tight">
              Management Portal
            </h1>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#EBF3ED] text-[#245436] border border-[#CFE2D4] text-xs px-2.5 py-1 rounded-full font-medium">
              <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-emerald-500" />
              Organizer Workspace
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Welcome back, <strong className="text-stone-800">Rohit Verma</strong> • React India Guild
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/create-event"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium h-10 px-4 py-2 bg-[#E65100] text-white hover:bg-[#D84315] shadow-sm"
          >
            <span>➕</span> Host New Event
          </Link>
          <Link
            to="/my-registrations"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium h-10 px-4 py-2 bg-[#F2F1EC] hover:bg-[#E7E5DC] text-[#222] border border-[#DDD9CE]"
          >
            <span>🎟️</span> My Passes
          </Link>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-3xl border border-[#EBE8DF] p-5 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">Events Organized</span>
            <span className="text-stone-500">📅</span>
          </div>
          <p className="text-2xl font-black text-stone-900">3</p>
          <p className="text-[11px] text-stone-500">All summits, masterclasses & meets</p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EBE8DF] p-5 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Attendees</span>
            <span className="text-emerald-600">👥</span>
          </div>
          <p className="text-2xl font-black text-stone-900">267</p>
          <p className="text-[11px] text-emerald-600 font-semibold">Verified registrations</p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EBE8DF] p-5 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">Gross Booking Value</span>
            <span className="text-[#E65100]">₹</span>
          </div>
          <p className="text-2xl font-black text-stone-900">
            ₹3,78,000
          </p>
          <p className="text-[11px] text-stone-500">Across ticketed passes</p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EBE8DF] p-5 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">Host Rating</span>
            <span className="text-emerald-600">🛡️</span>
          </div>
          <p className="text-2xl font-black text-stone-900">
            4.9 / 5.0
          </p>
          <p className="text-[11px] text-stone-500">Verified attendee sentiment</p>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex items-center gap-2 border-b border-[#EBE8DF] pb-2">
        <button
          type="button"
          className="px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer bg-[#1a1a1a] text-white shadow-sm"
        >
          Analytics & Insights
        </button>

        <button
          type="button"
          className="px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer text-stone-600 hover:bg-stone-100"
        >
          My Created Events (3)
        </button>

        <button
          type="button"
          className="px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 text-amber-800 bg-amber-50 hover:bg-amber-100"
        >
          <span>🛡️</span>
          <span>Admin Moderation Queue (3)</span>
        </button>
      </div>

      {/* Overview Analytics & Created Events Content */}
      <div className="space-y-8">
        {/* Analytics Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl border border-[#EBE8DF] p-6 shadow-subtle space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#F2EFE8]">
              <div>
                <h3 className="font-bold text-sm text-stone-900">Community Engagement & Footfall</h3>
                <p className="text-xs text-stone-500">Attendee registrations across the last 6 months</p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
                +38% vs prev period
              </span>
            </div>

            <div className="h-64 w-full flex flex-col justify-between pt-4">
              <div className="relative flex-1 w-full flex items-end">
                <svg viewBox="0 0 500 160" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id="dashboardAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E65100" stopOpacity="0.25" />
                      <stop offset="95%" stopColor="#E65100" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="20" x2="500" y2="20" stroke="#F2EFE8" strokeDasharray="3 3" />
                  <line x1="0" y1="60" x2="500" y2="60" stroke="#F2EFE8" strokeDasharray="3 3" />
                  <line x1="0" y1="100" x2="500" y2="100" stroke="#F2EFE8" strokeDasharray="3 3" />
                  <line x1="0" y1="140" x2="500" y2="140" stroke="#F2EFE8" />

                  <polygon
                    points="10,135 100,115 190,95 280,68 370,42 470,18 470,140 10,140"
                    fill="url(#dashboardAreaGrad)"
                  />
                  <polyline
                    points="10,135 100,115 190,95 280,68 370,42 470,18"
                    fill="none"
                    stroke="#E65100"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="10" cy="135" r="3.5" fill="#E65100" />
                  <circle cx="100" cy="115" r="3.5" fill="#E65100" />
                  <circle cx="190" cy="95" r="3.5" fill="#E65100" />
                  <circle cx="280" cy="68" r="3.5" fill="#E65100" />
                  <circle cx="370" cy="42" r="3.5" fill="#E65100" />
                  <circle cx="470" cy="18" r="4" fill="#E65100" stroke="#FFFFFF" strokeWidth="2" />
                </svg>
              </div>

              <div className="flex justify-between text-[11px] text-stone-400 pt-2 border-t border-[#F2EFE8]">
                <span>May (420)</span>
                <span>Jun (680)</span>
                <span>Jul (910)</span>
                <span>Aug (1,250)</span>
                <span>Sep (1,680)</span>
                <span>Oct (2,150)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#EBE8DF] p-6 shadow-subtle space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-sm text-stone-900">Category Share</h3>
              <p className="text-xs text-stone-500">Event distribution by discipline</p>
            </div>

            <div className="h-44 w-full flex items-center justify-center">
              <svg viewBox="0 0 160 160" className="w-36 h-36 transform -rotate-90">
                <circle cx="80" cy="80" r="58" fill="transparent" stroke="#E65100" strokeWidth="24" strokeDasharray="138 226" strokeDashoffset="0" />
                <circle cx="80" cy="80" r="58" fill="transparent" stroke="#1E88E5" strokeWidth="24" strokeDasharray="87 277" strokeDashoffset="-138" />
                <circle cx="80" cy="80" r="58" fill="transparent" stroke="#43A047" strokeWidth="24" strokeDasharray="65 299" strokeDashoffset="-225" />
                <circle cx="80" cy="80" r="58" fill="transparent" stroke="#8E24AA" strokeWidth="24" strokeDasharray="44 320" strokeDashoffset="-290" />
                <circle cx="80" cy="80" r="58" fill="transparent" stroke="#D81B60" strokeWidth="24" strokeDasharray="30 334" strokeDashoffset="-334" />
              </svg>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#F2EFE8]">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E65100]" />
                  <span className="text-stone-700 truncate max-w-[130px]">Technology & AI</span>
                </div>
                <span className="font-semibold text-stone-900">38%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1E88E5]" />
                  <span className="text-stone-700 truncate max-w-[130px]">Live Music</span>
                </div>
                <span className="font-semibold text-stone-900">24%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#43A047]" />
                  <span className="text-stone-700 truncate max-w-[130px]">Startups & VC</span>
                </div>
                <span className="font-semibold text-stone-900">18%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8E24AA]" />
                  <span className="text-stone-700 truncate max-w-[130px]">Fitness & Sports</span>
                </div>
                <span className="font-semibold text-stone-900">12%</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D81B60]" />
                  <span className="text-stone-700 truncate max-w-[130px]">Arts & Culture</span>
                </div>
                <span className="font-semibold text-stone-900">8%</span>
              </div>
            </div>
          </div>
        </div>

        {/* My Created Events Table/List */}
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
                  type="button"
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
                  type="button"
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
                  type="button"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200"
                >
                  <span>🗑️</span> Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
