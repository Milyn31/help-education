// Solicitar permissão para notificações do navegador assim que abrir o app
if (Notification.permission !== "granted") {
    Notification.requestPermission();
}

const taskForm = document.getElementById('task-form');
const tasksContainer = document.getElementById('tasks-container');

taskForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Capturar os dados inseridos pelo aluno
    const title = document.getElementById('task-title').value;
    const date = document.getElementById('task-date').value;
    const type = document.getElementById('task-type').value;

    // Formatar a data para o padrão brasileiro (DD/MM/AAAA)
    const dataFormatada = new Date(date).toLocaleDateString('pt-BR', {timeZone: 'UTC'});

    // Criar e exibir o card na tela
    createTaskCard(title, dataFormatada, type);

    // Enviar a notificação no computador/celular após 3 segundos para testar o funcionamento
    if (Notification.permission === "granted") {
        setTimeout(() => {
            new Notification(`Aviso do EstudaPronto! 🗓️`, {
                body: `Não se esqueça do seu compromisso de ${type}: "${title}" para o dia ${dataFormatada}!`,
                icon: 'https://cdn-icons-png.flaticon.com/512/2991/2991165.png'
            });
        }, 3000);
    }

    // Limpar o formulário para a próxima tarefa
    taskForm.reset();
});

function createTaskCard(title, date, type) {
    const card = document.createElement('div');
    card.classList.add('card', type);

    // Transforma o texto em um formato aceito em links de internet (Ex: "Segunda Guerra" vira "Segunda%20Guerra")
    const queryBusca = encodeURIComponent(title);

    let conteudoAjuda = '';

    // Se for Trabalho, exibe dicas práticas de organização
    if (type === 'trabalho') {
        conteudoAjuda = `
            <div class="help-box">
                <strong>💡 Como realizar esse trabalho:</strong>
                <p>1. Comece pesquisando fontes confiáveis (use o Google Acadêmico).<br>
                   2. Faça um rascunho com Introdução, Desenvolvimento e Conclusão.<br>
                   3. Revise a ortografia antes de entregar!</p>
            </div>
        `;
    } 
    // Se for Prova, gera botões com buscas automatizadas nas redes sociais
    else if (type === 'prova') {
        conteudoAjuda = `
            <div class="help-box">
                <strong>📚 Links diretos para estudar o tema nas Redes:</strong>
                <div class="links-estudo">
                    <a href="https://www.youtube.com/results?search_query=${queryBusca}" target="_blank">📺 YouTube</a>
                    <a href="https://www.tiktok.com/search?q=${queryBusca}" target="_blank">🎵 TikTok</a>
                    <a href="https://www.instagram.com/explore/tags/${queryBusca.replace(/%20/g, '')}/" target="_blank">📸 Instagram</a>
                </div>
            </div>
        `;
    }

    // Insere a estrutura completa dentro do card da tarefa
    card.innerHTML = `
        <h3>${title}</h3>
        <p>📅 Prazo: ${date} | <strong>${type.toUpperCase()}</strong></p>
        ${conteudoAjuda}
    `;

    // Adiciona o novo card na tela do usuário
    tasksContainer.appendChild(card);
}