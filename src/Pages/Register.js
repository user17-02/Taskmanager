import React from "react";
import { ToastContainer, toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";


function Signup() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();
  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      const payload = {
        username: data.username.trim(),
        email: data.email.trim().toLowerCase(),
        password: data.password
      };

      const response = await axios.post(
        "http://localhost:5000/api/user/register",
        payload
      );

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("userId", user._id);
      localStorage.setItem("user", JSON.stringify(user));

      toast.success("Registration successful!");
      reset();
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
      console.error("Signup error:", error);
    }
  };

  const handleLoginRedirect = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="signup-wrapper">
        <div className="signup-card">
          <h2>Create an Account</h2>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            
            {/* Username */}
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                {...register("username", {
                  required: "Username is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._]{3,20}$/,
                    message: "3–20 chars, letters/numbers only",
                  },
                })}
              />
              {errors.username && (
                <p className="error">{errors.username.message}</p>
              )}
            </div>

            {/* Email */}
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" },
                })}
              />
              {errors.email && <p className="error">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "Min 6 chars" },
                  maxLength: { value: 12, message: "Max 12 chars" },
                })}
              />
              {errors.password && (
                <p className="error">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm password"
                {...register("confirmpassword", {
                  required: "Confirm password is required",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
              />
              {errors.confirmpassword && (
                <p className="error">{errors.confirmpassword.message}</p>
              )}
            </div>

            <button type="submit" className="btn-submit">
              Register
            </button>

            <p className="redirect-text">
              Already have an account?{" "}
              <a href="#" onClick={handleLoginRedirect}>
                Login Now
              </a>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}

export default Signup;
