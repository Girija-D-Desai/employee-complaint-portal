import React, { Component } from 'react'
import EmployeeService from '../services/EmployeeService';

class CreateEmployeeComponent extends Component {
    constructor(props) {
        super(props)

        this.state = {
            id: this.props.match.params.id,
            firstName: '',
            lastName: '',
            emailId: '',
            complaint: '',
            errors: {} // ✅ added
        }

        this.changeFirstNameHandler = this.changeFirstNameHandler.bind(this);
        this.changeLastNameHandler = this.changeLastNameHandler.bind(this);
        this.changeComplaintHandler = this.changeComplaintHandler.bind(this);
        this.saveOrUpdateEmployee = this.saveOrUpdateEmployee.bind(this);
    }

    // ✅ validation method
    validateForm() {
        let errors = {};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!this.state.firstName.trim()) {
            errors.firstName = "First name is required";
        }

        if (!this.state.lastName.trim()) {
            errors.lastName = "Last name is required";
        }

        if (!this.state.emailId.trim()) {
            errors.emailId = "Email is required";
        } else if (!emailRegex.test(this.state.emailId)) {
            errors.emailId = "Enter a valid email address";
        }

        if (!this.state.complaint.trim()) {
            errors.complaint = "Complaint is required";
        }

        this.setState({ errors });
        return Object.keys(errors).length === 0;
    }

    componentDidMount(){
        if(this.state.id === '_add'){
            return
        }else{
            EmployeeService.getEmployeeById(this.state.id).then((res) =>{
                let employee = res.data;
                this.setState({
                    firstName: employee.firstName,
                    lastName: employee.lastName,
                    emailId : employee.emailId,
                    complaint: employee.complaint
                });
            });
        }        
    }

    saveOrUpdateEmployee = (e) => {
        e.preventDefault();

        // ✅ validation check
        if (!this.validateForm()) {
            return;
        }

        let employee = {
            firstName: this.state.firstName,
            lastName: this.state.lastName,
            emailId: this.state.emailId,
            complaint: this.state.complaint
        };

        console.log('employee => ' + JSON.stringify(employee));

        if(this.state.id === '_add'){
            EmployeeService.createEmployee(employee).then(res =>{
                this.props.history.push('/employees');
            });
        }else{
            EmployeeService.updateEmployee(employee, this.state.id).then(res => {
                this.props.history.push('/employees');
            });
        }
    }

    changeFirstNameHandler = (event) => {
        this.setState({firstName: event.target.value});
    }

    changeLastNameHandler = (event) => {
        this.setState({lastName: event.target.value});
    }

    changeEmailHandler = (event) => {
        this.setState({emailId: event.target.value});
    }

    changeComplaintHandler = (event) => {
        this.setState({complaint: event.target.value});
    }

    cancel(){
        this.props.history.push('/employees');
    }

    getTitle(){
        if(this.state.id === '_add'){
            return <h3 className="text-center">Add Complaint</h3>
        }else{
            return <h3 className="text-center">Update Complaint</h3>
        }
    }

    render() {
        return (
            <div>
                <br/>
                <div className="container">
                    <div className="row">
                        <div className="card col-md-6 offset-md-3 offset-md-3">
                            {this.getTitle()}
                            <div className="card-body">
                                <form>

                                    <div className="form-group">
                                        <label> First Name: </label>
                                        <input 
                                            placeholder="First Name" 
                                            name="firstName" 
                                            className="form-control" 
                                            value={this.state.firstName} 
                                            onChange={this.changeFirstNameHandler}
                                        />
                                        {this.state.errors.firstName && 
                                            <small className="text-danger">{this.state.errors.firstName}</small>}
                                    </div>

                                    <div className="form-group">
                                        <label> Last Name: </label>
                                        <input 
                                            placeholder="Last Name" 
                                            name="lastName" 
                                            className="form-control" 
                                            value={this.state.lastName} 
                                            onChange={this.changeLastNameHandler}
                                        />
                                        {this.state.errors.lastName && 
                                            <small className="text-danger">{this.state.errors.lastName}</small>}
                                    </div>

                                    <div className="form-group">
                                        <label> Email Id: </label>
                                        <input 
                                            placeholder="Email Address" 
                                            name="emailId" 
                                            className="form-control" 
                                            value={this.state.emailId} 
                                            onChange={this.changeEmailHandler}
                                        />
                                        {this.state.errors.emailId && 
                                            <small className="text-danger">{this.state.errors.emailId}</small>}
                                    </div>

                                    <div className="form-group">
                                        <label> Complaint: </label>
                                        <textarea 
                                            placeholder="Enter Complaint"
                                            name="complaint"
                                            className="form-control"
                                            value={this.state.complaint}
                                            onChange={this.changeComplaintHandler}
                                        />
                                        {this.state.errors.complaint && 
                                            <small className="text-danger">{this.state.errors.complaint}</small>}
                                    </div>

                                    <button className="btn btn-success" onClick={this.saveOrUpdateEmployee}>Save</button>
                                    <button className="btn btn-danger" onClick={this.cancel.bind(this)} style={{marginLeft: "10px"}}>Cancel</button>

                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}

export default CreateEmployeeComponent;