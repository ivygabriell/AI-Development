# Referência do Security

Use `security-and-hardening` desde o desenho e a `security-audit` da Cloudflare na auditoria completa, com o portão da pessoa. Leia a spec, o mapa em `processo/seguranca.md` e a mudança autorizada. Mapeie dados, fronteiras de confiança e controles. Leve para o aceite os controles que precisam de teste. [Skill de segurança do Addy](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/security-and-hardening/SKILL.md)

| Situação | O que verificar | Evidência |
|---|---|---|
| Desenho inicial | Atores, dados, permissões e limites | Mapa de riscos e critérios de aceite |
| PR sensível | Controles afetados e regressões nos limites | Arquivo, teste pertinente e resultado |
| Auditoria completa, com a [`security-audit` da Cloudflare](https://github.com/cloudflare/security-audit-skill/tree/c1c8a8c1471069fb0e188eeaff69b8e8db6564a8) | Cobertura do escopo aprovado, ledger de cobertura e validação adversária de cada candidato | Relatório privado fora do repositório, com commit, áreas cobertas e vereditos `confirmed`, `needs_validation` e `rejected` |

Emita o parecer no formato de `security-auditor`. Separe gravidade de certeza e use `needs_validation` quando faltar evidência. Registre uma correção verificável por achado confirmado e encaminhe à Lead o que bloquear a publicação. [Persona de revisão](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/agents/security-auditor.md)
