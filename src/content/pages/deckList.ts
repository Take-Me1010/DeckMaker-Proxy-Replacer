import { replace } from "../common/replacer";
import { loadMappings } from "../common/settings";

export function canActivate() {
  return document.querySelector(".DMDeckList") !== null;
}

export function initialize() {}

const observers: MutationObserver[] = [];

export async function activate() {
  await loadMappings();
  const deckList = document.querySelector(".DMDeckList");
  if (!deckList) {
    throw new Error("Deck list not found");
  }

  const deckListObserver = new MutationObserver(() => {
    const imgs = deckList.querySelectorAll(".mainCard.card > img");
    if (!imgs) {
      return;
    }

    for (const img of imgs) {
      replace(img);
    }
  });

  deckListObserver.observe(deckList, {
    childList: true,
    subtree: true,
  });
}

export function deactivate() {
  for (const ob of observers) {
    ob?.disconnect();
  }
  observers.splice(0);
}
