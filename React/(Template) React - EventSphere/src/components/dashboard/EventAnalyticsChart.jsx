export default function EventAnalyticsChart() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Monthly Attendance Growth Area Chart */}
      <div className="lg:col-span-2 bg-white rounded-3xl border border-[#EBE8DF] p-6 shadow-subtle space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#F2EFE8]">
          <div>
            <h3 className="font-bold text-sm text-stone-900">Community Engagement & Footfall</h3>
            <p className="text-xs text-stone-500">Attendee registrations across the 6-month window</p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
            +38% vs prev period
          </span>
        </div>

        <div className="h-64 w-full flex flex-col justify-between pt-4">
          {/* Static Chart Visualization */}
          <div className="relative flex-1 w-full flex items-end">
            <svg viewBox="0 0 500 160" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E65100" stopOpacity="0.25" />
                  <stop offset="95%" stopColor="#E65100" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Horizontal Grid lines */}
              <line x1="0" y1="20" x2="500" y2="20" stroke="#F2EFE8" strokeDasharray="3 3" />
              <line x1="0" y1="60" x2="500" y2="60" stroke="#F2EFE8" strokeDasharray="3 3" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="#F2EFE8" strokeDasharray="3 3" />
              <line x1="0" y1="140" x2="500" y2="140" stroke="#F2EFE8" />

              {/* Area fill */}
              <polygon
                points="10,135 100,115 190,95 280,68 370,42 470,18 470,140 10,140"
                fill="url(#chartGradient)"
              />
              {/* Area stroke */}
              <polyline
                points="10,135 100,115 190,95 280,68 370,42 470,18"
                fill="none"
                stroke="#E65100"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Data points */}
              <circle cx="10" cy="135" r="3.5" fill="#E65100" />
              <circle cx="100" cy="115" r="3.5" fill="#E65100" />
              <circle cx="190" cy="95" r="3.5" fill="#E65100" />
              <circle cx="280" cy="68" r="3.5" fill="#E65100" />
              <circle cx="370" cy="42" r="3.5" fill="#E65100" />
              <circle cx="470" cy="18" r="4" fill="#E65100" stroke="#FFFFFF" strokeWidth="2" />
            </svg>
          </div>

          {/* Month labels */}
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

      {/* Category Breakdown Donut Chart */}
      <div className="bg-white rounded-3xl border border-[#EBE8DF] p-6 shadow-subtle space-y-4 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-sm text-stone-900">Category Share</h3>
          <p className="text-xs text-stone-500">Event distribution by discipline</p>
        </div>

        {/* Donut graphic */}
        <div className="h-44 w-full flex items-center justify-center">
          <svg viewBox="0 0 160 160" className="w-36 h-36 transform -rotate-90">
            {/* Tech (38%) */}
            <circle
              cx="80"
              cy="80"
              r="58"
              fill="transparent"
              stroke="#E65100"
              strokeWidth="24"
              strokeDasharray="138 226"
              strokeDashoffset="0"
            />
            {/* Music (24%) */}
            <circle
              cx="80"
              cy="80"
              r="58"
              fill="transparent"
              stroke="#1E88E5"
              strokeWidth="24"
              strokeDasharray="87 277"
              strokeDashoffset="-138"
            />
            {/* Startups (18%) */}
            <circle
              cx="80"
              cy="80"
              r="58"
              fill="transparent"
              stroke="#43A047"
              strokeWidth="24"
              strokeDasharray="65 299"
              strokeDashoffset="-225"
            />
            {/* Sports (12%) */}
            <circle
              cx="80"
              cy="80"
              r="58"
              fill="transparent"
              stroke="#8E24AA"
              strokeWidth="24"
              strokeDasharray="44 320"
              strokeDashoffset="-290"
            />
            {/* Arts (8%) */}
            <circle
              cx="80"
              cy="80"
              r="58"
              fill="transparent"
              stroke="#D81B60"
              strokeWidth="24"
              strokeDasharray="30 334"
              strokeDashoffset="-334"
            />
          </svg>
        </div>

        {/* Legend */}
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
  );
}
