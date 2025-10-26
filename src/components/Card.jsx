// import { useState } from "react";
// import Modal from "./Modal";

// export default function Card({ title, description, url, image }) {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <>
//       <div
//         onClick={() => setIsOpen(true)}
//         className="bg-white shadow-lg rounded-lg p-4 hover:scale-105 transition-transform cursor-pointer"
//       >
//         <h3 className="font-bold text-lg">{title}</h3>
//         <p className="text-gray-600 mt-1">{description}</p>
//       </div>

//       <Modal
//         isOpen={isOpen}
//         onClose={() => setIsOpen(false)}
//         title={title}
//         image={image}
//         url={url}
//       />
//     </>
//   );
// }

import { useState } from "react";
import Modal from "./Modal";

export default function Card({ title, description, url, image }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className="bg-white/90 backdrop-blur-sm border border-indigo-100 shadow-md rounded-2xl p-5 cursor-pointer transform transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:border-indigo-300"
      >
        {/* Thumbnail */}
        {image && (
          <div className="overflow-hidden rounded-xl mb-3">
            <img
              src={image}
              alt={title}
              className="w-full h-40 object-cover transition-transform duration-500 hover:scale-110"
            />
          </div>
        )}

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
          {description}
        </p>

        {/* Button */}
        <div className="mt-4 text-right">
          <button
            onClick={(e) => {
              e.stopPropagation();
              window.open(url, "_blank");
            }}
            className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            Visit →
          </button>
        </div>
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={title}
        image={image}
        url={url}
      />
    </>
  );
}
