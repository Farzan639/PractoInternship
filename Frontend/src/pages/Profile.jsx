// src/pages/Profile.jsx
import { useState, useEffect } from "react";
import api from '../api';

function Profile() {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Fetch profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      await api.put("/api/auth/update", profile, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIsEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      alert("Error updating profile");
    }
  };

  if (!profile) {
    return <p className="text-center mt-10">Loading profile...</p>;
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow-md">
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="block font-semibold mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={profile.name || ""}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full p-2 border rounded disabled:bg-gray-100"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-semibold mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={profile.email || ""}
            onChange={handleChange}
            disabled
            className="w-full p-2 border rounded bg-gray-100"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block font-semibold mb-1">Phone</label>
          <input
            type="text"
            name="phone"
            value={profile.phone || ""}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full p-2 border rounded disabled:bg-gray-100"
          />
        </div>

        {/* Address */}
        <div>
          <label className="block font-semibold mb-1">Address</label>
          <textarea
            name="address"
            value={profile.address || ""}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full p-2 border rounded disabled:bg-gray-100"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex space-x-4">
        {isEditing ? (
          <button
            onClick={handleSave}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Save Changes
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
}

export default Profile;
