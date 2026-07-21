const slug = window.location.search.slice(1);
const db = firebase.firestore();
// tham chiếu đến tài liệu sản phẩm cụ thể trong Firestore
const productRef = db.collection("products").doc(slug);
const createForm = document.getElementById("create-form");

// lấy dữ liệu sản phẩm và điền vào form
productRef
    .get()
    .then((doc) => {
        if (doc.exists) {
            const product = doc.data();
            console.log(product);
            document.querySelector('input[name="name"]').value = product.name;
            document.querySelector('input[name="price"]').value = product.price;
            document.querySelector('textarea[name="intro"]').textContent =
                product.intro;
            document.querySelector('textarea[name="image"]').textContent =
                product.image;
            // document.querySelector('input[name="varity"]').checked =
            // product.varity;
        } else {
            console.error("No such document!");
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Product not found.",
            }).then(() => {
                window.location.href = "/index.html";
            });
        }
    })
    .catch((error) => {
        console.error("Error getting document: ", error);
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "There was an error fetching the product data. Please try again.",
        }).then(() => {
            window.location.href = "/index.html";
        });
    });

function validate(nameSelector, message) {
    Swal.fire({
        icon: "error",
        title: `${message} Required`,
        text: `Please enter your ${message.toLowerCase()}.`,
        willClose: () => {
            document.querySelector(`input[name="${nameSelector}"]`).focus();
        },
    });
    return;
}

createForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // lấy dữ liệu từ form dựa trên trường name của các input
    const formData = new FormData(createForm);
    const name = formData.get("name").trim();
    const intro = formData.get("intro").trim();
    const price = formData.get("price").trim();
    const rarity = formData.get("rarity").trim();
    const image = formData.get("image").trim();

    if (name === "") {
        validate("name", "Product Name");
        return;
    }

    if (isNaN(price) || price <= 0) {
        validate("price", "Valid Price");
        return;
    }

    if (intro === "") {
        validate("intro", "Introduction");
        return;
    }

    if (rarity === "") {
        validate("rarity", "Rarity");
        return;
    }

    if (image === "") {
        validate("image", "Image URL");
        return;
    }

    const newProduct = {
        id: Date.now(),
        name: name,
        intro: intro,
        price: price,
        image: image,
        rarity: rarity,
    };

    console.log(newProduct);
    const db = firebase.firestore();

    Swal.fire({
        title: "Adding Product...",
        text: "Please wait while we add your product.",
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        },
    });
    // Add a new document with a generated id.
    db.collection("products")
        .doc(slug)
        .update(newProduct)
        .then(() => {
            console.log("Document written with ID: ", slug);
            Swal.fire({
                icon: "success",
                title: "Product updated",
                text: "Your product has been updated successfully.",
            }).then(() => {
                createForm.reset();
                window.location.href = "/index.html";
            });
        })
        .catch((error) => {
            console.error("Error adding document: ", error);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "There was an error updating your product. Please try again.",
            });
        });
});
