
const blogContainer = document.getElementById("blogContainer");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

let blogs = [];
let selectedCategory = "All";

// Load blog data
async function loadBlogs() {

    try {

        const response = await fetch("blogs.json");

        if (!response.ok) {
            throw new Error("Unable to load blogs");
        }

        blogs = await response.json();

        displayBlogs(blogs);

    } catch (error) {

        blogContainer.textContent = "Unable to load blogs.";

        console.error(error);

    }

}

// Display blog cards
function displayBlogs(blogList) {

    blogContainer.innerHTML = "";

    if (blogList.length === 0) {

        blogContainer.innerHTML = "<p>No blogs found.</p>";
        return;

    }

    blogList.forEach(blog => {

        const card = document.createElement("div");
        card.className = "blog-card";

        const image = document.createElement("img");
        image.src = blog.image;
        image.alt = blog.title;
        image.loading = "lazy";

        const content = document.createElement("div");
        content.className = "blog-content";

        const category = document.createElement("span");
        category.className = "category";
        category.textContent = blog.category;

        const title = document.createElement("h3");
        title.textContent = blog.title;

        const description = document.createElement("p");
        description.textContent = blog.description;

        const button = document.createElement("a");
        button.href = `blog.html?id=${blog.id}`;
        button.className = "read-more";
        button.textContent = "Read More";

        content.append(
            category,
            title,
            description,
            button
        );

        card.append(image, content);

        blogContainer.appendChild(card);

    });

}

// Search and category filtering
function filterBlogs() {

    const searchText = searchInput.value.toLowerCase();

    const filteredBlogs = blogs.filter(blog => {

        const matchesSearch =
            blog.title.toLowerCase().includes(searchText) ||
            blog.category.toLowerCase().includes(searchText) ||
            blog.author.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            blog.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayBlogs(filteredBlogs);

}

// Search event
searchInput.addEventListener("input", filterBlogs);

// Category filter events
filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        selectedCategory = this.dataset.category;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        filterBlogs();

    });

});

// Start application
loadBlogs();
