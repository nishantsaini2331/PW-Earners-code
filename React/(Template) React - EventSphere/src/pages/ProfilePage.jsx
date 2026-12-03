import { Link } from 'react-router';

export default function ProfilePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 pb-28">
      {/* Profile Hero Header Card */}
      <section className="relative bg-white rounded-3xl border border-[#EBE8DF] overflow-hidden shadow-subtle">
        {/* Decorative Editorial Banner */}
        <div className="h-44 sm:h-52 bg-linear-to-r from-stone-900 via-[#262522] to-[#E65100]/90 relative overflow-hidden">
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-[11px] font-medium border border-white/15 flex items-center gap-1.5">
              <span>✨</span> Verified EventSphere Dossier
            </span>
          </div>
        </div>

        {/* Profile Details Container */}
        <div className="px-6 sm:px-10 pb-8 pt-0 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 -mt-16 sm:-mt-20">
            {/* Avatar & Identifiers */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                  alt="Rohit Verma"
                  className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl object-cover border-4 border-white shadow-float bg-[#FAF9F5]"
                />
                <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white ring-2 ring-emerald-400/20" />
              </div>

              <div className="space-y-1.5 pb-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111] tracking-tight">
                    Rohit Verma
                  </h1>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#EBF3ED] text-[#245436] border border-[#CFE2D4] text-xs px-2.5 py-1 rounded-full font-semibold">
                    Community Organizer
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs text-stone-500 flex-wrap">
                  <span className="flex items-center gap-1 text-stone-700 font-medium">
                    <span>🏢</span> React India Guild
                  </span>
                  <span className="flex items-center gap-1">
                    <span>📍</span> Bengaluru, India
                  </span>
                  <span className="flex items-center gap-1">
                    <span>📅</span> Member since Oct 2025
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 border border-[#DDD9CE] bg-white hover:bg-stone-50 text-stone-700"
              >
                <span>🔗</span>
                <span>Share</span>
              </button>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-[#E65100] text-white hover:bg-[#D84315] shadow-sm"
              >
                <span>✏️</span>
                <span>Edit Profile</span>
              </button>
            </div>
          </div>

          {/* Bio Section */}
          <div className="mt-6 pt-6 border-t border-[#F2EFE8] max-w-3xl">
            <p className="text-sm text-stone-700 leading-relaxed font-normal">
              Cultural patron, tech visionary, and community builder collaborating on forward-thinking gatherings and open-source frontend initiatives across South Asia.
            </p>

            <div className="mt-4 flex items-center gap-6 text-xs text-stone-500 flex-wrap">
              <span className="flex items-center gap-1.5">
                <span>✉️</span>
                <span className="font-mono">rohit.verma@gmail.com</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span>📞</span>
                <span>+91 98765 43210</span>
              </span>
              <span className="flex items-center gap-1 text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                <span className="text-amber-500">⭐</span>
                <span>4.9 Organizer Rating</span>
                <span className="text-stone-400 font-normal">(12 reviews)</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-2xl border border-[#EBE8DF] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#E65100] flex items-center justify-center shrink-0 border border-orange-100 text-xl">
            📅
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#111]">3</p>
            <p className="text-xs text-stone-500 font-medium">Gatherings Hosted</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EBE8DF] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-100 text-xl">
            🔖
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#111]">3</p>
            <p className="text-xs text-stone-500 font-medium">Saved Bookmarks</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EBE8DF] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100 text-xl">
            🎟️
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#111]">3</p>
            <p className="text-xs text-stone-500 font-medium">Digital Passes</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EBE8DF] p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0 border border-sky-100 text-xl">
            🛡️
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#111]">100%</p>
            <p className="text-xs text-stone-500 font-medium">Verified Profile</p>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#EBE8DF] pb-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            className="px-4 py-2 text-xs font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer shrink-0 bg-stone-900 text-white shadow-xs"
          >
            <span>📅</span>
            <span>Hosted Gatherings</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white">
              3
            </span>
          </button>

          <button
            type="button"
            className="px-4 py-2 text-xs font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer shrink-0 text-stone-600 hover:text-stone-900 hover:bg-stone-100"
          >
            <span>🔖</span>
            <span>Saved Collections</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-200 text-stone-700">
              3
            </span>
          </button>

          <button
            type="button"
            className="px-4 py-2 text-xs font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer shrink-0 text-stone-600 hover:text-stone-900 hover:bg-stone-100"
          >
            <span>🎟️</span>
            <span>Tickets & Passes</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-200 text-stone-700">
              3
            </span>
          </button>

          <button
            type="button"
            className="px-4 py-2 text-xs font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer shrink-0 text-stone-600 hover:text-stone-900 hover:bg-stone-100"
          >
            <span>✏️</span>
            <span>Edit Profile</span>
          </button>

          <button
            type="button"
            className="px-4 py-2 text-xs font-semibold rounded-xl transition-all flex items-center gap-2 cursor-pointer shrink-0 ml-auto text-stone-500 hover:text-[#E65100] hover:bg-orange-50"
          >
            <span>👥</span>
            <span>Switch Persona</span>
          </button>
        </div>

        {/* Tab Content: Hosted Gatherings */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-stone-900">
                Gatherings Curated by Rohit Verma
              </h3>
              <p className="text-xs text-stone-500">
                Exclusive conclaves, conferences, and intimate showcases.
              </p>
            </div>

            <Link to="/create-event">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 bg-[#E65100] text-white hover:bg-[#D84315] shadow-sm"
              >
                <span>➕</span>
                <span>Host New Event</span>
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Card 1 */}
            <Link
              to="/events/next-gen-react-summit"
              className="group bg-white rounded-2xl border border-[#EAE7DC] overflow-hidden flex flex-col justify-between shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.08)] hover:border-[#D5D0C2] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div>
                <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
                  <img
                    src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80"
                    alt="Next-Gen React & Server Components Summit"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/70 text-white backdrop-blur-md shadow-sm">
                      Technology & AI
                    </span>
                    <button
                      type="button"
                      className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-black/5 flex items-center justify-center text-stone-700 text-xs"
                    >
                      <span>🔖</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C2410C]">
                    <span>📅</span>
                    <span>Sat, Nov 15, 2026</span>
                    <span className="text-stone-300 font-normal">•</span>
                    <span className="text-stone-500 font-normal truncate">Bengaluru</span>
                  </div>
                  <h3 className="font-bold text-base text-[#111] leading-snug line-clamp-2 group-hover:text-[#E65100] transition-colors">
                    Next-Gen React & Server Components Summit
                  </h3>
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-[#F2EFE8] flex items-center justify-between text-xs mt-1">
                <span className="capitalize text-stone-500 font-medium">In-Person</span>
                <span className="text-sm font-bold text-stone-900">₹1,499</span>
              </div>
            </Link>

            {/* Card 2 */}
            <Link
              to="/events/acoustic-sunset-indie-showcase"
              className="group bg-white rounded-2xl border border-[#EAE7DC] overflow-hidden flex flex-col justify-between shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.08)] hover:border-[#D5D0C2] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div>
                <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
                  <img
                    src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80"
                    alt="Acoustic Sunset Indie Showcase"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/70 text-white backdrop-blur-md shadow-sm">
                      Live Music
                    </span>
                    <button
                      type="button"
                      className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-black/5 flex items-center justify-center text-stone-700 text-xs"
                    >
                      <span>🔖</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C2410C]">
                    <span>📅</span>
                    <span>Fri, Nov 22, 2026</span>
                    <span className="text-stone-300 font-normal">•</span>
                    <span className="text-stone-500 font-normal truncate">Mumbai</span>
                  </div>
                  <h3 className="font-bold text-base text-[#111] leading-snug line-clamp-2 group-hover:text-[#E65100] transition-colors">
                    Acoustic Sunset Indie Showcase
                  </h3>
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-[#F2EFE8] flex items-center justify-between text-xs mt-1">
                <span className="capitalize text-stone-500 font-medium">In-Person</span>
                <span className="text-sm font-bold text-stone-900">₹799</span>
              </div>
            </Link>

            {/* Card 3 */}
            <Link
              to="/events/founders-angel-pitch-conclave"
              className="group bg-white rounded-2xl border border-[#EAE7DC] overflow-hidden flex flex-col justify-between shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.08)] hover:border-[#D5D0C2] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div>
                <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
                  <img
                    src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80"
                    alt="Founders & Angel Pitch Conclave"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/70 text-white backdrop-blur-md shadow-sm">
                      Startups & VC
                    </span>
                    <button
                      type="button"
                      className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 backdrop-blur-md shadow-sm border border-black/5 flex items-center justify-center text-stone-700 text-xs"
                    >
                      <span>🔖</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C2410C]">
                    <span>📅</span>
                    <span>Sat, Dec 05, 2026</span>
                    <span className="text-stone-300 font-normal">•</span>
                    <span className="text-stone-500 font-normal truncate">Delhi NCR</span>
                  </div>
                  <h3 className="font-bold text-base text-[#111] leading-snug line-clamp-2 group-hover:text-[#E65100] transition-colors">
                    Founders & Angel Pitch Conclave
                  </h3>
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-[#F2EFE8] flex items-center justify-between text-xs mt-1">
                <span className="capitalize text-stone-500 font-medium">Hybrid</span>
                <span className="text-sm font-bold text-stone-900">Free</span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
