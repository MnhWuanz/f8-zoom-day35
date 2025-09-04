import { useState, useEffect } from 'react';
import style from '../Profile/profile.module.scss';
import Navigation from '../../../components/Navigation';
export default function Profile() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);
  if (!user) {
    return <p>Đang tải </p>;
  }
  return (
    <>
      <Navigation />
      <div className={style.body}>
        <div className={style.card}>
          <p>
            <span className={style.label}>Username:</span> {user.username}
          </p>
          <p>
            <span className={style.label}>Email:</span> {user.email}
          </p>
          <p>
            <span className={style.label}>Phone:</span> {user.phone}
          </p>
          <p>
            <span className={style.label}>Website:</span> {user.website}
          </p>
          <p>
            <span className={style.label}>Address:</span> {user.address.street},{' '}
            {user.address.city}
          </p>
        </div>
      </div>
    </>
  );
}
