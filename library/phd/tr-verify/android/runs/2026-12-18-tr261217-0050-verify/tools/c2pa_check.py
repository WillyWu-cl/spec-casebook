# C2PA presence check without c2patool / clc2pa-cli (not installed on this computer).
# Reads a JPEG's APP11 (0xFFEB) segments, where C2PA stores its JUMBF manifest store, and reports whether a
# `c2pa` manifest store is present, its claim generator and signer strings found in it, and the segment sizes.
# It does NOT validate the signature: validity needs c2patool / clc2pa-cli.
# Usage: python -I c2pa_check.py <file.jpg> [more.jpg ...]
import re
import sys


def app11_payload(data: bytes) -> bytes:
    out = bytearray()
    i = 2  # after SOI
    while i + 4 <= len(data) and data[i] == 0xFF:
        marker = data[i + 1]
        if marker in (0xD9, 0xDA):  # EOI / start of scan: no more metadata segments
            break
        length = int.from_bytes(data[i + 2:i + 4], "big")
        seg = data[i + 4:i + 2 + length]
        if marker == 0xEB:
            out += seg
        i += 2 + length
    return bytes(out)


def main() -> None:
    for path in sys.argv[1:]:
        data = open(path, "rb").read()
        payload = app11_payload(data)
        has_jumb = b"jumb" in payload
        has_c2pa = b"c2pa" in payload
        strings = sorted(set(s.decode("latin-1") for s in re.findall(rb"[ -~]{6,}", payload)))
        keep = [s for s in strings if re.search(r"c2pa\.|claim|CyberLink|PhotoDirector|digitalSource|Algorithmic|es256|ES256", s)]
        print(f"{path}: size={len(data)} app11_bytes={len(payload)} jumb={has_jumb} c2pa_store={has_c2pa}")
        for s in keep[:25]:
            print("   ", s[:160])
        print("RESULT:", "MANIFEST PRESENT" if (has_jumb and has_c2pa) else "NO MANIFEST")


if __name__ == "__main__":
    main()
