import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import type { DestinationPin } from './types';
import { api } from '@/services/api';
import L from 'leaflet';

import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix for default marker icon in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

// Simplified Logic: Fetch pins and display
export const MapPage = () => {
    const [pins, setPins] = useState<DestinationPin[]>([]);

    useEffect(() => {
        api.get<DestinationPin[]>('/pins')
            .then(res => setPins(res.data))
            .catch(console.error);
    }, []);

    return (
        <div className="h-screen w-full relative">
            {/* Overlay Header */}
            <div className="absolute top-0 left-0 right-0 z-[1000] p-4 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
                <h1 className="text-white text-3xl font-bold text-center">Travel Map</h1>
                <p className="text-white/80 text-center">Find your tribe in every city</p>
            </div>

            <MapContainer
                center={[20, 0]}
                zoom={3}
                style={{ height: '100%', width: '100%' }}
                className="z-0"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                // Dark mode map tiles (Alidade Smooth Dark)
                // url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
                // Note: Stadia requires API key, falling back to CartoDB Dark Matter
                // url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />
                {/* Use standard OSM for now to avoid key issues, or CartoDB Dark for aesthetic */}
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                />

                {pins.map(pin => (
                    <Marker
                        key={pin.id}
                        position={[pin.latitude, pin.longitude]}
                    >
                        <Popup>
                            <div className="text-black">
                                <h3 className="font-bold">{pin.city}</h3>
                                <p>{pin.activeVisitorCount} explorers here</p>
                                <button
                                    className="mt-2 text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
                                    onClick={() => window.location.href = `/events?city=${pin.city}`}
                                >
                                    Join Community
                                </button>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};
