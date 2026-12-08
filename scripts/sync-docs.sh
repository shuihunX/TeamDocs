#!/bin/bash
# 把本机「各项目仓库」对应源仓库的说明文档镜像到 TeamDocs。规则见 开始使用/同步文档.md。

set -e

TEAMDOCS_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REPOS_ROOT="${PROJECT_REPOS_ROOT:-$(cd "$TEAMDOCS_ROOT/.." && pwd)}"
PROJECTS_ROOT="$TEAMDOCS_ROOT/项目资料/各项目仓库"

changed=0

copy_file() {
  local src="$1"
  local dest="$2"
  local label="$3"

  if [ ! -f "$src" ]; then
    echo "缺少文件，已跳过：$label"
    return
  fi

  if [ -f "$dest" ] && cmp -s "$src" "$dest"; then
    return
  fi

  mkdir -p "$(dirname "$dest")"
  cp "$src" "$dest"
  echo "更新：$label"
  changed=1
}

copy_dir() {
  local name="$1"
  local source_root="$2"
  local dest_root="$3"
  local label="$4"
  local src="$source_root/$name/"
  local dest="$dest_root/$name/"

  if [ ! -d "$source_root/$name" ]; then
    echo "缺少目录，已跳过：$label/$name"
    return
  fi

  mkdir -p "$dest"
  local output
  output="$(rsync -a --delete -i \
    --exclude 'Git提交记录.md' \
    --exclude '.DS_Store' \
    --exclude '*.source.md' \
    "$src" "$dest")"

  if [ -n "$output" ]; then
    echo "更新目录：$label/$name"
    changed=1
  fi
}

copy_readme() {
  local source_root="$1"
  local dest_root="$2"
  local label="$3"
  local candidate src=""

  for candidate in README.md README.MD Readme.md readme.md; do
    if [ -f "$source_root/$candidate" ]; then
      src="$source_root/$candidate"
      break
    fi
  done

  if [ -z "$src" ]; then
    echo "缺少文件，已跳过：$label/README.md"
    return
  fi

  copy_file "$src" "$dest_root/README.md" "$label/README.md"
}

sync_repo() {
  local source_root="$1"
  local dest_root="$2"
  local label="$3"
  local entry name

  if [ ! -d "$source_root" ]; then
    echo "未找到源仓库，已跳过：$label（$source_root）"
    return
  fi

  copy_readme "$source_root" "$dest_root" "$label"

  for entry in "$source_root"/*; do
    [ -e "$entry" ] || continue
    name="$(basename "$entry")"
    case "$name" in
      [Zz]-*)
        if [ -d "$entry" ]; then
          copy_dir "$name" "$source_root" "$dest_root" "$label"
        else
          copy_file "$entry" "$dest_root/$name" "$label/$name"
        fi
        ;;
    esac
  done

  if [ ! -d "$dest_root" ]; then
    return
  fi

  rm -f "$dest_root/仓库说明.md"

  for entry in "$dest_root"/*; do
    [ -e "$entry" ] || continue
    name="$(basename "$entry")"
    case "$name" in
      [Zz]-*)
        if [ ! -e "$source_root/$name" ]; then
          rm -rf "$entry"
          echo "删除：$label/$name"
          changed=1
        fi
        ;;
    esac
  done

  rm -f "$dest_root"/[Zz]-*/Git提交记录.md
}

echo "源目录：$REPOS_ROOT"

if [ ! -d "$PROJECTS_ROOT" ]; then
  echo "未找到各项目仓库目录，已跳过：$PROJECTS_ROOT"
  exit 0
fi

for project_dir in "$PROJECTS_ROOT"/*/; do
  [ -d "$project_dir" ] || continue
  index="$project_dir/index.md"
  [ -f "$index" ] || continue

  project_name="$(basename "$project_dir")"
  repos="$(grep -oE '/root/[A-Za-z0-9_.-]+' "$index" | sed 's|.*/||' | awk '!seen[$0]++' || true)"
  if [ -z "$repos" ]; then
    echo "说明页未写仓库路径，已跳过：$project_name"
    continue
  fi

  repo_count=0
  while IFS= read -r repo; do
    [ -n "$repo" ] || continue
    repo_count=$((repo_count + 1))
  done <<EOF
$repos
EOF

  while IFS= read -r repo; do
    [ -n "$repo" ] || continue
    source_root="$REPOS_ROOT/$repo"
    if [ "$repo" = "Cars-BIM-Web" ] && [ -n "${CARS_BIM_WEB_ROOT:-}" ]; then
      source_root="$CARS_BIM_WEB_ROOT"
    fi
    if [ "$repo_count" -gt 1 ]; then
      dest_root="$project_dir/前端仓库文档/$repo"
    else
      dest_root="$project_dir/前端仓库文档"
    fi
    sync_repo "$source_root" "$dest_root" "$project_name/$repo"
  done <<EOF
$repos
EOF
done

(
  cd "$TEAMDOCS_ROOT"
  node --input-type=module <<'EOF'
import fs from "node:fs"
import path from "node:path"
import { writeHtmlSourcePages } from "./.vitepress/docSidebar.js"

const root = "项目资料/各项目仓库"
if (!fs.existsSync(root)) process.exit(0)
for (const name of fs.readdirSync(root)) {
  const dir = path.join(root, name, "前端仓库文档")
  if (fs.existsSync(dir)) writeHtmlSourcePages(dir)
}
EOF
)

if [ "$changed" -eq 0 ]; then
  echo "项目文档：无变化"
else
  echo "项目文档已同步：$REPOS_ROOT"
fi
