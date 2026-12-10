"""Optymalizuje wykresy PNG w src/assets/ bez utraty ostrości linii i opisów."""
from io import BytesIO
from pathlib import Path
from PIL import Image

ASSETS = Path(__file__).resolve().parents[1] / "src" / "assets"


def optimize_image(path: Path) -> tuple[int, int]:
    orig = path.read_bytes()
    with Image.open(path) as img:
        if img.mode in ("RGBA", "LA"):
            alpha = img.getchannel("A")
            lo, _ = alpha.getextrema()
            if lo == 255:
                img = img.convert("RGB")
        if img.mode == "P":
            img = img.convert("RGBA" if "transparency" in img.info else "RGB")

        if img.mode == "RGBA":
            q = img.quantize(colors=64, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
        elif img.mode == "RGB":
            q = img.quantize(colors=64, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
        else:
            q = img

        buf = BytesIO()
        q.save(buf, format="PNG", optimize=True, compress_level=9)
        data = buf.getvalue()

    if len(data) < len(orig):
        path.write_bytes(data)
        return len(orig), len(data)
    return len(orig), len(orig)


def main() -> None:
    before = after = changed = 0
    for png in sorted(ASSETS.glob("*.png")):
        b, a = optimize_image(png)
        before += b
        after += a
        if a < b:
            changed += 1
    saved = before - after
    pct = (saved / before * 100) if before else 0
    print(f"PNG: {changed} zoptymalizowanych | {before/1024:.1f} KB -> {after/1024:.1f} KB (-{saved/1024:.1f} KB, -{pct:.1f}%)")


if __name__ == "__main__":
    main()
