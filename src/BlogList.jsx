import { Link } from "react-router";

const BlogList= ({blogs,title})=> {


//const blogs = props.blogs;
//const title = props.title;
 return (
<div className="blog-list">
 <h2>{ title }</h2>
    {blogs.map((blog)=>(    
     <Link to={ `/blogs/${blog.id}` } className="linklink">
     <div className="blog-preview" key={blog.id}>
      <h3>{ blog.title }</h3> 
     <p>written by { blog.author }</p>
     </div>
     </Link>
    ))}
</div>
 )
}

export default BlogList