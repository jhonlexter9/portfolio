import { Link } from "react-router-dom";
import lexx from "../assets/lexx.jpg";


export default function Navbar() {
  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between shadow-md">
     
      <div className="flex items-center gap-3">
       
        <img
          src={lexx} 
          alt="lexx"
          className="w-10 h-10 rounded-full border-2 object-cover border-sky-400"
        />

        <div>
          <h1 className="text-lg font-semibold">Lexter</h1>
          <p className="text-sm text-gray-400">{`BSIT`}</p>
        </div>
      </div>

      
      <div className="flex items-center gap-6">
         <Link to="/home" className="hover:text-blue-400 transition">
          Home
        </Link>
        <Link to="/about" className="hover:text-blue-400 transition">
          About
        </Link>
        <Link to="/skills" className="hover:text-blue-400 transition">
          Skills
        </Link>
        <Link to="/projects" className="hover:text-blue-400 transition">
          Projects
        </Link>
        <Link to="/reviews" className="hover:text-blue-400 transition">
          Reviews
        </Link>
        <Link to="/contact" className="hover:text-blue-400 transition">
          Contact
        </Link>

        
      </div>
    </nav>
  );
}