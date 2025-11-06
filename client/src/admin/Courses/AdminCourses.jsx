import React, { useState } from 'react'
import "./admincourses.css"
import Layout from '../Utils/Layout'
import { useNavigate } from 'react-router-dom';
import { CourseData } from '../../context/CourseContext';
import CourseCard from '../../components/coursecard/CourseCard';
import toast from 'react-hot-toast';
import axios from 'axios';
import { server } from '../../main';

const categories = ["Web Development", "App Development", "Game Development", "Data Science", "Artificial Intelligence"]

const AdminCourses = ({ user }) => {
  const navigate = useNavigate();
  if (user && user.role !== "admin") return navigate("/");

  const { courses, fetchCourses } = CourseData();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("")
  const [price, setPrice] = useState("")
  const [createdBy, setCreatedBy] = useState("")
  const [duration, setDuration] = useState("")
  const [image, setImage] = useState("")
  const [imagePrev, setImagePrev] = useState("")
  const [btnLoading, setBtnLoading] = useState(false)
  const [show, setShow] = useState(false);
  const [showSearch, setShowSearch] = useState(true)
  const [search, setSearch] = useState("");

  const filterCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  const changeImageHandler = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onloadend = () => {
      setImagePrev(reader.result);
      setImage(file);
    };
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setBtnLoading(true);
    const myForm = new FormData();

    myForm.append("title", title);
    myForm.append("description", description);
    myForm.append("category", category);
    myForm.append("price", price);
    myForm.append("createdBy", createdBy);
    myForm.append("duration", duration);
    myForm.append("file", image);

    try {
      const { data } = await axios.post(
        `${server}/api/course/new`,
        myForm,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      toast.success(data.message);
      setBtnLoading(false);
      await fetchCourses();
      setTitle("");
      setDescription("");
      setCategory("");
      setPrice("");
      setCreatedBy("");
      setDuration("");
      setImage("");
      setImagePrev("");
      setShow(false);
      setShowSearch(true);
    } catch (error) {
      toast.error(error.response.data.message);
      setBtnLoading(false);
    }
  };


  return (
    <>
      <Layout>
        <div className="admin-courses">
          <div className="left">
            <h2>All Courses</h2>
            <div className="dashboard-content">
              {
                filterCourses && filterCourses.length > 0 ?
                  filterCourses.map((e) => (
                    <CourseCard key={e._id} course={e} />
                  ))
                  : <p>No Courses Yet</p>
              }
            </div>
          </div>

          <div className="right">
            <div className="add-course">
              <button className="add-btn m-3" onClick={() => { setShow(!show); setShowSearch(!showSearch) }}>
                {show ? "Close" : "Add Course"}
              </button>

              {
                showSearch && (
                  <input type="text" placeholder="Search courses...." value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                )
              }

              {
                show && (
                  <div className="course-form">
                    <h3>Add Course</h3>
                    <form onSubmit={submitHandler}>
                      <label htmlFor="title">Title</label>
                      <input type="text" value={title} onChange={e => setTitle(e.target.value)} required />

                      <label htmlFor="description">Description</label>
                      <input type="text" value={description} onChange={e => setDescription(e.target.value)} required />

                      <label htmlFor="price">Price</label>
                      <input type="number" value={price} onChange={e => setPrice(e.target.value)} required />

                      <label htmlFor="createdBy">Created By</label>
                      <input type="text" value={createdBy} onChange={e => setCreatedBy(e.target.value)} required />

                      <select value={category} onChange={e => setCategory(e.target.value)}>
                        <option value={""}>Select Categories</option>
                        {
                          categories.map((e) => (
                            <option value={e} key={e}>{e}</option>
                          ))
                        }
                      </select>

                      <label htmlFor="duration">Duration</label>
                      <input type="number" value={duration} onChange={e => setDuration(e.target.value)} required />

                      <input type="file" onChange={changeImageHandler} required />

                      {
                        imagePrev && <img src={imagePrev} alt='' width={300} />
                      }

                      <button type="submit" disabled={btnLoading} className='common-btn'>{btnLoading ? "Please Wait..." : "Add"}</button>
                    </form>
                  </div>
                )
              }
            </div>
          </div>
        </div>
      </Layout>
    </>
  )
}

export default AdminCourses
