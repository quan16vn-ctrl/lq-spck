const createForm = document.getElementById("create-form");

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
        .add(newProduct)
        .then((docRef) => {
            console.log("Document written with ID: ", docRef.id);
            Swal.fire({
                icon: "success",
                title: "Product Added",
                text: "Your product has been added successfully.",
            }).then(() => {
                createForm.reset();
            });
        })
        .catch((error) => {
            console.error("Error adding document: ", error);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "There was an error adding your product. Please try again.",
            });
        });

    // console.log(data);
    // // lấy danh sách sản phẩm hiện có từ localStorage, nếu chưa có thì tạo một mảng rỗng
    // const products = JSON.parse(localStorage.getItem("products")) || [];

    // // tạo một đối tượng sản phẩm mới với dữ liệu từ form, và gán một id duy nhất (ở đây sử dụng timestamp)
    // const newProduct = {
    //     id: Date.now(),
    //     name: data.name,
    //     intro: data.intro,
    //     price: parseFloat(data.price),
    //     image: data.image,
    //     rarity: data.rarity,
    // };

    // // thêm sản phẩm mới vào mảng sản phẩm và lưu lại vào localStorage
    // products.push(newProduct);

    // // lưu mảng sản phẩm đã cập nhật vào localStorage dưới dạng chuỗi JSON
    // localStorage.setItem("products", JSON.stringify(products));

    // // hiển thị thông báo thành công
    // Swal.fire({
    //     icon: "success",
    //     title: "Thành công!",
    //     text: "Sản phẩm đã được tạo thành công.",
    // });
    // createForm.reset(); // reset form sau khi tạo sản phẩm
});
