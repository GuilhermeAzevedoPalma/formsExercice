import React from "react";

export default function UncontrolledForm() {
	const formRef = React.useRef<HTMLFormElement>(null);

	const [submitted, setSubmitted] = React.useState(false);
	const [encomenda, setEncomenda] = React.useState<Object | null>(null);

	const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();

		const form = formRef.current;

		if (!form) return;

		const formData = new FormData(form);
		const nomeCliente = formData.get("nomeCliente")?.toString().trim() ?? "";
		const morada = formData.get("morada")?.toString().trim() ?? "";
		const metodoEnvio = formData.get("metodoEnvio")?.toString() ?? "normal";
		const termosCondicoes = formData.has("termosCondicoes");

		setSubmitted(true);

		if (!nomeCliente || !morada || !termosCondicoes) {
			setEncomenda(null);
			return;
		}

		const resultado = {
			nome: nomeCliente,
			morada: morada,
			metodoEnvio: metodoEnvio,
			extras: [...(formData.has("embrulhoPresente") ? ["embrulhoPresente"] : []), ...(formData.has("seguroTransporte") ? ["seguroTransporte"] : []), ...(formData.has("faturaPapel") ? ["faturaPapel"] : [])],
			aceitouTermos: termosCondicoes,
		};

		setEncomenda(resultado);
	};

	const handleReset = () => {
		setSubmitted(false);
		setEncomenda(null);
	};

	const nomeinput = formRef.current?.elements.namedItem("nomeCliente") as HTMLInputElement | null;
	const isNomeClienteValid = nomeinput?.value.trim() !== "";

	const moradainput = formRef.current?.elements.namedItem("morada") as HTMLInputElement | null;
	const isMoradaValid = moradainput?.value.trim() !== "";

	const termosCondicoesInput = formRef.current?.elements.namedItem("termosCondicoes") as HTMLInputElement | null;
	const isTermosCondicoesValid = termosCondicoesInput?.checked ?? false;

	return (
		<div>
			<h2 className="text-xl mb-4">Uncontrolled Form</h2>
			<h1 className="text-2xl font-bold">Registo de Encomenda</h1>
			<hr className="my-4" />
			<form ref={formRef} onSubmit={handleSubmit} onReset={handleReset} noValidate>
				<div className="mb-4">
					<label htmlFor="nomeCliente" className="block text-sm font-medium">
						Nome do Cliente
					</label>
					<input type="text" id="nomeCliente" name="nomeCliente" defaultValue="" className="bg-gray-50 text-black p-2 mt-2 block w-120 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
					{submitted && !isNomeClienteValid && <p className="text-red-500 text-sm mt-1">O nome é obrigatório.</p>}
				</div>
				<div className="mb-8">
					<label htmlFor="morada" className="block text-sm font-medium">
						Morada
					</label>
					<input type="text" id="morada" name="morada" defaultValue="" className="bg-gray-50 text-black p-2 mt-2 block w-120 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
					{submitted && !isMoradaValid && <p className="text-red-500 text-sm mt-1">A morada é obrigatória.</p>}
				</div>
				<div className="mb-8">
					<label htmlFor="metodoEnvio" className="block text-sm font-medium">
						Método de Envio:
					</label>
					<nav className="mt-2 space-y-2">
						<div className="flex items-center">
							<input type="radio" id="normal" name="metodoEnvio" value="normal" className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" defaultChecked />
							<label htmlFor="normal" className="ml-2 block text-sm font-medium">
								Envio Normal (3 a 5 dias)
							</label>
						</div>
						<div className="flex items-center">
							<input type="radio" id="expresso" name="metodoEnvio" value="expresso" className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
							<label htmlFor="expresso" className="ml-2 block text-sm font-medium">
								Envio Expresso (24 horas)
							</label>
						</div>
						<div className="flex items-center">
							<input type="radio" id="loja" name="metodoEnvio" value="loja" className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
							<label htmlFor="loja" className="ml-2 block text-sm font-medium">
								Levantamento em Loja
							</label>
						</div>
					</nav>
				</div>
				<div className="mb-8">
					<label className="block text-sm font-medium">Extras da Encomenda:</label>
					<nav className="mt-2 space-y-2">
						<div className="flex items-center">
							<input type="checkbox" id="embrulhoPresente" name="embrulhoPresente" className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" defaultChecked />
							<label htmlFor="embrulhoPresente" className="ml-2 block text-sm font-medium">
								Embrulho para Presente
							</label>
						</div>
						<div className="flex items-center">
							<input type="checkbox" id="seguroTransporte" name="seguroTransporte" className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
							<label htmlFor="seguroTransporte" className="ml-2 block text-sm font-medium">
								Seguro de Transporte
							</label>
						</div>
						<div className="flex items-center">
							<input type="checkbox" id="faturaPapel" name="faturaPapel" className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
							<label htmlFor="faturaPapel" className="ml-2 block text-sm font-medium">
								Incluir fatura em papel
							</label>
						</div>
					</nav>
				</div>
				<div className="mb-8">
					<label htmlFor="termosCondicoes" className="flex items-center">
						<input type="checkbox" id="termosCondicoes" name="termosCondicoes" className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
						<span className="ml-2">Aceito os termos e condições de envio</span>
					</label>
					{submitted && !isTermosCondicoesValid && <p className="text-red-500 text-sm mt-1">Deve aceitar os termos e condições</p>}
				</div>
				<div className="flex space-x-4">
					<button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
						Submeter Encomenda
					</button>
					<button type="reset" className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2">
						Limpar Formulário
					</button>
				</div>
				{submitted && isNomeClienteValid && isMoradaValid && isTermosCondicoesValid && (
					<div className="mt-4 p-4 bg-green-600 text-white rounded-md">
						<h3 className="text-lg font-bold">Encomenda Submetida com Sucesso!</h3>
						<pre className="mt-2 bg-gray-800 p-2 rounded-md">{JSON.stringify(encomenda, null, 2)}</pre>
					</div>
				)}
			</form>
		</div>
	);
}
