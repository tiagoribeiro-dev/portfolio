// A single Portuguese-style azulejo tile, drawn as SVG on a 100×100 grid.
// Quarter motifs in each corner join up with neighbouring tiles to form a
// ringed flower at every junction; half-diamonds on the edges do the same.

type Palette = { ink: string; glaze: string; grout: string };

export const palettes = {
  light: { ink: "#234e9c", glaze: "#f5f8fc", grout: "#dbe3ef" },
  dark: { ink: "#7fa3e0", glaze: "#18202d", grout: "#263246" },
} satisfies Record<string, Palette>;

const PETAL = "M50 50C58 41 58 29 50 17C42 29 42 41 50 50Z";
const SMALL_PETAL = "M50 50C54.5 45 54.5 39 50 33C45.5 39 45.5 45 50 50Z";
const CORNER_PETAL = "M0 0C6 -6.5 13 -6.5 19 0C13 6.5 6 6.5 0 0Z";

export function tileSvg({ ink, glaze, grout }: Palette): string {
  // At every tile junction: a thin ring around a small four-petal flower.
  const corners = [
    [0, 0],
    [100, 0],
    [0, 100],
    [100, 100],
  ]
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="30" fill="none" stroke="${ink}" stroke-width="2.5"/>` +
        `<circle cx="${x}" cy="${y}" r="24.5" fill="none" stroke="${ink}" stroke-width="1"/>` +
        [0, 90, 180, 270]
          .map(
            (r) =>
              `<path d="${CORNER_PETAL}" fill="${ink}" transform="translate(${x} ${y}) rotate(${r})"/>`,
          )
          .join("") +
        `<circle cx="${x}" cy="${y}" r="4" fill="${glaze}"/>`,
    )
    .join("");

  const petals = [0, 90, 180, 270]
    .map((r) => `<path d="${PETAL}" transform="rotate(${r} 50 50)"/>`)
    .join("");

  const smallPetals = [45, 135, 225, 315]
    .map((r) => `<path d="${SMALL_PETAL}" transform="rotate(${r} 50 50)"/>`)
    .join("");

  const diamonds = [
    [50, 0],
    [100, 50],
    [50, 100],
    [0, 50],
  ]
    .map(([x, y]) => `<path d="M${x} ${y - 7}L${x + 7} ${y}L${x} ${y + 7}L${x - 7} ${y}Z"/>`)
    .join("");

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">` +
    `<rect width="100" height="100" fill="${glaze}"/>` +
    corners +
    `<g fill="${ink}">${petals}${smallPetals}${diamonds}</g>` +
    `<circle cx="50" cy="50" r="7" fill="${glaze}"/>` +
    `<circle cx="50" cy="50" r="3.5" fill="${ink}"/>` +
    `<rect x="0.5" y="0.5" width="99" height="99" fill="none" stroke="${grout}" stroke-width="1"/>` +
    `</svg>`
  );
}

export function tileDataUri(palette: Palette): string {
  return `data:image/svg+xml,${encodeURIComponent(tileSvg(palette))}`;
}
