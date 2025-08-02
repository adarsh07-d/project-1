// import React from 'react'
// import Card from './Card';

// import { useState } from 'react';
//  const Cards = (props) => {
//   let courses=props.courses;
    
    
//     const [likedCourses , setLikedCourses]=useState([]);
//     // It returns you a lsit of all courses recieved from the api response
//     const getCourses=()=>{
//       let allCourses =[];
//          console.log("Printing Courses")
//          console.log(courses)
//         Object.values(courses).forEach((courseCategory)=>{
//           courseCategory.forEach((courseData)=>{
//             allCourses.push(courseData);
//           })
//         })
//         return allCourses;
//     }
//   return (
//     <div className='flex flex-wrap justify-center gap-4 mb-4'>
//         {
//        getCourses().map((course)=>(
//         <Card key={course.id} 
//         course={course}
//         likedCourses={likedCourses}
//         setLikedCourses={setLikedCourses}
//         />
//        ))
//         }
//     </div>
//   )
// }
// export default Cards;

import React, { useState } from "react";
import Card from "./Card";

const Cards = (props) => {
  let courses=props.courses;
  let category=props.category;
  const [likedCourses, setLikedCourses] = useState([]);

  const getCourses = () => {
    if(category==="All"){
    let allCourses = [];
    console.log("Printing Courses", courses);

    if (courses) {
      Object.values(courses).forEach((courseCategory) => {
        if (Array.isArray(courseCategory)) {
          courseCategory.forEach((courseData) => {
            allCourses.push(courseData);
          });
        }
      });
    }

    return allCourses;
  }
  else {
    // mai sirf specific category ka array pass karunga
    return courses[category];
  }
};

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {getCourses().map((course) => (
        <Card key={course.id} course={course} likedCourses={likedCourses} setLikedCourses={setLikedCourses} />
      ))}
    </div>
  );
};

export default Cards;