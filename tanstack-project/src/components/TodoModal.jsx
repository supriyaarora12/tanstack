import React, { useEffect, useState } from "react";

const TodoModal = ({ isOpen, closeModal, onSubmit, editTodo }) => {
  const [formData, setFormData] = useState({
    text: "",
    description: "",
    image: "",
    category: "",
    tags: [],
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTodo) {
      setFormData({
        text: editTodo.text || "",
        description: editTodo.description || "",
        image: editTodo.image || "",
        category: editTodo.category || "",
        tags: editTodo.tags || [],
      });
    }
  }, [editTodo]);

  const validate = () => {
    const newErrors = {};
    if (!formData.text.trim()) newErrors.text = "Text is required";
    if (!formData.description.trim()) newErrors.description = "Description is required";
    if (!formData.image.trim()) newErrors.image = "Image URL is required";
    if (!formData.category.trim()) newErrors.category = "Category is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const payload = {
      ...formData,
      tags: formData.tags.filter(tag => tag.trim() !== ""),
    };
    onSubmit(payload);
    closeModal();
    setFormData({ text: "", description: "", image: "", category: "", tags: [] });
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return isOpen ? (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
        <h2 className="text-xl font-bold mb-4">{editTodo ? "Edit Todo" : "Add Todo"}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="text"
            value={formData.text}
            onChange={handleChange}
            placeholder="Todo Title"
            className={`w-full p-2 border rounded ${errors.text ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.text && <p className="text-red-500 text-sm">{errors.text}</p>}

          <input
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            className={`w-full p-2 border rounded ${errors.description ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}

          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Image URL"
            className={`w-full p-2 border rounded ${errors.image ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.image && <p className="text-red-500 text-sm">{errors.image}</p>}

          <input
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Category"
            className={`w-full p-2 border rounded ${errors.category ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}

          <input
            name="tags"
            value={formData.tags.join(", ")}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                tags: e.target.value.split(",").map((tag) => tag.trim()),
              }))
            }
            placeholder="Tags (comma separated)"
            className="w-full p-2 border border-gray-300 rounded"
          />

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={closeModal}
              className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              {editTodo ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  ) : null;
};

export default TodoModal;
