; =====================================================
; SFD/BMD Analyzer - InnoSetup Installer Script
; =====================================================

#define AppName      "SFD BMD Analyzer"
#define AppVersion   "1.0.0"
#define AppPublisher "Muhammad Fahad Khan"
#define AppExeName   "SFD BMD Analyzer.exe"
#define AppSourceDir "dist\win-unpacked"

[Setup]
AppId={{F1A2B3C4-D5E6-7890-ABCD-EF0123456789}
AppName={#AppName}
AppVersion={#AppVersion}
AppPublisher={#AppPublisher}
AppPublisherURL=https://github.com/fahadkhan-91/sfd-bmd-analyzer
AppSupportURL=https://github.com/fahadkhan-91/sfd-bmd-analyzer
AppUpdatesURL=https://github.com/fahadkhan-91/sfd-bmd-analyzer
DefaultDirName={autopf}\{#AppName}
DefaultGroupName={#AppName}
AllowNoIcons=yes
OutputDir=InnoOutput
OutputBaseFilename=SFD-BMD-Analyzer-Setup-v{#AppVersion}
Compression=lzma2/ultra64
SolidCompression=yes
WizardStyle=modern
WizardSizePercent=120
SetupIconFile=icon.ico
PrivilegesRequired=lowest
PrivilegesRequiredOverridesAllowed=dialog
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
MinVersion=10.0

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "Create a &desktop shortcut"; GroupDescription: "Additional shortcuts:"

[Files]
Source: "{#AppSourceDir}\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\{#AppName}"; Filename: "{app}\{#AppExeName}"; Comment: "Shear Force and Bending Moment Analyzer"
Name: "{group}\Uninstall {#AppName}"; Filename: "{uninstallexe}"
Name: "{autodesktop}\{#AppName}"; Filename: "{app}\{#AppExeName}"; Comment: "Shear Force and Bending Moment Analyzer"; Tasks: desktopicon

[Run]
Filename: "{app}\{#AppExeName}"; Description: "Launch {#AppName}"; Flags: nowait postinstall skipifsilent; WorkingDir: "{app}"

[UninstallRun]
Filename: "taskkill.exe"; Parameters: "/F /IM ""{#AppExeName}"""; Flags: runhidden skipifdoesntexist; RunOnceId: "KillApp"

[UninstallDelete]
Type: filesandordirs; Name: "{app}"

[Code]
function InitializeSetup(): Boolean;
var
  ResultCode: Integer;
begin
  Result := True;
  Exec('taskkill.exe', '/F /IM "SFD BMD Analyzer.exe"', '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
end;
