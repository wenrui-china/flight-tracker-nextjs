import { NextResponse } from 'next/server';

const MOCK_FLIGHTS = [
    {
        flightNumber: "CX888",
        status: "飞行中",
        origin: { code: "HKG", name: "香港国际机场", time: "22:15", timezone: "HKT (GMT+8)" },
        destination: { code: "YVR", name: "温哥华国际机场", time: "18:25", timezone: "PST (GMT-8)" },
        aircraft: "Boeing 777-300ER"
    },
    {
        flightNumber: "UA123",
        status: "已登机",
        origin: { code: "SFO", name: "旧金山国际机场", time: "10:30", timezone: "PST (GMT-8)" },
        destination: { code: "NRT", name: "成田国际机场", time: "14:45", timezone: "JST (GMT+9)" },
        aircraft: "Boeing 787-9 Dreamliner"
    },
    {
        flightNumber: "CA981",
        status: "准点",
        origin: { code: "PEK", name: "北京首都国际机场", time: "13:00", timezone: "CST (GMT+8)" },
        destination: { code: "JFK", name: "肯尼迪国际机场", time: "14:20", timezone: "EST (GMT-5)" },
        aircraft: "Boeing 747-8"
    },
    {
        flightNumber: "SQ833",
        status: "已降落",
        origin: { code: "PVG", name: "上海浦东国际机场", time: "16:50", timezone: "CST (GMT+8)" },
        destination: { code: "SIN", name: "樟宜国际机场", time: "22:20", timezone: "SGT (GMT+8)" },
        aircraft: "Airbus A350-900"
    }
];

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const flightNumber = searchParams.get('flightNumber')?.trim().toUpperCase();

    if (!flightNumber) {
        return NextResponse.json(MOCK_FLIGHTS);
    }

    const filtered = MOCK_FLIGHTS.filter(f =>
        f.flightNumber.includes(flightNumber)
    );

    return NextResponse.json(filtered);
}
