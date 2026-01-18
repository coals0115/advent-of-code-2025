function solve(input) {

  const cleanText = input.replace(/\\/g, "").replace(/\n/g, " ");
  const SHAPE_AREAS = [6, 7, 5, 7, 7, 7];
  const regex = /(\d+)x(\d+):\s*(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/g;

  let match;
  let validCount = 0;

  while ((match = regex.exec(cleanText)) !== null) {
    const width = parseInt(match[1], 10);
    const height = parseInt(match[2], 10);

    const counts = [
      parseInt(match[3], 10),
      parseInt(match[4], 10),
      parseInt(match[5], 10),
      parseInt(match[6], 10),
      parseInt(match[7], 10),
      parseInt(match[8], 10),
    ];

    const regionArea = width * height;

    let presentsArea = 0;
    for (let i = 0; i < 6; i++) {
      presentsArea += counts[i] * SHAPE_AREAS[i];
    }

    if (presentsArea <= regionArea) {
      validCount++;
    }
  }

  return validCount;
}
