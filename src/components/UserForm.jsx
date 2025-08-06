import { useContext, useEffect, useState } from 'react';
import { AppContent } from '../context/AppContext';
import '../css/UserForm.css';

const initialFormState = {
    name: '',
    email: '',
    age: '',
    phone: '',
    address: {
        street: '',
        city: '',
        state: '',
        country: '',
    },
    gender: '',
};

function UserForm({ selectedUser, clearSelection }) {
    const [formData, setFormData] = useState(initialFormState);
    const { createUser, updateUser } = useContext(AppContent);

    useEffect(() => {
        if (selectedUser) {
            setFormData({
                ...selectedUser,
                age: selectedUser.age || '',
                phone: selectedUser.phone || '',
                address: {
                    street: selectedUser.address?.street || '',
                    city: selectedUser.address?.city || '',
                    state: selectedUser.address?.state || '',
                    country: selectedUser.address?.country || 'Pakistan',
                },
            });
        } else {
            setFormData(initialFormState);
        }
    }, [selectedUser]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith('address.')) {
            const field = name.split('.')[1];
            setFormData((prev) => ({
                ...prev,
                address: {
                    ...prev.address,
                    [field]: value,
                },
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (selectedUser) {
                await updateUser(selectedUser._id, formData);
                clearSelection();
            } else {
                await createUser(formData);
            }
            setFormData(initialFormState);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <form className="user-form" onSubmit={handleSubmit}>
            <h2>{selectedUser ? 'Update' : 'Create'} User</h2>

            <div className="form-group">
                <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
                <input name="age" type="number" placeholder="Age" value={formData.age} onChange={handleChange} min="0" />
                <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
            </div>

            <fieldset className="address-group">
                <legend>Address</legend>
                <input className="address-sec" name="address.street" placeholder="Street" value={formData.address.street} onChange={handleChange} />
                <input className="address-sec" name="address.city" placeholder="City" value={formData.address.city} onChange={handleChange} />
                <input className="address-sec" name="address.state" placeholder="State" value={formData.address.state} onChange={handleChange} />
                <input className="address-sec" name="address.country" placeholder="Country" value={formData.address.country} onChange={handleChange} />
            </fieldset>

            <div className="form-group">
                <select name="gender" value={formData.gender} onChange={handleChange} required>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div className="button-group">
                <button type="submit">{selectedUser ? 'Update' : 'Create'} User</button>
                {selectedUser && (
                    <button type="button" onClick={() => setSelectedUser(null)} className="cancel-btn">
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default UserForm;
