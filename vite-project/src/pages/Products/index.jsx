import { useState, useEffect } from 'react';
import style from '../Products/products.module.scss';
import Navigation from '../../../components/Navigation';
export default function Products() {
  const [posts, setPosts] = useState([]);
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=12')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
      });
  }, []);
  const truncate = (text) => {
    text.length > 100 ? text.slice(0, 100) + '...' : text;
  };
  if (posts.length === 0) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <Navigation />
      <ul className={style.list}>
        {posts.map((post) => (
          <li className={style.item} key={post.id}>
            <h3>
              {post.id}.{' '}
              {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
            </h3>
            <p>{truncate(post.body)}</p>
            <button onClick={() => setSelected(post)}>Xem chi tiết</button>
          </li>
        ))}
      </ul>

      {selected && (
        <div className={style.modal_backdrop} onClick={() => setSelected(null)}>
          <div className={style.modal} onClick={(e) => e.stopPropagation()}>
            <h2>
              {selected.id}. {selected.title}
            </h2>
            <p>{selected.body}</p>
            <button onClick={() => setSelected(null)}>Đóng</button>
          </div>
        </div>
      )}
    </div>
  );
}
