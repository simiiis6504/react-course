export default function Parent({ name }) {
  return (
    <div style={{ border: '2px dashed #666', padding: '20px' }}>
      <h2>Parent</h2>
      <p> Just passing </p>
      {}
      <Child name={name} />
    </div>
  );
}

function Child({ name }) {
  return (
    <div style={{ border: '2px solid #4CAF50', padding: '15px' }}>
      <h3>Child</h3>
      <p>The user's name is: <strong>{name}</strong></p>
    </div>
  );
}