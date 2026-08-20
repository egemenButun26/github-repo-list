class Storage {
    static getSearchedUsersFromStorage() {
        let usersData;
        if (localStorage.getItem("searched")=== null) {
            usersData = [];
        }
        else {
            usersData = JSON.parse(localStorage.getItem("searched"));
        }
        return usersData;
}
static addSearchedUserToStorage(username) {
        let userData = this.getSearchedUsersFromStorage();
        // ındexof
    if (userData.indexOf(username) === -1) {
        userData.push(username);

    }
    localStorage.setItem("searched", JSON.stringify(userData));


}
static clearSearchedUsersFromStorage() {
        localStorage.removeItem("searched");


}
}