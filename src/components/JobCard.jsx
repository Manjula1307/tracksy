import React from "react";
import { Draggable } from "@hello-pangea/dnd";

export default function JobCard({ job, index }) {
  return (
    <Draggable draggableId={job.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="bg-sky-100 border border-blue-200 p-4 mb-3 rounded-xl shadow-sm hover:bg-sky-50 transition-shadow duration-300"
        >
          <p className="font-bold text-black">{job.company}</p>
          <p className="text-sm text-gray-600 mb-2">{job.role}</p>
          <a
            href={`https://docs.google.com/viewer?url=${encodeURIComponent(
              job.resume
            )}&embedded=true`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 text-sm font-medium underline hover:text-blue-800"
          >
            View Resume
          </a>
        </div>
      )}
    </Draggable>
  );
}
