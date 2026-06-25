let cartData = JSON.parse(localStorage.getItem('cartItems') || '{}')

if (Object.keys(cartData).length > 0) {
    let mainSection = document.querySelector('.mainSection');
    let mainHeading = document.createElement('div');
    mainHeading.classList.add('mainHeading')
    mainHeading.innerText = 'Shoping Cart';
    let cartSection = document.createElement('div')
    cartSection.classList.add('cartSection')
    let cartItemsDiv = document.createElement('div')
    cartItemsDiv.classList.add('cartItemsDiv')
    let cartPaymentDiv = document.createElement('div')
    cartPaymentDiv.classList.add('cartPaymentDiv')
    let cartItems = document.createElement('div')
    cartItems.classList.add('cartItems')
    let total_price = 0
    Object.entries(cartData).forEach(([Id, item]) => {
        let cartItem = document.createElement('div')
        cartItem.classList.add('cartItem')
        cartItem.dataset.itemId = Id

        let itemImgDiv = document.createElement('div')
        itemImgDiv.classList.add('itemImgDiv')

        let itemImg = document.createElement('img')
        itemImg.classList.add('itemImg')
        itemImg.src = item.img
        itemImgDiv.appendChild(itemImg)



        let itemDetails = document.createElement('div')
        itemDetails.classList.add('itemDetails')

        let itemName = document.createElement('div')
        itemName.classList.add('itemName')
        itemName.innerText = item.name
        itemDetails.appendChild(itemName)

        let itemPriceDetails = document.createElement('div')
        itemPriceDetails.classList.add('itemPriceDetails')

        let itemPrice = document.createElement('div')
        itemPrice.classList.add('itemDesc')
        itemPrice.innerText = `Price: ${item.price}`
        itemPriceDetails.appendChild(itemPrice)

        let itemQuantity = document.createElement('div')
        itemQuantity.classList.add('itemQuantity')
        let itemQuantityValue = document.createElement('div')
        itemQuantityValue.classList.add('itemQuantityValue')
        itemQuantityValue.innerText = `Quantity: ${item.quantity}`
        itemQuantity.appendChild(itemQuantityValue)
        let itemQuantityAddButton = document.createElement('button');
        itemQuantityAddButton.classList.add('itemQuantityAddButton')
        itemQuantityAddButton.innerText = '+';
        itemQuantityAddButton.addEventListener('click', e => {
            let itemId = e.target.parentElement.parentElement.parentElement.parentElement.dataset.itemId;
            let localStorageCartItems = JSON.parse(localStorage.getItem('cartItems') || '{}')
            let targetedItem = localStorageCartItems[String(itemId)]
            targetedItem.quantity += 1
            localStorageCartItems[String(itemId)] = targetedItem
            localStorage.setItem('cartItems', JSON.stringify(localStorageCartItems))
            e.target.parentElement.querySelector('.itemQuantityValue').innerText = `Quantity: ${targetedItem.quantity}`
            cartItemsButtonShowingItemsFunction()
            let total_price_element = document.querySelector('.totalPriceDiv')
            total_price = Number(total_price_element.dataset.totalPrice);
            total_price += Number(targetedItem.price)
            total_price_element.innerText = `Total Price: ${total_price}`
            total_price_element.dataset.totalPrice = total_price;

            let itemQtnPriceElement = e.target.parentElement.parentElement.querySelector('.itemQtnPrice')
            itemQtnPriceElement.innerText = `Qtn-Price: ${Number(targetedItem.quantity) * Number(targetedItem.price)}`
        })
        let itemQuantityMinusButton = document.createElement('button');
        itemQuantityMinusButton.classList.add('itemQuantityMinusButton')
        itemQuantityMinusButton.innerText = '-';
        itemQuantityMinusButton.addEventListener('click', e => {
            let itemId = e.target.parentElement.parentElement.parentElement.parentElement.dataset.itemId;
            let localStorageCartItems = JSON.parse(localStorage.getItem('cartItems') || '{}')
            let targetedItem = localStorageCartItems[String(itemId)]
            if (targetedItem.quantity > 1) {
                targetedItem.quantity -= 1
                localStorageCartItems[String(itemId)] = targetedItem
                localStorage.setItem('cartItems', JSON.stringify(localStorageCartItems))
                e.target.parentElement.querySelector('.itemQuantityValue').innerText = `Quantity: ${targetedItem.quantity}`
                cartItemsButtonShowingItemsFunction()
                let total_price_element = document.querySelector('.totalPriceDiv')
                total_price = Number(total_price_element.dataset.totalPrice);
                total_price -= targetedItem.price
                total_price_element.innerText = `Total Price: ${total_price}`
                total_price_element.dataset.totalPrice = total_price;

                let itemQtnPriceElement = e.target.parentElement.parentElement.querySelector('.itemQtnPrice')
                itemQtnPriceElement.innerText = `Qtn-Price: ${Number(targetedItem.quantity) * Number(targetedItem.price)}`
            }
            else {
                e.target.parentElement.parentElement.parentElement.parentElement.remove()
                delete localStorageCartItems[String(itemId)]
                localStorage.setItem('cartItems', JSON.stringify(localStorageCartItems))
                cartItemsButtonShowingItemsFunction()
                let total_price_element = document.querySelector('.totalPriceDiv')
                total_price = Number(total_price_element.dataset.totalPrice);
                total_price -= targetedItem.price
                total_price_element.innerText = `Total Price: ${total_price}`
                total_price_element.dataset.totalPrice = total_price;
            }

            if (Object.keys(localStorageCartItems).length === 0) {
                location.reload()
                let mainSection = document.querySelector('.mainSection');
                let emptyCartState = document.createElement('div')
                emptyCartState.classList.add('emptyCartState')

                let emptyCartLabel = document.createElement('div')
                emptyCartLabel.classList.add('emptyCartLabel')
                emptyCartLabel.innerText = 'Cart'

                let emptyCartInfo = document.createElement('div')
                emptyCartInfo.classList.add('emptyCartInfo')
                emptyCartInfo.innerText = 'Your cart has no items yet.'

                let emptyCartSubInfo = document.createElement('div')
                emptyCartSubInfo.classList.add('emptyCartSubInfo')
                emptyCartSubInfo.innerText = 'Add products from the home page and they will appear here.'

                let GoToHomeButton = document.createElement('button')
                GoToHomeButton.classList.add('GoToHomeButton')
                GoToHomeButton.innerText = 'Go To Home Page'
                GoToHomeButton.addEventListener('click', e => { window.location.href = "/" })

                emptyCartState.appendChild(emptyCartLabel)
                emptyCartState.appendChild(emptyCartInfo)
                emptyCartState.appendChild(emptyCartSubInfo)
                emptyCartState.appendChild(GoToHomeButton)
                mainSection.appendChild(emptyCartState)
            }
        })
        itemQuantity.appendChild(itemQuantityAddButton)
        itemQuantity.appendChild(itemQuantityMinusButton)
        itemPriceDetails.appendChild(itemQuantity)

        let itemQtnPrice = document.createElement('div')
        itemQtnPrice.classList.add('itemQtnPrice')
        itemQtnPrice.innerText = `Qtn-Price: ${Number(item.quantity) * Number(item.price)}`
        itemPriceDetails.appendChild(itemQtnPrice)

        total_price = total_price + Number(item.quantity) * Number(item.price)

        let itemRemoveButton = document.createElement('button')
        itemRemoveButton.classList.add('itemRemoveButton')
        itemRemoveButton.innerText = 'X';
        itemRemoveButton.addEventListener('click', e => {
            let itemId = e.target.parentElement.dataset.itemId;
            let localStorageCartItems = JSON.parse(localStorage.getItem('cartItems') || '{}')
            let targetedItem = localStorageCartItems[String(itemId)]
            delete localStorageCartItems[String(itemId)]
            localStorage.setItem('cartItems', JSON.stringify(localStorageCartItems))
            e.target.parentElement.remove()
            cartItemsButtonShowingItemsFunction()
            let total_price_element = document.querySelector('.totalPriceDiv')
            total_price = Number(total_price_element.dataset.totalPrice);
            total_price -= (Number(targetedItem.quantity) * Number(targetedItem.price))
            total_price_element.innerText = `Total Price: ${total_price}`
            total_price_element.dataset.totalPrice = total_price;

            if (Object.keys(localStorageCartItems).length === 0) {
                location.reload()
                let mainSection = document.querySelector('.mainSection');
                let emptyCartState = document.createElement('div')
                emptyCartState.classList.add('emptyCartState')

                let emptyCartLabel = document.createElement('div')
                emptyCartLabel.classList.add('emptyCartLabel')
                emptyCartLabel.innerText = 'Cart'

                let emptyCartInfo = document.createElement('div')
                emptyCartInfo.classList.add('emptyCartInfo')
                emptyCartInfo.innerText = 'Your cart has no items yet.'

                let emptyCartSubInfo = document.createElement('div')
                emptyCartSubInfo.classList.add('emptyCartSubInfo')
                emptyCartSubInfo.innerText = 'Add products from the home page and they will appear here.'

                let GoToHomeButton = document.createElement('button')
                GoToHomeButton.classList.add('GoToHomeButton')
                GoToHomeButton.innerText = 'Go To Home Page'
                GoToHomeButton.addEventListener('click', e => { window.location.href = "/" })

                emptyCartState.appendChild(emptyCartLabel)
                emptyCartState.appendChild(emptyCartInfo)
                emptyCartState.appendChild(emptyCartSubInfo)
                emptyCartState.appendChild(GoToHomeButton)
                mainSection.appendChild(emptyCartState)
            }
        })
        cartItem.appendChild(itemRemoveButton)
        itemDetails.appendChild(itemPriceDetails)
        cartItem.appendChild(itemImgDiv)
        cartItem.appendChild(itemDetails)
        cartItems.appendChild(cartItem)
    })

    let totalPriceDiv = document.createElement('div')
    totalPriceDiv.classList.add('totalPriceDiv')
    totalPriceDiv.dataset.totalPrice = total_price
    totalPriceDiv.innerText = `Total Price: ${total_price}`
    cartPaymentDiv.appendChild(totalPriceDiv)

    let confirmOrder = document.createElement('button')
    confirmOrder.classList.add('confirmOrder')
    confirmOrder.innerText = 'Confrim Order'
    cartPaymentDiv.appendChild(confirmOrder)

    cartItemsDiv.appendChild(cartItems)
    cartSection.appendChild(cartItemsDiv)
    cartSection.appendChild(cartPaymentDiv)
    mainSection.appendChild(mainHeading)
    mainSection.appendChild(cartSection)

}
else {
    let mainSection = document.querySelector('.mainSection');
    let emptyCartState = document.createElement('div')
    emptyCartState.classList.add('emptyCartState')

    let emptyCartLabel = document.createElement('div')
    emptyCartLabel.classList.add('emptyCartLabel')
    emptyCartLabel.innerText = 'Cart'

    let emptyCartInfo = document.createElement('div')
    emptyCartInfo.classList.add('emptyCartInfo')
    emptyCartInfo.innerText = 'Your cart has no items yet.'

    let emptyCartSubInfo = document.createElement('div')
    emptyCartSubInfo.classList.add('emptyCartSubInfo')
    emptyCartSubInfo.innerText = 'Add products from the home page and they will appear here.'

    let GoToHomeButton = document.createElement('button')
    GoToHomeButton.classList.add('GoToHomeButton')
    GoToHomeButton.innerText = 'Go To Home Page'
    GoToHomeButton.addEventListener('click', e => { window.location.href = "/" })

    emptyCartState.appendChild(emptyCartLabel)
    emptyCartState.appendChild(emptyCartInfo)
    emptyCartState.appendChild(emptyCartSubInfo)
    emptyCartState.appendChild(GoToHomeButton)
    mainSection.appendChild(emptyCartState)
}


async function purchaseButtonFunction(e) {
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '{}')
    let items = [];
    Object.values(cartItems).forEach(item => {
        let item_data = {
            'product': item.pk,
            'quantity': item.quantity
        }
        items.push(item_data)
    })
    let person_name = e.target.parentElement.querySelector('.nameInput').value.trim();
    let contact_number = e.target.parentElement.querySelector('.numberInput').value.trim();
    let address = e.target.parentElement.querySelector('.addressInput').value.trim();
    let debit_card_number = e.target.parentElement.querySelector('.debitCardNumberInput').value.trim();

    if (items.length === 0) {
        showMessagePopUp('Your cart is empty.')
        return
    }

    if (!person_name || !contact_number || !address || !debit_card_number) {
        showMessagePopUp('Please fill all order details.')
        return
    }


    const csrfToken = document.cookie
        .split('; ')
        .find(row => row.startsWith('csrftoken='))
        ?.split('=')[1];

    e.target.disabled = true

    let response
    try {
        response = await fetch('submit-order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': csrfToken
            },
            body: JSON.stringify({
                'person_name': person_name,
                'contact_number': contact_number,
                'address': address,
                'debit_card_number': debit_card_number,
                'items': items
            })
        })
    }
    catch (error) {
        showMessagePopUp('Order could not be submitted. Please try again.')
        e.target.disabled = false
        return
    }

    let responseData = {}
    try {
        responseData = await response.json()
    }
    catch (error) {
        responseData = {}
    }

    if (response.ok) {
        let mainSection = document.querySelector('.mainSection')
        mainSection.replaceChildren()
        let orderSubmittedDiv = document.createElement('div')
        orderSubmittedDiv.classList.add('orderSubmittedDiv')

        let orderSubmittedText = document.createElement('p')
        orderSubmittedText.innerText = 'Your Has Been Submitted, Wait For Your Delivery 🚚\n(Check Order Details In Your Profile)'
        orderSubmittedDiv.appendChild(orderSubmittedText)

        let goToHomeLink = document.createElement('a')
        goToHomeLink.href = '/'
        goToHomeLink.classList.add('goToHomeLink')
        goToHomeLink.innerText = 'Go To Home Page.'
        orderSubmittedDiv.appendChild(goToHomeLink)

        mainSection.appendChild(orderSubmittedDiv)
        localStorage.removeItem('cartItems')
    }

    else if (response.status === 401 || response.status === 403) {
        e.target.disabled = false
        let logInPopUp = document.createElement('div')
        logInPopUp.classList.add('logInPopUp')

        let logInRequiredText = document.createElement('div')
        logInRequiredText.classList.add('logInRequiredText')
        logInRequiredText.innerText = 'Log In Required For Order To Proceed'
        logInPopUp.appendChild(logInRequiredText)

        let emailInput = document.createElement('input')
        emailInput.id = 'emailInput'
        emailInput.placeholder = 'Enter Your Email'
        emailInput.classList.add('emailInput')
        logInPopUp.appendChild(emailInput)

        let emailInputLabel = document.createElement('label')
        emailInputLabel.htmlFor = 'emailInput'
        emailInputLabel.textContent = 'Email:'
        emailInputLabel.classList.add('emailInputLabel')
        logInPopUp.appendChild(emailInputLabel)

        let passwordInput = document.createElement('input')
        passwordInput.id = 'passwordInput'
        passwordInput.type = 'password'
        passwordInput.placeholder = 'Enter Your Password'
        passwordInput.classList.add('passwordInput')
        logInPopUp.appendChild(passwordInput)

        let passwordInputLabel = document.createElement('label')
        passwordInputLabel.htmlFor = 'passwordInput'
        passwordInputLabel.textContent = 'Password:'
        passwordInputLabel.classList.add('passwordInputLabel')
        logInPopUp.appendChild(passwordInputLabel)

        let loginButton = document.createElement('button')
        loginButton.classList.add('loginButton')
        loginButton.innerText = 'Log In'
        loginButton.addEventListener('click', async e => {
            try {
                let loginResponse = await fetch('log-in', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': csrfToken
                    },
                    body: JSON.stringify({
                        'email': e.target.parentElement.querySelector('.emailInput').value,
                        'password': e.target.parentElement.querySelector('.passwordInput').value
                    })
                })
                let loginData = {}
                try {
                    loginData = await loginResponse.json()
                }
                catch (error) {
                    loginData = {}
                }
                showMessagePopUp(loginData.message || 'Login request completed.')
                if (loginResponse.ok){
                    document.querySelector('.logInPopUp')?.remove()
                    showMessagePopUp('Logged in. Click Purchase again.')
                }
            }
            catch (error) {
                showMessagePopUp('Login failed. Please try again.')
            }
        })
        logInPopUp.appendChild(loginButton)

        let createAccountLink = document.createElement('a')
        createAccountLink.href = '/create-account'
        createAccountLink.innerText = "Don't Have Account ! (Click Here)"
        createAccountLink.classList.add('createAccountLink')
        logInPopUp.appendChild(createAccountLink)
        document.querySelector('.mainSection').appendChild(logInPopUp)
    }
    else {
        e.target.disabled = false
        showMessagePopUp(responseData.detail || responseData.message || 'Please check order details.')
    }
}


let confirmOrderButton = document.querySelector('.confirmOrder')
if (confirmOrderButton) {
    confirmOrderButton.addEventListener('click', e => {
        let parentElement = e.target.parentElement
        e.target.remove()
        let paymentSection = document.createElement('div')
        paymentSection.classList.add('paymentSection')

        let paymentSectionHeading = document.createElement('div')
        paymentSectionHeading.classList.add('paymentSectionHeading')
        paymentSectionHeading.innerText = 'Add Your Order Details'
        paymentSection.appendChild(paymentSectionHeading)

        let nameInput = document.createElement('input')
        nameInput.type = 'text'
        nameInput.placeholder = 'Enter Your Name'
        nameInput.classList.add('nameInput')
        nameInput.id = 'nameInput'
        paymentSection.appendChild(nameInput)

        let nameInputLabel = document.createElement('label')
        nameInputLabel.classList.add('nameInputLabel')
        nameInputLabel.textContent = 'Name:'
        nameInputLabel.htmlFor = 'nameInput'
        paymentSection.appendChild(nameInputLabel)

        let numberInput = document.createElement('input')
        numberInput.type = 'number'
        numberInput.placeholder = 'Enter Your Number'
        numberInput.classList.add('numberInput')
        numberInput.id = 'numberInput'
        paymentSection.appendChild(numberInput)

        let numberInputLabel = document.createElement('label')
        numberInputLabel.classList.add('numberInputLabel')
        numberInputLabel.textContent = 'Number:'
        numberInputLabel.htmlFor = 'numberInput'
        paymentSection.appendChild(numberInputLabel)

        let addressInput = document.createElement('input')
        addressInput.type = 'text'
        addressInput.placeholder = 'Enter Your Address'
        addressInput.classList.add('addressInput')
        addressInput.id = 'addressInput'
        paymentSection.appendChild(addressInput)

        let addressInputLabel = document.createElement('label')
        addressInputLabel.classList.add('addressInputLabel')
        addressInputLabel.textContent = 'Address:'
        addressInputLabel.htmlFor = 'addressInput'
        paymentSection.appendChild(addressInputLabel)

        let debitCardNumberInput = document.createElement('input')
        debitCardNumberInput.type = 'number'
        debitCardNumberInput.placeholder = 'Enter Your debitCardNumber'
        debitCardNumberInput.classList.add('debitCardNumberInput')
        debitCardNumberInput.id = 'debitCardNumberInput'
        paymentSection.appendChild(debitCardNumberInput)

        let debitCardNumberInputLabel = document.createElement('label')
        debitCardNumberInputLabel.classList.add('debitCardNumberInputLabel')
        debitCardNumberInputLabel.textContent = 'Card Number:'
        debitCardNumberInputLabel.htmlFor = 'debitCardNumberInput'
        paymentSection.appendChild(debitCardNumberInputLabel)

        let purchaseButton = document.createElement('button')
        purchaseButton.innerText = 'Purchase'
        purchaseButton.classList.add('purchaseButton')
        purchaseButton.addEventListener('click', e => purchaseButtonFunction(e))
        paymentSection.appendChild(purchaseButton)

        parentElement.appendChild(paymentSection)
    })
}
