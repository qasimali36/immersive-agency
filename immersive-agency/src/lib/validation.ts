import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().optional().or(z.literal("")),
  website: z.string().optional().or(z.literal("")),
  country: z.string().optional().or(z.literal("")),
  industry: z.string().optional().or(z.literal("")),
  services: z.array(z.string()).min(1, "Please select at least one service."),
  budget: z.string().optional().or(z.literal("")),
  message: z.string().min(10, "Please tell us a bit more (at least 10 characters)."),
  preferredContact: z.string().optional().or(z.literal("")),
  sourcePage: z.string().optional().or(z.literal("")),
  sourceService: z.string().optional().or(z.literal("")),
  type: z.enum(["project", "consultation", "contact", "booking"]).default("project"),
  preferredDate: z.string().optional().or(z.literal("")),
  preferredTime: z.string().optional().or(z.literal("")),
  timezone: z.string().optional().or(z.literal("")),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const bookingSchema = leadSchema.extend({
  preferredDate: z.string().min(1, "Please select a date."),
  preferredTime: z.string().min(1, "Please select a time."),
  timezone: z.string().min(1, "Please select a time zone."),
});
