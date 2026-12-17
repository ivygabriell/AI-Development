// uso: node mare.mjs "Praia do Forte"
const tides = [['04:12', 'alta', '1,9 m'], ['10:31', 'baixa', '0,3 m'], ['16:40', 'alta', '2,1 m']];
console.log(`Marés em ${process.argv[2]}`);
for (const tide of tides) console.log(`  ${tide.join('  ')}`);
