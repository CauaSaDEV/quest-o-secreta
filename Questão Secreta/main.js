function verificar(){
    var form = document.getElementById('form1');
    var nome = form.nome.value;
    var idade = parseInt(form.idade.value);
    var salario = parseFloat(form.salario.value);
    var cargo = form.cargo.value;

    
    if(nome === ""){
        alert("O nome não pode ser vazio.");
        return;
    }
    if(isNaN(idade)){
        alert("A idade não pode ser vazia.");
        return;
    
    }
     if(idade < 18){
        alert("Não é permitido o cadastro de menores de idade.");
        return;
    }
    if(isNaN(salario)){
        alert("O salário não pode ser vazio.");
        return;
    }
    if(salario < 1500){
        alert("O salário informado é inferior ao salário mínimo.");
        return;
    }
    if(cargo === ""){
        alert("O cargo não pode ser vazio.");
        return;
    }

    var tabela = document.getElementById('tbody');
    var tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${nome}</td>
        <td>${idade}</td>
        <td>${cargo}</td>
        <td>${salario}</td>
        <td><button  class="remover" type="button" onclick="this.parentElement.parentElement.remove()">remover</button></td>
    `;
    tabela.appendChild(tr);

    form.nome.value = "";
    form.idade.value = "";
    form.salario.value = "";
    form.cargo.value = "";
}


