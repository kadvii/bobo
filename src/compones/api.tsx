import axios from "axios";
import { useState, useEffect } from "react";

const API_URL = "https://68a04cea6e38a02c58184c4b.mockapi.io/users";

export default function Api() {
  const [posts, setPosts] = useState([]);
  const [newUser, setNewUser] = useState({ name: "" });

  // للحذف
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  // GET: جلب البيانات
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(API_URL);
        setPosts(res.data);
        console.log(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };

    fetchData();
  }, []);

  // تغيير قيمة الفورم الخاص بالإضافة
  const handleNewChange = (e) => {
    setNewUser({
      ...newUser,
      [e.target.name]: e.target.value,
    });
  };

  // POST: إضافة مستخدم جديد (name فقط)
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API_URL, newUser);
      setPosts([...posts, res.data]);
      setNewUser({ name: "" });
    } catch (err) {
      console.error("Error creating user:", err);
    }
  };

  // DELETE: حذف مستخدم
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setPosts(posts.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  // لما نضغط Edit
  const handleEditClick = (user) => {
    setEditingId(user.id);
    setEditName(user.name || "");
  };

  // إلغاء التعديل
  const handleEditCancel = () => {
    setEditingId(null);
    setEditName("");
  };

  // حفظ التعديل (PUT)
  const handleEditSave = async () => {
    try {
      const userToEdit = posts.find((u) => u.id === editingId);
      if (!userToEdit) return;

      const res = await axios.put(`${API_URL}/${editingId}`, {
        ...userToEdit,
        name: editName,
      });

      setPosts(
        posts.map((u) => (u.id === editingId ? res.data : u))
      );

      setEditingId(null);
      setEditName("");
    } catch (err) {
      console.error("Error updating user:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* إضافة مستخدم جديد */}
        <form
          onSubmit={handleCreate}
          className="mb-6 p-4 bg-white rounded shadow"
        >
          <h2 className="text-xl font-semibold mb-3">Add New User</h2>

          <div className="flex gap-3">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={newUser.name}
              onChange={handleNewChange}
              className="border p-2 rounded w-full"
              required
            />
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Add
            </button>
          </div>
        </form>

        {/* قائمة المستخدمين */}
        <div className="space-y-4">
          {posts.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-6 mb-4 p-4 bg-gray-100 rounded"
            >
              {/* Avatar لو موجود */}
              {p.avatar && (
                <img
                  src={p.avatar}
                  alt={p.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
              )}

              <div className="flex-1">
                <p>
                  <strong>ID:</strong> {p.id}
                </p>

                {/* إذا هذا الكرت في وضع التعديل */}
                {editingId === p.id ? (
                  <div className="mt-2 flex gap-2">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="border p-1 rounded flex-1"
                    />
                    <button
                      onClick={handleEditSave}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleEditCancel}
                      className="bg-gray-400 text-white px-3 py-1 rounded text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <p className="mt-1">
                    <strong>Name:</strong> {p.name}
                  </p>
                )}
              </div>

              {/* أزرار Edit / Delete لما ما نكون في وضع التعديل */}
              {editingId !== p.id && (
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleEditClick(p)}
                    className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}

          {posts.length === 0 && (
            <p className="text-gray-500">No users found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
