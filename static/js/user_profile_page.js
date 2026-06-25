function extendButtonFunction(e, order) {
    let orderRowDiv = e.target.parentElement.parentElement
    if (!orderRowDiv.querySelector('.itemsContainer')) {
        let itemsContainer = document.createElement('div')
        itemsContainer.classList.add('itemsContainer')
        order.items.forEach(orderItem => {

            let item = document.createElement('div')
            item.classList.add('item')

            let itemImgDiv = document.createElement('div')
            itemImgDiv.classList.add('itemImgDiv')

            let itemImg = document.createElement('img')
            itemImg.classList.add('itemImg')
            itemImg.src = orderItem.product_img
            itemImgDiv.appendChild(itemImg)

            let itemDetails = document.createElement('div')
            itemDetails.classList.add('itemDetails')

            let itemName = document.createElement('div')
            itemName.classList.add('itemName')
            itemName.innerText = orderItem.product_name
            itemDetails.appendChild(itemName)

            let itemPrice = document.createElement('div')
            itemPrice.classList.add('itemPrice')
            itemPrice.innerText = `Price: $${orderItem.price}`
            itemDetails.appendChild(itemPrice)

            let itemQuantity = document.createElement('div')
            itemQuantity.classList.add('itemQuantity')
            itemQuantity.innerText = `Quantity: ${orderItem.quantity}`
            itemDetails.appendChild(itemQuantity)

            let itemQtnPrice = document.createElement('div')
            itemQtnPrice.classList.add('itemQtnPrice')
            itemQtnPrice.innerText = `Qtn Price: ${Number(orderItem.quantity) * Number(orderItem.price)}`
            itemDetails.appendChild(itemQtnPrice)

            item.appendChild(itemImgDiv)
            item.appendChild(itemDetails)
            itemsContainer.appendChild(item)
        })
        orderRowDiv.appendChild(itemsContainer)
    }
    else {
        let itemsContainer = orderRowDiv.querySelector('.itemsContainer')
        if (itemsContainer.style.display === 'none') {
            itemsContainer.style.display = ''
        }
        else {
            itemsContainer.style.display = 'none'
        }
    }
}


async function LoadMoreButtonFunction(e, limit, offset, ordersContainer, orderStatus) {
    let newOrdersData = await getOrders('get-orders', limit, offset + limit, orderStatus)
    if (newOrdersData.error) {
        showMessagePopUp('Could not load more orders.')
        return
    }
    let newOrders = newOrdersData.results
    if (newOrders.length > 0) {
        createOrderRows(newOrders, ordersContainer, offset + limit)
        e.target.remove()

        let LoadMoreButton = document.createElement('button')
        LoadMoreButton.addEventListener('click', e => LoadMoreButtonFunction(e, limit, offset + limit, ordersContainer, orderStatus))
        LoadMoreButton.classList.add('LoadMoreButton')
        LoadMoreButton.innerText = 'Load More'

        ordersContainer.appendChild(LoadMoreButton)
    }
    else {
        let noMoreOrdersText = document.createElement('div')
        noMoreOrdersText.classList.add('noMoreOrdersText')
        noMoreOrdersText.innerText = 'No More Orders'
        ordersContainer.appendChild(noMoreOrdersText)
        setTimeout(() => noMoreOrdersText.remove(), 3000)
    }
}


function createOrderRows(orders, ordersContainer, orderCount) {
    orders.forEach(order => {
        let orderRowDiv = document.createElement('div')
        orderRowDiv.classList.add('orderRowDiv')

        let orderRow = document.createElement('div')
        orderRow.classList.add('orderRow')

        orderCount++

        let orderNo = document.createElement('div')
        orderNo.classList.add('orderNo')
        orderNo.innerText = orderCount
        orderRow.appendChild(orderNo)

        let orderStatus = document.createElement('div')
        orderStatus.classList.add('orderStatus')
        orderStatus.innerText = order.order_status
        orderRow.appendChild(orderStatus)

        let orderCreatedAt = document.createElement('div')
        orderCreatedAt.classList.add('orderCreatedAt')
        orderCreatedAt.innerText = order.created_at
        orderRow.appendChild(orderCreatedAt)

        let orderTotalPrice = document.createElement('div')
        orderTotalPrice.classList.add('orderTotalPrice')
        orderTotalPrice.innerText = order.total_price
        orderRow.appendChild(orderTotalPrice)

        let extendButton = document.createElement('button')
        extendButton.classList.add('extendButton')
        extendButton.innerText = '>'
        extendButton.addEventListener('click', e => {
            extendButtonFunction(e, order)
        })
        orderRow.appendChild(extendButton)
        orderRowDiv.appendChild(orderRow)
        ordersContainer.appendChild(orderRowDiv)
    })
}


async function getOrders(request_url, limit, offset, orderStatus = '') {
    let url = `${request_url}?limit=${limit}&offset=${offset}`
    if (orderStatus) {
        url += `&order_status=${encodeURIComponent(orderStatus)}`
    }

    try {
        let data = await fetch(url)
        if (!data.ok) {
            return { results: [], error: true }
        }
        let response = await data.json()
        return response
    }
    catch (error) {
        return { results: [], error: true }
    }
}


async function getUserProfilePageData(element, limit = 2, offset = 0) {

    const infoContainer = document.querySelector('.infoContainer')
    Array.from(infoContainer.children).forEach(child => child.style.display = 'none')

    let dataContainerName = element.dataset.dataContainerName;

    if (dataContainerName == 'currentOrders') {
        let ordersData = await getOrders('get-orders', limit, offset, 'pending')
        let orders = ordersData.results

        Array.from(infoContainer.children).forEach(child => child.style.display = 'none')

        let dataContainer = document.createElement('div');
        dataContainer.classList.add(dataContainerName)

        let dataContainerHeading = document.createElement('div')
        dataContainerHeading.innerText = 'Your Orders'
        dataContainerHeading.classList.add('dataContainerHeading')
        dataContainer.appendChild(dataContainerHeading)

        let ordersContainer = document.createElement('div')
        ordersContainer.classList.add('ordersContainer')

        let ordersContainerHeadings = document.createElement('div')
        ordersContainerHeadings.classList.add('ordersContainerHeadings')

        let orderNoHeading = document.createElement('div')
        orderNoHeading.innerText = 'Order No.'
        orderNoHeading.classList.add('orderNoHeading')
        ordersContainerHeadings.appendChild(orderNoHeading)

        let orderStatusHeading = document.createElement('div')
        orderStatusHeading.innerText = 'Order Status'
        orderStatusHeading.classList.add('orderStatusHeading')
        ordersContainerHeadings.appendChild(orderStatusHeading)

        let orderCreatedAtHeading = document.createElement('div')
        orderCreatedAtHeading.innerText = 'Date_Created.'
        orderCreatedAtHeading.classList.add('orderCreatedAtHeading')
        ordersContainerHeadings.appendChild(orderCreatedAtHeading)

        let orderTotalPriceHeading = document.createElement('div')
        orderTotalPriceHeading.innerText = 'Total Price.'
        orderTotalPriceHeading.classList.add('orderTotalPriceHeading')
        ordersContainerHeadings.appendChild(orderTotalPriceHeading)

        ordersContainer.appendChild(ordersContainerHeadings)

        let orderCount = offset

        // let orderRowDiv = document.createElement('div')
        // orderRowDiv.classList.add('orderRowDiv')
        // ordersContainer.appendChild(orderRowDiv)

        if (ordersData.error) {
            let emptyText = document.createElement('div')
            emptyText.innerText = 'Could not load current orders.'
            emptyText.classList.add('emptyText')
            ordersContainer.appendChild(emptyText)
        }
        else if (orders.length === 0) {
            let emptyText = document.createElement('div')
            emptyText.innerText = 'You have no current orders.'
            emptyText.classList.add('emptyText')
            ordersContainer.appendChild(emptyText)
        }
        else {
            createOrderRows(orders, ordersContainer, orderCount)

            let LoadMoreButton = document.createElement('button')
            LoadMoreButton.addEventListener('click', e => LoadMoreButtonFunction(e, limit, offset, ordersContainer, 'pending'))
            LoadMoreButton.classList.add('LoadMoreButton')
            LoadMoreButton.innerText = 'Load More'

            ordersContainer.appendChild(LoadMoreButton)
        }

        dataContainer.appendChild(ordersContainer)
        infoContainer.appendChild(dataContainer)
    }
    else if (dataContainerName == 'orderHsitory') {
        let ordersData = await getOrders('get-orders', limit, offset, 'completed')
        let orders = ordersData.results

        Array.from(infoContainer.children).forEach(child => child.style.display = 'none')

        let dataContainer = document.createElement('div');
        dataContainer.classList.add(dataContainerName)

        let dataContainerHeading = document.createElement('div')
        dataContainerHeading.innerText = 'Your Orders'
        dataContainerHeading.classList.add('dataContainerHeading')
        dataContainer.appendChild(dataContainerHeading)

        let ordersContainer = document.createElement('div')
        ordersContainer.classList.add('ordersContainer')

        let ordersContainerHeadings = document.createElement('div')
        ordersContainerHeadings.classList.add('ordersContainerHeadings')

        let orderNoHeading = document.createElement('div')
        orderNoHeading.innerText = 'Order No.'
        orderNoHeading.classList.add('orderNoHeading')
        ordersContainerHeadings.appendChild(orderNoHeading)

        let orderStatusHeading = document.createElement('div')
        orderStatusHeading.innerText = 'Order Status'
        orderStatusHeading.classList.add('orderStatusHeading')
        ordersContainerHeadings.appendChild(orderStatusHeading)

        let orderCreatedAtHeading = document.createElement('div')
        orderCreatedAtHeading.innerText = 'Date_Created.'
        orderCreatedAtHeading.classList.add('orderCreatedAtHeading')
        ordersContainerHeadings.appendChild(orderCreatedAtHeading)

        let orderTotalPriceHeading = document.createElement('div')
        orderTotalPriceHeading.innerText = 'Total Price.'
        orderTotalPriceHeading.classList.add('orderTotalPriceHeading')
        ordersContainerHeadings.appendChild(orderTotalPriceHeading)

        ordersContainer.appendChild(ordersContainerHeadings)

        let orderCount = offset

        if (ordersData.error) {
            let emptyText = document.createElement('div')
            emptyText.innerText = 'Could not load completed orders.'
            emptyText.classList.add('emptyText')
            ordersContainer.appendChild(emptyText)
        }
        else if (orders.length === 0) {
            let emptyText = document.createElement('div')
            emptyText.innerText = 'You have no completed orders.'
            emptyText.classList.add('emptyText')
            ordersContainer.appendChild(emptyText)
        }
        else {
            createOrderRows(orders, ordersContainer, orderCount)

            let LoadMoreButton = document.createElement('button')
            LoadMoreButton.addEventListener('click', e => LoadMoreButtonFunction(e, limit, offset, ordersContainer, 'completed'))
            LoadMoreButton.classList.add('LoadMoreButton')
            LoadMoreButton.innerText = 'Load More'

            ordersContainer.appendChild(LoadMoreButton)
        }

        dataContainer.appendChild(ordersContainer)
        infoContainer.appendChild(dataContainer)
    }
}


let infoOptions = Array.from(document.querySelector('.infoOptions').children)
infoOptions.forEach(element => {
    element.addEventListener('click', e => {
        infoOptions.forEach(opt => opt.classList.remove('buttonClicked'))
        e.target.classList.add('buttonClicked')
        let elementDataContainer = document.querySelector(`.${element.dataset.dataContainerName}`)
        if (!elementDataContainer) {
            getUserProfilePageData(element)
        }
        else {
            const infoContainer = document.querySelector('.infoContainer')
            Array.from(infoContainer.children).forEach(child => {
                if (child != elementDataContainer) {
                    child.style.display = 'none'
                }
            })
            elementDataContainer.style.display = '';
        }
    })
});


document.querySelector('.logout').addEventListener('click', logOutButtonEvent => {
    let popUp = document.createElement('div')
    popUp.classList.add('popUp')

    let popUpText = document.createElement('div')
    popUpText.classList.add('popUpText')
    popUpText.innerText = 'Do You Want To Log Out ?'
    popUp.appendChild(popUpText)

    let popUpButtons = document.createElement('div')
    popUpButtons.classList.add('popUpButtons')

    let popUpYesButton = document.createElement('Button')
    popUpYesButton.classList.add('popUpYesButton')
    popUpYesButton.innerText = 'Yes'
    popUpYesButton.addEventListener('click', e => {
        window.location.href = 'log-out'
    })
    popUpButtons.appendChild(popUpYesButton)

    let popUpNoButton = document.createElement('Button')
    popUpNoButton.classList.add('popUpNoButton')
    popUpNoButton.innerText = 'No'
    popUpNoButton.addEventListener('click', e => {
        e.target.parentElement.parentElement.remove()
    })
    popUpButtons.appendChild(popUpNoButton)
    popUp.appendChild(popUpButtons)
    logOutButtonEvent.target.parentElement.appendChild(popUp)
})
