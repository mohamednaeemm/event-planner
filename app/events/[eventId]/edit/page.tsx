"use client";

import { updateEvent } from "@/lib/event-actions" 
import { useRouter } from "next/navigation";
import { useActionState, useEffect, use } from "react";

interface EditEventPageProps {
  params: Promise<{ eventId: string }>;
  // Optional: Pass your fetched event data as a prop from a parent Server Component
  // initialData?: any; 
}

export default function EditEventPage({ params }: EditEventPageProps) {
  const router = useRouter();
  
  const { eventId } = use(params);

  const updateEventWithId = updateEvent.bind(null, eventId);

  const [state, formAction, isPending] = useActionState(updateEventWithId, {
    success: false,
    eventId: eventId,
    error: "",
  });

  useEffect(() => {
    if (state.success && state.eventId) {
      router.push(`/events/${state.eventId}`);
    }
  }, [state.success, state.eventId, router]);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Edit Event</h1>
        <p className="text-muted mt-2">
          Update the details for your event below
        </p>
      </div>
      
      <form className="space-y-6" action={formAction}>
        <div>
          <label
            htmlFor="title"
            className="block text-sm text-foreground font-medium mb-2"
          >
            Event Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            className="input-field"
            placeholder="Enter event title"
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm text-foreground font-medium mb-2"
          >
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            className="input-field"
            placeholder="Enter event description"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="date"
              className="block text-sm text-foreground font-medium mb-2"
            >
              Date & Time *
            </label>
            <input
              type="datetime-local"
              id="date"
              name="date"
              required
              className="input-field"
            />
          </div>

          <div>
            <label
              htmlFor="location"
              className="block text-sm text-foreground font-medium mb-2"
            >
              Location *
            </label>
            <input
              type="text"
              id="location"
              name="location"
              required
              className="input-field"
              placeholder="Enter event location"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="maxAttendees"
              className="block text-sm text-foreground font-medium mb-2"
            >
              Maximum Attendees
            </label>
            <input
              type="number"
              id="maxAttendees"
              name="maxAttendees"
              min="1"
              className="input-field"
              placeholder="Leave empty for unlimited"
            />
          </div>

          <div>
            <label
              htmlFor="isPublic"
              className="block text-sm text-foreground font-medium mb-2"
            >
              Event Visibility
            </label>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isPublic"
                name="isPublic"
                className="h-4 w-4 text-primary focus:ring-primary border-slate-600 rounded bg-slate-800"
              />
              <label htmlFor="isPublic" className="text-foreground ml-2 block text-sm">
                Make this event public
              </label>
            </div>
          </div>
        </div>

        {state.error && (
          <div className="bg-red-600/10 border border-red-600/20 rounded-md p-4">
            <p className="text-sm text-red-400">{state.error}</p>
          </div>
        )}
        
        <div className="flex gap-4">
          <button className="btn-primary" type="submit" disabled={isPending}>
            {isPending ? "Updating..." : "Update Event"}
          </button>
          <button
            className="btn-secondary"
            type="button"
            onClick={() => router.back()}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}