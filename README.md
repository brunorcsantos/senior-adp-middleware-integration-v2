## Dicionário de Dados - WorkerMapper

## Tabelas integração

### Tabela: USU_TADPCON

| Campo      | Tipo | Descrição           |
| ---------- | ---- | ------------------- |
| USU_UUIDSo | ALFA | UUID da Requisição  |
| USU_DatSol | DATA | Data da Solicitação |
| USU_HorSol | DATA | Hora da Solicitação |

### Tabela: USU_TADPTRA

| Campo       | Tipo | Descrição                       |
| ----------- | ---- | ------------------------------- |
| USU_UUIDSo  | ALFA | UUID da Requisição              |
| USU_IDWKR   | ALFA | ID do trabalhador               |
| USU_ASSOID  | ALFA | OID do associado                |
| USU_NOMLEG  | ALFA | Nome legal                      |
| USU_NicNam  | ALFA | Apelido                         |
| USU_NOMPRE  | ALFA | Nome preferencial               |
| USU_DATNAS  | DATE | Data de nascimento              |
| USU_GENERO  | ALFA | Gênero                          |
| USU_ESTCIV  | ALFA | Estado civil                    |
| USU_CIVCUR  | ALFA | Estado civil (abreviado)        |
| USU_CODESC  | ALFA | Código escolaridade             |
| USU_ESCOLA  | ALFA | Escolaridade (abreviado)        |
| USU_INCATO  | ALFA | Indicador de incapacidade (S/N) |
| USU_STUDAN  | ALFA | Indicador estudante (S/N)       |
| USU_NASCID  | ALFA | Cidade de nascimento            |
| USU_NASEST  | ALFA | Estado de nascimento            |
| USU_NASSUB  | ALFA | Tipo de subdivisão nascimento   |
| USU_NASPAI  | ALFA | País de nascimento              |
| USU_NASFOR  | ALFA | Local de nascimento formatado   |
| USU_RACAPEL | ALFA | Raça/Cor abreviado              |
| USU_NACIONA | ALFA | Nacionalidade                   |
| USU_DATADM  | DATE | Data de admissão                |
| USU_TRABST  | ALFA | Status do trabalhador           |
| USU_TRADAT  | DATE | Data do status trabalhador      |
| USU_JSONDA  | ALFA | Dados brutos JSON               |

---

### Tabela: USU_TADPALT

| Campo      | Tipo   | Descrição               |
| ---------- | ------ | ----------------------- |
| USU_UUIDSo | ALFA   | UUID da Requisição      |
| USU_IDWKR  | ALFA   | ID do trabalhador       |
| USU_SEQID  | Numero | Sequencia               |
| USU_TIPALD | ALFA   | Valor do ID alternativo |
| USU_VALALD | ALFA   | Tipo do ID alternativo  |
| USU_JSONDA | ALFA   | Dados brutos JSON       |

---

### Tabela: USU_TADPDOC

| Campo      | Tipo   | Descrição                      |
| ---------- | ------ | ------------------------------ |
| USU_UUIDSo | ALFA   | UUID da Requisição             |
| USU_IDWKR  | ALFA   | ID do trabalhador              |
| USU_SEQID  | Numero | Sequencia                      |
| USU_NUMDOC | ALFA   | Número do documento            |
| USU_TIPDOC | ALFA   | Tipo de documento              |
| USU_VALDOC | ALFA   | Tipo de documento (abreviado)  |
| USU_ORGDOC | ALFA   | Órgão emissor                  |
| USU_PAISDC | ALFA   | País emissor                   |
| USU_STACOD | DATE   | Data de status do documento    |
| USU_EXPDAT | DATE   | Data de expiração do documento |
| USU_JSONDA | ALFA   | Dados brutos JSON              |

---

### Tabela: USU_TADPEND

| Campo      | Tipo   | Descrição          |
| ---------- | ------ | ------------------ |
| USU_UUIDSo | ALFA   | UUID da Requisição |
| USU_IDWKR  | ALFA   | ID do trabalhador  |
| USU_SEQID  | Numero | Sequencia          |
| USU_LOGRAD | ALFA   | Logradouro         |
| USU_LOGRA2 | ALFA   | Complemento 1      |
| USU_LOGRA3 | ALFA   | Complemento 2      |
| USU_CIDADE | ALFA   | Cidade             |
| USU_ESTADO | ALFA   | Estado             |
| USU_SUBDIV | ALFA   | Tipo de subdivisão |
| USU_PAISCD | ALFA   | País               |
| USU_POSTAL | ALFA   | Código postal      |
| USU_NUMERO | ALFA   | Número             |
| USU_BAIRRO | ALFA   | Bairro             |
| USU_RUANOM | ALFA   | Nome da rua        |
| USU_RUATIP | ALFA   | Tipo de rua        |
| USU_UNIDAD | ALFA   | Unidade            |
| USU_TIPEND | ALFA   | Tipo de endereço   |
| USU_JSONDA | ALFA   | Dados brutos JSON  |

---

### Tabela: USU_TADPCOM

| Campo      | Tipo   | Descrição                      |
| ---------- | ------ | ------------------------------ |
| USU_UUIDSo | ALFA   | UUID da Requisição             |
| USU_IDWKR  | ALFA   | ID do trabalhador              |
| USU_SEQID  | Numero | Sequencia                      |
| USU_TIPCOM | ALFA   | Tipo de comunicação            |
| USU_VALCOM | ALFA   | Valor (e-mail, telefone, etc.) |
| USU_CATCOM | ALFA   | Categoria                      |
| USU_JSONDA | ALFA   | Dados brutos JSON              |

---

### Tabela: USU_TAPDLOC

| Campo      | Tipo   | Descrição          |
| ---------- | ------ | ------------------ |
| USU_UUIDSo | ALFA   | UUID da Requisição |
| USU_IDWKR  | ALFA   | ID do trabalhador  |
| USU_SEQID  | Numero | Sequencia          |
| USU_IDASGN | ALFA   | ID da alocação     |
| USU_CODCAR | ALFA   | Código do cargo    |
| USU_TITCAR | ALFA   | Título do cargo    |
| USU_TIPEMP | ALFA   | Tipo de empregado  |
| USU_CODPOS | ALFA   | Código da posição  |
| USU_SETOR  | ALFA   | Setor              |
| USU_GESTOR | ALFA   | Gestor             |
| USU_JORNAD | ALFA   | Jornada            |
| USU_ESTDEP | ALFA   | Status da alocação |
| USU_JSONDA | ALFA   | Dados brutos JSON  |

---

### Tabela: USU_TADPDEP

| Campo      | Tipo | Descrição                           |
| ---------- | ---- | ----------------------------------- |
| USU_UUIDSO | ALFA | Chave da requisição de origem       |
| USU_CODDEP | ALFA | Código do departamento              |
| USU_NOMDEP | ALFA | Nome do departamento                |
| USU_DESDEP | ALFA | Descrição do departamento           |
| USU_CODPAI | ALFA | Código do departamento pai          |
| USU_NOMPAI | ALFA | Nome do departamento pai            |
| USU_ATIVO  | ALFA | Indicador ativo/inativo             |
| USU_DATVIG | DATA | Data de vigência                    |
| USU_CODFIL | ALFA | Código do estabelecimento vinculado |
| USU_NOMFIL | ALFA | Nome do estabelecimento vinculado   |

---

### Tabela: USU_TADPAFA

| Campo      | Tipo   | Descrição                          |
| ---------- | ------ | ---------------------------------- |
| USU_UUIDSO | ALFA   | Chave da requisição de origem      |
| USU_IDWKR  | ALFA   | ID do trabalhador na ADP           |
| USU_ASSOID | ALFA   | OID do associado                   |
| USU_ITEMID | ALFA   | Identificador único do afastamento |
| USU_DATAFA | DATA   | Data de início do afastamento      |
| USU_DURAFA | NUMERO | Duração do afastamento em dias     |
| USU_TIPAFA | ALFA   | Código do tipo de afastamento      |
| USU_DESAFA | ALFA   | Descrição do tipo de afastamento   |
| USU_DATRET | DATA   | Data de retorno do afastamento     |
| USU_STAFA  | ALFA   | Status do afastamento              |

---

## De/Para Novas Integrações

### Organization Departments -> USU_TADPDEP

| Campo ADP                 | Caminho no JSON                       | Campo Senior (USU_TADPDEP) |
| ------------------------- | ------------------------------------- | -------------------------- |
| Chave da requisição       | -                                     | USU_UUIDSO                 |
| Código do departamento    | `departmentCode.codeValue`            | USU_CODDEP                 |
| Nome do departamento      | `departmentCode.shortName`            | USU_NOMDEP                 |
| Descrição                 | `departmentDescription`               | USU_DESDEP                 |
| Código departamento pai   | `parentDepartmentCode.codeValue`      | USU_CODPAI                 |
| Nome departamento pai     | `parentDepartmentCode.shortName`      | USU_NOMPAI                 |
| Ativo/Inativo             | `activeIndicator`                     | USU_ATIVO                  |
| Data de vigência          | `effectiveDate`                       | USU_DATVIG                 |
| Código do estabelecimento | `assignedLocation.nameCode.codeValue` | USU_CODFIL                 |
| Nome do estabelecimento   | `assignedLocation.nameCode.shortName` | USU_NOMFIL                 |

### Worker Leaves -> USU_TADPAFA

| Campo ADP                        | Caminho no JSON               | Campo Senior (USU_TADPAFA) |
| -------------------------------- | ----------------------------- | -------------------------- |
| Chave da requisição              | -                             | USU_UUIDSO                 |
| ID do trabalhador                | `workerID.idValue`            | USU_IDWKR                  |
| OID do associado                 | `associateOID`                | USU_ASSOID                 |
| ID do afastamento                | `itemID`                      | USU_ITEMID                 |
| Data do afastamento              | `effectiveDateTime`           | USU_DATAFA                 |
| Duração (dias)                   | `leaveDuration.quantityValue` | USU_DURAFA                 |
| Código do tipo de afastamento    | `leaveTypeCode.codeValue`     | USU_TIPAFA                 |
| Descrição do tipo de afastamento | `leaveTypeCode.shortName`     | USU_DESAFA                 |
| Data de retorno                  | `leaveReturn.returnDateTime`  | USU_DATRET                 |
| Status do afastamento            | `leaveStatusCode.shortName`   | USU_STAFA                  |

# Back End ADP

## Mapeamento dos objetos JSON das requisições

O serviço SOAP `cadastroWorkers` recebe o payload dentro de `parameters`, com a seguinte estrutura raiz:

```json
{
  "user": "...",
  "password": "...",
  "encryption": 0,
  "parameters": {
    "uuidso": "uuid-da-integracao",
    "tadptra": [],
    "tadpdep": [],
    "tadpafa": []
  }
}
```

O código normaliza o payload em `src/v1/services/g5/cadastro-workers.service.js`, sempre enviando `tadptra`, `tadpdep` e `tadpafa`, mesmo quando algum deles estiver vazio.

### Objetos JSON enviados ao G5

| Objeto JSON | Tipo | Gerado em | Consumido em | Tabela(s) destino |
| ---------- | ---- | --------- | ------------ | ----------------- |
| `parameters.uuidso` | `string` | `WorkersService.intagradeWorkers()` | `cadastroWorkers.uuidso` | `USU_TADPCON.USU_UUIDSO` e chave lógica das demais integrações |
| `parameters.tadpdep[]` | `array` | `DepartmentMapper.toTable()` | `cadastroWorkers.tadpdep` | `USU_TADPDEP` |
| `parameters.tadptra[]` | `array` | `WorkerMapper.toTable()` | `cadastroWorkers.tadptra` | `USU_TADPTRA` |
| `parameters.tadptra[].tadpalt[]` | `array` | `WorkerMapper.toTable()` | `cadastroWorkers.tadptra.tadpalt` | `USU_TADPALT` |
| `parameters.tadptra[].tadpdoc[]` | `array` | `WorkerMapper.toTable()` | `cadastroWorkers.tadptra.tadpdoc` | `USU_TADPDOC` |
| `parameters.tadptra[].tadpend` | `object` | `WorkerMapper.toTable()` | `cadastroWorkers.tadptra.tadpend` | `USU_TADPEND` |
| `parameters.tadptra[].tadpcom[]` | `array` | `WorkerMapper.toTable()` | `cadastroWorkers.tadptra.tadpcom` | `USU_TADPCOM` |
| `parameters.tadptra[].tadploc[]` | `array` | `WorkerMapper.toTable()` | `cadastroWorkers.tadptra.tadploc` | `USU_TAPDLOC` |
| `parameters.tadpafa[]` | `array` | `LeaveMapper.toTables()` | `cadastroWorkers.tadpafa` | `USU_TADPAFA` |

### Estrutura dos objetos por tabela

| Objeto JSON | Campos enviados | Origem no código |
| ---------- | ---------------- | ---------------- |
| `tadpdep[]` | `coddep`, `nomdep`, `desdep`, `codpai`, `nompai`, `ativo`, `datvig`, `codfil`, `nomfil` | `src/v1/mappers/workers/department.mapper.js` |
| `tadptra[]` | `idwkr`, `assoid`, `nomleg`, `nicnam`, `nompre`, `datnas`, `genero`, `estciv`, `civcur`, `codesc`, `escola`, `incato`, `studan`, `nascid`, `nasest`, `nassub`, `naspai`, `nasfor`, `racape`, `nacion`, `datadm`, `trabst`, `tradat`, `jsonda` | `src/v1/mappers/workers/worker.mapper.js` |
| `tadptra[].tadpalt[]` | `idwkr`, `tipald`, `valald`, `jsonda` | `src/v1/mappers/workers/worker.mapper.js` |
| `tadptra[].tadpdoc[]` | `idwkr`, `numdoc`, `tipdoc`, `valdoc`, `orgdoc`, `paisdc`, `stacod`, `expdat`, `jsonda` | `src/v1/mappers/workers/worker.mapper.js` |
| `tadptra[].tadpend` | `idwkr`, `lograd`, `logra2`, `logra3`, `cidade`, `estado`, `subdiv`, `paiscd`, `postal`, `numero`, `bairro`, `ruanom`, `ruatip`, `unidad`, `tipend`, `jsonda` | `src/v1/mappers/workers/worker.mapper.js` |
| `tadptra[].tadpcom[]` | `idwkr`, `tipcom`, `valcom`, `catcom`, `jsonda` | `src/v1/mappers/workers/worker.mapper.js` |
| `tadptra[].tadploc[]` | `idwkr`, `idasgn`, `codcar`, `titcar`, `tipemp`, `codpos`, `setor`, `gestor`, `jornad`, `estdep`, `jsonda` | `src/v1/mappers/workers/worker.mapper.js` |
| `tadpafa[]` | `idwkr`, `assoid`, `itemid`, `datafa`, `durafa`, `tipafa`, `desafa`, `datret`, `stafa` | `src/v1/mappers/workers/leave.mapper.js` |

### Observações importantes sobre o consumo no G5

| Ponto | Comportamento atual |
| ----- | ------------------- |
| Controle da requisição | O G5 sempre grava primeiro `USU_TADPCON` com `uuidso`, data e hora da solicitação. |
| Validação mínima | Se `tadptra`, `tadpdep` e `tadpafa` vierem todos vazios, o G5 retorna erro: `Pelo menos uma integração deve ser informada.` |
| Hierarquia de `tadptra` | Para cada item de `tadptra`, o G5 insere o registro pai em `USU_TADPTRA` e depois processa `tadpalt`, `tadpdoc`, `tadpend`, `tadpcom` e `tadploc`. |
| `tadploc` | O mapper Node monta `tadploc`, mas no `cadastroWorkers.lsp` o `INSERT` em `USU_TAPDLOC` está comentado. Hoje os dados são lidos, porém não persistidos na tabela. |
| Payload vazio por coleção | O Node envia arrays vazios para coleções não utilizadas, evitando ausência de chave no SOAP. |

## Processo do `WorkerController`

### Fluxo do endpoint

1. A rota `POST /v1/middleware/workers` chama `WorkerController.getWorkers()` em `src/v1/routes/index.js`.
2. O controller não lê `body`, `params` nem `query` da requisição. Ele apenas inicia a integração chamando `this.workersService.intagradeWorkers()`.
3. O método `intagradeWorkers()`:
   - gera `uuidso`;
   - lê `LIMITE_ENVIO` e `BATCH_SIZE` das configurações;
   - obtém o token de acesso ADP;
   - integra departamentos;
   - integra workers;
   - retorna o resumo final.
4. Na integração de departamentos, o serviço busca páginas da ADP, transforma cada item com `DepartmentMapper.toTable()` e envia lotes SOAP contendo apenas `tadpdep`.
5. Na integração de workers, o serviço busca páginas da ADP, transforma cada worker com `WorkerMapper.toTable()`, busca afastamentos por `associateOID`, remove duplicidades e envia:
   - um lote SOAP com `tadptra`;
   - um lote SOAP com `tadpafa`.
6. Se tudo ocorrer bem, o controller responde com JSON no formato:

```json
{
  "message": "Integração concluída com sucesso",
  "uuidso": "uuid-gerado",
  "totalWorkers": 0,
  "totalDepartments": 0,
  "totalLeaves": 0
}
```

7. Se ocorrer erro em qualquer etapa, o controller retorna `status` do erro ou `500`, com a mensagem:

```json
{
  "message": "Erro ao integrar os trabalhadores."
}
```

### Responsabilidades de cada camada

| Camada | Responsabilidade |
| ------ | ---------------- |
| `WorkerController` | Expor o endpoint HTTP e converter sucesso/erro em resposta JSON. |
| `WorkersService` | Orquestrar token ADP, paginação, transformação, deduplicação e envio SOAP. |
| `DepartmentMapper`, `WorkerMapper`, `LeaveMapper` | Converter o JSON da ADP para o contrato esperado pelo G5. |
| `CadastroWorkersService` | Montar o envelope SOAP, normalizar o payload e chamar o método `cadastroWorkers`. |
| `cadastroWorkers.lsp` | Validar a entrada e persistir os dados nas tabelas `USU_*`. |
