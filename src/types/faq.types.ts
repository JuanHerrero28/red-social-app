export type FAQPageType = {
    id: number;
    documentId: string;
    title: string;
    body: { type: string; children: { type: string; text: string; bold?: boolean }[] }[];
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    slug: string | null;
  };
  