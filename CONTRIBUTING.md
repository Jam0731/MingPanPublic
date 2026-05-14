# 贡献指南

感谢你对 MingPan 的兴趣！以下是参与贡献的方式。

## 开发环境

### 前置条件

| 工具 | 版本 |
|------|------|
| Node.js | >= 18 |
| npm / pnpm / yarn | 任意最新版 |
| Git | 任意最新版 |

### 克隆与安装

```bash
git clone https://github.com/Jam0731/MingPanPublic.git
cd MingPanPublic
npm install
```

### 构建

```bash
npm run build
```

### 运行示例

```bash
npx tsx examples/bazi-example.ts      # 八字示例
npx tsx examples/all-systems.ts       # 全部术数示例
```

## 项目结构

```
src/
├── index.ts                    # 统一入口
├── mingpan/
│   ├── core/                   # 基础算法（历法、常量、核心计算）
│   ├── services/               # 六大术数业务逻辑
│   │   ├── bazi/               # 八字
│   │   ├── ziwei/              # 紫微斗数
│   │   ├── liuyao/             # 六爻
│   │   ├── meihua/             # 梅花易数
│   │   ├── daliuren/           # 大六壬
│   │   └── qimen/              # 奇门遁甲
│   ├── output/                 # Markdown 文本渲染器
│   ├── shared/                 # 共享类型和日志
│   └── utils/                  # 工具函数
└── examples/                   # 使用示例
```

## 如何贡献

### 报告 Bug

请通过 [GitHub Issues](https://github.com/Jam0731/MingPanPublic/issues) 报告，包含：
- 你使用的术数系统和输入参数
- 期望结果 vs 实际结果
- 如果涉及历法问题，请注明具体日期

### 提交代码

1. Fork 本仓库
2. 创建你的特性分支：`git checkout -b feature/my-feature`
3. 提交更改：`git commit -m 'feat: 添加某功能'`
4. 推送到分支：`git push origin feature/my-feature`
5. 创建 Pull Request

### Commit 规范

使用 [Conventional Commits](https://www.conventionalcommits.org/)：

- `feat:` 新功能
- `fix:` Bug 修复
- `docs:` 文档更新
- `refactor:` 重构（不影响功能）
- `test:` 添加测试
- `chore:` 构建/工具链

### 代码规范

- TypeScript 严格模式
- 公共 API 不使用 `any` 类型
- 术数领域术语使用中文注释（如：十神、干支、神煞）
- 技术代码使用英文注释
- 每个 Service 保持无状态

## 添加新的术数系统

如果你想添加新的术数系统（如：六壬金口诀、太乙神数等），请遵循以下步骤：

1. 在 `src/mingpan/services/` 下创建新目录
2. 实现 `Service` 类，包含 `calculate()` 方法
3. 在 `src/mingpan/output/` 下创建文本渲染器
4. 在 `src/index.ts` 中添加 `calculate*()` 函数并导出 Service 类
5. 在 `examples/` 下添加使用示例
6. 更新 README.md 中的术数表格

## 行为准则

请保持尊重和建设性。我们都是传统文化的学习者和传承者。

## 问题？

有任何疑问，欢迎在 [GitHub Discussions](https://github.com/Jam0731/MingPanPublic/discussions) 中提问。
