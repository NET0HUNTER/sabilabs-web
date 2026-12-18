import { NextResponse } from 'next/server';

type ContactPayload = {
  name?: string;
  email?: string;
  organization?: string;
  capability?: string;
  message?: string;
  botcheck?: boolean | string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent drop for honeypot spam submissions
    if (body.botcheck) {
      return NextResponse.json({ success: true });
    }

    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const organization = String(body.organization ?? '').trim() || 'Independent Inquiry';
    const capability = String(body.capability ?? '').trim() || 'General Inquiry';
    const scope = String(body.message ?? '').trim();

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || scope.length < 5) {
      return NextResponse.json(
        { success: false, message: 'Please provide your name, a valid work email, and project details.' },
        { status: 400 }
      );
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      return NextResponse.json(
        {
          success: false,
          message: 'Form delivery is not configured on this server yet. Please email info@sabilabs.co.ke directly.',
        },
        { status: 503 }
      );
    }

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `[Sabi Labs Inquiry] ${organization} (${capability})`,
        from_name: 'Sabi Labs Website',
        replyto: email,
        botcheck: false,
        Name: name,
        'Work Email': email,
        Organization: organization,
        'Area of Interest': capability,
        'Project Scope': scope,
      }),
    });

    const data = await res.json();

    if (!res.ok || !data.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Unable to send your inquiry right now. Please email info@sabilabs.co.ke directly.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: 'Unexpected error submitting inquiry. Please email info@sabilabs.co.ke or call +254 792 322 034.',
      },
      { status: 500 }
    );
  }
}
