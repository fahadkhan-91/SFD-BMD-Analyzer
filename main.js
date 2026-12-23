const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    title: 'SFD / BMD Analyzer',
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false   // allow local file access for jsPDF etc.
    },
    backgroundColor: '#0d1117',
    show: false   // hide until ready
  });

  // Load the HTML file
  mainWindow.loadFile('index.html');

  // Show window when ready (no white flash)
  mainWindow.once('ready-to-show', function() {
    mainWindow.show();
    mainWindow.focus();
  });

  // Open external links in browser
  mainWindow.webContents.setWindowOpenHandler(function(details) {
    shell.openExternal(details.url);
    return { action: 'deny' };
  });

  mainWindow.on('closed', function() {
    mainWindow = null;
  });

  // Custom menu
  const menuTemplate = [
    {
      label: 'File',
      submenu: [
        {
          label: 'New / Clear',
          accelerator: 'CmdOrCtrl+N',
          click: function() {
            mainWindow.webContents.executeJavaScript(
              'document.getElementById("clr").click();'
            );
          }
        },
        { type: 'separator' },
        {
          label: 'Export PNG',
          accelerator: 'CmdOrCtrl+Shift+P',
          click: function() {
            mainWindow.webContents.executeJavaScript('exportPNG();');
          }
        },
        {
          label: 'Export PDF',
          accelerator: 'CmdOrCtrl+Shift+D',
          click: function() {
            mainWindow.webContents.executeJavaScript('exportPDF();');
          }
        },
        {
          label: 'Export CSV',
          accelerator: 'CmdOrCtrl+Shift+C',
          click: function() {
            mainWindow.webContents.executeJavaScript('exportCSV();');
          }
        },
        { type: 'separator' },
        {
          label: 'Exit',
          accelerator: 'CmdOrCtrl+Q',
          click: function() { app.quit(); }
        }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        {
          label: 'Undo',
          accelerator: 'CmdOrCtrl+Z',
          click: function() {
            mainWindow.webContents.executeJavaScript('undo();');
          }
        },
        {
          label: 'Redo',
          accelerator: 'CmdOrCtrl+Y',
          click: function() {
            mainWindow.webContents.executeJavaScript('redo();');
          }
        },
        { type: 'separator' },
        {
          label: 'Clear All Loads',
          click: function() {
            mainWindow.webContents.executeJavaScript(
              'document.getElementById("clr").click();'
            );
          }
        }
      ]
    },
    {
      label: 'View',
      submenu: [
        {
          label: 'Toggle Dark/Light Theme',
          click: function() {
            mainWindow.webContents.executeJavaScript(
              'document.getElementById("thm").click();'
            );
          }
        },
        { type: 'separator' },
        { role: 'reload', label: 'Reload' },
        { role: 'togglefullscreen', label: 'Full Screen' },
        { type: 'separator' },
        { role: 'zoomin',  label: 'Zoom In' },
        { role: 'zoomout', label: 'Zoom Out' },
        { role: 'resetzoom', label: 'Reset Zoom' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'Keyboard Shortcuts',
          click: function() {
            mainWindow.webContents.executeJavaScript(
              'document.getElementById("hlp").click();'
            );
          }
        },
        { type: 'separator' },
        {
          label: 'About SFD/BMD Analyzer',
          click: function() {
            const { dialog } = require('electron');
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'About',
              message: 'SFD / BMD Analyzer',
              detail: 'Version 1.0.0\n\nProfessional Shear Force & Bending Moment analysis tool.\n\nFeatures:\n- 5 load types with drag & drop\n- Real-time SFD, BMD & Deflection diagrams\n- Unit system (m/kN, mm/N, mm/kN, cm/kN)\n- Cross-section stress calculator\n- PDF, PNG & CSV export',
              buttons: ['OK']
            });
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(menuTemplate);
  Menu.setApplicationMenu(menu);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', function() {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', function() {
  if (mainWindow === null) createWindow();
});
