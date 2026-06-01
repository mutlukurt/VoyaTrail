import os
import sys

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    print("PIL (Pillow) is not installed. Let's install it...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pillow"])
    from PIL import Image, ImageDraw, ImageFont

def create_gradient_img(width, height, color1, color2, filepath, title=None, style=None):
    # Create a vertical gradient image
    base = Image.new('RGB', (width, height), color1)
    draw = ImageDraw.Draw(base)
    
    # Draw simple linear gradient
    for y in range(height):
        r = int(color1[0] + (color2[0] - color1[0]) * y / height)
        g = int(color1[1] + (color2[1] - color1[1]) * y / height)
        b = int(color1[2] + (color2[2] - color1[2]) * y / height)
        draw.line((0, y, width, y), fill=(r, g, b))
        
    # Apply some stylized shapes/vector illustrations
    if style == 'app-icon':
        # Coral circle and a minimalist mountain path
        draw.ellipse([width//4, height//4, width*3//4, height*3//4], fill=(255, 111, 77)) # primaryCoral
        # Abstract mountain (triangle) in white/cream
        draw.polygon([(width//2, height//3), (width//4, height*2//3), (width*3//4, height*2//3)], fill=(246, 241, 236))
        # Sun/Trail path line
        draw.line((width//4, height*3//5, width*3//4, height*3//5), fill=(25, 29, 31), width=10)
        draw.line((width//3, height*2//3, width*2//3, height*2//3), fill=(25, 29, 31), width=10)
        
    elif style == 'avatar-maya':
        # Cute portrait vector illustration
        # Background circle
        draw.ellipse([10, 10, width-10, height-10], fill=(255, 200, 61)) # starYellow
        # Head
        draw.ellipse([width//3, height//4, width*2//3, height*3//5], fill=(255, 224, 189))
        # Hair/Hat
        draw.ellipse([width//3 - 5, height//4 - 10, width*2//3 + 5, height//2 - 5], fill=(25, 29, 31))
        # Torso
        draw.ellipse([width//4, height//2 + 10, width*3//4, height + 20], fill=(255, 111, 77))
        
    elif style == 'traveler':
        # Reviewer avatars with different accent backgrounds
        draw.ellipse([5, 5, width-5, height-5], fill=color2)
        # Head
        draw.ellipse([width//3, height//4, width*2//3, height*3//5], fill=(255, 220, 180))
        # Torso
        draw.ellipse([width//4, height//2 + 15, width*3//4, height + 10], fill=color1)

    elif style == 'map':
        # Soft map background: light cream grid
        # Background
        base = Image.new('RGB', (width, height), (246, 241, 236)) # App background cream
        draw = ImageDraw.Draw(base)
        # Parks (soft green blocks)
        draw.rounded_rectangle([20, 30, width//3, height//2], radius=15, fill=(210, 235, 210))
        draw.rounded_rectangle([width*2//3, 40, width-20, height*3//4], radius=15, fill=(210, 235, 210))
        # Streets/Paths (white thick lines)
        draw.line((0, height//3, width, height//3), fill=(255, 255, 255), width=24)
        draw.line((width//2, 0, width//2, height), fill=(255, 255, 255), width=24)
        draw.line((0, height*2//3, width, height*2//3), fill=(255, 255, 255), width=18)
        # Add a mock coral map pin indicator
        pin_x, pin_y = width//2, height//3
        draw.ellipse([pin_x - 12, pin_y - 12, pin_x + 12, pin_y + 12], fill=(255, 111, 77))
        draw.ellipse([pin_x - 4, pin_y - 4, pin_x + 4, pin_y + 4], fill=(255, 255, 255))
        
    elif title:
        # For landscapes, draw simple vector hills & mountain peaks
        # Let's draw some mountains in the background
        if 'lake' in title.lower():
            # Velora Lake: Blue/Autumn sunset
            draw.polygon([(0, height), (width//3, height//2), (width*2//3, height)], fill=(210, 140, 80)) # Orange peak
            draw.polygon([(width//3, height), (width*2//3, height*2//5), (width, height)], fill=(180, 100, 60)) # Muted peak
            # Water (bottom half overlay)
            draw.rectangle([0, height*3//5, width, height], fill=(60, 120, 150))
        elif 'aurora' in title.lower():
            # Aurora Pines: Green / Black mountains
            draw.polygon([(0, height), (width//2, height//3), (width, height)], fill=(20, 30, 40))
            # Green trees
            for i in range(5):
                tx = width * i // 4
                draw.polygon([(tx, height), (tx-20, height-60), (tx+20, height-60)], fill=(30, 80, 50))
        elif 'cove' in title.lower():
            # Sahara Cove: Canyons
            draw.polygon([(0, height), (width//4, height//3), (width//2, height)], fill=(210, 90, 40))
            draw.polygon([(width//3, height), (width*3//4, height*2//5), (width, height)], fill=(230, 130, 50))
        elif 'valley' in title.lower():
            # Mist Valley: Green hills
            draw.ellipse([0, height//2, width//2, height*3//2], fill=(80, 140, 90))
            draw.ellipse([width//3, height*2//5, width*4//3, height*3//2], fill=(100, 160, 110))

    # Save
    base.save(filepath, "PNG")
    print(f"Generated asset: {filepath}")

# Paths
assets_dir = "/Users/mutlu/Desktop/VoyaTrail/assets/images"
os.makedirs(assets_dir, exist_ok=True)

# Generate assets
create_gradient_img(512, 512, (246, 241, 236), (255, 230, 220), os.path.join(assets_dir, "app-icon.png"), style="app-icon")
create_gradient_img(256, 256, (255, 111, 77), (25, 29, 31), os.path.join(assets_dir, "avatar-maya.png"), style="avatar-maya")

# Landscape scenery
create_gradient_img(800, 600, (255, 150, 100), (40, 80, 120), os.path.join(assets_dir, "destination-velora-lake.png"), title="Velora Lake")
create_gradient_img(800, 600, (20, 40, 60), (50, 200, 120), os.path.join(assets_dir, "destination-aurora-pines.png"), title="Aurora Pines")
create_gradient_img(800, 600, (255, 130, 50), (255, 220, 180), os.path.join(assets_dir, "destination-sahara-cove.png"), title="Sahara Cove")
create_gradient_img(800, 600, (180, 210, 220), (50, 130, 80), os.path.join(assets_dir, "destination-mist-valley.png"), title="Mist Valley")

# Traveler avatars
create_gradient_img(128, 128, (60, 120, 200), (255, 111, 77), os.path.join(assets_dir, "traveler-avatar-1.png"), style="traveler")
create_gradient_img(128, 128, (255, 200, 60), (40, 180, 100), os.path.join(assets_dir, "traveler-avatar-2.png"), style="traveler")
create_gradient_img(128, 128, (150, 100, 220), (200, 50, 80), os.path.join(assets_dir, "traveler-avatar-3.png"), style="traveler")

# Map preview
create_gradient_img(600, 400, (246, 241, 236), (255, 255, 255), os.path.join(assets_dir, "map-preview.png"), style="map")

print("All asset files successfully created!")
