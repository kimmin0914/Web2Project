const { handlePromptRequest, loadLocalSettings, sendJson } = require('../server/gemini.cjs');

const loopback = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);

module.exports = function setupProxy(app) {
    loadLocalSettings();

    const routes = [
        ['/api/prompt', 'compose'],
        ['/api/review', 'review'],
        ['/api/duel', 'duel'],
        ['/api/classify', 'classify'],
    ];
    for (const [path, mode] of routes) {
        app.all(path, (request, response) => {
            if (!loopback.has(request.socket.remoteAddress)) {
                return sendJson(response, 403, { error: '로컬 개발 서버에서 이용해 주세요.' });
            }

            return handlePromptRequest(request, response, mode);
        });
    }
};
