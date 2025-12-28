import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useContext } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext.jsx";
import backendUrl from "../../utils/backendUrl.js";

const VerifyEmailPage = () => {
  const { authUser } = useContext(AuthContext);
  const { state } = useLocation();
  const navigate = useNavigate();

  //requesting verification link
  const {
    mutate: sendMail,
    isPending,
    isSuccess: isEmailSent,
  } = useMutation({
    mutationFn: async (userData) => {
      try {
        const res = await fetch(`${backendUrl}/auth/signup/send-verify-email`, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userData),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error);
        return await json.message;
      } catch (error) {
        throw error;
      }
    },
    onSuccess: () => {
      toast.success("Verification email has been sent");
    },
    onError: () => {
      toast.error("Failed to send. Please retry");
    },
  });

  // verifying verification link
  const { data } = useQuery({
    queryKey: ["token-verification", authUser?.userId],
    queryFn: async () => {
      const res = await fetch(`${backendUrl}/auth/signup/verify/${authUser?.userId}`, {
        method: "GET",
        credentials: "include",
      });

      if (!res.status === 200) return { verified: false, status: res.status };
      if (res.status === 200) return await res.json();
      return { verified: false };
    },
    refetchInterval: (data) => (data.verified ? false : 2500),
    onSuccess: (data) => {
      if (data.verified) navigate("/", { replace: true, state: { from: "SignupPage" } });
    },
    onError: (error) => toast.error(error?.message),
    enabled: isEmailSent,
    retry: 0,
    refetchIntervalInBackground: true,
  });

  useEffect(() => {
    if (data?.verified) navigate("/");
  }, [data]);

  useEffect(() => {
    if (!state?.allowed) {
      navigate("/auth/signup", { replace: true });
    }
  }, [state, navigate]);

  return isEmailSent ? (
    <div className="flex flex-col h-dvh text-center items-center justify-center mx-7">
      <p className="text-3xl leading-10">A verification link has been sent to {authUser?.email || "your email"}</p>
      <p className="text-xl leading-10">Please click on that link to verify your email.</p>
      <p>Didn't receive any email? Check spam folder.</p>
      <p className="mt-5">
        <span className="loading loading-ring loading-lg"></span>
        &nbsp;Waiting for user to verify
      </p>
    </div>
  ) : (
    <div className="flex flex-col h-dvh text-center items-center justify-center mx-7">
      <p className="text-6xl mb-5">Hey, {authUser?.username || "User"}</p>
      <p className="text-2xl mb-10">Welcome to Linkverse</p>
      <p className="text-lg leading-10">Click the button below to send a verification link to {authUser?.email || "your email"}</p>
      <button className="btn btn-primary mt-5 text-lg px-6 py-5.5 font-normal" disabled={isLoading} onClick={() => sendMail({ email: authUser?.email || "" })}>
        {isPending ? <span className="loading loading-dots loading-lg"></span> : "Send verification link"}
      </button>
    </div>
  );
};

export default VerifyEmailPage;
