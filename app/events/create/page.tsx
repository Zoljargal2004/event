"use client";

import { EditEvent } from "@/components/events/edit-event";
import { EventProvider } from "@/hooks/edit-event-provider";

export default function CreateTable() {
  return (
    <div>
      <div className="flex flex-col">
        <div>
          <EventProvider>
            <EditEvent />
          </EventProvider>
        </div>
      </div>
    </div>
  );
}
