import emailjs from '@emailjs/browser';

export async function sendBookingEmail(reservation) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    console.warn('EmailJS keys are missing in .env');
    return;
  }

  const qrPayload = `Table Reservation Pass | ID: ${reservation.id} | Restaurant: ${reservation.restaurantName} | Guest: ${reservation.fullName} | Date: ${reservation.date} | Time: ${reservation.time} | Guests: ${reservation.guests} | Status: ${reservation.status}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&color=1A3C34&bgcolor=FAF6F0&data=${encodeURIComponent(
    qrPayload
  )}`;

  const templateParams = {
    to_email: reservation.email,
    to_name: reservation.fullName,
    restaurant_name: reservation.restaurantName,
    reservation_id: reservation.id,
    location: reservation.location,
    date: reservation.date,
    time: reservation.time,
    guests: reservation.guests,
    total_amount: reservation.totalAmount,
    status: reservation.status,
    qr_code_url: qrCodeUrl,
  };

  try {
    await emailjs.send(serviceId, templateId, templateParams, publicKey);
  } catch (error) {
    console.error('Failed to send booking email:', error);
  }
}