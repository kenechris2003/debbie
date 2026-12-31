/**
 * Links only appear on the site once they have a value here.
 * CV: put the file in /public and set cv to "/deborah-ifeoluwa-cv.pdf".
 */
export const site = {
  name: "Deborah Ifeoluwa",
  role: "Brand & Content Marketing Strategist",
  email: "deborahkiitan0728@gmail.com",
  whatsapp: "https://wa.me/2349021915571" as string | null,
  /** Formspree form carried over from the previous portfolio. */
  formEndpoint: "https://formspree.io/f/mdapavpe",
  linkedin: "https://www.linkedin.com/in/deborah-ifeoluwaaa" as string | null,
  instagram: null as string | null, // [PLACEHOLDER] full profile URL
  cv: null as string | null, // [PLACEHOLDER] path to the PDF
  booking: null as string | null, // [PLACEHOLDER] optional booking link
};

/** Absolute when NEXT_PUBLIC_SITE_URL is set, otherwise a plain path. */
export const absoluteUrl = (path: string) =>
  process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(path, process.env.NEXT_PUBLIC_SITE_URL).href
    : path;
