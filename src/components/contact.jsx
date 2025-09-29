const Contact = () => {
  return (
    <div className="py-16 px-6 text-center" id="contact">
        <div className="flex gap-5 justify-center">
      <h1 className="text-5xl font-bold bg-gradient-to-r from-[#1bdec0] to-[#06947f] text-transparent bg-clip-text mb-10">
        Get
      </h1>
            <h1 className="text-5xl font-bold text-white mb-10">
        in 
      </h1>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-[#1bdec0] to-[#06947f] text-transparent bg-clip-text mb-10">
       Touch
      </h1>
      </div>

      <div className="flex flex-col gap-6 text-xl">
        <p>
          <i className="text-amber-300 ri-mail-open-line"></i> Email:{" "}
          <a
            className="text-[#1bdec0] underline hover:text-[#06947f]"
          >
            jonathantristanaditya@gmail.com
          </a>
        </p>

        <p>
          <i class=" text-blue-400 ri-linkedin-box-fill"></i> LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/jonathan-tristan12/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1bdec0] underline hover:text-[#06947f]"
          >
            linkedin.com/in/jonathan-tristan12/
          </a>
        </p>

        <p>
          <i class="ri-phone-line"></i> Phone:{" "}
          <a
            className="text-[#1bdec0] underline hover:text-[#06947f]"
          >
            +62 878-8814-5808
          </a>
        </p>
      </div>
    </div>
  );
};

export default Contact;
