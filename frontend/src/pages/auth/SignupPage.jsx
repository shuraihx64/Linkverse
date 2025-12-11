import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdEmail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import { useContext, useRef, useState, useEffect } from "react";
import { AuthContext } from "../../contexts/authContext";
import { UserContext } from "../../contexts/UserContext";
import gsap from "gsap";
import { isInvalidEmail, isInvalidUsername, isInvalidPassword } from "../../utils/validator";
import { GoAlertFill } from "react-icons/go";

const SignupPage = () => {
  const parentDiv = useRef();
  const { isOnline } = useContext(UserContext);
  const { authUser, authDispatch } = useContext(AuthContext);
  const [signupInfo, setSignupInfo] = useState({ username: null, fullname: null, email: null, password: null });
  const [errorMsg, setErrorMsg] = useState({ username: null, fullname: null, email: null, password: null });
  const [disableSignup, setDisableSignup] = useState(true);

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
    setDisableSignup(Object.values(signupInfo).some((el) => !el) || Object.values(errorMsg).some((el) => !el));
  }, [signupInfo, errorMsg]);

  const { data, mutate, isLoading } = useMutation({
    mutationFn: async (newUserData) => {
      try {
        const res = await fetch("http://localhost:5000/auth/signup", {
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
    mutate(signupInfo);
  };

  const handleChange = (e) => {
    const key = e.target.name;
    const val = e.target.value?.trim();
    if (!val) setErrorMsg((prev) => ({ ...prev, [key]: null }));
    setSignupInfo((prev) => ({ ...prev, [key]: val || null }));
  };

  const validateInput = (e) => {
    const key = e.target.name;
    let errMsg;
    if (key === "username") errMsg = isInvalidUsername(signupInfo?.username);
    else if (key === "password") errMsg = isInvalidPassword(signupInfo?.password);
    else if (key === "email") errMsg = isInvalidEmail(signupInfo?.email);
    setErrorMsg((prev) => ({ ...prev, [e.target.name]: errMsg || null }));
  };

  return (
    <div className="w-full h-dvh flex justify-center items-center text-2xl" ref={parentDiv}>
      <form onSubmit={handleSubmit} className="flex w-[400px] flex-col justify-center items-center gap-y-5">
        <img src={logo} alt="Logo" className="w-[150px]" />
        <h1 className="text-5xl my-5">Linkverse</h1>
        <div className="input outline-none rounded-full w-sm h-max text-xl px-4 py-3">
          <FaUser />
          <input type="text" name="username" placeholder="username" onBlur={validateInput} onChange={handleChange} className="size-full" />
        </div>
        <ErrorMsgBar errorMsg={errorMsg?.username} />
        <div className="input rounded-full outline-none w-sm h-max text-xl px-4 py-3">
          <FaUser />
          <input type="text" name="fullname" id="" placeholder="fullname" onBlur={validateInput} onChange={handleChange} className="size-full" />
        </div>
        <div className="input rounded-full outline-none w-sm h-max text-xl px-4 py-3">
          <MdEmail />
          <input type="email" name="email" placeholder="email" onBlur={validateInput} onChange={handleChange} className="size-full" />
        </div>
        <ErrorMsgBar errorMsg={errorMsg?.email} />
        <div className="input rounded-full outline-none w-sm h-max text-xl px-4 py-3">
          <RiLockPasswordFill />
          <input type="password" name="password" placeholder="password" title="Must be more than 8 characters, including number, lowercase letter, uppercase letter" onBlur={validateInput} onChange={handleChange} className="size-full" />
        </div>
        <ErrorMsgBar errorMsg={errorMsg?.password} />
        <button className="btn btn-primary outline-none h-max text-xl px-5 py-2.5 my-2 font-medium tracking-wide disabled:opacity-50 disabled:cursor-not-allowed" type="submit" disabled={false}>
          {isLoading ? <span className="loading loading-dots loading-lg"></span> : "Signup"}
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
