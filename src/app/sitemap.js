export default function sitemap() {
  const base = "https://anujpaul.vercel.app";
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/projects/linkup`, lastModified: new Date() },
    { url: `${base}/projects/thinkshare`, lastModified: new Date() },
    { url: `${base}/projects/book-chimp`, lastModified: new Date() },
  ];
}