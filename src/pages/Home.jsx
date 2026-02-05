import lexx from "../assets/lexx.jpg";
export default function Home() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen bg-black text-white overflow-hidden">
    
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-[8rem] font-extrabold text-gray-800 opacity-10 tracking-widest select-none">
          FRONTEND
        </h1>
      </div>

      <div className="z-10 flex flex-col items-center text-center">
        
        <img
          src={lexx}
          alt="lexx"
          className="w-56 h-56 rounded-full shadow-xl border-4 border-sky-400 object-cover"
        />

        <h1 className="text-4xl md:text-5xl font-bold mt-6">
          Hi, I'm <span className="text-sky-400">Jhon Lexter Vizon</span>
        </h1>
        <p className="text-gray-300 mt-3 text-lg max-w-xl">
          A proactive learner blending creativity with code.
        </p>

        
        <h2 className="mt-10 text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-sky-600 to-white bg-clip-text text-transparent drop-shadow-lg">
          BSIT STUDENT
        </h2>
      </div>
    </section>
  );
}