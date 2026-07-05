const fs = require('fs');
const zlib = require('zlib');

// Create PNG file programmatically with no external dependencies
function createGradientPNG(size, filename) {
    const width = size;
    const height = size;
    
    // PNG signature
    const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
    
    // IHDR chunk data
    const ihdrData = Buffer.alloc(13);
    ihdrData.writeInt32BE(width, 0);
    ihdrData.writeInt32BE(height, 4);
    ihdrData.writeUInt8(8, 8);      // Bit depth (8 bits per channel)
    ihdrData.writeUInt8(6, 9);      // Color type (6 = RGBA)
    ihdrData.writeUInt8(0, 10);     // Compression method (0)
    ihdrData.writeUInt8(0, 11);     // Filter method (0)
    ihdrData.writeUInt8(0, 12);     // Interlace method (0)
    
    const ihdrChunk = createChunk('IHDR', ihdrData);
    
    // Generate RGBA buffer representing a gorgeous cyan-to-purple diagonal gradient
    // and a central emblem (letter 'J')
    const scanlineLength = width * 4 + 1; // 4 bytes per pixel + 1 filter byte
    const rawData = Buffer.alloc(scanlineLength * height);
    
    let offset = 0;
    for (let y = 0; y < height; y++) {
        rawData.writeUInt8(0, offset++); // Filter type 0 (None) for the scanline
        
        for (let x = 0; x < width; x++) {
            // Diagonal gradient
            const ratio = (x + y) / (width + height);
            
            // Start color: Cyan (#00d2ff)
            const r1 = 0, g1 = 210, b1 = 255;
            // End color: Violet/Purple (#bd00ff)
            const r2 = 189, g2 = 0, b2 = 255;
            
            let r = Math.round(r1 + ratio * (r2 - r1));
            let g = Math.round(g1 + ratio * (g2 - g1));
            let b = Math.round(b1 + ratio * (b2 - b1));
            let a = 255;
            
            // Draw a minimalist emblem in the center (a nice bold 'J' shape or border)
            const cx = width / 2;
            const cy = height / 2;
            const radius = width * 0.35;
            const dx = x - cx;
            const dy = y - cy;
            const dist = Math.sqrt(dx*dx + dy*dy);
            
            // Draw a rounded circle ring
            if (Math.abs(dist - radius) < width * 0.03) {
                r = 255; g = 255; b = 255; // White ring
            }
            
            // Draw 'J' symbol in the center
            // Vertical bar
            const barWidth = width * 0.06;
            const barHeight = width * 0.25;
            const jx = cx + width * 0.05;
            
            if (x >= jx - barWidth/2 && x <= jx + barWidth/2 && y >= cy - barHeight/2 && y <= cy + barHeight/2) {
                r = 255; g = 255; b = 255;
            }
            // Bottom hook (curved arc)
            const hookRadius = width * 0.12;
            const hx = cx - width * 0.01;
            const hy = cy + barHeight/2;
            const hdx = x - hx;
            const hdy = y - hy;
            const hdist = Math.sqrt(hdx*hdx + hdy*hdy);
            
            if (hdist >= hookRadius - barWidth/2 && hdist <= hookRadius + barWidth/2 && y >= hy && x <= jx) {
                r = 255; g = 255; b = 255;
            }
            
            rawData.writeUInt8(r, offset++);
            rawData.writeUInt8(g, offset++);
            rawData.writeUInt8(b, offset++);
            rawData.writeUInt8(a, offset++);
        }
    }
    
    // Compress pixel data
    const compressed = zlib.deflateSync(rawData);
    const idatChunk = createChunk('IDAT', compressed);
    
    // IEND chunk
    const iendChunk = createChunk('IEND', Buffer.alloc(0));
    
    // Combine chunks
    const totalSize = signature.length + ihdrChunk.length + idatChunk.length + iendChunk.length;
    const pngBuffer = Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk], totalSize);
    
    fs.writeFileSync(filename, pngBuffer);
    console.log(`Successfully generated ${filename}`);
}

function createChunk(type, data) {
    const length = data.length;
    const chunk = Buffer.alloc(4 + 4 + length + 4);
    
    chunk.writeUInt32BE(length, 0);
    chunk.write(type, 4, 4, 'ascii');
    data.copy(chunk, 8);
    
    // CRC calculation
    const crc = crc32(chunk.slice(4, 8 + length));
    chunk.writeUInt32BE(crc, 8 + length);
    
    return chunk;
}

// Simple CRC32 implementation
function crc32(buf) {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < buf.length; i++) {
        const byte = buf[i];
        crc ^= byte;
        for (let j = 0; j < 8; j++) {
            if (crc & 1) {
                crc = (crc >>> 1) ^ 0xEDB88320;
            } else {
                crc = crc >>> 1;
            }
        }
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
}

// Generate the icons
createGradientPNG(192, 'icon-192.png');
createGradientPNG(512, 'icon-512.png');
