import { NextResponse } from 'next/server';

const divisions = [
  { name: 'ADX AI', href: '/businesses/adx-ai', terms: ['ai', 'automation', 'agent', 'workflow', 'artificial intelligence'] },
  { name: 'ADX Growth', href: '/businesses/adx-growth', terms: ['marketing', 'seo', 'brand', 'growth', 'leads'] },
  { name: 'ADX Digital', href: '/businesses/adx-digital', terms: ['website', 'software', 'app', 'application', 'digital'] },
  { name: 'ADX Nexus', href: '/businesses/adx-nexus', terms: ['signage', 'fabrication', 'cnc', 'acp', 'branding'] },
  { name: 'ADX Studios', href: '/businesses/adx-studios', terms: ['interior', 'architecture', 'space', 'design'] },
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 1200) : '';
    if (!message) return NextResponse.json({ reply: 'Please enter a question so I can help.' }, { status: 400 });

    const query = message.toLowerCase();
    if (/(business|division|what.*adxverse|who.*adxverse)/.test(query)) {
      return NextResponse.json({ reply: 'ADXverse brings together five divisions: ADX AI (AI and automation), ADX Growth (branding and business growth), ADX Digital (websites and software), ADX Nexus (signage and fabrication), and ADX Studios (creative and spatial design). Explore them at https://www.adxverse.com/businesses.' });
    }

    const matches = divisions.filter((division) => division.terms.some((term) => query.includes(term)));
    if (matches.length) {
      const links = matches.map((item) => `${item.name}: https://www.adxverse.com${item.href}`).join('\n');
      return NextResponse.json({ reply: `This may fit ${matches.map((item) => item.name).join(' and ')}. You can explore the relevant division here:\n${links}\n\nTell me a little more about your requirement, and I can help you prepare an enquiry for the team.` });
    }

    if (/(contact|call|talk|human|team|project|quote|consult)/.test(query)) {
      return NextResponse.json({ reply: 'I can help you get in touch with the ADXverse team. Please visit https://www.adxverse.com/contact and share your project requirement. A team member can review it and follow up.' });
    }

    return NextResponse.json({ reply: 'I can help you explore ADXverse and its five divisions: ADX AI, ADX Growth, ADX Digital, ADX Nexus and ADX Studios. Could you tell me what you are trying to achieve? I’ll point you towards the most relevant team. For detailed or commercial questions, please contact our team at https://www.adxverse.com/contact.' });
  } catch {
    return NextResponse.json({ reply: 'Something went wrong. Please try again or contact the ADXverse team.' }, { status: 500 });
  }
}
