export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Gamified Typing Practice
        </div>
        <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
          Type Through the{" "}
          <span className="text-[#58a6ff]">Greatest Novels</span>{" "}
          Ever Written
        </h1>
        <p className="text-xl text-[#8b949e] mb-10 max-w-2xl mx-auto">
          Improve your WPM while retyping classic literature chapter by chapter. Earn achievements, track your progress, and compete with friends on leaderboards.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Typing — $9/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#58a6ff]">50+</div>
            <div className="text-sm text-[#8b949e] mt-1">Classic Novels</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#58a6ff]">2x</div>
            <div className="text-sm text-[#8b949e] mt-1">Avg WPM Gain</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#58a6ff]">100+</div>
            <div className="text-sm text-[#8b949e] mt-1">Achievements</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-3 py-1 rounded-full">
            MOST POPULAR
          </div>
          <div className="text-lg font-semibold text-white mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">
            $9<span className="text-xl text-[#8b949e] font-normal">/mo</span>
          </div>
          <p className="text-[#8b949e] mb-8">Everything you need to master typing</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Access to 50+ classic novels",
              "Real-time WPM & accuracy tracking",
              "100+ unlockable achievements",
              "Global & friends leaderboards",
              "Chapter-by-chapter progress saving",
              "Detailed performance analytics"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started Now
          </a>
          <p className="text-xs text-[#8b949e] mt-4">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which novels are available?</h3>
            <p className="text-[#8b949e]">We include 50+ public domain classics — Pride and Prejudice, Moby Dick, The Great Gatsby, 1984, and many more. New titles are added monthly.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does WPM tracking work?</h3>
            <p className="text-[#8b949e]">As you type each chapter, we measure your words per minute and accuracy in real time. Your stats are saved per session so you can see improvement over time.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription?</h3>
            <p className="text-[#8b949e]">Yes, cancel anytime from your account dashboard. You keep access until the end of your billing period with no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} TypeNovel. All rights reserved.
      </footer>
    </main>
  )
}
