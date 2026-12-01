// src/pages/TermsOfServicePage.jsx

import LegalPageLayout from './LegalPageLayout'
import { CONTACT } from '../data/destinations'

export default function TermsOfServicePage() {
    return (
        <LegalPageLayout eyebrow="Legal" title="Terms of Service" updated="30 November 2026">
            <p>
                By using TripSignature, you agree to the terms below. If you don't agree with any part of
                them, please don't use the site.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#040809] pt-2">Using this site</h2>
            <p>
                Destination pages, pricing, and itineraries are provided for planning purposes and are
                subject to change. Submitting an enquiry does not confirm a booking — a member of our team
                will follow up to finalise details, availability, and final pricing.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#040809] pt-2">
                Final Itinerary &amp; Package Confirmation
            </h2>
            <p>
                All package details, itineraries, prices, and inclusions displayed on our website are
                provided for destination exploration and general reference purposes only. These details
                are not final or guaranteed and may vary depending on travel dates, availability,
                seasonal conditions, and customer preferences.
            </p>
            <p>
                The final package price, itinerary, inclusions, exclusions, accommodation,
                transportation, and other services will be confirmed separately through the official
                itinerary shared by our team before booking confirmation.
            </p>
            <p>
                Customers are requested to consider the final shared itinerary as the official reference
                for their selected travel package.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#040809] pt-2">Accounts</h2>
            <p>
                You're responsible for keeping your account credentials secure. Please provide accurate
                information when signing up and submitting enquiries, so we can actually help you plan
                your trip.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#040809] pt-2">Reviews</h2>
            <p>
                Reviews should reflect a genuine experience and stay respectful. We reserve the right to
                remove reviews that are abusive, spam, or clearly not based on an actual trip. You can edit
                or delete your own reviews at any time.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#040809] pt-2">Cancellation &amp; Refund Policy</h2>
            <p>
                This policy explains how cancellations, changes and refunds work for every tour package, trek, pilgrimage and travel service booked with TripSignature, operated by Trip Signature, Gurgaon, India. By paying an advance or confirming a booking, you (&ldquo;the traveller&rdquo;) agree to this policy and to our Terms of Service.
            </p>
            <p>
                <b>How to cancel:</b> Send your cancellation request in writing by email to {CONTACT.email} or by WhatsApp to +91 78500 77928, quoting your booking ID. The cancellation date is the date we receive your written request. Phone calls alone are not treated as a cancellation.
            </p>
            <h3 className="font-semibold text-[#040809] pt-1">Booking and payment</h3>
            <ul className="list-disc pl-5 space-y-1.5">
                <li>To confirm your booking, the booking amount per person must be paid at the time of reservation.</li>
                <li>The remaining balance must be paid at least 7 days before the departure date. For last-minute bookings, full payment must be made at least 48 hours before the trip begins.</li>
                <li>No outstanding payment will be accepted once the trip has started.</li>
                <li>If you ask TripSignature to book your train, bus or flight tickets, the full ticket amount must be paid in advance at the time of booking.</li>
                <li>If the balance is not paid within these timelines, your booking may be cancelled.</li>
                <li>Credit card payments may attract extra processing charges from the payment gateway or card issuer. These charges are paid by the guest.</li>
            </ul>
            <h3 className="font-semibold text-[#040809] pt-1">Cancellation by the guest</h3>
            <p>
                Cancellation charges are based on the total trip cost and on when we receive your cancellation request.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
                <li>15 days or more before departure: 50% of total trip cost</li>
                <li>7 days before departure: 30% of total trip cost</li>
                <li>Within 48 hours of departure: 100% of total trip cost (no refund)</li>
            </ul>
            <p>
                The remaining amount after cancellation charges is handled as described under Refunds below.
            </p>
            <h3 className="font-semibold text-[#040809] pt-1">Refunds</h3>
            <ul className="list-disc pl-5 space-y-1.5">
                <li><b>If you cancel:</b> The booking amount is non-refundable. Instead, TripSignature will issue a travel voucher of the same value, which you can use for any future trip, subject to availability and the voucher&rsquo;s validity.</li>
                <li><b>If TripSignature cancels the trip:</b> You may choose either a full refund of the booking amount or a travel voucher of the same value.</li>
                <li><b>Flight, train and bus tickets:</b> If tickets booked through TripSignature are cancelled, the refund follows the airline, railway or bus operator&rsquo;s own cancellation policy.</li>
            </ul>
            <p>
                TripSignature is not responsible for the refund policies or processing times of third-party transport providers. Once we receive the eligible refund from the provider, we will transfer it to you.
            </p>
            <h3 className="font-semibold text-[#040809] pt-1">Rescheduling</h3>
            <ul className="list-disc pl-5 space-y-1.5">
                <li>You may reschedule your trip up to 7 days before the departure date.</li>
                <li>A rescheduling charge of 15% of the total trip cost applies, to cover hotel, transport and operational costs.</li>
                <li>Rescheduling requests made within 7 days of departure may not be accepted. They will be treated as a cancellation.</li>
            </ul>
            <h3 className="font-semibold text-[#040809] pt-1">Weather and government restrictions</h3>
            <p>
                TripSignature may cancel, postpone or change a trip because of circumstances beyond its control. These include heavy rainfall, floods, landslides, government restrictions, national emergencies, road closures and rallies. In such cases, TripSignature may offer another travel date or an alternative trip, subject to availability.
            </p>
            <p>
                TripSignature may also change the accommodation, transport or itinerary if needed for the safety and convenience of guests. These decisions are made in the guests&rsquo; best interest, with safety as the highest priority.
            </p>
            <h3 className="font-semibold text-[#040809] pt-1">Health and medical</h3>
            <ul className="list-disc pl-5 space-y-1.5">
                <li>Every guest is responsible for their own health, fitness and medical condition before and during the trip.</li>
                <li>Guests booking adventure or trekking trips must make sure they are physically fit for the activities in the itinerary.</li>
                <li>TripSignature is not liable for any illness, injury, accident, medical emergency, disability or death during the trip.</li>
                <li>Guests should carry their personal medicines, follow medical advice, and take travel or medical insurance where needed.</li>
            </ul>
            <h3 className="font-semibold text-[#040809] pt-1">Contact and grievances</h3>
            <p>
                For cancellations, refund status or any complaint, contact us:
                <br />WhatsApp / Phone: +91 78500 77928
                <br />Email: {CONTACT.email}
                <br />Address: D-Block Sheetala Colony, Gurgaon, India
            </p>
            <p>
                We will acknowledge every complaint within 48 hours and aim to resolve it within 15 working days. This policy is governed by the laws of India, and any dispute is subject to the jurisdiction of the courts in Gurgaon, Haryana. We may update this policy from time to time. The version on our website on the date of your booking applies to that booking.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#040809] pt-2">Liability</h2>
            <p>
                Travel involves inherent risk. TripSignature helps plan and coordinate trips, but is not
                liable for circumstances outside our control — weather, third-party service providers,
                government restrictions, and similar events.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#040809] pt-2">Questions</h2>
            <p>
                Reach out at{' '}
                <a href={`mailto:${CONTACT.email}`} className="text-[#040809] font-medium underline">
                    {CONTACT.email}
                </a>{' '}
                if anything here needs clarifying.
            </p>
        </LegalPageLayout>
    )
}