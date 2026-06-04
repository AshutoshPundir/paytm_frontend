
// import React from 'react'
import { useEffect, useState } from 'react'
import Appbar from '../components/Appbar'
import Balance from '../components/Balance'
import UserComponent from '../components/UserComponent'
import axios from 'axios'

const Dashboard = () => {
  const [balance, setBalance] = useState();
  const username = localStorage.getItem("username") || "User";
  const userPrefix = username[0].toUpperCase();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/v1/account/balance", {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
          }
        });
        // console.log("Balance response:", response.data);
        setBalance(parseInt(response.data.balance));
      } catch (error) {
        console.error("Failed to fetch balance:", error);
        setBalance(0);
      }
    };
    fetchData();
  }, []);

  return (
    <div className='w-full '>
      <Appbar username={username} userPrefix={userPrefix}/>
      <Balance value={balance}/>
      <UserComponent  />
    </div>
  );
}

export default Dashboard;
