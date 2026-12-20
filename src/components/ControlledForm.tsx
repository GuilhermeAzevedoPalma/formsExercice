import React from "react";

export default function ControlledForm() {
	const [nomeCliente, setNomeCliente] = React.useState("");
	const [morada, setMorada] = React.useState("");
	const [metodoEnvio, setMetodoEnvio] = React.useState("normal");
	const [embrulhoPresente, setEmbrulhoPresente] = React.useState(true);
	const [seguroTransporte, setSeguroTransporte] = React.useState(false);
	const [faturaPapel, setFaturaPapel] = React.useState(false);
	const [termosCondicoes, setTermosCondicoes] = React.useState(false);
	const [submitted, setSubmitted] = React.useState(false);

	const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		setSubmitted(true);
	};

	const handleReset = () => {
		setNomeCliente("");
		setMorada("");
		setMetodoEnvio("normal");
		setEmbrulhoPresente(true);
		setSeguroTransporte(false);
		setFaturaPapel(false);
		setTermosCondicoes(false);
		setSubmitted(false);
	};

	const isNomeClienteValid = nomeCliente.trim() !== "";
	const isMoradaValid = morada.trim() !== "";
	const isTermosCondicoesValid = termosCondicoes;

	const encomenda = {
		nome: nomeCliente,
		morada: morada,
		metodoEnvio: metodoEnvio,
		extras: [...(embrulhoPresente ? ["embrulhoPresente"] : []), ...(seguroTransporte ? ["seguroTransporte"] : []), ...(faturaPapel ? ["faturaPapel"] : [])],
		aceitouTermos: termosCondicoes,
	};

	return (
		<div>
			<h2 className="text-xl mb-4">Controlled Form</h2>
			<h1 className="text-2xl font-bold">Registo de Encomenda</h1>
			<hr className="my-4" />
			<form onSubmit={handleSubmit} onReset={handleReset} noValidate>
				<div className="mb-4">
					<label htmlFor="nomeCliente" className="block text-sm font-medium">
						Nome do Cliente
					</label>
					<input type="text" id="nomeCliente" value={nomeCliente} onChange={(e) => setNomeCliente(e.target.value)} className="bg-gray-50 text-black p-2 mt-2 block w-120 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
					{submitted && !isNomeClienteValid && <p className="text-red-500 text-sm mt-1">O nome é obrigatório.</p>}
				</div>
				<div className="mb-8">
					<label htmlFor="morada" className="block text-sm font-medium">
						Morada
					</label>
					<input type="text" id="morada" value={morada} onChange={(e) => setMorada(e.target.value)} className="bg-gray-50 text-black p-2 mt-2 block w-120 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
					{submitted && !isMoradaValid && <p className="text-red-500 text-sm mt-1">A morada é obrigatória.</p>}
				</div>
				<div className="mb-8">
					<label htmlFor="metodoEnvio" className="block text-sm font-medium">
						Método de Envio:
					</label>
					<nav className="mt-2 space-y-2">
						<div className="flex items-center">
							<input type="radio" id="normal" name="metodoEnvio" value="normal" checked={metodoEnvio === "normal"} onChange={(e) => setMetodoEnvio(e.target.value)} className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
							<label htmlFor="normal" className="ml-2 block text-sm font-medium">
								Envio Normal (3 a 5 dias)
							</label>
						</div>
						<div className="flex items-center">
							<input type="radio" id="expresso" name="metodoEnvio" value="expresso" checked={metodoEnvio === "expresso"} onChange={(e) => setMetodoEnvio(e.target.value)} className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
							<label htmlFor="expresso" className="ml-2 block text-sm font-medium">
								Envio Expresso (24 horas)
							</label>
						</div>
						<div className="flex items-center">
							<input type="radio" id="loja" name="metodoEnvio" value="loja" checked={metodoEnvio === "loja"} onChange={(e) => setMetodoEnvio(e.target.value)} className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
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
							<input type="checkbox" id="embrulhoPresente" checked={embrulhoPresente} onChange={(e) => setEmbrulhoPresente(e.target.checked)} className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
							<label htmlFor="embrulhoPresente" className="ml-2 block text-sm font-medium">
								Embrulho para Presente
							</label>
						</div>
						<div className="flex items-center">
							<input type="checkbox" id="seguroTransporte" checked={seguroTransporte} onChange={(e) => setSeguroTransporte(e.target.checked)} className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
							<label htmlFor="seguroTransporte" className="ml-2 block text-sm font-medium">
								Seguro de Transporte
							</label>
						</div>
						<div className="flex items-center">
							<input type="checkbox" id="faturaPapel" checked={faturaPapel} onChange={(e) => setFaturaPapel(e.target.checked)} className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
							<label htmlFor="faturaPapel" className="ml-2 block text-sm font-medium">
								Incluir fatura em papel
							</label>
						</div>
					</nav>
				</div>
				<div className="mb-8">
					<label htmlFor="termosCondicoes" className="flex items-center">
						<input type="checkbox" id="termosCondicoes" checked={termosCondicoes} onChange={(e) => setTermosCondicoes(e.target.checked)} className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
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
