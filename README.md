# Versa

O Versa é um conversor gratuito de ficheiros para o navegador e para Windows. Arrasta um ficheiro para a roda de conversão ou escolhe-o no teu dispositivo. O processamento é local e os ficheiros nunca saem do dispositivo.

O projecto é **100% gratuito e de código aberto**, com a [licença MIT](LICENSE). O código está em [github.com/danielcodemoz/versa](https://github.com/danielcodemoz/versa). Todas as funções, incluindo a conversão em lote, estão livres e sem chave de licença.

[Usar o Versa em versa.danielpro.dev](https://versa.danielpro.dev)

## O que podes converter

| Categoria | Operações |
| --- | --- |
| PDF | Converter para Word, JPG ou texto. Juntar, dividir, comprimir e rodar PDFs. Reconhecer texto em digitalizações e aplicar marcas de água. |
| Word e Excel | Converter DOCX e XLSX para PDF. Extrair texto e contar palavras em DOCX. |
| Imagens | Converter para PDF, JPG, PNG, WebP ou AVIF. Comprimir e redimensionar. |
| Apresentações | Converter PowerPoint (PPTX) para PDF ou imagens. |
| Escola | Acrescentar cabeçalho e logótipo, converter fotos de fichas em PDF, preparar duas fichas por folha A4 e juntar testes. |

Na roda **PDF**, a acção **OCR** acrescenta texto pesquisável e seleccionável às páginas digitalizadas, em português e inglês. Na primeira utilização, o browser descarrega o motor e os modelos do jsDelivr. O documento é processado no dispositivo. Para personalizar a **Marca de água**, preenche **Texto da marca de água** em **Opções de saída**.

O **editor de PDF** ([versa.danielpro.dev/editor](https://versa.danielpro.dev/editor)) acrescenta texto, desenho, imagens e assinatura, e reordena, roda e apaga páginas, tudo no browser. Largar um ficheiro em qualquer ponto da página inicial sugere logo a conversão certa (clique ou Enter).

A interface abre em português de Moçambique e inclui uma versão em inglês.

## Windows v0.1.7

Instaladores para Windows 10 e 11, x64. O EXE instala para o utilizador actual. O MSI destina-se a instalações geridas.

- [Instalador EXE](https://github.com/danielcodemoz/versa/releases/download/v0.1.7/Versa-Setup-0.1.7.exe)
- [Instalador MSI](https://github.com/danielcodemoz/versa/releases/download/v0.1.7/Versa-0.1.7-x64.msi)
- [Release v0.1.7 e somas SHA-256](https://github.com/danielcodemoz/versa/releases/tag/v0.1.7)

## Desenvolvimento

Com Node.js 24, executa `npm ci` e `npm run dev`. Para testar a compilação, executa `npm run build`, `npx playwright install chromium` e `npm test`.

O site e a app Tauri partilham o motor em `packages/engine`. As instruções para compilar a app estão no [README de Windows](apps/desktop/README.md).
