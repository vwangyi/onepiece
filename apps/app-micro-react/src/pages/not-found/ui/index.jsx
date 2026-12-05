import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section>
      <h3>404 页面不存在</h3>
      <Link to='/list'>回到列表</Link>
    </section>
  );
}

export default NotFound;
