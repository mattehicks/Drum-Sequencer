const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1600,
    height: 1000,
    backgroundColor: '#111111',
    title: 'D20 Sequencer',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });

  // Web links (d20drums.com) open in the system browser, not inside the app.
  const isWeb = (url) => /^https?:/i.test(url);
  win.webContents.on('will-navigate', (e, url) => {
    if (isWeb(url)) { e.preventDefault(); shell.openExternal(url); }
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isWeb(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.loadFile(path.join(__dirname, 'V2', 'index.html'));
}

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

app.whenReady().then(() => {
  // Folder library and Save Project use the File System Access API.
  const { session } = require('electron');
  session.defaultSession.setPermissionCheckHandler(() => true);
  session.defaultSession.setPermissionRequestHandler((_wc, _permission, done) => done(true));
  createWindow();
});

app.on('window-all-closed', () => app.quit());
