"use server";

import { deliverLead } from "@/lib/leads";

const LIMITS = { name: 120, business: 160, email: 254, phone: 32, message: 5000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData, key) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, LIMITS[key]) : "";
}

export async function submitContact(prevState, formData) {
  // Honeypot: real visitors never see or fill this field.
  if (formData.get("company_site")) {
    return { status: "success", firstName: "" };
  }

  const values = {
    name: field(formData, "name"),
    business: field(formData, "business"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    message: field(formData, "message"),
  };

  const errors = {};
  if (!values.name) errors.name = "Please tell us your name.";
  if (!values.email) errors.email = "Please add an email so Wes can reply.";
  else if (!EMAIL_PATTERN.test(values.email))
    errors.email = "That email address doesn't look quite right.";
  if (values.phone && values.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please double-check the phone number.";

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, values };
  }

  const result = await deliverLead(values);

  if (!result.ok) {
    return { status: "error", values };
  }

  return { status: "success", firstName: values.name.split(/\s+/)[0] };
}
