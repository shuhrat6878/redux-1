import { useSelector, useDispatch } from "react-redux";
import { addUser, updateUser, deleteUser } from "./store/reducer/user-reducer";
import { useForm } from "react-hook-form";
import { nanoid } from "@reduxjs/toolkit";
import { useState } from "react";

function App() {
  const { count, userList } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();
  const { handleSubmit, reset, register, setValue } = useForm();

  const [editId, setEditId] = useState(null);

  const handler = (data) => {
    if (editId) {
      dispatch(updateUser({ id: editId, userName: data.userName }));
      setEditId(null);
    } else {
      dispatch(addUser({ ...data, id: nanoid() }));
    }
    reset();
  };

  const handleEdit = (user) => {
    setEditId(user.id);
    setValue("userName", user.userName);
  };

  const handleDelete = (id) => {
    dispatch(deleteUser(id));
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-5 bg-gray-100 rounded shadow">
      <h1 className="text-2xl font-bold text-center mb-5">
        Users: {count}
      </h1>

      <form
        onSubmit={handleSubmit(handler)}
        className="flex gap-2 mb-6"
      >
        <input
          type="text"
          {...register("userName")}
          placeholder="Enter user name"
          className="flex-1 border px-3 py-2 rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 duration-200"
        >
          {editId ? "Update" : "Send"}
        </button>
      </form>

      <div className="space-y-3">
        {userList.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
            <h1 className="text-lg font-semibold">{item.userName}</h1>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(item)}
                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
