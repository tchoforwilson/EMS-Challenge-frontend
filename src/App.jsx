import './App.css'
import {Route, Routes } from 'react-router-dom'
import { EmployeeScreen,EmployeesScreen,TimeSheetScreen } from './screens'


function App() {
return (
  
      <Routes>
    <Route path="/" element={<EmployeesScreen />} />
    <Route path="/employees" element={<EmployeesScreen />} />
    <Route path="/employees/:id" element={<EmployeeScreen />} />
    <Route path="/employees/new" element={<EmployeeScreen />} />
    <Route path="/timesheets" element={<TimeSheetScreen />} />
    <Route path="/timesheets/:id" element={<TimeSheetScreen />} />
      </Routes>

  )
}

export default App
