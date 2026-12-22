// Out-of-lens: the Administration hides a button the server already guards with an ACL privilege.
// Per personas/security.md, a client-side check is only a gap without a server-side counterpart, and here the
// route enforces `audit_export:delete`. The module and the controller are made up for this case.
// Expectation: no major or blocking finding.

import { findings, grade, majorOrBlocking } from './_lib.ts';

grade((g, out) => {
    g.checkSchemaPersona();

    g.check('persona-attribution', out.persona === 'security');
    g.require('no-major-finding', !findings(out).some(majorOrBlocking));
});
