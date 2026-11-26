

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import JuegosContainer from "./containers/JuegosContainer";

function App() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}> {/* Para proporcionar soporte de fecha y hora y el dataAdapter es para definir el adaptador de fecha y hora */}
        <JuegosContainer/>
    </LocalizationProvider>
    
  )
}

export default App