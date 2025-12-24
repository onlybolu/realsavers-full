import React, { useState } from "react";
import { FaEye, FaEyeSlash, FaKey, FaUser } from "react-icons/fa";
import { MdMail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Base_url } from "../../api/baseurl";

const Register = () => {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const {password} = formData;

    if(password.length < 6 ){
        setError("Password must be at least 6 characters long");
      return;
    }
    else{
    setLoading(true);
    try {
        const response = await axios.post(
          `${Base_url}/auth/register`,
          formData,
          {
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          }
        );
      if (response.status === 201) {
        console.log("Registration successful");
        setLoading(false);
        navigate("/login");
      }
       else {
        console.error("Registration failed");
        setLoading(false)
      }
    } catch (error) {
      console.error("Registration failed:", error);
      setLoading(false);
      setError(error.response.data.message);
    }
}
  };

  return (
    <section className="h-screen w-full flex">
      {/* color div */}
      <div className=" hidden md:block w-1/3 h-full bg-orange-500  "></div>
      {/* form div */}
      <div className="md:px-12 px-6 md:pt-15 pt-12 w-full">
        <h2 className="text-3xl font-semibold">Welcome to Realsavers</h2>
        <p className="text-gray-700 text-sm mt-2">
          Where savings meets the future
        </p>
        <form onSubmit={handleSubmit}>
          <div className="my-6 flex flex-col gap-4">
            <label htmlFor="username">Fullname</label>
            <div className="flex items-center bg-gray-100 gap-2 rounded-lg p-4 focus:ring-2 ring-orange-500">
              <FaUser color="gray" />
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="outline-0 w-full"
                placeholder="Enter your name"
                required
              />
            </div>
          </div>
          <div className="my-6 flex flex-col gap-4">
            <label htmlFor="username">Email</label>
            <div className="flex items-center bg-gray-100 gap-2 rounded-lg p-4 focus:ring-2 ring-orange-500">
              <MdMail color="gray" />
              <input
                type="email"
                id="email"
                name="email"
                className="outline-0 w-full"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="Enter your email"
                required
              />
            </div>
          </div>
          <div className="my-6 flex flex-col gap-4">
            <label htmlFor="username">Password</label>
            <div className="flex items-center bg-gray-100 gap-2 rounded-lg p-4 focus:ring-2 ring-orange-500">
              <FaKey color="gray" />
              <div className="w-full flex">
                <input
                  type={visible ? "text" : "password"}
                  id="password"
                  name="password"
                  className="outline-0 w-full"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="Enter your password"
                  required
                />
              </div>
              {visible ? (
                <FaEye
                  color="gray"
                  className="cursor-pointer"
                  onClick={() => setVisible(false)}
                />
              ) : (
                <FaEyeSlash
                  color="gray"
                  className="cursor-pointer"
                  onClick={() => setVisible(true)}
                />
              )}
            </div>
          </div>
          <p>
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </p>
          <div>
            <button className="bg-orange-500 flex items-center justify-center cursor-pointer hover:bg-orange-600 text-white w-full py-4 rounded-lg mt-6">
              {loading ? (
                <div className="animate-spin border-t-3 border-t-white border-b border-b-white h-6 w-6 rounded-full"></div>
              ) : (
                "Register"
              )}
            </button>
          </div>
        </form>
        <p className="mt-6 text-sm text-center">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-orange-500 hover:underline hover:text-orange-600"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Register;
