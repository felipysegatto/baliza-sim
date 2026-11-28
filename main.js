const { app, BrowserWindow, Menu } = require('electron');
const { autoUpdater } = require('electron-updater');
let win;
function createWindow() {
  win = new BrowserWindow({ width: 1280, height: 780, minWidth: 900, minHeight: 600,
    backgroundColor: '#1b1f27', title: 'Simulador de Baliza' });
  Menu.setApplicationMenu(null);
  win.loadFile('index.html');
}
app.whenReady().then(() => {
  createWindow();
  if (app.isPackaged) {
    autoUpdater.checkForUpdatesAndNotify().catch(() => {});
  }
});
app.on('window-all-closed', () => app.quit());
