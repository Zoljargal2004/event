"use client";

import { Card } from "../ui/card";
import { Input } from "../ui/input";

export const EditEvent = () => {
  return (
    <div>
      <Card className="flex flex-col gap-8">
        <h2>General Info</h2>
        <div>
          <span>Event title</span>
          <Input/>
        </div>
        <div className="flex gap-8">
            <div>
                <span>DateTime</span>
                <Input type="time"/>
            </div>
        </div>
      </Card>
    </div>
  );
};
