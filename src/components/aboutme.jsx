const AboutMe = () => {
    return (
        <div className="p-10 bg-[#272525] rounded-3xl flex flex-col items-center justify-center">
            <h1 className="text-5xl bg-gradient-to-l from-[#1bdec0] to-[#06947f] text-transparent bg-clip-text underline mb-12 text-center">About Me</h1>

            <p className="text-lg text-white max-w-4xl text-justify mb-12 leading-relaxed">
                I am a 5th-semester Computer Science student at Bina Nusantara University, passionate about 
                Artificial Intelligence-based software development and data analysis. I have a solid programming 
                foundation that I’ve applied in various academic projects. I actively participate in both on- and 
                off-campus organizations, honing my teamwork, leadership, and communication skills. I adapt quickly 
                to new environments, collaborate effectively, and solve problems efficiently.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
                <div className="bg-gray-800 bg-opacity-10 hover:bg-opacity-20 transition-all duration-300 rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center gap-2 mb-3 text-xl text-white">
                        <i className="ri-user-3-line"></i>
                        <span>Jonathan Tristan Aditya</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3 text-xl text-white">
                        <i className="ri-map-pin-2-line"></i>
                        <span>Tangerang-Jakarta, Indonesia</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3 text-xl text-white">
                        <i class="ri-calendar-line"></i>
                        <span>19 Years Old</span>
                    </div>
                    <div className="text-[#1bdec0] text-lg mt-10">
                        Undergraduate at Bina Nusantara University (2023 - Present) <br />
                        Current GPA: 3.6
                    </div>
                </div>

                <div className="bg-gray-800 bg-opacity-10 hover:bg-opacity-20 transition-all duration-300 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-xl font-semibold mb-2 text-[#1bdec0]">Other Key Competencies</h3>
                    <ul className="list-disc list-inside space-y-2 text-white text-lg">
                        <li>Full-Stack Development</li>
                        <li>Data Analysis & Visualization</li>
                        <li>English Proficiency</li>
                        <li>Computer Hardware Knowledge</li>
                        <li>Problem Solving & Critical Thinking</li>
                        <li>Teamwork & Leadership</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default AboutMe;
