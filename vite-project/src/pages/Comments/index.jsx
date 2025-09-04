import { useState, useEffect } from 'react';
import style from '../Comments/comments.module.scss';
import Navigation from '../../../components/Navigation';
const fakeTimes = [
  '2 giờ trước',
  '5 giờ trước',
  '1 ngày trước',
  '3 ngày trước',
  '1 tuần trước',
];
export default function Comments() {
  const [comments, setComments] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    body: '',
  });

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/comments?postId=1')
      .then((res) => res.json())
      .then((data) => setComments(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.body) return;
    const newComment = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      body: form.body,
      time: fakeTimes[Math.floor(Math.random() * fakeTimes.length)],
    };
    setComments([newComment, ...comments]);
    setForm({ name: '', email: '', body: '' });
  };

  return (
    <div>
      <Navigation />
      <h1>Comment System</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
        />
        <textarea
          name="body"
          value={form.body}
          onChange={handleChange}
          placeholder="Comment..."
        />
        <button type="submit">Thêm bình luận</button>
      </form>

      {comments.length === 0 ? (
        <p>Đang tải...</p>
      ) : (
        comments.map((c) => (
          <div key={c.id} className={style.comment_box}>
            <img
              className={style.avatar}
              src={`https://ui-avatars.com/api/?name=${c.name}&background=random`}
            />
            <div className={style.comment_content}>
              <h4>{c.name}</h4>
              <small>
                {c.email} · {c.time || '2 giờ trước'}
              </small>
              <p>{c.body}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
