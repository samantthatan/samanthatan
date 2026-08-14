#!/usr/bin/env python3
"""
Cut a short clip out of an MP3, at frame boundaries, without re-encoding.

    python3 scripts/make_audio_clip.py IN.mp3 OUT.mp3 [START_SEC] [LENGTH_SEC]

There's no ffmpeg on this machine, but MPEG audio frames are self-contained: each
one carries its own header and decodes independently. So a clip is just a copy of
the frames whose timestamps fall inside the window — lossless, and no tooling.

ID3 tags are deliberately not copied. They'd carry artist/album metadata into a
public directory for no benefit, and the browser doesn't need them.

The clip boundaries will click slightly, because cutting mid-waveform leaves a
discontinuity. The player fades volume in and out over ~180ms to hide it, which is
cheaper and more precise than trying to fade the samples here.
"""

from __future__ import annotations

import os
import sys

BITRATES_MPEG1_L3 = [
    0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0
]
SAMPLE_RATES_MPEG1 = [44100, 48000, 32000, 0]
SAMPLES_PER_FRAME = 1152  # MPEG-1 Layer III


def id3_offset(data: bytes) -> int:
    """Byte offset of the first audio frame, skipping any ID3v2 header."""
    if data[:3] != b"ID3":
        return 0
    # Size is a 28-bit synchsafe integer: 7 usable bits per byte.
    size = 0
    for byte in data[6:10]:
        size = (size << 7) | (byte & 0x7F)
    return 10 + size


def parse_frame(data: bytes, pos: int):
    """Return (frame_length, duration_seconds) for the frame at pos, or None."""
    if pos + 4 > len(data):
        return None
    h = data[pos:pos + 4]
    if h[0] != 0xFF or (h[1] & 0xE0) != 0xE0:
        return None

    version = (h[1] >> 3) & 0x03   # 3 = MPEG-1
    layer = (h[1] >> 1) & 0x03     # 1 = Layer III
    bitrate_index = (h[2] >> 4) & 0x0F
    rate_index = (h[2] >> 2) & 0x03
    padding = (h[2] >> 1) & 0x01

    if version != 3 or layer != 1:
        return None
    bitrate = BITRATES_MPEG1_L3[bitrate_index] * 1000
    rate = SAMPLE_RATES_MPEG1[rate_index]
    if bitrate == 0 or rate == 0:
        return None

    length = (144 * bitrate) // rate + padding
    return length, SAMPLES_PER_FRAME / rate


def main() -> None:
    if len(sys.argv) < 3:
        sys.exit(__doc__.strip())

    src, dst = sys.argv[1], sys.argv[2]
    start = float(sys.argv[3]) if len(sys.argv) > 3 else 0.0
    length = float(sys.argv[4]) if len(sys.argv) > 4 else 20.0

    with open(src, "rb") as fh:
        data = fh.read()

    pos = id3_offset(data)
    elapsed = 0.0
    kept = bytearray()
    kept_seconds = 0.0
    frames_seen = 0

    while pos < len(data):
        parsed = parse_frame(data, pos)
        if parsed is None:
            # Lost sync (tag padding, garbage). Step forward and look again.
            pos += 1
            continue
        frame_len, frame_dur = parsed
        frames_seen += 1

        if elapsed >= start and kept_seconds < length:
            kept += data[pos:pos + frame_len]
            kept_seconds += frame_dur
        elif kept_seconds >= length:
            break

        elapsed += frame_dur
        pos += frame_len

    if not kept:
        sys.exit(f"no frames captured — is {start}s beyond the end of the file?")

    os.makedirs(os.path.dirname(dst) or ".", exist_ok=True)
    with open(dst, "wb") as fh:
        fh.write(kept)

    print(f"source : {frames_seen} frames, {elapsed:.1f}s")
    print(f"clip   : {kept_seconds:.1f}s from {start:.1f}s")
    print(f"wrote  : {dst}  ({len(kept) / 1024:.0f} KB)")


if __name__ == "__main__":
    main()
