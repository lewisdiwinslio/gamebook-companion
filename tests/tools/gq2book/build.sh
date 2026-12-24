cd /tmp/gq2/w && { cat head.js; echo; echo 'const S = {};'; } > /dev/null
cat head.js > /home/claude/gamebook/books/gq2.js
echo "$(cat dream.js)" >> /home/claude/gamebook/books/gq2.js
cat secs.js tail.js >> /home/claude/gamebook/books/gq2.js
node -e "global.window={};require('/home/claude/gamebook/books/gq2.js');const b=window.BOOKS.gq2;console.log('sections',Object.keys(b.S).length)"
