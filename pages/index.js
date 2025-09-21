export default function Home() {
  const artist = {
    name: 'Dylan Hunter',
    bioShort: `Dylan Hunter is a Belfast-based melodic hip-hop artist and the flagship signing to CannaRecords. His music blends emotive melodies with hip-hop cadence — expect honest lyrics, atmospheric production, and cinematic visuals.`,
    socials: {
      instagram: 'https://instagram.com/dylanhunter0',
      youtube: 'https://www.youtube.com/@DylanHunter',
      spotify: '#'
    },
    latestRelease: {
      title: 'Better Now',
      cover: '/assets/releases/better-now.jpg',
      date: '2025-06-01'
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 antialiased">
      <header className="backdrop-blur-sm bg-black/40 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-300 to-purple-500 rounded-full flex items-center justify-center font-bold">CR</div>
            <div>
              <div className="text-sm font-semibold">CannaRecords</div>
              <div className="text-xs opacity-70">Belfast • Independent</div>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#about" className="hover:underline">About</a>
            <a href="#artist" className="hover:underline">Artist</a>
            <a href="#releases" className="hover:underline">Releases</a>
            <a href="#shows" className="hover:underline">Shows</a>
            <a href="#contact" className="btn-ghost">Contact</a>
          </nav>

          <div className="md:hidden">
            <button aria-label="menu" className="p-2">☰</button>
          </div>
        </div>
      </header>

      <section className="pt-12 pb-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">CannaRecords — Belfast's independent label</h1>
            <p className="mt-4 text-lg opacity-80">Home to Dylan Hunter. Building music, visuals and culture from the heart of Belfast. We focus on artist-first releases, cinematic music videos and authentic community-driven shows.</p>

            <div className="mt-6 flex gap-4">
              <a href="#releases" className="px-5 py-3 bg-white text-black rounded-md font-semibold shadow">Listen</a>
              <a href="#contact" className="px-5 py-3 border border-white rounded-md">Get in touch</a>
            </div>

            <div className="mt-8 flex gap-4 items-center text-sm opacity-80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded overflow-hidden bg-gray-700">
                  <img src={artist.latestRelease.cover} alt="cover" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-semibold">{artist.latestRelease.title}</div>
                  <div className="text-xs opacity-70">{artist.latestRelease.date}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src="/assets/hero-studio.jpg" alt="studio" className="w-full h-96 object-cover" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <img src="/assets/thumb1.jpg" className="w-full h-24 object-cover rounded" />
              <img src="/assets/thumb2.jpg" className="w-full h-24 object-cover rounded" />
              <img src="/assets/thumb3.jpg" className="w-full h-24 object-cover rounded" />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-12 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold">About CannaRecords</h2>
            <p className="mt-4 opacity-80">Founded in Belfast with a DIY ethos — CannaRecords supports artist-led projects, cinematic visuals and real community connections. We release records, help organise showcases and work closely with producers, directors and photographers from the city. Our first and only signing is Dylan Hunter — a melodic, emotionally-driven hip-hop artist pushing the local sound forward.</p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-800 rounded-lg">
                <h4 className="font-semibold">A&R & Development</h4>
                <p className="text-sm opacity-80 mt-2">Hands-on song development, production budgets and release planning.</p>
              </div>
              <div className="p-4 bg-gray-800 rounded-lg">
                <h4 className="font-semibold">Video & Visuals</h4>
                <p className="text-sm opacity-80 mt-2">Music videos shot in Belfast (collabs with Skeet and others), cinematic approach.</p>
              </div>
            </div>
          </div>

          <aside className="p-4 bg-gradient-to-br from-black/60 to-white/2 rounded-lg">
            <h4 className="font-semibold">Label Facts</h4>
            <ul className="mt-3 text-sm opacity-80 space-y-2">
              <li>• Based in Belfast</li>
              <li>• Artist: Dylan Hunter</li>
              <li>• Focus: melodic hip-hop, cinematic visuals</li>
              <li>• Services: releases, press kits, live shows</li>
            </ul>
          </aside>
        </div>
      </section>

      <section id="artist" className="py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold">Featured artist — {artist.name}</h2>
            <p className="mt-4 opacity-80">{artist.bioShort}</p>

            <div className="mt-6">
              <h4 className="font-semibold">Latest music</h4>
              <div className="mt-3 grid sm:grid-cols-3 gap-4">
                <div className="p-3 bg-gray-800 rounded">
                  <img src={artist.latestRelease.cover} alt="cover" className="w-full h-40 object-cover rounded" />
                  <div className="mt-2 font-semibold">{artist.latestRelease.title}</div>
                </div>
                <div className="p-3 bg-gray-800 rounded">Streaming widgets placeholder</div>
                <div className="p-3 bg-gray-800 rounded">Tour & merch placeholder</div>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold">Press & visuals</h4>
              <p className="mt-2 text-sm opacity-80">Music videos shot by Skeet, mixing & mastering by Eulogy — cinematic visuals filmed across Belfast (Stormont, waterfront, local streets).</p>
            </div>

            <div className="mt-6 flex gap-3">
              <a href={artist.socials.instagram} target="_blank" rel="noreferrer" className="px-4 py-2 border rounded">Instagram</a>
              <a href={artist.socials.youtube} target="_blank" rel="noreferrer" className="px-4 py-2 border rounded">YouTube</a>
            </div>
          </div>

          <aside>
            <div className="p-4 bg-gray-800 rounded">
              <h4 className="font-semibold">Quick links</h4>
              <ul className="mt-3 text-sm opacity-80 space-y-2">
                <li><a href="#" className="hover:underline">EP press kit (PDF)</a></li>
                <li><a href="#" className="hover:underline">Music video 'Better Now'</a></li>
                <li><a href="#" className="hover:underline">Book Dylan</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section id="releases" className="py-12 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold">Releases</h2>
          <p className="mt-3 text-sm opacity-80">Browse label releases. (Currently: Dylan Hunter)</p>

          <div className="mt-6 grid sm:grid-cols-3 gap-6">
            {[1,2,3].map(i => (
              <div key={i} className="bg-gray-800 rounded overflow-hidden">
                <img src={`/assets/releases/release-${i}.jpg`} className="w-full h-40 object-cover" />
                <div className="p-3">
                  <div className="font-semibold">Release {i}</div>
                  <div className="text-xs opacity-80 mt-1">Single • 2025</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="shows" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold">Shows & Events</h2>
          <p className="mt-3 text-sm opacity-80">We run label showcases and support local club & venue dates across Belfast and Ireland.</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-800 rounded">
              <div className="font-semibold">Oct 3 — Bangor — Headline show</div>
              <div className="text-xs opacity-80 mt-1">Tickets • Venue • Support acts</div>
            </div>
            <div className="p-4 bg-gray-800 rounded">
              <div className="font-semibold">Oct 10 — Belfast — Label showcase</div>
              <div className="text-xs opacity-80 mt-1">Details coming soon</div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-12 border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold">Contact & Bookings</h2>
          <p className="mt-3 text-sm opacity-80">For press, bookings or collaborations — email: <span className="font-medium">hello@cannarecords.com</span></p>

          <form className="mt-6 grid sm:grid-cols-2 gap-4">
            <input className="p-3 bg-gray-800 rounded" placeholder="Your name" />
            <input className="p-3 bg-gray-800 rounded" placeholder="Email" />
            <textarea className="p-3 bg-gray-800 rounded col-span-2" placeholder="Message" rows={6}></textarea>
            <button className="col-span-2 px-6 py-3 bg-white text-black rounded font-semibold">Send</button>
          </form>
        </div>
      </section>

      <footer className="mt-12 py-8 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <div className="text-sm opacity-80">© {new Date().getFullYear()} CannaRecords — Belfast</div>
          <div className="flex gap-4 mt-3 md:mt-0">
            <a href="#" className="text-sm opacity-80">Privacy</a>
            <a href="#" className="text-sm opacity-80">Press Kit</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
