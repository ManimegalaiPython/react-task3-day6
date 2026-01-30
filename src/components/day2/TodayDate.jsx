function TodayDate() {
  return (
    <>
      <h2>Task 4: Display Today's Date</h2>
      <p>{new Date().toDateString()}</p>
    </>
  );
}

export default TodayDate;
