import { useEffect, useState } from "react"
import { Appbar } from "../components/Appbar"
import { Balance } from "../components/Balance"
import { Users } from "../components/Users"
import axios from "axios"

export const Dashboard = () => {

    const name = localStorage.getItem("firstName");
    const[balance , setBalance] = useState(0);
    useEffect(()=>{
        const fetchBalance = async () => {
            const res = await axios.get("http://localhost:3000/api/v1/account/balance",{
                headers : {
                    Authorization : `Bearer ${localStorage.getItem('token')}`
                }
            });

            setBalance(res.data.balance.toFixed(1));
    };
        fetchBalance();
    },[])

    return <div>
        <Appbar />
        <div className="m-8">
            <div className="text-xl font-semibold mb-4">
                    Welcome, {name || "User"}
            </div>
            <Balance value={balance} />
            <Users />
        </div>
    </div>
}