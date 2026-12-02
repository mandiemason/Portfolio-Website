const darkmodeToggle = document.getElementById("theme-toggle");

const enableDarkmode = () => {
    document.body.classList.add("darkmode");
    localStorage.setItem("darkmode", "active");
}

const disableDarkmode = () => {
    document.body.classList.remove("darkmode");
    localStorage.removeItem("darkmode");
}

if(localStorage.getItem("darkmode") === "active"){
    enableDarkmode();
}

darkmodeToggle.addEventListener("click", () => {
    if(document.body.classList.contains("darkmode")){
        disableDarkmode();
    } else {
        enableDarkmode();
    }
});