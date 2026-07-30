import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaGlobe,
} from "react-icons/fa";

import "../styles/AdminPages.css";


function ManageDestinations() {

  const navigate = useNavigate();

  const [destinations, setDestinations] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [loading, setLoading] = useState(true);



  useEffect(() => {
    fetchDestinations();
  }, []);



  const fetchDestinations = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/destinations/admin/all"
      );


      console.log("Admin Destinations:", response.data);


      setDestinations(
        Array.isArray(response.data)
          ? response.data
          : []
      );


    } catch(error){

      console.error(
        "Error fetching destinations:",
        error
      );

      setDestinations([]);

    }
    finally{

      setLoading(false);

    }

  };




  const filteredDestinations = destinations.filter(
(destination)=>
 destination.destinationName
 ?.toLowerCase()
 .includes(searchTerm.toLowerCase())
 ||
 destination.country
 ?.toLowerCase()
 .includes(searchTerm.toLowerCase())
);




  if(loading){

    return (
      <div className="p-8 text-center text-xl">
        Loading destinations...
      </div>
    );

  }





return (

<div className="admin-page p-8">


{/* Header */}

<div className="flex justify-between items-center mb-10">


<div>

<h1 className="text-5xl font-bold text-purple-700">
Manage Destinations
</h1>


<p className="text-gray-500 mt-2 text-lg">
Add, edit and manage travel destinations.
</p>


</div>



<button

onClick={()=>navigate("/destinations/add")}

className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-xl"

>

<FaPlus/>

Add Destination

</button>


</div>





{/* Statistics */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">


<div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between">


<div>

<p className="text-gray-500">
Total Destinations
</p>


<h2 className="text-4xl font-bold">

{destinations.length}

</h2>


</div>


<FaGlobe className="text-5xl text-purple-600"/>


</div>


</div>






{/* Search */}

<div className="bg-white rounded-3xl shadow-lg p-6 mb-10">


<div className="relative">


<FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>


<input

type="text"

placeholder="Search destination..."

value={searchTerm}

onChange={(e)=>setSearchTerm(e.target.value)}

className="w-full h-12 pl-12 border rounded-xl"

/>


</div>


</div>







{/* Cards */}


<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">



{

filteredDestinations.length > 0 ?


filteredDestinations.map((destination)=>(


<div

key={destination.id}

className="bg-white rounded-3xl overflow-hidden shadow-lg"

>



<img

src={
destination.imageUrl ||
"https://via.placeholder.com/400"
}

alt={destination.destinationName}

className="w-full h-56 object-cover"

/>





<div className="p-5">



<h2 className="text-2xl font-bold">

{destination.destinationName}

</h2>




<p className="mt-3 font-semibold">

₹{destination.price}

</p>






<div className="flex justify-between mt-6">


<button

onClick={()=>
navigate(
`/destinations/edit/${destination.id}`
)
}

className="flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-xl"

>

<FaEdit/>

Edit

</button>





<button

className="flex items-center gap-2 bg-red-100 text-red-600 px-4 py-2 rounded-xl"

>

<FaTrash/>

Delete

</button>



</div>



</div>


</div>


))


:


<div className="col-span-full bg-white p-10 rounded-xl text-center">

<h2 className="text-xl">
No destinations found
</h2>

</div>


}



</div>


</div>

);

}


export default ManageDestinations;