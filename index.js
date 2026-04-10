const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.use('/', createProxyMiddleware({
    target: 'https://app.stendo.bg',
    changeOrigin: true,
}));

app.listen(process.env.PORT || 3000, () => {
    console.log('Proxy running');
});