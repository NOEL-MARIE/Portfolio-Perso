import Image from "next/image";
export default function FooterExact() {
  return (
    <footer className="bg-[#232327] h-screen w-screen flex items-center justify-center relative overflow-hidden">
      <Image
        src="/assets/bg-images/online-school-equipment-home.jpg"
        alt="Background"
        fill
        className="absolute inset-0 object-cover "
        priority
      />
      <div className=" w-full h-full flex flex-col justify-center items-center">
        <div className="w-full max-w-7xl flex flex-col md:flex-row md:justify-between md:items-start gap-8 px-4 md:px-6 pt-10 pb-40 z-10">
          {/* Bloc Feedback/Request Form */}
          <div className="bg-[#19191C] h-[600px] rounded-xl p-8 flex flex-col w-full max-w-md min-h-[470px]">
            <span className="text-xs font-medium text-[#D86241] tracking-wide mb-4">
              FEEDBACK
            </span>
            <h2 className="text-[2rem] leading-tight text-[#B1B1B5] font-light mb-6">
              Seeking personalized support?{" "}
              <span className="text-white font-normal">
                Request a call from our team
              </span>
            </h2>
            <form className="flex flex-col gap-4">
              <input
                type="text"
                defaultValue="Mich"
                placeholder="YOUR NAME"
                className="bg-[#232327] border border-[#39363C] rounded-md px-4 py-3 text-sm text-white placeholder:text-[#57575B] outline-none transition focus:border-[#D86241]"
              />
              <input
                type="text"
                placeholder="PHONE NUMBER"
                className="bg-[#232327] border border-[#39363C] rounded-md px-4 py-3 text-sm text-white placeholder:text-[#57575B] outline-none transition focus:border-[#D86241]"
              />
              <button
                type="submit"
                className="bg-[#D86241] rounded-full mt-1 text-white py-2 text-sm font-medium hover:bg-[#bb4f2c] transition"
              >
                Send a request
              </button>
            </form>
            <span className="text-xs text-[#57575B] mt-auto pt-8">Privacy</span>
          </div>
          {/* Bloc Infos */}
          <div className="flex-1  w-[700px] flex flex-col md:flex-row gap-10 md:gap-16 justify-between mt-8 md:mt-0">
            <div>
              <div className="text-xs text-[#D86241] uppercase mb-3 font-medium">
                INFO
              </div>
              <ul className="text-white space-y-2">
                <li>Company</li>
                <li>Products</li>
                <li>Engineering</li>
                <li>Services</li>
                <li>Productions</li>
              </ul>
            </div>
            <div>
              <div className="text-xs text-[#D86241] uppercase mb-3 font-medium">
                CONTACT US
              </div>
              <ul className="text-white space-y-2">
                <li>+1 (999) 999-99-99</li>
                <li>hello@logoipsum.com</li>
                <li>London</li>
              </ul>
            </div>
            <div>
              <div className="text-xs text-[#D86241] uppercase mb-3 font-medium">
                ABOUT US
              </div>
              <ul className="text-white space-y-2">
                <li>Gallery</li>
                <li>Technologies</li>
                <li>Contacts</li>
              </ul>
            </div>
          </div>
        </div>
        {/* Subscription + Social + Copyright */}
        <div className="w-full max-w-7xl mx-auto px-4 md:px-6  left-0 bottom-0 flex flex-col items-center z-20">
          <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Subscription */}
            <div className="flex flex-col items-center md:items-start mb-5 md:mb-0 md:max-w-sm w-full">
              <div className="text-xs text-[#D86241] uppercase mb-1 font-medium">
                SUBSCRIPTION
              </div>
              <div className="flex items-center border border-[#39363C] rounded-md overflow-hidden w-full max-w-xs">
                <input
                  type="email"
                  placeholder="E-mail"
                  className="bg-[#232327] px-4 py-3 w-full text-white text-sm placeholder:text-[#57575B] outline-none"
                />
                <button className="bg-[#232327] px-4 py-3 text-lg text-[#D86241] hover:text-orange-400 transition">
                  &rarr;
                </button>
              </div>
            </div>
            {/* Socials */}
            <div className="flex gap-6 mb-7 md:mb-0">
              {["facebook", "instagram", "youtube", "twitter"].map(
                (name, idx) => (
                  <div
                    key={name}
                    className="border border-[#39363C] rounded-full p-3 hover:border-[#D86241] transition-colors"
                  >
                    {/* Remplace le SVG par celui de chaque réseau */}
                    <svg
                      fill="white"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="10" fill="#232327" />
                    </svg>
                  </div>
                )
              )}
            </div>
            {/* Copyright */}
            <div className="text-[#57575B] text-xs text-center w-full md:w-auto mb-1 md:mb-0">
              © 2023 — Copyright
            </div>
          </div>
        </div>
        {/* Logo top-right */}
        <div className="absolute top-10 right-8 z-10">
          <svg width="70" height="70" viewBox="0 0 70 70">
            <circle
              cx="35"
              cy="35"
              r="30"
              stroke="#87878C"
              strokeWidth="7"
              fill="none"
            />
            <path
              d="M60 35a25 25 0 0 1-25 25"
              stroke="#87878C"
              strokeWidth="7"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </footer>
  );
}
