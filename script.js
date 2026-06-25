const form = document.getElementById("agendaForm");
const tabela = document.getElementById("tabelaAgenda");

let agenda = JSON.parse(localStorage.getItem("agendaProfessor")) || [];

mostrarDados();

form.addEventListener("submit", function(e){
    e.preventDefault();

    const indice = document.getElementById("indice").value;

    const registro = {
        aula: document.getElementById("aula").value,
        diaSemana: document.getElementById("diaSemana").value,
        horario: document.getElementById("horario").value,
        dataAula: document.getElementById("dataAula").value,
        conteudo: document.getElementById("conteudo").value,
        dataProva: document.getElementById("dataProva").value
    };

    if(indice === ""){
        agenda.push(registro);
    }else{
        agenda[indice] = registro;
    }

    salvar();
    form.reset();
    document.getElementById("indice").value = "";
});

function salvar(){
    localStorage.setItem("agendaProfessor", JSON.stringify(agenda));
    mostrarDados();
}

function mostrarDados(){

    tabela.innerHTML = "";

    agenda.forEach((item, index)=>{

        tabela.innerHTML += `
        <tr>
            <td>${item.aula}</td>
            <td>${item.diaSemana}</td>
            <td>${item.horario}</td>
            <td>${formatarData(item.dataAula)}</td>
            <td>${item.conteudo}</td>
            <td>${formatarData(item.dataProva)}</td>
            <td>
                <button class="btn-editar" onclick="editar(${index})">
                    Editar
                </button>

                <button class="btn-excluir" onclick="excluir(${index})">
                    Excluir
                </button>
            </td>
        </tr>
        `;
    });
}

function editar(index){

    const item = agenda[index];

    document.getElementById("indice").value = index;
    document.getElementById("aula").value = item.aula;
    document.getElementById("diaSemana").value = item.diaSemana;
    document.getElementById("horario").value = item.horario;
    document.getElementById("dataAula").value = item.dataAula;
    document.getElementById("conteudo").value = item.conteudo;
    document.getElementById("dataProva").value = item.dataProva;
}

function excluir(index){

    if(confirm("Deseja realmente excluir este registro?")){
        agenda.splice(index,1);
        salvar();
    }
}

function formatarData(data){

    if(!data) return "-";

    const partes = data.split("-");

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}