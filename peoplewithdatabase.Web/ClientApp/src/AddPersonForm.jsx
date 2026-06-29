 function AddPersonForm({firstName, lastName, age, onTextChange, onAddClick,Editing,Update,onCancelClick}) {
    return (
        <div className="row p-5 rounded" style={{ backgroundColor: '#E9ECEF' }}>
            <div className="col-md-3">
                <input value={firstName} onChange={onTextChange} name='firstName' type="text" className="form-control" placeholder="First Name" />
            </div>
            <div className="col-md-3">
                <input value={lastName} onChange={onTextChange} name='lastName' type="text" className="form-control" placeholder="Last Name" />
            </div>
            <div className="col-md-3">
                <input value={age} onChange={onTextChange} name='age' type="text" className="form-control" placeholder="Age" />
            </div>
            <div className="col-md-3">
                <button className={Editing?'btn btn-warning':'btn btn-primary'} 
                 onClick={Editing?Update:onAddClick}>{Editing?'Update':'Add'}</button>
                 {Editing && <button onClick={onCancelClick} className="btn btn-primary">cancel</button>}
            </div>
        </div>
    )
}
export default AddPersonForm