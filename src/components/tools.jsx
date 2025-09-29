import cppLogo from "../assets/icon/C++Logo.png";
import csharpLogo from "../assets/icon/Csharp_Logo.png";
import pythonLogo from "../assets/icon/pythonLogo.png";
import javaLogo from "../assets/icon/javaLogo.png";
import jsLogo from "../assets/icon/JavaScript-Logo.png";
import reactLogo from "../assets/icon/reactLogo.png";
import htmlLogo from "../assets/icon/htmlLogo.png";
import tailwindLogo from "../assets/icon/tailwindLogo.png";
import sqlLogo from "../assets/icon/mySQLLogo.png";
import gitlabLogo from "../assets/icon/gitlabLogo.png";
import aspLogo from "../assets/icon/microsoftLogo.png";
import laravelLogo from "../assets/icon/laravelLogo.png";

const Tools = () => {

    const listTools = [
        { name: "Java", icon: javaLogo },
        { name: "C++", icon: cppLogo },
        { name: "C#", icon: csharpLogo },
        { name: "JavaScript", icon: jsLogo },
        { name: "Python", icon: pythonLogo },
        { name: "React", icon: reactLogo },
        { name: "HTML", icon: htmlLogo },
        { name: "Tailwind CSS", icon: tailwindLogo },
        { name: "MySQL", icon: sqlLogo },
        { name: "Gitlab", icon: gitlabLogo },
        { name: "ASP.NET", icon: aspLogo },
        { name: "Laravel", icon: laravelLogo },

    ];

    return (
        <div className="text-center mb-30">
            <div className="flex gap-0.5 text-5xl text-center justify-center mt-32">
                <h1 className="bg-gradient-to-l from-[#1bdec0] to-[#06947f] text-transparent bg-clip-text">Skills</h1>
                <h1 className="text-[#ffffff]"> &</h1>
                <h1 className="text-[#1bdec0]"> Tools</h1>
            </div>
            <div className="text-3xl mt-10 mb-10">Tools and technologies I have learned to bring my project ideas to life efficiently and effectively.</div>
            <div className="grid grid-cols-3 mt-10 gap-4">
                {listTools.map((tool, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center bg-gray-800 p-4 rounded-lg hover:scale-105 transition-transform"
                    >
                        <img src={tool.icon} alt={tool.name} className=" w-20 h-20 mb-2 object-contain" />
                        <p className="pt-2 text-white font-extrabold text-2xl">{tool.name}</p>
                    </div>
                ))}

            </div>
        </div>
    )
}
export default Tools;