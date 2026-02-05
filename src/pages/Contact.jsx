export default function Contact() {
  return (
    <section className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-3xl mx-auto text-center">
      
        <h2 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-sky-400 to-white bg-clip-text text-transparent">
          Contact Me
        </h2>

       
        <div className="grid md:grid-cols-3 gap-6">
         
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-700 hover:scale-105 transform transition">
            <h3 className="text-xl font-semibold mb-2">Facebook</h3>
            <p className="text-gray-300">Jhon Lexter</p>
          </div>

         
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-700 hover:scale-105 transform transition">
            <h3 className="text-xl font-semibold mb-2">Github</h3>
            <p className="text-gray-300">jhonlexter9</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-700 hover:scale-105 transform transition">
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <p className="text-gray-300">09067564567</p>
          </div>
        </div>
      </div>
    </section>
  );
}