import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import API from "../../config/api";

export default function LiveTracking() {
  const navigate = useNavigate();
  const [busId, setBusId] = useState("");
  const [trackId, setTrackId] = useState(null);
  const [position, setPosition] = useState([18.5204, 73.8567]); // Pune default

  // ✅ Fetch location when tracking starts
  useEffect(() => {
    if (!trackId) return;

    const interval = setInterval(async () => {
      try {
        const res = await axios.get(`${API}/api/buses/location/${trackId}`);

        const { lat, lng } = res.data.location;

        if (lat && lng) {
          setPosition([lat, lng]);
        }

      } catch (err) {
        console.log(err);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [trackId]);

  return (
    <div className="p-6 space-y-6">
      {/* Back button */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Live Bus Tracking</h1>
        <p className="text-sm text-gray-400 mt-0.5">Track your bus in real-time</p>
        <button
          onClick={() => navigate("/dashboard")}
          className="text-sm font-bold text-orange-500 hover:text-orange-600 transition-colors mt-2 block"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* INPUT SECTION */}
      <div className="bg-white p-6 rounded-2xl shadow-md">

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter Bus ID"
            value={busId}
            onChange={(e) => setBusId(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg"
          />

          <button
            onClick={() => setTrackId(busId)}
            className="px-5 py-2 bg-orange-500 text-white rounded-lg"
          >
            Track
          </button>
        </div>
      </div>

      {/* MAP */}
      <div className="h-[400px] w-full rounded-xl overflow-hidden shadow-lg">
        <MapContainer center={position} zoom={12} className="h-full w-full">
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={position} />
        </MapContainer>
      </div>

    </div>
  );
}