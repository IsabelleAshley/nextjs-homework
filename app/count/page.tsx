import Counter from '../../components/Counter';

export default function CountPage() {
  return (
    <main style={{ padding: '20px' }}>
      <h1>Counter Component</h1>
      <Counter incrementBy={1} buttonColor="#0070f3" />
      <Counter incrementBy={2} buttonColor="#e0007a" />
    </main>
  );
}