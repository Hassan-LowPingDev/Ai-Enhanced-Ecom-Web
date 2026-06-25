function callback(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            let section = document.querySelector('.relatedProduct')
            const category = section.dataset.category
            const offset = section.childElementCount
            fetch(`/products-by-category?category=${category}&offset=${offset}`, {
                method: 'GET'
            })

                .then(res => res.json())
                .then(data => {
                    data.forEach(product => {
                        let item = document.createElement('div');
                        item.classList.add('item');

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
                        item.dataset.category = product.category
                        section.appendChild(item);
                    })
                    const lastElement = section.lastElementChild
                    observer.unobserve(section)
                    observer.observe(lastElement)
                })
        }
    }
    )
}

const observer = new IntersectionObserver(callback, {})
let section = document.querySelector('.relatedProduct')
observer.observe(section)



let items = document.querySelectorAll('.relatedProduct .item')
items.forEach(item => {
    let item_pk = item.dataset.pk
    item.addEventListener('click', e => {
        window.location.href = `/product-page/${item_pk}`;
    })
})



let submitButton = document.querySelector('.addToCartButton')
    submitButton.addEventListener('click', addToCartButtonValueStoreFunction)
