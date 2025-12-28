import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdEmail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import { useContext, useRef, useState, useEffect } from "react";
import { AuthContext } from "../../contexts/AuthContext.jsx";
import { UserContext } from "../../contexts/UserContext.jsx";
import gsap from "gsap";
import { isInvalidEmail, isInvalidUsername, isInvalidPassword } from "../../utils/validator.js";
import { GoAlertFill } from "react-icons/go";
import { IoEye, IoEyeOff } from "react-icons/io5";
import backendUrl from "../../utils/backendUrl.js";

const SignupPage = () => {
  const parentDiv = useRef();
  const { isOnline } = useContext(UserContext);
  const { authUser, authDispatch } = useContext(AuthContext);
  const [signupInfo, setSignupInfo] = useState({ username: null, fullname: null, email: null, password: null });
  const [errorMsg, setErrorMsg] = useState({ username: null, fullname: null, email: null, password: null });
  const [disableSignup, setDisableSignup] = useState(true);
  const [showPass, setShowPass] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    gsap.from(parentDiv.current, {
      duration: 1,
      opacity: 0,
      scale: 0.98,
      ease: "power3.out",
    });
  }, []);

  useEffect(() => {
    setDisableSignup(Object.values(signupInfo).some((el) => !el) || Object.values(errorMsg).some((el) => el));
  }, [signupInfo, errorMsg]);

  const {
    data,
    mutate: signup,
    isPending,
  } = useMutation({
    mutationFn: async (newUserData) => {
      try {
        const res = await fetch(`${backendUrl}/auth/signup`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUserData),
          credentials: "include",
        });
        if (!res.ok) throw new Error((await res.json())?.error);
        return await res.json();
      } catch (error) {
        throw error;
      }
    },
    onSuccess: (data) => {
      authDispatch({ type: "signup", payload: data });
      navigate("/auth/signup/verify-email", { state: { allowed: true } });
    },
    onError: (error) => toast.error(error.message, { style: { maxWidth: 600 } }),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isOnline) return toast.error("No connection");
    if (disableSignup) return toast.error("Invalid data");
    signup(signupInfo);
  };

  const validateInput = (e) => {
    const key = e.target.name;
    const val = e.target.value?.trim();
    let errMsg;
    if (key === "username") errMsg = isInvalidUsername(val);
    else if (key === "password") errMsg = isInvalidPassword(val);
    else if (key === "email") errMsg = isInvalidEmail(val);
    setSignupInfo((prev) => ({ ...prev, [key]: val || null }));
    setErrorMsg((prev) => ({ ...prev, [key]: errMsg || null }));
  };

  return (
    <div className="w-full h-dvh flex justify-center items-center text-2xl" ref={parentDiv}>
      <form onSubmit={handleSubmit} className="flex w-[400px] flex-col justify-center items-center gap-y-5">
        <img src={logo} alt="Logo" className="w-[150px]" />
        <h1 className="text-5xl my-5">Linkverse</h1>
        <div className="input outline-none rounded-full w-sm h-max text-xl px-4 py-3">
          <FaUser />
          <input type="text" name="username" placeholder="Username" onChange={validateInput} className="size-full" />
        </div>
        <ErrorMsgBar errorMsg={errorMsg?.username} />
        <div className="input rounded-full outline-none w-sm h-max text-xl px-4 py-3">
          <FaUser />
          <input type="text" name="fullname" id="" placeholder="Fullname" onChange={validateInput} className="size-full" />
        </div>
        <div className="input rounded-full outline-none w-sm h-max text-xl px-4 py-3">
          <MdEmail />
          <input type="email" name="email" placeholder="Email" onChange={validateInput} className="size-full" />
        </div>
        <ErrorMsgBar errorMsg={errorMsg?.email} />
        <div className="input rounded-full outline-none w-sm h-max text-xl px-4 py-3">
          <RiLockPasswordFill />
          <input type={showPass ? "text" : "password"} name="password" placeholder="Password" onChange={validateInput} className="size-full" />
          <span className="-ml-1" onClick={() => setShowPass((prev) => !prev)}>
            {signupInfo?.password && (showPass ? <IoEyeOff className="cursor-pointer" /> : <IoEye className="cursor-pointer" />)}
          </span>
        </div>
        <ErrorMsgBar errorMsg={errorMsg?.password} />
        <button className="btn btn-primary outline-none h-max text-xl px-5 py-2.5 my-2 font-medium tracking-wide disabled:opacity-50 disabled:cursor-not-allowed" type="submit" disabled={disableSignup || isPending}>
          {isPending ? <span className="loading loading-dots loading-lg"></span> : "Signup"}
        </button>
        <p className="text-lg -my-2.5">
          Already have an account?{" "}
          <Link to="/auth/login" className="text-blue-400">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignupPage;

const ErrorMsgBar = ({ errorMsg }) => {
  return (
    errorMsg && (
      <div className="text-sm text-red-400 self-start">
        <p className="ms-5 flex gap-2">
          <GoAlertFill className="mt-0.5" />
          {errorMsg}
        </p>
      </div>
    )
  );
};
