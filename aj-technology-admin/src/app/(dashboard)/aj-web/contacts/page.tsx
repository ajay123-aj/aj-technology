"use client";

import { ContactLeadsView } from "@/components/contact-leads-client";
import { listAjWebContacts } from "@/lib/api/aj-web";

export default function AjWebContactsPage() {
  return (
    <ContactLeadsView
      sectionLabel="AJ Web"
      pageTitle="Contact leads"
      loadList={listAjWebContacts}
    />
  );
}
