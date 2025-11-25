export default function NoAuthPage() {
  return (
    <>
        <section aria-label="Hero" className="py-12">
        <div className="container mx-auto px-6">
            <div className="grid gap-8 items-center md:grid-cols-2">
            <div className="space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">
                <span className="block">One platform. Endless</span>
                <span className="block">opportunities.</span>
                <span className="block">Your future,</span>
                <span className="block">unlocked.</span>
                </h1>

                <p className="text-sm md:text-base text-slate-600 max-w-xl">
                Because your future deserves more than a lucky break.
                </p>

                <div>
                <a
                    href="/apply"
                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md px-5 py-3 shadow-md transition transform hover:-translate-y-0.5"
                    aria-label="Send your resume"
                >
                    Send your resume
                </a>
                </div>
            </div>

            <div className="flex justify-center md:justify-end">
                <div className="overflow-hidden rounded-2xl shadow-xl w-full max-w-lg">
                <img
                    src="/images/team-collab.jpg"
                    alt="Team collaborating around a laptop"
                    width={960}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="object-cover w-full h-64 md:h-80"
                />
                </div>
            </div>
            </div>
        </div>
        </section>
    </>
  );
}