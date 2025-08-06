import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContent = createContext();

export const AppContextProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  axios.defaults.withCredentials = true;

  const [isLoggedin, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  // 🔐 Auth & Me
  const getAuthState = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/auth/is-auth`);
      if (data.success) {
        setIsLoggedIn(true);
        authUserData();
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const authUserData = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/authUser/data`);
      if (data.success) {
        setUserData(data.userData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // 📦 CRUD Functions
  const fetchUsers = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/crudUser/getAll`);
      setUsers(data);
    } catch (error) {
      toast.error("Failed to fetch users");
    }
  };

  const createUser = async (user) => {
    try {
      await axios.post(`${backendUrl}/crudUser/create`, user);
      toast.success("User created");
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.error || "Error creating user");
    }
  };

  const updateUser = async (id, user) => {
    try {
      await axios.put(`${backendUrl}/crudUser/update/${id}`, user);
      toast.success("User updated");
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.error || "Error updating user");
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${backendUrl}/crudUser/delete/${id}`);
      toast.success("User deleted");
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.error || "Error deleting user");
    }
  };

  useEffect(() => {
    getAuthState();
    fetchUsers(); 
  }, []);

  const value = {
    backendUrl,
    isLoggedin,
    setIsLoggedIn,
    userData,
    setUserData,
    authUserData,
    users,
    selectedUser,
    setSelectedUser,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
  };

  return <AppContent.Provider value={value}>{props.children}</AppContent.Provider>;
};
