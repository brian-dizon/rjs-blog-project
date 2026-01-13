import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [readingTime, setReadingTime] = useState("");
  const [content, setContent] = useState("");
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const blog = { id: crypto.randomUUID(), title, author, category, date, readingTime, body: content };

    setIsPending(true);

    fetch("http://localhost:3000/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blog),
    }).then(() => {
      console.log("new blog added");
      setIsPending(false);
      navigate("/");
    });
  };

  return (
    <main id="create-view" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-10 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Create a New Story</h2>
        <p className="mt-2 text-lg text-gray-500">Share your knowledge with the world.</p>
      </header>

      <div className="bg-white p-8 sm:p-10 rounded-2xl border border-gray-100 shadow-sm">
        <form id="blog-form" className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-1">
              Blog Title
            </label>
            <input type="text" id="title" name="title" required placeholder="e.g. The Future of Web Design" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-gray-400" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div>
            <label htmlFor="author" className="block text-sm font-semibold text-gray-700 mb-1">
              Author Name
            </label>
            <input type="text" id="author" name="author" required placeholder="Your name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-gray-400" value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-1">
              Category
            </label>
            <input type="text" id="category" name="category" required placeholder="e.g. Technology" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-gray-400" value={category} onChange={(e) => setCategory(e.target.value)} />
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-1">
              Date
            </label>
            <input type="date" id="date" name="date" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-gray-400" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <div>
            <label htmlFor="readingTime" className="block text-sm font-semibold text-gray-700 mb-1">
              Estimated Reading Time
            </label>
            <input type="text" id="readingTime" name="readingTime" required placeholder="e.g. 5 min read" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-gray-400" value={readingTime} onChange={(e) => setReadingTime(e.target.value)} />
          </div>

          <div>
            <label htmlFor="content" className="block text-sm font-semibold text-gray-700 mb-1">
              Content
            </label>
            <textarea id="content" name="content" rows="10" required placeholder="Write your story here..." className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-gray-400 resize-none" value={content} onChange={(e) => setContent(e.target.value)}></textarea>
          </div>

          <div className="flex items-center justify-end space-x-4 pt-4">
            <Link to="/" className="text-gray-600 hover:text-gray-900 font-medium px-4 py-2 transition-colors">
              Cancel
            </Link>
            {!isPending && (
              <button type="submit" className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95">
                Publish Blog
              </button>
            )}
            {isPending && (
              <button disabled className="bg-indigo-400 text-white px-8 py-3 rounded-lg font-bold shadow-md cursor-not-allowed">
                Adding Blog...
              </button>
            )}
          </div>
        </form>
      </div>
    </main>
  );
};

export default CreateBlog;
