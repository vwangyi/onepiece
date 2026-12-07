import { Link } from 'react-router-dom';

const list = [
  { id: '1', name: '订单一' },
  { id: '2', name: '订单二' },
  { id: '3', name: '订单三' },
];

function List() {
  return (
    <section>
      <h3>列表页</h3>
      <ul>
        {list.map(item => (
          <li key={item.id}>
            <Link to={`/detail/${item.id}`}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default List;
