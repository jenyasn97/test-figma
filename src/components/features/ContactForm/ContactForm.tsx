import { useContactForm } from "@/hooks/useContactForm";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const { formState, setFormState, formStatus, handleSubmit } = useContactForm();

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-[400px] flex-col items-end gap-6"
    >
      <div className="flex w-full flex-col gap-2">
        <label
          htmlFor="name"
          className="font-nunito text-[16px] font-semibold leading-[1.36] text-font-high-emphasis"
        >
          Name
        </label>
        <input
          id="name"
          type="text"
          required
          value={formState.name}
          onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
          className="h-10 w-full rounded-lg border border-stroke bg-white px-4 py-2 sm:w-[400px]"
        />
      </div>
      <div className="flex w-full flex-col gap-2">
        <label
          htmlFor="email"
          className="font-nunito text-[16px] font-semibold leading-[1.36] text-font-high-emphasis"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={formState.email}
          onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
          className="h-10 w-full rounded-lg border border-stroke bg-white px-4 py-2 sm:w-[400px]"
        />
      </div>
      <div className="flex w-full flex-col gap-2">
        <label
          htmlFor="message"
          className="font-nunito text-[16px] font-semibold leading-[1.36] text-font-high-emphasis"
        >
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          required
          value={formState.message}
          onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
          className="h-40 w-full resize-none rounded-lg border border-stroke bg-white px-4 py-3 sm:w-[400px]"
        />
      </div>
      {formStatus === "success" && (
        <p className="w-full text-center text-green-600">Сообщение отправлено!</p>
      )}
      {formStatus === "error" && (
        <p className="w-full text-center text-red-600">Ошибка отправки. Попробуйте позже.</p>
      )}
      <Button type="submit" disabled={formStatus === "loading"}>
        {formStatus === "loading" ? "Отправка…" : "Send"}
      </Button>
    </form>
  );
}
