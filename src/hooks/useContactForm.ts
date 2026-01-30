import { useState } from "react";
import { FORM_API_URL } from "@/constants/api";
import type { ContactFormState, FormStatus } from "@/types/form";

export function useContactForm() {
  const [formState, setFormState] = useState<ContactFormState>({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("loading");
    try {
      const res = await fetch(FORM_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      if (!res.ok) throw new Error("Request failed");
      setFormStatus("success");
      setFormState({ name: "", email: "", message: "" });
    } catch {
      setFormStatus("error");
    }
  };

  return { formState, setFormState, formStatus, handleSubmit };
}
