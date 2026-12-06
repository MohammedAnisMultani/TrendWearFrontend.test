import { Link, Navigate, useNavigate } from "react-router-dom";
import "../Styles/Login.css";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { API_URL } from "../lib/api";
import { img } from "../lib/img";
import { ArrowRight, Eye, EyeOff, KeyRound, Loader2, ShieldCheck, Shirt, Sparkles, User } from "lucide-react";

const Login = () => {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [disabled, setDisabled] = useState(false);
  const [isLoadingLoginBtn, setIsLoadingLoginBtn] = useState(false);
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setDisabled(true);
    setIsLoadingLoginBtn(true);
    try {
      let res = await axios.post(
        `${API_URL}/login-form`,
        { usernameOrEmail, password },
        { withCredentials: true },
      );
      console.log(res.data);
      navigate("/");
      toast.success("Login successfully");
    } catch (error) {
      console.log(error, "error");
      toast.error("Login failed");
    } finally {
      setDisabled(false);
      setIsLoadingLoginBtn(false);
    }
  };

  return (
    <>
      {/* Trendwear */}
    <main className="min-h-screen bg-ivory px-4 py-6 lg:px-8 lg:py-10 bg-linear-to-tr from-ivory to-forest">

    <div className="mx-auto max-w-5xl">
      {/* logo and back to home */}
      <header className="mb-5 flex items-center justify-between">
        <Link to='/' className="flex items-center text-mist font-bold text-2xl gap-2">
          <Shirt size={26}/>
          Trendz <span className="text-accent">Wear</span>
        </Link>
        <Link to='/' className="text-sm text-mist hover:text-accent">
        ← Back to home
        </Link>
      </header>

    {/* Continer */}
    <section className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-2xl lg:grid-cols-2 h-5xl">
      <aside className="relative hidden lg:block">
        <img src={img('login', 900)} alt="TrendzWear Login" className="absolute h-full w-full object-fit" />

        <div className="absolute inset-0 bg-linear-to-t from-forest/80 to-transparent">
          <div className="absolute bottom-5 left-5 flex flex-wrap gap-2">
            <span className="flex item-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-sm font-semibold text-forest">
                <ShieldCheck size={18}/> Secure checkout
            </span>
             <span className="flex item-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-sm font-semibold text-forest">
                <Sparkles size={18}/> AI Stylist picks
             </span>
          </div>
        </div>
      </aside>

    {/* Right: FORM */}
    <div className="p-6 sm:p-10 lg:p-12">
    <span className="bg-mist px-3.5 py-1.5 text-sm font-semibold text-forest rounded-full">Welcome back</span>
    <h1 className="pt-4 mt-4 font-display text-4xl font-bold sm:text-5xl">
      Good to see <span className="text-gold">you again</span>
    </h1>
    <p
    className="text-muted mt-2"
    >Log in to see your cart and orders.</p>

    <form onSubmit={handleLogin} 
    className="mt-7 flex flex-col gap-4"
    >
      <label htmlFor="">
        Username or Email

        <span className="mt-1.5 h-14 gap-2.5 flex items-center border-2 rounded-2xl border-line bg-ivory px-4 font-normal text-muted focus-within:border-forest focus-within:bg-white">
          <User size={20}/>
          <input 
          type="text"
          automcomplete='username'
          value={usernameOrEmail}
          onChange={(e)=>setUsernameOrEmail(e.target.value)}
          placeholder="Enter your username or email"
          required
          className="min-w-0 flex-1 bg-transparent text-ink outline-none"
          />
          </span>
      </label>

      <label className="text-sm font-semibold">
              Password
              <span className="mt-1.5 flex h-14 items-center gap-2.5 rounded-2xl border-2 border-line bg-ivory px-4 font-normal text-muted focus-within:border-forest focus-within:bg-white">
                <KeyRound size={20}/>
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="min-w-0 flex-1 bg-transparent text-ink outline-none"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </span>
            </label>
             <button
              type="submit"
              disabled={disabled}
              className="flex h-14 items-center justify-center gap-2 rounded-full bg-forest font-semibold text-white shadow-lg transition hover:bg-forest-soft active:scale-95 disabled:opacity-70"
            >
              {isLoadingLoginBtn ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <>Login <ArrowRight size={18} /></>
              )}
            </button>
    </form>
               <p className="mt-6 text-center text-muted">
            New here?{" "}
            <Link to="/Register" className="border-b-2 border-accent font-semibold text-forest">
              Create an account
            </Link>
          </p>
    </div>

    </section>

    </div>
    </main>
    </>
  );
};

export default Login;

// ________________________________________________________
{
  /* <div className='login-outer-container'>
    <h1 className='login-heading'>Login</h1>
    <div className='login-mid-container'> 
    <div className='login-img-container'><img className='login-img' src="./Images/login.png" alt="" /></div>
    <form onSubmit={handleLogin}>
       <span className='login-label'>
         <label htmlFor="usernameOrEmail">Username or Email</label>
        <input value={usernameOrEmail} onChange={(e) => setUsernameOrEmail(e.target.value)} type="text" name="usernameOrEmail" placeholder="Enter your username or Email" />
       </span>
      <span className='login-label'>
          <label htmlFor="password">Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" name="password" placeholder="Enter your password" />
      </span>
        <span className='login-btn'><button  disabled={disabled} type="submit">Login</button></span>
        <div className='redirectToRegister'>
            <p>Don't have an Account? click here to <Link to='/Register'>SignUp</Link></p>
        </div>
    </form>

</div>
</div> */
}

{
  /* ----------- */



}

// ________________________________

// THIS WAS OLD CODE WHICH COMES UNDER RETURN:
//  <div className="login-outer-container">
//         <h1 className="bg-green-800 text-green-100 md:w-full h-15 text-center flex items-center justify-center text-3xl !font-extrabold w-full !pr-0 !mr-0">
//           Login
//         </h1>
//         <div className="md:flex md:flex-row w-fit  items-center gap-4 bg-gray-300 p-2 rounded-2xl sm:flex flex-col !items-center">
//           <div className="login-img-container !flex justify-center">
//             <img
//               className="login-img md:rounded-2xl rounded-t-2xl"
//               src={img('login')}
//               alt=""
//             />
//           </div>
//           <form
//             onSubmit={handleLogin}
//             className="login-form rounded-b-xl md:rounded-xl !bg-amber-50 !text-green-800 shadow-2xl !border-none !w-75"
//           >
//             <span className="login-label">
//               <label htmlFor="usernameOrEmail">Username or Email</label>
//               <input
//                 className="border-2 border-gray-300 rounded-md pl-2 !text-sm"
//                 value={usernameOrEmail}
//                 onChange={(e) => setUsernameOrEmail(e.target.value)}
//                 type="text"
//                 name="usernameOrEmail"
//                 placeholder="Enter your username or Email"
//               />
//             </span>
//             <span className="login-label">
//               <label htmlFor="password">Password</label>
//               <input
//                 className="border-2 border-gray-300 rounded-md pl-2 !text-sm"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 type="password"
//                 name="password"
//                 placeholder="Enter your password"
//               />
//             </span>
//             <span className="text-center">
//               {
//                 isLoadingLoginBtn ? 
//                 <span className="material-symbols-outlined !text-base animate-spin">
//                             progress_activity
//                           </span>
//                 :
//                 <button
//                 disabled={disabled}
//                 className="!bg-green-900 !text-green-100 w-full h-8 rounded-md font-bold"
//                 type="submit"
//               >
//                 Login
//               </button>
//               }
//             </span>
//             <div className="redirectToRegister">
//               <p className="text-sm">
//                 Don't have an Account? click here to{" "}
//                 <Link
//                   to="/Register"
//                   className="bg-gray-200 font-bold text-xs p-1 rounded-md"
//                 >
//                   SignUp
//                 </Link>
//               </p>
//             </div>
//           </form>
//         </div>
//       </div>