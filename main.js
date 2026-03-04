let btn_req = document.querySelector('.btn-req')
let select_from = document.querySelector('.select-from')
let select_to = document.querySelector('.select-to')
let input_text = document.querySelector('.input-text')
let result = document.querySelector('.result')
let loading = document.querySelector('.loading')

btn_req.addEventListener('click', () => {

    if (input_text.value.trim() === "") {
        alert("Matn kiriting!")
        return
    }

    loading.innerHTML = "⏳ Translating..."
    result.innerHTML = ""

    const url = 'https://google-translate113.p.rapidapi.com/api/v1/translator/text';

    const options = {
        method: 'POST',
        headers: {
            		'x-rapidapi-key': '2248530bf0msh62e1001a59ccd6cp133edajsnd3aaa13300bb',
            'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            from: `${select_from.value}`,
            to: `${select_to.value}`,
            text: `${input_text.value}`
        })
    };

    fetch(url, options)
        .then(res => res.json())
        .then(data => {
            loading.innerHTML = ""
            result.innerHTML = "✅ " + data.trans
        })
        .catch(err => {
            loading.innerHTML = ""
            result.innerHTML = "❌ Error occurred!"
            console.log(err)
        })
});