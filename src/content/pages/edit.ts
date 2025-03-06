import * as replacer from "../common/replacer";
import { loadMappings } from "../common/settings";
import { CopyButton } from "../components/CopyButton";
import { ToggleButton } from "../components/ToggleButton";

export function canActivate() {
  return document.querySelector(".MainCards") !== null;
}

export function initialize() {
  const actionsContainer = document.querySelector(".actionButtons");
  if (!actionsContainer) {
    throw new Error("Actions container not found");
  }

  actionsContainer.prepend(ToggleButton);

  const tb = document.getElementById("cb_toggle_switch") as HTMLInputElement;
  tb.addEventListener("change", (e) => {
    if ((e.target as HTMLInputElement).checked) {
      activate();
    } else {
      deactivate();
    }
  });
}

const observers: MutationObserver[] = [];

export async function activate() {
  await loadMappings();

  const deckContainer = document.querySelector(".MainCards");
  if (!deckContainer) {
    throw new Error("Deck container not found");
  }

  replacer.replaceAllCurrentCards(deckContainer);

  const deckObserver = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        const img = (node as Element).querySelector("img.cardImage");
        if (!img) {
          continue;
        }

        replacer.replace(img);
      }
    }
  });

  deckObserver.observe(deckContainer, {
    childList: true,
  });

  observers.push(deckObserver);

  const modal = document.querySelector<HTMLDivElement>("div.cardDetailModal");
  if (!modal) {
    throw new Error("Modal not found");
  }

  const modalObserver = new MutationObserver((records) => {
    const modal = records[0]?.target as HTMLDivElement | undefined;
    if (!modal) return;

    const img = modal.querySelector("img.thumbnailImage");
    if (!img) return;

    replacer.replace(img);

    const modeArea = modal.querySelector(".modeArea");
    if (!modeArea) return;

    const copyImgSrcButton = CopyButton();
    copyImgSrcButton.addEventListener("click", (e) => {
      const src = img.getAttribute("src");
      if (!src) return;

      navigator.clipboard.writeText(src);

      const self = e.target as HTMLButtonElement;
      const originalText = self.textContent;
      self.textContent = "Copied!";
      setTimeout(() => {
        self.textContent = originalText;
      }, 1000);
    });

    modeArea.appendChild(copyImgSrcButton);
  });

  // モーダルはDOMから消されることがあるので、親要素で監視する
  const modalWrapperObserver = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node instanceof HTMLDivElement && node.classList.contains("cardDetailModal")) {
          modalObserver.disconnect();
          modalObserver.observe(node, {
            attributes: true,
          });
        }
      }
    }
  });

  modalWrapperObserver.observe(document.querySelector(".DeckEditor") as Node, {
    childList: true,
  });
  observers.push(modalWrapperObserver);

  modalObserver.observe(modal, {
    attributes: true, // classに`is-show`が追加されるのでそれを監視
  });

  observers.push(modalObserver);

  const DrawTestContainer = document.querySelector(".DrawMainDeck");
  if (!DrawTestContainer) {
    throw new Error("Deck drawer not found");
  }

  const drawTestContainerObserver = new MutationObserver((records) => {
    for (const record of records) {
      (record.target as Element).querySelectorAll("img").forEach((img) => {
        replacer.replace(img);
      });
    }
  });

  drawTestContainerObserver.observe(DrawTestContainer, {
    childList: true,
    subtree: true,
  });

  observers.push(drawTestContainerObserver);

  const drawTestCardDetailImage = document.querySelector<HTMLImageElement>(
    ".CardDetailContainer > .mainCardArea > .thumbnailImage"
  );
  if (!drawTestCardDetailImage) {
    throw new Error("Draw test card detail image not found");
  }

  const drawTestCardDetailImageObserver = new MutationObserver((records) => {
    const img = records[0].target as HTMLImageElement;
    if (!img) return;

    replacer.replace(img);
  });

  drawTestCardDetailImageObserver.observe(drawTestCardDetailImage, {
    attributes: true,
  });

  observers.push(drawTestCardDetailImageObserver);
}

export function deactivate() {
  for (const ob of observers) {
    ob?.disconnect();
  }
  observers.splice(0);

  const deckContainer = document.querySelector(".MainCards") as HTMLDivElement;
  if (deckContainer) replacer.revertAllCurrentCards(deckContainer);
}
