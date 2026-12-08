import { useSiteSettings } from "@/hooks/useSiteSettings";

/**
 * Site-wide navy strip: who to call about SNAP (DSS) and about Medicaid
 * (Human Services Coalition). Values come from Supabase with code defaults,
 * so the strip is never blank.
 */
export const ContactStrip = () => {
  const { snapContact, medicaidContact } = useSiteSettings();

  return (
    <aside aria-label="Who to contact with questions" className="bg-primary px-4 py-2 text-sm text-primary-foreground">
      <ul className="container mx-auto flex flex-wrap justify-center gap-x-8 gap-y-1 text-center">
        <li>
          <strong>SNAP questions:</strong> {snapContact.label}{" "}
          <span className="whitespace-nowrap">{snapContact.phone}</span>
        </li>
        <li>
          <strong>Medicaid questions or enrollment assistance:</strong>{" "}
          <a href={medicaidContact.url} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap underline hover:no-underline">
            {medicaidContact.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          <span className="whitespace-nowrap">{medicaidContact.phone}</span>
        </li>
      </ul>
    </aside>
  );
};
