"use client";

import { useForm } from "react-hook-form";
import { InlineWidget } from "react-calendly";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import commodities from "@/data/commodities.json";

type QuoteFormData = {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  commodity: string;
  quantity: string;
  shippingTerms: "FOB" | "CIF";
  message: string;
};

function QuoteFormContent() {
  const searchParams = useSearchParams();
  const preselectedCommodity = searchParams.get("commodity");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<QuoteFormData>({
    defaultValues: {
      shippingTerms: "FOB",
    },
  });

  useEffect(() => {
    if (preselectedCommodity) {
      setValue("commodity", preselectedCommodity);
    }
  }, [preselectedCommodity, setValue]);

  const onSubmit = async (data: QuoteFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Error submitting form.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md text-center mx-auto">
        <h2 className="text-2xl font-bold text-green-600 mb-4">
          Request Received!
        </h2>
        <p className="text-gray-600 mb-6">
          Thank you for your inquiry. Our sourcing team will review your
          requirements and contact you via WhatsApp/Email within 24 hours.
        </p>
        <Button onClick={() => setIsSuccess(false)} variant="outline">
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Product Requirements
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              placeholder="John Doe"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">Company Name</Label>
            <Input
              id="company"
              placeholder="Acme Imports Ltd"
              {...register("company", { required: "Company is required" })}
            />
            {errors.company && (
              <p className="text-red-500 text-sm">{errors.company.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="whatsapp">WhatsApp Number</Label>
            <Input
              id="whatsapp"
              placeholder="+1 234 567 8900"
              {...register("whatsapp", {
                required: "WhatsApp is required for fast comms",
              })}
            />
            {errors.whatsapp && (
              <p className="text-red-500 text-sm">{errors.whatsapp.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="commodity">Commodity</Label>
          <select
            id="commodity"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            {...register("commodity", {
              required: "Please select a commodity",
            })}
          >
            <option value="">Select a commodity...</option>
            {commodities.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
            <option value="Other">Other (Specify in message)</option>
          </select>
          {errors.commodity && (
            <p className="text-red-500 text-sm">{errors.commodity.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="quantity">Quantity Needed (MT)</Label>
          <Input
            id="quantity"
            placeholder="e.g. 25 MT"
            {...register("quantity", { required: "Quantity is required" })}
          />
          {errors.quantity && (
            <p className="text-red-500 text-sm">{errors.quantity.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Shipping Terms</Label>
          <div className="flex space-x-4">
            <div className="flex items-center space-x-2">
              <input
                type="radio"
                id="fob"
                value="FOB"
                className="h-4 w-4 border-gray-300 text-green-600 focus:ring-green-600"
                {...register("shippingTerms")}
              />
              <Label htmlFor="fob" className="font-normal">
                FOB (Free On Board)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="radio"
                id="cif"
                value="CIF"
                className="h-4 w-4 border-gray-300 text-green-600 focus:ring-green-600"
                {...register("shippingTerms")}
              />
              <Label htmlFor="cif" className="font-normal">
                CIF (Cost, Insurance, Freight)
              </Label>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Additional Specifications / Message</Label>
          <Textarea
            id="message"
            placeholder="Please specify any quality parameters, packaging requirements, or destination port."
            {...register("message")}
          />
        </div>

        <Button
          type="submit"
          className="w-full bg-green-700 hover:bg-green-800 text-lg h-12"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Quote Request"}
        </Button>
      </form>
    </div>
  );
}

export default function QuotePage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Request a Quote
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tell us what you need. We&apos;ll get back to you with a competitive
            offer and current stock availability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Quote Form */}
          <Suspense
            fallback={
              <div className="bg-white p-8 rounded-lg shadow-sm h-96 flex items-center justify-center">
                Loading form...
              </div>
            }
          >
            <QuoteFormContent />
          </Suspense>

          {/* Right Column: Calendly & Contact */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Book a Discovery Call
              </h2>
              <p className="text-gray-600 mb-6">
                Want to discuss your sourcing needs face-to-face? Schedule a
                15-minute video call with our sourcing lead.
              </p>
              {/* Calendly Widget */}
              <div className="h-[600px] w-full">
                <InlineWidget
                  url={process.env.NEXT_PUBLIC_CALENDLY_URL || ""}
                  styles={{ height: "100%" }}
                />
              </div>
            </div>

            <div className="bg-gray-900 p-8 rounded-lg text-white">
              <h2 className="text-xl font-semibold mb-4">Direct Contact</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm">Email Us</p>
                  <p className="text-lg font-medium">sourcing@afrisource.com</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">WhatsApp (Fastest)</p>
                  <p className="text-lg font-medium">+234 800 000 0000</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Office</p>
                  <p className="text-lg font-medium">
                    123 Export Way, Apapa, Lagos, Nigeria
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
