"use client";

import { useRef, useState } from "react";
import { H6span } from "../general/span";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { useEventEdit } from "@/hooks/edit-event-provider";
import { Button } from "../ui/button";
import { CreateEvent } from "@/lib/update-event";
import { GeneralInfoEditEvent } from "./parts/GeneralInfo";

export const EditEvent = () => {
  return (
    <div className="flex justify-around">
      <div>
        <GeneralInfoEditEvent />
        <GeneralInfoEditBanner />
      </div>
      <div>
        <PublishingSettings />
      </div>
    </div>
  );
};

export const GeneralInfoEditBanner = () => {
  const { event, updateThumbnail } = useEventEdit();
  const file = event.thumbnail;
  const inputRef = useRef<HTMLInputElement>(null);

  const preview = file ? URL.createObjectURL(file) : null;

  return (
    <Card className="flex flex-col gap-8 px-6">
      <h2>Event Banner</h2>

      <Card
        className="cursor-pointer overflow-hidden"
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => updateThumbnail(e.target.files?.[0] ?? null)}
        />

        {preview ? (
          <img src={preview} className="w-full object-cover" />
        ) : (
          <div className="flex w-full h-48 items-center justify-center text-muted-foreground">
            Click to upload banner
          </div>
        )}
      </Card>
    </Card>
  );
};

export const GeneralInfoEditDescription = () => {
  return (
    <Card className="flex flex-col gap-8 px-6">
      <h2>Event Banner</h2>
    </Card>
  );
};

export const PublishingSettings = () => {
  const { event } = useEventEdit();
  return (
    <div className="flex flex-col gap-8">
      <Button onClick={() => CreateEvent(event)}>Save Changes</Button>
      <Button>Save Changes</Button>
    </div>
  );
};
