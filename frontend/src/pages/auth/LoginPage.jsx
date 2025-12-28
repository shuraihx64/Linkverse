import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdEmail } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import { useContext, useRef, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext.jsx";
import { useEffect } from "react";
import { UserContext } from "../../contexts/UserContext";
import gsap from "gsap";
import backendUrl from "../../utils/backendUrl";
import { IoEye, IoEyeOff } from "react-icons/io5";

const LoginPage = () => {
  const parentDiv = useRef();
  const [loginInfo, setLoginInfo] = useState({ username: null, password: null });
  const { isOnline } = useContext(UserContext);
  const navigate = useNavigate();
  const { authUser, authDispatch } = useContext(AuthContext);
  const [disableLogin, setDisableLogin] = useState(true);
  const [showPass, setShowPass] = useState(false);

  const { mutate: login, isPending } = useMutation({
    mutationFn: async (userData) => {
      const res = await fetch(`${backendUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
        credentials: "include",
      });
      if (!res.ok) throw new Error((await res.json())?.error);
      return await res.json();
    },
    onSuccess: (data) => {
      authDispatch({ type: "login", payload: data });
      navigate("/", { replace: true, state: { from: "LoginPage" } });
    },
    onError: (error) => toast.error(error.message, { style: { maxWidth: "600px" } }),
  });

  // useEffect(() => {
  //   if (authUser?.username) {
  //     toast.success(`Loggin in. Welcome back ${authUser?.username}`);
  //     console.log("hwy");
  //   }
  // }, [authUser]);

  useEffect(() => {
    gsap.from(parentDiv.current, {
      duration: 1,
      opacity: 0,
      scale: 0.98,
      ease: "power3.out",
    });
  }, []);

  useEffect(() => {
    setDisableLogin(Object.values(loginInfo).some((el) => !el));
  }, [loginInfo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isOnline) return toast.error("No connection");
    if (disableLogin) return toast.error("Invalid data");
    login(loginInfo);
  };

  const handleChange = (e) => setLoginInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <div className="w-full h-dvh flex justify-center items-center text-2xl" ref={parentDiv}>
      <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center gap-y-5 max-w-[350px]" noValidate>
        <img src={logo} alt="Logo" className="w-[150px]" />
        <h1 className="text-5xl my-5">Linkverse</h1>
        <div className="input outline-none rounded-full w-sm h-max text-xl px-4 py-3">
          <FaUser />
          <input type="text" name="username" placeholder="Username" className="size-full" onChange={handleChange} />
        </div>
        <div className="input rounded-full outline-none w-sm h-max text-xl px-4 py-3">
          <RiLockPasswordFill />
          <input type={showPass ? "text" : "password"} name="password" placeholder="Password" className="size-full" onChange={handleChange} />
          <span className="-ml-1" onClick={() => setShowPass((prev) => !prev)}>
            {loginInfo?.password && (showPass ? <IoEyeOff className="cursor-pointer" /> : <IoEye className="cursor-pointer" />)}
          </span>
        </div>
        <button className="btn btn-primary rounded-full outline-none h-max text-xl px-5 py-2.5 my-2 font-medium tracking-wide disabled:opacity-50 disabled:cursor-not-allowed" type="submit" disabled={disableLogin || isPending}>
          {isPending ? <span className="loading loading-dots loading-lg"></span> : "Login"}
        </button>
        <p className="text-lg -my-2.5">
          New to Linkverse?{" "}
          <Link to="/auth/signup" className="text-blue-400">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
