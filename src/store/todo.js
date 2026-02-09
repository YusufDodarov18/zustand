import axios from "axios";
import { toast } from "react-toastify";
import { create } from "zustand";

const API = "https://695412311cd5294d2c7bd506.mockapi.io/todoList/todoList";

export const useTodo = create((set) => ({
  data: [],
  loading: false,
  error: null,

  getData: async () => {
    try {
      set({ loading: true, error: null });
      const { data } = await axios.get(API);
      set({ data, loading: false });
    } catch (error) {
      set({ loading: false, error: "Failed to fetch data" });
      toast.error("Failed to load tasks", { autoClose: 2000 });
    }
  },

  addData: async (newData) => {
    try {
      const { data } = await axios.post(API, newData);
      set((state) => ({ data: [...state.data, data] }));
    } catch (error) {
      console.error(error);
      set({ loading: false, error: "Failed to add task" });
      toast.error("Failed to add task", { autoClose: 2000 });
    }
  },

  deleteData: async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      set((state) => ({
        data: state.data.filter((el) => el.id != id),
      }));
      toast.success("Task deleted successfully", { autoClose: 2000 });
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete task", { autoClose: 2000 });
    }
  },

  completedData: async ({ id, completed }) => {
    try {
      await axios.put(`${API}/${id}`, {
        completed: !completed,
      });
      set((state) => ({
        data: state.data.map((el) =>
          el.id === id ? { ...el, completed: !el.completed } : el,
        ),
      }));
      toast.success("Task completed successfully", { autoClose: 2000 });
    } catch (error) {
      console.error(error);
      toast.error("Failed to completed task", { autoClose: 2000 });
    }
  },

  updatedData: async ({ id, title }) => {
    try {
      await axios.put(`${API}/${id}`, {
        title: title,
      });
      set((state) => ({
        data: state.data.map((el) =>
          el.id === id ? { ...el, title: title } : el,
        ),
      }));
      toast.info("task updated successfully", { autoClose: 2000 });
    } catch (error) {
      console.error(error);
      toast.error("Failed to edit task", { autoClose: 2000 });
    }
  },
}));
