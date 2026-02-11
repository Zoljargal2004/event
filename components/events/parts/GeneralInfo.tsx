import { H6span } from "@/components/general/span";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useEventEdit } from "@/hooks/edit-event-provider";

export const GeneralInfoEditEvent = () => {
  const { updateTitle, updateDates, updateLocation, event } = useEventEdit();

  return (
    <Card className="flex flex-col gap-8 px-6">
      <h2>General Info</h2>

      <div>
        <H6span>Event title</H6span>
        <Input
          value={event.title}
          onChange={(e) => updateTitle(e.target.value)}
        />
      </div>

      <div className="flex gap-8">
        <div>
          <H6span>Start Date</H6span>
          <Input
            type="datetime-local"
            value={event.startDate.toISOString().slice(0, 16)}
            onChange={(e) =>
              updateDates(new Date(e.target.value), event.endDate)
            }
          />
        </div>

        <div>
          <H6span>End Date</H6span>
          <Input
            type="datetime-local"
            value={event.endDate.toISOString().slice(0, 16)}
            onChange={(e) =>
              updateDates(event.startDate, new Date(e.target.value))
            }
          />
        </div>
      </div>
      <div>
        <H6span>Location</H6span>
        <Input
          value={event.location}
          onChange={(e) => updateLocation(e.target.value)}
        />
      </div>
    </Card>
  );
};
