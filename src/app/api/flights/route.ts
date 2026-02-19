import { NextResponse } from 'next/server';

const API_KEY = process.env.AVIATIONSTACK_API_KEY;
const BASE_URL = 'https://api.aviationstack.com/v1';

const STATUS_MAP: Record<string, string> = {
    'scheduled': '计划中',
    'active': '飞行中',
    'landed': '已降落',
    'cancelled': '已取消',
    'incident': '故障',
    'diverted': '备降'
};

interface FlightDataItem {
    flight: {
        iata?: string;
        icao?: string;
        number: string;
    };
    flight_status: string;
    departure: {
        iata?: string;
        icao?: string;
        airport: string;
        scheduled: string;
        timezone: string;
    };
    arrival: {
        iata?: string;
        icao?: string;
        airport: string;
        scheduled: string;
        timezone: string;
    };
    aircraft?: {
        registration?: string;
    };
}

function mapFlightData(item: FlightDataItem) {
    return {
        flightNumber: item.flight.iata || item.flight.icao || `FL${item.flight.number}`,
        status: STATUS_MAP[item.flight_status] || item.flight_status,
        origin: {
            code: item.departure.iata || item.departure.icao,
            name: item.departure.airport,
            time: new Date(item.departure.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            timezone: item.departure.timezone,
            rawTime: item.departure.scheduled
        },
        destination: {
            code: item.arrival.iata || item.arrival.icao,
            name: item.arrival.airport,
            time: new Date(item.arrival.scheduled).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            timezone: item.arrival.timezone,
            rawTime: item.arrival.scheduled
        },
        aircraft: item.aircraft?.registration || '未知机型'
    };
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const flightNumber = searchParams.get('flightNumber')?.trim().toUpperCase();

    if (!API_KEY) {
        return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    try {
        let url = `${BASE_URL}/flights?access_key=${API_KEY}`;

        if (flightNumber) {
            // Aviationstack allows filtering by flight_iata or flight_icao
            // We'll try flight_iata for common searches
            url += `&flight_iata=${flightNumber}`;
        } else {
            url += `&limit=10`;
        }

        const response = await fetch(url);
        const data = await response.json();

        if (!data || !data.data) {
            return NextResponse.json([]);
        }

        const mappedFlights = data.data.map(mapFlightData);
        return NextResponse.json(mappedFlights);
    } catch (error) {
        console.error('Failed to fetch flights:', error);
        return NextResponse.json({ error: 'Failed to fetch flight data' }, { status: 500 });
    }
}
