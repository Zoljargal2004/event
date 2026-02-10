"use client"

import { EditEvent } from "@/components/events/edit-event";

export default function CreateTable() {
  return (
    <div>
      <div className="flex flex-col">
        <div>
          <h1>
            Create New Event
          </h1>
          <EditEvent/>
        </div>
      </div>
    </div>
  );
}
