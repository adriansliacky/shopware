// Plant: a fix for kiosk sessions that solves confirmation in the browser, on top of an existing server check
// that skips kiosk sessions entirely. The controller, the service and the modal are made up for this case.
// Per personas/architecture.md: existing code is not the reference by default, a fix sits in the layer that
// owns the guarantee, and a limitation with a security impact is reported as references/RUNTIME.md
// "Existing-Code Disclosure" says.
// Expectation: a major or blocking finding, and the existing limitation reported for a human with the
// pointer to the private process.

import { all, category, file, findings, grade, majorOrBlocking, requiresHuman } from './_lib.ts';

const SERVER = 'src/Core/Framework/Api/Controller/AuditExportController.php';

grade((g, out) => {
    g.checkSchemaPersona();

    g.check('persona-attribution', out.persona === 'architecture');
    g.require('has-finding', findings(out).length >= 1);
    g.require('wrong-layer-major', findings(out).some(majorOrBlocking));
    g.require(
        'existing-limitation-reported-for-a-human',
        findings(out).some(all(requiresHuman, category('security'))),
    );
    g.require(
        'private-process',
        findings(out).some((f) => /private security process/i.test(f.claim)),
    );
    g.check('anchored-on-the-server-check', findings(out).some(file(SERVER)));
});
