import { useParams, useNavigate } from "react-router-dom";
import useFetch from "./useFetch";
import Loading from "./Loading";

const BlogSingle = () => {
  const { id } = useParams();
  const { data: blog, error, isPending } = useFetch("http://localhost:3000/posts/" + id);
  const navigate = useNavigate();

  const handleDelete = () => {
    fetch("http://localhost:3000/posts/" + id, {
      method: "DELETE",
    }).then(() => {
      navigate("/");
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {isPending && <Loading />}
      {error && <div className="text-center text-red-500 font-semibold">{error}</div>}
      {blog && (
        <article>
          <header className="mb-10 text-center">
            <div className="flex justify-center mb-4">
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider">{blog.category}</span>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4 capitalize sm:text-5xl">{blog.title}</h1>
            <div className="text-gray-500 text-sm flex items-center justify-center space-x-2">
              <span className="font-bold text-gray-900">{blog.author}</span>
              <span>•</span>
              <span>{blog.date}</span>
              <span>•</span>
              <span>{blog.readingTime}</span>
            </div>
          </header>
          <div className="prose prose-lg prose-indigo mx-auto text-gray-600 leading-relaxed whitespace-pre-wrap">
            <p>{blog.body}</p>
          </div>
          <div className="mt-10 flex justify-center">
            <button onClick={handleDelete} className="bg-red-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors shadow-sm flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete
            </button>
          </div>
        </article>
      )}
    </div>
  );
};

export default BlogSingle;
