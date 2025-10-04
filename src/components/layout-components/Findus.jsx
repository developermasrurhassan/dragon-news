import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Findus = () => {
    return (
        <div>
            <div className="join flex join-vertical">
                <button className='btn join-item border justify-start bg-transparent border-gray-200  w-full text-gray-500 text-xl py-8  hover:bg-gray-50 hover:text-blue-500'><FaFacebook className="w-5 h-5" />
                    Facebook</button>
                <button className='btn join-item border justify-start bg-transparent border-gray-200  w-full text-gray-500 text-xl py-8  hover:bg-gray-50 hover:text-blue-500'><FaInstagram className="w-5 h-5" />
                    Instagram</button>
                <button className='btn join-item border justify-start bg-transparent border-gray-200  w-full text-gray-500 text-xl py-8  hover:bg-gray-50 hover:text-blue-500'><FaXTwitter className="w-5 h-5" />
                    Twitter</button>


            </div>
        </div>
    );
};

export default Findus;