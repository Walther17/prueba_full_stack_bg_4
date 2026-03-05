document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("saveConvert").addEventListener("click", function () {

        save();

    });

    function loadInfo() {
        $.ajax({
            url: '/api/frankfurter',
            method: 'GET',
            success: function (resp) {
                console.log("resp.data: ", resp)
                renderRows(resp);
            },
            error: function (err) {
                console.log("err: ", err)
            }
        })
    }

    function convertAjax(amount, from, to ) {
        $.ajax({
            url: '/api/frankfurter/convert',
            method: 'GET',
            data: {
                amount: amount,
                from: from,
                to: to
            },
            success: function (resp) {
                console.log("resp.data: ", resp.data)
                loadInfo();
            },
            error: function (err) {
                console.log("err: ", err)
            }
        })
    }
    function renderRows(data) {
        let rows = '';
        if (data == null) {
            rows = `<tr>
                <td>No se encontraron registros al consultar el api</td>
            </tr>`;
        } else {
            data.forEach(r => {
                rows += `<tr>
                <td>${r.id}</td>
                <td>${r.amount}</td>
                <td>${r.base}</td>
                <td>${r.date}</td>
            </tr>`;
            });
        }
        document.querySelector("#tableUsers  tbody").innerHTML = rows;
    }

    function save() {
        const select = document.getElementById('fromConvert');
        const select2 = document.getElementById('fromConvert');

        const convert = {
            amount: amount.value.trim(),
            base: select.value.trim(),
            to: select2.value.trim(),
        }; 
        convertAjax(convert.amount, convert.base, convert.to);

    }
});