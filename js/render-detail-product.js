const renderProductDetails = (product) => {
    document.getElementById("name").innerText = product.name;
    document.getElementById("intro").innerText = product.intro;
    document.getElementById("rarity1").innerText = product.rarity;
    document.getElementById("rarity2").innerText = product.rarity;
    document.getElementById("price").innerText =
        product?.price?.toLocaleString() || 200000;
    document.getElementById("image").src = product.image;
};

const slug = window.location.search.slice(1);

const db = firebase.firestore();
// tham chiếu đến tài liệu sản phẩm cụ thể trong Firestore
const productRef = db.collection("products").doc(slug);

productRef
    .get()
    .then((doc) => {
        if (doc.exists) {
            const product = doc.data();
            renderProductDetails(product);
            const editButton = document.getElementById("edit-btn");
            editButton.href = `./edit-charactor.html?${doc.id}`;
        } else {
            console.error("No such document!");
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Product not found.",
            }).then(() => {
                window.location.href = "/html/dashboard-crud.html";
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

const deleteButton = document.getElementById("delete-btn");

function deleteProduct(productId) {
    Swal.fire({
        title: "Are you sure?",
        text: "Do you want to delete this product?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
    }).then((result) => {
        if (result.isConfirmed) {
            db.collection("products")
                .doc(slug)
                .delete()
                .then(() => {
                    Swal.fire(
                        "Deleted!",
                        "The product has been deleted.",
                        "success",
                    ).then(() => {
                        window.location.href = "/index.html";
                    });
                })
                .catch((error) => {
                    console.error("Error deleting product: ", error);
                    Swal.fire(
                        "Error!",
                        "There was an error deleting the product. Please try again.",
                        "error",
                    );
                });
        }
    });
}

deleteButton.addEventListener("click", () => {
    deleteProduct(slug);
});
