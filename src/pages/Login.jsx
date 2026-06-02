import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { FormAuth } from "../context/Authcontext";

export default function Login() {
  let navigate = useNavigate();

  let {
    loggedInUser,
    setLoggedInUser,
    registerUser,
    loginError,
    setLoginError,
  } = useContext(FormAuth);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  let handleFormSubmit = (data) => {
    console.log(data);
    let user = registerUser.find(
      (elem) => elem.email === data.email && elem.password === data.password,
    );
    if (!user) {
      setLoginError("invalid email and passWord");
      return;
    }

    setLoginError("");
    localStorage.setItem("logUser", JSON.stringify(user));
    setLoggedInUser(user);

    alert("login success");

    navigate("/home");

    reset();
}

    return (
      <div className="min-h-screen bg-[#02081f] text-white flex items-center justify-center p-6">
        <div className="w-full max-w-7xl border border-slate-800 rounded-3xl overflow-hidden grid lg:grid-cols-2 bg-[#02081f]">
          {/* Left Section */}
          <div className="flex flex-col justify-center px-10 lg:px-20 py-16">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-orange-500/20 bg-orange-500/10 w-fit">
              <span>🎬</span>
              <span className="tracking-[8px] text-orange-400 text-sm">
                CINEVIEW
              </span>
            </div>

            <h1 className="mt-10 text-6xl lg:text-6xl font-extrabold leading-tight">
              Welcome to Your
              <br />
              Cinema Hub
            </h1>

            <p className="mt-8 text-gray-300 text-xl max-w-xl leading-relaxed">
              Discover blockbuster trailers, save your favorite movies, and
              build your ultimate watchlist.
            </p>
          </div>

          {/* Right Section */}
          <div className="border-l border-slate-800 flex items-center justify-center px-8 py-16">
            <div className="w-full max-w-lg">
              <p className="text-center text-orange-400 tracking-[8px] text-sm uppercase">
                Welcome Back
              </p>

              <h2 className="text-center text-5xl font-bold mt-4">Sign In</h2>

              <p className="text-center text-gray-400 mt-6 text-lg">
                Access your personalized cinema experience
              </p>

              <form
                onSubmit={handleSubmit(handleFormSubmit)}
                className="mt-14 space-y-8"
              >
                {/* Email */}
                <div>
                  <label className="block mb-3 font-semibold">Email</label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                    {...register("email", {
                      required: "Email is required",
                    })}
                    className="w-full h-16 rounded-full bg-[#071631] border border-slate-700 px-8 text-lg outline-none focus:border-orange-500"
                  />

                  {errors.email && (
                    <p className="text-red-400 mt-2">{errors.email.message}</p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="block mb-3 font-semibold">Password</label>

                  <input
                    type="password"
                    placeholder="Enter your password"
                    {...register("password", {
                      required: "Password is required",
                    })}
                    className="w-full h-16 rounded-full bg-[#071631] border border-slate-700 px-8 text-lg outline-none focus:border-orange-500"
                  />

                  {errors.password && (
                    <p className="text-red-400 mt-2">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="w-full h-16 rounded-full text-lg font-semibold bg-gradient-to-r from-orange-500 to-red-500 shadow-[0_0_30px_rgba(249,115,22,0.4)] hover:opacity-90 transition"
                >
                  Sign In
                </button>

                {/* Divider */}
                <div className="flex items-center gap-4 text-gray-400">
                  <div className="flex-1 h-px bg-slate-700" />
                  <span>New to CINEVIEW?</span>
                  <div className="flex-1 h-px bg-slate-700" />
                </div>

                {/* Register Button */}
                <button
                  onClick={() => navigate("/register")}
                  type="button"
                  className="w-full h-16 rounded-full border border-orange-500 text-orange-400 font-semibold hover:bg-orange-500/10 transition"
                >
                  Create Account
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  };

