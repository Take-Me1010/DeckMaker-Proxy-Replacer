import { toFullUrl } from "../../shared/utils";

import { mappings } from "./settings";

export function replace(img: Element) {
  const src = img.getAttribute("src") as HTMLImageElement["src"];

  const s = src.split("/");
  const fileName = s[s.length - 1];

  for (const map of mappings) {
    if (fileName === map.original) {
      img.setAttribute("src", map.replaced);
      break;
    }
  }
}

export function replaceAllCurrentCards(deckContainer: Element) {
  const imgs = deckContainer.querySelectorAll("img.cardImage");
  for (const img of imgs) {
    replace(img);
  }
}

export function revertAllCurrentCards(deckContainer: Element) {
  const imgs = deckContainer.querySelectorAll("img.cardImage");
  for (const img of imgs) {
    const src = img.getAttribute("src") as HTMLImageElement["src"];

    for (const map of mappings) {
      if (src === map.replaced) {
        img.setAttribute("src", toFullUrl(map.original));
        break;
      }
    }
  }
}
