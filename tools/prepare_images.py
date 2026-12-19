from pathlib import Path
from PIL import Image

image_dir = Path(__file__).resolve().parents[1] / "public" / "images"
for source in image_dir.glob("*.jpg"):
    target = source.with_suffix(".webp")
    with Image.open(source) as image:
        image = image.convert("RGB")
        image.thumbnail((2400, 2400), Image.Resampling.LANCZOS)
        image.save(target, "WEBP", quality=84, method=6)
        print(f"{source.name} -> {target.name} ({target.stat().st_size // 1024} KB, {image.width}x{image.height})")
    source.unlink()
