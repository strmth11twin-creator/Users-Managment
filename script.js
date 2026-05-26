const usersContainer = document.querySelector("[data-users-container]");
const createdUserForm = document.querySelector("[data-form]");
const userDialog = document.querySelector("[data-user-dialog]");

let usersList = [];

const MOCK_API = "//69715bdf78fec16a6300b083.mockapi.io/api/users";

createdUserForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(createdUserForm);
    const formUserData = Object.fromEntries(formData);

    const newCreatedUser = {
        name: formUserData.userName,
        city: formUserData.userCity,
        email: formUserData.userEmail,
        avatar: formUserData.userImages,
    }

    createNewUser(newCreatedUser);
})

usersContainer.addEventListener("click", (e) => {
    if(e.target.classList.contains("remove-btn")) {
        const confirmMessage = confirm("Вы точно хотите удалить данного пользователя");
        confirmMessage && deleteUser(e.target.dataset.id);
    }

    if(e.target.classList.contains("edit-btn")) {
        populateDialog(e.target.dataset.id);
        userDialog.showModal();
    }
})

async function editUser(newEditUser) {
    try {
        const response = await fetch(`${MOCK_API}/${newEditUser.id}`, {
            method: "PUT",
            body: JSON.stringify(newEditUser),
            headers: {
                "Content-type" : "application/json"
            }
        })

        if(!response.ok) {
            throw new Error(`Ошибка ${response.status}`);
        }

        const userResponse = await response.json();

        usersList = usersList.map(user => {
            if (user.id === userResponse.id) {
                return userResponse
            } else {
                return user
            }
        })

        userDialog.close();
        alert("Новый пользователь успешно отредактирован");

        render();
    } catch(error) {
        console.error("Ошибка при редактировании пользователя", error.message)
    }
}

async function deleteUser(user) {
    try {
        const response = await fetch(`${MOCK_API}/${user}`, {
            method: "DELETE",
        })

        if(!response.ok) {
            throw new Error(`Ошибка ${response.status}`)
        }

        const userResponse = await response.json();

        usersList = usersList.filter(v => v.id !== userResponse.id);
        render();

        alert("Новый пользователь успешно удален")
    } catch(error) {
      console.error("Ошибка при удалении пользователя")
    }
}

async function createNewUser(newCreatedUser) {
    try {
        const response = await fetch(MOCK_API, {
            method: "POST",
            body: JSON.stringify(newCreatedUser),
            headers: {
                "Content-type" : "application/json"
            } 
        })

        if(!response.ok) {
            throw new Error(`Ошибка ${response.status}`)
        }

        const userResponse = await response.json();

        usersList.unshift(userResponse);
        alert("Новый пользователь успешно создан");
        createdUserForm.reset();

        render();
    } catch(error) {
        console.error("Ошибка при создании нового пользователя", error.message);
    }
}

async function getNewUser() {
    try {
        const response = await fetch(MOCK_API);

        if(!response.ok) {
            throw new Error(`Ошибка ${response.status}`)
        }

        const userResponse = await response.json();

        usersList = userResponse;
        render();
    } catch(error) {
        console.error("Ошибка при получении пользователей", error.message);
    }
}

function populateDialog(id) {
    userDialog.innerHTML = "";

    const form = document.createElement("form");
    const closeBtn = document.createElement("button");
    closeBtn.classList.add("dialog-close-btn");
    closeBtn.addEventListener("click", () => userDialog.close())
    closeBtn.textContent = "❌";

    userDialog.append(form, closeBtn);

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const formDialog = new FormData(form);
        const formDataDialog = Object.fromEntries(formDialog);

        const newUserDialog = {
            id: formDataDialog.userId,
            name: formDataDialog.userName,
            city: formDataDialog.userCity,
            email: formDataDialog.userEmail,
            avatar: formDataDialog.userImages,
        }

        editUser(newUserDialog);
    })

    form.innerHTML = `
    <input type="text" name="userId" value="${id}" hidden/>

     <div class="form_container">
            <div class="form_container--block">
                <label for="nameID" class="block_label">Name</label>
                <input type="text" class="block_input" name="userName" id="nameID" required minlength="2" maxlength="20">
            </div>
            <div class="form_container--block">
                <label for="cityID" class="block_label">City</label>
                <input type="text" class="block_input" name="userCity" id="cityID" required minlength="2" maxlength="20">
            </div>
            <div class="form_container--block">
                <label for="emailID" class="block_label">Email</label>
                <input type="email" class="block_input" name="userEmail" id="emailID" required>
            </div>
            <div class="form_container--block">
                <label for="imagesID" class="block_label">Images</label>
                <select name="userImages" id="imagesID" class="block_input" required>
                    <option value="">IMAGES URL</option>
                    <option value="https://i.ytimg.com/vi/rpJE1Ybuhj8/maxresdefault.jpg">Космодесантник</option>
                    <option value="https://avatars.mds.yandex.net/i?id=427387905961df93ad95c7775226c2c9fdaa5c6a-5240093-images-thumbs&n=13">
                        Космодесантник Хаоса</option>
                    <option
                        value="https://img.freepik.com/free-photo/cute-kitten-with-fluffy-fur-staring-playful-curious-generated-by-artificial-intelligence_188544-127456.jpg?semt=ais_hybrid">
                        Cat 1</option>
                    <option
                        value="https://img.freepik.com/premium-photo/gray-british-cat-sits-railing-country-house-outdoors-frosty-winter_1048944-10983390.jpg?semt=ais_hybrid&w=740">
                        Cat 2</option>
                    <option value="https://vidan.com.br/wp-content/uploads/2025/08/0820-GatoObeso05-1024x512.jpg">Cat 3</option>
                    <option value="https://avatars.mds.yandex.net/i?id=f5ba7a87e1b5846faf19f3fc1d1cbc1418bc7f90-4565487-images-thumbs&n=13">
                        Лягуха 1</option>
                    <option value="https://i.pinimg.com/736x/5c/80/87/5c808716dd62a9a997779c109b2367c0.jpg">Лягуха 2</option>
                    <option
                        value="https://i.ytimg.com/vi/MbP2rgFLnBg/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGGUgYihMMA8=&rs=AOn4CLDnJ13jEiGR-bmj7xHVJu8rb3Hklw">
                        Гена</option>
                    <option
                        value="https://irecommend.ru/sites/default/files/imagecache/copyright1/user-images/1649258/roUS4S1WBoTLm1H2PgbRlw.jpg">
                        Чебурашка</option>
                </select>
            </div>

            <button class="form_btn" type="submit">Edit User</button>
        </div>
    `
}

function render() {
    usersContainer.innerHTML = "";
    usersList.forEach(user => {
        usersContainer.insertAdjacentHTML("beforeend", `
            <div class="user-card">
             <h3 class="user-card__name">${user.name}</h3>
             <p class="user-card__city">${user.city}</p>
             <span class="user-cars__email">${user.email}</span>
             <img src="${user.avatar}" alt="Фотография" class="user-card__image">

             <button class="remove-btn" data-id="${user.id}">❌</button>
             <button class="edit-btn" data-id="${user.id}">🛠️</button>
            </div>
            `)
    })
}

getNewUser();