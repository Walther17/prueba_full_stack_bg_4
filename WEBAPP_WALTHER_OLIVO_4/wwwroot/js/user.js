document.addEventListener("DOMContentLoaded", function () {
    let pageNumber = 1;
    let pageSize = 5;
    let totalRecords = 0;
    function loadInfo() {
        $.ajax({
            url: '/api/user',
            method: 'GET',
            data: {
                pageNumber : pageNumber,
                pageSize :  pageSize,
                search : ''
            },
            success: function (resp) {
                console.log("resp.data: ", resp.data)
                renderRows(resp.data);
                totalRecords = resp.totalRecords;
                actualizarBotones();
            },
            error: function (err) {
                console.log("err: ", err)
            }
        })
    }
    function actualizarBotones() {
        console.log("hola")
        let totalPaginas = Math.ceil(totalRecords / pageSize);
        console.log("totalPaginas", totalPaginas)

        document.getElementById("infoPagina").innerText = `Página ${pageNumber} de ${totalPaginas || 1}`;

        document.getElementById("btnAnterior").disabled = (pageNumber === 1);

        document.getElementById("btnSiguiente").disabled = (pageNumber >= totalPaginas);
    }

    document.getElementById("btnAnterior").addEventListener("click", () => {
        if (pageNumber > 1) {
            pageNumber--;
            loadInfo();
        }
    });

    document.getElementById("btnSiguiente").addEventListener("click", () => {
        let totalPaginas = Math.ceil(totalRecords / pageSize);
        if (pageNumber < totalPaginas) {
            pageNumber++;
            loadInfo();
        }
    });

    loadInfo();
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
                <td>${r.name}</td>
                <td>${r.username}</td>
                <td>${r.email}</td>
                <td>
                <button type="button" class="btn btn-warning" onclick="alert('Hello!')">Editar</button>
                <button type="button" class="btn btn-danger" onclick="alert('Hello!')">Eliminar</button>
                </td>
            </tr>`;
        });
        } 
        document.querySelector("#tableUsers  tbody").innerHTML = rows;
    }

    function saveUser() {
        cosnt 
    }
});