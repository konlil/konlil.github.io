---
draft : true
title : "实际开发中的AI工作流综述"
date : "2026-12-01T22:08:43.080Z"
description : "汇总时下流行的AI编码工作流"
tags : ["AI", "LLM", "Agent" ]
---
### 目前流行的AI工作流

- mattpocock/skills
- OpenSpec、SpecKit
- GStack
- Superpowers
- EGM: Elephant Goldfish Model

### Matt Pocock Skills

[Matt Pocock Skills 完整指南 | 01MVP Docs | 01MVP](https://images.openai.com/static-rsc-4/TgmgMoG7aj2LaW6x_w5blnQnJ7KyMxXi2L_0KkLyuccG-G6YOKSUGEjtzGe4rgGgfu32pLL2N9lxX4Zqu0q8Zmi3a7AQm6Y59X5VogMWmXIi-fwy6Ia2s6mhTrnNF6E_9Hy2Wzrt2pj1RfELdn7MOjL1hMz2KmWIEfs2Tf10oYA?purpose=inline)

[**Watch me ship a 21,000-line feature with mattpocock/skills**](https://www.aihero.dev/watch-me-ship-a-21-000-line-feature-with-mattpocock-skills~ez95n?utm_source=chatgpt.com)

Matt 给出了非常明确的使用场景对应关系：

| 当前任务状态                | 使用方式                         |
| --------------------- | ---------------------------- |
| 已有 Tracker Ticket     | `/implement #42`             |
| 有 Spec，但工作跨多个会话       | `/to-tickets` → `/implement` |
| 有 Spec，工作量很小          | 直接 `/implement`              |
| 刚刚讨论清楚，且工作量很小         | 当前会话直接 `/implement`          |
| 还没有形成明确方案             | `/grill-with-docs`           |
| 一个具体行为，没有 Spec，希望测试驱动 | `/tdd`                       |
| 代码已经写好，只需要检查          | `/code-review`               |



最值得记住的是下面这张表：

| 工作类型          | 推荐流程                                  |
| ------------- | ------------------------------------- |
| 极小修改，设计已经明确   | One-shot                              |
| 局部功能、明确的实现目标  | `/implement`                          |
| 一个具体行为，需要测试驱动 | `/tdd`                                |
| 设计尚不明确        | `/grill-with-docs`                    |
| 工作量大，跨多个开发会话  | Grilling → Spec → Tickets → Implement |
| 根因未知的复杂 Bug   | `/diagnosing-bugs`                    |
