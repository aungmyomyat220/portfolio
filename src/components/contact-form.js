"use client";
import {useState} from "react";
import {useTranslations} from "next-intl";
import {sendMailHook} from "../../hook/sendMailHook";

const LABEL = "flex flex-col gap-1.5 font-semibold";
const FIELD = "rounded-md bg-white px-4 font-normal text-night";

export default function ContactForm() {
  const t = useTranslations("Contact");
  const [status, setStatus] = useState("idle");

  // Limits match the checks in /api/contact.
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await sendMailHook(Object.fromEntries(new FormData(form)));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <label className={LABEL}>
        {t("name")}
        <input type="text" name="name" autoComplete="name" required maxLength={100} className={`${FIELD} h-[54px]`}/>
      </label>
      <label className={LABEL}>
        {t("email")}
        <input type="email" name="email" autoComplete="email" required maxLength={254} className={`${FIELD} h-[54px]`}/>
      </label>
      <label className={LABEL}>
        {t("message")}
        <textarea name="content" rows={5} required maxLength={5000} className={`${FIELD} resize-y py-3.5`}/>
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          aria-disabled={status === "sending"}
          className="min-h-[60px] rounded-md bg-orange px-[34px] text-night text-[19px] font-bold transition-transform active:scale-96 aria-disabled:opacity-70"
        >
          {t(status === "sending" ? "sending" : "send")}
        </button>
        <span role="status" className="flex-1 basis-60">
          {(status === "sent" || status === "failed") && t(status)}
        </span>
      </div>
    </form>
  );
}
