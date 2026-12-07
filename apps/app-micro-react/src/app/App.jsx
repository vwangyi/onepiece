import { NavLink, Outlet, useNavigate } from 'react-router-dom';

const navLinkClass = ({ isActive }) => (isActive ? 'active' : '');

function App1() {
  const navigate = useNavigate();

  function handleClick() {
    // 跳到子应用自己的 /empty-view 页面（qiankun 下完整地址是 /sub-react/empty-view）
    navigate('/empty-view');
  }

  return (
    <div>
      <p>我是react 子应用 vite + react</p>
      <p>
        运行环境：
        {window.__POWERED_BY_QIANKUN__ ? 'qiankun 微前端' : '独立运行'}
      </p>

      <button onClick={handleClick}>点击我</button>
      <nav>
        <NavLink
          to='/list'
          className={navLinkClass}
        >
          列表
        </NavLink>
        {' | '}
        <NavLink
          to='/detail/1'
          className={navLinkClass}
        >
          详情 1
        </NavLink>
      </nav>
      {/* 子页面渲染位置 */}
      <Outlet />
    </div>
  );
}

function App() {
  return (
    <>
      <Outlet></Outlet>
    </>
  );
}

export default App;
