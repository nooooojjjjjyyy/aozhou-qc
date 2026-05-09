---
title: 澳洲 PRS QC 系统 重建项目
type: project
tags: [项目, 澳洲, QC, 焊接, 制造]
created: 2026-05-08
updated: 2026-05-08
status: planning
summary: 把现有钉钉宜搭里的 Aquilla PRS QC 系统迁出，用 Python + 前端在 Linux 自建实现
---

# 澳洲 PRS QC 系统 重建项目

把现有钉钉宜搭应用 `APP_P1H1V27YBP2IY762JYHQ`（Aquilla PRS QC，澳洲组织）从低代码平台迁出，用自建技术栈重做。

## 现状

- 应用：澳洲 Aquilla PRS QC（煤矿液压支架制造质检追溯系统）
- 平台：钉钉宜搭低代码
- 表单数：28 张（11 张核心 + 2 张公开 + 12 张回收 + 3 张孤立）
- 核心业务：两条产品线（结构件 / 油缸）的工艺路线追溯 + 焊接质检 + 监理签核

## 目标

- **不再用宜搭** —— 自建 Web 应用，部署 Linux 服务器
- 后端 Python（FastAPI），前端 React + Ant Design
- 团队多人协作，PC + 手机兼容
- 中英双语
- MVP 优先：先把核心流程跑通

## 文档清单

| 文档 | 说明 |
|---|---|
| [[实施方案]] | **核心** — 给执行 AI 看的完整方案，自包含 |
| [[宜搭字段映射]] | 附录：原 28 张表的字段清单（参考用） |

## 项目根资料（不在 Obsidian 内）

- 宜搭原始数据：`~/Documents/codeProject/aozhou/exports/aozhou-export.json`（4.4 MB 完整导出）
- 结构分析：`~/Documents/codeProject/aozhou/exports/structure-report.json`
- 导航分组：`~/Documents/codeProject/aozhou/exports/groups-report.json`
- 字段详情：`~/Documents/codeProject/aozhou/SYSTEM-SPEC.md`

## 状态

- ✅ 2026-05-08 业务分析完成
- ✅ 2026-05-08 实施方案写出
- ⏳ 待执行 AI 接手实施
