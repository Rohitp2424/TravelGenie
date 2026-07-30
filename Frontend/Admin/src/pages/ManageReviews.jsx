import axios from "axios";
import { useState, useEffect } from "react";

import {
  FaSearch,
  FaTrash,
  FaStar,
  FaEye,
} from "react-icons/fa";

import "../styles/AdminPages.css";


function ManageReviews() {


const [reviews, setReviews] = useState([]);

const [search, setSearch] = useState("");

const [ratingFilter, setRatingFilter] = useState("All Ratings");



useEffect(() => {

    fetchReviews();

}, []);



const fetchReviews = async () => {

    try {

        const response = await axios.get(
            "http://localhost:8080/api/reviews/admin/all"
        );

        console.log("Reviews:", response.data);

        setReviews(response.data);


    } catch(error) {

        console.error(
            "Error fetching reviews:",
            error
        );

    }

};




const handleDelete = async(id) => {


    if(!window.confirm("Delete this review?"))
        return;


    try {


        await axios.delete(
            `http://localhost:8080/api/reviews/${id}`
        );


        setReviews(
            reviews.filter(
                review => review.id !== id
            )
        );


    } catch(error) {

        console.error(error);

    }

};




const filteredReviews = reviews.filter((review)=>{


    const searchText = search.toLowerCase();



    const matchesSearch =

        (review.userFullName &&
        review.userFullName
        .toLowerCase()
        .includes(searchText))

        ||

        (review.comment &&
        review.comment
        .toLowerCase()
        .includes(searchText))

        ||

        String(review.destinationId)
        .includes(searchText);



    const matchesRating =

        ratingFilter === "All Ratings"

        ||

        review.rating === Number(ratingFilter);



    return matchesSearch && matchesRating;


});



return (

<div className="admin-page">


{/* Header */}

<div className="flex justify-between items-center mb-8">


<h1 className="text-3xl font-bold text-purple-700">
Manage Reviews
</h1>


<button className="bg-purple-600 text-white px-5 py-3 rounded-xl hover:bg-purple-700">

Export Reviews

</button>


</div>





{/* Statistics */}

<div className="grid md:grid-cols-4 gap-6 mb-8">



<div className="bg-white rounded-3xl shadow-lg p-6">

<h3 className="text-gray-500">
Total Reviews
</h3>

<h1 className="text-4xl font-bold mt-2">
{reviews.length}
</h1>

</div>





<div className="bg-white rounded-3xl shadow-lg p-6">

<h3 className="text-gray-500">
Average Rating
</h3>

<h1 className="text-4xl font-bold text-yellow-500 mt-2">

{
reviews.length > 0
?
(
reviews.reduce(
(sum,r)=>sum+r.rating,
0
)
/ reviews.length
).toFixed(1)

:

0

}

⭐

</h1>

</div>





<div className="bg-white rounded-3xl shadow-lg p-6">

<h3 className="text-gray-500">
Total Likes
</h3>


<h1 className="text-4xl font-bold text-green-600 mt-2">

{
reviews.reduce(
(sum,r)=>sum+(r.likeCount || 0),
0
)

}

</h1>

</div>





<div className="bg-white rounded-3xl shadow-lg p-6">

<h3 className="text-gray-500">
5 Star Reviews
</h3>


<h1 className="text-4xl font-bold text-orange-500 mt-2">

{
reviews.filter(
(r)=>r.rating===5
).length

}

</h1>


</div>


</div>






{/* Search */}

<div className="bg-white rounded-3xl shadow-lg p-6 mb-8">


<div className="flex flex-col md:flex-row gap-4">



<div className="relative flex-1">


<FaSearch className="absolute left-4 top-4 text-gray-400"/>


<input

type="text"

placeholder="Search customer or review..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

className="w-full pl-12 py-3 border rounded-xl focus:ring-2 focus:ring-purple-400 outline-none"

/>


</div>





<select

value={ratingFilter}

onChange={(e)=>setRatingFilter(e.target.value)}

className="border rounded-xl px-5"

>


<option value="All Ratings">
All Ratings
</option>


<option value="5">
⭐⭐⭐⭐⭐
</option>


<option value="4">
⭐⭐⭐⭐
</option>


<option value="3">
⭐⭐⭐
</option>


<option value="2">
⭐⭐
</option>


<option value="1">
⭐
</option>


</select>


</div>


</div>







{/* Table */}


<div className="bg-white rounded-2xl shadow overflow-hidden">


<table className="w-full">


<thead className="bg-purple-100">


<tr>

<th className="py-5">
Customer
</th>


<th>
Destination
</th>


<th>
Rating
</th>


<th>
Review
</th>


<th>
Likes
</th>


<th>
Date
</th>


<th>
Actions
</th>


</tr>


</thead>





<tbody>


{

filteredReviews.length > 0 ?


filteredReviews.map((review)=>(


<tr

key={review.id}

className="border-b hover:bg-purple-50 transition"

>


{/* Customer */}

<td className="py-5">


<div className="flex items-center gap-3">


<img

src={`https://i.pravatar.cc/100?img=${review.userId}`}

alt=""

className="w-14 h-14 rounded-full object-cover"

/>


<div>


<h3 className="font-semibold">

{
review.userFullName || "Customer"
}

</h3>


<p className="text-gray-500 text-sm">

User ID : {review.userId}

</p>


</div>


</div>


</td>






{/* Destination */}

<td>


<span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full">


{

review.destinationId

?

`Destination ${review.destinationId}`

:

`Trip ${review.tripId}`

}


</span>


</td>






{/* Rating */}

<td>


<div className="flex justify-center">


{

[...Array(5)].map((_,i)=>(


<FaStar

key={i}

className={

i < review.rating

?

"text-yellow-500"

:

"text-gray-300"

}

/>


))


}


</div>


</td>







{/* Comment */}

<td>


<div className="max-w-xs text-gray-600">


{review.comment}


</div>


</td>






{/* Likes */}

<td>


<span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">


{review.likeCount || 0}


</span>


</td>







{/* Date */}

<td>


{

review.createdAt

?

new Date(
review.createdAt
)
.toLocaleDateString()

:

""

}


</td>








{/* Actions */}

<td>


<div className="flex justify-center gap-3">


<button

className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-xl"

>

<FaEye/>

</button>




<button

onClick={()=>handleDelete(review.id)}

className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-xl"

>

<FaTrash/>

</button>


</div>


</td>



</tr>


))


:

(

<tr>

<td

colSpan="7"

className="text-center py-10 text-gray-500"

>

No reviews found

</td>

</tr>


)


}


</tbody>


</table>


</div>



</div>


);


}


export default ManageReviews;