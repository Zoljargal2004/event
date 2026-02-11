"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useState,
} from "react";

export interface Event {
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location: string;
  pricing: number;
  thumbnail: File | null;
  category: string[];
  recommended: boolean;
}

const initEvent: Event = {
  title: "",
  description: "",
  startDate: new Date(),
  endDate: new Date(),
  location: "",
  pricing: 0,
  thumbnail: null,
  category: [],
  recommended: false,
};

interface EventContextType {
  event: Event;

  updateTitle: (title: string) => void;
  updateDescription: (description: string) => void;
  updateDates: (start: Date, end: Date) => void;
  updateLocation: (location: string) => void;
  updatePricing: (pricing: number) => void;
  updateThumbnail: (file: File | null) => void;
  updateCategory: (category: string[]) => void;
  toggleRecommended: () => void;
}

const EventContext = createContext<EventContextType | null>(null);

export function EventProvider({ children }: { children: ReactNode }) {
  const [event, setEvent] = useState<Event>(initEvent);

  const updateTitle = (title: string) =>
    setEvent(prev => ({ ...prev, title }));

  const updateDescription = (description: string) =>
    setEvent(prev => ({ ...prev, description }));

  const updateDates = (startDate: Date, endDate: Date) =>
    setEvent(prev => ({ ...prev, startDate, endDate }));

  const updateLocation = (location: string) =>
    setEvent(prev => ({ ...prev, location }));

  const updatePricing = (pricing: number) =>
    setEvent(prev => ({ ...prev, pricing }));

  const updateThumbnail = (thumbnail: File | null) =>
    setEvent(prev => ({ ...prev, thumbnail }));

  const updateCategory = (category: string[]) =>
    setEvent(prev => ({ ...prev, category }));

  const toggleRecommended = () =>
    setEvent(prev => ({ ...prev, recommended: !prev.recommended }));

  return (
    <EventContext.Provider
      value={{
        event,
        updateTitle,
        updateDescription,
        updateDates,
        updateLocation,
        updatePricing,
        updateThumbnail,
        updateCategory,
        toggleRecommended,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export const useEventEdit = () => {
  const context = useContext(EventContext);
  if (!context) throw new Error("useEventEvent context is null");

  return context;
};
