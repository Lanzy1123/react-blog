import { useParams } from "react-router"
import useFetch from "./useFetch"
import BlogList from "./BlogList"
import { useNavigate } from "react-router"

const BlogDetails= ()=> {
const navigate=useNavigate()
const { id } = useParams()
const {data: blog, isPending, error}=useFetch("http://127.0.0.1:8000/blogs/"+id)

const handleDelete = ()=> {
 fetch("http://127.0.0.1:8000/blogs/"+blog.id, {
  method:"DELETE"
 }).then(()=>{
  navigate("/")
 })
}

 return (
  <div className="blog-details">
    { isPending && <div>Loading...</div> }
    { error && <div>{error}</div>}
    { blog && (
    <article>
     <h2>{blog.title}</h2>
     <p>{blog.author}</p>
     <div>{blog.body}</div>
     <button onClick={handleDelete}>delete</button>
    </article>
    ) }
  </div>
 )
}

export default BlogDetails