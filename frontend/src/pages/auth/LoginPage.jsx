import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdEmail } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import { useContext, useRef, useState } from "react";
import { AuthContext } from "../../contexts/authContext";
import { useEffect } from "react";
import { UserContext } from "../../contexts/UserContext";
import gsap from "gsap";

const LoginPage = () => {
  const parentDiv = useRef();
  const [loginInfo, setLoginInfo] = useState({ username: "", password: "" });
  const { isOnline } = useContext(UserContext);
  const navigate = useNavigate();
  const { authUser, authDispatch } = useContext(AuthContext);

  const { mutate, isLoading } = useMutation({
    mutationFn: async (userData) => {
      const res = await fetch("http://localhost:5000/auth/login", {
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isOnline) return toast.error("No connection");
    const formData = new FormData(e.target).entries();
    mutate(Object.fromEntries(formData));
  };

  return (
    <div className="w-full h-dvh flex justify-center items-center text-2xl" ref={parentDiv}>
      <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center gap-y-5 max-w-[350px]" noValidate>
        <img src={logo} alt="Logo" className="w-[150px]" />
        <h1 className="text-5xl my-5">Linkverse</h1>
        <div className="input outline-none rounded-full w-sm h-max text-xl px-4 py-3">
          <FaUser />
          <input type="text" name="username" placeholder="Username" required className="size-full" />
        </div>
        <div className="input rounded-full outline-none w-sm h-max text-xl px-4 py-3">
          <RiLockPasswordFill />
          <input type="password" name="password" placeholder="Password" title="Must be more than 8 characters, including number, lowercase letter, uppercase letter." required className="size-full" />
        </div>
        <button className="btn btn-primary rounded-full outline-none h-max text-xl px-5 py-2.5 my-2 font-medium tracking-wide" type="submit">
          {isLoading ? <span className="loading loading-dots loading-lg"></span> : "Login"}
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
