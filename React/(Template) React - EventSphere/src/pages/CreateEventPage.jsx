export default function CreateEventPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-24">
      {/* Page Header */}
      <div className="space-y-2 border-b border-[#EBE8DF] pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-50 text-[#C2410C] border border-orange-200">
          <span>✨</span> Host with EventSphere
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111] tracking-tight">
          Curate a New Community Gathering
        </h1>
        <p className="text-sm text-stone-600">
          Publish a technical seminar, music showcase, founder salon, or creative workshop.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Form on Left (2 columns) */}
        <form className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-[#EBE8DF] p-6 sm:p-8 shadow-subtle space-y-6">
            <h3 className="font-bold text-base text-stone-900 pb-3 border-b border-[#F2EFE8]">
              1. General Details
            </h3>

            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">
                Event Title *
              </label>
              <input
                type="text"
                name="title"
                id="title"
                placeholder="e.g. Next-Gen React & Server Components Summit"
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none"
              />
            </div>

            {/* Category & Format */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  Discipline / Category *
                </label>
                <select
                  name="category"
                  id="category"
                  className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none"
                >
                  <option value="">Select Category</option>
                  <option value="tech">Technology & AI</option>
                  <option value="music">Live Music & Concerts</option>
                  <option value="startups">Startups & Venture Capital</option>
                  <option value="sports">Fitness & Marathons</option>
                  <option value="arts">Arts, Culture & Pottery</option>
                  <option value="education">Workshops & Masterclasses</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  Format *
                </label>
                <select
                  name="format"
                  id="format"
                  className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none"
                >
                  <option value="in-person">In-Person</option>
                  <option value="online">Online / Virtual</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
            </div>

            {/* City & Venue */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  City *
                </label>
                <select
                  name="city"
                  id="city"
                  className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none"
                >
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi NCR">Delhi NCR</option>
                  <option value="Pune">Pune</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Jaipur">Jaipur</option>
                  <option value="Kolkata">Kolkata</option>
                  <option value="Chennai">Chennai</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  Venue / Location Address *
                </label>
                <input
                  type="text"
                  name="venue"
                  id="venue"
                  placeholder="e.g. Bangalore International Centre, Domlur"
                  className="w-full px-4 py-2.5 text-sm rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#EBE8DF] p-6 sm:p-8 shadow-subtle space-y-6">
            <h3 className="font-bold text-base text-stone-900 pb-3 border-b border-[#F2EFE8]">
              2. Dates, Capacity & Ticketing
            </h3>

            {/* Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  Start Date & Time *
                </label>
                <input
                  type="datetime-local"
                  name="startDate"
                  id="startDate"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  End Date & Time *
                </label>
                <input
                  type="datetime-local"
                  name="endDate"
                  id="endDate"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none"
                />
              </div>
            </div>

            {/* Capacity & Price */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  Ticket Price (₹ INR) — Enter 0 for Free *
                </label>
                <input
                  type="number"
                  name="price"
                  id="price"
                  min="0"
                  step="1"
                  placeholder="0"
                  className="w-full px-4 py-2.5 text-sm rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800 mb-1">
                  Attendee Capacity *
                </label>
                <input
                  type="number"
                  name="capacity"
                  id="capacity"
                  min="1"
                  placeholder="100"
                  className="w-full px-4 py-2.5 text-sm rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#EBE8DF] p-6 sm:p-8 shadow-subtle space-y-6">
            <h3 className="font-bold text-base text-stone-900 pb-3 border-b border-[#F2EFE8]">
              3. Visuals & Editorial Brief
            </h3>

            {/* Image presets */}
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1.5">
                Cover Image URL *
              </label>
              <input
                type="url"
                name="image"
                id="image"
                placeholder="https://images.unsplash.com/..."
                className="w-full px-4 py-2 text-xs rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none mb-2"
              />
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] text-stone-500 font-medium">Quick presets:</span>
                <button
                  type="button"
                  className="text-[10px] font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-1 rounded-md"
                >
                  Tech & Code
                </button>
                <button
                  type="button"
                  className="text-[10px] font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-1 rounded-md"
                >
                  Live Acoustic
                </button>
                <button
                  type="button"
                  className="text-[10px] font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-1 rounded-md"
                >
                  Founder Conclave
                </button>
                <button
                  type="button"
                  className="text-[10px] font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-1 rounded-md"
                >
                  Artisan Workshop
                </button>
                <button
                  type="button"
                  className="text-[10px] font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-1 rounded-md"
                >
                  Fitness & Race
                </button>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">
                Event Description & Agenda *
              </label>
              <textarea
                rows={5}
                name="description"
                id="description"
                placeholder="Provide a comprehensive narrative about the gathering, key highlights, speakers, or expected takeaways..."
                className="w-full px-4 py-3 text-xs rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none leading-relaxed"
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">
                Tags (comma separated)
              </label>
              <input
                type="text"
                name="tags"
                id="tags"
                placeholder="react, tech, frontend, ai, summit"
                className="w-full px-4 py-2.5 text-xs rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] outline-none"
              />
            </div>
          </div>

          {/* Submission Notice & Button */}
          <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-[#EAE7DC] space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-amber-600 text-lg mt-0.5">🛡️</span>
              <div className="text-xs text-stone-600 space-y-1">
                <p className="font-bold text-stone-800">Curation Quality Guarantee</p>
                <p>
                  Your event will be submitted with "pending" status and reviewed by an administrator within 24 hours to ensure high community standards.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold px-5 py-2.5 text-base rounded-xl bg-[#E65100] text-white hover:bg-[#D84315] w-full shadow-elevated"
            >
              Submit Gathering for Verification
            </button>
          </div>
        </form>

        {/* Live Preview Card on Desktop (1 column) */}
        <div className="hidden lg:block sticky top-24 space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500">
            <span>👁️</span> Live Card Preview
          </div>

          <div className="bg-white rounded-2xl border border-[#EBE8DF] overflow-hidden shadow-subtle p-3 space-y-3">
            <div className="aspect-16/10 rounded-xl overflow-hidden bg-stone-100 relative">
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2.5 left-2.5">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#EBF3ED] text-[#245436] border border-[#CFE2D4] text-[11px] px-2 py-0.5 rounded-full font-medium">
                  In-Person
                </span>
              </div>
              <div className="absolute bottom-2.5 left-2.5 bg-white px-2 py-0.5 rounded text-xs font-bold text-stone-900 shadow-sm">
                ₹1,499
              </div>
            </div>

            <div className="space-y-1.5 p-1">
              <div className="flex items-center gap-2 text-[11px] text-stone-500">
                <span>📍</span>
                <span>Bengaluru</span>
                <span>•</span>
                <span>👥</span>
                <span>Capacity: 100</span>
              </div>

              <h4 className="font-bold text-sm text-stone-900 line-clamp-2">
                Next-Gen React & Server Components Summit
              </h4>

              <p className="text-xs text-stone-500 line-clamp-2">
                Join India's leading frontend architects, core library authors, and designers for deep-dive technical explorations...
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
