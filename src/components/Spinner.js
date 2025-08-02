import React from 'react'
import "./Spinner.css";
const Spinner = () => {
  return (
   <div class=" flex flex-col items-center space-y-2">
    <div className="spinner">
       <div></div>   
       <div></div>    
       <div></div>    
      <div></div>    
    </div>
    <p className="text-black text-lg font-semibold">Loading...</p>
    </div>
  )
}

export default Spinner