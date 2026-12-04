import { useState } from "react";
import { CarouselSettings, type CarouselValue } from "./general/CarouselSettings";
import { EmailSettings } from "./general/EmailSettings";
import { FeedbackSettings } from "./general/FeedbackSettings";
import { LinkedInSettings } from "./general/LinkedInSettings";
import { TicketSettings } from "./general/TicketSettings";
import { SettingsNav } from "./SettingsNav";

const OPTIONS = [
  { id: "feedback", label: "Feedback" },
  { id: "ticket", label: "Ticket link" },
  { id: "carousel", label: "Carousel" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "email", label: "Email" },
];

export function GeneralSettings() {
  const [active, setActive] = useState("feedback");
  const [carousel, setCarousel] = useState<CarouselValue>({ autoplay: true, seconds: 5 });

  return (
    <div className="grid gap-6 md:grid-cols-[200px_minmax(0,1fr)]">
      <SettingsNav options={OPTIONS} active={active} onSelect={setActive} />

      {active === "feedback" ? (
        <FeedbackSettings />
      ) : active === "ticket" ? (
        <TicketSettings />
      ) : active === "carousel" ? (
        <CarouselSettings value={carousel} onChange={setCarousel} />
      ) : active === "linkedin" ? (
        <LinkedInSettings />
      ) : (
        <EmailSettings />
      )}
    </div>
  );
}
