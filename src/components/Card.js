// import React from 'react'
// import {FcLike} from "react-icons/fc";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const Card = ({course}) => {
//   let likedCourses=course.likedCourses;
//     let setLikedCourses=course.setLikedCourses;
//    function clickHandler(){
//       //logic
//       if(likedCourses.includes(course.id)){
//         //pehle se liked hai
//         setLikedCourses((prev)=> prev.filter((cid)=> (cid!==course.id)));
//         toast.warning("like removed");
//       }
//       else{
//         //pehle se liked nahi hai
//         // insert krna hai liked course me
//        if(likedCourses.length===0){
//           setLikedCourses([course.id]);
//        }
//        else{
//            // non-empty pehle se
//            setLikedCourses((prev)=>[...prev,course.id])
//        }
//        toast.success("Liked Successfully");
//       }
//   }
//   return (
//     <div className="w-[300px] bg-blue-950 bg-opacity-80 rounded-md overflow-hidden">
//          <div className='relative'>
//             <img src={course.image.url}></img>
//             <div className='w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-3
//             grid place-items-center'>
//                 <button onClick={clickHandler}>
//                     <FcLike fontSize="1.75rem"/>
//                 </button>
//             </div>
//          </div>
//          <div className="p-4">
//             <p className='text-white font-semibold text-lg leading-6'>{course.title}</p>
//             <p className='text-white mt-2'>{course.description}</p>
//          </div>
//     </div>
//   )
// }

// export default Card




import React from "react";
import { FcLike , FcLikePlaceholder} from "react-icons/fc";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Card = ({ course, likedCourses = [], setLikedCourses }) => {
  function clickHandler() {
    if (likedCourses.includes(course.id)) {
      setLikedCourses((prev) => prev.filter((cid) => cid !== course.id));
      toast.warning("Like removed");
    } else {
      setLikedCourses((prev) => [...prev, course.id]);
      toast.success("Liked Successfully");
    }
  }

  return (
    <div className="w-[300px] bg-blue-950 bg-opacity-80 rounded-md overflow-hidden">
      <div className="relative">
        <img src={course?.image?.url || "default-image.jpg"} alt="Course Image" />
        <div className="w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-[-15px] grid place-items-center">
          <button onClick={clickHandler}>
           {
             likedCourses.includes(course.id)?
           
             ( <FcLike fontSize="1.75rem" />):
               ( <FcLikePlaceholder fontSize="1.75rem" />)
           }
          </button>
        </div>
      </div>
      <div className="p-4">
        <p className="text-white font-semibold text-lg leading-6">{course.title}</p>
        <p className="text-white mt-2">
        {
          course.description.length>100?
          (course.description.substr(0,100))+"...":
          (course.description)
        }
        </p>
      </div>
    </div>
  );
};

export default Card;