import "../../styles/contact-us/LocationMap.scss";

type LocationMapProps = {
    address: string;
};

export default function LocationMap({ address }: LocationMapProps) {
    const encodedAddress = encodeURIComponent(address);
    const mapUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;

    return (
        <section className="location-map-card" aria-labelledby="location-map-heading">
            <h2 id="location-map-heading">Location Map</h2>
            <div className="location-map-embed">
                <iframe
                    title={`Google Maps location: ${address}`}
                    src={mapUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                />
            </div>
            <a className="location-map-directions" href={directionsUrl} target="_blank" rel="noreferrer">
                Get directions
            </a>
        </section>
    );
}
