"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, type FormEvent, useEffect, useState } from "react";
import { CONTACT_EMAIL, ENQUIRY_ROLES } from "@/lib/site";

const VALID_ROLES = new Set<string>(ENQUIRY_ROLES);

function RoleParamSync({ onRole }: { onRole: (role: string) => void }) {
  const searchParams = useSearchParams();
  const roleParam = searchParams.get("role");

  useEffect(() => {
    if (roleParam && VALID_ROLES.has(roleParam)) {
      onRole(roleParam);
    }
  }, [roleParam, onRole]);

  return null;
}

export function EnquiryForm() {
  const [role, setRole] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const subject =
      role === "Other"
        ? "Supply or other enquiry"
        : `Advisory enquiry - ${role}`;
    const body = Array.from(
      new FormData(form).entries(),
      ([key, value]) => `${key}: ${String(value).trim()}`
    ).join("\n\n");

    setStatus(
      `If your email app didn’t open, send your details to ${CONTACT_EMAIL}. This form does not send automatically.`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form id="enquiry" method="post" onSubmit={handleSubmit}>
      <Suspense fallback={null}>
        <RoleParamSync onRole={setRole} />
      </Suspense>
      <small>Advisory enquiry form</small>
      <label>
        Organisation
        <input type="text" maxLength={150} name="Organisation" required />
      </label>
      <label>
        Name
        <input type="text" maxLength={150} name="Name" required />
      </label>
      <label>
        Work email
        <input type="email" maxLength={150} name="Work email" required />
      </label>
      <label>
        I am a
        <select
          name="I am a"
          required
          value={role}
          onChange={(event) => setRole(event.target.value)}
        >
          <option value="">Select</option>
          {ENQUIRY_ROLES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label>
        Product or therapy area
        <input
          type="text"
          maxLength={150}
          name="Product or therapy area"
          required
        />
      </label>
      <label>
        Current market / target market
        <input
          type="text"
          maxLength={150}
          name="Current market / target market"
          required
        />
      </label>
      <label>
        Target timeline
        <input type="text" maxLength={150} name="Target timeline" required />
      </label>
      <label>
        What decision or challenge would you like help with?
        <textarea
          rows={5}
          maxLength={1400}
          name="What decision or challenge would you like help with?"
          required
        />
      </label>
      <label>
        Optional: Budget range or stage of evaluation
        <input
          type="text"
          maxLength={150}
          name="Optional: Budget range or stage of evaluation"
        />
      </label>
      <p>
        This opens your email app. Send the draft to complete your enquiry.{" "}
        <Link href="/privacy-policy">Read the privacy policy</Link>.
      </p>
      <button type="submit" disabled={!hydrated} className="btn">
        Discuss your opportunity
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
