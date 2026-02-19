import React from "react";

const UserProfile = () => {
  return (
    <div className="fixed top-16 right-8 w-80 bg-white shadow-lg rounded-2xl p-6 flex flex-col mt-4" style={{ height: "calc(100vh - 6rem)" }}>
      <div className="text-center">
        <img
          src="https://via.placeholder.com/150"
          alt="User Profile"
          className="w-24 h-24 mx-auto rounded-full"
        />
        <h2 className="text-xl font-semibold mt-4">John Doe</h2>
        <p className="text-gray-500">Manga Enthusiast</p>
      </div>
      <div className="mt-6 flex-1 overflow-y-auto">
        <h3 className="text-lg font-semibold">About Me</h3>
        <p className="text-gray-600 mt-2">
          I love reading manga and sharing my favorite titles with others. Feel free to explore my collection!
        </p>
        <div className="mt-6">
          <h3 className="text-lg font-semibold">Favorites</h3>
          <ul className="mt-2">
            <li className="text-gray-700">1. One Piece</li>
            <li className="text-gray-700">2. Attack on Titan</li>
            <li className="text-gray-700">3. My Hero Academia</li>
          </ul>
        </div>
      </div>
      <div className="mt-auto text-center">
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
