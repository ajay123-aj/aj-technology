"use client";

import { ContactLeadsView } from "@/components/contact-leads-client";
import { listAjEmailEditorContacts } from "@/lib/api/aj-email-editor";

export default function AjEmailEditorContactsPage() {
  return (
    <ContactLeadsView
      sectionLabel="AJ Email Editor"
      pageTitle="Contact leads"
      loadList={listAjEmailEditorContacts}
    />
  );
}
