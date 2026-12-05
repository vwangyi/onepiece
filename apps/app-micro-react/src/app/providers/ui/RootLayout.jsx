import { Outlet } from 'react-router-dom';
import HostUrlSync from './HostUrlSync.jsx';

/**
 * 根布局路由（无 path）：只挂全局能力，不参与页面结构，
 * 这样一级页面（不走 App 布局的页面）也能同步地址栏
 */
function RootLayout() {
  return (
    <>
      <HostUrlSync />
      <Outlet />
    </>
  );
}

export default RootLayout;
