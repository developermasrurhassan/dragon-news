import moment from 'moment';
import logo from '../assets/iamge/logo.png'
const Header = () => {
    return (
        <div className='flex flex-col justify-center items-center my-4 gap-2'>

            {/* logo section  */}
            <div className="logo">
                <img className='w-72' src={logo} alt="" />
            </div>

            {/* slogan section  */}
            <h2 className="text-base text-gray-400">Journalism Without Fear or Favour</h2>
            <h2 className='text-base'>{
                moment().format("dddd, MMMM Do YYYY, h:mm:ss a")
            }</h2>
        </div>
    );
};

export default Header;