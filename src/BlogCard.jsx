import { Link } from "react-router-dom";

const colors = ["text-red-600", "text-orange-600", "text-amber-600", "text-yellow-600", "text-lime-600", "text-green-600", "text-emerald-600", "text-teal-600", "text-cyan-600", "text-sky-600", "text-blue-600", "text-indigo-600", "text-violet-600", "text-purple-600", "text-fuchsia-600", "text-pink-600", "text-rose-600"];

const BlogCard = ({ post }) => {
  // destructure properties in a post
  const { id, category, title, body, author, date, readingTime } = post;
  // generate random color
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  // get the author initials
  const initials = author
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <article key={id} className="blog-card bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
      <div>
        <div className={`flex items-center space-x-2 text-sm ${randomColor} font-semibold uppercase tracking-wider mb-3`}>
          <span>{category}</span>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 leading-tight mb-4">
          <Link to={`/blogs/${id}`} className="hover:text-indigo-600 transition-colors capitalize">
            {title}
          </Link>
        </h3>
        <p>{body}</p>
      </div>
      <div className="flex items-center mt-6">
        <div className={`h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center ${randomColor} font-bold mr-3 capitalize`}>{initials}</div>
        <div>
          <p className="text-sm font-bold text-gray-900">{author}</p>
          <p className="text-xs text-gray-500">
            {date} • {readingTime}
          </p>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
