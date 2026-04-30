import React, { useEffect, useState } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import "react-big-calendar/lib/css/react-big-calendar.css";
import axios from "axios";

// Date-fns localization
const locales = {
  "en-US": require("date-fns/locale/en-US"),
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

export default function TaskCalendar() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8082/api/tasks")
      .then((res) => {
        const taskEvents = res.data.map((task) => ({
          title: `${task.title} (${task.status})`,
          start: new Date(task.deadline),
          end: new Date(task.deadline),
          allDay: true,
          status: task.status,
        }));
        setEvents(taskEvents);
      })
      .catch((err) => {
        console.error("Error fetching tasks:", err);
      });
  }, []);

  // Custom event colors based on status
  const eventStyleGetter = (event) => {
    let backgroundColor;
    switch (event.status) {
      case "Completed":
        backgroundColor = "rgba(0, 255, 150, 0.8)";
        break;
      case "Pending":
        backgroundColor = "rgba(255, 200, 0, 0.8)";
        break;
      case "Overdue":
        backgroundColor = "rgba(255, 80, 80, 0.8)";
        break;
      default:
        backgroundColor = "rgba(0, 180, 255, 0.8)";
    }

    return {
      style: {
        backgroundColor,
        border: "none",
        borderRadius: "10px",
        color: "#000",
        fontWeight: 600,
        boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
        transition: "transform 0.2s ease-in-out",
      },
    };
  };

  return (
    <div
      style={{
        minHeight: "90vh",
        padding: "30px",
        borderRadius: "20px",
        background: "linear-gradient(145deg, rgba(15,20,35,0.9), rgba(25,40,60,0.7))",
        backdropFilter: "blur(12px)",
        boxShadow: "0 0 40px rgba(0,0,0,0.3)",
        color: "white",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "2rem",
          fontWeight: "600",
          marginBottom: "1.5rem",
          background: "linear-gradient(90deg, #00f5ff, #00ff9d)",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        🗓️ Task Deadline Calendar
      </h2>

      <div
        style={{
          background: "rgba(255, 255, 255, 0.05)",
          borderRadius: "16px",
          padding: "20px",
          boxShadow: "inset 0 0 15px rgba(255,255,255,0.05)",
        }}
      >
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          eventPropGetter={eventStyleGetter}
          popup
          style={{
            height: 600,
            borderRadius: "15px",
            background: "rgba(255, 255, 255, 0.04)",
          }}
        />
      </div>
    </div>
  );
}
