import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { API_URL } from "../lib/api";
import { img } from "../lib/img";
import { ArrowRight, AtSign, Eye, EyeOff, KeyRound, Loader2, Mail, ShieldCheck, Shirt, Sparkles, User } from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    cpassword: "",
  });
  const [isLoadingRegisterBtn, setIsLoadingRegisterBtn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    // trimming the name, username and email:
    const cleanedData = {
      ...formData,
      name: formData.name.trim(),
      username: formData.username.trim(),
      email: formData.email.trim(),
    };

    // Handling Error:
    if (cleanedData.password != cleanedData.cpassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (!cleanedData.email.includes("@")) {
      toast.error("Invalid Email");
      return;
    }

    setIsLoadingRegisterBtn(true);
    try {
      let res = await axios.post(
        `${API_URL}/register-form`,
        cleanedData,
        { withCredentials: true },
      );

      console.log(res.data);
      navigate("/Login");
      toast.success("Registered successfully");
    } catch (error) {
      console.log(error, "error");
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setIsLoadingRegisterBtn(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-6 lg:px-8 lg:py-10 bg-linear-to-b from-forest to-ivory">
      <div className="mx-auto max-w-5xl">

        {/* Logo aur Back to home */}
        <header className="mb-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display text-2xl font-bold text-mist">
            <Shirt size={26} />
            Trendz<span className="text-accent">Wear</span>
          </Link>
          <Link to="/" className="text-sm text-mist hover:text-accent">
            ← Back to home
          </Link>
        </header>

        {/* Bada card */}
        <section className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-2xl lg:grid-cols-2">

          {/* left side: poster (sirf laptop pe) */}
          <aside className="relative hidden lg:block">
            <img
              src={img("register1", 900)}
              alt="Join TrendzWear"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-forest/80 to-transparent" />
            <div className="absolute bottom-5 left-5 flex flex-wrap gap-2">
              <span className="flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-sm font-semibold text-forest">
                <ShieldCheck size={18} /> Secure checkout
              </span>
              <span className="flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-sm font-semibold text-forest">
                <Sparkles size={18} /> AI stylist picks
              </span>
            </div>
          </aside>

          {/* Right: form */}
          <div className="p-6 sm:p-10 lg:p-12">
            <span className="rounded-full bg-mist px-3.5 py-1.5 text-sm font-semibold text-forest">
              Join TrendzWear
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
              Create your <span className="text-gold">account</span>
            </h1>
            <p className="mt-2 text-muted">It takes less than a minute.</p>

            <form onSubmit={handleRegister} className="mt-7 flex flex-col gap-4">

              {/* Name */}
              <label className="text-sm font-semibold">
                Name
                <span className="mt-1.5 flex h-14 items-center gap-2.5 rounded-2xl border-2 border-line bg-ivory px-4 font-normal text-muted focus-within:border-forest focus-within:bg-white">
                  <User size={20} />
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="min-w-0 flex-1 bg-transparent text-ink outline-none"
                  />
                </span>
              </label>

              {/* Username */}
              <label className="text-sm font-semibold">
                Username
                <span className="mt-1.5 flex h-14 items-center gap-2.5 rounded-2xl border-2 border-line bg-ivory px-4 font-normal text-muted focus-within:border-forest focus-within:bg-white">
                  <AtSign size={20} />
                  <input
                    type="text"
                    name="username"
                    autoComplete="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Choose a username"
                    required
                    className="min-w-0 flex-1 bg-transparent text-ink outline-none"
                  />
                </span>
              </label>

              {/* Email */}
              <label className="text-sm font-semibold">
                Email
                <span className="mt-1.5 flex h-14 items-center gap-2.5 rounded-2xl border-2 border-line bg-ivory px-4 font-normal text-muted focus-within:border-forest focus-within:bg-white">
                  <Mail size={20} />
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="min-w-0 flex-1 bg-transparent text-ink outline-none"
                  />
                </span>
              </label>

              {/* Password */}
              <label className="text-sm font-semibold">
                Password
                <span className="mt-1.5 flex h-14 items-center gap-2.5 rounded-2xl border-2 border-line bg-ivory px-4 font-normal text-muted focus-within:border-forest focus-within:bg-white">
                  <KeyRound size={20} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    className="min-w-0 flex-1 bg-transparent text-ink outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </span>
              </label>

              {/* Confirm password */}
              <label className="text-sm font-semibold">
                Confirm password
                <span className="mt-1.5 flex h-14 items-center gap-2.5 rounded-2xl border-2 border-line bg-ivory px-4 font-normal text-muted focus-within:border-forest focus-within:bg-white">
                  <KeyRound size={20} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="cpassword"
                    autoComplete="new-password"
                    value={formData.cpassword}
                    onChange={handleChange}
                    placeholder="Enter password again"
                    required
                    className="min-w-0 flex-1 bg-transparent text-ink outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </span>
              </label>

              {/* Sign up button */}
              <button
                type="submit"
                disabled={isLoadingRegisterBtn}
                className="flex h-14 items-center justify-center gap-2 rounded-full bg-forest font-semibold text-white shadow-lg transition hover:bg-forest-soft active:scale-95 disabled:opacity-70"
              >
                {isLoadingRegisterBtn ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <>Sign up <ArrowRight size={18} /></>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-muted">
              Already a member?{" "}
              <Link to="/Login" className="border-b-2 border-accent font-semibold text-forest">
                Login
              </Link>
            </p>
          </div>

        </section>
      </div>
    </main>
  );
};

export default Register;


// ____________________________________________
// import { Link, useNavigate } from "react-router-dom";
// import "../Styles/Register.css";
// import { useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { API_URL } from "../lib/api";
// import { img } from "../lib/img";

// const Register = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     username: "",
//     email: "",
//     password: "",
//     cpassword: "",
//   });
//   const [isLoadingRegisterBtn, setIsLoadingRegisterBtn] = useState(false);

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     e.preventDefault();

//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleRegister = async (e) => {
//       e.preventDefault();

//     //trimming the name:
//     const cleanedData = {
//       ...formData,
//       name : formData.name.trim(),
//       username : formData.username.trim(),
//       email : formData.email.trim()
//     }

//     //Handling Error:
//     if(cleanedData.password != cleanedData.cpassword){
//       toast.error("Passwords do not match")
//       return 
//     }
//     if(!cleanedData.email.includes("@")){
//       toast.error("Invalid Email")
//       return;
//     }
  
//     setIsLoadingRegisterBtn(true);
//     try {
//       let res = await axios.post(
//         `${API_URL}/register-form`,
//         formData,
//         { withCredentials: true },
//       );

//       console.log(res.data);
//       navigate("/Login");
//       toast.success("Registered successfully");
//     } catch (error) {
//       console.log(error, "error");
//     } finally {
//       setIsLoadingRegisterBtn(false);
//     }
//   };
//   return (
//     <>
//       <div className="register-outer-container">
//         <h1 className="!bg-green-800 !text-green-100 !font-bold text-xl register-heading ">
//           Register
//         </h1>
//         <div className="!bg-gray-300 rounded-xl register-mid-container">
//           <div>
//             <img
//               className="rounded-xl register-img"
//               src={img('register1')}
//               alt=""
//             />
//           </div>
          
//           <form
//             onSubmit={handleRegister}
//             className="shadow-2xl !border-none !bg-yellow-50 text-green-800 register-form"
//           >
//             <span>
//               <label className="register-label" htmlFor="name">
//                 Name
//               </label>
//               <input
//                 type="text"
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder="Enter your Name"
//                 name="name"
//                 required
//               />
//             </span>
//             <span>
//               <label className="register-label" htmlFor="username">
//                 Username
//               </label>
//               <input
//                 type="text"
//                 value={formData.username}
//                 onChange={handleChange}
//                 name="username"
//                 placeholder="Enter your username"
//                 required
//               />
//             </span>
//             <span>
//               <label className="register-label" htmlFor="email">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 name="email"
//                 placeholder="Enter your email"
//                 required
//               />
//             </span>
//             <span>
//               <label className="register-label" htmlFor="password">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 name="password"
//                 placeholder="Enter your password"
//                 required
//               />
//             </span>
//             <span>
//               <label className="register-label" htmlFor="cpassword">
//                 Confirm Password
//               </label>
//               <input
//                 type="password"
//                 value={formData.cpassword}
//                 onChange={handleChange}
//                 name="cpassword"
//                 placeholder="Enter password to confirm"
//               />
//             </span>
//             <div className="register-btn-container">
//               {isLoadingRegisterBtn ? (
//                 <span className="material-symbols-outlined !text-base animate-spin">
//                   progress_activity
//                 </span>
//               ) : (
//                 <button
//                   className="!bg-green-800 hover:cursor-pointer register-btn"
//                   type="submit"
//                 >
//                   Sign up
//                 </button>
//               )}
//             </div>
//             <div className="redirectToLogin">
//               <p className="text-sm">
//                 Already have an Account? click here to{" "}
//                 <Link
//                   className="font-bold bg-gray-200 p-1.5 rounded-sm"
//                   to="/Login"
//                 >
//                   login
//                 </Link>
//               </p>
//             </div>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Register;
