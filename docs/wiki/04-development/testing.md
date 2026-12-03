# 测试

> 负责人: TODO | 最后更新: 2026-11-24

## 1. 工具

- Vitest 4（根 package.json `pnpm test`）
- @vitest/browser + vitest-browser-vue（浏览器模式）
- app-node-nest 使用 jest + supertest

## 2. 运行

```bash
pnpm test          # vitest watch
pnpm test run      # 单次执行（TODO: 按实际确认）
```

## 3. 测试文件约定

- 位置：TODO（与源文件同目录 / **tests**）
- 命名：`*.spec.ts` / `*.test.ts`

## 4. 覆盖率与门禁

- TODO
