import { useState } from 'react';
import style from '../Counter/counter.module.scss';
import Navigation from '../../../components/Navigation';
export default function Counter() {
  const [number, setNumber] = useState(0);
  return (
    <div
      className="container_counter"
      style={{
        color: number > 0 ? 'green' : number < 0 ? 'red' : 'gray',
      }}
    >
      <Navigation />
      <div className={style.Alter}>
        <h1>{number > 0 ? 'Dương' : number < 0 ? 'Âm' : 'Bằng Không'}</h1>
      </div>
      <h1 className={style.value}>{number}</h1>
      <div className={style.container_button}>
        <button onClick={() => setNumber(number + 1)}>+</button>
        <button onClick={() => setNumber(number - 1)}>-</button>
      </div>
    </div>
  );
}
