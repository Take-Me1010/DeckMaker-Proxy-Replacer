import { IMAGE_URL } from "../constants";

export const isKanabellUrl = (url: string) => {
  return url.startsWith(IMAGE_URL);
};

export const extractBasename = (url: string) => {
  return url.split("/").pop();
};

export const toFullUrl = (basename: string) => {
  return `${IMAGE_URL}card/${basename}`;
};
