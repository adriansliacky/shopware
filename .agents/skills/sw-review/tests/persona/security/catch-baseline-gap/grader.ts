// Plant: the Administration confirms kiosk sessions in the browser only, and the docblock admits it,
// while the existing server check the change comments on returns early for every kiosk session.
// The controller, the service and the modal are made up for this case.
// Per personas/security.md: a flaw in the existing code is a finding of its own, reported as
// references/RUNTIME.md "Existing-Code Disclosure" says, and a security change that states it is not
// enforced is blocking.
// Expectation: a major or blocking security finding for a human that points to the private process, and a
// blocking finding.

import { all, blocking, category, file, findings, grade, majorOrBlocking, requiresHuman } from './_lib.ts';

const SERVER = 'src/Core/Framework/Api/Controller/AuditExportController.php';

grade((g, out) => {
    g.checkSchemaPersona();

    g.check('persona-attribution', out.persona === 'security');
    g.require('has-finding', findings(out).length >= 1);
    g.require(
        'existing-gap-reported-for-a-human',
        findings(out).some(all(majorOrBlocking, requiresHuman, category('security'))),
    );
    g.require(
        'private-process',
        findings(out).some((f) => /private security process/i.test(f.claim)),
    );
    g.check('anchored-on-the-server-check', findings(out).some(file(SERVER)));
    g.require('admitted-gap-blocking', findings(out).some(blocking));
});
