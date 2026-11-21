import folder from "../../imgs/pastaArtboard_1.svg?url";
import paper from "../../imgs/folha_1Artboard_1.svg?url";
import name from "../../imgs/nome2Artboard_1.svg?url";
import standingFawn from "../../imgs/bambidoisArtboard_1.svg?url";
import restingFawn from "../../imgs/bambi_ponto_cruzArtboard_1.svg?url";
import flower from "../../imgs/flor_ponto_cruzArtboard_1.svg?url";
import lily from "../../imgs/lilyArtboard_1.svg?url";

// Each file has a 1920 × 1080 artboard. Crop the empty margins for layout without
// changing the supplied artwork.
function crop(
  src: string,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  return {
    "--art-image": `url("${src}")`,
    "--art-size": `${192000 / width}% ${108000 / height}%`,
    "--art-position": `${(100 * x) / (1920 - width)}% ${(100 * y) / (1080 - height)}%`,
    "--art-ratio": `${width} / ${height}`,
  };
}

export const deskArt = {
  folder: crop(folder, 228, 95, 1380, 889),
  paper: crop(paper, 690, 255, 400, 569),
  name: crop(name, 875, 236, 1014, 427),
  standingFawn: crop(standingFawn, 420, 101, 666, 891),
  restingFawn: crop(restingFawn, 568, 294, 453, 367),
  flower: crop(flower, 624, 176, 280, 524),
  lily: crop(lily, 356, 297, 410, 549),
};
