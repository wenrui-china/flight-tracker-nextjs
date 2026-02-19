export interface FlightLocation {
    code: string;
    name: string;
    time: string;
    timezone: string;
    rawTime: string;
}

export interface Flight {
    flightNumber: string;
    status: string;
    origin: FlightLocation;
    destination: FlightLocation;
    aircraft: string;
}

export default function FlightCard({ flight }: { flight: Flight }) {
    const generateGoogleCalendarUrl = () => {
        const title = encodeURIComponent(`航班 ${flight.flightNumber}: ${flight.origin.code} -> ${flight.destination.code}`);

        // Format dates: YYYYMMDDTHHMMSSZ
        const formatDate = (isoStr: string) => {
            return new Date(isoStr).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        };

        const dates = `${formatDate(flight.origin.rawTime)}/${formatDate(flight.destination.rawTime)}`;
        const details = encodeURIComponent(`航班号: ${flight.flightNumber}\n机型: ${flight.aircraft}\n状态: ${flight.status}\n\n出发: ${flight.origin.name} (${flight.origin.code})\n到达: ${flight.destination.name} (${flight.destination.code})`);
        const location = encodeURIComponent(`${flight.origin.name} (${flight.origin.code})`);

        return `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
    };

    return (
        <a
            href={generateGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="block transition-transform duration-300 active:scale-[0.98]"
        >
            <div className="glass-card p-8 hover:border-[#fbbf24]/50 hover:shadow-[0_0_20px_rgba(251,191,36,0.1)] transition-all cursor-pointer group">
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight group-hover:text-[#fbbf24] transition-colors">{flight.flightNumber}</h2>
                        <p className="text-sm text-slate-400 mt-1">执飞机型: {flight.aircraft}</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold border border-green-500/30">
                            {flight.status}
                        </span>
                        <div className="p-2 bg-white/5 rounded-full text-[#fbbf24] opacity-0 group-hover:opacity-100 transition-opacity">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                    <div className="flex-1">
                        <div className="text-5xl font-black mb-2 group-hover:scale-105 transition-transform origin-left">{flight.origin.code}</div>
                        <div className="text-sm text-slate-400">{flight.origin.name}</div>
                        <div className="mt-4">
                            <div className="text-2xl font-bold">{flight.origin.time}</div>
                            <div className="text-xs text-[#fbbf24] mt-1">{flight.origin.timezone}</div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-2 relative">
                        <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent relative">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:left-[60%] transition-all duration-700">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-[#fbbf24] rotate-90">
                                    <path d="M21,16L21,14L13,9L13,3.5A1.5,1.5 0 0,0 11.5,2A1.5,1.5 0 0,0 10,3.5V9L2,14V16L10,13.5V19L8,20.5V22L11.5,21L15,22V20.5L13,19V13.5L21,16Z" />
                                </svg>
                            </div>
                        </div>
                        <span className="text-[10px] uppercase tracking-widest text-[#fbbf24] font-medium">Non-stop</span>
                    </div>

                    <div className="flex-1 text-center md:text-right">
                        <div className="text-5xl font-black mb-2 group-hover:scale-105 transition-transform origin-right">{flight.destination.code}</div>
                        <div className="text-sm text-slate-400">{flight.destination.name}</div>
                        <div className="mt-4">
                            <div className="text-2xl font-bold">{flight.destination.time}</div>
                            <div className="text-xs text-[#fbbf24] mt-1">{flight.destination.timezone}</div>
                        </div>
                    </div>
                </div>
            </div>
        </a>
    );
}
