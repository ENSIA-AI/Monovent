const roleBox = document.getElementById("addrole");
const popup = document.getElementById("addrole-popup");

function addRoleCard(name, desc, type) {
    const div = document.createElement("div");
    div.innerHTML = `
        <input type="hidden" name="roles[name][]" value="${name}">
        <input type="hidden" name="roles[description][]" value="${desc}">
        <input type="hidden" name="roles[type][]" value="${type}">
        <p>${name} (${type})</p>
        <button type="button" onclick="this.parentElement.remove()">x</button>
        <hr>
    `;
    roleBox.appendChild(div);
}

existingRoles.forEach(r => {
    addRoleCard(r.role_name, r.role_description, r.role_type);
});
