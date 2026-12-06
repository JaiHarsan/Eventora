
import React, { useState } from "react";

function TaskSummarizer() {
    const [task, setTask] = useState("");
    const [summary, setSummary] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSummarize = async (e) => {
        e.preventDefault();

        if (!task.trim()) {
            setError("Please enter a task description.");
            return;
        }

        if (task.length > 5000) {
            setError("Task description cannot exceed 5000 characters.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSummary("");

            const response = await fetch(
                "http://localhost:5000/api/ai/summarize",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({ task })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to summarize the task."
                );
            }

            setSummary(data.summary);

        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-3xl">

                <h1 className="mb-2 text-3xl font-bold text-gray-800">
                    AI Task Auto-Summarizer
                </h1>

                <p className="mb-6 text-gray-600">
                    Convert lengthy task descriptions into clear summaries
                    and actionable points.
                </p>

                <form
                    onSubmit={handleSummarize}
                    className="rounded-lg bg-white p-6 shadow-sm"
                >
                    <label className="mb-2 block font-semibold text-gray-700">
                        Enter Your Task
                    </label>

                    <textarea
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        placeholder="Enter your task description here..."
                        rows="8"
                        maxLength={5000}
                        className="w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-blue-500"
                    />

                    <div className="mt-2 text-right text-sm text-gray-500">
                        {task.length}/5000 characters
                    </div>

                    {error && (
                        <p className="mt-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading || !task.trim()}
                        className="mt-5 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? "Generating..." : "Generate Summary"}
                    </button>
                </form>

                {summary && (
                    <div className="mt-6 rounded-lg bg-white p-6 shadow-sm">
                        <h2 className="mb-4 text-xl font-bold text-gray-800">
                            AI Generated Summary
                        </h2>

                        <div className="whitespace-pre-wrap leading-7 text-gray-700">
                            {summary}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}

export default TaskSummarizer;
