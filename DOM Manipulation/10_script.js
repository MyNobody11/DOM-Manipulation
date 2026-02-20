/*filter articles menu*/
function showFilter(){
    const filterForm = document.getElementById("filterContent");

    if (filterForm.style.display === "none"){
        filterForm.style.display = "block";
    }else {
        filterForm.style.display = "none";
    }
}
/*add new article*/
function showAddNew(){
    const newForm = document.getElementById("newContent");

    if (newForm.style.display === "none"){
        newForm.style.display = "flex";
    }else {
        newForm.style.display = "none";
    }
}
function addNewArticle(){
    const title = document.getElementById("inputHeader").value;
    const text = document.getElementById("inputArticle").value;

    let type = " ";
    if (document.getElementById("opinionRadio").checked) {
        type = "opinion";
    }else if (document.getElementById("recipeRadio").checked) {
        type = "recipe";
    }
    else if (document.getElementById("lifeRadio").checked) {
        type = "update";
    }
    const newArticle = document.createElement("article");
    newArticle.classList.add(type);
}
/*check box filtering*/
function filterArticles(){
    const opinionChecked = document.getElementById("opinionCheckbox").checked;
    const recipeChecked = document.getElementById("recipeCheckbox").checked;
    const updateChecked = document.getElementById("updateCheckbox").checked;

    const articles = document.querySelectorAll("#articleList article");
    articles.forEach(article => {
        if (article.classList.contains("opinion")) {
            article.style.display = opinionChecked ? "block" : "none";
        }
        if (article.classList.contains("recipe")) {
            article.style.display = recipeChecked ? "block" : "none";
        }
        if (article.classList.contains("update")) {
            article.style.display = updateChecked ? "block" : "none";
        }
    });
}  
