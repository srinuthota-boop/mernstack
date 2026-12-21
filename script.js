const parent=document.querySelector(".parent");
const child=document.querySelector(".child");
const grandchild=document.querySelector(".grandchild");
let print=(event,name)=>{
    console.log(`${name} clicked!`);
};
parent.addEventListener('click', (event) => print(event, 'Parent'));
child.addEventListener('click', (event) => print(event, 'Child'));
grandchild.addEventListener('click', (event) => print(event, 'Grandchild'));