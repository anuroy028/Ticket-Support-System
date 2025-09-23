import React, { useState } from "react";
import { useTicket } from "./TicketProvider";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { faComment } from "@fortawesome/free-solid-svg-icons";
import { IoMdSearch } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { faBoxOpen } from "@fortawesome/free-solid-svg-icons";
import { faBarsProgress } from "@fortawesome/free-solid-svg-icons";
import { faClipboardList } from "@fortawesome/free-solid-svg-icons";
import { faGaugeHigh } from "@fortawesome/free-solid-svg-icons";

const Dashbord = () => {
  const { tickets, deleteTicket, updateStatus, AddComments } = useTicket();
  const navigate = useNavigate();
  const [Input, setInput] = useState("");
  const [priority, setpriority] = useState("priority");
  const [status, setStatus] = useState("all");
  const [Addcomment, setAddcomment] = useState("");
  const [commentsVisible, setCommentsVisible] = useState(false);
  const [currentTicketId, setCurrentTicketId] = useState(null);

  const selectedTicket = tickets.find((t) => t.id === currentTicketId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Addcomment.trim() === "") return;
    AddComments(selectedTicket.id, Addcomment.trim());
    setAddcomment("");
  };

  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus = status === "all" || ticket.status === status;
    const matchesPriority =
      priority === "priority" || ticket.priority === priority;
    const matchesSearch =
      Input.trim() === "" ||
      ticket.title.toLowerCase().includes(Input.toLowerCase());

    return matchesStatus && matchesPriority && matchesSearch;
  });

  const totalTickets = tickets.length;
  const openTickets = tickets.filter(
    (ticket) => ticket.status === "open"
  ).length;
  const inProgressTickets = tickets.filter(
    (ticket) => ticket.status === "in-progress"
  ).length;
  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === "resolved"
  ).length;

  const highPriority = tickets.filter(
    (ticket) => ticket.priority === "high"
  ).length;

  const mediumPriority = tickets.filter(
    (ticket) => ticket.priority === "medium"
  ).length;

  const lowPriority = tickets.filter(
    (ticket) => ticket.priority === "low"
  ).length;

  return (
    <div className="px-4 mt-4">
      <div className="w-full p-4 my-2 bg-gray-500 rounded-md">
        <div className="flex flex-col lg:flex-row gap-6 w-full">
          <div className="flex-1 bg-gray-300 rounded-md p-4">
            <div className="mb-4">
              <h3 className="text-lg font-medium">Statistics (Of Status)</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4">
              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faBoxOpen}
                  className="bg-red-400 rounded-full p-3 text-red-800 text-xl"
                />
                <p className="text-2xl font-bold text-gray-800">
                  {openTickets}
                </p>
                <div className="flex items-center justify-center gap-2 bg-red-400 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-red-900"></div>
                  <p className="text-sm font-medium">Open</p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faBarsProgress}
                  className="bg-yellow-200 rounded-full p-3 text-yellow-800 text-xl"
                />
                <p className="text-2xl font-bold text-gray-800">
                  {inProgressTickets}
                </p>
                <div className="flex items-center justify-center gap-2 bg-yellow-200 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-yellow-600"></div>
                  <p className="text-sm font-medium">In Progress</p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faClipboardList}
                  className="bg-green-300 rounded-full p-3 text-green-800 text-xl"
                />
                <p className="text-2xl font-bold text-gray-800">
                  {resolvedTickets}
                </p>
                <div className="flex items-center justify-center gap-2 bg-green-300 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-green-800"></div>
                  <p className="text-sm font-medium">Resolved</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-gray-300 rounded-md p-4">
            <div className="mb-4">
              <h3 className="text-lg font-medium">Statistics (Priority)</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4">
              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faGaugeHigh}
                  className="bg-red-400 rounded-full p-3 text-red-800 text-xl"
                />

                <p className="text-2xl font-bold text-gray-800">
                  {highPriority}
                </p>
                <div className="flex items-center justify-center gap-2 bg-red-400 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-red-900"></div>
                  <p className="text-sm font-medium">High</p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faBarsProgress}
                  className="bg-yellow-200 rounded-full p-3 text-yellow-800 text-xl"
                />
                <p className="text-2xl font-bold text-gray-800">
                  {mediumPriority}
                </p>
                <div className="flex items-center justify-center gap-2 bg-yellow-200 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-yellow-600"></div>
                  <p className="text-sm font-medium">Medium</p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faClipboardList}
                  className="bg-green-300 rounded-full p-3 text-green-800 text-xl"
                />
                <p className="text-2xl font-bold text-gray-800">
                  {lowPriority}
                </p>
                <div className="flex items-center justify-center gap-2 bg-green-300 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-green-800"></div>
                  <p className="text-sm font-medium">Low</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full flex-col gap-2 py-6 ">
        <div className="w-full flex  md:flex-row items-center justify-center gap-2 md:gap-4 py-4 px-2">
          <div className="w-full md:w-1/4 flex justify-center">
            <div className="relative w-full max-w-md">
              <IoMdSearch className="absolute left-0.5 md:left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search here by title..."
                className="w-full pl-4 md:pl-10 pr-4 py-2 rounded-md border text-xs md:text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={Input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
          </div>

          <div className="w-full md:w-auto flex justify-center">
            <select
              name="status"
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full md:w-auto pl-1  md:px-6 py-2 rounded-md text-xs md:text-base text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="status" disabled selected>
                Status
              </option>
              <option value="all">All</option>
              <option value="open">Open</option>
              <option value="in-progress">In-progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          <div className="w-full md:w-auto flex justify-center">
            <select
              name="priority"
              id="priority"
              value={priority}
              onChange={(e) => setpriority(e.target.value)}
              className="w-full md:w-auto pl-1 md:px-6 py-2 text-xs md:text-base rounded-md text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="priority">Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
        <p className="font-roboto font-bold text-xl pl-5">
          Total tickets: {totalTickets}
        </p>
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg px-4">
          {filteredTickets.length === 0 ? (
            <caption className="text-3xl flex items-center justify-center font-bold font-roboto text-red-700">
              There is no ticket....
            </caption>
          ) : (
            <table className="w-full text-sm text-center text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-2 py-4">
                    SL
                  </th>
                  <th scope="col" className="px-2 py-4">
                    ID
                  </th>
                  <th scope="col" className="pr-2 py-4">
                    Title
                  </th>
                  <th scope="col" className="px-2 py-4">
                    Priority
                  </th>
                  <th scope="col" className="px-2 py-4">
                    Status
                  </th>
                  <th scope="col" className="px-2 py-4">
                    Created Date
                  </th>
                  <th scope="col" className="px-2 py-4">
                    Actions
                  </th>
                </tr>
              </thead>

              {filteredTickets.map((ticket, index) => {
                return (
                  <tbody key={ticket.id}>
                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-2 py-4 text-black dark:text-white text-lg font-roboto text-center">
                        {index + 1}
                      </td>
                      <td className="px-2 py-4 text-sm text-black dark:text-white font-roboto text-center">
                        {ticket.id}
                      </td>
                      <td className="px-2 py-4 text-sm text-left text-gray-900 font-medium dark:text-white">
                        {ticket.title}
                      </td>
                      <td className="px-2 py-4 text-md dark:text-white text-black font-roboto">
                        {ticket.priority}
                      </td>
                      <td className="px-2 py-4 text-sm dark:text-white text-black font-roboto text-center">
                        <select
                          defaultValue={ticket.status}
                          onChange={(e) =>
                            updateStatus(e.target.value, ticket.id)
                          }
                          className="p-6 py-1 text-xs text-black font-roboto rounded border border-gray-300 focus:ring-1 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-blue-500"
                        >
                          <option value="open">Open</option>
                          <option value="in-progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                        </select>
                      </td>
                      <td className="px-2 py-2 text-sm dark:text-white text-black font-roboto text-center">
                        {ticket.createDate}
                      </td>
                      <td className="px-2 py-2 text-sm flex gap-1 justify-center">
                        <Link
                          to={`/view/${ticket.id}`}
                          className="p-2 bg-blue-800 hover:bg-blue-900 text-white rounded text-xs"
                        >
                          <FontAwesomeIcon
                            icon={faEye}
                            className="text-sm md:text-md text-white"
                          />
                        </Link>
                        <button
                          onClick={() => deleteTicket(ticket)}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-xs cursor-pointer"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                        <button
                          onClick={() => {
                            setCurrentTicketId(ticket.id);
                            setCommentsVisible(true);
                          }}
                          className="px-2 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded text-xs cursor-pointer"
                        >
                          <FontAwesomeIcon icon={faComment} />
                        </button>
                      </td>
                    </tr>

                    <div
                      id="drawer-form"
                      className={`fixed top-0 right-0 z-40 h-full w-72 p-4 bg-white dark:bg-gray-800 shadow-xl rounded-l-lg transition-transform duration-300 ${
                        currentTicketId === ticket.id && commentsVisible
                          ? "translate-x-0"
                          : "translate-x-full"
                      }`}
                      tabIndex="-1"
                      aria-labelledby="drawer-form-label"
                    >
                      <div className="relative h-full flex flex-col">
                        <div>
                          <h5
                            id="drawer-form-label"
                            className="text-sm font-semibold text-gray-500 uppercase dark:text-gray-300 mt-1 tracking-wide"
                          >
                            Add Comments
                          </h5>
                          <button
                            onClick={() => {
                              setCommentsVisible(false);
                              setCurrentTicketId(null);
                            }}
                            type="button"
                            aria-controls="drawer-form"
                            className="absolute top-1 left-3 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-500 dark:text-white transition-colors duration-200"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </button>

                          <div className="mb-4 text-sm text-gray-700 mt-10 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg border border-gray-200 dark:border-gray-600">
                            <span className="font-semibold">Title:</span>{" "}
                            <span className="font-roboto font-bold text-black text-2xl dark:text-gray-300 break-words">
                              {ticket.title}
                            </span>
                          </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-3">
                          <textarea
                            id="description"
                            rows="3"
                            className="w-full text-xs p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-blue-500 resize-none shadow-sm"
                            placeholder="Write your comments..."
                            value={Addcomment}
                            onChange={(e) => setAddcomment(e.target.value)}
                          ></textarea>
                          <button
                            type="submit"
                            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-2 cursor-pointer rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-800 transition-all duration-200 shadow-md hover:shadow-lg"
                          >
                            Add Comment
                          </button>
                        </form>

                        {selectedTicket &&
                          selectedTicket.comments.length > 0 && (
                            <div className="mt-4 text-xs flex-1 flex flex-col">
                              <div className="font-semibold flex items-start text-gray-700 dark:text-gray-300 mb-2 tracking-wide">
                                Comments:
                              </div>
                              <ul className="space-y-2 max-h-90 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-800">
                                {selectedTicket.comments.map(
                                  (comment, index) => (
                                    <li
                                      key={index}
                                      className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg text-gray-600 dark:text-gray-300 flex flex-col space-y-1 shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200 dark:border-gray-600"
                                    >
                                      <p className="flex items-start justify-start break-words break-all dark:text-gray-300 overflow-wrap-anywhere text-black font-roboto text-md">
                                        {comment.text}
                                      </p>
                                      <span className="text-[10px] text-gray-500 dark:text-gray-300 self-end">
                                        {comment.createDate}
                                      </span>
                                    </li>
                                  )
                                )}
                              </ul>
                            </div>
                          )}
                      </div>
                    </div>
                  </tbody>
                );
              })}
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashbord;
