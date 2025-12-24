import profile from "../assets/profile.png";
import { FaLaptopCode, FaReact, FaServer } from "react-icons/fa";

export default function Home() {
  return (
    <div className="space-y-20 px-2 md:px-6 md:py-12 bg-gradient-to-b from-blue-50 to-white">

      {/* Hero */}
      <section className="flex flex-col md:flex-row items-center gap-10 bg-gradient-to-r from-blue-400 to-purple-500 text-white py-4 px-3 md:p-10 rounded-lg shadow-lg">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold">
            Hi, I'm Sojib Islam
          </h1>
          <p className="mt-4 md:text-xl  text-white/80">
             A passionate Frontend Web Developer from Bangladesh.
          </p>
          <p className="mt-2 md:text-xl  text-white/80">
            I build responsive and modern web interfaces using HTML, CSS, JavaScript, Tailwind CSS, and React.
          </p>
          <p className="mt-2 md:text-xl  text-white/80">
            I love learning new technologies and creating projects that solve real-world problems.
          </p>

          {/* Download CV Button */}
          <a
            href="/Sojib_CV.pdf"
            download
            className="mt-6 inline-block px-6 py-3 bg-white text-blue-600 font-semibold rounded hover:bg-gray-100 transition duration-300"
          >
            Download CV
          </a>
        </div>

        <img
          src={profile}
          alt="Sojib"
          className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg"
        />
      </section>

      {/* About */}
     
      {/* Skills */}
    <section>
  <h2 className="text-2xl font-semibold text-gray-800">Skills</h2>
  
  <div className="mt-4 flex flex-wrap gap-3">
    {[
      { name: "HTML", color: "bg-orange-100 text-orange-800" },
      { name: "CSS", color: "bg-blue-100 text-blue-800" },
      { name: "JavaScript", color: "bg-yellow-100 text-yellow-800" },
      { name: "Tailwind CSS", color: "bg-teal-100 text-teal-800" },
      { name: "DaisyUI", color: "bg-purple-100 text-purple-800" },
      { name: "React", color: "bg-cyan-100 text-cyan-800" },
      { name: "Git", color: "bg-gray-100 text-gray-800" },
      { name: "Firebase", color: "bg-amber-100 text-amber-800" }
    ].map(skill => (
      <span
        key={skill.name}
        className={`${skill.color} px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:scale-105 transition-transform cursor-pointer`}
      >
        {skill.name}
      </span>
    ))}
  </div>
</section>

<section>
  <h2 className="text-2xl font-semibold text-gray-800 mb-6">Services</h2>

  <div className="grid md:grid-cols-3 gap-6">
    
    {/* Web Development */}
    <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer">
      <FaLaptopCode className="text-4xl text-blue-500 mb-4" />
      <h3 className="text-lg font-semibold mb-2">Web Development</h3>
      <p className="text-gray-600 text-sm">
        Building responsive and modern websites using HTML, CSS, JavaScript, React, Tailwind CSS, and DaisyUI.
      </p>
    </div>

    {/* UI/UX Design */}
    <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer">
     <FaReact className="text-4xl text-cyan-500 mb-4" />
      <h3 className="text-lg font-semibold mb-2">React Frontend</h3>
      <p className="text-gray-600 text-sm">
       Creating dynamic and interactive frontend applications with React and Tailwind CSS.
      </p>
    </div>

    {/* Firebase / Backend */}
    <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer">
      <FaServer className="text-4xl text-amber-500 mb-4" />
      <h3 className="text-lg font-semibold mb-2">Firebase Integration</h3>
      <p className="text-gray-600 text-sm">
        Adding authentication, database, and hosting using Firebase for full-featured web applications.
      </p>
    </div>

  </div>
</section>

      {/* Projects */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-800">Projects</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-6">
          <div className="p-5 border rounded-lg shadow hover:shadow-lg transition bg-white">
            <h3 className="font-semibold text-gray-800">Donation Website</h3>
            <p className="text-gray-600 mt-2 text-sm">
              A responsive donation platform using React & Tailwind.
            </p>
          </div>
          <div className="p-5 border rounded-lg shadow hover:shadow-lg transition bg-white">
            <h3 className="font-semibold text-gray-800">Dashboard Layout</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Sidebar + Navbar based admin dashboard UI.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-800">Contact</h2>
        <p className="mt-3 text-gray-600">
          Email: <a href="mailto:sojib@example.com" className="text-blue-600 hover:underline">sojib@example.com</a>
        </p>
      </section>
    

    </div>
  );
}
