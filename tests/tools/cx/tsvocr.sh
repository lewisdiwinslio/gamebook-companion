#!/bin/bash
# $1 dir with <n>.png crops
cd "$1"; ls *.png | sort -n | xargs -P 2 -I{} sh -c 'tesseract {} {}.c --psm 6 tsv >/dev/null 2>&1'; touch tsv.done
