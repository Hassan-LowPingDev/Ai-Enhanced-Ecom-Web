const assistantForm = document.querySelector('.assistantForm')
const descriptionInput = document.querySelector('#product-description')
const assistantStatus = document.querySelector('.assistantStatus')
const productList = document.querySelector('.assistantProductList')
const assistantSubmitButton = document.querySelector('.assistantSubmitButton')
const exampleButtons = document.querySelectorAll('.descriptionExample')

exampleButtons.forEach(button => {
    button.addEventListener('click', e => {
        descriptionInput.value = e.target.dataset.text
        descriptionInput.focus()
    })
})

function renderAssistantProducts(products) {
    productList.innerHTML = ''

    products.forEach(product => {
        const productId = product.pk || product.id || ''

        const item = document.createElement('div')
        item.classList.add('assistantProductCard', 'item')
        item.dataset.pk = productId
        item.dataset.category = product.category || ''

        const imgDiv = document.createElement('div')
        imgDiv.classList.add('itemImg')
        const imgTag = document.createElement('img')
        imgTag.src = product.img || product.image || ''
        imgTag.alt = product.name || 'Product image'
        imgDiv.appendChild(imgTag)
        item.appendChild(imgDiv)

        const detailsDiv = document.createElement('div')
        detailsDiv.classList.add('itemDetails')

        const nameDiv = document.createElement('div')
        nameDiv.classList.add('itemName')
        const nameTag = document.createElement('p')
        nameTag.innerText = product.name || 'Product'
        nameDiv.appendChild(nameTag)
        detailsDiv.appendChild(nameDiv)

        const descDiv = document.createElement('div')
        descDiv.classList.add('itemDesc')
        const descTag = document.createElement('p')
        descTag.innerText = product.desc || product.description || ''
        descDiv.appendChild(descTag)
        detailsDiv.appendChild(descDiv)

        item.appendChild(detailsDiv)

        const priceDiv = document.createElement('div')
        priceDiv.classList.add('itemPrice')
        const priceTag = document.createElement('p')
        priceTag.innerText = product.price || ''
        priceDiv.appendChild(priceTag)

        const addToCartButton = document.createElement('button')
        addToCartButton.classList.add('addToCartButton')
        addToCartButton.type = 'button'
        addToCartButton.innerText = 'Add To Cart'
        if (typeof addToCartButtonValueStoreFunction === 'function' && productId) {
            addToCartButton.addEventListener('click', addToCartButtonValueStoreFunction)
        }
        priceDiv.appendChild(addToCartButton)
        item.appendChild(priceDiv)

        if (productId) {
            item.addEventListener('click', e => {
                window.location.href = `/product-page/${productId}`
            })
        }

        productList.appendChild(item)
    })
}

if (assistantForm) {
    assistantForm.addEventListener('submit', async e => {
        e.preventDefault()

        const description = descriptionInput.value.trim()
        if (!description) {
            assistantStatus.innerText = 'Please describe the product you want.'
            descriptionInput.focus()
            return
        }

        assistantStatus.innerText = 'Searching for matches...'
        assistantSubmitButton.disabled = true
        productList.innerHTML = '<div class="assistantEmptyState">Looking for products...</div>'

        try {
            const csrfInput = assistantForm.querySelector('[name=csrfmiddlewaretoken]')
            const response = await fetch(assistantForm.dataset.requestUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': csrfInput ? csrfInput.value : ''
                },
                body: JSON.stringify({
                    'product-description': description
                })
            })

            const data = await response.json()
            if (!response.ok) {
                assistantStatus.innerText = data.message || 'Could not get product matches.'
                productList.innerHTML = ''
                return
            }

            const products = data.products || data.results || []
            if (products.length === 0) {
                assistantStatus.innerText = data.message || 'No products found.'
                productList.innerHTML = '<div class="assistantEmptyState">No matching products yet.</div>'
                return
            }

            assistantStatus.innerText = `${products.length} product${products.length === 1 ? '' : 's'} found`
            renderAssistantProducts(products)
        }
        catch (error) {
            assistantStatus.innerText = 'Backend endpoint is not ready yet.'
            productList.innerHTML = '<div class="assistantEmptyState">Connect the backend POST endpoint to show products here.</div>'
        }
        finally {
            assistantSubmitButton.disabled = false
        }
    })
}
