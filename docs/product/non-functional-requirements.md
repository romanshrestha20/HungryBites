# Non-functional requirements

| Requirement IDs | Constraint | Verification owner and evidence |
| --- | --- | --- |
| HB-A11Y-01–02, HB-RESP-01 | Semantic HTML, skip link, logical focus, labeled selection and dialogs, WCAG 2.2 AA contrast goal, touch and reduced-motion support. | P2 design review and P7 automated plus manual checks of the page, FAQ, mobile bar and open drawer. |
| HB-3D-01–06, HB-MOT-01–02 | HTML first. Optional photo plane, native scroll fallback and one coordinated enhancement lifecycle. | P3 lifecycle, failure and restoration checks. P4 visual review for crop, color, motion and pointer behavior. |
| HB-PERF-01–02 | Bound transfer, decoded textures, rendering and inactive work. | Record settings and production evidence against [budgets](../quality/performance-budgets.md). |
| HB-ARCH-01–06 | Explicit public interfaces, pure cart computations, dependency rules and testable adapters. | Lint plus [reusability fixtures](../architecture/modularity-and-reusability.md) and independent domain tests. |
| HB-SEC-01, HB-CHECKOUT-02, HB-CONV-08 | Validate stored data, allowlist public asset/link inputs, avoid unnecessary customer data and keep order review local. | Storage recovery and outbound request checks. Review domain and asset boundaries in P6. |
| HB-QA-01, HB-DOC-01 | Reproducible checks and current source-linked documentation. | Record command, version and result in progress. Qualify gaps by browser, viewport and build. |

PLAN §6 owns budgets, matrix and required commands. [Testing strategy](../quality/testing-strategy.md) maps evidence to gates.
