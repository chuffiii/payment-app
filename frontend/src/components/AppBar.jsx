import { useNavigate } from "react-router-dom";
import { Button } from "./Button";

export const Appbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="shadow h-14 flex justify-between">
            <div className="flex flex-col justify-center h-full ml-4">
                PayTM App
            </div>

            <div className="flex items-center">
                <div className="flex flex-col justify-center h-full mr-4">
                    Hello
                </div>

                <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center mt-1 mr-2">
                    <div className="flex flex-col justify-center h-full text-xl">
                        U
                    </div>
                </div>

                <button onClick={handleLogout} className="mr-4 px-3 py-1 bg-gray-800 hover:bg-gray-900 text-white rounded">
                    Logout
                </button>
            </div>
        </div>
    );
};