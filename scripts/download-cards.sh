#!/bin/bash
# Download Tarot de Marseille cards from Wikimedia Commons (public domain, BnF/Gallica)
# Source: https://commons.wikimedia.org/wiki/Category:Tarot_de_Marseille_(Single_Cards)

OUT_DIR="$(dirname "$0")/../public/cards"
mkdir -p "$OUT_DIR"
WIDTH=400

download() {
  local filename="$1"
  local outname="$2"
  local url="https://commons.wikimedia.org/w/thumb.php?f=${filename}&w=${WIDTH}"

  if [ -f "$OUT_DIR/$outname" ]; then
    echo "  SKIP $outname (exists)"
    return
  fi

  echo "  GET  $outname"
  curl -sL "$url" -o "$OUT_DIR/$outname"
}

echo "=== Downloading Major Arcana (22 cards) ==="

# The Fool (Le Mat) - unnumbered
download "TT_Tarot.png" "the-fool.png"

# Trumps I-XXI
declare -a MAJOR_NAMES=(
  "the-magician"
  "the-high-priestess"
  "the-empress"
  "the-emperor"
  "the-hierophant"
  "the-lovers"
  "the-chariot"
  "strength"
  "the-hermit"
  "wheel-of-fortune"
  "justice"
  "the-hanged-man"
  "death"
  "temperance"
  "the-devil"
  "the-tower"
  "the-star"
  "the-moon"
  "the-sun"
  "judgement"
  "the-world"
)

for i in $(seq 1 21); do
  idx=$((i - 1))
  download "T${i}_Tarot.png" "${MAJOR_NAMES[$idx]}.png"
done

echo ""
echo "=== Downloading Minor Arcana - Pip Cards (40 cards) ==="

# Suits: B=Batons(Wands), C=Cups, S=Swords, P=Pentacles
declare -A SUIT_MAP=( [B]="wands" [C]="cups" [S]="swords" [P]="pentacles" )

for suit_code in B C S P; do
  suit_name="${SUIT_MAP[$suit_code]}"
  for num in $(seq 1 10); do
    case $num in
      1) rank="ace" ;;
      *) rank="$num" ;;
    esac
    download "${num}${suit_code}_Tarot.png" "${rank}-of-${suit_name}.png"
  done
done

echo ""
echo "=== Downloading Minor Arcana - Court Cards (16 cards) ==="

declare -A RANK_MAP=( [J]="page" [H]="knight" [Q]="queen" [K]="king" )

for suit_code in B C S P; do
  suit_name="${SUIT_MAP[$suit_code]}"
  for rank_code in J H Q K; do
    rank_name="${RANK_MAP[$rank_code]}"
    download "${rank_code}${suit_code}_Tarot.png" "${rank_name}-of-${suit_name}.png"
  done
done

echo ""
total=$(ls "$OUT_DIR"/*.png 2>/dev/null | wc -l | tr -d ' ')
echo "=== Done! $total cards downloaded to $OUT_DIR ==="
