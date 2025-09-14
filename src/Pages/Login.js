import React from "react";
import { ToastContainer, toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";

function Login({ setUser }) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post("http://localhost:5000/api/user/login", {
        loginInput: data.loginInput,
        password: data.password,
      });

      const { token, user } = response.data;

      // Save JWT & user in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("userId", user._id);

      setUser(user);

      navigate("/tasks");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
      console.error(error);
    }
  };

  const handleSignupRedirect = (e) => {
    e.preventDefault();
    navigate("/register");
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="login-wrapper">
        <div className="login-card">
          <h2>Welcome Back</h2>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            
            <div className="form-group">
              <label>Email or Username</label>
              <input
                type="text"
                placeholder="Enter your email or username"
                {...register("loginInput", {
                  required: "Email or username is required",
                })}
              />
              {errors.loginInput && (
                <p className="error">{errors.loginInput.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && (
                <p className="error">{errors.password.message}</p>
              )}
            </div>

            <button type="submit" className="btn-submit">
              Login
            </button>

            <p className="redirect-text">
              Don’t have an account?{" "}
              <a href="#" onClick={handleSignupRedirect}>
                Register Now
              </a>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
