// import logo from './logo.svg';
// import './App.css';
// import {apiUrl,filterData} from "./data";
// import Navbar from "./components/Navbar";
// import Cards from "./components/Cards";
// import Filter from "./components/Filter"
// import { useEffect, useState } from 'react';
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import Spinner from "./components/Spinner";

// function App() {
//   const[courses, setCourses]=useState('');
//   const[loading,setLoading]=useState(true);
//    useEffect (()=>{
//     const fetchData =async()=>{
//       setLoading(true);
//       try{
//         const res=await fetch (apiUrl);
//         const output=await res.json();
//         //save data into variable
//         console.log(output);
//         setCourses(output.data);
//       }
//       catch(error){
//         toast.error("Something went wrong");
//       }
//       setLoading(false);
//     }
//     fetchData();
//    },[])
//   return (
//    <div className="min-h-screen flex flex-col">
//      <div>
//       <Navbar />
//      </div>
//       <div className="bg-blue-900">
//       <div>
//         <Filter 
//        filterData= {filterData}
//         />
//      </div >

//      <div className="w-11/12 max-w-[1200px]
//      mx-auto flex flex-wrap justify-center items-center min-h-[50vh]">
//       {loading ? (<Spinner/>):(<Cards courses={courses} />)}
        
//      </div>
//    </div>
//       </div>
    
//   );
// };

// export default App;

import React, { useEffect, useState } from "react";
import { apiUrl, filterData } from "./data";
import Navbar from "./components/Navbar";
import Cards from "./components/Cards";
import Filter from "./components/Filter";
import Spinner from "./components/Spinner";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [courses, setCourses] = useState({});
  const [loading, setLoading] = useState(true);
  const[ category, setCategory]=useState(filterData[0].title);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(apiUrl);
        const output = await res.json();
        console.log("Fetched Data:", output);
        setCourses(output.data || {}); // Ensure a valid object
      } catch (error) {
        toast.error("Something went wrong");
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-blue-900">
      <Navbar />
      <div className="bg-blue-900">
        <Filter filterData={filterData} 
        category={category}
        setCategory={setCategory}/>
        <div className="w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h-[50vh]">
          {loading ? <Spinner /> : <Cards courses={courses}category={category} />}
        </div>
      </div>
    </div>
  );
}

export default App;
