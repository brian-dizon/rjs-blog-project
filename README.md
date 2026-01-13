# Konoha Blog

A simple, clean, and modern blog application built with React. It allows users to read, create, and delete blog posts. The project uses Tailwind CSS for styling and `json-server` for a mock REST API backend.

## Features

- **View All Posts**: The homepage displays a grid of all blog posts with a summary.
- **View Single Post**: Clicking on a blog post card navigates to a dedicated page showing the full content.
- **Create a Post**: A user-friendly form to add new blog posts to the database.
- **Delete a Post**: A delete button on the single post page to remove it from the database.
- **Client-Side Routing**: Smooth navigation between pages without full-page reloads, handled by React Router.
- **Asynchronous Data Fetching**: Custom `useFetch` hook to handle API requests, loading states, and errors.
- **Responsive Design**: Styled with Tailwind CSS for a great experience on all screen sizes.

## Tech Stack

- **Framework**: React
- **Build Tool**: Vite
- **Routing**: React Router
- **Styling**: Tailwind CSS
- **Mock API**: json-server

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have Node.js and npm installed on your machine.

### Installation

1.  **Clone the repository:**

    ```sh
    git clone https://github.com/your-username/rjs-blog-project.git
    cd rjs-blog-project
    ```

2.  **Install NPM packages:**

    ```sh
    npm install
    ```

3.  **Run the JSON Server:**
    The application fetches data from a local mock API. Open a new terminal window and run the following command to start the `json-server`. It will watch the `src/db.json` file.

    ```sh
    npx json-server --watch src/db.json --port 3000
    ```

    This will serve your blog posts at `http://localhost:3000/posts`.

4.  **Run the development server:**
    In your original terminal, run the Vite development server.
    ```sh
    npm run dev
    ```
    The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Project Structure

```
rjs-blog-project/
├── src/
│   ├── components/      # (Suggestion: Move UI components here)
│   ├── App.jsx          # Main application component with routing
│   ├── Blogs.jsx        # Homepage - displays all blog posts
│   ├── BlogCard.jsx     # Component for a single blog post card
│   ├── BlogSingle.jsx   # Page to display a single, full blog post
│   ├── CreateBlog.jsx   # Form to create a new blog post
│   ├── Footer.jsx       # Application footer
│   ├── Loading.jsx      # Animated loading component
│   ├── Navbar.jsx       # Navigation bar
│   ├── useFetch.js      # Custom hook for data fetching
│   ├── db.json          # Local JSON database for json-server
│   └── main.jsx         # Application entry point
├── package.json
└── ReadMe.md
```

## How It Works

### Data Fetching (`useFetch.js`)

The application uses a custom hook `useFetch` to handle all `GET` requests. This hook encapsulates the logic for fetching data, managing loading states (`isPending`), and handling errors. It uses an `AbortController` to cancel fetch requests if the component unmounts, preventing memory leaks.

### Routing (`App.jsx`)

Client-side routing is managed by `react-router-dom`. The main routes are defined in `App.jsx`:

- `/`: The homepage, which renders the `Blogs` component.
- `/create`: The page for creating a new post, rendering the `CreateBlog` component.
- `/blogs/:id`: A dynamic route for displaying a single post, rendering the `BlogSingle` component.

### Components

- **`Blogs.jsx`**: Fetches all posts from `http://localhost:3000/posts` and renders a `BlogCard` for each post.
- **`BlogSingle.jsx`**: Uses the `useParams` hook from React Router to get the post `id` from the URL. It then fetches the data for that specific post and displays its full content. It also contains the delete functionality.
- **`CreateBlog.jsx`**: Implements a controlled form using `useState` for each input field. On submission, it sends a `POST` request to the API and navigates the user back to the homepage.
- **`BlogCard.jsx`**: A presentational component that receives a `post` object as a prop and displays its summary. It links to the corresponding `BlogSingle` page.

### CRUD Operations

- **Create**: Handled in `CreateBlog.jsx` via a form submission that makes a `POST` request.
- **Read**: Handled in `Blogs.jsx` (all posts) and `BlogSingle.jsx` (single post) using the `useFetch` hook (`GET` requests).
- **Delete**: Handled in `BlogSingle.jsx`. A "Delete" button triggers a `DELETE` request to the API and navigates the user to the homepage.
