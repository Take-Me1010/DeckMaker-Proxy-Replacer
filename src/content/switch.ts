// ref: https://migi.me/css/ios-toggle-switch/

import "./switch.css";

export const toggleButton = document.createElement("div");
toggleButton.innerHTML = `
  <div style="display: flex; justify-content: center;">
    <span style="font-size: 10px; color: white;">Proxy</span>
  </div>
  <div class="toggle_switch">
    <input type="checkbox" id="cb_toggle_switch" checked>
    <label for="cb_toggle_switch"></label>
  </div>
`;
