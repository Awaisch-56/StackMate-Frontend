import { useContext } from 'react';
import { AppContent } from '../context/AppContext';
import '../css/UserList.css';


const UserList = ({ onEdit }) => {
  const { users, deleteUser } = useContext(AppContent);

  const handleDelete = async (id) => {
    if (window.confirm('Delete user?')) {
      await deleteUser(id);
    }
  };

    return (
        <div className="user-list-container">
            <h2 className="user-list-title">User List</h2>
            {users.length === 0 ? (
                <p className="no-users-message">No User Found</p>
            ) : (
                <ul className="user-list">
                    {users.map((user) => (
                        <li key={user._id} className="user-list-item">
                            <div className="user-info">
                                <strong>{user.name}</strong>
                                <span>({user.email})</span>
                                <span>Gender: {user.gender}</span>
                                <span>Age: {user.age || 'N/A'}</span>
                                <span>Phone: {user.phone || 'N/A'}</span>
                                <span>
                                    Address: {
                                        user.address && (
                                            user.address.street || user.address.city || user.address.state || user.address.country
                                        )
                                            ? `${user.address.street}, ${user.address.city}, ${user.address.state}, ${user.address.country}`
                                            : 'N/A'
                                    }
                                </span>
                            </div>
                            <div className="user-actions">
                                <button className="edit-btn" onClick={() => onEdit(user)}>Edit</button>
                                <button className="delete-btn" onClick={() => handleDelete(user._id)}>Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default UserList;
