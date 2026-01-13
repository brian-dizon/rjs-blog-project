import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Blogs from "./Blogs";
import CreateBlog from "./CreateBlog";
import BlogSingle from "./BlogSingle";

const App = () => {
  return (
    <Router>
      <div className="text-gray-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Blogs />} />
          <Route path="/create" element={<CreateBlog />} />
          <Route path="/blogs/:id" element={<BlogSingle />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
