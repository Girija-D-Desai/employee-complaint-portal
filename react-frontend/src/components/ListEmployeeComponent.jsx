import React, { Component } from 'react'
import EmployeeService from '../services/EmployeeService'

class ListEmployeeComponent extends Component {
    constructor(props) {
        super(props)

        this.state = {
            employees: [],
            search: '' // ✅ added
        }

        this.addEmployee = this.addEmployee.bind(this);
        this.editEmployee = this.editEmployee.bind(this);
        this.deleteEmployee = this.deleteEmployee.bind(this);
        this.handleSearch = this.handleSearch.bind(this); // ✅ added
    }

    deleteEmployee(id){
        EmployeeService.deleteEmployee(id).then(res => {
            this.setState({
                employees: this.state.employees.filter(employee => employee.id !== id)
            });
        });
    }

    viewEmployee(id){
        this.props.history.push(`/view-employee/${id}`);
    }

    editEmployee(id){
        this.props.history.push(`/add-employee/${id}`);
    }

    componentDidMount(){
        EmployeeService.getEmployees().then((res) => {
            this.setState({ employees: res.data });
        });
    }

    addEmployee(){
        this.props.history.push('/add-employee/_add');
    }

    // ✅ search handler
    handleSearch(event){
        this.setState({ search: event.target.value });
    }

    render() {

        // ✅ filter logic
        const filteredEmployees = this.state.employees.filter(emp =>
            emp.firstName.toLowerCase().includes(this.state.search.toLowerCase())
        );

        return (
            <div>
                <h2 className="text-center">Complaints List</h2>

                <div className="row">
                    <button className="btn btn-primary" onClick={this.addEmployee}>
                        Add Complaint
                    </button>
                </div>

                <br/>

                {/* ✅ SEARCH BOX */}
                <div className="row">
                    <input
                        type="text"
                        placeholder="Search by first name..."
                        className="form-control"
                        style={{ marginBottom: "10px", width: "300px" }}
                        value={this.state.search}
                        onChange={this.handleSearch}
                    />
                </div>

                <div className="row">
                    <table className="table table-striped table-bordered">

                        <thead>
                            <tr>
                                <th> Employee First Name</th>
                                <th> Employee Last Name</th>
                                <th> Employee Email Id</th>
                                <th> Complaint</th>
                                <th> Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {
                                filteredEmployees.map(employee =>
                                    <tr key={employee.id}>
                                        <td>{employee.firstName}</td>
                                        <td>{employee.lastName}</td>
                                        <td>{employee.emailId}</td>
                                        <td>{employee.complaint}</td>
                                        <td>
                                            <button onClick={() => this.editEmployee(employee.id)} className="btn btn-info">Update</button>
                                            <button style={{marginLeft: "10px"}} onClick={() => this.deleteEmployee(employee.id)} className="btn btn-danger">Delete</button>
                                            <button style={{marginLeft: "10px"}} onClick={() => this.viewEmployee(employee.id)} className="btn btn-info">View</button>
                                        </td>
                                    </tr>
                                )
                            }
                        </tbody>

                    </table>
                </div>

            </div>
        )
    }
}

export default ListEmployeeComponent;