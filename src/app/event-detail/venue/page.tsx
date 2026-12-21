import { MapPin, Navigation } from 'lucide-react';

const venueDetails = {
  name: 'ITC Maratha',
  address:
    'Chhatrapati Shivaji Maharaj Int’l Airport Rd, near International Airport, Ashok Nagar, Andheri East, Mumbai, Maharashtra 400099',
};

export default function VenuePage() {
  const mapLocation = encodeURIComponent(`${venueDetails.name}, ${venueDetails.address}`);
  // const googleMapUrl = 'https://maps.google.com/maps?ll=19.1031,72.8697&z=16&output=embed';

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapLocation}`;

  return (
    <main className="venue-page">
      <section className="venue-section">
        <div className="venue-header">
          {/* <span className="venue-header-label">Event Location</span> */}

          <h1>Venue</h1>

          <div className="venue-header-line" />
        </div>

        <div className="venue-container">
          {/* <div className="venue-map-column">
            <div className="venue-map-wrapper">
              <iframe
                src={googleMapUrl}
                title="ITC Maratha location"
                className="venue-map"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div> */}

          <div className="venue-map-column">
            <div className="venue-map-wrapper">
              <img
                src="/assets/exteior.png"
                alt="ITC Maratha Hotel venue"
                className="venue-map"
                loading="lazy"
              />
            </div>
          </div>

          <div className="venue-information">
            <span className="venue-information-label">Address:</span>

            <div className="venue-name-row">
              <div className="venue-icon-box">
                <MapPin size={22} strokeWidth={2.2} />
              </div>

              <div>
                <h2>{venueDetails.name}</h2>
                <p>{venueDetails.address}</p>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="venue-direction-button"
            >
              <Navigation size={17} strokeWidth={2.3} />
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
