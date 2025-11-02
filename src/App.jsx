import React from "react";
import { Mail, Youtube, X, Globe2 } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#0f172a,#1e293b)] text-gray-100 antialiased">
      <div className="max-w-4xl mx-auto py-16 px-6">
        {/* HERO */}
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#60a5fa]">
            Suman Chakraborty
          </h1>
          <p className="mt-3 text-lg md:text-xl text-gray-200">
            Bringing Products and Brands Forward Through Storytelling
          </p>
          <p className="mt-2 text-sm text-gray-400">
            Crafting content that connects people to products, through stories that entertain, inform, and inspire action.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3 items-center text-sm">
            <a
              href="https://www.youtube.com/@TheShinobiClan"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md bg-gray-800 shadow-sm border border-gray-700 hover:bg-gray-700 hover:border-gray-600 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              <Youtube size={16} />
              Shinobi Talks Tech
            </a>

            <a
              href="https://x.com/a_fresh_shinobi"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md bg-gray-800 shadow-sm border border-gray-700 hover:bg-gray-700 hover:border-gray-600 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              <X size={16} />
              @a_fresh_shinobi
            </a>

            <a
              href="https://techpp.com/author/suman/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md bg-gray-800 shadow-sm border border-gray-700 hover:bg-gray-700 hover:border-gray-600 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              <Globe2 size={16} />
              TechPP Articles
            </a>

            <a
              href="mailto:suman.rahul46@gmail.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md bg-gray-800 shadow-sm border border-gray-700 hover:bg-gray-700 hover:border-gray-600 transition-colors"
            >
              <Mail size={16} />
              suman.rahul46@gmail.com
            </a>
          </div>
        </header>

        {/* ABOUT */}
        <section className="bg-gray-800/50 backdrop-blur rounded-lg shadow-lg p-6 mb-8 border border-gray-700">
          <h2 className="text-xl font-semibold text-[#60a5fa] mb-2">About Me</h2>
          <p className="text-gray-300 leading-relaxed">
            Hey, I'm <strong className="text-gray-100">Suman</strong>, a content professional with a knack for storytelling that bridges brands and audiences. From writing long-form blogs to crafting social media narratives and producing engaging videos, I create stories that move people, literally and emotionally. Over the years I've built a strong presence on YouTube through <em>Shinobi Talks Tech</em> and on X as <em>@a_fresh_shinobi</em>.
            where I explore tech, creativity, and culture with my audience.
          </p>
        </section>

        {/* CASE STUDIES - cards */}
        <section className="grid gap-6">
          {/* Card 1 */}
          <article className="bg-gray-800/50 backdrop-blur rounded-lg shadow-lg p-6 border border-gray-700">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold">
                  <a
                    href="https://youtube.com/shorts/gofsUwAONO4?feature=share"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#60a5fa] hover:underline"
                  >
                    Style Meets Protection with Ringke Cases
                  </a>
                </h3>
                <div className="mt-2 text-sm text-gray-400">
                  <span className="text-[#60a5fa] font-medium">Brand:</span> Ringke India
                  <span className="mx-2 text-gray-500">|</span>
                  <span className="text-[#60a5fa] font-medium">Platform:</span> YouTube: Shinobi Talks Tech
                  <span className="mx-2 text-gray-500">|</span>
                  <span className="text-[#60a5fa] font-medium">Content Type:</span> Short-form product video
                </div>
              </div>
              <div className="text-sm text-gray-400">Result: 10K+ views</div>
            </div>

            <hr className="my-4 border-gray-700" />
            <p className="text-gray-300 leading-relaxed">
              Ringke wanted to highlight how their phone cases protect without hiding the device’s original design. I created a quick, engaging short showing the case in use, demonstrating drop protection while emphasizing the clear, sleek finish.
            </p>
            <p className="mt-3 text-gray-300">
              The storytelling focused on protection with personality, showing how users can display their phone’s aesthetics while keeping it safe.
            </p>
          </article>

          {/* Card 2 - continue existing dark theme */}
          <article className="bg-gray-800/50 backdrop-blur rounded-lg shadow-lg p-6 border border-gray-700">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold">
                  <a
                    href="https://x.com/a_fresh_shinobi/status/1966105966887534963"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#60a5fa] hover:underline"
                  >
                    A Clutch on a Budget: Kreo
                  </a>
                </h3>
                <div className="mt-2 text-sm text-gray-400">
                  <span className="text-[#60a5fa] font-medium">Brand:</span> Kreo (India)
                  <span className="mx-2 text-gray-500">|</span>
                  <span className="text-[#60a5fa] font-medium">Platform:</span> YouTube: Shinobi Talks Tech
                  <span className="mx-2 text-gray-500">|</span>
                  <span className="text-[#60a5fa] font-medium">Content Type:</span> Short-form review
                </div>
              </div>
              <div className="text-sm text-gray-400">Result: 20K+ views, brand-promoted</div>
            </div>

            <hr className="my-4 border-gray-700" />
            <p className="text-gray-300 leading-relaxed">
              Kreo, an Indian gaming peripheral brand, launched a lightweight RGB gaming mouse that rivaled expensive global brands at just a quarter of the price. My video focused on value-driven performance, real gameplay, quick response tests, and how Kreo is redefining accessible gaming gear.
            </p>
            <p className="mt-3 text-gray-300">
              The tone balanced energy and authenticity, speaking directly to gamers tired of overpriced imports.
            </p>
          </article>

          {/* Card 3 */}
          <article className="bg-gray-800/50 backdrop-blur rounded-lg shadow-lg p-6 border border-gray-700">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold">
                  <a
                    href="https://x.com/a_fresh_shinobi/status/1966105966887534963"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#60a5fa] hover:underline"
                  >
                    Turning Credit Into Connection: Super Money App
                  </a>
                </h3>

                <div className="mt-2 text-sm text-gray-400">
                  <span className="text-[#60a5fa] font-medium">Brand:</span> Super Money
                  <span className="mx-2 text-gray-500">|</span>
                  <span className="text-[#60a5fa] font-medium">Platform:</span> X: @a_fresh_shinobi
                  <span className="mx-2 text-gray-500">|</span>
                  <span className="text-[#60a5fa] font-medium">Content Type:</span> Social media campaign
                </div>
              </div>
              <div className="text-sm text-gray-400">Result: Viral, strong sign-ups</div>
            </div>

            <hr className="my-4 border-gray-700" />
            <p className="text-gray-300 leading-relaxed">
              Super Money needed to drive sign-ups for its credit card rewards app. I created a concise, curiosity-driven post combining a relatable money insight with the offer. Instead of using a hard-sell CTA, I wrote it as an authentic personal tip, positioning the card as a smart move rather than a promotion.
            </p>
            <p className="mt-3 text-gray-300">
              The post went viral within fintech circles, generating thousands of impressions and a notable spike in app sign-ups in under 48 hours.
            </p>
          </article>
        </section>

        {/* FOOTER */}
        <footer className="mt-10 text-center text-sm text-gray-400">
          <div className="mt-5 flex flex-wrap justify-center gap-3 items-center text-sm">
            <a
              href="https://www.youtube.com/@TheShinobiClan"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md bg-gray-800 shadow-sm border border-gray-700 hover:bg-gray-700 hover:border-gray-600 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              <Youtube size={16} />
              Shinobi Talks Tech
            </a>

            <a
              href="https://x.com/a_fresh_shinobi"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md bg-gray-800 shadow-sm border border-gray-700 hover:bg-gray-700 hover:border-gray-600 transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              <X size={16} />
              @a_fresh_shinobi
            </a>

            <a
              href="mailto:suman.rahul46@gmail.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md bg-gray-800 shadow-sm border border-gray-700 hover:bg-gray-700 hover:border-gray-600 transition-colors"
            >
              <Mail size={16} />
              suman.rahul46@gmail.com
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
