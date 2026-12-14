const fs = require('fs');
let html = fs.readFileSync('shell.html', 'utf8');
for (let k of ['engine', 'sprites', 'art', 'menu', 'network', 'ui'])
  html = html.replace('/*' + k.toUpperCase() + '*/', () =>
    fs.readFileSync(k + '.js', 'utf8'),
  );
fs.writeFileSync('index.html', html);
