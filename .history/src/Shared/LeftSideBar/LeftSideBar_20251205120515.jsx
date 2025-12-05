import { key } from "localforage";
import React from "react";
import { Link } from "react-router-dom";

const LeftSideBar = ({ categories }) => {
  // console.log(categories)
  return (
    <div>
      {categories.map((item) => (
        <Link to={`/categories/${item.id}`}>
          <p
            className="border border-amber-400 px-4 py-2 rounded-lg mb-3"
            key={item.id}
          >
            {item.name}
          </p>
        </Link>
      ))}
    </div>
  );
};

export default LeftSideBar;
