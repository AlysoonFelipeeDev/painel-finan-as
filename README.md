## FinOps Plataforma

Dashboard de gestão financeira desenvolvida em React e TypeScript, focada em organização, boas práticas e experiência do usuário. Ideal para demonstrar domínio de front-end moderno em um contexto de FinOps (Financial Operations).

### Sobre o Projeto

A **FinOps Plataforma** é uma aplicação web que oferece uma **dashboard de gestão financeira** para acompanhamento de receitas, despesas e saldo.  
O foco principal é proporcionar uma visão clara e organizada das finanças, com **filtros, paginação e feedback visual** para as principais ações do usuário.

Além de servir como ferramenta de controle financeiro, o projeto foi estruturado para ser um **bom exemplo de portfólio**, destacando:

- **Organização de pastas** em `src/` (componentes, contextos, hooks, serviços, estilos, etc.).
- **Componentização reutilizável** para cards, tabelas e elementos visuais.
- **Gestão de estado global** com Context API.
- **Boas práticas de tipagem com TypeScript**.

### Tecnologias Utilizadas

- **React**: Construção da interface e componenteização.
- **TypeScript**: Tipagem estática para maior segurança e manutenibilidade do código.
- **Styled Components**: Estilização baseada em componentes, com possibilidade de theming.
- **Axios**: Camada de comunicação HTTP para consumo de APIs.
- **Context API**: Gestão de estado global (transações, filtros, paginação, etc.).
- **SweetAlert2**: Exibição de alertas, confirmações e feedbacks visuais amigáveis.
- **Phosphor Icons**: Biblioteca de ícones para enriquecer a interface.

### Arquitetura e Organização do Código

O projeto segue uma organização pensada para facilitar escalabilidade, leitura e manutenção do código.  
Uma estrutura típica de pastas em `src/` pode ser:

- **`src/components/`**: Componentes reutilizáveis da interface (tabelas, cards, botões, modais, header, etc.).
- **`src/contexts/`**: Contextos globais, como o contexto de transações/finanças.
- **`src/hooks/`**: Custom Hooks responsáveis por encapsular lógicas específicas (filtros, paginação, etc.).
- **`src/services/`**: Configuração do `Axios` e chamadas de API (quando aplicável).
- **`src/styles/`**: Estilos globais, temas e configuração do `Styled Components`.
- **`src/utils/`**: Funções auxiliares, como formatadores de moeda.

Essa organização reforça boas práticas de **separação de responsabilidades**, deixando claro onde cada tipo de código deve viver e facilitando a evolução do projeto.

### Destaques Técnicos

- **Custom Hooks para Filtros e Paginação**  
  A lógica de **filtros** (Receitas, Despesas, Todos) e **paginação** é extraída para **Custom Hooks**, evitando duplicação de código e tornando os componentes mais simples e focados na renderização.

- **useMemo para Otimização de Cálculos**  
  Cálculos derivados, como **total de receitas, total de despesas e saldo final**, são otimizados com `useMemo` dentro do **Contexto de transações**.  
  Isso evita recomputações desnecessárias sempre que o estado muda, melhorando a performance e deixando claro quais valores são derivados do estado base.

- **Context API para Estado Global**  
  O Contexto centraliza as informações de transações, filtros ativos e ações (criar/excluir transações), permitindo que múltiplos componentes acessem os dados sem prop drilling.

- **Feedback Visual com SweetAlert2**  
  A criação e exclusão de transações disparam **toasts/alertas** amigáveis, ajudando o usuário a entender o resultado de cada ação (sucesso, erro, confirmações).

### Funcionalidades da Aplicação

- **Listagem de Transações**
  - Exibe uma tabela ou cards com as transações cadastradas.
  - Mostra campos como descrição, tipo (Receita/Despesa), valor e data.

- **Filtros Dinâmicos**
  - Filtro por **Receitas**, **Despesas** ou **Todas** as transações.
  - Integração dos filtros com os Custom Hooks e o Contexto global.

- **Paginação**
  - Navegação entre páginas de transações para evitar listas muito longas.
  - Controle de página atual e itens por página encapsulado em Custom Hooks.

- **Criação de Transações**
  - Formulário para cadastrar novas receitas e despesas.
  - Integração com Context API e/ou serviço de API via Axios.
  - Feedback visual (toasts/alertas) ao criar com sucesso ou em caso de erro.

- **Exclusão de Transações**
  - Ação para remover transações existentes.
  - Confirmação visual com SweetAlert2 (quando aplicável).
  - Atualização da listagem e dos totais em tempo real.

- **Cálculos Resumidos**
  - Cálculo de **total de receitas**, **total de despesas** e **saldo**.
  - Otimização com `useMemo` para evitar recalcular a cada renderização desnecessária.


### Qualidade de Código e Boas Práticas

- **Tipagem forte com TypeScript**, reduzindo erros em tempo de desenvolvimento.
- **Componentes coesos e reutilizáveis**, facilitando manutenção e evolução.
- **Separação clara de responsabilidades** (UI, estado, lógica de negócio, serviços).
- **Uso de hooks modernos do React** (`useState`, `useEffect`, `useContext`, `useMemo`, Custom Hooks).
- **Estilização consistente** com `Styled Components`, permitindo temas e fácil ajuste visual.

Essa combinação faz da **FinOps Plataforma** um projeto sólido para compor o portfólio de um desenvolvedor **Junior**, evidenciando conhecimento em React moderno, organização de código e boas práticas de desenvolvimento front-end.


