import {

  MapContainer,
  TileLayer,
  Marker,
  Popup

} from "react-leaflet";

function MapComponent() {

  return (

    <MapContainer
      center={[15.3647, 75.1240]}
      zoom={10}
      style={{
        height: "400px",
        width: "100%"
      }}
    >

      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={[15.3647, 75.1240]}>

        <Popup>

          Donor Location

        </Popup>

      </Marker>

    </MapContainer>
  );
}

export default MapComponent;