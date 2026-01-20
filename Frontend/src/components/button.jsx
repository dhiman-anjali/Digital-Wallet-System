export const Button = ({ children, ...props }) => (
  <button {...props} style={{ padding: "8px 16px" }}>
    {children}
  </button>
);
