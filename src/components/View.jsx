import React, { useEffect, useState } from "react";
import { useTicket } from "./TicketProvider";
import { useParams } from "react-router-dom";
const View = () => {
  const { tickets, deleteTicket, updateStatus } = useTicket();
  const { id } = useParams();
  const [ticket, setTicket] = useState([]);
  useEffect(() => {
    const res = tickets.filter((tick) => tick.id === id);
    setTicket(res[0]);
  }, [tickets]);

  return (
    <div className="flex justify-center items-center py-6 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
        <div className="p-6 sm:p-8">
          <h5 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            <span className="font-semibold">Title:</span> {ticket.title}
          </h5>

          <div className="flex flex-col gap-4 text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            <p>
              <span className="font-semibold">ID:</span> {ticket?.id}
            </p>
            <p>
              <span className="font-semibold">Created:</span>{" "}
              {ticket.createDate}
            </p>
            <p className="">
              <span className="font-semibold">Priority:</span>{" "}
              <span
                className={`ml-1 px-4 py-2 rounded-lg text-xs sm:text-sm md:text-lg font-bold ${
                  ticket.priority === "high"
                    ? " text-red-700  dark:text-red-100"
                    : ticket.priority === "medium"
                    ? " text-yellow-600  dark:text-yellow-100"
                    : " text-green-800  dark:text-green-100"
                }`}
              >
                {ticket.priority}
              </span>
            </p>
            <p className="">
              <span className="font-semibold">Status:</span>{" "}
              <select
                value={ticket.status}
                onChange={(e) => updateStatus(e.target.value, ticket.id)}
                className="pl-3 pr-6 py-1 text-md text-black font-roboto rounded border border-gray-300 focus:ring-1 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-blue-500"
              >
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </p>
          </div>

          <p className="mt-6 text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
            <span className="font-semibold">Description:</span>{" "}
            {ticket.description}
          </p>

          <div className="mt-6">
            <span className="font-semibold text-gray-700 dark:text-gray-300 text-sm sm:text-base">
              Comments:
            </span>
            <div className="mt-3 space-y-3">
              {ticket.comments?.map((comment, index) => (
                <div
                  key={index}
                  className="bg-gray-100 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-lg p-3 sm:p-4"
                >
                  <p className=" dark:text-gray-300 text-md font-roboto text-black sm:text-base leading-relaxed break-words">
                    {comment.text}
                  </p>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 flex  justify-end">
                    {comment.createDate}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default View;
