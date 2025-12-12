import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MapPage } from '@/features/map/MapPage';
import { EventsPage } from '@/features/social/EventsPage';
// import { ChatPage } from '@/features/social/ChatPage';

function App() {
  return (
    <Router>
      <div className="bg-slate-900 min-h-screen text-white">
        <Routes>
          <Route path="/" element={<MapPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/chats/:id" element={<div>Chat Implementation Pending</div>} />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
