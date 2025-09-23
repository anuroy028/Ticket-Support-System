import React, { createContext, useEffect, useState, useContext } from "react";

const TicketContext = createContext();

export const useTicket = () => {
  return useContext(TicketContext);
};

const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const storedTickets = localStorage.getItem("tickets");

    if (storedTickets) {
      setTickets(JSON.parse(storedTickets));
    }
  }, []);
   
  const addTicket = (ticket) => {
    setTickets((prev) => {
      const newTicket = [...prev, ticket];
      localStorage.setItem("tickets", JSON.stringify(newTicket));
      return newTicket;
    });
  };

  const deleteTicket = (ticket) => {
    const newTickets = tickets.filter((tick) => tick.id !== ticket.id);
    setTickets(newTickets);
    localStorage.setItem("tickets", JSON.stringify(newTickets));
  };
  const updateStatus = (value, id) => {
    const ticket = tickets.map((t) => {
      if (t.id === id) {
        return { ...t, status: value };
      }
      return t;
    });
    setTickets(ticket);
    localStorage.setItem("tickets", JSON.stringify(ticket));
  };

  const AddComments = (id, commentText) => {
    const updatedTickets = tickets.map((ticket) => {
      if (ticket.id === id) {
        const newComment = {
          text: commentText,
          createDate: new Date().toLocaleDateString("en-GB",{
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }),
        };
        const updatedComments = ticket.comments
          ? [...ticket.comments, newComment]
          : [newComment];
        return { ...ticket, comments: updatedComments };
      }
      return ticket;
    });
    setTickets(updatedTickets);
    localStorage.setItem("tickets", JSON.stringify(updatedTickets));
  };

  return (
    <TicketContext.Provider
      value={{ tickets, addTicket, deleteTicket, updateStatus, AddComments }}
    >
      {children}
    </TicketContext.Provider>
  );
};

export default TicketProvider;
