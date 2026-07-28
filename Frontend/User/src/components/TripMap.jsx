import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix missing marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function TripMap({
    latitude,
    longitude,
    city,
}) {

    if (!latitude || !longitude) {

        return (
            <div className="map-placeholder">
                Loading Map...
            </div>
        );

    }

    return (

        <MapContainer
            center={[latitude, longitude]}
            zoom={12}
            scrollWheelZoom={false}
            style={{
                height: "320px",
                width: "100%",
                borderRadius: "16px"
            }}
        >

           <TileLayer
              attribution='&copy; OpenStreetMap &copy; CARTO'
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />

            <Marker position={[latitude, longitude]}>

                <Popup>

                    📍 {city}

                </Popup>

            </Marker>

        </MapContainer>

    );

}