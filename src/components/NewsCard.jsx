import React from 'react';
import { Link } from 'react-router-dom';

const NewsCard = ({ id, title, excerpt, category, time, image }) => {
  return (
    <Link to={`/news/${id}`}>
      <div className="card cursor-pointer border rounded-md overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <div className="p-4">
          <h2 className="font-bold text-lg mb-2">{title}</h2>
          <p className="text-gray-600">{excerpt}</p>
          <div className="text-sm text-gray-500 mt-2 flex justify-between">
            <span>{category}</span>
            <span>{time}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;
