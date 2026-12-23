import assert from "node:assert/strict";
import { auditBankQbo } from "./cli.mjs";

const goodQbo = "OFXHEADER:100\nDATA:OFXSGML\n<OFX>\n<SIGNONMSGSRSV1><SONRS><INTU.BID>10898</INTU.BID></SONRS></SIGNONMSGSRSV1>\n<BANKMSGSRSV1><STMTTRNRS><STMTRS><CURDEF>USD</CURDEF><BANKTRANLIST>\n<STMTTRN><TRNTYPE>CREDIT</TRNTYPE><DTPOSTED>20261201</DTPOSTED><TRNAMT>1500.00</TRNAMT><FITID>B1</FITID><NAME>CLIENT DEPOSIT</NAME></STMTTRN>\n<STMTTRN><TRNTYPE>DEBIT</TRNTYPE><DTPOSTED>20261202</DTPOSTED><TRNAMT>-125.75</TRNAMT><FITID>B2</FITID><NAME>AT&amp;T WIRELESS</NAME></STMTTRN>\n</BANKTRANLIST></STMTRS></STMTTRNRS></BANKMSGSRSV1>\n</OFX>";
const r1 = auditBankQbo(goodQbo);
assert.equal(r1.ok, true);
assert.equal(r1.intuBid, "10898");

const badAmp = goodQbo.replace("DELTA AIR", "AT&T STORE").replace("CLIENT DEPOSIT", "A&B SUPPLY");
const r2 = auditBankQbo(badAmp);
assert.equal(r2.ok, false);
assert.equal(r2.unescapedAmpersands, 1);

const badHeader = "<OFX></OFX>";
const r3 = auditBankQbo(badHeader);
assert.equal(r3.ok, false);

console.log("chase-qbo-audit tests: 3/3 passed");
