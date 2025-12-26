import { SiWhatsapp } from "react-icons/si";

export default function WhatsAppButton() {
  const handleClick = () => {
    window.open("https://wa.me/15551234567?text=Assalamu%20Alaikum!%20I%20am%20interested%20in%20learning%20Quran.", "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      data-testid="button-whatsapp"
      aria-label="Chat on WhatsApp"
    >
      <SiWhatsapp className="h-7 w-7" />
    </button>
  );
}
