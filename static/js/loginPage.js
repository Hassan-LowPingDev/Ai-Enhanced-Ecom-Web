async function login(url, email, password, page_url) {
    
    const csrfToken = document.cookie
        .split('; ')
        .find(row => row.startsWith('csrftoken='))
        ?.split('=')[1];

    let response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfToken
        },
        body: JSON.stringify({
            'email':email,
            'password':password
        })
    })

    if (response.ok) {
        response = await response.json()
        window.location.href = page_url
    }
}


document.querySelector('.signInLogInPageContainer').addEventListener('click', e => {
    let email = document.querySelector('.emailInput input').value;
    let password = document.querySelector('.passwordInput input').value;
    page_url = document.querySelector('.page_url').dataset.page_url;
    login('/log-in', email, password, page_url)
})