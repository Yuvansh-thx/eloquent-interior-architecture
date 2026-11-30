import glob
import os
import cv2
from PIL import Image

def encode():
    frames_dir = '/tmp/walkthrough_frames'
    frame_files = sorted(glob.glob(os.path.join(frames_dir, 'frame_*.jpg')))
    total_frames = len(frame_files)
    print(f"Found {total_frames} frames to encode.")
    if total_frames == 0:
        raise ValueError("No frames found!")

    first_frame = cv2.imread(frame_files[0])
    h, w, _ = first_frame.shape
    print(f"Frame resolution: {w}x{h}")

    # Output paths
    os.makedirs('docs/demo', exist_ok=True)
    mp4_path = 'docs/demo/walkthrough.mp4'
    gif_path = 'docs/demo/walkthrough.gif'

    # Encode MP4
    fps = 30.0
    fourcc = cv2.VideoWriter_fourcc(*'avc1')
    out = cv2.VideoWriter(mp4_path, fourcc, fps, (w, h))
    if not out.isOpened():
        print("Falling back to mp4v codec...")
        fourcc = cv2.VideoWriter_fourcc(*'mp4v')
        out = cv2.VideoWriter(mp4_path, fourcc, fps, (w, h))

    for idx, f in enumerate(frame_files):
        img = cv2.imread(f)
        out.write(img)
    out.release()
    print(f"Encoded MP4: {mp4_path} ({os.path.getsize(mp4_path) / 1024 / 1024:.2f} MB)")

    # Also copy MP4 into assets/ for easy access
    import shutil
    shutil.copyfile(mp4_path, 'assets/walkthrough_live.mp4')
    print("Copied to assets/walkthrough_live.mp4")

    # Encode GIF (sample frames for smooth & lightweight animated GIF)
    print("Encoding animated GIF for GitHub README preview...")
    gif_width, gif_height = 800, int(800 * h / w)
    gif_images = []
    
    # We want a GIF of ~10-12 fps over ~16 seconds, sampling every 2 or 3 frames
    sample_step = max(1, total_frames // 150)
    for i in range(0, total_frames, sample_step):
        pil_img = Image.open(frame_files[i]).convert('RGB')
        pil_img = pil_img.resize((gif_width, gif_height), Image.Resampling.LANCZOS)
        # Quantize to 128 colors for compact file size
        pil_img = pil_img.quantize(colors=128, method=Image.Quantize.MEDIANCUT)
        gif_images.append(pil_img)

    if gif_images:
        duration_ms = int(1000 / (fps / sample_step))
        gif_images[0].save(
            gif_path,
            save_all=True,
            append_images=gif_images[1:],
            optimize=True,
            duration=duration_ms,
            loop=0
        )
        print(f"Encoded GIF: {gif_path} ({os.path.getsize(gif_path) / 1024 / 1024:.2f} MB)")

if __name__ == '__main__':
    encode()

