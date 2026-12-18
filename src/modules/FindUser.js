let getUserList = [];

export const findUser = (userServices, searchName) => {
  const searchInput = document.getElementById("search-input");
  
  searchInput.addEventListener("input", async (e) => {
    e.preventDefault();
    
    const query = e.target.value.trim().toLowerCase();

    getUserList = await userServices.getUsers();
    searchName(getUserList);

    if (query.length > 0) {
      const filtered = getUserList.filter((user) =>
        user.name.toLowerCase().includes(query),
      );
      searchName(filtered);
    }
  });
};
