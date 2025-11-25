export default function Registration() {
  return (
    <>
    <div className="w-full">
        <div className="w-4/5 mx-auto bg-white p-6">
            <section className="py-8">
                <div className="container mx-auto px-6">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start">
                        <article className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
                        <img
                            src="/images/job-seeker.jpg"
                            alt="Person using laptop"
                            className="w-full h-56 object-cover rounded-t-lg"
                            loading="lazy"
                        />
                        <div className="p-6 flex flex-col items-center">
                            <a
                            href="/register/job-seeker"
                            className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium shadow-sm hover:bg-blue-700 transition"
                            aria-label="Job seeker registration"
                            >
                            Job seeker registration
                            </a>
                        </div>
                        </article>

                        <article className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
                        <img
                            src="/images/employer.jpg"
                            alt="Two people in a meeting"
                            className="w-full h-56 object-cover rounded-t-lg"
                            loading="lazy"
                        />
                        <div className="p-6 flex flex-col items-center">
                            <a
                            href="/register/employer"
                            className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium shadow-sm hover:bg-blue-700 transition"
                            aria-label="Employer Registration"
                            >
                            Employer Registration
                            </a>
                        </div>
                        </article>

                        <article className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
                        <img
                            src="/images/support-organization.jpg"
                            alt="Smiling colleagues"
                            className="w-full h-56 object-cover rounded-t-lg"
                            loading="lazy"
                        />
                        <div className="p-6 flex flex-col items-center">
                            <a
                            href="/register/support-organization"
                            className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium shadow-sm hover:bg-blue-700 transition"
                            aria-label="Support Organization"
                            >
                            Support Organization
                            </a>
                        </div>
                        </article>
                    </div>
                </div>
            </section>
        </div>
    </div>
    </>
    );
}