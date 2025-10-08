class Blog {
    constructor(image, title, body, author) {
        this.image = image;  
        this.title = title;
        this.body = body;
        this.author = author;
        this.date = new Date().toLocaleDateString();
    }
}
class BlogSite {
    constructor() {
        this.form = document.querySelector(".form");
        this.form.addEventListener("submit", (e) => this.submitForm(e));
    }
    submitForm(e) {
        e.preventDefault();

        let imageInput = document.getElementById("image");
        let title = document.getElementById("title").value;
        let body = document.getElementById("body").value;
        let author = document.getElementById("author").value;
    
        if (!imageInput.files[0] ||  title==="" ||  body==="" || author==="") {
            alert("Please fill all");
            return;
        }

        let reader = new FileReader();
        reader.onload = function() {
            let blog = new Blog(reader.result, title, body, author);
            let blogs = localStorage.getItem("blogs");
            if (blogs) {
                blogs = JSON.parse(blogs);
            } else {
                blogs = [];
            }

            blogs.push(blog);
            localStorage.setItem("blogs", JSON.stringify(blogs));
            window.location = "index.html";
        };

        reader.readAsDataURL(imageInput.files[0]);
    }
}
const myBlogSite = new BlogSite();