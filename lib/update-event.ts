import { Event } from "@/hooks/edit-event-provider"
import { APIHandle } from "./api-handler"

export const CreateEvent = async (event: Event) => {
    const res = await APIHandle("/items/Events", "POST", JSON.stringify(event))
    return res
}