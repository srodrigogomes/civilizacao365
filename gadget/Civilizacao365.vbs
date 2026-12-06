' Abre o gadget CIVILIZAÇÃO 365 sem janela de terminal.
' Funciona em qualquer pasta: usa a pasta onde este arquivo está.
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
dir = fso.GetParentFolderName(WScript.ScriptFullName)
sh.CurrentDirectory = dir
sh.Run """" & dir & "\node_modules\electron\dist\electron.exe"" """ & dir & "\main.js""", 1, False
