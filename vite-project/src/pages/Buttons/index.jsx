import { Children } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from '../Buttons/button.module.scss';


function Buttons({
  children,
  primary,
  bordered,
  rounded,
  size,
  href,
  className,
  disabled = false,
  loading = false,
  onClick = false,
  ...rest
}) {
  const Components = href ? 'a' : 'button';
  return (
    <>
      <Components
        href={href}
        className={clsx(
          styles.btn,
          size ? styles[size] : styles.medium,
          {
            [styles.primary]: primary,
            [styles.bordered]: bordered,
            [styles.rounded]: rounded,
            [styles.disabled]: disabled,
            [styles.loading]: loading,
          },
          className
        )}
        {...rest}
        onClick={onClick}
        disabled={disabled}
      >
        <span className={clsx(styles.content, { [styles.hidden]: loading })}>
          {children}
        </span>
        {loading && <span className={styles.loader}></span>}
      </Components>
    </>
  );
}
Buttons.propTypes = {
  Children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  primary: PropTypes.bool,
  rounded: PropTypes.bool,
  bordered: PropTypes.bool,
  className: PropTypes.string,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
};
export default Buttons;
