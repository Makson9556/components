type ButtonProps = {
  onClick: () => void;
};

export function Button({ onClick }: ButtonProps) {
  return <button onClick={onClick}>Натисни мене</button>;
}
