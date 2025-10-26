export default function Modal({ isOpen, onClose, title, image, url }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-lg max-w-lg w-full p-4 relative"
        onClick={e => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 font-bold"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-4">{title}</h2>
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-64 object-cover rounded mb-4"
          />
        )}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Visit Link
        </a>
      </div>
    </div>
  );
}
