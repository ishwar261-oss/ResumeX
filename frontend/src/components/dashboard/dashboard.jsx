import React from'react'
import NavPanel from './navPanel.jsx';
import DashboardMiddle from './dashboardMid.jsx'
import NavBar from "./navbar.jsx";
import DashboardRight from   './dashboardRight.jsx';

const Dashboard = () => {
  return (
   <div className ='dashboard'>
        <div className='navPanel-container'>
          <NavPanel/>
        </div>
        <NavBar/>
        <div className='mid-content-container'>
          <DashboardMiddle/>
        </div>
        <div className='right-content-container'>
            <DashboardRight/>
        </div>
   </div>
  )
}

export default Dashboard;

