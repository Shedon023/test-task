import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FormPersonal } from "../pages/loan/ui/FormPersonal";
import { FormAddress } from "../pages/loan/ui/FormAddress";
import { FormLoan } from "../pages/loan/ui/FormLoan";
import { FormStepper } from "../pages/loan/ui/FormStepper";
import { QCProvider } from "./providers/QCProvider";

function App() {
  return (
    <QCProvider>
      <Router>
        <Routes>
          <Route element={<FormStepper />}>
            <Route path='/' element={<FormPersonal />} />
            <Route path='/step2' element={<FormAddress />} />
            <Route path='/step3' element={<FormLoan />} />
          </Route>
        </Routes>
      </Router>
    </QCProvider>
  );
}

export default App;
