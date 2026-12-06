// The validation sizes every template must render at (see "Validation sizes" in AGENTS.md, which lists the same set; `tools/reference-sizes.test.mjs` fails when they differ).
export const REFERENCE_SIZES = {
  Landscape: [[1920, 1080], [1366, 768], [1280, 720], [1024, 768], [800, 480], [3840, 2160]],
  Portrait: [[1080, 1920], [768, 1024], [720, 1280], [480, 800]],
  Square: [[1080, 1080]],
  Zones: [[1920, 945], [1920, 540], [1920, 480]],
  'Horizontal bars': [[1920, 240], [1920, 120], [1920, 81], [1920, 56]],
  'Vertical bars': [[240, 1920], [120, 1920], [81, 1920], [56, 1920]],
};
