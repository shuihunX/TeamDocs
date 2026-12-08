# 03-自动切换 Node 版本

> 更新日期：2026-09-15
> 仅本机：进入项目目录时由 fnm 自动切换 Node 版本，不进仓库、不影响同事。

## 目录

- [适用说明](#适用说明)
- [一次性：本机开启 cd 自动切换](#一次性本机开启-cd-自动切换)
- [每个项目：写版本文件并排除出仓库](#每个项目写版本文件并排除出仓库)
- [验证与注意](#验证与注意)

---

## 适用说明

团队 README 仍写手动命令（如 `fnm use 22`），同事按文档执行即可。
本机希望 `cd` 进目录就自动切版本时，用下面两步：shell 开一次 `--use-on-cd`，再在对应仓库根目录放版本文件，并用 `.git/info/exclude` 忽略（只对本机 git 生效，不要改共享的 `.gitignore`）。

## 一次性：本机开启 cd 自动切换

已安装 [fnm](https://github.com/Schniz/fnm) 后，在 `~/.zprofile`（zsh）中加入：

```bash
eval "$(fnm env --use-on-cd)"
```

保存后新开一个终端生效。只需配一次，之后所有带版本文件的目录都会自动切。
已安装的版本可用 `fnm list` 查看；缺对应大版本时先 `fnm install 22`（或 24）。

## 每个项目：写版本文件并排除出仓库

在**仓库根目录**建 `.node-version`，内容只写大版本号（与该项目 README 里的 Node 一致），例如 `22`。
然后编辑 `.git/info/exclude`（此文件本身就不进仓库），末尾追加：

```
# 仅本机：进入目录自动切 Node，不提交仓库
.node-version
```

不要把这个文件加到项目 `.gitignore`，也不要 `git add`。

## 验证与注意

在项目根目录执行：

```bash
fnm use && node -v
git check-ignore -v .node-version
```

应看到已切到对应 Node，且 ignore 来源是 `.git/info/exclude`。`git status` 不应出现这个文件。

换电脑或重装系统后：shell 里的 `--use-on-cd` 要再配；每个仓库的 `.node-version`、`.git/info/exclude` 也要再写一遍（clone 下来是没有的）。
