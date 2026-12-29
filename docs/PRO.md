# Versa Pro

## Compra e entrega

O cliente escolhe o plano em /pro, paga uma única vez por M-Pesa (QR) ou BCI e envia o nome e a referência da transacção pelo e-mail indicado. Não há débito automático. O comprador deve confirmar o destinatário e o total. Nunca pedir PIN, credenciais ou dados completos da conta.

- Individual — 1.200 MT, uma activação.
- Escola — 6.000 MT, até dez activações.

No Admin DanielPro, abrir Gestão comercial → Licenças, seleccionar o cliente e Versa Pro, escolher o plano, confirmar a entrada integral na conta e registar a referência no respectivo canal. Guardar e escolher Emitir chave. Entregar a chave mostrada uma única vez ao cliente pelo canal acordado. A substituição invalida a anterior. O painel não envia e-mail automaticamente.

O prazo de 12 meses começa com o registo confirmado. Uma renovação é uma nova venda. Uma referência já usada no mesmo canal é recusada. Uma chave de Escola é usada em até dez perfis distintos. Se o cliente mudar de navegador ou apagar os dados locais, gerir os lugares no Admin. Esquecer a chave no navegador não liberta o lugar.

## Activação

O Versa Web envia apenas a chave, o identificador aleatório local, a operação e o nome da aplicação a https://danielpro.dev/licence.php. A activação e as verificações periódicas requerem Internet. O processamento dos ficheiros é local. A versão Windows 0.1.9 publicada antes desta alteração não inclui esta integração. É preciso gerar e validar um novo instalador antes de anunciar a activação no Windows.

A ferramenta offline VERSA1 é independente e não emite códigos de gestão central. Não incluir segredos nos artefactos públicos.

## Validação

Executar com Node 24 na raiz do projecto:

    node --test tests/pro-managed.test.mjs tests/pro-orders.test.mjs

A edição estática usa os módulos do lançamento actual. O próximo build integral deve usar os ficheiros de src e packages. Confirmar a selecção de plano, tema, língua, validação de licença e conversão em lote antes de publicar.
