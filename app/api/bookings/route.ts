let bookings: any[] = [];

export async function POST(req: Request) {
    const data = await req.json();
    bookings.push(data);

    console.log("Saved:", bookings); // 👈 ye add karo debug ke liye

    return Response.json({ message: "Booking saved" });
}

export async function GET() {
    return Response.json(bookings);
}