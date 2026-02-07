  import { useContext, useEffect, useState } from "react";
  import { ShopContext } from "../context/ShopContext";
  import axios from "axios";
  import validator from "validator";
  import { toast } from "react-toastify";
  import { useParams } from "react-router-dom";

  function Login() {
    const [currentState, setCurrentState] = useState("Login");
    const { setToken, navigate, backend_url } = useContext(ShopContext);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { mode } = useParams();

    // ==========================
    // BLOCK LOGIN PAGE IF TOKEN EXISTS
    // ==========================
    useEffect(() => {
      const token = localStorage.getItem("token");
      if (token) {
        navigate("/", { replace: true });
      }
    }, [navigate]);

    useEffect(() => {
      if (mode === "0") {
        setCurrentState("Sign Up");
      } else {
        setCurrentState("Login");
      }
    }, [mode]);

    // ==========================
    // COMMON VALIDATION
    // ==========================
    const validateEmailAndPassword = () => {
      if (!validator.isEmail(email)) {
        toast.error("Please enter a valid email address");
        return false;
      }

      if (password.includes(" ")) {
        toast.error("Password must not contain spaces");
        return false;
      }

      if (password.length < 8) {
        toast.error("Password must be at least 8 characters long");
        return false;
      }

      return true;
    };

    const resetForm = () => {
      setName("");
      setEmail("");
      setPassword("");
    };

    // ==========================
    // SUBMIT HANDLER
    // ==========================
    const onSubmitHandler = async (e) => {
      e.preventDefault();

      try {
        // ===== SIGN UP =====
        if (currentState === "Sign Up") {
          if (!name.trim()) {
            return toast.error("Name is required");
          }

          if (!validateEmailAndPassword()) return;

          const res = await axios.post(`${backend_url}/api/user/register`, {
            name,
            email,
            password,
          });

          if (!res.data.success) {
            return toast.error(res.data.message);
          }

          toast.success("Account created successfully. Please login.");
          resetForm();
          setCurrentState("Login");
        }

        // ===== LOGIN =====
        else {
          if (!validateEmailAndPassword()) return;

          const res = await axios.post(`${backend_url}/api/user/login`, {
            email,
            password,
          });

          if (!res.data.success || !res.data.token) {
            return toast.error(res.data.message || "Login failed");
          }

          const token = res.data.token;

          // SAVE TOKEN
          localStorage.setItem("token", token);
          console.log(token);

          setToken(token);

          // toast.success("Login successful", { autoClose: 1000 });
          navigate("/", { replace: true });
        }
      } catch (error) {
        console.log("LOGIN ERROR:", error);
        console.log("RESPONSE:", error.response);

        toast.error(
          error.response?.data?.message ||
            error.message ||
            "Something went wrong. Please try again."
        );
      }
    };

    return (
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
      >
        <div className="inline-flex items-center gap-2 mb-2 mt-10">
          <p className="prata-regular text-3xl">{currentState}</p>
          <hr className="border-none h-[1.5] w-8 bg-gray-800" />
        </div>

        {currentState === "Sign Up" && (
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-800"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          type="email"
          className="w-full px-3 py-2 border border-gray-800"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full px-3 py-2 border border-gray-800"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="w-full flex justify-between text-sm mt-[-8px]">
          {currentState === "Login" && (
            <p className="cursor-pointer">Forgot your password?</p>
          )}

          {currentState === "Sign Up" ? (
            <p
              onClick={() => {
                resetForm();
                setCurrentState("Login");
              }}
              className="cursor-pointer"
            >
              Already have an account? Login Here
            </p>
          ) : (
            <p
              onClick={() => {
                resetForm();
                setCurrentState("Sign Up");
              }}
              className="cursor-pointer"
            >
              Create Account
            </p>
          )}
        </div>

        <button className="bg-black text-white text-sm px-8 py-2 mt-4 font-light cursor-pointer">
          {currentState === "Sign Up" ? "Sign Up" : "Login"}
        </button>
      </form>
    );
  }

  export default Login;
