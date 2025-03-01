import { type Settings, type Mapping } from "../../shared/types";

import { replaceAllCurrentCards } from "./replacer";

export let mappings: Mapping[] = [];

export async function loadMappings() {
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
