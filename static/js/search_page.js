let searchedProductsSection = document.querySelector('.searchedProducts')

function callback(entries, observer) {
    entries.forEach(async entry => {
        if (entry.isIntersecting) {
            let section = document.querySelector('.searchedProducts')
            let offset = section.childElementCount
            let data = await fetch(`/get-more-searched-products?limit=7&offset=${offset}&keywords=${encodeURIComponent(section.dataset.keywords)}`)
            let response = await data.json()
            let products = response.results;
            products.forEach(product => {
                let item = document.createElement('div');
                item.classList.add('item');
                item.dataset.category = product.category;

                let imgDiv = document.createElement('div');
                imgDiv.classList.add('itemImg');
                let imgTag = document.createElement('img');
                imgTag.src = product.img;
                imgTag.alt = product.name;
                imgDiv.appendChild(imgTag);
                item.appendChild(imgDiv);

                let productDetailsDiv = document.createElement('div')
                productDetailsDiv.classList.add('itemDetails')

                let nameDiv = document.createElement('div');
                nameDiv.classList.add('itemName');
                let nameTag = document.createElement('p');
                nameTag.textContent = product.name;
                nameDiv.appendChild(nameTag);
                productDetailsDiv.appendChild(nameDiv)

                let descDiv = document.createElement('div');
                descDiv.classList.add('itemDesc');
                let descTag = document.createElement('p');
                descTag.textContent = product.desc;
                descDiv.appendChild(descTag);
                productDetailsDiv.appendChild(descDiv)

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
                section.appendChild(item)
            })
            if (products.length < 7) {
                let noMoreProductsLineDiv = document.createElement('div')
                noMoreProductsLineDiv.classList.add('noMoreProductsLineDiv')
                noMoreProductsLineDiv.innerText = 'no more related products !'
                section.appendChild(noMoreProductsLineDiv)
                observer.unobserve(entry.target)
            }
            else {
                observer.unobserve(entry.target)
                observer.observe(section.lastElementChild)
            }
        }
    });
}


let observer = new IntersectionObserver(callback, {})
let lastItem = searchedProductsSection.lastElementChild
observer.observe(lastItem)


let products = document.querySelectorAll('.searchedProducts .item')
products.forEach(product => {
    product.addEventListener('click', e => window.location.href = `/product-page/${product.pk}`)
})

let submitButtons = document.querySelectorAll('.searchedProducts .addToCartButton')
submitButtons.forEach(button => {
    button.addEventListener('click', addToCartButtonValueStoreFunction)
})
