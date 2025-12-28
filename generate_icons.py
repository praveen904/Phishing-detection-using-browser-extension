#!/usr/bin/env python3
"""
Simple script to generate extension icons
Requires PIL/Pillow: pip install Pillow
"""

try:
    from PIL import Image, ImageDraw, ImageFont
    import os

    def create_icon(size, filename):
        # Create image with gradient background
        img = Image.new('RGB', (size, size), color='#667eea')
        draw = ImageDraw.Draw(img)
        
        # Draw gradient effect (simplified)
        for i in range(size):
            ratio = i / size
            r = int(102 + (118 - 102) * ratio)  # 667eea to 764ba2
            g = int(126 + (75 - 126) * ratio)
            b = int(234 + (162 - 234) * ratio)
            draw.rectangle([(0, i), (size, i+1)], fill=(r, g, b))
        
        # Draw shield shape
        shield_points = [
            (size * 0.2, size * 0.3),
            (size * 0.5, size * 0.15),
            (size * 0.8, size * 0.3),
            (size * 0.8, size * 0.6),
            (size * 0.5, size * 0.85),
            (size * 0.2, size * 0.6),
        ]
        draw.polygon(shield_points, fill='white', outline='white', width=2)
        
        # Draw checkmark inside shield
        check_points = [
            (size * 0.35, size * 0.5),
            (size * 0.45, size * 0.6),
            (size * 0.65, size * 0.4),
        ]
        draw.line([check_points[0], check_points[1]], fill='#667eea', width=max(2, size//16))
        draw.line([check_points[1], check_points[2]], fill='#667eea', width=max(2, size//16))
        
        # Save icon
        icons_dir = 'icons'
        os.makedirs(icons_dir, exist_ok=True)
        filepath = os.path.join(icons_dir, filename)
        img.save(filepath, 'PNG')
        print(f"Created {filepath}")

    # Generate all three icon sizes
    create_icon(16, 'icon16.png')
    create_icon(48, 'icon48.png')
    create_icon(128, 'icon128.png')
    
    print("\n✅ All icons generated successfully!")
    print("You can now load the extension in your browser.")

except ImportError:
    print("Pillow library not found. Installing...")
    import subprocess
    import sys
    subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
    print("Please run this script again.")
except Exception as e:
    print(f"Error: {e}")
    print("\nAlternative: Open create-icons.html in your browser to generate icons manually.")


