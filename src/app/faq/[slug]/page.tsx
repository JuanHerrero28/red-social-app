import FAQSection from "@/components/faq/FAQSection";
import faqsApi from "@/services/faqs/faqs.service";

export default async function FAQPage({
  params,
}: {
  params: { slug: string };
}) {
  const faqPages = await faqsApi.getFAQPages();
  const faqPage = faqPages.data.find((page) => page.slug === `/${params.slug}`);

  return (
    <>
      <main>
        <FAQSection sections={faqPages.data} />
        <section className="flex flex-col">
          <h2>{faqPage?.title}</h2>
          <div>
            {faqPage?.body.map((block, index) => (
              <p key={index}>
                {block.children.map((child, childIndex) =>
                  child.bold ? (
                    <strong key={childIndex}>{child.text}</strong>
                  ) : (
                    child.text
                  )
                )}
              </p>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
