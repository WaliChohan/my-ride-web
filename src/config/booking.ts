export const MYRIDE_WHATSAPP_NUMBER = "923000000000"; // Replace with official MyRide.pk WhatsApp number

export function buildWhatsAppMessageUrl(message: string) {
  return `https://wa.me/${MYRIDE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getMyRidePhoneNumber() {
  const digits = MYRIDE_WHATSAPP_NUMBER.replace(/\D/g, "");
  const nationalNumber = digits.startsWith("92") ? digits.slice(2) : digits;
  return `+92 ${nationalNumber.slice(0, 3)} ${nationalNumber.slice(3)}`;
}

export function getMyRidePhoneHref() {
  return `tel:+${MYRIDE_WHATSAPP_NUMBER.replace(/\D/g, "")}`;
}

export type BookingRequest = {
  carName: string;
  category: string;
  city: string;
  serviceMode: "Self-Drive" | "With Chauffeur";
  ratePerDay: number;
  pickupDate?: string;
};

export function buildWhatsAppBookingUrl({
  carName,
  category,
  city,
  serviceMode,
  ratePerDay,
  pickupDate,
}: BookingRequest) {
  const message = [
    "Hello MyRide.pk, I’d like to enquire about a rental.",
    `Vehicle: ${carName} (${category})`,
    `City: ${city}`,
    `Service: ${serviceMode}`,
    `Indicative daily rate: PKR ${ratePerDay.toLocaleString("en-PK")}`,
    ...(pickupDate ? [`Pickup date: ${pickupDate}`] : []),
  ].join("\n");

  return buildWhatsAppMessageUrl(message);
}
