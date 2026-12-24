cd /tmp/gq3/w
cat head.js dream.js secs.js tail.js > /home/claude/gamebook/books/gq3.js
node -e "global.window={};require('/home/claude/gamebook/books/gq3.js');const b=window.BOOKS.gq3;console.log('sections',Object.keys(b.S).length)"
