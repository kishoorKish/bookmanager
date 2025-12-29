class HomepageManager{

    showPage(pageId, clickedMenu) {
    document.getElementById('homePage').style.display = "none";
    document.getElementById('genrePage').style.display = "none";
    document.getElementById('ratingPage').style.display = "none";
    document.getElementById('authorPage').style.display = "none";
    document.getElementById('publisherPage').style.display = "none";
    document.getElementById('createPage').style.display = "none";

    document.getElementById(pageId).style.display = "block";


    // None hides everything and block shows clicked one

    let allMenus = document.getElementsByTagName('nav');
    for (let i = 0; i < allMenus.length; i++) {
        allMenus[i].className = '';
    }
    clickedMenu.className = 'active';
}
}
