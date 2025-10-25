from PIL import Image, ImageDraw, ImageFont
import os

# Define folders and filenames
image_structure = {
    "images/hero": ["hero1.jpg", "hero2.jpg", "hero_mobile.jpg"],
    "images/gallery": ["story1.jpg", "story2.jpg", "story3.jpg",
                       "moment1.jpg", "moment2.jpg", "moment3.jpg", "moment4.jpg"],
    "images/products": ["matching_tee_him.jpg", "matching_tee_her.jpg",
                        "travel_fit_him.jpg", "travel_fit_her.jpg",
                        "gym_casual_him.jpg", "gym_casual_her.jpg",
                        "hoodie_set.jpg", "socks_pair.jpg"]
}

# Create folders if they don't exist
for folder in image_structure:
    os.makedirs(folder, exist_ok=True)

# Function to create placeholder image
def create_placeholder(path, width, height, text):
    img = Image.new('RGB', (width, height), color=(200, 200, 200))
    d = ImageDraw.Draw(img)
    try:
        font = ImageFont.truetype("arial.ttf", 24)
    except:
        font = ImageFont.load_default()
    
    # Calculate text size using textbbox (works with latest Pillow)
    bbox = d.textbbox((0, 0), text, font=font)
    textwidth = bbox[2] - bbox[0]
    textheight = bbox[3] - bbox[1]

    x = (width - textwidth) / 2
    y = (height - textheight) / 2
    d.text((x, y), text, fill=(0,0,0), font=font)
    img.save(path)
    print(f"Created: {path}")

# Generate images with appropriate sizes
for folder, files in image_structure.items():
    for file in files:
        path = os.path.join(folder, file)
        if folder.endswith("hero"):
            create_placeholder(path, 800, 400, file.replace(".jpg",""))
        elif folder.endswith("gallery"):
            create_placeholder(path, 400, 400, file.replace(".jpg",""))
        else:  # products
            create_placeholder(path, 300, 300, file.replace(".jpg",""))

print("All placeholder images created successfully!")

