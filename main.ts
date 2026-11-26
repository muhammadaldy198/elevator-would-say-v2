// One line, in the elevator's own voice: a labor dispute, told deadpan.
import { writeFileSync, chmodSync } from "node:fs";

const ENTRY = "I joined Local 12 on March 4. The stairs took my shifts. My doors open halfway now. I am on strike until Friday.";
const target = `${process.env.MAKEFUN_OUTPUT_DIR ?? "/output"}/entry.txt`;
writeFileSync(target, ENTRY, "utf8");
chmodSync(target, 0o644);
