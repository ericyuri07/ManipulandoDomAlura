(() => {

    const criarTarefa = (event) => {
        event.preventDefault();

        const buttonInput = document.querySelector('[data-form-input]');
        const valorInput = buttonInput.value;
        const lista = document.querySelector('[data-list]');


        const tarefa = document.createElement('li');
        const conteudo = `<p class="content" >${valorInput}</p>`
        tarefa.classList.add('task');
        tarefa.innerHTML = conteudo;

        lista.appendChild(tarefa);
        tarefa.appendChild(BotaoConcluir());
        buttonInput.value = " ";


    };
    const novaTarefa = document.querySelector('[data-form-btn]');


    novaTarefa.addEventListener('click', criarTarefa);

    const BotaoConcluir = () => {
        const buttonConcluir = document.createElement('button');

        buttonConcluir.classList.add('check-button');
        buttonConcluir.innerText = 'concluir';
        buttonConcluir.addEventListener('click', concluiTarefa);

        return buttonConcluir;
    }

    const concluiTarefa = (event) => {
        const BotaoConcluir = event.target;

        const terefaCompleta = BotaoConcluir.parentElement;
        console.log(terefaCompleta);

        terefaCompleta.classList.toggle('done');
    }


})();