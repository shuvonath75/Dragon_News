import userIcon from '../assets/images/user.png';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className='flex justify-between'>
            <div></div>
            <div className='nav space-x-3'>
                <Link to="/">Home</Link>
                <Link to="/career">Career</Link>
                <Link to="/about">About</Link>
            </div>
            <div className='login flex gap-2'>
                <img src={userIcon} alt="" />
                <Link to="/auth/login" className='bg-black text-white px-3 pt-2 rounded-none'>Login</Link>
            </div>
        </div>
    );
};

export default Navbar;