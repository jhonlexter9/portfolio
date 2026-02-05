import website from "../assets/website.jpg";
import ecom from "../assets/ecom.jpg";
import weather from "../assets/weather.jpg";
import chat from "../assets/chat.webp";
export default function Projects() {
  return (
    <section className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-sky-400 to-white bg-clip-text text-transparent">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          
          <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-gray-700 hover:scale-105 transform transition">
            <img
              src={website}
              alt={website}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">Portfolio Website</h3>
              <p className="text-gray-300">
                A personal site built with React and Tailwind CSS showcasing my skills and projects.
              </p>
            </div>
          </div>

         
          <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-gray-700 hover:scale-105 transform transition">
            <img
              src={ecom}
              alt={ecom}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">E-commerce Dashboard</h3>
              <p className="text-gray-300">
                An admin panel with product management, cart features, and analytics.
              </p>
            </div>
          </div>

          <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-gray-700 hover:scale-105 transform transition">
            <img
              src={weather}
              alt={weather}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">Weather App UI</h3>
              <p className="text-gray-300">
                A simple weather application UI using React with responsive design.
              </p>
            </div>
          </div>

         
          <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-gray-700 hover:scale-105 transform transition">
            <img
              src={chat}
              alt={chat}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">Chat Application</h3>
              <p className="text-gray-300">
                A real-time chat app built with React, and Node.js .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}