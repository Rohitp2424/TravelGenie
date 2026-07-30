import { useState, useEffect } from "react";
import axios from "axios";

import {
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash,
  FaPlus,
  FaSuitcase,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

import "../styles/AdminPages.css";


function ManageBookings() {


  const [bookings, setBookings] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [filter, setFilter] = useState("All");

  const [loading, setLoading] = useState(true);



  // Fetch bookings from backend

  useEffect(() => {

    fetchBookings();

  }, []);



  const fetchBookings = async () => {


    try {

      const token = localStorage.getItem("token");

const response = await axios.get(
 "http://localhost:8080/api/bookings/admin/all",
 {
   headers:{
     Authorization:`Bearer ${token}`
   }
 }
);

      console.log("Bookings:", response.data);


      setBookings(response.data);


    }

    catch(error){


      console.log(
        "Error fetching bookings:",
        error
      );


    }

    finally{

      setLoading(false);

    }

  };





  // Search + Filter

  // Search + Filter

const filteredBookings = bookings.filter((booking) => {

    const customer =
        String(booking.userId || "");


    const destination =
        String(booking.tripId || "");


    const matchesSearch =
        customer
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

        ||

        destination
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

        ||

        String(booking.id)
        .includes(searchTerm);



    const status =
        booking.bookingStatus?.toUpperCase();



    const matchesFilter =
        filter === "All"
        ||
        status === filter.toUpperCase();



    return matchesSearch && matchesFilter;

});




  if(loading){

    return (

      <div className="p-8 text-center text-xl">

        Loading bookings...

      </div>

    );

  }





return (

<div className="admin-page p-8">



{/* Header */}

<div className="flex justify-between items-center mb-10">


<div>

<h1 className="text-5xl font-bold text-purple-700">

Manage Bookings

</h1>


<p className="text-gray-500 mt-2 text-lg">

View, search and manage all customer bookings

</p>


</div>



<button
className="
flex items-center gap-2
bg-gradient-to-r
from-purple-600
to-indigo-600
text-white
px-6
py-3
rounded-xl
shadow-lg
"
>

<FaPlus/>

Add Booking

</button>


</div>





{/* Statistics */}


<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">



<div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between items-center">


<div>

<p className="text-gray-500">

Total Bookings

</p>


<h2 className="text-4xl font-bold mt-2">

{bookings.length}

</h2>


</div>


<FaSuitcase className="text-5xl text-purple-600"/>


</div>





<div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between items-center">


<div>

<p className="text-gray-500">

Confirmed

</p>


<h2 className="text-4xl font-bold mt-2">


{
bookings.filter(
b =>
b.bookingStatus?.toUpperCase()
===
"CONFIRMED"
).length
}


</h2>


</div>


<FaCheckCircle className="text-5xl text-green-500"/>


</div>





<div className="bg-white rounded-3xl shadow-lg p-6 flex justify-between items-center">


<div>

<p className="text-gray-500">

Pending

</p>


<h2 className="text-4xl font-bold mt-2">


{
bookings.filter(
b =>
b.bookingStatus?.toUpperCase()
===
"PENDING"
).length
}


</h2>


</div>


<FaClock className="text-5xl text-yellow-500"/>


</div>



</div>








{/* Search */}


<div className="bg-white rounded-3xl shadow-lg p-6 mb-8">


<div className="flex flex-col md:flex-row gap-4 items-center">



<div className="relative flex-1 w-full">


<FaSearch
className="
absolute
left-4
top-1/2
-translate-y-1/2
text-gray-400
"
/>



<input

type="text"

placeholder="Search bookings..."

value={searchTerm}

onChange={
(e)=>
setSearchTerm(e.target.value)
}

className="
w-full
h-12
pl-12
border
rounded-xl
"

/>


</div>






<select

value={filter}

onChange={
(e)=>
setFilter(e.target.value)
}

className="
h-12
px-4
border
rounded-xl
"

>


<option value="All">

All

</option>


<option value="CONFIRMED">

Confirmed

</option>


<option value="PENDING">

Pending

</option>


<option value="CANCELLED">

Cancelled

</option>


</select>




</div>


</div>








{/* Table */}



<div className="bg-white rounded-3xl shadow-lg overflow-hidden">


<table className="w-full">


<thead className="bg-purple-100">


<tr>


<th className="py-4 px-6 text-left">

Booking ID

</th>


<th className="text-left">

Customer

</th>


<th className="text-left">

Destination

</th>


<th className="text-center">

Date

</th>


<th className="text-center">

Amount

</th>


<th className="text-center">

Status

</th>


<th className="text-center">

Actions

</th>


</tr>


</thead>





<tbody>


{

filteredBookings.length > 0

?

filteredBookings.map((booking)=>(


<tr

key={booking.id}

className="
border-b
hover:bg-purple-50
"

>


<td className="py-5 px-6">

#{booking.id}

</td>



<td>


{
booking.customer
||
booking.user?.fullName
||
"N/A"
}


</td>



<td>

{booking.destination}

</td>




<td className="text-center">

{
booking.createdAt
?
new Date(booking.createdAt).toLocaleDateString()
:
"N/A"
}

</td>




<td className="text-center text-purple-700 font-semibold">


₹
{
booking.amount
||
booking.totalAmount
}


</td>




<td className="text-center">


<span

className={`px-4 py-1 rounded-full text-sm

${
booking.bookingStatus?.toUpperCase()
==="CONFIRMED"

?

"bg-green-100 text-green-700"

:

booking.bookingStatus?.toUpperCase()
==="PENDING"

?

"bg-yellow-100 text-yellow-700"

:

"bg-red-100 text-red-700"

}

`}

>


{booking.bookingStatus}


</span>


</td>





<td>


<div className="flex justify-center gap-3">


<button className="bg-green-100 p-3 rounded-lg text-green-600">

<FaEye/>

</button>



<button className="bg-blue-100 p-3 rounded-lg text-blue-600">

<FaEdit/>

</button>



<button className="bg-red-100 p-3 rounded-lg text-red-600">

<FaTrash/>

</button>



</div>


</td>



</tr>



))


:

<tr>

<td

colSpan="7"

className="
py-10
text-center
text-gray-500
"

>

No bookings found

</td>

</tr>


}



</tbody>


</table>


</div>




</div>


);


}


export default ManageBookings;