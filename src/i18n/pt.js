/**
 * i18n/pt.js
 * Strings em Português (BR).
 *
 * Recebe `ADMIN`, o rótulo do servidor que os comandos administrativos
 * operam — ele vem da configuração, para as mensagens não dizerem o nome de um
 * servidor específico num bot hospedado para outro.
 */

module.exports = ({ ADMIN }) => ({
  // Locale para formatação de números (ex: 10.000 vs 10,000)
  locale:                  'pt-BR',

  player_not_found:        '❌ Jogador não encontrado.',
  error_generic:           '❌ Ocorreu um erro ao buscar os dados.',
  no_link_set:             '❌ Você não tem um link definido. Use `/link set` ou informe o nome do jogador.',
  cooldown_wait:           (secs) => `⏳ Calma aí! Tente de novo em **${secs}s**.`,

  // ── Comandos por texto (prefixo) ──────────────────────────────────────────
  // Só aparecem no modo `k!comando`: no slash o próprio Discord valida antes
  // de a interação chegar aqui.
  prefix_usage:            (usage) => `❌ Uso: \`${usage}\``,
  prefix_missing_option:   (name, usage) => `❌ Faltou informar \`${name}\`.\n-# Uso: \`${usage}\``,
  prefix_extra_args:       (usage) => `❌ Argumentos demais. Se o nome tem espaço, use aspas: \`"nome com espaço"\`.\n-# Uso: \`${usage}\``,
  prefix_invalid_choice:   (name, accepted) => `❌ Valor inválido para \`${name}\`. Aceita: ${accepted}.`,
  prefix_unknown_flag:     (flag, accepted) => `❌ Não conheço a flag \`${flag}\`. Nesse comando dá para usar: ${accepted}.`,
  prefix_no_flags:         (flag, usage) => `❌ Esse comando não tem flags como \`${flag}\`.\n-# Uso: \`${usage}\``,
  prefix_invalid_integer:  (name) => `❌ \`${name}\` precisa ser um número inteiro.`,
  prefix_invalid_number:   (name) => `❌ \`${name}\` precisa ser um número.`,
  prefix_out_of_range:     (name, range) => `❌ \`${name}\` está fora do limite (${range}).`,
  prefix_too_long:         (name, max) => `❌ \`${name}\` passou de ${max} caracteres.`,
  prefix_too_short:        (name, min) => `❌ \`${name}\` precisa ter pelo menos ${min} caracteres.`,
  prefix_invalid_boolean:  (name) => `❌ \`${name}\` aceita só sim/não.`,
  prefix_user_not_found:   (name) => `❌ Não achei o usuário em \`${name}\` — mencione a pessoa (@fulano) ou passe o ID.`,
  prefix_guild_only:       '❌ Esse comando só funciona dentro de um servidor.',
  prefix_no_permission:    '❌ Você não tem permissão para usar esse comando.',
  // Resposta ao prefixo digitado sozinho — quem faz isso está tateando o bot.
  prefix_welcome:          (prefix) =>
    '👋 Oi! Eu mostro estatísticas de osu! aqui no Discord.\n' +
    'Comece com `/link set <seu nick>` — depois disso `/profile`, `/recent` e `/topplays` já sabem quem você é.\n' +
    `Para ver tudo que eu faço, use \`/help\` (ou \`${prefix}help\`).`,

  // ── /help ─────────────────────────────────────────────────────────────────
  // A ordem e o agrupamento dos comandos ficam no próprio commands/user/help.js;
  // aqui é só o texto de cada um.
  help_title:              'Comandos do KurataniBot',
  help_intro:              'Estatísticas de osu! no Discord.\n' +
                           'Use `/link set` uma vez e os outros comandos já sabem quem você é.',
  help_group_stats:        '📊 Perfil e plays',
  help_group_pp:           '💭 PP e simulações',
  help_group_config:       '⚙️ Configuração',
  help_group_admin:        `🛡️ Administração do ${ADMIN}`,
  help_cmd_profile:        'Perfil do jogador: ranks, acc e a melhor play.',
  help_cmd_recent:         'Últimas plays, incluindo as que falharam.',
  help_cmd_topplays:       'Melhores plays, 5 por página.',
  help_cmd_nochoke:        'Top plays recalculadas como se todo choke tivesse sido FC.',
  help_cmd_topif:          'Mostra como as top plays ficariam com outros mods.',
  help_cmd_matchcost:      'O desempenho de cada jogador numa partida multiplayer (fórmula do Bathbot).',
  help_cmd_score:          'Scores num mapa, com o PP que cada um valeria com FC.',
  help_cmd_compare:        'Compara dois jogadores lado a lado.',
  help_cmd_leaderboard:    'Ranking de pp do servidor, 10 por página.',
  help_cmd_topscores:      'Melhores plays do servidor inteiro (só bancho.py).',
  help_cmd_whatif:         'Quanto PP você ganharia com uma play nova.',
  help_cmd_pp:             'O que falta para chegar a um total de PP.',
  help_cmd_map:            'Um mapa, com o PP que um FC nele daria de 95% a 100%.',
  help_cmd_simulate:       'Quanto PP daria uma play específica num mapa.',
  help_cmd_link:           'Vincula sua conta do osu! ao Discord.',
  help_cmd_language:       'Muda o idioma: Português, English ou Русский.',
  help_cmd_builder:        'Escolhe o que aparece no embed do /recent, com prévia.',
  help_cmd_nominate:       'Nomeia mapas para mudar de status.',
  help_cmd_moderate:       'Consulta e restringe contas.',
  help_cmd_wipe:           'Apaga os scores de uma conta num modo (irreversível).',
  help_cmd_scorewipe:      'Apaga um único score de um jogador, ou todas as plays dele num mapa.',
  help_cmd_invitecode:     'Gera um código de convite do Daycore.',
  help_cmd_staff:          'Gerencia os vínculos de staff.',
  help_cmd_role:           'Dá e tira cargos do servidor.',
  help_cmd_group:          'Põe e tira jogadores de grupos de leaderboard.',
  help_servers:            '🌐 Servidores disponíveis',
  help_modo:               'Em servidor com Relax, `modo:` escolhe VN ou RX (`-vn`, `-rx`). Dá pra fixar no `/link`.',
  help_prefix:             '⌨️ Comandos por texto',
  help_prefix_body:        (prefix) => `Os mesmos comandos funcionam escritos: \`${prefix}rs mrekk\`.`,
  help_footer:             'Nos comandos com páginas, use ◀️ ▶️ para navegar.',

  profile_unranked:        'Unranked',
  profile_acc:             'Acc',
  profile_level:           'Level',
  profile_playcount:       'Playcount',
  profile_hours:           (n) => `${n} h`,
  profile_max_combo:       'Max Combo',
  profile_grades:          'Notas',
  profile_top_play:        'Top play',
  profile_no_play:         'Nenhuma play encontrada.',
  profile_online:          '🟢 Online agora',
  profile_last_seen:       (ts) => `🔴 Visto ${ts}`,
  profile_joined:          (date, ago) => `Entrou em ${date} (${ago})`,
  profile_footer:          (label) => `osu! Stats • ${label}`,
  profile_refresh_error:   '⚠️ Não deu para atualizar o perfil — mostrando os últimos dados buscados.',

  topplays_none:           'Nenhuma play encontrada.',
  // `osu` sozinho, sem a palavra "Modo": o bot só atende osu!standard (o
  // ruleset está fixo na URL da API), e no dia em que atender outro o valor
  // vira osu!taiko / osu!catch / osu!mania, que já se explicam sozinhos.
  //
  // `recorte` ("12/100 plays") só chega quando um filtro tirou alguma play, e
  // não passa pelo i18n: é número com a unidade junto, como as linhas do
  // ranking (ver a nota em leaderboard_title).
  topplays_footer:         (page, total, label, recorte = null) =>
    [`Página ${page}/${total}`, recorte, 'osu', label].filter(Boolean).join(' • '),
  topplays_none_match:     'Nenhuma play passa por esses filtros.',
  topplays_bad_mods:       (input) => `❌ Não reconheci nenhum mod em \`${input}\`. Use os acrônimos (\`HDDT\`), ou \`NM\` para plays sem mod.`,
  topplays_error:          'Erro ao buscar as top plays.',
  topplays_refresh_error:  '⚠️ Não deu para atualizar o top — mostrando os últimos dados buscados.',
  pagination_not_yours:    '❌ Apenas quem usou o comando pode navegar entre as páginas.',
  pagination_refresh_error: '⚠️ Não deu para atualizar essa play — mostrando os últimos dados buscados.',

  // ── /leaderboard ──────────────────────────────────────────────────────────
  // A linha de cada colocado não passa por aqui: ela é só número com unidade
  // ("12.753,00pp", "95,74%", "498 plays"), do mesmo jeito que o embed de play
  // dispensa rótulo. `plays` fica em inglês pelo motivo dos rótulos do
  // /compare — é jargão de osu!, igual em qualquer idioma do jogo.
  leaderboard_title:           (label) => `Ranking de pp do ${label}`,
  leaderboard_title_country:   (label, pais) => `Ranking de pp do ${label} — ${pais}`,
  leaderboard_none:            (label) => `Ninguém no ranking do **${label}** ainda.`,
  leaderboard_none_country:    (label, pais) => `Nenhum jogador de **${pais}** no ranking do **${label}**.`,
  leaderboard_invalid_country: '❌ Use o código do país com duas letras (ex: `BR`, `US`, `RU`).',
  leaderboard_error:           'Erro ao buscar o ranking do servidor.',
  leaderboard_footer:          (page, total, label) => `Página ${page}/${total} • ${label}`,

  // ── /topscores ────────────────────────────────────────────────────────────
  topscores_title:             (label) => `Melhores plays do ${label}`,
  topscores_footer:            (page, total, label, ocultas) =>
    `Página ${page}/${total} • ${label}${ocultas ? ` • ${ocultas} oculta(s)` : ''}`,
  topscores_none:              (label) => `Nenhuma play registrada no **${label}** ainda.`,
  topscores_error:             'Erro ao buscar as melhores plays do servidor.',
  // O motivo vai junto: sem ele a resposta parece defeito do bot, e a pessoa
  // tenta de novo. Ver o cabeçalho do commands/osu/topscores.js.
  topscores_unsupported:       (label) =>
    `❌ O **${label}** não publica as melhores plays do servidor — a API dele não tem esse endpoint. ` +
    `Isso funciona nos servidores bancho.py. Para as melhores plays de um jogador, use \`/topplays\`.`,
  topscores_too_big:           (label) =>
    `❌ O **${label}** tem scores demais para eu montar essa lista com segurança. ` +
    `A API não ordena por pp, então eu teria que varrer a tabela inteira — e uma varredura pela metade ` +
    `daria um pódio que não é o pódio. Prefiro não responder a responder errado.`,

  recent_none:             (name) => `Nenhuma play recente encontrada para **${name}**.`,
  recent_error:            'Erro ao buscar a play recente. Verifique se o jogador existe.',
  recent_refresh_error:    '⚠️ Não deu para buscar as plays recentes de novo — mostrando os últimos dados buscados.',
  // Posição da play no top do jogador (o "PB #N" do Bathbot); só aparece
  // quando o id do score está no top daquele servidor/modo.
  recent_personal_best:    (n) => `**Top #${n} pessoal**`,
  // `status` é o do MAPA (ranked, loved, graveyard...) e `mapper` é quem o fez.
  // Os dois podem faltar: só a API oficial manda esses campos, o bancho.py não.
  recent_footer:           (page, total, label, status, mapper, tries) =>
    `${tries ? `Try #${tries} • ` : ''}${status ? `${status} • ` : ''}${mapper ? `mapa de ${mapper} • ` : ''}Play ${page}/${total} • ${label}`,

  // O /score reaproveita simulate_invalid_map e simulate_map_not_found: a
  // orientação sobre ID/link do mapa é a mesma dos dois comandos.
  score_no_map:            '❌ Informe um mapa (ID ou link) — não achei nenhum mapa recente neste canal.',
  score_none:              (name, map, label) => `**${name}** não tem nenhum score em **${map}** no ${label}.`,
  score_footer:            (page, total, count, label, status, mapper) =>
    `${status ? `${status} • ` : ''}${mapper ? `mapa de ${mapper} • ` : ''}` +
    `Página ${page}/${total} • ${count} score(s) • ${label}`,
  score_error:             'Erro ao buscar os scores desse mapa.',

  compare_title:           'Comparação osu!',
  compare_not_found:       '❌ Um ou ambos os jogadores não foram encontrados.',
  compare_need_user1:      '❌ Informe pelo menos o primeiro jogador, ou use `/link set` para vincular sua conta.',
  compare_need_user2:      '❌ Informe o segundo jogador para comparar.',
  compare_footer:          (user, label) => `Solicitado por ${user} • ${label}`,
  compare_error:           'Erro ao comparar jogadores. Verifique se os nicks estão corretos.',

  link_no_link:            '❌ Você não tem nenhum link definido. Use `/link set` para criar um.',
  link_status_header:      '🔗 Seus links:',
  link_status_line:        (label, user, isDefault) =>
    `• **${label}** — ${user}${isDefault ? '  ⭐ *(padrão)*' : ''}`,
  link_status_hint:        'O servidor ⭐ é usado quando você não passa a opção `server`.',
  link_removed:            '✅ Link removido com sucesso.',
  link_removed_server:     (label) => `✅ Link do **${label}** removido.`,
  link_removed_all:        (n) => `✅ ${n} link(s) removido(s).`,
  link_nothing_to_remove:  '❌ Você não tinha nenhum link para remover.',
  link_not_found:          '❌ Jogador não encontrado. Verifique o nome e o servidor.',
  link_success_title:      '✅ Link definido!',
  link_success_desc:       (user, label) =>
    `Sua conta Discord foi vinculada a **${user}** no **${label}**.\n\n` +
    `**${label}** agora é seu servidor padrão — comandos sem a opção \`server\` vão usar ele. ` +
    `Você pode ter um link por servidor e trocar o padrão com \`/link default\`.`,
  link_error:              '❌ Ocorreu um erro ao verificar o jogador.',
  link_default_set:        (label) => `✅ Servidor padrão definido para **${label}**.`,
  link_default_set_modo:   (label, modo) => `✅ Servidor padrão definido para **${label}**, modo **${modo}**.`,
  link_modo_note:          (modo) => `Modo em uso: **${modo}**. Troque quando quiser com \`/link default\`.`,
  score_format_label:      (formato) => ({ classic: 'Clássico', standardised: 'Padronizado' })[formato] ?? formato,
  link_score_format_note:  (label) => `Score total nos embeds de play: **${label}**.`,
  link_default_missing:    (label) => `❌ Você não tem link no **${label}**. Use \`/link set\` nesse servidor primeiro.`,
  no_link_for_mention:     (who, label) =>
    `❌ ${who} não tem link no **${label}**. Informe o servidor em que essa pessoa vinculou a conta, ou o nome do jogador.`,

  no_link_for_server:      (label) =>
    `❌ Você não tem link no **${label}**. Use \`/link set\` para vincular sua conta desse servidor, ` +
    `ou informe o nome do jogador no próprio comando.`,

  // ── /builder ──────────────────────────────────────────────────────────────
  // O rótulo de cada pedaço do embed do /recent no menu (ver embedLayout.js).
  builder_intro:           '🧩 Escolha o que aparece no embed do seu `/recent`. A prévia usa uma play de exemplo; título, grade e mods aparecem sempre.',
  builder_unsaved:         '✏️ Alterações não salvas.',
  builder_saved:           '✅ Layout salvo. Vale para os seus próximos `/recent`.',
  builder_reset_done:      '✅ Layout restaurado ao padrão.',
  builder_expired:         '⌛ Tempo esgotado. Use `/builder` de novo para editar.',
  builder_not_yours:       '❌ Apenas quem usou o comando pode mexer neste layout.',
  builder_error:           '❌ Não deu para salvar o layout. Tente de novo.',
  builder_placeholder:     'Elementos visíveis',
  builder_save:            'Salvar',
  builder_reset:           'Restaurar padrão',
  builder_element:         (chave) => ({
    pb:        'Top #N pessoal',
    score:     'Score total',
    accuracy:  'Acurácia',
    time:      'Tempo ("há 2 horas")',
    pp:        'PP',
    combo:     'Combo',
    misses:    'Misses',
    hits:      'Linha de hits (300/100/50/miss)',
    map:       'Linha do mapa (duração, CS/AR/OD/HP, BPM)',
    thumbnail: 'Miniatura',
  })[chave] ?? chave,

  lang_set:                (lang) => `✅ Idioma definido para **${lang}**.`,
  lang_set_server:         (lang) => `✅ Idioma do servidor definido para **${lang}**.`,
  lang_reset_server:       '✅ Idioma do servidor resetado para o padrão.',
  lang_no_permission:      '❌ Você precisa da permissão de **Administrador** para alterar o idioma do servidor.',
  lang_current_user:       (lang) => `🌐 Seu idioma atual: **${lang}**`,
  lang_current_server:     (lang) => `🌐 Idioma do servidor: **${lang}**`,
  lang_current_none:       '🌐 Nenhum idioma definido (usando padrão: Português).',

  // Compartilhada pelo /simulate e pelo /map: os dois recebem mods digitados e
  // calculam em cima deles. Um token descartado em silêncio aqui vira um pp que
  // parece responder ao que foi pedido, mas é de outra play.
  mods_bad:                (input) => `❌ Não entendi \`${input}\` nos mods. Use os acrônimos (\`HDDT\`) e, para mudar a velocidade, o rate junto: \`DT1.4\` (DT e NC de 1.01x a 2x, HT e DC de 0.5x a 0.99x).`,

  simulate_invalid_map:    '❌ Não consegui identificar o mapa. Use o ID do beatmap ou um link (ex: `https://osu.ppy.sh/beatmapsets/123#osu/456`).',
  simulate_map_not_found:  '❌ Mapa não encontrado.',
  simulate_calc_error:     '❌ Não consegui calcular o PP para essa simulação. Verifique se os valores fazem sentido para o mapa.',
  simulate_error:          '❌ Ocorreu um erro ao simular a play.',
  simulate_title:          'Simulação de PP',
  simulate_combo_fc:       'Full Combo',
  simulate_combo_assumed:  'combo máximo assumido',
  simulate_footer:         (label) => `Simulação • ${label}`,

  // ── /map ──────────────────────────────────────────────────────────────────
  // A tabela de pp não passa por aqui: é `95%` ao lado de um valor de pp, que
  // se lê igual nos três idiomas (mesma decisão que o embed de play já toma
  // sobre rótulos).
  map_no_file:             '❌ Não consegui ler o arquivo desse mapa, então não há tabela de pp para mostrar.',
  map_footer:              (label, status, mapper) =>
    [status, mapper ? `mapa de ${mapper}` : null, label].filter(Boolean).join(' • '),
  map_error:               '❌ Ocorreu um erro ao buscar esse mapa.',

  // Compartilhado entre /pp e /whatif
  no_plays:                (name, label) => `**${name}** não tem plays em ${label}.`,
  footer_based_on:         (label, count) => `${label} • baseado nas top ${count} plays`,

  pp_already:              (name, current, target) =>
    `**${name}** já tem **${current}pp**, o que é maior ou igual a **${target}pp**! 🎉`,
  pp_title:                (name, target) => `Qual score falta para ${name} alcançar ${target}pp?`,
  pp_desc_best:            (name, target, required) =>
    `Para chegar aos **${target}pp** com um único score, **${name}** precisaria fazer uma play de ` +
    `**${required}pp**, que seria sua nova **#1** melhor jogada! 🎉`,
  pp_desc_position:        (name, target, required, position) =>
    `Para chegar aos **${target}pp** com um único score, **${name}** precisaria fazer uma play de ` +
    `**${required}pp**, que seria sua **#${position}ª** melhor jogada.`,

  pp_howmany_title:        (name, target) => `Quantas plays ${name} precisa para chegar a ${target}pp?`,
  pp_target_unreachable:   (target) => `❌ **${target}pp** é alto demais para calcular — nem uma play absurda chegaria lá. Tente um alvo menor.`,
  pp_howmany_desc_progressive: (name, target, count, value, last, step) =>
    `Para chegar aos **${target}pp**, **${name}** precisaria de aproximadamente **${count}** play(s), ` +
    `começando em **${value}pp** e subindo **${step}pp** por play até **${last}pp**.`,
  pp_howmany_desc_randomized: (name, target, count, value, last, step, min, max, pct) =>
    `Para chegar aos **${target}pp**, **${name}** precisaria de aproximadamente **${count}** play(s), ` +
    `subindo de **${value}pp** até cerca de **${last}pp** (+${step}pp por play), ` +
    `com cada play variando **±${pct}%** — a dispersão medida nas top plays dele(a) — ` +
    `o que deu valores entre **${min}pp** e **${max}pp**.`,
  pp_howmany_impossible:   (name, value, cap) =>
    `❌ Nem com **${cap}** plays começando em **${value}pp** o **${name}** chega nessa meta. ` +
    `Tente um valor por play mais alto.`,

  whatif_title:            (name, pp) => `E se ${name} fizesse uma play de ${pp}pp?`,
  whatif_pos_best:         (name, pp) =>
    `Uma play de **${pp}pp** seria a nova **#1** melhor jogada de **${name}**! 🎉`,
  whatif_pos_n:            (name, pp, position) =>
    `Uma play de **${pp}pp** seria a **#${position}ª** melhor jogada de **${name}**.`,
  whatif_pos_none:         (name, pp) =>
    `Uma play de **${pp}pp** não entraria no top 100 de **${name}**.`,
  whatif_gain:             (gain, total) =>
    `O PP dele(a) mudaria em **+${gain}pp**, indo para **${total}pp**.`,
  whatif_top5:             'Top 5 (com a simulação):',
  whatif_hypothetical:     'hipotética',

  nochoke_none:            'Nenhuma play encontrada.',
  nochoke_no_chokes:       (name, limit) => `**${name}** não tem choke com até ${limit} miss no top 100 — nada a corrigir.`,
  nochoke_gain:            (before, after, gain) =>
    `**Total pp:** ${before} → **${after}pp** (**+${gain}**)`,
  nochoke_removed:         'Removidos',
  nochoke_footer:          (page, total, label, limit) => `Página ${page}/${total} · ${label} · Limite de miss: ${limit}`,
  nochoke_error:           'Erro ao montar o top sem choke.',

  topif_none:              'Nenhuma play encontrada.',
  topif_no_change:         (name) => `As top plays de **${name}** não mudam com esses mods.`,
  topif_bad_mods:          (input) => `❌ Não entendi \`${input}\`. Use \`+mods\` para inserir, \`+mods!\` para substituir, ou \`-mods!\` para remover (ex: \`+hd\`, \`+hdhr!\`, \`-hd!\`).`,
  topif_content:           (name, mods) => `Top plays de **${name}** com \`${mods}\``,
  topif_gain:              (before, after, gain) =>
    `**Total pp:** ${before} → **${after}pp** (**${gain}**)`,
  topif_footer:            (page, total, label) => `Página ${page}/${total} · ${label}`,
  topif_error:             'Erro ao montar o topif.',

  // ── /matchcost ────────────────────────────────────────────────────────────
  // As frases de "partida não encontrada", "privada" e "nenhum jogo" são as do
  // Bathbot, de onde veio o comando.
  matchcost_bad_input:     '❌ Não entendi a partida. Mande o link dela (`osu.ppy.sh/community/matches/<id>`, ou o do site do servidor) ou só o id.',
  matchcost_not_found:     (id) => `❌ Nenhuma partida com o id \`${id}\` foi encontrada.`,
  matchcost_private:       '❌ Não consigo acessar a partida porque ela está como privada.',
  matchcost_unsupported:   (label) => `❌ O /matchcost não está disponível no ${label}: só no Bancho e no servidor com as partidas no banco.`,
  matchcost_unconfigured:  (label) => `❌ O /matchcost do ${label} não está configurado neste bot (falta \`DAYCORE_MYSQL_HOST\` no \`.env\`).`,
  matchcost_unreachable:   (label) => `❌ Não consegui falar com o banco do ${label} agora. Tente de novo em instantes.`,
  matchcost_no_games:      (warmups) => `Nenhum jogo depois ${warmups === 1 ? 'do 1 warmup' : `dos ${warmups} warmups`}.`,
  matchcost_no_scores:     'Nenhum score válido nos jogos desta partida.',
  matchcost_note:          (warmups, ez) => {
    const aquecimento = warmups > 0
      ? `Ignorando ${warmups === 1 ? 'o primeiro mapa' : `os primeiros ${warmups} mapas`} como warmup`
      : '';
    if (ez) return aquecimento ? `${aquecimento} (multiplicador de EZ: ${ez}):` : `Multiplicador de EZ: ${ez}`;
    return aquecimento ? `${aquecimento}:` : '';
  },
  matchcost_score:         (finished, blue, red) => {
    const b = blue > red ? `**${blue}**` : `${blue}`;
    const r = red > blue ? `**${red}**` : `${red}`;
    return `**Placar ${finished ? 'final' : 'atual'}**: 🔷 ${b} - ${r} 🔺`;
  },
  matchcost_mvp:           (name, cost) => `👑 **MVP:** ${name} — \`${cost}\``,
  matchcost_blue:          'Time azul',
  matchcost_red:           'Time vermelho',
  matchcost_too_many:      'Jogadores demais, não cabe no embed :(',
  matchcost_footer:        (page, total, label, maps) =>
    `${total > 1 ? `Página ${page}/${total} · ` : ''}${label} · ${maps} ${maps === 1 ? 'mapa' : 'mapas'}`,
  matchcost_error:         'Erro ao calcular o match cost.',

  // ── /matchlive ────────────────────────────────────────────────────────────
  help_cmd_matchlive:          'Acompanha uma partida multiplayer ao vivo neste canal.',
  matchlive_bad_input:         '❌ Não entendi a partida. Mande o link dela ou só o id.',
  matchlive_not_found:         (id) => `❌ Nenhuma partida com o id \`${id}\` foi encontrada.`,
  matchlive_bancho_soon:       '⏳ O /matchlive do Bancho ainda não chegou — por enquanto só o servidor com as partidas no banco.',
  matchlive_unsupported:       (label) => `❌ O /matchlive não está disponível no ${label}.`,
  matchlive_unconfigured:      (label) => `❌ O /matchlive do ${label} não está configurado neste bot (falta \`DAYCORE_MYSQL_HOST\` no \`.env\`).`,
  matchlive_unreachable:       (label) => `❌ Não consegui falar com o banco do ${label} agora. Tente de novo em instantes.`,
  matchlive_no_permission:     '❌ Você precisa da permissão **Gerenciar Canais** aqui para isso.',
  matchlive_guild_only:        '❌ O /matchlive só funciona em canais de servidor.',
  matchlive_already:           (id) => `❌ A partida \`${id}\` já está sendo acompanhada neste canal.`,
  matchlive_channel_full:      (max) => `❌ Este canal já acompanha ${max} partidas. Pare uma com \`/matchlive untrack\`.`,
  matchlive_global_full:       '❌ O bot está no limite de partidas acompanhadas. Tente mais tarde.',
  matchlive_ended:             (id) => `❌ A partida \`${id}\` já acabou. Use \`/matchcost ${id}\` para ver o resultado.`,
  matchlive_tracking:          (id, nome) => `📡 Acompanhando a partida \`${id}\` (**${nome}**) neste canal.`,
  matchlive_untracked:         (id) => `🛑 Parei de acompanhar a partida \`${id}\`.`,
  matchlive_not_tracked:       (id) => `❌ A partida \`${id}\` não está sendo acompanhada neste canal.`,
  matchlive_list_empty:        'Nenhuma partida acompanhada neste canal.',
  matchlive_list_title:        'Partidas acompanhadas',
  matchlive_log_title:         (nome) => `Sala: ${nome}`,
  matchlive_ev_join:           (u) => `➡️ **${u}** entrou`,
  matchlive_ev_leave:          (u) => `⬅️ **${u}** saiu`,
  matchlive_ev_host:           (u) => `👑 **${u}** virou host`,
  matchlive_game_playing:      '🎮 Em andamento',
  matchlive_game_aborted:      '⛔ Abortado',
  matchlive_game_mods:         'Mods',
  matchlive_game_freemod:      'Freemod',
  matchlive_game_team_type:    'Modo',
  matchlive_team_blue:         'Azul',
  matchlive_team_red:          'Vermelho',
  matchlive_team_wins_by:      (time, n) => `${time} vence por ${n}`,
  matchlive_team_tied:         'Empate',
  matchlive_game_length:       'Duração',
  matchlive_history_truncated: (n) => `A partida já vai longe: ${n} mapa(s) mais antigo(s) ficaram de fora do histórico.`,
  matchlive_untrack_need_id:   '❌ Este canal não acompanha exatamente uma partida. Diga qual com a opção `match`.',
  matchlive_cost_footer:       (linhas) => `Match cost: ${linhas}`,
  matchlive_match_ended:       '🏁 A partida acabou.',
  matchlive_match_link:        'Ver no site',
  matchlive_idle_stop:         (id) => `💤 A partida \`${id}\` ficou 3h sem atividade; parei de acompanhar.`,
  matchlive_db_down:           '⚠️ O banco do servidor está fora há alguns minutos; continuo tentando.',

  // ── Administração do servidor (/nominate, /moderate) ──────────────────────
  admin_not_configured:    '❌ Os comandos administrativos não estão configurados neste bot (falta `DAYCORE_GUILD_ID` no `.env`).',
  admin_wrong_guild:       `❌ Este comando só funciona no servidor Discord do ${ADMIN}.`,
  admin_not_staff:         `❌ Você não está registrado como staff do ${ADMIN}. Um administrador precisa te registrar com \`/staff register\`.`,
  admin_priv_fetch_failed: `❌ Não consegui consultar seus privilégios no ${ADMIN} agora. Tente de novo em instantes.`,
  admin_missing_priv:      (role) => `❌ Você não tem permissão para isso no ${ADMIN} (seu cargo lá: **${role}**).`,
  admin_redis_unconfigured:`❌ A conexão com o ${ADMIN} não está configurada (falta \`REDIS_HOST\` no \`.env\`). Sem ela o bot não consegue aplicar mudanças no servidor.`,
  // Sem o motivo técnico: ele vai para o log (ver staffGuard.js), porque a
  // mensagem do cliente Redis costuma trazer host e porta, e quem lê a resposta
  // no Discord não faz nada com isso.
  admin_redis_unreachable: `❌ Não consegui falar com o ${ADMIN} agora (Redis inacessível). Nada foi alterado.`,
  admin_action_failed:     '❌ Ocorreu um erro ao executar a ação. Nada foi confirmado — verifique o estado antes de tentar de novo.',
  // A ação aconteceu; só o registro dela é que não. Ver adminLog.js para o
  // porquê de isso ser aviso e não recusa.
  admin_log_failed:        '⚠️ **Não consegui gravar isto no log de auditoria do bot** — o `/moderate log` não vai mostrar esta ação. O que está acima é o único registro que sobrou: copie antes de fechar.',

  ann_title:               (status) => `Mapa agora está ${status}`,
  ann_diffs:               (n) => `${n} dificuldade(s) no ${ADMIN}`,
  ann_by:                  (who) => `Aplicado por ${who}`,
  ann_by_ingame:           (who) => `Aplicado por ${who}, in-game`,
  ann_ingame_unknown:      'Aplicado in-game',

  // Log de cargo mexido DENTRO DO JOGO. O que passa pelo /role e pelo admin
  // panel já vira embed pelo webhook de auditoria do próprio servidor.
  priv_ann_title_give:     'Cargo concedido in-game',
  priv_ann_title_take:     'Cargo removido in-game',
  priv_ann_roles:          (roles) => `Cargos: **${roles}**`,
  priv_ann_by_ingame:      (who) => `Aplicado por ${who}, in-game`,
  priv_ann_ingame_unknown: 'Aplicado in-game',
  custom_map_uploaded:     'Beatmap enviado ao servidor',
  custom_map_deleted:      'Beatmap removido do servidor',
  custom_map_diffs:        (n) => `${n} dificuldade${n === 1 ? '' : 's'}`,
  custom_map_source:       (source) => ({ web: 'site', editor: 'editor do osu!', cli: 'linha de comando' }[source] ?? source),
  custom_map_source_line:  (source) => `Origem: **${source}**`,
  custom_map_by:           (who) => `Por **${who}**`,

  nom_invalid_map:         '❌ Não entendi qual mapa é esse. Use o ID do beatmap/set ou um link.',
  nom_map_not_found:       `❌ Mapa não encontrado no ${ADMIN} nem no osu!.`,
  nom_not_on_server:       `ℹ️ Ainda não está no ${ADMIN} — as dificuldades vieram do osu!, e o servidor busca o mapa ao aplicar o status.`,
  // O status foi aplicado; a fila local é que não foi descartada. Ver limparFila
  // em nominate.js.
  nom_queue_not_cleared:   '⚠️ Não consegui esvaziar a fila de nomeação deste set — ela ainda conta votos de um estado que já mudou. Use `/nominate withdraw` se atrapalhar.',
  nom_publish_interrupted: (published, total) => `⚠️ A publicação parou em **${published}/${total}** dificuldades (falha na conexão com o ${ADMIN}). As que já saíram ainda serão aplicadas — rode de novo para concluir o resto.`,
  nom_set_line:            (setId, diffs) => `Set \`${setId}\` — ${diffs} dificuldade(s)`,
  nom_added_title:         (status) => `Nomeação registrada (${status})`,
  nom_progress:            (have, need) => `**${have}/${need}** nomeações.`,
  nom_by:                  (who) => `Nomeado por: ${who}`,
  nom_threshold_reached:   (need) => `✅ Limiar de **${need}** nomeações atingido — aplicando no ${ADMIN}.`,
  nom_applied_title:       (status) => `Status aplicado: ${status}`,
  nom_all_confirmed:       (n) => `✅ Confirmado em **${n}** dificuldade(s).`,
  nom_none_confirmed:      (n) => `⚠️ Publiquei para **${n}** dificuldade(s), mas nenhuma confirmou ainda. O bancho pode estar processando — confira daqui a pouco.`,
  nom_partial:             (ok, total, ids) => `⚠️ Confirmadas **${ok}/${total}**. Sem confirmação: \`${ids}\`.`,
  nom_withdrawn:           (label, left, need) => `✅ Nomeação retirada de **${label}**. Agora: **${left}/${need}**.`,
  nom_nothing_to_withdraw: (label) => `❌ Você não tinha nomeação registrada em **${label}**.`,
  nom_queue_title:         '📋 Mapas aguardando nomeação',
  nom_queue_empty:         'Nenhum mapa na fila de nomeação.',
  nom_queue_line:          (setId, name, status, votes, need) =>
    `• \`${setId}\` **${name}** → ${status} (**${votes}/${need}**)`,
  nom_actor:               (name) => `Ação de ${name}`,

  mod_check_title:         (name) => `Privilégios de ${name}`,
  mod_check_body:          (id, role, priv, state) =>
    `ID: \`${id}\`\nCargo: **${role}**\n\`priv\`: \`${priv}\`\nEstado: ${state}`,
  mod_restricted:          '🔴 **Restrito**',
  mod_not_restricted:      '🟢 Sem restrição',
  mod_cannot_self:         '❌ Você não pode aplicar isso na sua própria conta.',
  mod_target_is_staff:     (name, role) => `❌ **${name}** é da staff do servidor (${role}), e só quem tem **Developer** pode moderar membros da staff. Nada foi publicado.`,

  role_give_title:         (role) => `Cargo concedido: ${role}`,
  role_take_title:         (role) => `Cargo removido: ${role}`,
  role_body:               (name, id, role, reason) =>
    `**${name}** (\`${id}\`)\nCargo: **${role}**\nMotivo: ${reason}`,
  role_already_has:        (name, role) => `❌ **${name}** já tem **${role}**.`,
  role_missing:            (name, role) => `❌ **${name}** não tem **${role}**.`,

  group_add_title:         (group) => `Adicionado ao grupo: ${group}`,
  group_remove_title:      (group) => `Removido do grupo: ${group}`,
  group_body:              (name, id, group, reason) =>
    `**${name}** (\`${id}\`)\nGrupo: **${group}**\nMotivo: ${reason}`,
  group_already_in:        (name, group) => `❌ **${name}** já está em **${group}**.`,
  group_not_in:            (name, group) => `❌ **${name}** não está em **${group}**.`,
  group_unknown:           (group, lista) => `❌ Não existe o grupo **${group}**. Disponíveis: ${lista}.`,
  group_unconfigured:      `❌ O gerenciamento de grupos não está configurado neste bot (falta \`DAYCORE_MYSQL_HOST\` no \`.env\`).`,
  group_unreachable:       `❌ Não consegui falar com o banco do ${ADMIN} agora. Nada foi publicado.`,

  invitecode_unconfigured: `❌ A geração de convites não está configurada neste bot (falta \`DAYCORE_MYSQL_HOST\` no \`.env\`).`,
  invitecode_unreachable:  `❌ Não consegui falar com o banco do ${ADMIN} agora. Nenhum código foi criado.`,
  invitecode_done_title:   '🎫 Código de convite gerado',
  invitecode_done_body:    (code, maxUses, expiresDays) =>
    `\`\`\`${code}\`\`\`\nUsos permitidos: **${maxUses}**\nExpira em: **${expiresDays ? `${expiresDays} dia(s)` : 'nunca'}**`,

  wipe_confirm_title:      '⚠️ Confirmar exclusão de scores',
  wipe_confirm_body:       (name, id, mode) => `Alvo: **${name}** (\`${id}\`)\nModo: **${mode}**`,
  wipe_stats_line:         (pp, plays, acc, combo, hits) => `Será apagado:\n• **${pp}pp**\n• **${plays}** plays\n• acurácia **${acc}%**\n• combo máximo **${combo}x**\n• **${hits}** hits no total`,
  wipe_no_stats:           '⚠️ Não consegui ler as estatísticas atuais — não sei dizer o tamanho do que será apagado.',
  wipe_irreversible:       '**Isto não tem volta.** Os scores são apagados do banco e as estatísticas zeradas; nem o dono do servidor recupera depois.',
  wipe_button_confirm:     'Apagar mesmo assim',
  wipe_button_cancel:      'Cancelar',
  wipe_cancelled:          '✅ Cancelado. Nada foi apagado.',
  wipe_expired:            '⏲️ Confirmação expirou. Nada foi apagado.',
  wipe_done_title:         (mode) => `Scores apagados (${mode})`,
  wipe_done_body:          (name, id, mode) => `**${name}** (\`${id}\`) — modo **${mode}**`,
  wipe_confirmed:          '✅ Confirmado: pp e plays zerados no servidor.',
  wipe_unconfirmed:        '⚠️ Publicado, mas ainda não confirmei o efeito. Consulte o perfil antes de repetir — repetir um wipe que já funcionou não desfaz nada, mas repetir por engano também não ajuda.',

  // ── /scorewipe ───────────────────────────────────────────────────────────────
  scorewipe_not_found:     (id) => `❌ Não achei o score \`${id}\` no servidor.`,
  scorewipe_other_player:  (id, dono) => `❌ O score \`${id}\` é de outro jogador (\`${dono}\`). Nada foi apagado.`,
  scorewipe_other_mode:    (id, modo) => `❌ O score \`${id}\` é do modo **${modo}**. Rode de novo com esse modo, ou confira o id.`,
  scorewipe_no_scores:     (name, mode) => `**${name}** não tem nenhuma play em **${mode}** para listar.`,
  scorewipe_pick_title:    'Escolha o score',
  scorewipe_pick_body:     (name, id, mode) => `Alvo: **${name}** (\`${id}\`)\nModo: **${mode}**`,
  scorewipe_pick_placeholder: 'Qual play apagar',
  scorewipe_map_unknown:   'mapa desconhecido',
  scorewipe_score_line:    (map, pp, acc, mods, grade, when) => `**${map}**\n• **${pp}pp** ${mods}\n• **${grade}** · acurácia **${acc}%**\n• jogado em ${when}`,
  scorewipe_already:       (id) => `O score \`${id}\` já está apagado. Nada foi publicado.`,
  scorewipe_confirm_title: '⚠️ Confirmar exclusão do score',
  scorewipe_confirm_body:  (name, id, mode) => `Alvo: **${name}** (\`${id}\`)\nModo: **${mode}**`,
  scorewipe_was_best:      '⚠️ É o melhor score dele nesse mapa: a segunda melhor play assume o lugar, e o pp cai só pela diferença entre as duas.',
  scorewipe_reversible:    'O score sai das leaderboards, das top plays e da conta de pp. A linha continua no banco (status `-1`), então dá para desfazer — mas só direto no banco: o bot não tem comando para isso.',
  scorewipe_button_confirm: 'Apagar este score',
  scorewipe_cancelled:     '✅ Cancelado. Nada foi apagado.',
  scorewipe_expired:       '⏲️ Confirmação expirou. Nada foi apagado.',
  scorewipe_done_title:    'Score apagado',
  scorewipe_done_body:     (name, id, scoreId) => `**${name}** (\`${id}\`) — score \`${scoreId}\``,
  scorewipe_confirmed:     '✅ Confirmado: o servidor marcou o score como apagado.',
  scorewipe_unconfirmed:   '⚠️ Publicado, mas ainda não confirmei o efeito. Confira o perfil antes de repetir.',
  // ── /scorewipe, lote do mapa ─────────────────────────────────────────────────
  mapwipe_button:          (n) => `Apagar as ${n} plays deste mapa`,
  mapwipe_confirm_title:   '⚠️ Confirmar exclusão de TODAS as plays do mapa',
  mapwipe_confirm_body:    (name, id, mode, map, n) =>
    `Alvo: **${name}** (\`${id}\`)\nModo: **${mode}**\nMapa: **${map}**\n\nVão embora **${n} plays**:`,
  mapwipe_includes_failed: 'Entram também as plays falhadas: elas contam em `plays`, e deixá-las de pé faria o mapa continuar somando tentativas depois de um wipe total.',
  mapwipe_more:            (n) => `_...e mais ${n} play(s) que não couberam na tela. Todas entram no lote._`,
  mapwipe_button_confirm:  (n) => `Apagar as ${n}`,
  mapwipe_done_title:      'Plays do mapa apagadas',
  mapwipe_done_body:       (name, id, n, map) => `**${name}** (\`${id}\`) — **${n} plays** em **${map}**`,
  mapwipe_confirmed:       '✅ Confirmado: nenhuma play dele sobrou neste mapa.',
  mapwipe_unconfirmed:     '⚠️ Publicado, mas ainda não confirmei o efeito. Confira o perfil antes de repetir.',
  mod_already_restricted:  (name) => `❌ **${name}** já está restrito.`,
  mod_not_currently_restricted: (name) => `❌ **${name}** não está restrito.`,
  mod_restrict_title:      'Jogador restrito',
  mod_unrestrict_title:    'Restrição removida',
  mod_action_body:         (name, id, reason) => `**${name}** (\`${id}\`)\nMotivo: ${reason}`,
  mod_confirmed:           `✅ Confirmado no ${ADMIN}.`,
  mod_unconfirmed:         '⚠️ Publiquei o pedido, mas não consegui confirmar o efeito. Verifique com `/moderate check`.',
  mod_log_title:           '📜 Ações recentes via bot',
  mod_log_empty:           'Nenhuma ação registrada ainda.',
  mod_log_line:            (when, action, target, actor, detail) =>
    `\`${when}\` **${action}** \`${target}\` — ${actor}${detail ? ` (${detail})` : ''}`,

  staff_need_admin:        '❌ Você precisa da permissão de **Administrador** neste Discord para gerenciar vínculos de staff.',
  staff_list_title:        `🔑 Vínculos de staff do ${ADMIN}`,
  staff_list_empty:        'Nenhum vínculo de staff registrado. Use `/staff register`.',
  staff_list_line:         (discordId, osuName, osuId) => `• <@${discordId}> → **${osuName}** (\`${osuId}\`)`,
  staff_list_duplicate:    '⚠️ conta repetida',
  staff_proof_self:        '`provado`',
  staff_proof_vouch:       '`avalizado`',
  staff_proof_legacy:      '`antigo`',
  staff_proof_legend:      '-# `provado` = a pessoa comprovou a posse da conta e pode avalizar outros (se for Developer). `avalizado` = criado por um Developer provado. `antigo` = anterior à comprovação existir; vale, mas não avaliza ninguém.',
  staff_vouched_note:      (avalista) => `Vinculado sem código: avalizado por **${avalista}**, que é Developer e já comprovou a própria conta.`,
  staff_osu_already_linked:(discordId, osuName, osuId) => `❌ A conta **${osuName}** (\`${osuId}\`) já está vinculada a <@${discordId}>. Use \`/staff remove\` naquele membro antes de vincular a outro — duas contas do Discord na mesma conta de jogo deixam o log de auditoria do servidor sem saber quem agiu.`,
  staff_challenge_title:   '🔑 Falta a pessoa confirmar',
  staff_challenge_body:    (discordId, osuName, osuId, role, code, minutos) =>
    `Vínculo pedido: <@${discordId}> → **${osuName}** (\`${osuId}\`, ${role})\n\n` +
    `**Nada foi vinculado ainda.** Para concluir, <@${discordId}> precisa:\n` +
    `1. Entrar na conta **${osuName}** no site do servidor e colocar este código no perfil (campo "sobre mim"):\n` +
    `\`\`\`\n${code}\n\`\`\`\n` +
    `2. Rodar \`/staff confirm\` aqui.\n\n` +
    `O código vale por **${minutos} minutos**. Só quem entra na conta consegue editar aquele perfil — é isso que prova que a conta é dela.`,
  staff_link_unchanged:    (discordId, osuName, osuId, role) =>
    `ℹ️ <@${discordId}> já está vinculado a **${osuName}** (\`${osuId}\`, ${role}). Nada mudou, e não precisa confirmar de novo.\n\nSe quiser exigir a prova de posse outra vez, rode \`/staff remove\` nesse membro antes.`,
  staff_no_challenge:      '❌ Você não tem nenhum vínculo pendente. Peça a um administrador para rodar `/staff register` com a sua conta primeiro.',
  staff_code_not_found:    (osuName, code) =>
    `❌ Não achei o código no perfil de **${osuName}**.\n\nColoque \`${code}\` no campo "sobre mim" do perfil, salve, e rode \`/staff confirm\` de novo. Se acabou de salvar, espere alguns segundos.`,
  staff_code_can_be_removed: 'Pode tirar o código do perfil agora.',
  staff_registered_title:  '✅ Vínculo de staff registrado',
  staff_registered_body:   (discordId, osuName, osuId, role) =>
    `<@${discordId}> → **${osuName}** (\`${osuId}\`)
Cargo atual no ${ADMIN}: **${role}**

` +
    `O vínculo em si não concede poder: a permissão vem do cargo no ${ADMIN}, conferido a cada comando.`,
  staff_removed:           (discordId) => `✅ Vínculo de <@${discordId}> removido.`,
  staff_nothing_to_remove: (discordId) => `❌ <@${discordId}> não tinha vínculo de staff.`,
  // ── /diag: diagnóstico ───────────────────────────────────────────────────
  // Os nomes de cache e de balde são identificadores do código, e ficam como
  // estão nos três idiomas — traduzi-los tornaria a saída impossível de casar
  // com o que está escrito nos módulos.
  diag_owner_only:        '🔒 Só o dono do bot pode usar o `/diag`.',
  diag_title:             '📊 Diagnóstico do bot',
  diag_uptime:            (texto) => `No ar há **${texto}**`,
  diag_commands:          'Comandos (n · p50 / p95 / máx · ✗ erros)',
  diag_caches:            'Caches (acertos / total)',
  diag_limiter:           'Rate limiter (chamadas, espera acumulada, pico por minuto)',
  diag_workers:           'Motores de PP',
  diag_worker_line:       (nome, vivo, servidos, falhas) =>
    `**${nome}**: ${vivo ? 'no ar' : 'parado'} — ${servidos} cálculo(s), ${falhas} falha(s)`,
  diag_empty:             '_Nada registrado ainda — o bot subiu agora._',
});
