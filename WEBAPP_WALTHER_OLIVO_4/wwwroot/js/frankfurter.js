document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("saveConvert").addEventListener("click", function () {
        save();
    });

    function loadInfo() {
        $.ajax({
            url: '/api/frankfurter',
            method: 'GET',
            success: function (resp) {
                console.log("/api/frankfurter, resp: ", resp)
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
                console.log("/api/frankfurter/convert, resp: ", resp)
                renderRow(resp)
                closeModal();
            },
            error: function (err) {
                console.log("err: ", err)
                closeModal();
            }
        })
    }
    function renderRow(data) {
        let rows = '';
        console.log("data", data);
        if (data == null) {
            rows = `<tr>
                <td>No se encontraron registros al consultar el api</td>
            </tr>`;
        } else {
                const [currency, value] = Object.entries(data.rates)[0] || ["-", "-"];
                rows += `<tr>
                <td>${data.id}</td>
                <td>${value}
                <td>${currency}</td>
                <td>${data.date}</td>
            </tr>`;
        }
        document.querySelector("#tableUsers  tbody").innerHTML = rows;
    }

    function renderRows(data) {
        let rows = '';
        console.log("data", data);
        if (data == null) {
            rows = `<tr>
                <td>No se encontraron registros al consultar el api</td>
            </tr>`;
        } else {
            data.forEach(r => {
                const [currency, value] = Object.entries(r.rates)[0] || ["-", "-"];
                rows += `<tr>
                <td>${r.id}</td>
                <td>${value}
                <td>${currency}</td>
                <td>${r.date}</td>
            </tr>`;
            });
        }
        document.querySelector("#tableUsers  tbody").innerHTML = rows;
    }

    function closeModal() {
        const modalElement = document.getElementById('exampleModal');
        const modalBootstrap = bootstrap.Modal.getOrCreateInstance(modalElement);
        modalBootstrap.hide();
        $('#miFormulario')[0].reset();
    }
    function save() {
        const select = document.getElementById('fromConvert');
        const select2 = document.getElementById('ToConvert');

        const convert = {
            amount: amount.value.trim(),
            from: select.value.trim(),
            to: select2.value.trim(),
        }; 

        if (convert.amount <= 0) {
            alert("No se puede convertir un número menor o igual a 0")
            return;
        }

        if (select.value.trim() == select2.value.trim()) {
            alert("No se puede convertir entre una misma moneda")
            return;
        }
        convertAjax(convert.amount, convert.from, convert.to);

    }
});