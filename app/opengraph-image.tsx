import { ImageResponse } from 'next/og';

// Route segment config
export const dynamic = 'force-static';

// Image metadata
export const alt = 'ChainCheckAPI - Crypto Address Validator';
export const size = {
    width: 1200,
    height: 630,
};

export const contentType = 'image/png';

// Image generation
export default async function Image() {
    return new ImageResponse(
        (
            // ImageResponse JSX element
            <div
                style={{
                    fontSize: 128,
                    background: '#1e1e1e',
                    color: 'white',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <div style={{ display: 'flex' }}>
                    ChainCheck
                    <span style={{ color: '#f7df1e' }}>API</span>
                </div>
                <div
                    style={{
                        fontSize: 48,
                        marginTop: 40,
                        color: '#d4d4d4',
                        fontFamily: 'monospace'
                    }}
                >
                    Crypto Address Validation Layer
                </div>
            </div>
        ),
        // ImageResponse options
        {
            // For convenience, we can reuse the exported opengraph-image size config
            ...size,
        }
    );
}
