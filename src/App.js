import React, { useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { employees } from './data';

function App() {
  const [rowData] = useState(employees);

  const [columnDefs] = useState([
    { field: 'id', headerName: 'ID', sortable: true, filter: true, width: 80 },
    { field: 'firstName', headerName: 'First Name', sortable: true, filter: true },
    { field: 'lastName', headerName: 'Last Name', sortable: true, filter: true },
    { field: 'email', headerName: 'Email', sortable: true, filter: true },
    { field: 'department', headerName: 'Department', sortable: true, filter: true },
    { field: 'position', headerName: 'Position', sortable: true, filter: true },
    { field: 'salary', headerName: 'Salary', valueFormatter: params => '$' + params.value.toLocaleString(), sortable: true, filter: 'agNumberColumnFilter' },
    { field: 'hireDate', headerName: 'Hire Date', sortable: true, filter: 'agDateColumnFilter' },
    { field: 'age', headerName: 'Age', sortable: true, filter: 'agNumberColumnFilter', width: 80 },
    { field: 'location', headerName: 'Location', sortable: true, filter: true },
    { field: 'performanceRating', headerName: 'Performance Rating', sortable: true, filter: 'agNumberColumnFilter', width: 150 },
    { field: 'projectsCompleted', headerName: 'Projects Completed', sortable: true, filter: 'agNumberColumnFilter', width: 150 },
    { field: 'isActive', headerName: 'Active', sortable: true, filter: true, cellRenderer: params => params.value ? 'Yes' : 'No', width: 80 },
    { field: 'skills', headerName: 'Skills', cellRenderer: params => params.value.join(', '), sortable: false, filter: false },
    { field: 'manager', headerName: 'Manager', sortable: true, filter: true }
  ]);

  return (
    <div className="App">
      <h1>Employee Dashboard</h1>
      <div className="ag-theme-alpine" style={{ height: 600, width: '100%' }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={10}
          enableSorting={true}
          enableFilter={true}
          enableColResize={true}
          enableRangeSelection={true}
          animateRows={true}
        />
      </div>
    </div>
  );
}

export default App;
