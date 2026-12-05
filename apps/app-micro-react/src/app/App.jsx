import { NavLink, Outlet } from 'react-router-dom';
import { HostUrlSync } from '@/app/providers';

const navLinkClass = ({ isActive }) => (isActive ? 'active' : '');

function App() {
  return (
    <div>
      <HostUrlSync />
      <p>我是react 子应用 vite + react</p>
      <p>
        运行环境：
        {window.__POWERED_BY_QIANKUN__ ? 'qiankun 微前端' : '独立运行'}
      </p>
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

export default App;
