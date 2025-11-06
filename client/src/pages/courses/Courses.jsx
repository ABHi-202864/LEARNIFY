import React, { useState } from "react";
import "./courses.css";
import { CourseData } from "../../context/CourseContext";
import CourseCard from "../../components/coursecard/CourseCard";
const Courses = () => {
  const { courses } = CourseData();
  const [search, setSearch] = useState("");

  const filterCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <>
      <div className="courses">
        <h2>Available Courses</h2>
        <div className="container-fluid mt-3 mb-3">
          <input type="text" placeholder="Search courses...." value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="course-container">
          {
            filterCourses && filterCourses.length > 0 ? (
              filterCourses.map((e) => <CourseCard key={e._id} course={e} />)
            ) : (
              <p>No Courses yet!</p>
            )
          }
        </div>
      </div>
    </>
  );
};

export default Courses;
