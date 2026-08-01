import Banner from "../components/Banner";
import Volunteers from "../components/Volunteers";
import TopVolunteers from "../components/TopVolunteers";
import UpcomingEvents from "../components/UpcomingEvents";

const Home = () => {
    return (
        <div>
            <Banner />
            <Volunteers />
            <TopVolunteers />
            <UpcomingEvents />
        </div>
    );
};

export default Home;