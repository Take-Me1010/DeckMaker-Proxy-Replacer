/*
safari上で、shortcut を利用して動かすために、chrome extension API の storage をモックする。
content_script で使用している chrome extension API が増えるたびにここにモックを追加する。
*/

// `_settings` にはショートカット側で設定した辞書の変数を入れる。
const _settings = {};

const chrome = {
  storage: {
    local: {
      get: (key) => {
        return new Promise((resolve, reject) => {
          resolve({ settings: _settings });
        });
      },
    },
    onChanged: {
      addListener: () => {},
    },
  },
};

window.chrome = chrome;
