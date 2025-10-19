document.getElementById("bookmarkForm").addEventListener("submit", saveBookmark);

function saveBookmark(e) {
  e.preventDefault();

  var siteName = document.getElementById("siteName").value;
  var siteURL = document.getElementById("siteURL").value;

  if (!siteName || !siteURL) {
    alert("Please fill in both fields");
    return;
  }

  var bookmark = {
    name: siteName,
    url: siteURL
  };

  if (localStorage.getItem("bookmarks") === null) {
    var bookmarks = [];
    bookmarks.push(bookmark);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  } else {
    var bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
    bookmarks.push(bookmark);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }

  document.getElementById("bookmarkForm").reset();
  fetchBookmarks();
}

function deleteBookmark(url) {
  var bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
  bookmarks = bookmarks.filter(bookmark => bookmark.url !== url);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  fetchBookmarks();
}

function fetchBookmarks() {
  var bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
  var bookmarksResults = document.getElementById("bookmarkList");

  bookmarksResults.innerHTML = "";

  if (bookmarks) {
    bookmarks.forEach((bookmark, index) => {
      var name = bookmark.name;
      var url = bookmark.url;

      bookmarksResults.innerHTML += `
        <tr>
          <td>${index + 1}</td>
          <td>${name}</td>
          <td><a class="btn btn-success" href="${url}" target="_blank">Visit</a></td>
          <td><button class="btn btn-danger" onclick="deleteBookmark('${url}')">Delete</button></td>
        </tr>
      `;
    });
  }
}

document.addEventListener("DOMContentLoaded", fetchBookmarks);
