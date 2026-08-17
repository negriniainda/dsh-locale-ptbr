# STRINGS.md — Revisão da tradução pt-BR

Lista completa para revisão, organizada por namespace. Coluna **English (original)** = texto oficial do DSH; coluna **Português (Brasil)** = tradução deste plugin. Tokens `{nome}` são variáveis e devem ser preservados.

---

## common

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| ok | OK | OK |
| cancel | Cancel | Cancelar |
| close | Close | Fechar |
| copy | Copy | Copiar |
| copied | Copied | Copiado |
| retry | Retry | Tentar novamente |
| loading | Loading… | Carregando… |
| load.failed | Failed to load | Falha ao carregar |
| submit | Submit | Enviar |
| submitting | Submitting… | Enviando… |
| next | Next | Próximo |
| previous | Previous | Anterior |
| skip | Skip | Pular |
| delete | Delete | Excluir |
| edit | Edit | Editar |
| save | Save | Salvar |
| search | Search | Pesquisar |
| more | More | Mais |
| collapse | Collapse | Recolher |
| expand | Expand | Expandir |
| back | Back | Voltar |
| unknown | Unknown | Desconhecido |
| none | None | Nenhum |
| truncated | Truncated | Truncado |

## settings.locale

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| language.title | Language | Idioma |

## settings.agentPreset

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| title | Agent preset | Predefinição de agente |
| description | Applies to sessions you start from now on. Running sessions keep the preset they began with. | Aplica-se às sessões que você iniciar a partir de agora. Sessões em execução mantêm a predefinição com a qual começaram. |
| loading | Loading presets… | Carregando predefinições… |
| error | Could not load agent presets. | Não foi possível carregar as predefinições de agente. |
| userTrust | Custom | Personalizada |
| seatHint | Agent preset for the session you are about to start | Predefinição de agente para a sessão que você está prestes a iniciar |
| headerHint | The agent preset this session runs, fixed when it started | A predefinição de agente que esta sessão executa, fixada quando ela começou |
| nav | Agent presets | Predefinições de agente |
| sectionIntro | A preset is the plugin composition one session's agent runs — its tools, prompt, and capabilities. Duplicate an existing one and make it yours, or let the agent draft one for you in Creator mode. | Uma predefinição é a composição de plugins que o agente de uma sessão executa — suas ferramentas, prompt e capacidades. Duplique uma existente e torne-a sua, ou deixe o agente rascunhar uma para você no modo Criador. |
| builtIn | Built-in | Integrada |
| setDefault | Set as default | Definir como padrão |
| view | View | Ver |
| presetStandardName | Standard mode | Modo padrão |
| presetStandardDescription | Full coding agent with file editing, shell, file and web search, skills, planning, goals, subagents, and workflows. | Agente de codificação completo com edição de arquivos, shell, pesquisa de arquivos e na web, habilidades, planejamento, objetivos, subagentes e fluxos de trabalho. |
| presetCodeName | PTC mode | Modo PTC |
| presetCodeDescription | All Standard mode capabilities, with tools exposed through the Code Mode SDK so the model can combine multi-step operations in one TypeScript program. | Todas as capacidades do modo padrão, com ferramentas expostas pelo SDK do Modo Código para que o modelo combine operações de várias etapas em um único programa TypeScript. |
| presetMinimalName | Minimal mode | Modo mínimo |
| presetMinimalDescription | Two-tool coding agent with persistent bash and str_replace_editor. | Agente de codificação com duas ferramentas: bash persistente e str_replace_editor. |
| presetCordisName | Creator mode | Modo Criador |
| presetCordisDescription | Built for creating custom agent presets, with all Standard mode capabilities plus runtime inspection, plugin experiments, and preset-authoring guidance. | Feito para criar predefinições de agente personalizadas, com todas as capacidades do modo padrão, além de inspeção em tempo de execução, experimentos com plugins e orientação para criação de predefinições. |
| duplicate | Duplicate | Duplicar |
| duplicateUnavailable | This deployment has no writable preset directory | Esta implantação não tem um diretório de predefinições gravável |
| delete | Delete | Excluir |
| presetId | Identifier | Identificador |
| presetIdPlaceholder | my-agent | meu-agente |
| displayName | Name | Nome |
| displayNamePlaceholder | Shown in the picker; defaults to the identifier | Exibido no seletor; por padrão, usa o identificador |
| inUse | In use | Em uso |
| builtInGroup | Built-in | Integradas |
| customGroup | Custom | Personalizadas |
| noDescription | No description. | Sem descrição. |
| brokenBadge | Failed to load | Falha ao carregar |
| brokenNoCopy | A preset that failed to load cannot be duplicated | Uma predefinição que falhou ao carregar não pode ser duplicada |
| copyOf | Copied from | Copiada de |
| composition | Composition (agent.cordis.yml) | Composição (agent.cordis.yml) |
| cancel | Cancel | Cancelar |
| close | Close | Fechar |
| retry | Retry | Tentar novamente |
| copyTitle | Duplicate preset | Duplicar predefinição |
| copyIntro | The whole preset is copied on this machine. The identifier becomes its directory name and cannot be changed later; everything else is edited in the preset's own files. | A predefinição inteira é copiada nesta máquina. O identificador se torna o nome do diretório e não pode ser alterado depois; todo o resto é editado nos próprios arquivos da predefinição. |
| create | Create | Criar |
| creating | Creating… | Criando… |
| creatorDraft | Draft a custom preset with Creator mode | Rascunhar uma predefinição personalizada com o modo Criador |
| openLocation | Open folder | Abrir pasta |
| showLocation | Show location | Mostrar local |
| revealedPathLabel | Preset files: | Arquivos da predefinição: |
| idRequired | Give the preset an identifier. | Dê um identificador à predefinição. |
| idInvalid | Use lowercase letters, digits, and hyphens, starting with a letter or digit. | Use letras minúsculas, dígitos e hífens, começando com uma letra ou dígito. |
| idTaken | A preset with this identifier already exists. | Já existe uma predefinição com este identificador. |
| deleteTitle | Delete this preset? | Excluir esta predefinição? |
| deleteDescription | The preset directory is deleted. Sessions already running on it keep working; new sessions cannot select it. | O diretório da predefinição será excluído. As sessões já em execução nela continuam funcionando; novas sessões não poderão selecioná-la. |
| deleteConfirm | Delete | Excluir |
| deleting | Deleting… | Excluindo… |

## command

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| search.placeholder | Search… | Pesquisar… |
| search.aria | Filter options | Filtrar opções |
| status.loading | Loading options… | Carregando opções… |
| status.applying | Applying… | Aplicando… |
| status.empty | No options | Nenhuma opção |
| overlay.aria | /{command} options | /{command} opções |
| listbox.aria | /{command} matches | /{command} correspondências |

## conversation

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| view.chat | Chat | Conversa |
| hint.plan | describe your task to generate plan | descreva sua tarefa para gerar o plano |
| hint.goal | describe the objective for a long-running task | descreva o objetivo de uma tarefa de longa duração |
| hint.goal.active | goal active — edit / pause / resume / clear | objetivo ativo — editar / pausar / retomar / limpar |
| placeholder.plan | describe your task to generate plan | descreva sua tarefa para gerar o plano |
| placeholder.default | Message the agent | Enviar mensagem ao agente |
| placeholder.unavailable | Session unavailable | Sessão indisponível |
| placeholder.parentOffline | Parent session offline; sending is unavailable but you can still stop the run | Sessão pai offline; o envio está indisponível, mas você ainda pode parar a execução |
| placeholder.hero | Describe what you want to build | Descreva o que você quer construir |
| placeholder.workspace | Choose a workspace to start | Escolha um espaço de trabalho para começar |
| input.commands | Commands | Comandos |
| input.stop | Stop generating | Parar geração |
| input.send | Send message | Enviar mensagem |
| placeholder.steerQueue | Cmd/Ctrl+Enter steers all queued messages | Cmd/Ctrl+Enter envia todas as mensagens da fila |
| input.accessMode | Access mode, current: {name} | Modo de acesso, atual: {name} |
| image.dropTitle | Drag images here to add them | Arraste imagens aqui para adicioná-las |
| image.dropDesc | Up to {count} images, {size} each | Até {count} imagens, {size} cada |
| image.dropBlocked | Images cannot be added right now | Não é possível adicionar imagens agora |
| image.pending | Pending images | Imagens pendentes |
| image.openOriginal | View original | Ver original |
| image.openOriginalLabel | {label}, click to view original | {label}, clique para ver o original |
| image.remove | Remove image {name} | Remover imagem {name} |
| image.scrollLeft | Scroll images left | Rolar imagens para a esquerda |
| image.scrollRight | Scroll images right | Rolar imagens para a direita |
| image.original | Original image | Imagem original |
| image.label | Image | Imagem |
| image.loadFailed | Image failed to load; click to retry | Falha ao carregar a imagem; clique para tentar novamente |
| image.loading | Loading image… | Carregando imagem… |
| image.preview | Original image preview | Pré-visualização da imagem original |
| image.closePreview | Close original image preview | Fechar pré-visualização da imagem original |
| image.serviceUnavailable | Image loading service unavailable | Serviço de carregamento de imagens indisponível |
| image.unsupportedType | Only PNG, JPG, WebP, and GIF images are supported | Apenas imagens PNG, JPG, WebP e GIF são suportadas |
| image.tooMany | A message can include up to {count} images | Uma mensagem pode incluir até {count} imagens |
| image.fileTooLarge | Each image must be smaller than {size} | Cada imagem deve ser menor que {size} |
| image.totalTooLarge | Images exceed {size} in total; remove some and try again | As imagens excedem {size} no total; remova algumas e tente novamente |
| image.tooManyPixels | Image resolution is too high; compress it and try again | A resolução da imagem é muito alta; comprima-a e tente novamente |
| image.modelUnsupported | The current model does not support images; switch to a model that does | O modelo atual não suporta imagens; mude para um modelo que suporte |
| image.subagentUnsupported | Subagent sessions do not support images yet | Sessões de subagente ainda não suportam imagens |
| image.sendFailed | Sending images failed ({reason}); re-add them and try again | Falha ao enviar imagens ({reason}); adicione-as novamente e tente de novo |
| context.aria | {percent} of context used | {percent} do contexto usado |
| context.used | of context used | do contexto usado |
| context.system | System prompt | Prompt do sistema |
| context.tools | Tools | Ferramentas |
| context.messages | Messages | Mensagens |
| stats.counts | {turns} turns · {steps} steps | {turns} turnos · {steps} etapas |
| stats.llm | LLM {duration} | LLM {duration} |
| stats.toolCall | Tool call {duration} | Chamada de ferramenta {duration} |
| stats.ttftAverage | TTFT avg {duration} | TTFT médio {duration} |
| stats.tokensPerSecond | {throughput} tok/s | {throughput} tok/s |
| stats.cacheHit | Cache hit {percent}% | Acerto de cache {percent}% |
| stats.tokens | Input {input} tok · Output {output} tok | Entrada {input} tok · Saída {output} tok |
| settings.enter.title | Enter behavior while busy | Comportamento do Enter quando ocupado |
| settings.enter.description | Busy only; Cmd/Ctrl+Enter uses the other behavior | Somente quando ocupado; Cmd/Ctrl+Enter usa o outro comportamento |
| settings.enter.queue | Queue | Enfileirar |
| settings.enter.steer | Steer | Enviar direto |
| access.confirm.title | Enable Full access? | Ativar Acesso total? |
| access.confirm.description | Full access reduces confirmation steps and lets the agent perform more actions directly, including sensitive operations, file changes, or external commands. Only use it when you trust the current task. | O Acesso total reduz as etapas de confirmação e permite que o agente realize mais ações diretamente, incluindo operações sensíveis, alterações de arquivos ou comandos externos. Use-o somente quando confiar na tarefa atual. |
| access.confirm.acknowledge | I understand the risks and want to continue | Entendo os riscos e quero continuar |
| access.confirm.cancel | Cancel | Cancelar |
| access.confirm.enable | Enable Full access | Ativar Acesso total |
| hero.headline | Into the Unknown | Rumo ao desconhecido |
| hero.preview | Preview | Prévia |
| hero.chooseWorkspace | Choose workspace | Escolher espaço de trabalho |
| session.hierarchy | Session hierarchy | Hierarquia de sessões |
| details.title | Details | Detalhes |
| details.close | Close details | Fechar detalhes |
| details.empty | Click a tool row in the message flow to view its details | Clique em uma linha de ferramenta no fluxo de mensagens para ver os detalhes |
| details.notInWindow | This call is outside the current window | Esta chamada está fora da janela atual |
| details.input | Input | Entrada |
| details.output | Output | Saída |
| details.running | Running… | Em execução… |
| todo.title | To-dos | Tarefas |
| todo.progress.done | {done} completed | {done} concluídas |
| todo.progress.active | {active} in progress | {active} em andamento |
| todo.progress.pending | {pending} pending | {pending} pendentes |
| todo.rowTitle | Update to-do list | Atualizar lista de tarefas |
| todo.completed | {done}/{total} completed | {done}/{total} concluídas |
| chat.loadingHistory | Loading history… | Carregando histórico… |
| chat.loadError | Failed to load history: {message} ({code}) | Falha ao carregar o histórico: {message} ({code}) |
| chat.loadOlder | Load earlier | Carregar anteriores |
| chat.toBottom | Back to bottom | Voltar ao final |
| message.extraBlock | Extra content block | Bloco de conteúdo extra |
| message.contextInjection | Context injection | Injeção de contexto |
| message.contextRecall | Session recall | Recuperação entre sessões |
| message.context.instructions.loaded | loaded | carregado |
| message.context.instructions.added | added | adicionado |
| message.context.instructions.updated | updated | atualizado |
| message.context.instructions.removed | removed | removido |
| message.context.catalog.replaced | Replacement catalog | Catálogo de substituição |
| message.context.catalog.more | … {count} more | … mais {count} |
| message.context.snapshot.supersedes | Supersedes earlier snapshots | Substitui instantâneos anteriores |
| message.context.relay.from | From session {session} | Da sessão {session} |
| message.context.recall.counts | {retained} kept · {omitted} omitted | {retained} mantidos · {omitted} omitidos |
| message.context.recall.truncated | truncated | truncado |
| message.compaction | Context compacted | Contexto compactado |
| message.compaction.running | Compacting context… | Compactando contexto… |
| message.compaction.completed | Compacted {items} history items (~{tokens} tokens) | {items} itens de histórico compactados (~{tokens} tokens) |
| message.compaction.expand | View compaction summary | Ver resumo da compactação |
| message.compaction.unavailable | Compaction summary unavailable | Resumo da compactação indisponível |
| message.unknownSurface | Unknown surface event: {type} | Evento de superfície desconhecido: {type} |
| message.unknownBlock | Unknown content block | Bloco de conteúdo desconhecido |
| message.stopped | Stopped | Parado |
| message.branch | Branch into a new conversation | Ramificar em uma nova conversa |
| message.branchUnavailable | Available only on the last message of a completed turn | Disponível somente na última mensagem de um turno concluído |
| message.retry.active | Retrying model request | Tentando novamente a solicitação do modelo |
| message.retry.cancelled | Model request retry cancelled | Nova tentativa da solicitação do modelo cancelada |
| message.retry.started | Retried model request | Solicitação do modelo tentada novamente |
| message.retry.scheduled | Waiting to retry model request | Aguardando para tentar novamente a solicitação do modelo |
| message.retry.status | {label} ({retry}/{maximum}) · {seconds}s | {label} ({retry}/{maximum}) · {seconds}s |
| message.retry.delay | Retry delay:  | Atraso da nova tentativa:  |
| message.retry.failure | Failure reason:  | Motivo da falha:  |
| message.turnError | This turn failed | Este turno falhou |
| message.maxTokens | Output token limit reached | Limite de tokens de saída atingido |
| message.maxTokens.hint | The reply was cut off; earlier output is preserved in the conversation. Send "continue" to let the model resume. | A resposta foi cortada; a saída anterior está preservada na conversa. Envie "continuar" para o modelo retomar. |
| message.ranFor | Ran for {duration} | Executou por {duration} |
| message.ttft | TTFT {seconds}s | TTFT {seconds}s |
| message.tokensPerSecond | {tps} tok/s | {tps} tok/s |
| duration.seconds | {seconds}s | {seconds}s |
| duration.minutes | {minutes}m {seconds}s | {minutes}min {seconds}s |
| command.running | Running… | Em execução… |
| command.failed | Command failed | Falha no comando |
| command.done | Completed | Concluído |
| command.title | Command | Comando |
| approval.waiting | Waiting for approval | Aguardando aprovação |
| approval.detail.aria | Approval details | Detalhes da aprovação |
| approval.escalation | Tool {toolName} requests privileged execution | A ferramenta {toolName} solicita execução privilegiada |
| approval.reject | Reject | Rejeitar |
| approval.allowOnce | Allow once | Permitir uma vez |
| ask.rowTitle | Ask question | Fazer pergunta |
| ask.waiting | waiting | aguardando |
| ask.cancelled | cancelled | cancelado |
| ask.interrupted | interrupted | interrompido |
| ask.answered | {answered}/{total} answered | {answered}/{total} respondidas |
| bash.running | Running | Em execução |
| bash.failed | Failed | Falhou |
| bash.stopped | Stopped | Parado |
| row.running | Running | Em execução |
| row.failed | Failed | Falhou |
| row.stopped | Stopped | Parado |
| queue.count | {n} queued messages | {n} mensagens na fila |
| queue.edit | Edit queued message | Editar mensagem da fila |
| queue.edit.unsupported | Contains non-text content; editing is not supported yet | Contém conteúdo não textual; a edição ainda não é suportada |
| queue.save | Save queued message | Salvar mensagem da fila |
| queue.cancelEdit | Cancel editing | Cancelar edição |
| queue.remove | Remove queued message | Remover mensagem da fila |
| queue.steer | Steer queued message | Enviar mensagem da fila |
| queue.steer.unavailable | Steering is available only while the agent is running | O envio direto só está disponível enquanto o agente está em execução |
| queue.editFailed | Edit failed: this message may have already started sending. | Falha na edição: esta mensagem pode já ter começado a ser enviada. |
| queue.removeFailed | Removal failed: this message may have already started sending. | Falha na remoção: esta mensagem pode já ter começado a ser enviada. |
| queue.steerFailed | Steering failed. Try again. | Falha no envio direto. Tente novamente. |
| terminal.signal | signal {signal} | sinal {signal} |
| terminal.exitCode | exit code {code} | código de saída {code} |
| terminal.running | Running | Em execução |
| terminal.failed | Failed | Falhou |
| terminal.done | Done | Concluído |
| terminal.noOutput | No output | Sem saída |
| terminal.collapseAria | Collapse output | Recolher saída |
| terminal.expandAria | Expand the remaining {n} output lines | Expandir as {n} linhas de saída restantes |
| terminal.expandRest | … {n} more lines | … mais {n} linhas |
| json.truncated | … truncated, {total} characters total | … truncado, {total} caracteres no total |
| clock.md | {m}/{d} | {d}/{m} |
| clock.ymd | {y}-{m}-{d} | {d}/{m}/{y} |

## cordis

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| row.defineTitle | Register Cordis Plugin | Registrar plugin Cordis |
| row.runTitle | Run Cordis Plugin | Executar plugin Cordis |
| row.updateTitle | Update Cordis Plugin | Atualizar plugin Cordis |
| row.stopTitle | Stop Cordis Plugin | Parar plugin Cordis |
| row.removeTitle | Remove Cordis Plugin | Remover plugin Cordis |
| purpose.missing | (no purpose given) | (sem finalidade informada) |
| status.idle | Ready | Pronto |
| status.awaitingApproval | Awaiting approval | Aguardando aprovação |
| status.failed | Run failed | Falha na execução |
| status.clientPending | Client ready to activate | Cliente pronto para ativar |
| status.running | Running | Em execução |
| status.removed | Removed | Removido |
| status.superseded | Newer run available | Execução mais recente disponível |
| run.removed | This package no longer exists | Este pacote não existe mais |
| run.superseded | A newer run card is available below | Um cartão de execução mais recente está disponível abaixo |
| panel.hint | Run controls live in the Cordis panel above Settings | Os controles de execução ficam no painel Cordis, acima das Configurações |
| panel.plugins.aria | Cordis plugins | Plugins Cordis |
| panel.approvals.aria | Cordis approvals | Aprovações Cordis |
| panel.trigger | Cordis Plugin | Plugin Cordis |
| panel.runningCount | {count} running | {count} em execução |
| panel.title | Cordis plugins | Plugins Cordis |
| panel.empty | No plugins defined yet | Nenhum plugin definido ainda |
| panel.loading | Reading… | Lendo… |
| panel.readFailed | Reading the plugin inventory failed: {message} | Falha ao ler o inventário de plugins: {message} |
| panel.group.current | This session | Esta sessão |
| panel.group.others | Other sessions | Outras sessões |
| panel.version | Version | Versão |
| panel.current | Current: {packageId} | Atual: {packageId} |
| panel.next | Next: {packageId} | Próximo: {packageId} |
| action.approve | Allow | Permitir |
| action.approveOnce | Allow this version only | Permitir somente esta versão |
| action.approvePlugin | Allow future versions of this plugin | Permitir versões futuras deste plugin |
| action.decline | Decline | Recusar |
| action.run | Run | Executar |
| action.stop | Stop | Parar |
| action.remove | Remove | Remover |
| action.retry | Retry | Tentar novamente |
| action.rollback | Roll back | Reverter |
| render.failedAbdicated | Rendering failed in {slot}; the default UI was restored: | Falha ao renderizar em {slot}; a interface padrão foi restaurada: |
| render.failedHeld | Rendering failed in {slot}: | Falha ao renderizar em {slot}: |
| a11y.defining | Defining the plugin | Definindo o plugin |
| a11y.failed | Definition failed | Falha na definição |
| a11y.stopped | Definition interrupted | Definição interrompida |
| body.source | Plugin source | Código-fonte do plugin |
| body.hostCode | Host | Host |
| body.clientCode | Client | Client |
| body.output | Result | Resultado |
| body.copy | Copy | Copiar |
| body.copied | Copied | Copiado |

## deliverables

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| produced.label | Produced | Produzidos |
| produced.moreOne | + 1 file | + 1 arquivo |
| produced.more | + {count} files | + {count} arquivos |
| produced.open | Open {name} | Abrir {name} |
| produced.showInFolder | Show in folder | Mostrar na pasta |

## goal

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| phase.active | Ongoing Goal | Objetivo em andamento |
| phase.paused | Paused Goal | Objetivo pausado |
| phase.blocked | Blocked Goal | Objetivo bloqueado |
| objective.aria | Goal objective | Objetivo |
| commandInput.aria | Command input | Entrada de comando |
| action.save | Save goal | Salvar objetivo |
| action.cancel | Cancel edit | Cancelar edição |
| action.pause | Pause goal | Pausar objetivo |
| action.resume | Resume goal | Retomar objetivo |
| action.edit | Edit goal | Editar objetivo |
| action.clear | Clear goal | Limpar objetivo |

## slash.menu

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| command | Commands | Comandos |
| skill | Skills | Habilidades |
| subagent | Subagents | Subagentes |
| loading | Loading… | Carregando… |
| suggestions.aria | Trigger suggestions | Sugestões de gatilho |

## job

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| count.live.one | {count} background job running | {count} tarefa em segundo plano em execução |
| count.live.other | {count} background jobs running | {count} tarefas em segundo plano em execução |
| count.idle.one | {count} background job | {count} tarefa em segundo plano |
| count.idle.other | {count} background jobs | {count} tarefas em segundo plano |
| list.aria | Background jobs | Tarefas em segundo plano |
| status.running | running | em execução |
| status.stopping | stopping | parando |
| status.completed | completed | concluída |
| status.killed | cancelled | cancelada |
| status.failed | failed | falhou |
| duration.seconds | {seconds}s | {seconds}s |
| duration.minutes | {minutes}m {seconds}s | {minutes}min {seconds}s |
| duration.hours | {hours}h {minutes}m | {hours}h {minutes}min |
| duration.title.live | Running for {duration} | Em execução há {duration} |
| duration.title.done | Took {duration} | Levou {duration} |

## feedback

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| action.like | Good response | Boa resposta |
| action.likeActive | Remove rating | Remover avaliação |
| action.dislike | Bad response | Resposta ruim |
| action.dislikeActive | Remove rating | Remover avaliação |
| note.open | Add a note | Adicionar uma observação |
| note.placeholder | What was good, or what went wrong? (optional) | O que foi bom ou o que deu errado? (opcional) |
| note.save | Save | Salvar |
| note.cancel | Cancel | Cancelar |
| note.aria | Feedback note | Observação do feedback |
| error.conflict | This feedback changed elsewhere; the latest state is shown | Este feedback foi alterado em outro lugar; o estado mais recente está sendo exibido |
| error.load | Could not load feedback | Não foi possível carregar o feedback |
| error.generic | Could not save feedback | Não foi possível salvar o feedback |

## model

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| command.description | Select the model for this conversation | Selecionar o modelo desta conversa |
| option.loadError | Catalog failed to load: {message} | Falha ao carregar o catálogo: {message} |
| trigger.fallback | Select model | Selecionar modelo |
| trigger.selectAria | Select model | Selecionar modelo |
| trigger.aria | Select model, current {model} | Selecionar modelo, atual {model} |
| trigger.ariaEffort | Select model, current {model}, reasoning effort {effort} | Selecionar modelo, atual {model}, esforço de raciocínio {effort} |
| menu.aria | Model and reasoning effort | Modelo e esforço de raciocínio |
| menu.model | Model | Modelo |
| menu.effort | Effort | Esforço |
| effort.providerDefault | Default | Padrão |
| status.loading | Refreshing model list… | Atualizando lista de modelos… |
| error.action | Model operation failed: {message} | Falha na operação do modelo: {message} |
| action.reload | Reload | Recarregar |
| warning.groupLoad | {name} failed to load: {message} | Falha ao carregar {name}: {message} |
| empty.models | No models available. | Nenhum modelo disponível. |
| blocked.composer | This model is unavailable — select one to continue | Este modelo está indisponível — selecione um para continuar |
| empty.efforts | This model provides no reasoning effort levels. | Este modelo não oferece níveis de esforço de raciocínio. |

## settings.permission

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| title | Permission | Permissão |
| description | Choose the default permission mode for new sessions | Escolher o modo de permissão padrão para novas sessões |
| loading | Loading | Carregando |
| unavailable | Unavailable | Indisponível |
| confirm.title | Enable Full access? | Ativar Acesso total? |
| confirm.description | Full access lets new sessions reduce confirmation steps and perform more actions directly, including sensitive operations, file changes, or external commands. Only use it when you trust subsequent tasks. | O Acesso total permite que novas sessões reduzam as etapas de confirmação e realizem mais ações diretamente, incluindo operações sensíveis, alterações de arquivos ou comandos externos. Use-o somente quando confiar nas tarefas seguintes. |
| confirm.acknowledge | I understand the risks and want to continue | Entendo os riscos e quero continuar |
| confirm.cancel | Cancel | Cancelar |
| confirm.enable | Enable Full access | Ativar Acesso total |

## permission.access

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| confirm.title | Enable Full access? | Ativar Acesso total? |
| confirm.description | Full access reduces confirmation steps and lets the agent perform more actions directly, including sensitive operations, file changes, or external commands. Only use it when you trust the current task. | O Acesso total reduz as etapas de confirmação e permite que o agente realize mais ações diretamente, incluindo operações sensíveis, alterações de arquivos ou comandos externos. Use-o somente quando confiar na tarefa atual. |
| confirm.acknowledge | I understand the risks and want to continue | Entendo os riscos e quero continuar |
| confirm.cancel | Cancel | Cancelar |
| confirm.enable | Enable Full access | Ativar Acesso total |

## plan

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| chip.on.aria | Plan mode on, press to turn off | Modo plano ativado, pressione para desativar |
| chip.on.title | Plan mode on — click to turn off (/plan off) | Modo plano ativado — clique para desativar (/plan off) |
| chip.off.aria | Plan mode off, press to turn on | Modo plano desativado, pressione para ativar |
| chip.off.title | Plan mode off — click to turn on (/plan) | Modo plano desativado — clique para ativar (/plan) |

## settings

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| trigger | Settings | Configurações |
| title | Settings | Configurações |
| close | Close | Fechar |
| openDocument | Open configuration file | Abrir arquivo de configuração |
| openDocument.error | Could not open configuration file | Não foi possível abrir o arquivo de configuração |
| general.nav | General | Geral |

## settings.models

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| nav | Models | Modelos |
| title | Models | Modelos |
| intro | Enter your API keys to use models from the following providers. | Insira suas chaves de API para usar modelos dos provedores a seguir. |
| edit | Edit | Editar |
| editProvider | Edit {provider} | Editar {provider} |
| remove | Delete | Excluir |
| removeProvider | Delete {provider} | Excluir {provider} |
| deleteTitle | Delete {provider}? | Excluir {provider}? |
| deleteDescription | Deleting {provider} removes its configuration. Any credential it uses is managed elsewhere and will be kept. | Excluir {provider} remove sua configuração. Qualquer credencial usada por ele é gerenciada em outro lugar e será mantida. |
| deleteDescriptionWithCredential | Deleting {provider} removes its configuration and stored API key. | Excluir {provider} remove sua configuração e a chave de API armazenada. |
| deleteConfirm | Delete {provider} | Excluir {provider} |
| deleting | Deleting {provider}… | Excluindo {provider}… |
| add | Add provider | Adicionar provedor |
| provider | Provider | Provedor |
| close | Close | Fechar |
| cancel | Cancel | Cancelar |
| apply | Apply | Aplicar |
| applying | Applying… | Aplicando… |
| savedProvider | Saved {provider}. | {provider} salvo. |
| credentialConfigured | API key configured | Chave de API configurada |
| credentialMissing | API key missing | Chave de API ausente |
| readOnly | The settings document is read-only in this deployment. | O documento de configurações é somente leitura nesta implantação. |
| loadFailed | Loading the provider directory failed | Falha ao carregar o diretório de provedores |
| conflict | Someone else changed these settings while this card was open. Close it and reopen to edit the current values. | Alguém alterou essas configurações enquanto este cartão estava aberto. Feche-o e reabra para editar os valores atuais. |
| retry | Retry | Tentar novamente |
| keyInput | API key | Chave de API |
| keyPlaceholder | Enter your API key | Insira sua chave de API |
| keyPlaceholderNative | Enter an API key, or leave blank to use environment authentication | Insira uma chave de API ou deixe em branco para usar a autenticação do ambiente |
| keyStored | Configured — enter a new value to replace | Configurada — insira um novo valor para substituir |
| keyEnvLocked | Provided by the launch environment (read-only) | Fornecida pelo ambiente de inicialização (somente leitura) |
| customized | Customized settings | Configurações personalizadas |
| baseUrl | Base URL | URL base |
| baseUrlDefault | Provider default | Padrão do provedor |
| models | Models | Modelos |
| modelsInherited | Using the adapter defaults | Usando os padrões do adaptador |
| modelsCustomized | Customized model catalog | Catálogo de modelos personalizado |
| resetModels | Restore defaults | Restaurar padrões |
| model | Model | Modelo |
| modelId | Model ID | ID do modelo |
| modelName | Display name | Nome de exibição |
| modelNamePlaceholder | Uses the model ID when empty | Usa o ID do modelo quando vazio |
| contextWindow | Context window | Janela de contexto |
| contextWindowPlaceholder | Uses the provider default | Usa o padrão do provedor |
| maxTokens | Max output tokens | Máximo de tokens de saída |
| maxTokensPlaceholder | Uses the provider default | Usa o padrão do provedor |
| modelAdvanced | Capacities | Capacidades |
| addModel | Add model | Adicionar modelo |
| removeModel | Delete model | Excluir modelo |
| modelsEmpty | No models will be shown in the selector. Unlisted IDs can still be sent directly. | Nenhum modelo será exibido no seletor. IDs não listados ainda podem ser enviados diretamente. |
| keyBlank | Enter the API key, or leave the field empty to keep the stored one. | Insira a chave de API ou deixe o campo vazio para manter a armazenada. |
| keyBlankNew | Enter the API key, or leave the field empty if this provider authenticates another way. | Insira a chave de API ou deixe o campo vazio se este provedor autenticar de outra forma. |
| keyIllegalCharacters | This API key is not in a valid format. Please check it. | Esta chave de API não está em um formato válido. Verifique-a. |
| modelIdRequired | Model ID is required. | O ID do modelo é obrigatório. |
| modelIdDuplicate | Model ID must be unique. | O ID do modelo deve ser único. |
| modelNameInvalid | Display name cannot be empty. | O nome de exibição não pode ficar vazio. |
| modelContextInvalid | Context window must be a positive count, like 131072, 256K, or 1M. | A janela de contexto deve ser uma contagem positiva, como 131072, 256K ou 1M. |
| modelMaxTokensInvalid | Max output tokens must be a positive count, like 8192, 64K, or 1M. | O máximo de tokens de saída deve ser uma contagem positiva, como 8192, 64K ou 1M. |
| advancedHint | Other fields live in settings.yaml; edit that section directly. | Os demais campos ficam em settings.yaml; edite essa seção diretamente. |
| modelCapacityInvalid | A capacity must be a number, optionally suffixed K or M. | Uma capacidade deve ser um número, com sufixo K ou M opcional. |
| modelDuplicate | Each model ID may appear once. | Cada ID de modelo pode aparecer uma única vez. |
| modelContextWindow | Context window | Janela de contexto |
| modelMaxTokens | Max output tokens | Máximo de tokens de saída |
| fetchModels | Fetch available models | Buscar modelos disponíveis |
| fetching | Asking the provider… | Perguntando ao provedor… |
| fetchNeedsBaseUrl | Enter the base URL first, then fetch. | Insira a URL base primeiro e depois busque. |
| fetchEmpty | The provider listed no models. Add them by hand. | O provedor não listou modelos. Adicione-os manualmente. |
| fetchTitle | Choose models to add | Escolha os modelos para adicionar |
| fetchDescription | These are the models this provider has available. Choose the ones to add. | Estes são os modelos disponíveis deste provedor. Escolha os que deseja adicionar. |
| fetchAdopt | Add selected | Adicionar selecionados |
| customAdd | Add a custom provider | Adicionar um provedor personalizado |
| customTitle | Custom provider | Provedor personalizado |
| customTag | Custom | Personalizado |
| customRoute | Provider ID | ID do provedor |
| customRouteHint | Lowercase identifier, starting with a letter, that uniquely names this provider in requests and as its credential name. | Identificador em letras minúsculas, iniciando com uma letra, que nomeia este provedor de forma única nas solicitações e como nome da credencial. |
| customRouteInvalid | Start with a lowercase letter; then lowercase letters, digits, and dashes. | Comece com uma letra minúscula; depois, letras minúsculas, dígitos e hífens. |
| customRouteTaken | A provider already uses this ID. | Um provedor já usa este ID. |
| customDisplayName | Display name | Nome de exibição |
| customApi | API protocol | Protocolo de API |
| customApiUnset | Not selected | Não selecionado |
| customNeedsBaseUrl | A custom provider needs a base URL. | Um provedor personalizado precisa de uma URL base. |
| customNeedsModels | A custom provider needs at least one model. | Um provedor personalizado precisa de pelo menos um modelo. |
| create | Create provider | Criar provedor |
| creating | Creating… | Criando… |
| welcomeError | The acknowledgement could not be saved. Please try again. | Não foi possível salvar a confirmação. Tente novamente. |
| onboardingTitle | Add an API key to get started | Adicione uma chave de API para começar |
| onboardingDescription | Configure the official DeepSeek provider to start building. | Configure o provedor oficial DeepSeek para começar a criar. |
| onboardingLater | Configure later | Configurar depois |
| onboardingSave | Save and continue | Salvar e continuar |
| onboardingSaving | Saving… | Salvando… |
| keyRequired | Enter an API key to continue. | Insira uma chave de API para continuar. |

> **welcomeTitle / welcomeBody / welcomeContinue** (aviso de boas-vindas):
>
> - **welcomeTitle** — EN: `Internal Testing Notice` → pt-BR: `Aviso de Teste Interno`
> - **welcomeContinue** — EN: `Continue` → pt-BR: `Continuar`
> - **welcomeBody** — EN:
>   > DeepSeek Harness 0.1 remains in testing for Harness developers. Many areas need further improvement, and we welcome feedback from the developer community. DeepSeek Harness's core plugins and foundational APIs will continue to evolve rapidly over the coming months.
>   >
>   > We look forward to exploring the limits of intelligence with developers around the world, building on open-source, open, reusable, and composable infrastructure. We welcome Harness developers everywhere to join the DSH plugin ecosystem.
>
>   pt-BR:
>   > O DeepSeek Harness 0.1 continua em teste para desenvolvedores do Harness. Muitas áreas ainda precisam de melhorias, e agradecemos o feedback da comunidade de desenvolvedores. Os plugins principais e as APIs fundamentais do DeepSeek Harness continuarão evoluindo rapidamente nos próximos meses.
>   >
>   > Esperamos explorar os limites da inteligência junto com desenvolvedores de todo o mundo, construindo sobre uma infraestrutura de código aberto, aberta, reutilizável e combinável. Convidamos todos os desenvolvedores do Harness a se juntarem ao ecossistema de plugins DSH.

## settings.pluginInventory

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| tab | Plugin list | Lista de plugins |
| loading | Reading plugins… | Lendo plugins… |
| error | Plugins are temporarily unavailable. | Os plugins estão temporariamente indisponíveis. |
| retry | Retry | Tentar novamente |
| search | Search plugins | Pesquisar plugins |
| catalog | Plugin list | Lista de plugins |
| empty | No plugins are available. | Nenhum plugin disponível. |
| emptySearch | No matching plugins. | Nenhum plugin correspondente. |
| enabledTag | Enabled | Ativado |
| disabledTag | Disabled | Desativado |
| configuration | Configuration | Configuração |
| cordis | Cordis status | Estado do Cordis |
| unobserved | Not mounted | Não montado |
| pending | Waiting for dependencies | Aguardando dependências |
| loadingPhase | Loading | Carregando |
| active | Mounted | Montado |
| failed | Mount failed | Falha na montagem |
| unloading | Unloading | Descarregando |

## settings.plugins

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| nav | Plugins | Plugins |
| title | Plugins | Plugins |
| intro | Configure and inspect the plugins installed in this deployment. | Configure e inspecione os plugins instalados nesta implantação. |
| tabs | Plugin views | Visões de plugins |
| configurableTab | Plugin configuration | Configuração de plugins |
| empty | This deployment exposes no plugin settings. | Esta implantação não expõe configurações de plugins. |
| overridden | Overridden | Substituído |
| reset | Reset to default | Restaurar padrão |
| readOnly | This deployment stores settings read-only. | Esta implantação armazena as configurações somente leitura. |
| expand | Show settings | Mostrar configurações |
| collapse | Hide settings | Ocultar configurações |
| save | Save | Salvar |
| saving | Saving… | Salvando… |
| discard | Discard | Descartar |
| unsaved | Unsaved | Não salvo |
| saveFailed | The deployment did not accept these values; they were left for you to correct. | A implantação não aceitou esses valores; eles foram mantidos para você corrigir. |
| invalidNumber | Enter a number, or leave blank to use the default. | Digite um número ou deixe em branco para usar o padrão. |
| bashTitle | Shell | Shell |
| bashDescription | Limits every command the agent runs. | Limita cada comando que o agente executa. |
| bashTimeoutMs | Command timeout (ms) | Tempo limite do comando (ms) |
| bashTimeoutMsHint | How long one command may run before it is terminated. | Quanto tempo um comando pode executar antes de ser encerrado. |
| bashMaxOutputBytes | Output cap per stream (bytes) | Limite de saída por fluxo (bytes) |
| bashMaxOutputBytesHint | Output beyond this spills to a temporary file rather than being lost. | A saída excedente vai para um arquivo temporário em vez de ser perdida. |
| agentLoopTitle | Agent loop | Loop do agente |
| agentLoopDescription | How the agent dispatches tool calls. | Como o agente despacha chamadas de ferramenta. |
| agentLoopMaxParallel | Parallel tool calls | Chamadas de ferramenta paralelas |
| agentLoopMaxParallelHint | Upper bound on parallel-safe calls running at once within one step. | Limite superior de chamadas paralelas seguras executando de uma vez em uma etapa. |
| webSearchTitle | Web search | Pesquisa na web |
| webSearchDescription | The DeepSeek search provider. | O provedor de pesquisa DeepSeek. |
| webSearchApiKey | API key | Chave de API |
| webSearchApiKeyHint | Stored outside the settings file. Leave blank to keep the current key. | Armazenada fora do arquivo de configurações. Deixe em branco para manter a chave atual. |
| webSearchApiKeySet | A key is configured. | Uma chave está configurada. |
| webSearchApiKeyUnset | No key is configured; search is unavailable until one is. | Nenhuma chave configurada; a pesquisa fica indisponível até que uma seja definida. |
| webSearchBaseUrl | Endpoint | Endpoint |
| webSearchBaseUrlHint | Leave blank to use the provider default. | Deixe em branco para usar o padrão do provedor. |
| webSearchMaxUses | Max searches per request | Pesquisas máximas por solicitação |
| webSearchMaxUsesHint | How many times one request may search before it must answer. | Quantas vezes uma solicitação pode pesquisar antes de precisar responder. |

## sidebar

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| session.new | New Session | Nova sessão |
| session.new.label | New session | Nova sessão |
| toggle.open | Open sidebar | Abrir barra lateral |
| toggle.collapse | Collapse sidebar | Recolher barra lateral |

## skill

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| row.running | Loading skill | Carregando habilidade |
| row.failed | Skill load failed | Falha ao carregar habilidade |
| row.stopped | Skill load stopped | Carregamento da habilidade interrompido |
| row.instructions | Instructions | Instruções |
| menu.userOnly | user-only | somente usuário |

## subagent

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| diagnostic.corrupt | corrupted session record | registro de sessão corrompido |
| diagnostic.unsupported | unsupported subagent record version | versão de registro de subagente não suportada |
| diagnostic.unavailable | session record temporarily unavailable | registro de sessão temporariamente indisponível |
| duration.seconds | {seconds}s | {seconds}s |
| duration.minutes | {minutes}m {seconds}s | {minutes}min {seconds}s |
| duration.hours | {hours}h {minutes}m {seconds}s | {hours}h {minutes}min {seconds}s |
| duration.days | {days}d | {days}d |
| duration.daysHours | {days}d {hours}h | {days}d {hours}h |
| duration.months | ~{months}mo | ~{months} meses |
| duration.monthsDays | ~{months}mo {days}d | ~{months} meses {days}d |
| duration.years | ~{years}y | ~{years} anos |
| duration.yearsMonths | ~{years}y {months}mo | ~{years} anos {months} meses |
| duration.exactDays | {days}d {hours}h {minutes}m {seconds}s | {days}d {hours}h {minutes}min {seconds}s |
| duration.exactTitle | Total active duration: {duration} | Duração ativa total: {duration} |
| loading.label | Loading subagents… | Carregando subagentes… |
| loading.aria | Loading subagents | Carregando subagentes |
| load.error | Unable to load subagents | Não foi possível carregar os subagentes |
| retry | Retry | Tentar novamente |
| mode.oneShot | one-shot | one-shot |
| mode.continuable | continuable | continuável |
| activity.running | running | em execução |
| activity.inactive | not running | não está em execução |
| branch.collapse | Collapse {label} descendants | Recolher descendentes de {label} |
| branch.expand | Expand {label} descendants | Expandir descendentes de {label} |
| count.total.one | {count} subagent | {count} subagente |
| count.total.other | {count} subagents | {count} subagentes |
| count.running.one | {count} subagent running | {count} subagente em execução |
| count.running.other | {count} subagents running | {count} subagentes em execução |
| tree.aria | Subagent sessions | Sessões de subagentes |
| readonly.oneShot.title | One-shot subagent record | Registro de subagente one-shot |
| readonly.title | This subagent is read-only for now | Este subagente é somente leitura por enquanto |
| readonly.oneShot.body | One-shot tasks do not accept follow-ups; review the full execution record here. | Tarefas one-shot não aceitam acompanhamentos; revise o registro completo de execução aqui. |
| readonly.body | The parent session is offline; reopen it to continue sending messages. | A sessão pai está offline; reabra-a para continuar enviando mensagens. |

## settings.theme

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| appearance.title | Appearance | Aparência |
| appearance.light | Light | Claro |
| appearance.dark | Dark | Escuro |
| appearance.system | System | Sistema |

## trajectory

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| view.trajectory | Trajectory | Trajetória |
| toolbar.aria | Trajectory toolbar | Barra de ferramentas da trajetória |
| toolbar.duration | Duration | Duração |
| toolbar.useActualDuration | Use actual duration | Usar duração real |
| toolbar.useEqualWidth | Use equal-width operations | Usar operações de largura igual |
| toolbar.actualTime | Actual time | Tempo real |
| toolbar.turns | Turns | Turnos |
| toolbar.expandTurns | Expand turns | Expandir turnos |
| toolbar.collapseTurns | Collapse turns | Recolher turnos |
| toolbar.calls | Calls | Chamadas |
| toolbar.expandCalls | Expand calls | Expandir chamadas |
| toolbar.collapseCalls | Collapse calls | Recolher chamadas |
| toolbar.search | Search trajectory | Pesquisar trajetória |
| toolbar.searchPlaceholder | Search | Pesquisar |

## question

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| error.incomplete | Please complete this question first. | Primeiro, conclua esta pergunta. |
| error.unanswered | Please select an option or enter a custom answer. | Selecione uma opção ou digite uma resposta personalizada. |
| nav.prev | Previous question | Pergunta anterior |
| nav.next | Next question | Próxima pergunta |
| nav.minimize | Collapse the question card | Recolher o cartão de pergunta |
| nav.maximize | Expand the question card | Expandir o cartão de pergunta |
| nav.cancel | Dismiss all questions | Dispensar todas as perguntas |
| option.recommended | Recommended | Recomendado |
| custom.placeholder | Type your answer | Digite sua resposta |
| action.skip | Skip this question | Pular esta pergunta |
| action.next | Next | Próxima |
| plan.header | Plan review | Revisão do plano |
| plan.approve | Approve | Aprovar |
| plan.decline | Refuse | Recusar |
| plan.discuss | Chat about it | Conversar sobre isso |

## workflowRun

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| run.title | {name} | {name} |
| run.members.one | {count} member | {count} membro |
| run.members.other | {count} members | {count} membros |
| run.empty | No members started | Nenhum membro iniciado |
| phase.unassigned | Unphased | Sem fase |
| phase.empty | Empty phase name | Nome de fase vazio |
| statusCount.running | Running {count} | Em execução {count} |
| statusCount.completed | Completed {count} | Concluídos {count} |
| statusCount.failed | Failed {count} | Falharam {count} |
| statusCount.cancelled | Cancelled {count} | Cancelados {count} |
| statusCount.interrupted | Interrupted {count} | Interrompidos {count} |
| member.empty | Empty member name | Nome de membro vazio |
| member.open | Open {name} | Abrir {name} |
| status.running | Running | Em execução |
| status.completed | Completed | Concluído |
| status.failed | Failed | Falhou |
| status.cancelled | Cancelled | Cancelado |
| status.interrupted | Interrupted | Interrompido |

## workspace

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| group.ungrouped | Ungrouped | Não agrupado |
| session.new | New Session | Nova sessão |
| section.workspaces | Workspaces | Espaços de trabalho |
| section.sessions | Sessions | Sessões |
| viewOptions.label | View options | Opções de visualização |
| groupBy.label | Group by | Agrupar por |
| groupBy.workspace | WorkSpace | Espaço de trabalho |
| groupBy.flat | In one list | Em uma lista |
| orderBy.label | Order by | Ordenar por |
| orderBy.manual | Manual | Manual |
| orderBy.updated | Last updated | Atualizado recentemente |
| sessions.expand | Show {n} more sessions | Mostrar mais {n} sessões |
| sessions.collapse | Show less | Mostrar menos |
| empty.none | No sessions yet | Nenhuma sessão ainda |
| empty.noMatches | No matches | Nenhuma correspondência |
| workspace.add | Add workspace | Adicionar espaço de trabalho |
| search.sessions.aria | Search sessions | Pesquisar sessões |
| search.placeholder | Search sessions... | Pesquisar sessões... |
| search.clear | Clear search | Limpar pesquisa |
| search.results.aria | Search results | Resultados da pesquisa |
| search.pending | Searching session history… | Pesquisando histórico de sessões… |
| search.unavailable | Content search is temporarily unavailable. Showing name matches. | A pesquisa de conteúdo está temporariamente indisponível. Exibindo correspondências por nome. |
| search.noMatches | No matching sessions | Nenhuma sessão correspondente |
| search.hasMore | Showing the first {n} results. Narrow your search. | Exibindo os primeiros {n} resultados. Refine sua pesquisa. |
| menu.addWorkspace | Add workspace… | Adicionar espaço de trabalho… |
| picker.loading | Loading workspaces… | Carregando espaços de trabalho… |
| conflict.named | A workspace named “{name}” already exists. | Já existe um espaço de trabalho chamado “{name}”. |
| folderError.title | Couldn’t open folder | Não foi possível abrir a pasta |
| folderError.retry | Choose again | Escolher novamente |
| rename | Rename | Renomear |
| rename.workspace.title | Rename workspace | Renomear espaço de trabalho |
| rename.session.title | Rename session | Renomear sessão |
| field.workspaceName | Workspace name | Nome do espaço de trabalho |
| field.sessionName | Session name | Nome da sessão |
| delete.workspace | Delete workspace | Excluir espaço de trabalho |
| delete.desc | This removes “{name}” from the workspace list. The folder and session logs will be kept. Its sessions will appear under Ungrouped. | Isso remove “{name}” da lista de espaços de trabalho. A pasta e os registros de sessão serão mantidos. Suas sessões aparecerão em “Não agrupado”. |
| delete.pending | Deleting workspace… | Excluindo espaço de trabalho… |
| menu.fork | Fork session | Bifurcar sessão |
| menu.archiveSession | Archive session | Arquivar sessão |
| sessions.count.one | {n} session | {n} sessão |
| sessions.count.other | {n} sessions | {n} sessões |
| actions.workspace.aria | Workspace actions for {name} | Ações do espaço de trabalho {name} |
| actions.session.aria | Session actions for {name} | Ações da sessão {name} |
| actions.newSession.aria | New session in {name} | Nova sessão em {name} |
| status.running | Running | Em execução |
| status.subagentsRunning.one | {n} subagent running | {n} subagente em execução |
| status.subagentsRunning.other | {n} subagents running | {n} subagentes em execução |
| status.idle | Idle | Ocioso |
| status.waitingApproval | Waiting for approval | Aguardando aprovação |
| status.planReview | Plan awaiting review | Plano aguardando revisão |
| status.waitingAnswer | Waiting for answer | Aguardando resposta |
| status.completed | Completed | Concluído |
| hover.created | Created {time} | Criado em {time} |
| hover.copied | Copied | Copiado |
| date.ymd | {y}-{m}-{d} | {d}/{m}/{y} |
| time.now | now | agora |
| time.minutes | {n}min | {n}min |
| time.hours | {n}h | {n}h |
| time.days | {n}d | {n}d |
| time.months | {n}mo | {n} meses |
| time.years | {n}y | {n} anos |
| time.ago | {t} ago | há {t} |

## session-log-download

| Chave | English (original) | Português (Brasil) |
|---|---|---|
| dialog.preparingTitle | Exporting Session | Exportando sessão |
| dialog.preparingDescription | Preparing a ZIP containing this Session, its sub-Sessions, and attachments. | Preparando um ZIP contendo esta sessão, suas subsessões e anexos. |
| dialog.successTitle | Session download started | Download da sessão iniciado |
| dialog.successDescription | The browser is downloading the Session ZIP. | O navegador está baixando o ZIP da sessão. |
| dialog.errorTitle | Session export failed | Falha ao exportar a sessão |
| dialog.close | Close | Fechar |
| dialog.commandFailed | Could not start the Session export. | Não foi possível iniciar a exportação da sessão. |
