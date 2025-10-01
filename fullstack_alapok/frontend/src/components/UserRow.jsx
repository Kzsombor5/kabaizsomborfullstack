import React from 'react';
import '../css/UserRow.css'

const UserRow = ({
    user,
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
        <tr>
            <td className="table-cell">{user.id}</td>
            {editingId === user.id ? (
                <>
                    <td className="table-cell">
                        <input
                            type="text"
                            value={editedName}
                            onChange={e => setEditedName(e.target.value)}
                        />
                    </td>
                    <td className="table-cell">
                        <input
                            type="email"
                            value={editedEmail}
                            onChange={e => setEditedEmail(e.target.value)}
                        />
                    </td>
                </>
            ) : (
                <>
                    <td className="table-cell">{user.name}</td>
                    <td className="table-cell">{user.email}</td>
                </>
            )}
            <td className="table-cell">{new Date(user.created_at).toLocaleDateString()}</td>
            <td className="table-cell">
                {editingId === user.id ? (
                    <>
                        <button onClick={() => handleUpdate(user.id)} className="button-save">Mentés</button>
                        <button onClick={handleEditCancel} className="button-cancel">Mégse</button>
                    </>
                ) : (
                    <>
                        <button onClick={() => handleEditStart(user)} className="button-edit">Szerkesztés</button>
                        <button onClick={() => handleDelete(user.id)} className="button-delete">Törlés</button>
                    </>
                )}
            </td>
        </tr>
    );
};

export default UserRow;