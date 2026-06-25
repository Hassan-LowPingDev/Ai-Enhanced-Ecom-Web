function showFirstItemAddedPopUp() {
    let firstItemAddedPopUp = document.createElement('div')
    firstItemAddedPopUp.classList.add('firstItemAddedPopUp')
    let firstItemAddedPopUpButton = document.createElement('button')
    firstItemAddedPopUpButton.innerText = 'X'
    firstItemAddedPopUpButton.addEventListener('click', e => {
        let popUp = document.querySelector('.firstItemAddedPopUp')
        popUp.classList.add('firstItemsPopUpOutAnimation')
        popUp.addEventListener('animationend', e => e.target.remove())
    })
    let p = document.createElement('p')
    p.innerText = 'First Item Added To Cart 🎉\nFor More Info Check Out Cart Button In Navbar !'
    firstItemAddedPopUp.appendChild(firstItemAddedPopUpButton)
    firstItemAddedPopUp.appendChild(p)
    document.body.appendChild(firstItemAddedPopUp)
    setTimeout(() => {
        let popUp = document.querySelector('.firstItemAddedPopUp')
        popUp.classList.add('firstItemsPopUpOutAnimation')
        popUp.addEventListener('animationend', e => e.target.remove())
    }, 4000)
}




function showMessagePopUp(message) {
    let messagePopUp = document.createElement('div')
    messagePopUp.classList.add('messagePopUp')
    let messagePopUpButton = document.createElement('button')
    messagePopUpButton.innerText = 'X'
    messagePopUpButton.addEventListener('click', e => {
        let popUp = document.querySelector('.messagePopUp')
        popUp.classList.add('messagePopUpAnimation')
        popUp.addEventListener('animationend', e => e.target.remove())
    })
    let p = document.createElement('p')
    p.innerText = message
    messagePopUp.appendChild(messagePopUpButton)
    messagePopUp.appendChild(p)
    document.body.appendChild(messagePopUp)
    setTimeout(() => {
        let popUp = document.querySelector('.messagePopUp')
        popUp.classList.add('messagePopUpAnimation')
        popUp.addEventListener('animationend', e => e.target.remove())
    }, 4000)
}




function cartItemsButtonShowingItemsFunction(e) {
    let totalItems = 0
    let date = localStorage.getItem('cartItems') || '{}';
    let cartItems = JSON.parse(date)
    if (cartItems) {
        Object.values(cartItems).forEach(element => {
            totalItems = totalItems + element.quantity
        });
        document.querySelector('.cartItems').innerText = `Cart: ${totalItems}`
    }
}




window.addEventListener('load', cartItemsButtonShowingItemsFunction)




function submitButtonHoverIn(e) {
    const existingHoverCart = cartItemsButton.querySelector('.divHoverCart')
    if (existingHoverCart) {
        existingHoverCart.remove()
    }

    const divHoverCart = document.createElement('div')
    divHoverCart.classList.add('divHoverCart')

    const hoverCartBody = document.createElement('div')
    hoverCartBody.classList.add('hoverCartBody')
    divHoverCart.appendChild(hoverCartBody)

    const cartHeading = document.createElement('div')
    cartHeading.classList.add('cartHeading')

    const divNameHeading = document.createElement('div')
    divNameHeading.classList.add('divNameHeading')
    divNameHeading.innerText = 'name'
    cartHeading.appendChild(divNameHeading)

    const divQuantityHeading = document.createElement('div')
    divQuantityHeading.classList.add('divQuantityHeading')
    divQuantityHeading.innerText = 'quantity'
    cartHeading.appendChild(divQuantityHeading)

    const div1xPriceHeading = document.createElement('div')
    div1xPriceHeading.classList.add('div1xPriceHeading')
    div1xPriceHeading.innerText = '1x Price'
    cartHeading.appendChild(div1xPriceHeading)

    const divQtnPriceHeading = document.createElement('div')
    divQtnPriceHeading.classList.add('divQtnPriceHeading')
    divQtnPriceHeading.innerText = 'Qtn Price'
    cartHeading.appendChild(divQtnPriceHeading)

    const data = localStorage.getItem('cartItems')
    const cartItems = JSON.parse(data || '{}')
    const cartItemValues = Object.values(cartItems)

    if (cartItemValues.length === 0) {
        const emptyCartText = document.createElement('div')
        emptyCartText.classList.add('emptyCartText')
        emptyCartText.innerText = 'Your cart is empty.'
        hoverCartBody.appendChild(emptyCartText)
    }

    if (cartItemValues.length > 0) {
        hoverCartBody.appendChild(cartHeading)
    }

    cartItemValues.forEach(value => {

        const divCartItem = document.createElement('div')
        divCartItem.classList.add('divCartItem')

        const divName = document.createElement('div')
        divName.classList.add('divName')
        divName.innerText = value.name
        divCartItem.appendChild(divName)

        const divQuantity = document.createElement('div')
        divQuantity.classList.add('divQuantity')
        divQuantity.innerText = value.quantity
        divCartItem.appendChild(divQuantity)

        const div1xPrice = document.createElement('div')
        div1xPrice.classList.add('div1xPrice')
        div1xPrice.innerText = value.price
        divCartItem.appendChild(div1xPrice)

        const divQtnPrice = document.createElement('div')
        divQtnPrice.classList.add('divQtnPrice')
        const qtnPrice = (Number(value.quantity) || 0) * (Number(value.price) || 0)
        divQtnPrice.innerText = qtnPrice.toFixed(2)
        divCartItem.appendChild(divQtnPrice)

        const removeItemButton = document.createElement('button')
        removeItemButton.innerText = 'X'
        removeItemButton.classList.add('removeItemButton')
        removeItemButton.addEventListener('click', (e) => {
            let itemId = e.target.parentElement.dataset.itemId;
            let data = localStorage.getItem('cartItems');
            let cartData = JSON.parse(data)
            delete cartData[itemId]
            localStorage.setItem('cartItems', JSON.stringify(cartData))
            location.reload()
        })
        divCartItem.appendChild(removeItemButton)
        divCartItem.dataset.itemId = value.pk

        hoverCartBody.appendChild(divCartItem)
    })

    if (cartItemValues.length > 0) {
        const cartActionButtons = document.createElement('div')
        cartActionButtons.classList.add('cartActionButtons')

        const emptyCartButton = document.createElement('button')
        emptyCartButton.innerText = 'Empty Cart';
        emptyCartButton.classList.add('emptyCartButton')
        emptyCartButton.addEventListener('click', (e) => {
            localStorage.removeItem('cartItems')
            location.reload()
        })

        const goToCartButton = document.createElement('button')
        goToCartButton.innerText = 'Go To Cart'
        goToCartButton.classList.add('goToCartButton')
        goToCartButton.addEventListener('click', (e) => window.location.href = '/cart-page')

        cartActionButtons.appendChild(goToCartButton)
        cartActionButtons.appendChild(emptyCartButton)
        divHoverCart.appendChild(cartActionButtons)
    }

    cartItemsButton.appendChild(divHoverCart)
}



function submitButtonHoverOut(e) {
    const hoverCart = cartItemsButton.querySelector('.divHoverCart')
    if (!hoverCart) {
        return
    }
    setTimeout(() => {
        if (!hoverCart.matches(':hover')) {
            hoverCart.classList.add('divHoverCartClosing')
            hoverCart.addEventListener('animationend', () => {
                hoverCart.remove()
            }, { once: true })
        }
    }, 300)
}



function addToCartButtonValueStoreFunction(e) {
    e.stopPropagation()
    const category = e.target.parentElement.dataset.category
    const pk = e.target.parentElement.dataset.pk
    const img = e.target.parentElement.querySelector('.itemImg img').src
    const cartItem = {
        'name': e.target.parentElement.querySelector('.itemName p').innerText,
        'category': category,
        'quantity': 1,
        'price': e.target.parentElement.querySelector('.itemPrice p').innerText,
        'pk': pk,
        'img': img
    }
    const data = localStorage.getItem('cartItems') || '{}';
    const cartItems = JSON.parse(data)
    if (Object.values(cartItems).length === 0){
        showFirstItemAddedPopUp()
    }
    if (cartItems) {
        if (cartItems[pk]) {
            cartItems[pk].quantity = cartItems[pk].quantity + 1
            localStorage.setItem('cartItems', JSON.stringify(cartItems))
        }
        else {
            cartItems[pk] = cartItem
            localStorage.setItem('cartItems', JSON.stringify(cartItems))
        }
    }
    else {
        cartItems[pk] = cartItem
        localStorage.setItem('cartItems', JSON.stringify(cartItems))
    }
    let totalItems = 0
    if (cartItems) {
        Object.values(cartItems).forEach(element => {
            totalItems = totalItems + element.quantity
        });
        document.querySelector('.cartItems').innerText = `Cart: ${totalItems}`
    }
}




const cartItemsButton = document.querySelector('.cartItems')
if (cartItemsButton) {
    cartItemsButton.addEventListener('mouseenter', submitButtonHoverIn)
    cartItemsButton.addEventListener('mouseleave', submitButtonHoverOut)
}


const signInButton = document.querySelector('.signIn')
if (signInButton) {
    signInButton.addEventListener('click', e => {
        window.location.href = '/login-page'
    })
}


const viewProfileButton = document.querySelector('.viewProfile')
if (viewProfileButton) {
    viewProfileButton.addEventListener('click', e => window.location.href = '/user-profile-page')
}

const aiAssistantButton = document.querySelector('.aiAssistantNav')
if (aiAssistantButton) {
    aiAssistantButton.addEventListener('click', e => window.location.href = '/ai-shopping-assistant')
}


// const searchBarButton = document.querySelector('.searchBar button')
// searchBarButton.addEventListener('click', e => {
//     let searchBarInput = document.querySelector('.searchBar input')
//     let searchBarInputText = searchBarInput.value()
//     wind
// })


let homeButton = document.querySelector('.webName').addEventListener('click', e=> window.location.href = '/')
