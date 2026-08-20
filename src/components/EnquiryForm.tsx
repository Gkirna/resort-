"use client";

import { Mail } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";

import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/cn";
import {
  EMPTY_ENQUIRY,
  buildEnquiryMessage,
  mailtoUrl,
  todayIso,
  validateEnquiry,
  type EnquiryField,
  type EnquiryValues,
} from "@/lib/enquiry";
import { whatsappUrl } from "@/lib/whatsappUrl";
import type { EnquiryConfig } from "@/types/resort";

type Channel = "whatsapp" | "email";

interface EnquiryFormProps {
  config: EnquiryConfig;
  interests: string[];
  whatsappNumber: string;
  email: string;
}

const inputClass =
  "block w-full rounded-xl border border-stone-500 bg-cream-100/70 px-4 py-3 text-base text-charcoal transition-colors duration-200 placeholder:text-stone-600/70 hover:border-stone-600 focus:border-forest-600 focus:bg-cream-50 aria-[invalid=true]:border-error-600";

/**
 * Enquiry form with no backend: the fields are composed into a message and
 * handed to WhatsApp or the visitor's email app, whichever button they press.
 */
export function EnquiryForm({
  config,
  interests,
  whatsappNumber,
  email,
}: EnquiryFormProps) {
  const [values, setValues] = useState<EnquiryValues>(EMPTY_ENQUIRY);
  const [errors, setErrors] = useState<Partial<Record<EnquiryField, string>>>(
    {},
  );
  const [sent, setSent] = useState<{ channel: Channel; url: string } | null>(
    null,
  );
  // Computed after mount so server and client markup match.
  const [minDate, setMinDate] = useState<string>();
  const formRef = useRef<HTMLFormElement>(null);
  const idBase = useId();

  useEffect(() => {
    const id = requestAnimationFrame(() => setMinDate(todayIso()));
    return () => cancelAnimationFrame(id);
  }, []);

  const fieldId = (field: EnquiryField) => `${idBase}-${field}`;

  const update =
    (field: EnquiryField) =>
    (
      event: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = event.target.value;
      setValues((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
      if (sent) setSent(null);
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const channel: Channel =
      submitter instanceof HTMLButtonElement && submitter.value === "email"
        ? "email"
        : "whatsapp";

    const nextErrors = validateEnquiry(values, config.errors);
    // Commit the error state before moving focus so assistive tech reads the
    // field's aria-invalid / description at the moment it receives focus.
    flushSync(() => setErrors(nextErrors));
    const firstInvalid = (Object.keys(nextErrors) as EnquiryField[])[0];
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`#${CSS.escape(fieldId(firstInvalid))}`)
        ?.focus();
      return;
    }

    const labels = Object.fromEntries(
      (Object.keys(config.fields) as EnquiryField[]).map((key) => [
        key,
        config.fields[key].label,
      ]),
    ) as Record<EnquiryField, string>;
    const message = buildEnquiryMessage(values, labels, config.intro);

    const url =
      channel === "whatsapp"
        ? whatsappUrl(whatsappNumber, message)
        : mailtoUrl(email, config.emailSubject, message);

    setSent({ channel, url });
    if (channel === "whatsapp") {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = url;
    }
  };

  const errorId = (field: EnquiryField) => `${fieldId(field)}-error`;

  const field = (
    name: EnquiryField,
    control: (props: {
      id: string;
      "aria-invalid": boolean | undefined;
      "aria-describedby": string | undefined;
      className: string;
    }) => ReactNode,
    options?: { required?: boolean; className?: string },
  ) => {
    const error = errors[name];
    return (
      <div className={cn("min-w-0", options?.className)}>
        <label
          htmlFor={fieldId(name)}
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          {config.fields[name].label}
          {options?.required ? (
            <span className="text-gold-700" aria-hidden="true">
              {" "}
              *
            </span>
          ) : null}
        </label>
        {control({
          id: fieldId(name),
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId(name) : undefined,
          className: inputClass,
        })}
        {error ? (
          <p
            id={errorId(name)}
            role="alert"
            className="mt-1.5 text-sm text-error-600"
          >
            {error}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-stone-200/70 bg-cream-50 p-6 shadow-lift sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {field(
          "name",
          (props) => (
            <input
              {...props}
              type="text"
              name="name"
              autoComplete="name"
              required
              placeholder={config.fields.name.placeholder}
              value={values.name}
              onChange={update("name")}
            />
          ),
          { required: true },
        )}
        {field(
          "phone",
          (props) => (
            <input
              {...props}
              type="tel"
              name="phone"
              inputMode="tel"
              autoComplete="tel"
              required
              placeholder={config.fields.phone.placeholder}
              value={values.phone}
              onChange={update("phone")}
            />
          ),
          { required: true },
        )}
        {field("checkIn", (props) => (
          <input
            {...props}
            type="date"
            name="checkIn"
            min={minDate}
            value={values.checkIn}
            onChange={update("checkIn")}
          />
        ))}
        {field("checkOut", (props) => (
          <input
            {...props}
            type="date"
            name="checkOut"
            min={values.checkIn || minDate}
            value={values.checkOut}
            onChange={update("checkOut")}
          />
        ))}
        {field("guests", (props) => (
          <input
            {...props}
            type="number"
            name="guests"
            inputMode="numeric"
            min={1}
            max={50}
            placeholder={config.fields.guests.placeholder}
            value={values.guests}
            onChange={update("guests")}
          />
        ))}
        {field("interest", (props) => (
          <select
            {...props}
            name="interest"
            value={values.interest}
            onChange={update("interest")}
            className={cn(
              props.className,
              !values.interest && "text-stone-600",
            )}
          >
            <option value="">{config.interestPlaceholder}</option>
            {interests.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ))}
        {field(
          "message",
          (props) => (
            <textarea
              {...props}
              name="message"
              rows={4}
              maxLength={1000}
              placeholder={config.fields.message.placeholder}
              value={values.message}
              onChange={update("message")}
              className={cn(props.className, "resize-y")}
            />
          ),
          { className: "sm:col-span-2" },
        )}
      </div>

      <p className="mt-5 text-xs text-stone-600">{config.note}</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {/* WhatsApp first so pressing Enter in a field submits via WhatsApp. */}
        <Button
          type="submit"
          name="channel"
          value="whatsapp"
          variant="primary"
          size="lg"
          className="w-full sm:flex-1"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {config.submitWhatsAppLabel}
        </Button>
        <Button
          type="submit"
          name="channel"
          value="email"
          variant="secondary"
          size="lg"
          className="w-full sm:flex-1"
        >
          <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          {config.submitEmailLabel}
        </Button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={cn(
          "mt-4 text-center text-sm text-forest-600",
          !sent && "sr-only",
        )}
      >
        {sent ? (
          <>
            {sent.channel === "whatsapp"
              ? config.successWhatsApp
              : config.successEmail}{" "}
            <a
              href={sent.url}
              {...(sent.channel === "whatsapp"
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="font-semibold underline underline-offset-4 hover:text-forest-800"
            >
              {config.fallbackLabel}
            </a>
          </>
        ) : null}
      </p>
    </form>
  );
}
