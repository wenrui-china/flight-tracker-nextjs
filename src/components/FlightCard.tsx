export interface FlightLocation {
    code: string;
    name: string;
    time: string;
    timezone: string;
}

export interface Flight {
    flightNumber: string;
    status: string;
    origin: FlightLocation;
    destination: FlightLocation;
    aircraft: string;
}

export default function FlightCard({ flight }: { flight: Flight }) {
    return (
        <div className="glass-card p-8">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">{flight.flightNumber}</h2>
                    <p className="text-sm text-slate-400 mt-1">执飞机型: {flight.aircraft}</p>
                </div>
                <span className="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold border border-green-500/30">
                    {flight.status}
                </span>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                <div className="flex-1">
                    <div className="text-5xl font-black mb-2">{flight.origin.code}</div>
                    <div className="text-sm text-slate-400">{flight.origin.name}</div>
                    <div className="mt-4">
                        <div className="text-2xl font-bold">{flight.origin.time}</div>
                        <div className="text-xs text-[#fbbf24] mt-1">{flight.origin.timezone}</div>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-2 relative">
                    <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-[#fbbf24] rotate-90">
                                <path d="M21,16L21,14L13,9L13,3.5A1.5,1.5 0 0,0 11.5,2A1.5,1.5 0 0,0 10,3.5V9L2,14V16L10,13.5V19L8,20.5V22L11.5,21L15,22V20.5L13,19V13.5L21,16Z" />
                            </svg>
                        </div>
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-[#fbbf24] font-medium">Non-stop</span>
                </div>

                <div className="flex-1 text-center md:text-right">
                    <div className="text-5xl font-black mb-2">{flight.destination.code}</div>
                    <div className="text-sm text-slate-400">{flight.destination.name}</div>
                    <div className="mt-4">
                        <div className="text-2xl font-bold">{flight.destination.time}</div>
                        <div className="text-xs text-[#fbbf24] mt-1">{flight.destination.timezone}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
