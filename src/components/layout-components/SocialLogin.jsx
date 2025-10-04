import { FaGithub, FaGoogle } from "react-icons/fa";

const SocialLogin = () => {
    return (
        <div>
            <div>
                <button className='btn border bg-transparent border-gray-400 rounded-md w-full py-2 my-2 hover:bg-gray-50 hover:text-blue-500'><FaGoogle className="w-5 h-5" />
                    Log in with Google</button>
                <button className='btn border bg-transparent border-gray-400 rounded-md w-full py-2 my-2 hover:bg-gray-50 hover:text-blue-500'><FaGithub className="w-5 h-5" />
                    Log in with Github</button>

            </div>
        </div>
    );
};

export default SocialLogin;