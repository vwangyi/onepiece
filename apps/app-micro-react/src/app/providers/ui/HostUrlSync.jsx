import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SUB_APP_BASE } from '@/app/config';

/**
 * qiankun 下子应用用的是内存路由，浏览器地址栏不会跟着变，
 * 这里把子应用内部路由同步回主应用的地址栏，
 * 这样刷新 / 复制链接 / 重新进入子应用时还能停在原页面。
 *
 * 用 replaceState 而不是 pushState：浏览器前进后退仍归主应用管，
 * 且保留主应用 vue-router 写在 history.state 里的字段。
 */
function HostUrlSync() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (!window.__POWERED_BY_QIANKUN__) return;

    const nextUrl = `${SUB_APP_BASE}${pathname}${search}${hash}`;
    const currentUrl =
      window.location.pathname + window.location.search + window.location.hash;
    if (nextUrl === currentUrl) return;

    window.history.replaceState(window.history.state, '', nextUrl);
  }, [pathname, search, hash]);

  return null;
}

export default HostUrlSync;
