# StormLab Documentation

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)

Apache 2.0 — при использовании за основы сохраняйте NOTICE.

Статический русскоязычный сайт документации StormLab: `index.html`, `consent.html`, `privacy.html`, `styles.css`, `script.js` и `assets/`. Публикуется через GitHub Pages: https://stormlab-tech.github.io/stormlab-docs/

## Синхронизация с кодом

Содержание сверено с `stormlab-tech/StormLab` и `stormlab-tech/stormlab-discord` на 1 декабря 2026 года:

- REST-поверхность: 17 GET `/api/*` + `POST /api/ai-analysis`;
- Discord: `/storm`, `/skewt`, `/radar`, `/regime`, `/health`, `/alert`, `/unalert`, `/alerts`; `/ai` не реализован;
- подписки Telegram и Discord используют общую SQLite StormLab (`subscription_commands`, `alert_outbox`);
- AI-цепочка: Gemini → Groq → GitHub Models → OpenRouter → Local.

При изменении API, команд, ENV или модели данных обновляйте `index.html`, а при изменении состава обрабатываемых данных — `privacy.html`. `consent.html` версионирован (`v1.0`); его содержательные изменения требуют согласования версии с `stormlab/consent_manager.py`.

## Локальный просмотр

```bash
python -m http.server 8000
# http://127.0.0.1:8000/
```
