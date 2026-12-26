# 泰拉剧情导航

[打开网页版](https://innovationstudio319.github.io/Terra-Story-Atlas-Web/) · [下载 Windows 单文件版](https://github.com/innovationstudio319/Terra-Story-Atlas-Web/releases/latest/download/Terra-Story-Atlas.exe) · [历史版本与校验文件](https://github.com/innovationstudio319/Terra-Story-Atlas-Web/releases)

按国服首发时间整理《明日方舟》剧情、漫画、动画与特别节目。可以核对观看前置、勾选已看内容和查找下一篇。

## 选择使用方式

- 网页版首次加载需要联网。浏览器成功缓存网页后，网络中断时也能使用目录、前置检查和进度记录。视频和漫画等外部链接仍需联网。
- Windows x64 用户可直接运行 `Terra-Story-Atlas.exe`。下载更新不影响当前阅读，准备好后点击「重启更新」。可在右上角手动检查更新。
- 如果 Releases 下载不畅，可以使用 [Pages 备用下载](https://innovationstudio319.github.io/Terra-Story-Atlas-Web/downloads/Terra-Story-Atlas.exe) 和 [配套 SHA-256 校验文件](https://innovationstudio319.github.io/Terra-Story-Atlas-Web/downloads/Terra-Story-Atlas.exe.sha256)。
- v34 或更早版本需要手动下载一次。先在旧版点「结束运行」，再双击新文件。

## 观看进度

记录保存在当前浏览器。换网址、设备或浏览器时，在原页面「进度备份与恢复」中导出 JSON，再到新页面导入。不同网址的进度不会自动同步。

## 版本校验

在 [Releases](https://github.com/innovationstudio319/Terra-Story-Atlas-Web/releases) 下载同一版本的 EXE 与 `.sha256` 文件。在文件所在目录运行以下 PowerShell 命令，核对输出与校验文件首列。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath ./Terra-Story-Atlas.exe
```

如需反馈剧情归属、观看入口或程序问题，可在 [Issues](https://github.com/innovationstudio319/Terra-Story-Atlas-Web/issues) 提交篇名和复现步骤。请勿上传个人进度备份或其他隐私信息。

非官方阅读工具。游戏及相关作品版权归原权利方所有。
