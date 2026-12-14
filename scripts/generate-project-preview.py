"""Create a lightweight animated preview from the five existing TCM-GO screens.

Requires Pillow: python -m pip install pillow
"""

from pathlib import Path
from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
DASHBOARDS = ROOT / "public" / "dashboards"
NAMES = [
    "tcmgo-meio-ambiente-aguas.webp",
    "tcmgo-meio-ambiente-esgoto.webp",
    "tcmgo-meio-ambiente-residuos.webp",
    "tcmgo-meio-ambiente-aguas-pluviais.webp",
    "tcmgo-meio-ambiente-gestao-municipal.webp",
]

frames = []
for name in NAMES:
    with Image.open(DASHBOARDS / name) as source:
        # Each source has a slightly different height. A fixed canvas prevents
        # the surrounding layout from jumping while the preview loops.
        frame = ImageOps.pad(
            source.convert("RGB"), (1100, 730), method=Image.Resampling.LANCZOS,
            color="#ffffff"
        )
        frames.append(frame.quantize(colors=96, method=Image.Quantize.FASTOCTREE))

output = DASHBOARDS / "tcmgo-paineis-preview.gif"
frames[0].save(
    output,
    save_all=True,
    append_images=frames[1:],
    duration=[2200] * len(frames),
    loop=0,
    optimize=True,
    disposal=2,
)
print(f"Created {output.relative_to(ROOT)} ({output.stat().st_size / 1024:.0f} KiB)")
