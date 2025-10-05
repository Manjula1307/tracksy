import React from "react";
import { Droppable } from "@hello-pangea/dnd";
import JobCard from "./JobCard";

export default function JobColumn({ stage, jobs }) {
  const stageJobs = jobs.filter((job) => job.stage === stage);

  return (
    <Droppable droppableId={stage}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          className="bg-sky-950 dark:bg-white-800 rounded-xl shadow-md p-4 min-h-[300px] transition-all duration-300"
        >
          <h2 className="font-bold text-lg mb-3 text-white text-center">
            {stage}
          </h2>

          {stageJobs.length === 0 ? (
            <div
              className="flex items-center justify-center h-[200px] border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-gray-400 dark:text-gray-500 text-sm"
            >
              Drop jobs here...
            </div>
          ) : (
            stageJobs.map((job, index) => (
              <JobCard key={job.id} job={job} index={index} />
            ))
          )}

          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
}
