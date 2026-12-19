import "../../styles/contact-us/LocationMap.scss";

export default function LocationMap() {
    return (
        <section className="location-map-card" aria-labelledby="location-map-heading">
            <h2 id="location-map-heading">Location Map</h2>
            <div className="location-map-preview">
                <span className="location-map-pin" aria-hidden="true" />
                <strong>North Korattur, Chennai - 600076</strong>
                <p>Google Maps embed or ready-to-verify map coordinates</p>
            </div>
        </section>
    );
}
