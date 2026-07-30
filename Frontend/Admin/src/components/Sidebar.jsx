import { NavLink } from "react-router-dom";

import {
  FaPlane,
  FaTachometerAlt,
  FaUsers,
  FaSuitcase,
  FaMapMarkedAlt,
  FaBoxOpen,
  FaStar,
  FaChartBar,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

import traveler from "../assets/traveler.png";

import "../styles/AdminSidebar.css";


const menuItems = [

  {
    name:"Dashboard",
    path:"/dashboard",
    icon:<FaTachometerAlt/>
  },

  {
    name:"Users",
    path:"/users",
    icon:<FaUsers/>
  },

  {
    name:"Bookings",
    path:"/bookings",
    icon:<FaSuitcase/>
  },

  {
    name:"Destinations",
    path:"/destinations",
    icon:<FaMapMarkedAlt/>
  },

  {
    name:"Packages",
    path:"/packages",
    icon:<FaBoxOpen/>
  },

  {
    name:"Reviews",
    path:"/reviews",
    icon:<FaStar/>
  },

  {
    name:"Reports",
    path:"/reports",
    icon:<FaChartBar/>
  },

  {
    name:"Profile",
    path:"/profile",
    icon:<FaUserCircle/>
  }

];



function Sidebar(){

return(

<aside className="admin-sidebar">


    <div>


        {/* Logo */}

        <div className="admin-logo">


            <div className="admin-logo-circle">

                <FaPlane/>

            </div>


            <div>

                <h1>
                    Travel Admin
                </h1>

                <p>
                    Explore. Manage. Grow.
                </p>

            </div>


        </div>




        {/* Menu */}

        <nav className="admin-menu">


        {
            menuItems.map((item)=>(


                <NavLink

                    key={item.path}

                    to={item.path}

                    className={({isActive})=>

                    isActive
                    ?
                    "admin-link active"
                    :
                    "admin-link"

                    }

                >


                    <span className="admin-icon">

                        {item.icon}

                    </span>


                    <span>

                        {item.name}

                    </span>


                </NavLink>


            ))
        }


        </nav>



    </div>





    {/* Bottom */}

    <div className="admin-bottom">


        <img

        src={traveler}

        alt="traveler"

        />



        <button>

            <FaSignOutAlt/>

            Logout

        </button>



    </div>



</aside>


);


}


export default Sidebar;