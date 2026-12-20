import React from "react";

import ControlledForm from "./components/ControlledForm";
import UncontrolledForm from "./components/UncontrolledForm";

export default function App() {
	const [formType, setFormType] = React.useState<"controlledForm" | "uncontrolledForm">("controlledForm");

	return (
		<>
			<div className="p-4 bg-[#1E1E1E] text-white h-25">
				<h1>Menu de Formulários:</h1>
				<nav className="flex space-x-4 pt-2">
					<div className="flex items-center space-x-2">
						<label>Formulário Controlado</label>
						<input type="radio" name="formtype" value="controlledForm" checked={formType === "controlledForm"} onChange={() => setFormType("controlledForm")} />
					</div>
					<div className="flex items-center space-x-2">
						<label>Formulário Não Controlado</label>
						<input type="radio" name="formtype" value="uncontrolledForm" checked={formType === "uncontrolledForm"} onChange={() => setFormType("uncontrolledForm")} />
					</div>
				</nav>
			</div>
			<div className="p-4 bg-gray-800 text-white min-h-[calc(100vh-100px)]">{formType === "controlledForm" ? <ControlledForm /> : <UncontrolledForm />}</div>
		</>
	);
}
