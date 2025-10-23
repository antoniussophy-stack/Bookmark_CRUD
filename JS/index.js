var BookmarkName = document.getElementById("BookmarkName");
var siteUrl = document.getElementById("siteUrl");

var nameRegex = /^[A-Z]\w{3,}$/;
var urlRegex = /^(https?:\/\/)?(www\.)?\w{3,}\.(com|org|net)$/;

function Regex(regex, element) {
    if (regex.test(element.value)) {
        element.classList.remove("is-invalid")
        element.classList.add("is-valid")
        return true;
    }
    else {
        element.classList.remove("is-valid")
        element.classList.add("is-invalid")
        return false;
    }
}

var siteList = [];

if (localStorage.getItem("siteList") != null) {

    siteList = JSON.parse(localStorage.getItem("siteList"));

    displaySites(siteList)
}

function AddSite() {
    if (Regex(nameRegex, BookmarkName) & Regex(urlRegex, siteUrl)) {
        var site = {
            name: BookmarkName.value,
            url: siteUrl.value,
        }

        siteList.push(site);

        localStorage.setItem("siteList", JSON.stringify(siteList));

        displaySites(siteList);

        // reset_values 
        BookmarkName.value = "";
        siteUrl.value = "";

    } else {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
        });
    }
}

function displaySites(targetList) {
    var cartona = "";
    for (var i = 0; i < targetList.length; i++) {
        cartona +=
            `
        <div class="row g-0 border-bottom">
                    <div class="col-2">
                        <h5 class="bg-light text-center p-3 mb-0">${i + 1}</h5>
                    </div>
                    <div class="col-4">
                        <h5 class="bg-light text-center p-3 mb-0 ">${targetList[i].name}</h5>
                    </div>
                    <div class="col-3">
                        <div class="bg-light text-center p-2 mb-0">
                            <a class="btn btn-success border-0 m-0 p-0 px-3 py-2" target="_blank" href="${targetList[i].url}">
                                <i class="fa-solid fa-eye"></i>
                                Visit
                            </a>
                        </div>
                    </div>
                    <div class="col-3">
                        <div class="bg-light text-center p-2 mb-0">
                            <a class="btn btn-danger border-0 m-0 p-0 px-2 py-2" target="_blank" onclick="DeleteSite(${i})">
                                <i class="fa-solid fa-trash"></i>
                                Delete
                            </a>
                        </div>
                    </div>
                </div>
        `
    }
    document.getElementById("sites").innerHTML = cartona;
}

function DeleteSite(index) {

    siteList.splice(index, 1);

    localStorage.setItem("siteList", JSON.stringify(siteList));

    displaySites(siteList);

}