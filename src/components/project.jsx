import Project1 from '../assets/project/Project1.png';
import Project2 from '../assets/project/Project2.png';
import Project3 from '../assets/project/Project3.png';
import Project4 from '../assets/project/Project4.png';

const projects = [
  {
    id: 1,
    title: "UniTech: Used PC Parts (Solo Project) - Finished",
    image: Project1,
    desc: "UniTech is a web-based application built using ASP.NET Framework with the purpose of reducing electronic waste by providing a marketplace for used pc components. This platofrm provides a function where users can browse, search, and order second hand computer hardware, while also offering the ability to sell their own used pc components. This project encourages recycling and reuse, helping to minize electronic waste.",
    github: "https://github.com/Jeteeee/UniTech"
  },
  {
    id: 2,
    title: "WealthWise: Your Trusted Wealth Assistant (Group Project) - Finished ",
    image: Project2,
    desc: "WealthWise is an AI-powered application designed to help investors diversify their stock portofolios. Research shows that stock diversification effectively lower the risk of loss in stock investing, but to do diversification effectively needs a deep understanding of the market which hinders the beginner investor. By leveraging machine learning to analyze the historical market data and patterns, it gives a recommendation of optimized stock allocations.",
    github: "https://github.com/Gugus556/AI-Stock-Prediction-Test"
  },
  {
    id: 3,
    title: "FitTrack: AI Calorie Tracker (Group Project) - Finished",
    image: Project3,
    desc: "FitTrack is an AI-powered application with the purpose of helping people who values a good balanced diet and healthier lifestyle. The application guide users to capture images of their meals, and it automatically estimates the calorie of the food using AI and nutrition databases. FitTrack addresses the common challenge for people to start a healthier lifestyle, that is the limited knowlegde about proper nutrition.",
    github: "https://github.com/username/project-three"
  },
  {
    id: 4,
    title: "KarsaLoka: Connecting Efforts, Creating Impact (Hackathon Project) - On Progress",
    image: Project4,
    desc: "KarsaLoka, serves as a solution to the challenges faced by UMKM in Indonesia. As a centralized digital platform designed to integrate all the essential needs for UMKM businesses to grow within a single digital ecosystem, it helps business owners carry out their operations more efficiently and effectively.",
    github: "https://www.figma.com/design/Sjd0JQSII2QfrKaLOPPJKv/KarsaLoka?node-id=0-1&p=f&m=draw"
  }
];

const Project = () => {
  return (
    <div className="py-16 px-5">
      <div className="text-center">
        <h2 className="text-5xl bg-gradient-to-l from-[#1bdec0] to-[#06947f] text-transparent bg-clip-text">
          Projects
        </h2>
        <p className="text-3xl mt-6 mb-12">
          Code projects that I have built to explore my knowledge and skills
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-1 gap-8 max-w-6xl mx-auto">
        {projects.map((proj) => (
          <a
            key={proj.id}
            href={proj.github}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer"
          >
            <img
              src={proj.image}
              alt={proj.title}
              className="w-full h-120 object-cover transform transition-transform duration-300 group-hover:scale-110 group-hover:blur-sm"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gray-800 bg-opacity-60 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#1bdec0] rounded-b-2xl">
              <h3 className="text-xl font-semibold">{proj.title}</h3>
              <p className="text-sm mt-1 text-white">{proj.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Project;
