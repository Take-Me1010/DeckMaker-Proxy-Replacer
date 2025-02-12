import { toggleButton } from './switch'

const IMAGE__URL = 'https://storage.googleapis.com/ka-nabell-card-images/img/s/card/' as const

type Mapping = {
  /**original basename like `"card100219518_1.jpg"`*/
  readonly original: string,
  /**full url replaced with */
  readonly replaced: string,
}

// TODO: ユーザーが設定できるようにする
const mappings: Mapping[] = [
  {
    original: 'card100219518_1.jpg',
    replaced: 'https://storage.googleapis.com/gachi-matome.appspot.com/1/Gi2nc9QbEAAsv2k.jpg'
  },
  {
    original: 'card100312932_1.jpg',
    replaced: 'https://storage.googleapis.com/gachi-matome.appspot.com/1/02-169.jpg'
  }
]


function replace(img: Element) {
  const src = img.getAttribute('src') as HTMLImageElement['src']

  const s = src.split('/')
  const fileName = s[s.length - 1]

  for (const map of mappings) {
    if (fileName === map.original) {
      img.setAttribute('src', map.replaced)
      break
    }
  }
}

function replaceAllCurrentCards(deckContainer: Element) {
  const imgs = deckContainer.querySelectorAll('img.cardImage')
  for (const img of imgs) {
    replace(img)
  }
}

function revertAllCurrentCards(deckContainer: Element) {
  const imgs = deckContainer.querySelectorAll('img.cardImage')
  for (const img of imgs) {
    const src = img.getAttribute('src') as HTMLImageElement['src']

    for (const map of mappings) {
      if (src === map.replaced) {
        img.setAttribute('src', `${IMAGE__URL}${map.original}`)
        break
      }
    }
  }
}

function initialize() {
  const actionsContainer = document.querySelector('.actionButtons')
  if (!actionsContainer) {
    throw new Error('Actions container not found')
  }

  actionsContainer.prepend(toggleButton)

  const tb = document.getElementById('cb_toggle_switch') as HTMLInputElement
  tb.addEventListener('change', (e) => {
    if ((e.target as HTMLInputElement).checked) {
      activate()
    } else {
      deactivate()
    }
  });
}

let deckObserver: MutationObserver | undefined = undefined
let modalObserver: MutationObserver | undefined = undefined

function activate() {
  const deckContainer = document.querySelector('.MainCards')
  if (!deckContainer) {
    throw new Error('Deck container not found')
  }

  replaceAllCurrentCards(deckContainer)

  deckObserver = new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        const img = (node as Element).querySelector('img.cardImage')
        if (!img) {
          continue
        }

        replace(img)
      }
    }
  })

  deckObserver.observe(deckContainer, {
    childList: true
  })

  const modal = document.querySelector('div.cardDetailModal')
  if (!modal) {
    throw new Error('Modal not found')
  }

  modalObserver = new MutationObserver(() => {
    const img = modal.querySelector('img.thumbnailImage')
    if (!img) return

    replace(img)
  });

  modalObserver.observe(modal, {
    attributes: true,   // classに`is-show`が追加されるのでそれを監視
  })
}

function deactivate() {
  deckObserver?.disconnect()
  modalObserver?.disconnect()

  const deckContainer = document.querySelector('.MainCards') as HTMLDivElement;

  revertAllCurrentCards(deckContainer)
}

// HACK: ロードを遅延してレンダリングを待つ
(() => {
  let timer: number | undefined = undefined

  const waiter = () => {
    if (document.querySelector('.MainCard') && timer) {
      clearInterval(timer);
      initialize();
      activate();
    }
  }
  timer = setInterval(waiter, 1000);
})()
