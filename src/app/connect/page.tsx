"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2Icon } from "lucide-react";
import React, { FormEvent, useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [email, setEmail] = useState("");
  const [feed, setFeed] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [validationErrors, setValidationErrors] = useState<{
    email?: string;
    feed?: string;
  }>({});

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const errors: typeof validationErrors = {};

    if (!email) {
      errors.email = "Email is required.";
    } else if (!validateEmail(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!feed) {
      errors.feed = "Feedback is required.";
    } else if (feed.length < 20) {
      errors.feed = "Feedback must be at least 20 characters.";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  type ApiResponse =
    | { success: true; message: string }
    | { success: false; error: string };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    setError("");

    const submitPromise = async (): Promise<ApiResponse> => {
      try {
        const response = await fetch("/api/connect", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, feed }),
        });
        const data = await response.json();
        if (!response.ok || data.error) {
          return {
            success: false,
            error: data.error || "Something went wrong.",
          };
        }

        return {
          success: true,
          message: data.message || "Feedback submitted successfully!",
        };
      } catch {
        return {
          success: false,
          error: "Network error. Please try again later.",
        };
      }
    };

    toast.promise(submitPromise(), {
      loading: "Submitting...",
      success: (data) => {
        if ("message" in data) return data.message;
        return "Submitted.";
      },
      error: (err) => {
        if ("error" in err) return err.error;
        return "Unknown error.";
      },
      position: "top-right",
    });

    submitPromise().finally(() => {
      setIsLoading(false);
      setEmail("");
      setFeed("");
      setValidationErrors({});
    });
  };


  return (
    <main>
      <div className="min-h-screen font-sans flex justify-center items-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertTitle>Feedback Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <form onSubmit={onSubmit} className="space-y-6">
              <div>
                <label
                  className="font-bold text-sm text-gray-600"
                  htmlFor="email"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`${
                    validationErrors.email
                      ? "border-red-500 focus-visible:ring-red-200 focus-visible:ring-[3px]"
                      : ""
                  }`}
                />
                {validationErrors.email && (
                  <p className="mt-1 text-sm text-red-600">
                    {validationErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  className="font-bold text-sm text-gray-600"
                  htmlFor="feed"
                >
                  Feedback
                </label>
                <textarea
                  id="feed"
                  rows={7}
                  value={feed}
                  onChange={(e) => setFeed(e.target.value)}
                  className={`border-input flex w-full rounded-md border px-3 py-2 text-base transition shadow-sm outline-none resize-none ${
                    validationErrors.feed
                      ? "border-red-500 focus-visible:ring-red-200 focus-visible:ring-[3px]"
                      : "focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                  }`}
                />
                {validationErrors.feed && (
                  <p className="mt-1 text-sm text-red-600">
                    {validationErrors.feed}
                  </p>
                )}
              </div>

              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Feedback"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Contact;
