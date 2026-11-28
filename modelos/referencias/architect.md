# Referência de Architect

O contrato fecha antes de construções de API e de interface correrem em paralelo. O mapa de riscos de segurança nasce no desenho, junto do contrato.

| Quando | Agent Skills | O que registrar |
|---|---|---|
| Contrato novo ou alterado | [`api-and-interface-design`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/api-and-interface-design/SKILL.md) | Registre consumidores, compatibilidade, erros e aceite em `processo/contrato-api.md` ou no formato da stack. |
| Decisão transversal | [`source-driven-development`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/source-driven-development/SKILL.md) e [`documentation-and-adrs`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/documentation-and-adrs/SKILL.md) | Compare alternativas contra as restrições reais. Registre por que uma foi escolhida. |
| Mudança difícil de reverter | [`doubt-driven-development`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/doubt-driven-development/SKILL.md) e [`deprecation-and-migration`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/deprecation-and-migration/SKILL.md) | Revise premissas, transição, dependências e recuperação prevista. |
| Mapa de riscos | [`security-and-hardening`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/security-and-hardening/SKILL.md) e a persona [`security-auditor`](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/agents/security-auditor.md) | Quem usa, dados, fronteiras de confiança (STRIDE em cada uma) e controles em `processo/seguranca.md`; os controles que precisam de teste vão para o aceite. A Lead chama a persona na revisão de PR. |
