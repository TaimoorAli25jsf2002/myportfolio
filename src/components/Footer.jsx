export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-6 px-4 shadow-inner">
      <div className="container mx-auto flex flex-col items-center justify-center space-y-4">
        {/* Centered Name */}
        <h2 className="text-lg md:text-xl font-semibold tracking-wide text-center">
         © {new Date().getFullYear()} Project By Taimoor Ali - All Rights Reserved
        </h2>

        {/* Social Buttons */}
        <div className="flex space-x-4">
          {/* GitHub */}
          <a
            href="https://github.com/TaimoorAli25jsf2002"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-gray-900 px-4 py-2 rounded-full text-sm font-medium shadow-md transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-gray-800"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 0C5.37 0 0 5.373 0 12a12 12 0 008.21 11.385c.6.112.82-.26.82-.577 0-.285-.01-1.04-.016-2.04-3.338.724-4.043-1.61-4.043-1.61-.546-1.39-1.333-1.76-1.333-1.76-1.09-.75.083-.735.083-.735 1.205.085 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.305 3.493.998.108-.79.42-1.305.762-1.606-2.665-.304-5.466-1.336-5.466-5.93 0-1.31.468-2.382 1.236-3.223-.124-.304-.536-1.523.118-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 016 0c2.29-1.552 3.296-1.23 3.296-1.23.656 1.653.244 2.872.12 3.176.77.84 1.236 1.913 1.236 3.223 0 4.61-2.806 5.624-5.478 5.92.43.37.814 1.102.814 2.22 0 1.603-.014 2.896-.014 3.286 0 .32.216.694.826.576A12.006 12.006 0 0024 12c0-6.627-5.373-12-12-12z" />
            </svg>
            <span>GitHub</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/taimoor-ali-abdul-shakoor-948621387/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-blue-500 px-4 py-2 rounded-full text-sm font-medium shadow-md transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-blue-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11.846 20h-3.154v-10h3.154v10zm-1.577-11.482c-1.006 0-1.823-.82-1.823-1.828 0-1.007.817-1.826 1.823-1.826 1.007 0 1.826.819 1.826 1.826 0 1.008-.819 1.828-1.826 1.828zm13.423 11.482h-3.153v-5.412c0-1.29-.024-2.951-1.799-2.951-1.801 0-2.077 1.406-2.077 2.86v5.503h-3.153v-10h3.027v1.367h.042c.422-.8 1.452-1.645 2.992-1.645 3.199 0 3.791 2.106 3.791 4.844v5.434z" />
            </svg>
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
