export default function JobSearchFilter() {
  return (
    <div className="bg-gradient-to-b from-blue-500 to-blue-700 p-6 flex justify-center">
        <form
        role="search"
        aria-label="Job search"
        action="/search"
        method="get"
        className="w-full max-w-3xl bg-white/95 rounded-xl shadow-lg flex items-center gap-3 p-3 px-4 sm:flex-row flex-col sm:items-center"
        >
        <div className="flex items-center bg-white rounded-full border border-gray-200 px-3 py-2 min-w-0 flex-1 sm:min-w-[260px]">
            <svg
            className="text-gray-400 flex-shrink-0 mr-2"
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            >
            <path fill="currentColor" d="M10 2a8 8 0 105.292 14.292l4.708 4.708 1.414-1.414-4.708-4.708A8 8 0 0010 2zm0 2a6 6 0 110 12A6 6 0 0110 4z" />
            </svg>

            <label htmlFor="jobType" className="sr-only">
            Job type
            </label>
            <input
            id="jobType"
            name="job"
            type="search"
            defaultValue=""
            placeholder="Job Type"
            aria-label="Job type"
            className="outline-none border-none bg-transparent text-sm text-slate-800 w-full"
            />
        </div>

        <div className="relative bg-white rounded-full border border-gray-200 px-3 py-2 min-w-0 sm:min-w-[200px] flex items-center">
            <label htmlFor="region" className="sr-only">
            Region
            </label>

            <select
                id="region"
                name="region"
                defaultValue="All regions"
                aria-label="Region"
                className="appearance-none bg-transparent border-none outline-none text-sm text-slate-800 pr-8 w-full"
                >
                <option>All regions</option>
                <option>Tokyo</option>
                <option>Osaka</option>
                <option>Nagoya</option>
            </select>

            <svg
            className="pointer-events-none absolute right-3 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            >
            <path fill="currentColor" d="M7 10l5 5 5-5z" />
            </svg>
        </div>

        <div className="flex-shrink-0 w-full sm:w-auto">
            <button
            type="submit"
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full px-5 py-2 shadow-md transition-transform transform hover:-translate-y-0.5"
            aria-label="Explore jobs"
            >
            Explore
            </button>
        </div>
        </form>
    </div>
    );
}