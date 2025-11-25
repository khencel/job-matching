import JobSearchFilter from "./components/job-search-filter"
import Banner from "./components/banner"
import Registration from "./components/registration"
import JobListPosting from "./components/job-list-posting"

export default function LandingPage() {
  return (
    <div>
      <JobSearchFilter/>
      <Banner/>
      <hr className="w-4/5 mx-auto border-gray-400 mb-10" />
      <Registration/>
      <hr className="w-4/5 mx-auto border-gray-400 mb-10" />
      <JobListPosting/>
      <hr className="w-4/5 mx-auto border-gray-400 mb-10 mt-10" />
    </div>
  )
}