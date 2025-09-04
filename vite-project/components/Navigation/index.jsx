import { NavLink } from 'react-router';
import style from './Navigation.module.scss';
export default function Navigation() {
  const navItems = [
    {
      to: '/counter',
      title: 'Counter',
    },
    {
      to: '/todo',
      title: 'Todo',
    },

    {
      to: '/profile',
      title: 'Profile',
    },
    {
      to: '/products',
      title: 'Products',
    },
    {
      to: '/comments',
      title: 'Comments',
    },
    {
      to: '/weather',
      title: 'Weather',
    },
    {
      to: '/buttons',
      title: 'Buttons',
    },
  ];
  return (
    <nav>
      <ul className={style.ul}>
        {navItems.map((item, index) => {
          return (
            <li key={index}>
              <NavLink
                to={item.to}
                className={({ isActive }) => (isActive ? style.active : '')}
              >
                {item.title}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
