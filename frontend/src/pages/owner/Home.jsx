// import React from 'react';
// import images3 from '../assets/image3.jpg';
// const Home = () => {
//   return (
//     <div className="min-h-screen bg-white">
//       {/* Profile Section - Below Navbar */}
//       <div className="flex justify-end items-center px-8 py-4 bg-gray-50 border-b">
//         <div className="flex items-center space-x-4">
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="container mx-auto px-8 py-16">
//         <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
//           {/* Left Side - Text Content */}
//           <div className="flex-1">
//             <h1 className="text-7xl font-bold text-yellow-400 mb-6">Hey, Chef!</h1>
//             <p className="text-3xl text-gray-700 mb-3 font-medium">The Kitchen Awaits Your Magic Touch!</p>
//             <p className="text-2xl text-gray-600 mb-10">Fresh, Fast, and Full of Love!</p>
//             <button className="w-20 h-20 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition shadow-lg">
//               <span className="text-white text-3xl font-bold">+</span>
//             </button>
//           </div>

//           {/* Right Side - Chef Illustration */}
//           <div className="flex-1 flex justify-center items-center">
//             <div className="relative">
//               <div className="w-[400px] h-[400px] bg-yellow-400 rounded-full flex items-center justify-center shadow-2xl">
//                 <div className="text-9xl"><img src={images3} alt=""width="220px" /></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;




import React from 'react';
import { useNavigate } from 'react-router-dom';
import images3 from '../../assets/image3.jpg';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white">
      {/* Profile Section - Below Navbar */}
      <div className="flex justify-end items-center px-8 py-4 bg-gray-50 border-b">
        <div className="flex items-center space-x-4">
          {/* Optional profile content */}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-8 py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Side - Text Content */}
          <div className="flex-1">
            <h1 className="text-7xl font-bold text-yellow-400 mb-6">Hey, Chef!</h1>
            <p className="text-3xl text-gray-700 mb-3 font-medium">The Kitchen Awaits Your Magic Touch!</p>
            <p className="text-2xl text-gray-600 mb-4">Fresh, Fast, and Full of Love!</p>

            {/* Arrow Icon Button -> navigates to owner menu */}
            <button
              type="button"
              onClick={() => navigate('/owner/menu')}
              className="w-12 h-12 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition shadow-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Right Side - Chef Illustration */}
          <div className="flex-1 flex justify-center items-center">
            <div className="relative">
              <div className="w-[400px] h-[400px] bg-yellow-400 rounded-full flex items-center justify-center shadow-2xl">
                <img src={images3} alt="Chef" width="220px" className="rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
