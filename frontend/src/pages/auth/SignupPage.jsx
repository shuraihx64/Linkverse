import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdEmail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import { useContext, useState } from "react";
import { AuthContext } from "../../contexts/authContext";
import { UserContext } from "../../contexts/UserContext";

const SignupPage = () => {
  const { isOnline } = useContext(UserContext);
  const { authUser, authDispatch } = useContext(AuthContext);
  const [userInfo, setUserInfo] = useState({ username: "", fullname: "", email: "", password: "" });
  const navigate = useNavigate();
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
    mutate(userInfo);
  };

  const handleChange = (e) => setUserInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <div className="w-full h-dvh flex justify-center items-center text-2xl">
      <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center gap-y-5">
        <img src={logo} alt="Logo" className="w-[150px]" />
        <h1 className="text-5xl my-5">Linkverse</h1>
        <div className="input outline-none rounded-full w-sm h-max text-xl px-4 py-3">
          <FaUser />
          <input type="text" name="username" value={userInfo.username} placeholder="username" required onChange={handleChange} className="size-full" />
        </div>
        <div className="input rounded-full outline-none w-sm h-max text-xl px-4 py-3">
          <FaUser />
          <input type="text" name="fullname" value={userInfo.fullname} id="" placeholder="fullname" required onChange={handleChange} className="size-full" />
        </div>
        <div className="input rounded-full outline-none w-sm h-max text-xl px-4 py-3">
          <MdEmail />
          <input type="email" name="email" value={userInfo.email} placeholder="email" required onChange={handleChange} className="size-full" />
        </div>
        <div className="input rounded-full outline-none w-sm h-max text-xl px-4 py-3">
          <RiLockPasswordFill />
          <input type="password" name="password" value={userInfo.password} placeholder="password" title="Must be more than 8 characters, including number, lowercase letter, uppercase letter" required onChange={handleChange} className="size-full" />
        </div>
        <button className="btn btn-primary outline-none h-max text-xl px-5 py-2.5 my-2 font-medium tracking-wide" type="submit">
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
