#!/bin/sh
# Installs rtk (https://github.com/rtk-ai/rtk), which shortens command output
# before Claude reads it. settings.json runs this at the start of cloud sessions
# only. On your own computer, run it by hand if you want rtk there.
#
# The version and checksums are pinned here, so a changed download is refused.
# To upgrade, change VERSION and copy the new hashes from that release's
# checksums.txt. Any failure leaves the session working as normal, without rtk.
set -u

VERSION=0.49.0
DEST="$HOME/.local/bin"

skip() {
  echo "rtk not installed: $1. Commands run as normal." >&2
  exit 0
}

if command -v rtk >/dev/null 2>&1; then exit 0; fi

case "$(uname -s)-$(uname -m)" in
  Linux-x86_64)
    TARGET=x86_64-unknown-linux-musl
    SHA=7278231dfd7e6a730a4ab7f847b195bcf02289c2d57622b0dab75a6411100c8f ;;
  Linux-aarch64)
    TARGET=aarch64-unknown-linux-gnu
    SHA=c8ea4b6560841e73157c134fd4a3293914c6ede42e786ee985cf491fde691ba7 ;;
  Darwin-arm64)
    TARGET=aarch64-apple-darwin
    SHA=bbbfebabb22686993a80da731aa4d5d35116fb8ae24abb00608efa028e13ae01 ;;
  Darwin-x86_64)
    TARGET=x86_64-apple-darwin
    SHA=d297388f4a8a786e79abe5f55b80451725bfe8c5835b4736c05d7cff4d68f627 ;;
  *) skip "no build for this machine" ;;
esac

TMP=$(mktemp -d) || skip "no temporary folder"
trap 'rm -rf "$TMP"' EXIT

curl -fsSL --max-time 40 -o "$TMP/rtk.tar.gz" \
  "https://github.com/rtk-ai/rtk/releases/download/v$VERSION/rtk-$TARGET.tar.gz" 2>/dev/null \
  || skip "download failed"

if command -v sha256sum >/dev/null 2>&1; then
  GOT=$(sha256sum "$TMP/rtk.tar.gz" | cut -d' ' -f1)
else
  GOT=$(shasum -a 256 "$TMP/rtk.tar.gz" | cut -d' ' -f1)
fi
[ "$GOT" = "$SHA" ] || skip "checksum mismatch"

tar -xzf "$TMP/rtk.tar.gz" -C "$TMP" rtk || skip "could not unpack"
"$TMP/rtk" --version >/dev/null 2>&1 || skip "it doesn't run on this machine"
mkdir -p "$DEST" && mv "$TMP/rtk" "$DEST/rtk" || skip "could not write to $DEST"
