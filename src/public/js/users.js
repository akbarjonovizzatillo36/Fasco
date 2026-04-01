console.log('FASCO – users.js loaded');

// Update member status via API
function updateMemberStatus(memberId, newStatus) {
    if (!confirm(`Change user status to "${newStatus}"?`)) return;

    axios
        .post(`/admin/user/${memberId}`, { memberStatus: newStatus })
        .then(function (res) {
            console.log('Member updated:', res.data);
            alert('User status updated successfully!');
        })
        .catch(function (err) {
            console.error('Error updating member:', err);
            alert('Failed to update user status!');
        });
}
