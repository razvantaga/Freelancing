import { forwardRef } from 'react';

const Button = forwardRef(function Button(props, ref) {
    return <button {...props} ref={ref} />;
});

export default Button;
