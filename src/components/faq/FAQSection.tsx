import { FAQPageType } from "@/types/faq.types";
import FAQCard from "./FAQCard";

type FAQSectionProps = {
  sections: FAQPageType[];
};

const FAQSection = ({ sections }: FAQSectionProps) => {
  return (
    <section>
      <h1 className="mb-4">Preguntas frecuentes</h1>
      <div className="grid grid-cols-12 gap-4">
        {sections.map((section) => (
          <FAQCard
          key={section.documentId} // Ya no usamos attributes.slug
          label={section.title} // Accedemos directamente a title
          href={`/faq${section.slug}` || "#"} // Evita problemas si slug es null
        />
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
