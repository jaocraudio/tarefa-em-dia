# Tarefa em Dia

Gerenciador de tarefas web desenvolvido como projeto prático de **Introdução a DevOps**.

## Objetivo

Demonstrar como práticas de desenvolvimento, testes automatizados, integração contínua (CI) e entrega contínua (CD) podem trabalhar juntas.

## Funcionalidades

- Adicionar tarefas.
- Listar tarefas.
- Marcar tarefas como concluídas ou pendentes.
- Excluir tarefas.
- Filtrar todas, pendentes e concluídas.
- Salvar os dados no navegador usando `localStorage`.

## Tecnologias

HTML, CSS, JavaScript (ES Modules), Node.js Test Runner, Git, GitHub Actions e GitHub Pages.

## Como executar localmente

1. Instale o Node.js 20 ou superior.
2. Abra a pasta do projeto no VS Code.
3. No terminal, execute:

   ```bash
   npm test
   ```

4. Para abrir a aplicação, use a extensão Live Server no VS Code ou outro servidor estático local. Também é possível abrir `index.html` diretamente em navegadores modernos, mas um servidor local é recomendado para módulos JavaScript.

## Como funcionam os testes

Os testes ficam em `tests/taskLogic.test.js` e verificam criação, validação, adição, conclusão, exclusão e filtragem de tarefas.

Execute todos com:

```bash
npm test
```

## Pipeline CI/CD

O arquivo `.github/workflows/ci-cd.yml` configura o GitHub Actions:

1. A cada `push` na branch `main`, o GitHub baixa o código.
2. Configura o Node.js.
3. Executa `npm test`.
4. Se os testes passarem, o job de publicação prepara e envia os arquivos ao GitHub Pages.
5. O job de publicação depende do job de testes (`needs: test`), portanto não publica se os testes falharem.

## Como habilitar o GitHub Pages

Depois de enviar o projeto ao GitHub:

1. Abra o repositório.
2. Entre em **Settings > Pages**.
3. Em **Build and deployment**, selecione **GitHub Actions** como fonte.
4. Faça um `push` na branch `main` ou execute o workflow manualmente na aba **Actions**.
5. Após a execução bem-sucedida, consulte o endereço publicado no job de implantação.

## Demonstração de falha e correção

Para a apresentação, a equipe pode introduzir temporariamente um erro em uma regra testada de `taskLogic.js`, por exemplo, alterar o retorno de `filterTasks` para produzir um resultado incorreto. Faça commit e push para `main`: os testes devem falhar e o job de publicação não deve iniciar.

Depois, reverta a alteração, faça outro commit e push. Os testes devem passar e a publicação deve ser executada.

**Atenção:** faça essa demonstração em um momento combinado pela equipe e confirme antes que o site já está publicado e que o workflow está funcionando.

## Divisão de tarefas

Preencher com os nomes e as contribuições reais dos integrantes do grupo antes da entrega.

| Integrante    | Contribuição |
Samanda         |	Organização e documentação do projeto
João Carlos     |	Desenvolvimento da aplicação e gerenciamento do repositório GitHub
Paulo Cesar     |	Desenvolvimento e implementação de funcionalidades
Gabriel Henrique|	Criação e implementação dos testes automatizados
Adriano         |	Configuração do GitHub Actions e automação do CI/CD
Mikael          |	Configuração do GitHub Pages, apresentação e demonstração

## Relação com DevOps

O projeto demonstra colaboração por meio do GitHub, automação dos testes pelo GitHub Actions, feedback rápido quando um teste falha e publicação automatizada após a aprovação dos testes. O exemplo é didático e não representa uma infraestrutura de produção completa.

## Referências para aprofundamento

- GitHub Docs — GitHub Actions: https://docs.github.com/actions
- GitHub Docs — GitHub Pages: https://docs.github.com/pages
- Manifesto para Desenvolvimento Ágil de Software: https://agilemanifesto.org/iso/ptbr/manifesto.html
- PRESSMAN, Roger S.; MAXIM, Bruce R. Engenharia de Software: uma abordagem profissional.
- SOMMERVILLE, Ian. Engenharia de Software.
