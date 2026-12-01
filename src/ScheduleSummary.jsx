function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  if (selectedCourses.length === 0) {
    return <div>No courses selected yet.</div>;
  }

  let totalCredits = selectedCourses.reduce((accumulator, currentItem) => {
    return accumulator + currentItem.credits;
  }, 0);

  return (
    <>
      <ul>
        {selectedCourses.map((course) => (
          <li key={course.id}>
            <span>
              {course.code} — {course.title} ({course.credits} cr)
            </span>
            <button onClick={() => onRemoveCourse(course.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <div>Total Credits: {totalCredits}</div>
      {totalCredits > 16 && <p>Warning: Credit overload (exceeds 16 credits).</p>}
    </>
  );
}

export default ScheduleSummary;
