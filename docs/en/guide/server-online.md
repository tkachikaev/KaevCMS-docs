---
title: "Public server online API"
description: "Publish the game project's total online count for KTreon and other ranking platforms."
---

# Public online API

Since KaevCMS 0.64.0, ranking platforms can obtain the public online count without credentials.

## Setup

1. Configure and verify the GameServer connections and monitoring.
2. In GameServer management enable **Show online on public website**.
3. Open `https://your-domain.example/api/online.json` using your website's actual domain.

Example JSON response:

```json
{"online":1200}
```

The value is the total **public** online count from stored monitoring data, including any configured online boost. It is not a separate raw game-database count.

| HTTP status | Meaning |
| --- | --- |
| 200 | Online data available |
| 404 | Public online is disabled |
| 503 | Monitoring data unavailable or incomplete |

## KTreon and other aggregators

In KTreon's project settings enable online integration and use the relative path `/api/online.json` on your project domain. No additional CMS token or plugin is needed. The endpoint must return JSON without redirects or compression for KTreon. If it returns 503, check monitoring and game database connectivity rather than substituting a zero.

[Game server settings](/en/guide/game-servers)
