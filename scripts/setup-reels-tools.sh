#!/usr/bin/env bash
set -euo pipefail

# Clones all 10 open-source Instagram Reels editing & automation repositories
# into a clean folder outside the Next.js website build tree.

TARGET_DIR="${1:-$HOME/goodwin-reels-tools}"
mkdir -p "$TARGET_DIR"
cd "$TARGET_DIR"

REPOS=(
  "https://github.com/kurbaitaev/ghost-editor.git"
  "https://github.com/tenfoldmarc/video-edit-skill.git"
  "https://github.com/yashm1/instaedits.git"
  "https://github.com/alisadiq-ai/favstash-ai-video-editing-skills.git"
  "https://github.com/zhouxiaoka/autoclip.git"
  "https://github.com/jipraks/yt-short-clipper.git"
  "https://github.com/mutonby/openshorts.git"
  "https://github.com/tsensei/OpenReels.git"
  "https://github.com/Jakeschincariol/instagram-agent-skill.git"
  "https://github.com/carnoba/cutflow.git"
)

echo "Installing all 10 Reels automation repositories into: $TARGET_DIR"
for repo in "${REPOS[@]}"; do
  name="$(basename "$repo" .git)"
  if [ -d "$name" ]; then
    echo "-> Skipping $name (already exists)"
  else
    echo "-> Cloning $name..."
    git clone --depth 1 "$repo" "$name" || echo "   Warning: failed to clone $repo"
  fi
done

echo ""
echo "Done! All repositories are in: $TARGET_DIR"
