
const blogDetails = document.getElementById("blogDetails");

// Get blog ID from URL
const urlParams = new URLSearchParams(window.location.search);

const blogId = Number(urlParams.get("id"));

// Load selected blog
async function loadBlogDetails() {

    try {

        const response = await fetch("blogs.json");

        if (!response.ok) {
            throw new Error("Unable to load blog data");
        }

        const blogs = await response.json();

        // Find the selected blog
        const selectedBlog = blogs.find(
            blog => blog.id === blogId
        );

        if (!selectedBlog) {

            blogDetails.innerHTML = "<h2>Blog not found!</h2>";
            return;

        }

        displayBlog(selectedBlog);

    } catch (error) {

        blogDetails.textContent =
            "Unable to load the blog. Please try again.";

        console.error(error);

    }

}

// Display complete blog
function displayBlog(blog) {

    blogDetails.innerHTML = "";

    const backButton = document.createElement("a");
    backButton.href = "index.html#blogs";
    backButton.className = "back-btn";
    backButton.textContent = "← Back to Blogs";

    const title = document.createElement("h1");
    title.textContent = blog.title;

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = blog.category;

    const author = document.createElement("p");
    author.className = "blog-meta";
    author.textContent = `By ${blog.author} | ${blog.date}`;

    const image = document.createElement("img");
    image.src = blog.image;
    image.alt = blog.title;
    image.className = "detail-image";

    const content = document.createElement("p");
    content.className = "detail-content";
    content.textContent = blog.content;

    blogDetails.append(
        backButton,
        title,
        category,
        author,
        image,
        content
    );

}

// Start loading
loadBlogDetails();
