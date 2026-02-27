import { FaGithub, FaGoogle } from "react-icons/fa6";

const SocialLogIn = () => {
    return (
        <div>
            <h2 className='font-semibold mb-3'>Login with</h2>
            <div className="flex flex-col pb-1">
                <button className="bg-gray-200 flex items-center text-blue-800 border-2 rounded-lg border-blue-800 justify-center py-2 gap-2 mb-2"><FaGoogle></FaGoogle> Login With Google</button>
                <button className="bg-gray-200 flex items-center text-black border-2 rounded-lg border-black justify-center py-2 gap-2 mb-2">
                    <FaGithub></FaGithub>
                     Login With Github
                </button>
            </div>
        </div>
    );
};

export default SocialLogIn;