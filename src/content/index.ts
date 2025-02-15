import { IMAGE_URL } from "../shared/constants";
import type { Settings, Mapping } from "../shared/types";

import { toggleButton } from "./switch";

let mappings: Mapping[] = [];

async function loadMappings() {
  const { settings } = (await chrome.storage.local.get("settings")) as {
    settings: Settings;
  };
  if (!settings) {
    return;
  }
  mappings = settings.mappings;
}

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "local") return;

  if (changes.settings) {
    mappings = changes.settings.newValue.mappings;
    replaceAllCurrentCards(document.querySelector(".MainCards") as Element);
  }
});

function replace(img: Element) {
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

function replaceAllCurrentCards(deckContainer: Element) {
  const imgs = deckContainer.querySelectorAll("img.cardImage");
  for (const img of imgs) {
    replace(img);
  }
}

function revertAllCurrentCards(deckContainer: Element) {
  const imgs = deckContainer.querySelectorAll("img.cardImage");
  for (const img of imgs) {
    const src = img.getAttribute("src") as HTMLImageElement["src"];

    for (const map of mappings) {
      if (src === map.replaced) {
        img.setAttribute("src", `${IMAGE_URL}${map.original}`);
        break;
      }
    }
  }
}

function initialize() {
  const actionsContainer = document.querySelector(".actionButtons");
  if (!actionsContainer) {
    throw new Error("Actions container not found");
  }

  actionsContainer.prepend(toggleButton);

  const tb = document.getElementById("cb_toggle_switch") as HTMLInputElement;
  tb.addEventListener("change", (e) => {
    if ((e.target as HTMLInputElement).checked) {
      activate();
    } else {
      deactivate();
    }
  });
}

let deckObserver: MutationObserver | undefined = undefined;
let modalObserver: MutationObserver | undefined = undefined;
let drawTestContainerObserver: MutationObserver | undefined = undefined;

async function activate() {
  await loadMappings();

  const deckContainer = document.querySelector(".MainCards");
  if (!deckContainer) {
    throw new Error("Deck container not found");
  }

  replaceAllCurrentCards(deckContainer);

  deckObserver = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        const img = (node as Element).querySelector("img.cardImage");
        if (!img) {
          continue;
        }

        replace(img);
      }
    }
  });

  deckObserver.observe(deckContainer, {
    childList: true,
  });

  const modal = document.querySelector("div.cardDetailModal");
  if (!modal) {
    throw new Error("Modal not found");
  }

  modalObserver = new MutationObserver(() => {
    const img = modal.querySelector("img.thumbnailImage");
    if (!img) return;

    replace(img);
  });

  modalObserver.observe(modal, {
    attributes: true, // classに`is-show`が追加されるのでそれを監視
  });

  const DrawTestContainer = document.querySelector(".DrawMainDeck");
  if (!DrawTestContainer) {
    throw new Error("Deck drawer not found");
  }

  drawTestContainerObserver = new MutationObserver((records) => {
    console.log(records);
    for (const record of records) {
      (record.target as Element).querySelectorAll("img").forEach((img) => {
        replace(img);
      });
    }
  });

  drawTestContainerObserver.observe(DrawTestContainer, {
    childList: true,
    subtree: true,
  });
}

function deactivate() {
  deckObserver?.disconnect();
  modalObserver?.disconnect();
  drawTestContainerObserver?.disconnect();

  const deckContainer = document.querySelector(".MainCards") as HTMLDivElement;

  revertAllCurrentCards(deckContainer);
}

// HACK: ロードを遅延してレンダリングを待つ
(() => {
  let timer: NodeJS.Timeout | undefined = undefined;

  const waiter = () => {
    if (document.querySelector(".MainCard") && timer) {
      clearInterval(timer);
      initialize();
      activate();
    }
  };
  timer = setInterval(waiter, 1000);
})();
