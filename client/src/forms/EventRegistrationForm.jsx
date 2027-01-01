

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { events } from "@/data/events";
import { registrationSchema } from "@/schemas/registrationSchema";

import { Input } from "@/component/ui/input";
import { Label } from "@/component/ui/label";
import { Button } from "@/component/ui/button";     

export function EventRegistrationForm() {
    const [successMessage, setSuccessMessage] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(registrationSchema),
        defaultValues: {
            fullName: "",
            email: "",
            phone: "",
            eventId: "",
            ticketType: "",
            terms: false,
        },
    });

    const onSubmit = (data) => {
        const selectedEvent = events.find(
            (event) => event.id === data.eventId
        );

        const eventTitle = selectedEvent
            ? selectedEvent.title
            : "selected event";

        setSuccessMessage(
            `Registration successful for ${data.fullName} (${data.ticketType} ticket - ${eventTitle}).`
        );

        reset();
    };

    return (
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">

            <div className="mb-6">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    EVENTORA REGISTRATION
                </span>

                <h2 className="mt-4 text-2xl font-bold text-slate-900">
                    Event Registration
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Fill out your details to register for an event.
                </p>
            </div>

            {successMessage && (
                <div className="mb-5 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700">
                    {successMessage}
                </div>
            )}

            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
            >

                {/* Full Name */}
                <div>
                    <Label htmlFor="fullName" className="text-slate-700">
                        Full Name
                    </Label>

                    <Input
                        id="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        className="mt-2 border-slate-300 focus-visible:ring-blue-500"
                        {...register("fullName")}
                    />

                    {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">
                            {errors.fullName.message}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <Label htmlFor="email" className="text-slate-700">
                        Email Address
                    </Label>

                    <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        className="mt-2 border-slate-300 focus-visible:ring-blue-500"
                        {...register("email")}
                    />

                    {errors.email && (
                        <p className="mt-1 text-xs text-red-600">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                {/* Phone */}
                <div>
                    <Label htmlFor="phone" className="text-slate-700">
                        Phone Number
                    </Label>

                    <Input
                        id="phone"
                        type="tel"
                        placeholder="+12345678901"
                        className="mt-2 border-slate-300 focus-visible:ring-blue-500"
                        {...register("phone")}
                    />

                    {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">
                            {errors.phone.message}
                        </p>
                    )}
                </div>

                {/* Select Event */}
                <div>
                    <Label htmlFor="eventId" className="text-slate-700">
                        Select Event
                    </Label>

                    <select
                        id="eventId"
                        className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        {...register("eventId")}
                    >
                        <option value="">-- Select an event --</option>

                        {events.map((event) => (
                            <option key={event.id} value={event.id}>
                                {event.title} ({event.date})
                            </option>
                        ))}
                    </select>

                    {errors.eventId && (
                        <p className="mt-1 text-xs text-red-600">
                            {errors.eventId.message}
                        </p>
                    )}
                </div>

                {/* Ticket Type */}
                <div>
                    <Label className="text-slate-700">
                        Ticket Type
                    </Label>

                    <div className="mt-3 grid grid-cols-2 gap-3">

                        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-3 text-sm text-slate-700 transition hover:border-blue-400 hover:bg-blue-50">
                            <input
                                type="radio"
                                value="Standard"
                                className="accent-blue-600"
                                {...register("ticketType")}
                            />
                            Standard
                        </label>

                        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-3 text-sm text-slate-700 transition hover:border-violet-400 hover:bg-violet-50">
                            <input
                                type="radio"
                                value="VIP"
                                className="accent-violet-600"
                                {...register("ticketType")}
                            />
                            VIP
                        </label>

                    </div>

                    {errors.ticketType && (
                        <p className="mt-1 text-xs text-red-600">
                            {errors.ticketType.message}
                        </p>
                    )}
                </div>

                {/* Terms and Conditions */}
                <div>
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                        <input
                            type="checkbox"
                            className="h-4 w-4 accent-blue-600"
                            {...register("terms")}
                        />
                        I accept the Terms and Conditions
                    </label>

                    {errors.terms && (
                        <p className="mt-1 text-xs text-red-600">
                            {errors.terms.message}
                        </p>
                    )}
                </div>

                {/* Submit */}
                <Button
                    type="submit"
                    className="w-full bg-blue-600 py-3 text-white hover:bg-blue-700"
                >
                    Register for Event
                </Button>

            </form>
        </div>
    );
}

export default EventRegistrationForm;
