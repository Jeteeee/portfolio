const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] text-white py-6 mt-20">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center px-6">
        <h2 className="text-xl font-bold bg-gradient-to-r from-[#1bdec0] to-[#06947f] text-transparent bg-clip-text">
          Portfolio
        </h2>

        <p className="text-sm mt-4 sm:mt-0">
          © {new Date().getFullYear()} Jonathan Tristan Aditya
        </p>

      </div>
    </footer>
  );
};

export default Footer;
