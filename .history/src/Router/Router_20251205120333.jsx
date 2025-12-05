import { createBrowserRouter } from "react-router-dom";
import Home from "../Pages/Home/Home";
import Root from "../Root/Root";
import MarqueeDetail from "../Pages/MarqueeDetail/MarqueeDetail";
import NewsFeed from "../Pages/NewsFeed/NewsFeed";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
        loader: async () => {
          const news = await fetch("/news.json").then((res) => res.json());
          const categories = await fetch("/categories.json").then((res) =>
            res.json()
          );
          return { news, categories };
        },
      },
      {
        path: "/marqueedetail/:id",
        element: <MarqueeDetail></MarqueeDetail>,
        loader: () => fetch("/news.json"),
      },
      {
        path: "/categories/:id",
        element: <Home></Home>,
        loader: async () => {
          const news = await fetch("/news.json").then((res) => res.json());
          const categories = await fetch("/categories.json").then((res) =>
            res.json()
          );
          return { news, categories };
        },
      },
    ],
  },
]);

export default router;
