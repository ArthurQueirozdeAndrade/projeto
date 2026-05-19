
const form = document.getElementById('formAluno');
const tabela = document.getElementById('tabelaAlunos');

let alunos = [];

// Recupera dados do localStorage
window.onload = () => {
    const dados = localStorage.getItem('alunos');

    if (dados) {
        alunos = JSON.parse(dados);
        atualizarTabela();
    }
};

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const nota1 = parseFloat(document.getElementById('nota1').value);
    const nota2 = parseFloat(document.getElementById('nota2').value);

    const media = (nota1 + nota2) / 2;

    let situacao = '';

    if (media >= 6) {
        situacao = 'Aprovado';
    } else if (media >= 2) {
        situacao = 'Exame Final';
    } else {
        situacao = 'Reprovado';
    }

    const aluno = {
        nome,
        nota1,
        nota2,
        media: media.toFixed(2),
        situacao
    };

    // Adiciona no vetor
    alunos.push(aluno);

    // Salva no localStorage
    localStorage.setItem('alunos', JSON.stringify(alunos));

    atualizarTabela();

    form.reset();
});

function atualizarTabela() {
    tabela.innerHTML = '';

    alunos.forEach((aluno) => {

        let classe = '';

        if (aluno.situacao === 'Aprovado') {
            classe = 'aprovado';
        } else if (aluno.situacao === 'Exame Final') {
            classe = 'exame';
        } else {
            classe = 'reprovado';
        }

        tabela.innerHTML += `
            <tr>
                <td>${aluno.nome}</td>
                <td>${aluno.nota1}</td>
                <td>${aluno.nota2}</td>
                <td>${aluno.media}</td>
                <td class="${classe}">${aluno.situacao}</td>
            </tr>
        `;
    });
}