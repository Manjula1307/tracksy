import React, { useState, useEffect } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import JobForm from "./JobForm";
import JobColumn from "./JobColumn";

const stages = ["Applied", "Interview", "Offer", "Rejected"];

export default function JobTracker() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("jobs");
    return saved ? JSON.parse(saved) : [];
  });

  const [popup, setPopup] = useState(null);

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const handleClearJobs = () => {
  setJobs([]);
  };
  const showPopup = (message, color) => {
    setPopup({ message, color });
    setTimeout(() => setPopup(null), 2500);
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const { draggableId, destination } = result;

    const updated = jobs.map((job) =>
      job.id === draggableId
        ? { ...job, stage: destination.droppableId }
        : job
    );
    
    const destinationStage = destination.droppableId;
    if (destinationStage === "Offer")
      showPopup("🎉 Congratulations on your offer letter!", "lightgreen");
    else if (destinationStage === "Rejected")
      showPopup("💪 Rejection is just redirection; the right role will come!", "pink");
    else if (destinationStage === "Interview")
      showPopup("🔥 Stay focused and confident; you've got this!", "lightyellow");

    setJobs(updated);
  };

  const addJob = (newJob) => setJobs([...jobs, newJob]);

  return (
    <div className="relative min-h-screen bg-white p-8 transition-colors duration-300">
      <h1 className="text-4xl bg-sky-950 rounded-2xl p-2 font-extrabold text-center mb-10 tracking-wide text-white">
        Job Application Tracker
      </h1>

      <JobForm onAddJob={addJob} onClearJobs={handleClearJobs} />

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
          {stages.map((stage) => (
            <JobColumn key={stage} stage={stage} jobs={jobs} />
          ))}
        </div>
      </DragDropContext>

      {popup && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-xl text-black bg-blue-200 text-lg font-semibold shadow-lg transition-all duration-300"
          style={{ backgroundColor: popup.color }}
        >
          {popup.message}
        </div>
      )}
    </div>
  );
}
