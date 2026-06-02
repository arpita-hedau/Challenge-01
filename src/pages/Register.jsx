import { useForm } from "react-hook-form";
import { Gift, Star, TabletSmartphone, Clapperboard } from "lucide-react";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { FormAuth } from "../context/Authcontext";

export default function Register() {

    let {registerUser,setRegisterUser} = useContext(FormAuth)

    let navigate = useNavigate()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  
  let handleFormSubmit = (data)=>{
    let arr = [...registerUser,data]
    setRegisterUser(arr)
    console.log(arr)
    localStorage.setItem("regUser",JSON.stringify(arr))
    console.log(data)
    reset()
  }

  return (
    <div className="min-h-screen bg-[#02081f] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-7xl border border-slate-800 rounded-[32px] overflow-hidden grid lg:grid-cols-2">

        {/* Left Side */}
        <div className="px-10 lg:px-20 py-16 flex flex-col justify-center">

          {/* Logo */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-orange-500/20 bg-orange-500/10 w-fit">
            <Clapperboard size={16} className="text-orange-300" />
            <span className="tracking-[8px] text-orange-300 text-sm">
              CINEVIEW
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-10 text-6xl lg:text-7xl font-extrabold leading-tight">
            Join the Cinema
            <br />
            Community
          </h1>

          <p className="mt-8 text-gray-300 text-xl leading-relaxed max-w-2xl">
            Create an account and unlock a personalized movie
            experience like no other.
          </p>

          {/* Features */}
          <div className="mt-14 space-y-10">

            <div className="flex gap-5">
              <Star
                size={34}
                className="text-yellow-400 shrink-0 mt-1"
                fill="currentColor"
              />

              <div>
                <h3 className="font-bold text-2xl">
                  Personalized Recommendations
                </h3>

                <p className="text-gray-400 text-lg mt-1">
                  Get movie suggestions based on your favorites and watch
                  patterns.
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <TabletSmartphone
                size={34}
                className="text-violet-400 shrink-0 mt-1"
              />

              <div>
                <h3 className="font-bold text-2xl">
                  Sync Across Devices
                </h3>

                <p className="text-gray-400 text-lg mt-1">
                  Access your watchlist and favorites from anywhere,
                  anytime.
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <Gift
                size={34}
                className="text-orange-400 shrink-0 mt-1"
              />

              <div>
                <h3 className="font-bold text-2xl">
                  Exclusive Features
                </h3>

                <p className="text-gray-400 text-lg mt-1">
                  Enjoy advanced filters, ratings, and curated collections.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side */}
        <div className="border-l border-slate-800 flex justify-center items-center px-8 py-14">
          <div className="w-full max-w-lg">

            <p className="text-center tracking-[8px] uppercase text-orange-400 text-sm">
              Get Started
            </p>

            <h2 className="text-center text-5xl font-bold mt-4">
              Create Account
            </h2>

            <p className="text-center text-gray-400 mt-5 text-lg">
              Join thousands of movie enthusiasts
            </p>

            <form
              onSubmit={handleSubmit(handleFormSubmit)}
              className="mt-12 space-y-7"
            >
              {/* Name */}
              <div>
                <label className="block mb-3 font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Your name"
                  {...register("name", {
                    required: "Name is required",
                  })}
                  className="w-full h-16 rounded-full bg-[#071631] border border-slate-700 px-7 text-lg outline-none focus:border-orange-500"
                />

                {errors.name && (
                  <p className="text-red-400 mt-2">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block mb-3 font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  {...register("email", {
                    required: "Email is required",
                  })}
                  className="w-full h-16 rounded-full bg-[#071631] border border-slate-700 px-7 text-lg outline-none focus:border-orange-500"
                />

                {errors.email && (
                  <p className="text-red-400 mt-2">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block mb-3 font-medium">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Create a strong password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message:
                        "Password must be at least 6 characters",
                    },
                  })}
                  className="w-full h-16 rounded-full bg-[#071631] border border-slate-700 px-7 text-lg outline-none focus:border-orange-500"
                />

                {errors.password && (
                  <p className="text-red-400 mt-2">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Register Button */}
              <button
                type="submit"
                className="w-full h-16 rounded-full font-semibold text-lg bg-gradient-to-r from-orange-500 to-red-500 shadow-[0_0_30px_rgba(249,115,22,0.45)] hover:opacity-90 transition"
              >
                Create Account
              </button>

              {/* Divider */}
              <div className="flex items-center gap-4 text-gray-400">
                <div className="h-px flex-1 bg-slate-700"></div>

                <span>Already a member?</span>

                <div className="h-px flex-1 bg-slate-700"></div>
              </div>

              {/* Login Button */}
              <button onClick={()=>navigate('/login')}
                type="button"
                className="w-full h-16 rounded-full border border-orange-500 text-orange-400 font-semibold text-lg hover:bg-orange-500/10 transition"
              >
                Sign In
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}
