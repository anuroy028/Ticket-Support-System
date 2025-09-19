import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquarePlus } from "@fortawesome/free-solid-svg-icons";
import { faGrip } from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/rounded_logo.svg";
import { useTicket } from "./TicketProvider";
import { ulid } from "ulid";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  const showToastMessage = () => {
    toast.success("your ticket is created !", {
      position: "top-right",
    });
  };
  const [ModalOpen, setModalOpen] = useState(false);
  const { addTicket } = useTicket();
  const [formData, setformData] = useState({
    title: "",
    priority: "",
    description: "",
    id: ulid(),
    createDate: new Date().toLocaleDateString("en-GB"),
    status: "open",
    comments: [],
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value } = e.target;
    setformData({
      ...formData,
      [id]: value,
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "title is required";
    if (!formData.priority.trim()) newErrors.priority = "set the priority";
    if (!formData.description.trim())
      newErrors.description = "give a sort description";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setErrors(errors);
    } else {
      showToastMessage();
      addTicket(formData);
      setformData({
        title: "",
        priority: "",
        description: "",
        id: ulid(),
        createDate: new Date().toLocaleDateString("en-GB"),
        status: "open",
        comments: [],
      });
      setErrors({});
    }
  };

  return (
    <div className="px-0 md:px-4 mt-2 sticky z-10 top-0">
      <div className="flex flex-col md:flex-row  justify-between items-center w-full h-[30%] bg-blue-500 shadow-xl/20 border-b-2 rounded-md p-2 md:p-2">
        <div className="flex items-center justify-between gap-2 w-full p-2 md:p-2 flex-nowrap">
          <div className="font-bold text-white text-lg md:text-3xl font-roboto flex-shrink-0">
            SupportSphere
          </div>

          <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
            <NavLink
              onClick={() => setModalOpen(true)}
              className={({ isActive }) =>
                `group flex flex-col cursor-pointer items-center justify-center  rounded-md w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 p-1 ${
                  isActive ? "hover:bg-blue-600 focus:bg-gray-700" : ""
                } hover:active:scale-95 transition-all duration-150 hover:shadow-md active:shadow-inner`
              }
              type="button"
            >
              <FontAwesomeIcon
                icon={faSquarePlus}
                className="text-sm sm:text-base md:text-xl text-white"
              />
              <div className="hidden group-hover:block  bg-gray-800 text-white text-xs p-1 rounded mt-22 absolute">
                create ticket
              </div>
            </NavLink>

            <NavLink
              to="/"
              className={({ isActive }) =>
                `group flex flex-col cursor-pointer items-center justify-center rounded-md w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 p-1 ${
                  isActive ? "hover:bg-gray-700 bg-gray-700" : ""
                } hover:active:scale-95 transition-all duration-150 hover:shadow-md active:shadow-inner`
              }
              type="button"
            >
              <FontAwesomeIcon
                icon={faGrip}
                className="text-sm sm:text-base md:text-xl text-white"
              />
              <div className="hidden group-hover:block  bg-gray-800 text-white text-xs p-1 rounded mt-22 absolute">
                Dashboard
              </div>
            </NavLink>
          </div>

          <div className="flex-shrink-0">
            <img
              src={logo}
              alt="my-logo"
              className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14"
            />
          </div>
        </div>

        <div>
          {ModalOpen && (
            <div
              tabIndex="-1"
              aria-hidden="true"
              className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 w-full h-screen flex justify-center items-center shadow-xl/30"
            >
              <div className="relative p-4 w-full max-w-md max-h-full">
                <div className="relative bg-white rounded-lg shadow-xl/60">
                  <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600 border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 ">
                      Need Help? Submit a Ticket
                    </h3>
                    <button
                      type="button"
                      className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                      onClick={() => setModalOpen(false)}
                    >
                      <svg
                        className="w-3 h-3"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 14 14"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                        />
                      </svg>
                      <span className="sr-only">Close modal</span>
                    </button>
                  </div>

                  <form className="p-4 md:p-5" onSubmit={handleSubmit}>
                    <div className="grid gap-4 mb-4 grid-cols-2">
                      <div className="col-span-2">
                        <label
                          htmlFor="title"
                          className="block mb-2 text-sm font-medium text-gray-900 "
                        >
                          Title
                        </label>
                        <input
                          type="text"
                          name="name"
                          id="title"
                          maxLength={50}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-300 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Enter a short title"
                          required=""
                          value={formData.title}
                          onChange={handleChange}
                        />
                        <div className="flex justify-end mt-2 font-roboto text-sm">
                          {formData.title.length}/50
                        </div>
                        {errors.title && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.title}
                          </p>
                        )}
                      </div>

                      <div className="col-span-2 sm:col-span-1">
                        <label
                          htmlFor="priority"
                          className="block mb-2 text-sm font-medium text-gray-900 "
                        >
                          Priority
                        </label>
                        <select
                          id="priority"
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          value={formData.priority}
                          onChange={handleChange}
                        >
                          <option defaultValue="priority">
                            Select Priority
                          </option>
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                        {errors.priority && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.priority}
                          </p>
                        )}
                      </div>

                      <div className="col-span-2">
                        <label
                          htmlFor="description"
                          className="block mb-2 text-sm font-medium text-gray-900 "
                        >
                          Give Some Description
                        </label>
                        <textarea
                          id="description"
                          rows="4"
                          className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-300 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                          placeholder="Write the description of your request"
                          value={formData.description}
                          onChange={handleChange}
                        ></textarea>
                        {errors.description && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="text-white inline-flex justify-center items-center cursor-pointer bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 w-full"
                    >
                      Submit a New Ticket
                    </button>
                    <ToastContainer />
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
