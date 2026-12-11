import FeaturedMovie from "../components/FeaturedMovie";
import LibrarySummary from "../components/Home/LibrarySummary";
import RecentReleases from "../components/Home/RecentReleases";

function Home() {
  return (
    <div className="home-page">
      <FeaturedMovie />
      <LibrarySummary />
      <RecentReleases />
    </div>
  );
}

export default Home;
