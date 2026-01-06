const express = require('express');
const morgan = require('morgan');
const api = require('./api');

const app = express();

app.set('json spaces', 2);

app.use(morgan('dev'));

const startTime = Date.now();



app.get('/', (req, res) => {
    const uptimeSeconds = Math.floor((Date.now() - startTime) / 1000);
    res.status(200).json({status: 'ok', uptime: `${uptimeSeconds} seconds`});
})

app.use('/api', api);

module.exports = app;
