import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { useContext, useState } from 'react';
import { AppContent } from '../context/AppContext';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FiLogOut } from 'react-icons/fi';
import { MdEmail } from 'react-icons/md';

const Navbar = () => {
  const navigate = useNavigate();
  const { userData, backendUrl, setUserData, setIsLoggedIn } = useContext(AppContent);

  const [isVerifying, setIsVerifying] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const sendVerificationOtp = async () => {
    setIsVerifying(true);
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(backendUrl + '/auth/send-verify-otp');
      if (data.success) {
        navigate('/verify-email');
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsVerifying(false);
    }
  };

  const logout = async () => {
    setIsLoggingOut(true);
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(backendUrl + '/auth/logout');
      if (data.success) {
        setIsLoggedIn(false);
        setUserData(false);
        navigate('/');
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0 cursor-pointer z-50">
      <img src={assets.logo} alt="logo" className="w-28 sm:w-32" />

      {userData ? (
        <div className="w-9 h-9 flex justify-center items-center rounded-full bg-black text-white relative group text-base font-medium select-none">
          {userData.name[0]}
          <div className="absolute hidden group-hover:block top-full right-0 z-10 text-black rounded shadow-lg bg-white min-w-[160px]">
            <ul className="list-none m-0 p-2 space-y-1 text-sm">
              {!userData.isAccountVerified && (
                <li
                  onClick={!isVerifying ? sendVerificationOtp : null}
                  className={`flex items-center gap-2 p-2 ${
                    isVerifying ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-50 hover:text-blue-600 cursor-pointer'
                  } text-gray-700 transition-colors rounded`}
                >
                  <MdEmail className="text-lg" />
                  {isVerifying ? 'Verifying...' : 'Verify Email'}
                </li>
              )}

              <li
                onClick={!isLoggingOut ? logout : null}
                className={`flex items-center gap-2 p-2 ${
                  isLoggingOut ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-50 hover:text-red-600 cursor-pointer'
                } text-gray-700 transition-colors rounded`}
              >
                <FiLogOut className="text-lg" />
                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <button
          onClick={() => navigate('/login')}
          className="flex items-center gap-2 border border-gray-500 rounded-full px-6 py-1.5 text-gray-800 hover:bg-gray-100 transition-all"
        >
          Login
          <img src={assets.arrow_icon} alt="icon" />
        </button>
      )}
    </div>
  );
};

export default Navbar;
