"use client";

import { useRef, useState, type FormEvent, type ReactNode, type Ref } from "react";
import { flushSync } from "react-dom";
import { HONEYPOT_NAME } from "@/app/api/contact/enquiry";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { enquiryFields, enquiryMessages, type EnquiryField } from "@/data/contact";
import { cx } from "@/lib/cx";

/**
 * The answer to the last attempt. While it is `idle` the stylesheet decides: after a native post the page's fragment
 * reveals the note for the outcome.
 */
type Outcome = "idle" | "done" | "fail";

function Field({ field: { id, name, label, control, type, required, maxLength, full } }: { field: EnquiryField }) {
  const Control = control;
  return (
    <div className={cx("form_field", full && "is-full")}>
      <label htmlFor={id} className="form_label">
        {label}
      </label>
      <Control
        className={cx("form_input", control === "textarea" && "form_textarea", "form-control")}
        maxLength={maxLength}
        name={name}
        placeholder=""
        type={control === "input" ? type : undefined}
        id={id}
        required={required}
      />
    </div>
  );
}

interface NoteProps {
  id: string;
  className: string;
  label: string;
  /** `undefined` leaves the note to the stylesheet. */
  shown: boolean | undefined;
  ref: Ref<HTMLDivElement>;
  children: ReactNode;
}

/** Result message of the form: a focusable, labelled region so the answer can be announced. */
function Note({ id, className, label, shown, ref, children }: NoteProps) {
  const style = shown === undefined ? undefined : { display: shown ? "block" : "none" };

  return (
    <div ref={ref} id={id} className={className} style={style} tabIndex={-1} role="region" aria-label={label}>
      <div>{children}</div>
    </div>
  );
}

/** Reads the fields into the JSON payload `/api/contact` expects. */
function readEnquiry(form: HTMLFormElement): Record<string, FormDataEntryValue | null> {
  const data = new FormData(form);
  return Object.fromEntries([
    ...enquiryFields.map(({ key, name }) => [key, data.get(name)]),
    [HONEYPOT_NAME, data.get(HONEYPOT_NAME)],
  ]);
}

/**
 * The enquiry form. Native validation runs first; a valid submission is posted to `/api/contact`. Success hides the
 * form and shows the thank-you note, failure shows the error note above a form that stays usable (an earlier note stays
 * up until the next answer replaces it). The note that appears takes focus. Without the script the form posts natively
 * to the same route, which sends the visitor back to the note's id.
 */
export function EnquiryForm() {
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const sending = useRef(false);
  const doneRef = useRef<HTMLDivElement>(null);
  const failRef = useRef<HTMLDivElement>(null);

  const noteShown = (note: Outcome) => (outcome === "idle" ? undefined : outcome === note);

  function settle(next: Exclude<Outcome, "idle">) {
    flushSync(() => setOutcome(next));
    (next === "done" ? doneRef : failRef).current?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    sending.current = true;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(readEnquiry(event.currentTarget)),
      });
      settle(response.ok ? "done" : "fail");
    } catch {
      settle("fail");
    } finally {
      sending.current = false;
    }
  }

  return (
    <div className="form-block form-shell">
      <form
        id="email-form"
        name="email-form"
        action="/api/contact"
        method="post"
        aria-label="Email Form"
        className="form_grid"
        style={outcome === "done" ? { display: "none" } : undefined}
        onSubmit={submit}
      >
        <div hidden>
          <input name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" />
        </div>
        {enquiryFields.map((field) => (
          <Field key={field.id} field={field} />
        ))}
        <SubmitButton>{"Let's talk"}</SubmitButton>
      </form>
      <Note ref={doneRef} id="enquiry-sent" className="form-done" label="Email Form success" shown={noteShown("done")}>
        {enquiryMessages.done}
      </Note>
      <Note ref={failRef} id="enquiry-failed" className="form-fail" label="Email Form failure" shown={noteShown("fail")}>
        {enquiryMessages.fail}
      </Note>
    </div>
  );
}
