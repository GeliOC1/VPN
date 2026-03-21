import { NextResponse } from 'next/server';

export async function GET() {
    // Simulate fetching server data
    return NextResponse.json({
        status: 'online',
        nodes: [
            { id: 'us-east', name: 'New York, USA', latency: 18, load: 24 },
            { id: 'nl-ams', name: 'Amsterdam, NL', latency: 32, load: 12 },
            { id: 'sg-chn', name: 'Changi, SG', latency: 110, load: 8 }
        ],
        config: {
            protocol: 'WireGuard',
            encryption: 'ChaCha20-Poly1305',
            port: 51820
        }
    });
}

export async function POST(request: Request) {
    const body = await request.json();
    const { userId, nodeId } = body;

    // Simulate generating a unique WireGuard config
    const mockConfig = `
[Interface]
PrivateKey = ${Math.random().toString(36).substring(2, 15)}+${Math.random().toString(36).substring(2, 15)}=
Address = 10.0.0.${Math.floor(Math.random() * 254) + 2}/24
DNS = 1.1.1.1

[Peer]
PublicKey = X6fF7zK9gG... (Server Public Key)
Endpoint = 152.67.123.${Math.floor(Math.random() * 255)}:51820
AllowedIPs = 0.0.0.0/0
PersistentKeepalive = 25
  `.trim();

    return NextResponse.json({
        success: true,
        message: `Connected to ${nodeId}`,
        config: mockConfig,
        expiresAt: new Date(Date.now() + 86400000).toISOString()
    });
}
