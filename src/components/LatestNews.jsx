import Marquee from "react-fast-marquee";
import { Link } from "react-router";

const LatestNews = () => {
    return (
        <div className="flex items-center gap-2 ">
            <p className="dragon-red-bg text-base-100 px-3 py-1">Latest</p>
            <Marquee className="space-x-6" speed={50} pauseOnHover={true} gradient={false}>

                <Link to={'/news'} className="mx-4">Match Highlights: Germany vs Spain — as it happened   !</Link>
                <Link to={'/news'} className="mx-4"> international: a big earthquake in united state</Link>
                <Link to={'/news'} className="mx-4">Science: a new spicies has found!!!!!!!</Link>
            </Marquee>
        </div>
    );
};

export default LatestNews;