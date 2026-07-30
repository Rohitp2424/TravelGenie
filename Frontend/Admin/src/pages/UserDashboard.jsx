import "../styles/UserDashboard.css";
import UserSidebar from "../components/UserSidebar";
import { useEffect, useState } from "react";


export default function UserDashboard() {

  const [user, setUser] = useState({});


  useEffect(() => {

    const loggedInUser = JSON.parse(
      localStorage.getItem("user")
    );


    if(loggedInUser){

      setUser(loggedInUser);

    }


  }, []);



  return (

    <div className="user-layout">

  <UserSidebar />

  <main className="user-main">
    
    <div className="user-dashboard-page">

        {/* Header */}

        <div className="user-top-bar">


          <div>

            <h1>
              Welcome back, {user.fullName || user.name || "User"} 👋
            </h1>


            <p>
              Where do you want to explore today?
            </p>


          </div>




          <div className="user-profile">


            <span>
              🔔
            </span>


            <img
              src="https://i.pravatar.cc/50"
              alt="Profile"
            />


          </div>


        </div>





        {/* Search */}

        <div className="user-search-box">


          <input
            type="text"
            placeholder="Search destinations, countries..."
          />


          <button>
            🔍
          </button>


        </div>







        {/* Upcoming Trip */}


        <h2 className="user-section-title">
          Upcoming Trip
        </h2>



        <div className="user-trip-card">


          <img
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200"
            alt="Paris"
          />



          <div>


            <h3>
              Paris, France
            </h3>



            <p>
              20 Jun - 24 Jun 2026
            </p>




            <span className="user-status">
              Confirmed
            </span>


          </div>




          <button>
            View Trip
          </button>



        </div>









        {/* Popular Destinations */}


        <h2 className="user-section-title">
          Popular Destinations
        </h2>





        <div className="user-destination-grid">



          <div className="user-card">


            <img
              src="https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600"
              alt="Bali"
            />


            <h4>
              Bali
            </h4>


            ⭐ 4.8


          </div>






          <div className="user-card">


            <img
              src="https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600"
              alt="Santorini"
            />


            <h4>
              Santorini
            </h4>


            ⭐ 4.9


          </div>







          <div className="user-card">


            <img
              src="https://images.unsplash.com/photo-1518684079-3c830dcef090?w=600"
              alt="Dubai"
            />


            <h4>
              Dubai
            </h4>


            ⭐ 4.7


          </div>








          <div className="user-card">


            <img
              src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600"
              alt="Maldives"
            />


            <h4>
              Maldives
            </h4>


            ⭐ 4.9


          </div>




        </div>



          </div>

  </main>

</div>

  );

}