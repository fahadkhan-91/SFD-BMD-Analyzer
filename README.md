# SFD / BMD Analyzer

A desktop application for drawing Shear Force, Bending Moment and Deflection diagrams of beams. Built with Electron, HTML and JavaScript for civil engineering students and preliminary checks.

## Features
- Beam types: simply supported, cantilever, propped cantilever and overhanging
- Five load types with drag and drop
- Real-time SFD, BMD and deflection diagrams
- Unit systems: m/kN, mm/N, mm/kN and cm/kN
- Results table and step-by-step view
- Cross-section stress calculator: rectangular, circular, I and T sections
- Export to PDF, PNG and CSV
- Undo/redo, dark/light theme

## Download
Get the Windows installer from the [Releases](https://github.com/fahadkhan-91/sfd-bmd-analyzer/releases) page (Windows 10 or later, 64-bit).

## Run from source
Requires [Node.js](https://nodejs.org).

```bash
git clone https://github.com/fahadkhan-91/sfd-bmd-analyzer.git
cd sfd-bmd-analyzer
npm install
npm start
```

## Build
```bash
npm run build
```
Then compile `setup.iss` with Inno Setup to create the installer.

## Keyboard shortcuts
| Key | Action |
|---|---|
| Ctrl+N | New / clear |
| Ctrl+Z / Ctrl+Y | Undo / redo |
| Del | Delete selected load |
| Esc | Deselect |
| ? | Show shortcuts |

## Notes
- PDF export needs an internet connection (jsPDF is loaded from a CDN).
- For learning and preliminary analysis only. Verify results independently before using them in design.

## Author
Muhammad Fahad Khan, BSc Civil Engineering, The Islamia University of Bahawalpur
