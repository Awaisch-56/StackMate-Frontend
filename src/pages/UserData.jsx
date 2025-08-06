import React, { useContext, useEffect } from 'react';
import { AppContent } from '../context/AppContext';
import UserList from '../components/UserList';
import '../css/UserData.css';
import Navbar from '../components/Navbar';
import UserForm from '../components/UserForm';

function UserData() {
  const {
    authUserData,
    selectedUser,
    setSelectedUser,
    fetchUsers, 
  } = useContext(AppContent);

  return (
    <>
      <Navbar />
      <div className="user-data">
        <h1 style={{ textAlign: 'center', color: '#130f0fff', fontSize: '46px', fontWeight: 'bold', marginBottom: '20px', paddingTop: '30px' }}>
          User-Desk
        </h1>

        <UserForm
          fetchUsers={fetchUsers}
          selectedUser={selectedUser}
          clearSelection={() => setSelectedUser(null)}
        />

        <UserList
          onEdit={setSelectedUser}
        />
      </div>
    </>
  );
}

export default UserData;
