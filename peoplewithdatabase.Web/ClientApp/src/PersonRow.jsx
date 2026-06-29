import React from "react";

function PersonRow({person,onDeleteClick,onEditClick,onCheckBoxChange,isSelected }){
const {firstName,lastName,age}= person;
return(
<tr>
 <td><input type="checkbox"onChange={onCheckBoxChange} checked={isSelected}/></td>
<td>{firstName}</td>
<td>{lastName}</td>
<td>{age}</td>
<td><button onClick={onDeleteClick}className="btn btn-danger">Delete</button> <button onClick={onEditClick} className="btn btn-warning">Edit</button></td>
</tr>



)

}
export default PersonRow;