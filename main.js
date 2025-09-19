const input = document.querySelector('#itemInput');
const addButton = document.querySelector("#addButton");
const itemList = document.querySelector('#itemList');

addButton.addEventListener('click',()=>{
    const itemText= input.value.trim(); //remove os espaços desnecessarios do inicio e final.
    console.log(itemText);
    if(itemText){
        const listItem = document.createElement('li');
        listItem.innerHTML=`
        ${itemText}
        <button class="deleteButton">Excluir</button>
        `;

        itemList.appendChild(listItem)
        input.value= " "

        const deleteButton = listItem.querySelector('.deleteButton');
        deleteButton.addEventListener('click', ()=>{
            listItem.remove();

        })
    }else{
        alert("Por favor, adicione algo na sua lista. Vá logo.")
    }

})