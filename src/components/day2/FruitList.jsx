function FruitList() {
  const fruits = ["Apple", "Banana", "Orange", "Mango"];

  return (
    <>
      <h2>Task 8: Fruit List</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </>
  );
}

export default FruitList;
