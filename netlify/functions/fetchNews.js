const https = require('https');

exports.handler = async function (event, context) {
    const query = event.queryStringParameters.q || "India";
    const API_KEY = process.env.API_KEY || '4662a51820fd4617a4515c7e49e7f268';
    
    // Make sure we encode the query properly
    const URL = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&apiKey=${API_KEY}`;

    return new Promise((resolve, reject) => {
        https.get(URL, {
            headers: {
                'User-Agent': 'NewsApp/1.0'
            }
        }, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                resolve({
                    statusCode: 200,
                    body: data,
                    headers: {
                        'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*'
                    }
                });
            });
        }).on('error', (err) => {
            resolve({
                statusCode: 500,
                body: JSON.stringify({ error: err.message }),
                headers: {
                    'Access-Control-Allow-Origin': '*'
                }
            });
        });
    });
};
