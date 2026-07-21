// dưới đây là phần chính của code hiển thị món ăn trên trang chủ
// lây ra id của thẻ chứa các món ăn
const foodContainer = document.getElementById("product-container");

const db = firebase.firestore();

// duyệt qua từng món ăn và tạo thẻ HTML tương ứng
let html = ``;

db.collection("products")
    .get()
    .then((querySnapshot) => {
        querySnapshot.forEach((doc) => {
            const item = doc.data();
            const itemId = doc.id;
            html += `  <div
                            class="group bg-surface-container-low rounded-xl overflow-hidden border border-white/5 glow-hover transition-all duration-500 relative"
                        >
                          <div
                                class="absolute top-4 right-4 z-10 bg-tertiary-container text-on-tertiary px-3 py-1 rounded-full text-xs font-bold font-headline"
                            >
                                ${item.rarity.toUpperCase()}
                            </div>
                            <div class="h-64 overflow-hidden relative">
                                <img
                                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    data-alt="Swirling energy vortex of deep blue and purple nebula, cosmic digital art."
                                    src="${item.image}"
                                />
                                <a href="detail.html?${itemId}">
                                    <div
                                        class="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"
                                    ></div>
                                </a>
                            </div>
                            <div class="p-6">
                                <h3
                                    class="text-xl font-headline font-bold text-white mb-2"
                                >
                                    <a href="detail.html?${itemId}">${item.name}</a>
                                </h3>
                                <div class="flex gap-2 mb-4">
                                    <span
                                        class="text-[10px] bg-white/10 px-2 py-0.5 rounded text-on-surface-variant"
                                        >MAX GOLD</span
                                    >
                                    <span
                                        class="text-[10px] bg-white/10 px-2 py-0.5 rounded text-on-surface-variant"
                                        >180 SKINS</span
                                    >
                                </div>
                                <div class="flex justify-between items-center">
                                    <span
                                        class="text-2xl font-black text-primary"
                                        >${item?.price?.toLocaleString() || 200000}đ</span
                                    >
                                    <button
                                        class="p-2 bg-secondary text-on-secondary rounded-lg"
                                    >
                                        <a href="cart.html">
                                            <span
                                                class="material-symbols-outlined"
                                                >shopping_cart</span
                                            >
                                        </a>
                                    </button>
                                </div>
                            </div>
                        </div>`;
        });
        foodContainer.innerHTML = html;
    })
    .catch((error) => {
        console.error("Error fetching products: ", error);
    });
