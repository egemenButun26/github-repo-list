

const github = new Github();
const ui = new UI();
const storage = new Storage();






const githubForm = document.getElementById('github-form');
const nameInput = document.getElementById('githubname');
const clearLastUsers = document.getElementById('clear-last-users');

const lastUsers = document.getElementById('last-users');

eventListeners();


function eventListeners() {
    githubForm.addEventListener('submit',getData);
    clearLastUsers.addEventListener('click',clearAllSearched);
    document.addEventListener('DOMContentLoaded', getAllSearched);
}
function getData(e) {
    let username = nameInput.value.trim();
    if (username === '') {
        alert('Please enter a username');
    }
    else {
        github.getGithubData(username)
        .then (res => {
            if (res.user.message === 'Not Found') {

                ui.showError("Kullanıcı Bulunamadı.");


            }
            else {
                ui.addSearchedUserToStorageToUI(username);
                storage.addSearchedUserToStorage(username);
                ui.showUserInfo(res.user);
                ui.showRepoInfo(res.repo);


            }
        })
        .catch(error => ui.showError(error));


    }



    ui.clearInput();
    e.preventDefault();
}
function clearAllSearched() {
    // tüm arananları temizle
    if (confirm("Emin misiniz")) {
        Storage.clearSearchedUsersFromStorage();// storageden temizler
        ui.clearAllSearchedFromUI();
    }
}

function getAllSearched() {
    // Arananları Storagedan al ve Ui ekle
    let users = Storage.getSearchedUsersFromStorage();
    let result = "";
        users.forEach(user => {
            result += `<li className="list-group-item">${user}</li>`
        });

        lastUsers.innerHTML = result;

}

