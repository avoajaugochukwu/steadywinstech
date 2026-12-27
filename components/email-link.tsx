"use client";

import { useEffect, useState } from "react";
import { DOMAIN } from "@/lib/site";

const USER = "hello";

/** The address is joined in the browser, so bots reading the HTML never see it. */
export function EmailLink({ className }: { className?: string }) {
  const [email, setEmail] = useState("");

  useEffect(() => setEmail(`${USER}@${DOMAIN}`), []);

  if (!email) return <span className={className}>{`${USER} [at] ${DOMAIN.replaceAll(".", " [dot] ")}`}</span>;

  return (
    <a href={`mailto:${email}`} className={className}>
      {email}
    </a>
  );
}
