
function smoothSliderScroll(slideBar, moveAmount) {
    const start = slideBar.scrollLeft;
    const duration = 500;
    let startTime = null;

    function animate(currentTime) {
        if (!startTime) {
            startTime = currentTime;
        }

        const timePassed = currentTime - startTime;
        const progress = Math.min(timePassed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);

        slideBar.scrollLeft = start + moveAmount * ease;

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}

document.querySelectorAll('.itemSlideLeftButton').forEach(button => {
    button.addEventListener('click', () => {
        const slideBar = button.parentElement.querySelector('.itemSlide');
        smoothSliderScroll(slideBar, -slideBar.clientWidth * 0.5);
    });
});

document.querySelectorAll('.itemSlideRightButton').forEach(button => {
    button.addEventListener('click', () => {
        const slideBar = button.parentElement.querySelector('.itemSlide');
        smoothSliderScroll(slideBar, slideBar.clientWidth * 0.5);
    });
});



const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const category = entry.target.dataset.category;
            const offset = entry.target.parentElement.children.length;
            fetch(`products-by-category?category=${category}&offset=${offset}`, {
                method: 'GET'
            })

                .then(res => {
                    if (!res.ok) {
                        throw new Error('Could not load products')
                    }
                    return res.json()
                })
                .then(data => {
                    if (data.length === 0) {
                        observer.unobserve(entry.target)
                        return
                    }
                    // let category = data[0].category
                    let productSlide = document.querySelector(`.${category}-Slide`)
                    if (!productSlide) {
                        observer.unobserve(entry.target)
                        return
                    }
                    observer.unobserve(entry.target)

                    data.forEach(product => {
                        let item = document.createElement('div');
                        item.classList.add('item');
                        item.dataset.category = category;

                        let imgDiv = document.createElement('div');
                        imgDiv.classList.add('itemImg');
                        let imgTag = document.createElement('img');
                        imgTag.src = product.img;
                        imgDiv.appendChild(imgTag);
                        item.appendChild(imgDiv);

                        let productDetailsDiv = document.createElement('div')
                        productDetailsDiv.classList.add('itemDetails')

                        let nameDiv = document.createElement('div');
                        nameDiv.classList.add('itemName');
                        let nameTag = document.createElement('p');
                        nameTag.textContent = product.name;
                        nameDiv.appendChild(nameTag);
                        productDetailsDiv.appendChild(nameDiv);

                        let descDiv = document.createElement('div');
                        descDiv.classList.add('itemDesc');
                        let descTag = document.createElement('p');
                        descTag.textContent = product.desc;
                        descDiv.appendChild(descTag);
                        productDetailsDiv.appendChild(descDiv);

                        item.appendChild(productDetailsDiv)

                        let priceDiv = document.createElement('div');
                        priceDiv.classList.add('itemPrice');
                        let priceTag = document.createElement('p');
                        priceTag.textContent = product.price;
                        priceDiv.appendChild(priceTag);
                        item.appendChild(priceDiv);

                        let addToCartButton = document.createElement('button');
                        addToCartButton.classList.add('addToCartButton');
                        addToCartButton.textContent = 'Add To Cart';
                        addToCartButton.addEventListener('click', addToCartButtonValueStoreFunction)
                        item.appendChild(addToCartButton);

                        item.addEventListener('click', e => {
                            window.location.href = `/product-page/${product.pk}`;
                        })

                        item.dataset.pk = product.pk
                        productSlide.appendChild(item);

                    })
                    if (productSlide.lastElementChild) {
                        observer.observe(productSlide.lastElementChild)
                    }
                })
                .catch(error => {
                    observer.unobserve(entry.target)
                })
        }
    })

}, {})



const product_slides = document.querySelectorAll('.itemSlide')
const last_products = []
product_slides.forEach(slide => {
    last_products.push(slide.lastElementChild);
})

last_products.forEach(last_product => {
    if (last_product) {
        observer.observe(last_product)
    }
})



let items = document.querySelectorAll('.item')
items.forEach(item => {
    let item_pk = item.dataset.pk
    item.addEventListener('click', e => {
        window.location.href = `/product-page/${item_pk}`;
    })
})



// function addToCartButtonValueStoreFunction(e) {
//     e.stopPropagation()
//     const category = e.target.parentElement.dataset.category
//     const pk = e.target.parentElement.dataset.pk
//     const img = e.target.parentElement.querySelector('.itemImg img').src
//     const cartItem = {
//         'name': e.target.parentElement.querySelector('.itemName p').innerText,
//         'category': category,
//         'quantity': 1,
//         'price': e.target.parentElement.querySelector('.itemPrice p').innerText,
//         'pk': pk,
//         'img': img
//     }
//     const data = localStorage.getItem('cartItems') || '{}';
//     const cartItems = JSON.parse(data)
//     if (Object.values(cartItems).length === 0){
//         showFirstItemAddedPopUp()
//     }
//     if (cartItems) {
//         if (cartItems[pk]) {
//             cartItems[pk].quantity = cartItems[pk].quantity + 1
//             localStorage.setItem('cartItems', JSON.stringify(cartItems))
//         }
//         else {
//             cartItems[pk] = cartItem
//             localStorage.setItem('cartItems', JSON.stringify(cartItems))
//         }
//     }
//     else {
//         cartItems[pk] = cartItem
//         localStorage.setItem('cartItems', JSON.stringify(cartItems))
//     }
//     let totalItems = 0
//     if (cartItems) {
//         Object.values(cartItems).forEach(element => {
//             totalItems = totalItems + element.quantity
//         });
//         document.querySelector('.cartItems').innerText = `Cart: ${totalItems}`
//     }
// }



let submitButtons = document.querySelectorAll('.addToCartButton')
submitButtons.forEach(button => {
    button.addEventListener('click', addToCartButtonValueStoreFunction)
})
