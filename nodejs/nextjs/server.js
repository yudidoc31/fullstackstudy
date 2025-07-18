//run $ node server.js
// const express = require('express')
// const app = express();
// const port = 3000;

// app.get('/', (req, res) => {
//     res.send('That not a problem');
// });

// app.listen(port, () => {
//     console.log('Server berjalan di http://localhost ${port}');
// });

const app = require('./src/app');

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
