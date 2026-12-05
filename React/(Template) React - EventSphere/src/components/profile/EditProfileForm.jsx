export default function EditProfileForm() {
  return (
    <div className="bg-white rounded-3xl border border-[#EBE8DF] p-6 sm:p-10 shadow-subtle max-w-3xl space-y-6">
      <div className="border-b border-[#F2EFE8] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-stone-900">Edit Profile</h3>
          <p className="text-xs text-stone-500">
            Update your public identity, bio description, and community hub location.
          </p>
        </div>
        <span className="text-[11px] font-medium text-stone-500 bg-[#FAF9F5] border border-[#EBE8DF] px-3 py-1 rounded-full self-start sm:self-auto">
          Public Profile Settings
        </span>
      </div>

      <form className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              <span>👤</span>
              <span>
                Full Name <span className="text-rose-500">*</span>
              </span>
            </label>
            <input
              type="text"
              name="name"
              defaultValue="Rohit Verma"
              placeholder="e.g. Rohit Verma"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] focus:ring-2 focus:ring-[#E65100]/20 outline-none transition-all"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              <span>🏢</span>
              <span>Organization / Guild</span>
            </label>
            <input
              type="text"
              name="organization"
              defaultValue="React India Guild"
              placeholder="e.g. Fintech Devs, SoundWave Productions"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] focus:ring-2 focus:ring-[#E65100]/20 outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
            <span>📝</span>
            <span>Bio / Manifesto (Max 300 characters)</span>
          </label>
          <textarea
            rows={3}
            maxLength={300}
            name="bio"
            defaultValue="Cultural patron, tech visionary, and community builder collaborating on forward-thinking gatherings and open-source frontend initiatives across South Asia."
            placeholder="Share a brief overview of your background, passions, and gatherings..."
            className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] focus:ring-2 focus:ring-[#E65100]/20 outline-none transition-all resize-none"
          />
          <span className="text-[11px] text-stone-400 block text-right font-mono">
            152/300
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              <span>📍</span>
              <span>City Hub</span>
            </label>
            <select
              name="city"
              defaultValue="Bengaluru"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#DDD9CE] focus:border-[#E65100] focus:ring-2 focus:ring-[#E65100]/20 outline-none transition-all bg-white"
            >
              <option value="Bengaluru">Bengaluru</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi NCR">Delhi NCR</option>
              <option value="Pune">Pune</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Jaipur">Jaipur</option>
              <option value="Goa">Goa</option>
              <option value="Kolkata">Kolkata</option>
              <option value="Ahmedabad">Ahmedabad</option>
              <option value="Chennai">Chennai</option>
              <option value="Chandigarh">Chandigarh</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              <span>📞</span>
              <span>Phone Number</span>
            </label>
            <input
              type="tel"
              name="phone"
              defaultValue="+91 98765 43210"
              placeholder="+91 98765 00000"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] focus:ring-2 focus:ring-[#E65100]/20 outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
            <span>🖼️</span>
            <span>Avatar Image URL</span>
          </label>
          <input
            type="url"
            name="avatar"
            defaultValue="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
            placeholder="https://images.unsplash.com/..."
            className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white border border-[#DDD9CE] focus:border-[#E65100] focus:ring-2 focus:ring-[#E65100]/20 outline-none transition-all"
          />
          <div className="mt-2.5 flex items-center gap-3 p-2.5 rounded-2xl bg-[#FAF9F5] border border-[#EBE8DF]">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
              alt="Avatar Preview"
              className="w-10 h-10 rounded-xl object-cover border border-[#DDD9CE] bg-white shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-stone-800 truncate">
                Rohit Verma
              </p>
              <p className="text-[11px] text-stone-500">
                Avatar Image Preview
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#F2EFE8] flex items-center justify-end gap-3">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-1.5 border border-[#CCC8BA] bg-transparent hover:bg-[#F2F1EC] text-[#222] cursor-pointer transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-xs font-medium px-3.5 py-1.5 bg-[#E65100] text-white hover:bg-[#D84315] shadow-sm cursor-pointer transition-colors"
          >
            <span>💾</span>
            <span>Save Profile Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
}
