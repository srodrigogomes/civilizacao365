// CIVILIZAÇÃO 365 — janela sem bordas (gadget)
// 1) Endereço do site. Se você fez um fork, troque pela URL do seu GitHub Pages.
const URL = 'https://srodrigogomes.github.io/civilizacao365/';
// 2) Iniciar junto com o Windows (só vale no app empacotado .exe)
const INICIAR_COM_WINDOWS = true;

const { app, BrowserWindow, screen } = require('electron');
let win;

function criar() {
  const { workArea } = screen.getPrimaryDisplay();
  const w = Math.round(workArea.width * 0.55);
  const h = Math.round(w * 9 / 16);
  win = new BrowserWindow({
    width: w,
    height: h,
    x: workArea.x + workArea.width - w - 20,
    y: workArea.y + workArea.height - h - 20,
    frame: false,
    transparent: true,   // janela transparente: o mar se funde com o seu papel de parede
    hasShadow: false,
    resizable: false,    // no Windows, janelas transparentes não redimensionam
    backgroundColor: '#00000000',
    title: 'Civilização 365',
    autoHideMenuBar: true,
  });
  win.setMenu(null);

  // sem internet: tenta de novo a cada 15 s
  win.webContents.on('did-fail-load', (_e, code) => {
    if (code === -3) return;
    setTimeout(() => win.loadURL(URL).catch(() => {}), 15000);
  });

  // permite arrastar a janela pelo cartão "CIVILIZAÇÃO 365"
  win.webContents.on('did-finish-load', () => {
    win.webContents.insertCSS('#hud{-webkit-app-region:drag}#tb,#dev,#lg,#nt{-webkit-app-region:no-drag}');
  });

  // atalhos: F11 tela cheia, Ctrl+Q fechar, F12 ferramentas
  win.webContents.on('before-input-event', (_e, i) => {
    if (i.type !== 'keyDown') return;
    if (i.key === 'F11') win.setFullScreen(!win.isFullScreen());
    if (i.control && i.key.toLowerCase() === 'q') app.quit();
    if (i.key === 'F12') win.webContents.toggleDevTools();
    if (i.key === 'F5' || (i.control && i.key.toLowerCase() === 'r')) win.webContents.reloadIgnoringCache();
  });

  // sempre busca a versão mais recente do site ao abrir
  win.webContents.session.clearCache().finally(() => win.loadURL(URL).catch(() => {}));
}

app.whenReady().then(() => {
  if (INICIAR_COM_WINDOWS && app.isPackaged) app.setLoginItemSettings({ openAtLogin: true });
  criar();
});
app.on('window-all-closed', () => app.quit());
