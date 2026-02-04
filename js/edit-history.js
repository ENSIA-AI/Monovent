document.addEventListener("DOMContentLoaded", () => {
    const addRoleBtn = document.getElementById("add-role-btn");
    const rolesContainer = document.getElementById("roles-container");

    addRoleBtn.addEventListener("click", () => {
        const div = document.createElement("div");
        div.className = "role-card";
        div.innerHTML = `
            <input type="text" name="roles[]" placeholder="Role Name" required>
            <button type="button" class="remove-role-btn">Remove</button>
        `;
        rolesContainer.appendChild(div);

        div.querySelector(".remove-role-btn").addEventListener("click", () => {
            div.remove();
        });
    });
});
