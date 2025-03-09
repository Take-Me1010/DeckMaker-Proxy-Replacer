import { createRoot } from "react-dom/client";

import * as replacer from "../common/replacer";
import { loadMappings } from "../common/settings";
import { CopyButton } from "../components/CopyButton";
import App from "../components/Options";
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

  const deckEditor = document.querySelector<HTMLDivElement>(".DeckEditor");
  if (!deckEditor) {
    throw new Error("Deck editor not found");
  }
  const style = document.createElement("style");
  style.type = "text/css";
  style.textContent = /* css */ `
    .DeckEditor {left: calc((100vw - 2 * var(--deck-editor-width)) / 2) !important;}
    #react-root {
      position: fixed; top: 0; left: calc((100vw - 2 * var(--deck-editor-width)) / 2 + var(--deck-editor-width));
      padding: 1rem 1rem;
      max-width: var(--deck-editor-width);
      overflow-y: auto;
      height: 100vh;
      background-color: var(--background-color);
    }
  `;
  document.head.appendChild(style);

  const reactRoot = document.createElement("div");
  reactRoot.id = "react-root";
  (deckEditor.parentElement as Element).appendChild(reactRoot);

  createRoot(reactRoot).render(<App />);
}

function createDeckObservers(): MutationObserver[] {
  const deckContainer = document.querySelector(".MainCards");
  if (!deckContainer) {
    throw new Error("Deck container not found");
  }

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

  return [deckObserver];
}

function createDetailModalObservers(): MutationObserver[] {
  /**最新のモーダル要素を取得する */
  const getModal = () => document.querySelector("div.cardDetailModal") as HTMLDivElement;

  const modalObserver = new MutationObserver(() => {
    const modal = getModal();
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

  modalObserver.observe(getModal(), {
    attributes: true, // classに`is-show`が追加されるのでそれを監視
  });

  return [modalObserver, modalWrapperObserver];
}

function createDrawTestModalObservers(): MutationObserver[] {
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

  return [drawTestContainerObserver, drawTestCardDetailImageObserver];
}

/**
 * MutationObserver をリセットするための配列
 * NOTE: 必ず `activate` 及び `deactivate` からしか参照しないこと
 */
const observers: MutationObserver[] = [];

export async function activate() {
  await loadMappings();

  const deckContainer = document.querySelector(".MainCards");
  if (!deckContainer) {
    throw new Error("Deck container not found");
  }
  replacer.replaceAllCurrentCards(deckContainer);

  observers.push(
    ...createDeckObservers(),
    ...createDetailModalObservers(),
    ...createDrawTestModalObservers()
  );
}

export function deactivate() {
  for (const ob of observers) {
    ob?.disconnect();
  }
  observers.splice(0);

  const deckContainer = document.querySelector(".MainCards") as HTMLDivElement;
  if (deckContainer) replacer.revertAllCurrentCards(deckContainer);
}
