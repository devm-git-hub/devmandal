// import React from "react";
// import avatarImg from "../assets/dd.png";
// import TextChange from "../Components/TextChange";

// const Home = () => {
//   return (
//     <div className="relative text-white flex flex-col-reverse md:flex-row items-center justify-between w-full min-h-screen px-8 py-12 md:px-20 md:py-20 gap-10 bg-gradient-to-br from-[#171d32] via-[#1f2544] to-[#0f172a]">
      
//       {/* Glow Effect */}
//       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,rgba(70,86,151,0.2),transparent_70%)]"></div>

//       {/* Text LEFT */}
//       <div className="md:w-1/2 text-center md:text-left relative z-10">
//         <h1 className="text-3xl md:text-6xl font-bold leading-tight tracking-tighter">
//           <TextChange />
//         </h1>

//         <p className="text-sm md:text-2xl tracking-tight mt-4 text-gray-300">
//           A passionate Frontend Developer who loves building clean, responsive, and user-friendly web applications.
//         </p>

//         <button className="mt-6 text-white py-2 px-5 text-sm md:text-lg hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
//           Contact Me
//         </button>
//       </div>

//       {/* Image RIGHT */}
//       <div className="md:w-1/2 flex justify-center relative z-10">
//         <img
//           src={avatarImg}
//           alt="avatar"
//           className="w-52 sm:w-64 md:w-80 lg:w-96 drop-shadow-2xl"
//         />
//       </div>

//     </div>
//   );
// };

// export default Home;



import React from "react";
import avatarImg from "../assets/dd.png";
import TextChange from "../Components/TextChange";

const Home = () => {
  return (
    <div className="relative text-white flex flex-col-reverse md:flex-row items-center justify-between w-full min-h-screen px-6 py-12 md:px-20 md:py-20 gap-10 bg-gradient-to-br from-[#171d32] via-[#1f2544] to-[#0f172a]">
      
      {/* Glow Effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,rgba(70,86,151,0.2),transparent_70%)]"></div>

      {/* Text LEFT */}
      <div className="md:w-1/2 text-center md:text-left relative z-10">
        <h1 className="text-3xl md:text-6xl font-bold leading-tight tracking-tighter">
          <TextChange />
        </h1>

        <p className="text-sm md:text-2xl tracking-tight mt-4 text-gray-300">
          A passionate Frontend Developer who loves building clean, responsive, and user-friendly web applications.
        </p>

        <button className="mt-6 text-white py-2 px-5 text-sm md:text-lg hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
          Contact Me
        </button>
      </div>

      {/* Image RIGHT */}
      <div className="md:w-1/2 flex justify-center relative z-10">
        <img
          src={avatarImg}
          alt="avatar"
          className="
            w-40 sm:w-52 md:w-72 lg:w-96
            max-h-[300px] md:max-h-[400px]
            object-contain
            drop-shadow-2xl
            transition duration-300 hover:scale-105
            animate-[float_4s_ease-in-out_infinite]
          "
        />
      </div>

    </div>
  );
};

export default Home;