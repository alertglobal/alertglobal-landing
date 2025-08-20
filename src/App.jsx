// src/App.jsx

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#0A0200]">
      {/* Top bar */}
      <header className="border-b border-gray-200">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            {/* Brand logo from public/assets */}
            <img
              src="/assets/4.svg"
              alt="AlertGlobal"
              className="h-9 w-auto"
            />
            <span className="sr-only">AlertGlobal</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#how" className="hover:opacity-80">How it works</a>
            <a href="#tech" className="hover:opacity-80">Technical</a>
            <a
              href="#contact"
              className="inline-block bg-[#0A0200] text-white rounded-lg px-4 py-2 hover:opacity-90"
            >
              Book a demo
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-3xl sm:text-4xl md:text-[2.25rem] font-bold leading-tight text-[#0A0200]">
          Instant Emergency Equipment Location. <span className="text-gray-500">Zero Confusion.</span>
        </h1>
        <p className="mt-4 text-gray-600 max-w-3xl">
          Alarm-linked red indicators guide crew and guests straight to extinguishers, hoses, and masks—
          no hesitation, even in smoke.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-lg bg-[#FF2900] text-white px-5 py-3 font-medium hover:opacity-90"
          >
            Book On-Vessel Demo
          </a>
          <a href="#how" className="inline-flex items-center justify-center rounded-lg border px-5 py-3 hover:bg-gray-50">
            See how it works
          </a>
        </div>

        {/* Little feature rail */}
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <span>Connects to ship fire panel</span>
          <span className="hidden sm:inline">•</span>
          <span>Auto-switch 12V battery backup</span>
          <span className="hidden sm:inline">•</span>
          <span>Marine-grade & retrofit-friendly</span>
        </div>

        {/* Wide hero visual */}
        <img
          src="/assets/3.svg"
          alt="AlertGlobal system spread"
          className="mt-8 w-full rounded-xl shadow"
        />
      </section>

      {/* System section with dark visual */}
      <section id="system" className="py-14">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-2xl font-semibold">
            The system — <span className="italic">simple, robust, unmissable</span>
          </h2>
          <p className="mt-2 text-center text-gray-600">
            Discreet housings, high-intensity red indicators, and intelligent power switching
            ensure visibility without complexity.
          </p>
        </div>

        <div className="mt-8">
          <img
            src="/assets/1.svg"
            alt="High-visibility indicator demo"
            className="w-full"
          />
        </div>
      </section>

      {/* How it works + technical */}
      <section id="how" className="mx-auto max-w-6xl px-6 pb-16">
        <h3 className="text-2xl font-semibold">How it works</h3>
        <ol className="ml-5 mt-4 list-decimal space-y-1 text-gray-700">
          <li><b>Connect</b> — Interface with the ship’s fire panel.</li>
          <li><b>Place</b> — Indicators at each critical equipment location.</li>
          <li><b>Activate</b> — On alarm, relevant indicators illuminate; battery backup engages.</li>
          <li><b>Drill</b> — Track time-to-equipment improvements.</li>
        </ol>

        <div id="tech" className="mt-8 overflow-x-auto">
          <table className="min-w-full text-sm border border-gray-300">
            <tbody className="[&_td]:p-3 [&_th]:p-3 [&_*]:border [&_*]:border-gray-300">
              <tr>
                <th className="text-left font-semibold">Standby power</th>
                <td>Ultra-low</td>
              </tr>
              <tr>
                <th className="text-left font-semibold">Ship supply</th>
                <td>12/24 VDC</td>
              </tr>
              <tr>
                <th className="text-left font-semibold">Activation power</th>
                <td>Dedicated 12V battery</td>
              </tr>
              <tr>
                <th className="text-left font-semibold">Trigger</th>
                <td>Smoke or manual alarm input</td>
              </tr>
              <tr>
                <th className="text-left font-semibold">Indicator color</th>
                <td>High-intensity red</td>
              </tr>
              <tr>
                <th className="text-left font-semibold">Install</th>
                <td>3mm LED aperture, concealed runs</td>
              </tr>
              <tr>
                <th className="text-left font-semibold">Environment</th>
                <td>Marine-grade, sealed housings</td>
              </tr>
              <tr>
                <th className="text-left font-semibold">Retrofit</th>
                <td>Surveyor-approved pathways</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Secondary visuals row (uses remaining assets) */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <img src="/assets/2.svg" alt="Detail visual A" className="w-full rounded-lg shadow" />
          <img src="/assets/5.svg" alt="Detail visual B" className="w-full rounded-lg shadow" />
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#0A0200] text-white">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <a
            href="mailto:info@alertglobalsafety.com?subject=Book%20a%20demo"
            className="inline-block rounded-lg bg-[#FF2900] px-5 py-3 font-medium hover:opacity-90"
          >
            Book a demo
          </a>

          <p className="mt-6 text-sm text-gray-300">
            © {new Date().getFullYear()} AlertGlobal. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
