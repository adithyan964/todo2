//{key1:value1,key2:value2}
let stud={"name":"rahul","marks":67}
console.log(stud);
console.log(typeof(stud));
//access
console.log(stud.name);//stud['name']
//update
stud.name="rahul m"
console.log("after updating",stud);
//add
stud["grade"]="A"
console.log("after adding",stud);
//delete
delete stud['marks']
console.log("after deleting",stud);
for (let key in stud)
{
    console.log("key=",key);
    console.log("value=",stud.key);
    //use subscript method with dynamic keys
}