/** WhatsApp share link: opens WhatsApp with the message and URL filled in. */
export function whatsappHref(text: string, url: string) {
  return `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;
}
