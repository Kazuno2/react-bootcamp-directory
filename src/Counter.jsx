function counter() {
  let count = 0;
  return (
    <div class="counter">
      <p>Count: {count}</p>
      <button onClick={() => count++}>+1</button>
    </div>
  );
}

export default counter;