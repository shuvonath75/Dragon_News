import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";

const LatestNews = () => {
    return (
        <div className="flex gap-2 items-center bg-gray-200 p-2">
            <p className="bg-[#D72050]  text-white px-3 py-1">Latest</p>
            <Marquee pauseOnHover={true} className="gap-x-8 ">
                <Link>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, minima?</Link>
                <Link>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, minima?</Link>
                <Link>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, minima?</Link>
            </Marquee>
        </div>
    );
};

export default LatestNews;