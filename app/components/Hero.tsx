export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100 rounded-2xl">
      <div className="max-w-[1312px] mx-auto w-full px-6 py-24">
        
        {/* Text Block */}
        <div className="flex flex-col items-start">
          
          {/* Small Intro */}
          <p className="text-neutral-500 text-lg md:text-xl">
            Hi, I’m Adjay!
          </p>

          {/* Main Hero Heading */}
          <h1 className="mt-3 text-4xl md:text-6xl font-semibold leading-tight">
            A wanderer in the realm of creation, <br />
            learning the craft of code.
          </h1>

          {/* Supporting Line */}
          <p className="mt-4 text-neutral-600 text-base md:text-lg max-w-xl">
            Exploring web development, learning through stories, and building my path one project at a time.
          </p>

          {/* Down Arrow Decor */}
          <div className="mt-16 flex">
            <span className="animate-bounce text-2xl text-neutral-400">
              <svg
  className="animate-bounce w-6 h-6 text-neutral-400"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.5"
  viewBox="0 0 24 24"
>
  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m0 0l-6-6m6 6l6-6" />
</svg>

            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
