import { trackContact, trackWhatsAppMenuOpen } from "@/lib/analytics";
import { WHATSAPP_NUMBER } from "@/data/pricing";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Map, Car, HelpCircle } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const WhatsAppButton = () => {
  const handleOptionClick = (message: string, source: string) => {
    const encodedMessage = encodeURIComponent(message);
    trackContact("whatsapp", source);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <DropdownMenu onOpenChange={(open) => { if (open) trackWhatsAppMenuOpen("WhatsAppButton"); }}>
        <DropdownMenuTrigger asChild>
          <button
            aria-label="Chat on WhatsApp"
            className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform focus:outline-none"
          >
            <WhatsAppIcon className="w-8 h-8 text-white" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" sideOffset={12} className="w-48 bg-white/95 backdrop-blur-sm border-gray-200 shadow-xl">
          <DropdownMenuItem onClick={() => handleOptionClick("I would like to book a tour", "WhatsAppButton_BookTour")} className="cursor-pointer gap-3 py-3">
            <Map className="w-4 h-4 text-[#25D366]" />
            <span className="font-medium text-gray-700">Book Tour</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleOptionClick("I would like to book a taxi", "WhatsAppButton_BookTaxi")} className="cursor-pointer gap-3 py-3">
            <Car className="w-4 h-4 text-[#25D366]" />
            <span className="font-medium text-gray-700">Book Taxi</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleOptionClick("Hi, I have an inquiry", "WhatsAppButton_Other")} className="cursor-pointer gap-3 py-3">
            <HelpCircle className="w-4 h-4 text-[#25D366]" />
            <span className="font-medium text-gray-700">Other</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default WhatsAppButton;
