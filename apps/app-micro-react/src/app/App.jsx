function App() {
  return (
    <div>
      <p>我是react 子应用 vite + react</p>
      <p>
        运行环境：
        {window.__POWERED_BY_QIANKUN__ ? 'qiankun 微前端' : '独立运行'}
      </p>
    </div>
  );
}

export default App;
