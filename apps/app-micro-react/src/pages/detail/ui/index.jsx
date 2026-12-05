import { Link, useParams } from 'react-router-dom';

function Detail() {
  const { id } = useParams();

  return (
    <section>
      <h3>详情页</h3>
      <p>从地址栏拿到的参数 id：{id}</p>
      <Link to='/list'>返回列表</Link>
    </section>
  );
}

export default Detail;
