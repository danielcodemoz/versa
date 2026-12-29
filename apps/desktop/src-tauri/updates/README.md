# Versa · Windows x64

O programa auxiliar CheckUpdates.exe pede autorização para consultar o GitHub no primeiro arranque normal. Abre-o directamente na pasta de instalação (incluindo a subpasta updates/output quando aplicável) para alterar a preferência e verificar agora. Cancelar mantém a preferência anterior. A aplicação não envia documentos. O processo não funciona com privilégios elevados.

Origem de versões estáveis públicas em https://github.com/danielcodemoz/versa/releases com etiqueta `vX.Y.Z` e instalação `Versa-Setup-X.Y.Z.exe`. O responsável pela publicação deve conferir que se trata do instalador correcto e manter a identidade de instalação por utilizador. Actualiza Installed em ReleaseCheck.cs em cada lançamento. A verificação compara o SHA-256 e o tamanho com os dados publicados no GitHub. A assinatura digital do editor é uma operação separada.

## Ensaio Windows antes da distribuição

- Compilar no Windows x64 e confirmar que os testes do auxiliar passam.
- Instalar numa máquina de teste. Recusar a verificação automática e confirmar que não há ligação no próximo arranque.
- Abrir CheckUpdates.exe manualmente, aceitar a verificação e testar também sem rede.
- Com uma versão estável mais recente, cancelar em cada uma das confirmações. Confirmar que o programa em uso permanece intacto.
- Aceitar e fechar normalmente a aplicação. Conferir a versão, a pasta, os dados e as preferências depois da instalação.
