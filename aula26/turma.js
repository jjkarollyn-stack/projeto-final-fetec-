

(function (){
    const STORAGE_KEY = "fetec_turmas"
    const STORAGE_KEY_ALUNOS = "fetec_alunos"
    // PROCURAR NA INTERNET EZE
  const ICONS = {
    alunos: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    editar: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path></svg>',
    excluir: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>'
  };

    const seedTurmas = ()=>[
        {id: crypto.randomUUID(), nome:"DS", serie: "2", divisao:"A"},
        {id: crypto.randomUUID(), nome:"ADM", serie: "1", divisao:"B"}
    ]

    const seedAluno=(turmas)=>[
        
        {id: crypto.randomUUID(), turmaId:turmas[0].id, nome:"Gabriel das Covesd", serie: turmas[0].serie, divisao: turmas[0].divisao},
        {id: crypto.randomUUID(), turmaId:turmas[1].id, nome:"Enzo das Covesd", serie: turmas[1].serie, divisao: turmas[1].divisao},
    ]

    function loadTurmas()
    {
        const raw = localStorage.getItem(STORAGE_KEY)
        if(!raw) return seedTurmas();

        try{
            const parsed = JSON.parse(raw)
            return Array.isArray(parsed)? parsed: seedTurmas();
        }
        catch(error)
        {
            return seedTurmas()
        }
    }

     function loadAlunos(turmas)
    {
        const raw = localStorage.getItem(STORAGE_KEY_ALUNOS)
       
        if(!raw) {
            console.log("deu ruim ") 
            return  seedAluno(turmas);}

        try{
            const parsed = JSON.parse(raw)
            console.log("try", Array.isArray(parsed))
            return Array.isArray(parsed)? parsed: seedAluno(turmas);
        }
        catch(error)
        {
             console.log("deu ruim2 ") 
            return seedAluno(turmas)
        }
    }


    function saveTurmas()
    {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(turmas))
    }

     function saveAlunos()
    {
        localStorage.setItem(STORAGE_KEY_ALUNOS, JSON.stringify(alunos))
    }
    

    // let turmas 
    // let alunos
    // console.log("Salvando ...")
    // saveTurmas()
    // saveAlunos()
    // console.log("carregando a turma")
    // turmas = loadTurmas()
    // alunos = loadAlunos(turmas)
    // console.log(alunos)
    let turmas = loadTurmas()
    let alunos = loadAlunos(turmas)
    let deleteTargetId = null


    // -------------- DOM REFS --------------
    const turmasList = document.getElementById("turmasList")
    const emptyState = document.getElementById("emptyState")

    const btnMenu = document.getElementById("btnMenu")
    const btnAvatar = document.getElementById("btnAvatar")
    const avatarMenu = document.getElementById("avatarMenu")
    const sideMenu = document.getElementById("sideMenu")
    const sideMenuOverlay= document.getElementById("sideMenuOverlay")

    const modalOverlay = document.getElementById("modalOverlay")
    const modalTitle = document.getElementById("modalTitle")
    const turmaForm = document.getElementById("turmaForm")
    const inputId = document.getElementById("turmaId")
    const inputNome = document.getElementById("inputNome")
    const inputSerie = document.getElementById("inputSerie")
    const inputDivisao = document.getElementById("inputDivisao")

    const btnAdd= document.getElementById("btnAdd")
    const btnModalClose= document.getElementById("btnModalClose")
    const btnCancel = document.getElementById("btnCancel")

    const deleteOverlay = document.getElementById("deleteOverlay")
    const deleteText= document.getElementById("deleteText")
    const btnConfirmDelete= document.getElementById("btnConfirmDelete")
    const btnCancelDelete = document.getElementById("btnCancelDelete")

    const alunosOverlay = document.getElementById("alunosOverlay")
    const alunosModalTitle= document.getElementById("alunosModalTitle")
    const alunosEmptyState= document.getElementById("alunosEmptyState")
    const btnAlunosClose= document.getElementById("btnAlunosClose")
    const btnAlunosFechar= document.getElementById("btnAlunosFechar")
    const alunosModalList = document.getElementById("alunosModalList")


    //render 
    function renderTurmas()
    {
        turmasList.innerHTML="";
        
        emptyState.hidden = turmas.length>0; 
        console.log(turmas)
        turmas.forEach((turma) =>{
            const li = document.createElement("li")
            li.className = "turma-item"
            li.dataset.id = turma.id;

            const name = document.createElement("span")
            name.className = "turma-name"
            name.textContent = `${turma.nome} - ${turma.serie} - ${turma.divisao}`

            const actions = document.createElement("div")
            actions.className = "turma-actions";
            
            actions.append(
                makeActionsBtn("alunos","Alunos"),
                makeActionsBtn("editar","Editar"),
                makeActionsBtn("excluir","Excluir", "action-delete")
            );

            li.append(name,actions)
            turmasList.appendChild(li)
        }) 
    }

    function renderAlunosModalList(turma)
    {
     
        const alunosDaTurma = alunos.filter((a)=> a.turmaId === turma.id)

        alunosModalList.innerHTML = ""
        alunosEmptyState.hidden = alunosDaTurma.length > 0

        alunosDaTurma.forEach((aluno)=>{
            const li = document.createElement("li")
            li.className = "turma-item"
            li.dataset.id = aluno.id
            const name = document.createElement("span")
            name.className = "turma-name"
            name.textContent = aluno.nome

            li.append(name)
            alunosModalList.appendChild(li)
        })
    }
 
    function makeActionsBtn(action,title,extraClass)
    {
        const btn = document.createElement("button");
        btn.type ="button"
        btn.className = `action-btn${extraClass? " "+ extraClass: ""}`
        btn.dataset.action = action
        btn.title = title
        btn.setAttribute("aria-label",title)
        btn.innerHTML = ICONS[action]
        return btn;
    }
    

    function openModal(turma){
        if(turma){
            modalTitle.textContent = "Editar Turma"
            inputId.value = turma.id;
            inputNome.value = turma.nome;
            inputSerie.value = turma.serie;
            inputDivisao.value = turma.divisao === "B";
        }
        else{
            modalTitle.textContent = "Nova Turma"
            turmaForm.reset()
            inputId.value = ""
        }
        modalOverlay.hidden = false
        inputNome.focus();
    }

    function closeModal()
    {
        modalOverlay.hidden=true;
        turmaForm.reset();
    }

    turmaForm.addEventListener("submit",(e)=>{
        e.preventDefault();
        const nome= inputNome.value.trim();
        const serie= inputSerie.value;
        const divisao=inputDivisao.checked?"B":"A";

        if(!nome) return;
        if(inputId.value)
        {
            const turma  = turmas.find((t)=> t.id===inputId.value)
            if(turma)
                {
                    turma.nome=nome;
                    turma.serie = serie;
                    turma.divisao = divisao
                }
            }
                else
                {
                    turmas.push({id: crypto.randomUUID(), nome, serie, divisao})
                }
                saveTurmas()
                saveAlunos()
                renderTurmas()
                closeModal()
    })

    btnAdd.addEventListener("click", ()=> openModal(null))
    btnModalClose.addEventListener("click",closeModal)
    btnCancel.addEventListener("click",closeModal)
    modalOverlay.addEventListener("click", (e)=> {
        if(e.target === modalOverlay)closeModal();
    })


    function openDeleteModal(turma)
    {
        deleteTargetId = turma.id;
        deleteText.textContent = `Excluir a turma "${turma.nome} - ${turma.serie}º ${turma.divisao}"? Essa ação não pode ser desfeita`
        deleteOverlay.hidden = false; 
    }

    function closeDeleteModal(){
        deleteOverlay.hidden = true;
        deleteTargetId = null;
    } 

    btnConfirmDelete.addEventListener("click" , ()=>{
        turmas = turmas.filter((t)=> t.id !== deleteTargetId)
        saveTurmas()
        
        renderTurmas()   
        closeDeleteModal()
    })

    btnCancelDelete.addEventListener("click", closeDeleteModal)
    deleteOverlay.addEventListener("click", (e)=>{
        if(e.target === deleteOverlay)closeDeleteModal();
    })

    function openAlunosModal(turma)
    {
        alunosModalTitle.textContent=`Alunos - ${turma.nome} ${turma.serie}º ${turma.divisao}`
        renderAlunosModalList(turma)
        alunosOverlay.hidden = false;
    }

    function closeAlunosModal()
    {
        alunosOverlay.hidden = true;
    }

    btnAlunosClose.addEventListener("click", closeAlunosModal)
    btnAlunosFechar.addEventListener("click", closeAlunosModal)
    alunosOverlay.addEventListener("click", (e)=>{
        if(e.target === alunosOverlay) closeAlunosModal();
    })

    turmasList.addEventListener("click", (e)=>
    {
        const btn = e.target.closest(".action-btn");
        if (!btn) return

        const li = btn.closest(".turma-item")
        const turma = turmas.find((t)=> t.id === li.dataset.id)
        if(!turma) return

        switch(btn.dataset.action){
            case "editar":
                openModal(turma)
                break;
            case "excluir":
                openDeleteModal(turma)
                break;
            case "alunos":
                openAlunosModal(turma)
                break;
        }
    })

    function toggleSideMenu(open){
        sideMenu.classList.toggle("open",open)
        sideMenuOverlay.classList.toggle("open",open)
        sideMenu.setAttribute("aria-hidden", String(!open))
    }

    btnMenu.addEventListener("click",() => toggleSideMenu(true))
    sideMenuOverlay.addEventListener("click",()=> toggleSideMenu(false))

    function toggleAvatarMenu(open)
    {
        avatarMenu.hidden=!open;
        btnAvatar.setAttribute("aria-expanded", String(open))
    }

    btnAvatar.addEventListener("click", (e)=> {
        e.stopPropagation();
        toggleAvatarMenu(avatarMenu.hidden);
    })

    avatarMenu.addEventListener("click",(e)=>{
        const item = e.target.closest(".avatar-menu-item")
        if(!item)return;
        toggleAvatarMenu(false);
        if(item.dataset.action === "logout"){
            alert("Logout (em desenvolvimento).")
        }
    })

    document.addEventListener("keydown",(e)=>{
        if(e.key !== "Escape") return;
        if(!modalOverlay.hidden) closeModal();
        if(!deleteOverlay.hidden) closeDeleteModal();
        if(!alunosOverlay.hidden) closeAlunosModal();
        if(!sideMenu.classList.contains("open")) toggleSideMenu(false);
        if(!avatarMenu.hidden)  toggleAvatarMenu(false)
    })

    console.log("Exibindo")
    renderTurmas();
})();