const https = require('https');

module.exports = function (req, res) {
    const query = req.query.q || "India";
    const API_KEY = process.env.API_KEY || '4662a51820fd4617a4515c7e49e7f268';
    const URL = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&apiKey=${API_KEY}`;

    https.get(URL, {
        headers: {
            'User-Agent': 'NewsApp/1.0'
        }
    }, (apiRes) => {
        let data = '';
        apiRes.on('data', (chunk) => {
            data += chunk;
        });
        apiRes.on('end', () => {
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.status(200).send(data);
        });
    }).on('error', (err) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.status(500).json({ error: err.message });
    });
};
