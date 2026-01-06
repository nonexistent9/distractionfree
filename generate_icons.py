#!/usr/bin/env python3
"""
Generate PNG icons for the DistractionFree Chrome extension
"""

try:
    from PIL import Image, ImageDraw
except ImportError:
    print("PIL/Pillow not found. Installing...")
    import subprocess
    import sys
    subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
    from PIL import Image, ImageDraw

def create_icon(size, filename):
    """Create a circular target/crosshair icon"""
    # Create image with transparent background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Draw gradient-like background (using solid color for simplicity)
    # Purple gradient approximation
    draw.ellipse([0, 0, size, size], fill=(102, 126, 234, 255))
    
    # Draw white circle (target ring)
    line_width = max(2, size // 16)
    padding = size // 4
    draw.ellipse(
        [padding, padding, size - padding, size - padding],
        outline=(255, 255, 255, 255),
        width=line_width
    )
    
    # Draw crosshair
    center = size // 2
    crosshair_length = size // 6
    gap = size // 20
    
    # Horizontal line (left)
    draw.line(
        [(center - crosshair_length - gap, center), 
         (center - gap, center)],
        fill=(255, 255, 255, 255),
        width=line_width
    )
    
    # Horizontal line (right)
    draw.line(
        [(center + gap, center), 
         (center + crosshair_length + gap, center)],
        fill=(255, 255, 255, 255),
        width=line_width
    )
    
    # Vertical line (top)
    draw.line(
        [(center, center - crosshair_length - gap), 
         (center, center - gap)],
        fill=(255, 255, 255, 255),
        width=line_width
    )
    
    # Vertical line (bottom)
    draw.line(
        [(center, center + gap), 
         (center, center + crosshair_length + gap)],
        fill=(255, 255, 255, 255),
        width=line_width
    )
    
    # Save the image
    img.save(filename, 'PNG')
    print(f"✓ Created {filename}")

if __name__ == "__main__":
    import os
    print("Generating icons for DistractionFree extension...")
    create_icon(16, 'icon16.png')
    create_icon(48, 'icon48.png')
    create_icon(128, 'icon128.png')
    print("\n✓ All icons generated successfully!")
    print(f"\nIcons saved in: {os.getcwd()}")
    print("\nNow you can:")
    print("1. Go to chrome://extensions/")
    print("2. Enable 'Developer mode'")
    print("3. Click 'Load unpacked'")
    print("4. Select the extension folder")

