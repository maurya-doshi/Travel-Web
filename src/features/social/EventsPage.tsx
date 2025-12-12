import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { api } from '@/services/api';
import type { TravelEvent } from './types';
import { Calendar, Users, ArrowLeft } from 'lucide-react';

export const EventsPage = () => {
    const [searchParams] = useSearchParams();
    const city = searchParams.get('city');
    const [events, setEvents] = useState<TravelEvent[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        // Fetch all events for now (or filter by city if backend supports it)
        // Backend returns all events via /events
        api.get<TravelEvent[]>('/events')
            .then(res => {
                let filtered = res.data;
                if (city) {
                    filtered = filtered.filter(e => e.city === city);
                }
                setEvents(filtered);
            })
            .catch(console.error);
    }, [city]);

    const handleJoin = async (eventId: string) => {
        // Mock User ID for Hackathon
        const userId = "web-user-" + Math.floor(Math.random() * 1000);
        try {
            await api.post(`/events/${eventId}/join`, { userId });
            alert('Joined/Requested!');
            // Refresh events possibly?
        } catch (e) {
            alert('Failed to join');
        }
    };

    return (
        <div className="container mx-auto p-4 max-w-2xl">
            <header className="flex items-center gap-4 mb-6">
                <button onClick={() => navigate('/')} className="p-2 hover:bg-slate-800 rounded-full">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-2xl font-bold">{city ? `Events in ${city}` : 'All Events'}</h1>
            </header>

            <div className="space-y-4">
                {events.length === 0 && (
                    <div className="text-center text-gray-500 py-10">No events found here yet. Be the first!</div>
                )}

                {events.map((event) => (
                    <div key={event.id} className="bg-slate-800 p-4 rounded-xl shadow-lg border border-slate-700">
                        <h2 className="text-xl font-semibold mb-2">{event.title}</h2>

                        <div className="flex gap-4 text-slate-300 text-sm mb-4">
                            <div className="flex items-center gap-1">
                                <Calendar size={16} />
                                <span>{new Date(event.eventDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Users size={16} />
                                <span>{event.participantIds.length} joined</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mt-4">
                            {event.isDateFlexible && (
                                <span className="text-xs bg-green-900 text-green-300 px-2 py-1 rounded">Flexible Date</span>
                            )}
                            <button
                                onClick={() => handleJoin(event.id)}
                                className="ml-auto bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                            >
                                Join Event
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
