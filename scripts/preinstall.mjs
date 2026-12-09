const pm = process.env.npm_config_user_agent || '';

if (!pm.includes('pnpm')) {
  console.error('请使用 pnpm 安装依赖');
  process.exit(1);
}
