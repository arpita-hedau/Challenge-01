import { Search, X } from "lucide-react";
import { useNavigate } from "react-router";

const Navbar = () => {

    let navigate = useNavigate()

  return (
    <nav className="bg-[#020B2D] border-b border-white/10 px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center bg-linear-to-r from-orange-500 via-pink-500 to-pink-600 rounded-full px-2 py-1 gap-4">
          <div className="w-9 h-9 rounded-full bg-[#4A1F1F] flex items-center justify-center text-white font-bold">
            CV
          </div>

          <h1 className="text-white text-xl font-bold tracking-wider">
            CINEVIEW
          </h1>
        </div>

        {/* Nav Links */}
        <div className="flex items-center gap-12 text-white">
          <a href="/">Home</a>
          <a href="/">Favorites</a>
          <a href="/">Profile</a>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <div className="flex items-center border border-orange-500/40 rounded-full px-4 py-2">
            <Search size={18} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search movies..."
              className="bg-transparent outline-none ml-2 text-white"
            />
          </div>

          <X className="text-gray-400 cursor-pointer" />

          <button className="border border-orange-500/30 text-orange-300 px-6 py-2 rounded-full">
            Sign in
          </button>

          <button onClick={()=>navigate("/login")}
           className="bg-linear-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full">
            Get started
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
