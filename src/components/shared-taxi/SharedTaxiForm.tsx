import { useId, useState } from "react";
import { format, startOfDay } from "date-fns";
import { ArrowUpDown, CalendarIcon, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { generateWhatsAppURL } from "@/data/pricing";
import {
  MAX_SEATS,
  MIN_SEATS,
  SHARED_PRICES_CONFIRMED,
  SHOW_SHARED_PRICES,
  buildSharedTaxiMessage,
  changeSharedPickup,
  findSharedRoute,
  formatSeats,
  formatSharedPrice,
  getSharedDestinations,
  sharedPlaces,
  type SharedPlace,
  type SharedTrip,
} from "@/data/sharedTaxi";
import { trackContact } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface SharedTaxiFormProps {
  trip: SharedTrip;
  onTripChange: (trip: SharedTrip) => void;
  /** Where the form is shown, for analytics. */
  trackSource: string;
}

const allPlaces = Object.keys(sharedPlaces) as SharedPlace[];

/** Today's calendar date in Sri Lanka, whatever time zone the traveler is in. */
const getSriLankaToday = () =>
  startOfDay(new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" })));

const SharedTaxiForm = ({ trip, onTripChange, trackSource }: SharedTaxiFormProps) => {
  const id = useId();
  const [date, setDate] = useState<Date>();
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [seats, setSeats] = useState(MIN_SEATS);
  const [pickupDetails, setPickupDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Radix Select emits an empty value when its options and value change together
  // (for example when a route is picked from the page's list). Ignore it, or the
  // traveler's choice would be wiped.
  const handleFromChange = (from: SharedPlace | "") => {
    if (from) onTripChange(changeSharedPickup(trip, from));
  };
  const handleToChange = (to: SharedPlace | "") => {
    if (to) onTripChange({ ...trip, to });
  };

  const route = findSharedRoute(trip);
  const tripError = submitted && !route ? "Choose where you are going." : undefined;
  const dateError = submitted && !date ? "Choose your travel date." : undefined;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (!route || !date || !trip.from || !trip.to) return;

    const message = buildSharedTaxiMessage({
      from: trip.from,
      to: trip.to,
      pricePerSeat: route.pricePerSeat,
      date: format(date, "EEE, d MMMM yyyy"),
      seats,
      pickupDetails,
    });
    trackContact("whatsapp", trackSource);
    window.open(generateWhatsAppURL(message), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <p className="text-sm leading-6 text-muted-foreground">
        Share the ride and pay only for your seats.{" "}
        <strong className="font-semibold text-foreground">Minimum {MIN_SEATS} seats per booking.</strong>
      </p>

      {/* Route */}
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1 space-y-3">
          <div>
            <FieldLabel htmlFor={`${id}-from`}>From</FieldLabel>
            <Select
              value={trip.from}
              onValueChange={handleFromChange}
            >
              <SelectTrigger id={`${id}-from`} className="h-12 rounded-xl">
                <SelectValue placeholder="Choose pickup" />
              </SelectTrigger>
              <SelectContent>
                {allPlaces.map((place) => (
                  <SelectItem key={place} value={place}>{sharedPlaces[place]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <FieldLabel htmlFor={`${id}-to`}>To</FieldLabel>
            <Select
              value={trip.to}
              onValueChange={handleToChange}
            >
              <SelectTrigger
                id={`${id}-to`}
                aria-invalid={!!tripError}
                aria-describedby={tripError ? `${id}-to-error` : undefined}
                className={cn("h-12 rounded-xl", tripError && "border-destructive")}
              >
                <SelectValue placeholder="Where are you going?" />
              </SelectTrigger>
              <SelectContent>
                {getSharedDestinations(trip.from).map((place) => (
                  <SelectItem key={place} value={place}>{sharedPlaces[place]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldError id={`${id}-to-error`}>{tripError}</FieldError>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Swap pickup and destination"
          disabled={!route}
          onClick={() => onTripChange({ from: trip.to, to: trip.from })}
          className="mt-5 h-11 w-11 shrink-0 rounded-full"
        >
          <ArrowUpDown aria-hidden="true" />
        </Button>
      </div>

      {/* Date and seats */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor={`${id}-date`}>Travel date</FieldLabel>
          <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
            <PopoverTrigger asChild>
              <Button
                id={`${id}-date`}
                type="button"
                variant="outline"
                aria-describedby={dateError ? `${id}-date-error` : undefined}
                className={cn(
                  "h-12 w-full justify-start rounded-xl px-3 font-normal",
                  !date && "text-muted-foreground",
                  dateError && "border-destructive",
                )}
              >
                <CalendarIcon aria-hidden="true" />
                {date ? format(date, "EEE, d MMM yyyy") : "Choose a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                disabled={{ before: getSriLankaToday() }}
                onSelect={(day) => {
                  if (day) setDate(day);
                  setCalendarOpen(false);
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <FieldError id={`${id}-date-error`}>{dateError}</FieldError>
        </div>

        <div role="group" aria-labelledby={`${id}-seats`}>
          <span id={`${id}-seats`} className="mb-1 block text-xs font-medium text-muted-foreground">
            Number of seats (minimum {MIN_SEATS})
          </span>
          <div className="flex h-12 items-center justify-between rounded-xl border border-input px-0.5">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Remove one seat"
              disabled={seats <= MIN_SEATS}
              onClick={() => setSeats((current) => Math.max(MIN_SEATS, current - 1))}
              className="h-11 w-11 rounded-lg"
            >
              <Minus aria-hidden="true" />
            </Button>
            <output aria-live="polite" className="text-sm font-semibold">{formatSeats(seats)}</output>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Add one seat"
              disabled={seats >= MAX_SEATS}
              onClick={() => setSeats((current) => Math.min(MAX_SEATS, current + 1))}
              className="h-11 w-11 rounded-lg"
            >
              <Plus aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      <div>
        <FieldLabel htmlFor={`${id}-details`}>Hotel name or flight number (optional)</FieldLabel>
        <Input
          id={`${id}-details`}
          value={pickupDetails}
          onChange={(event) => setPickupDetails(event.target.value)}
          maxLength={120}
          placeholder={trip.from === "airport" ? "Example: UL 504" : "Example: your hotel name"}
          className="h-12 rounded-xl"
        />
      </div>

      {/* Price */}
      {route && SHOW_SHARED_PRICES && (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3">
          <div className="text-sm">
            <p className="font-medium text-foreground">
              {formatSharedPrice(route.pricePerSeat)} per person × {formatSeats(seats)}
            </p>
            <p className="text-xs text-foreground/70">
              {SHARED_PRICES_CONFIRMED ? "One way" : "Sample price. We confirm the real price on WhatsApp."}
            </p>
          </div>
          <p className="shrink-0 text-2xl font-bold text-foreground">
            {formatSharedPrice(route.pricePerSeat * seats)}
          </p>
        </div>
      )}

      <div>
        <Button
          type="submit"
          className="h-12 w-full rounded-xl bg-[#15803D] text-base font-semibold text-white hover:bg-[#166534]"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          Check availability on WhatsApp
        </Button>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Opens WhatsApp with your trip filled in. Add your preferred time and luggage, then send. No payment now.
        </p>
      </div>
    </form>
  );
};

const FieldLabel = ({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) => (
  <label htmlFor={htmlFor} className="mb-1 block text-xs font-medium text-muted-foreground">
    {children}
  </label>
);

const FieldError = ({ id, children }: { id: string; children?: string }) =>
  children ? (
    <p id={id} role="alert" className="mt-1 text-xs font-medium text-destructive">
      {children}
    </p>
  ) : null;

export default SharedTaxiForm;
