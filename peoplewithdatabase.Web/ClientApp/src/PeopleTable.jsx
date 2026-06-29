import React from "react";
import axios from "axios";
import PersonRow from "./PersonRow";
import AddPersonForm from "./AddPersonForm";



class PeopleTable extends React.Component {
state = {
    people:[],
    person:{ 
        firstName :'',
        lastName: '',
        age: '',
    },
    SelectdPeople:[],
    
  Editing: false
    
    }
componentDidMount() {
    this.loadPeople()
}
onDeleteClick = p => {
    axios.post('/api/People/deleteperson',(p)).then(() => {
        this.loadPeople();
    });
}
onDeleteAll = () =>{
    const allids =this.state.SelectdPeople.map(person=>person.id)
axios.post('/api/People/multidelete',{ids :allids}).then(()=>{
    this.setState({SelectdPeople:[]});
    this.loadPeople();
})
}

onEditClick = p => {
    
    this.setState({
        Editing: true,
        person: p
    });
    
}

onUpdateClick = () => {
    axios.post('/api/People/updateperson', this.state.person).then(() => {
        
        this.setState({
            Editing: false,
            person: {
                firstName: '',
                lastName: '',
                age: ''
            }
        });
        this.loadPeople();
    });
}

onTextChange = e => {
    
    const copy = { ...this.state.person };
    copy[e.target.name] = e.target.value;
    console.log(copy)
    this.setState({ person: copy });
}

loadPeople = () => {
    axios.get('/api/People/getall').then(({ data }) => {
        this.setState({ people: data });
    });
}



    


onAddClick = () => {
    axios.post('/api/People/addperson', this.state.person)
      .then(() => {
        this.setState({
          person: {
            firstName: '',
            lastName: '',
            age: '',
            
          }
        });
        this.loadPeople();
      });
}
onCheckall=()=>{
    const copy = [...this.state.people]

    this.setState({SelectdPeople:[...copy]})
}
onUncheckAll=()=>{
    this.setState({SelectdPeople:[]})
}
onCheckBoxChange=(p)=>{
     
const copy = [...this.state.SelectdPeople]
if (copy.includes(p)) {
        this.setState({SelectdPeople:copy.filter(item=>item.id!==p.id)})
}
else{
this.setState({SelectdPeople:[...copy,p]})
}
console.log(this.state.SelectdPeople)
}
render(){

    const {firstName,lastName,age} = this.state.person
    return(
<div className="container mt-5">
<div className="row">
    <AddPersonForm
    onCancelClick={()=>this.setState({Editing:false,person:{firstName:'',lastName:'',age:""}})}
    Editing={this.state.Editing}
    Update={this.onUpdateClick}
    firstName={firstName}
    lastName={lastName}
    age={age}
    onTextChange={this.onTextChange}
    onAddClick={this.onAddClick}/>
    <table className="table table-hover table-striped table-bordered mt-3">
<thead>
    <tr>
        <td><button className="btn btn-danger"onClick={this.onDeleteAll}>Delete All</button>
        <button className="btn btn-secondary"onClick={this.onCheckall}>Check All</button>
        <button className="btn btn-warning"onClick={this.onUncheckAll}>Uncheck All</button></td>
        <td>First Name</td>
        <td>Last Name</td>
        <td>Age</td>
        <td>Edit/Delete</td>
    </tr>
</thead>
<tbody>
{this.state.people.map(p=> <PersonRow key={p.id} person={p}onDeleteClick={()=>this.onDeleteClick(p)}
onEditClick={()=>this.onEditClick(p)}onCheckBoxChange={()=>this.onCheckBoxChange(p)}
isSelected = {this.state.SelectdPeople.some(sp=>sp.id==p.id)}/>)}
</tbody>
</table>
</div>



</div>

)

}

}
export default PeopleTable