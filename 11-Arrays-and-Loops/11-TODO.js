const todoList=[];



function todofun(){
   const inputs= document.querySelector('.js-input').value
   todoList.push(inputs);
   console.log(todoList)
   document.querySelector('.js-input').value=''
}

const todoList2=[{name:'Make dinner',
   dueDate:'2022-12-22',},
   {name:'Wash dishes',
   dueDate:'2022-12-22'},
];

function renderTodoList(){
//   const inputElement= document.querySelector('.js-input2').value
//   todoList2.push(inputElement)
   let todoListHtml='';
   for(let i=0;i<todoList2.length;i++){
      const todoObject=todoList2[i]

      // const name=todoObject.name;
      // const dueDate=todoObject.dueDate;

      const { name, dueDate }=todoObject
      const html=`
      <p>
      ${name} ${dueDate}
      <button onclick="
         todoList2.splice(${i},1)
         renderTodoList()
      ">Delete</button>
      </p>`
      todoListHtml+=html;
   }
   console.log(todoListHtml)
   document.querySelector('.js-todo-list').innerHTML=todoListHtml
   // document.querySelector('.js-input2').value=''
}

function addTodo(){
   const inputElement=document.querySelector('.js-input2');
   const name=inputElement.value

   todoList2.push(name)
   inputElement.value=''

   renderTodoList()
}