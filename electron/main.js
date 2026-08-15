const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

const isDev = !!process.env.ELECTRON_START_URL;

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 960,
    minHeight: 600,
    autoHideMenuBar: true,
    backgroundColor: '#fdf2f8',
    title: 'RajinKerja.id',
    icon: path.join(__dirname, '../public/img/icons/android-chrome-512x512.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  if (isDev) {
    win.loadURL(process.env.ELECTRON_START_URL);
    win.webContents.openDevTools({ mode: 'detach' });
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  if (process.env.ELECTRON_SMOKE_TEST) {
    win.webContents.on('console-message', (event, level, message, line, sourceId) => {
      console.log(`[RENDERER:${level}] ${message} (${sourceId}:${line})`);
    });
    win.webContents.once('did-finish-load', () => {
      setTimeout(async () => {
        try {
          const info = await win.webContents.executeJavaScript(`(() => {
            const app = document.getElementById('app');
            const css = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map(l => l.href);
            return {
              title: document.title,
              href: location.href,
              appChildren: app ? app.children.length : -1,
              bodyChildren: document.body ? document.body.children.length : -1,
              htmlPreview: app ? app.innerHTML.replace(/\\s+/g, ' ').slice(0, 180) : 'NO #APP',
              stylesheets: css
            };
          })()`);
          console.log('ELECTRON_SMOKE_INFO ' + JSON.stringify(info));
        } catch (e) {
          console.log('ELECTRON_SMOKE_ERR ' + e.message);
        }
        console.log('ELECTRON_SMOKE_OK');
        app.quit();
      }, 4000);
    });
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
