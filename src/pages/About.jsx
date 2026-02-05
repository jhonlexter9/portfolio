export default function About() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-12">
      <div className="max-w-3xl text-center">
        
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 bg-linear-to-r from-sky-400 to-white bg-clip-text text-transparent">
          About Me
        </h2>

       
        <div className="bg-gray-900 rounded-xl shadow-lg p-8 border border-gray-700">
          <p className="text-gray-300 text-lg leading-relaxed">
            I'm passionate about <span className="text-sky-400">UI/UX design</span> 
            and <span className="text-sky-400">React development</span>. I love creating
            clean, modular, and scalable applications that balance creativity with
            practicality.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mt-4">
            As a <span className="text-sky-400">BSIT student</span>, I continuously explore
            the intersection of technology and design. My academic journey has helped me
            build a strong foundation in programming, web development, and problem-solving.
            I enjoy applying what I learn in class to real-world projects, sharpening both
            my technical skills and creative thinking.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mt-4">
            Beyond coding, I value collaboration and adaptability  qualities that drive me
            to grow not just as a developer, but as a future IT professional ready to take
            on challenges in the ever-evolving tech industry.
          </p>
        </div>
      </div>
    </section>
  );
}