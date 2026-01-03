import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { prompt } = await req.json();

  if (!prompt) {
    return NextResponse.json({ options: [] }, { status: 400 });
  }

  return NextResponse.json({
    options: [
      {
        type: "Luxury Listing",
        text: `Luxury Listing\n\nExperience refined urban living with this beautifully renovated property. Featuring premium finishes, a modern layout, and a prime location, this home offers an exceptional lifestyle opportunity.\n\n${prompt}`,
      },
      {
        type: "Professional Realtor Listing",
        text: `Professional Listing\n\nThis well-appointed property offers comfort, functionality, and location. Ideal for families, professionals, or investors seeking strong long-term value.\n\n${prompt}`,
      },
      {
        type: "Short MLS Description",
        text: `MLS Style\n\nModern, renovated property in a desirable area. Excellent layout, key features included, and strong market appeal.\n\n${prompt}`,
      },
    ],
  });
}
