import * as deckList from "./deckList";
import * as edit from "./edit";

type Route = {
  match: RegExp;
  canActivate: () => boolean;
  initialize: () => void;
  activate: () => void;
  deactivate: () => void;
};

export const routes: Route[] = [
  {
    match: /dm\/decks\/$/,
    ...deckList,
  },
  {
    match: /dm\/decks\/new/,
    ...edit,
  },
  {
    match: /dm\/decks\/.+\/edit/,
    ...edit,
  },
];
