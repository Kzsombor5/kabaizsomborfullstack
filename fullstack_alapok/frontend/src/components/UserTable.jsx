import React from 'react';
import '../css/UserTable.css'
import UserRow from './UserRow';

const UserTable = ({
    users,
    editingId,
    editedName,
    editedEmail,
    setEditedName,
    setEditedEmail,
    handleEditStart,
    handleUpdate,
    handleEditCancel,
    handleDelete,
}) => {
    return (
        <table className="table">
            <thead>
                <tr>
                    <th className="table-header">#ID</th>
                    <th className="table-header">Név</th>
                    <th className="table-header">Email</th>
                    <th className="table-header">Regisztráció</th>
                    <th className="table-header">Műveletek</th>
                </tr>
            </thead>
            <tbody>
                {users.length > 0 ? (
                    users.map(user => (
                        <UserRow
                            key={user.id}
                            user={user}
                            editingId={editingId}
                            editedName={editedName}
                            editedEmail={editedEmail}
                            setEditedName={setEditedName}
                            setEditedEmail={setEditedEmail}
                            handleEditStart={handleEditStart}
                            handleUpdate={handleUpdate}
                            handleEditCancel={handleEditCancel}
                            handleDelete={handleDelete}
                        />
                    ))
                ) : (
                    <tr>
                        <td colSpan="5" className="no-users-cell">Nincsenek felhasználók az adatbázisban.</td>
                    </tr>
                )}
            </tbody>
        </table>
    );
};

export default UserTable;