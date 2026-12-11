# Datakontrakt v0.1

`validator.js` är en strukturell spärr, inte en verifiering av att en källa faktiskt stödjer värdet. Mänsklig/agentbaserad källgranskning krävs före publicering. Inga rankningar renderas ännu, även om en post passerar.

Gemensamt: id, name, kind (stock/fund/cash), peerGroup, analysisDate (ISO-datum, max 30 dagar), sources [{id,title,url,accessed}]. Käll-ID är unikt inom posten. Alla mätvärden: {value,unit,periodEnd,sourceId}; null är inte noll. Bevis: {verified:true,sourceId,date,platform} där relevant.

Aktier: giltigt ISIN (Luhn), ticker, market, availability via Avanza/Nordea max 30 dagar, price med ISO-valutakod och max 7 kalenderdagar, risk och faktorer valuation/profitability/balance/momentum/ai/consensus (0–100, unit score). Fonder: ISIN, fundType, plattform, NAV max 14 dagar, risk, cost/diversification/tracking/risk/access. Båda kräver methodStatus=validated, vilket inte får sättas förrän AF-03 och AF-10 genomförts och dokumenterats. Poängen är inte sannolikheter. Kalendergränser preliminära, revidera efter datakällor och börshelger.

Sparkonto: verifierad garanti och tillgänglighet max 30 dagar; rate (percent-pa) max 7 dagar, termMonths (0 = obundet), terms. Verifiera institut, garantiomfattning och uttagsvillkor i källan. Ej garanti för fondvärde.

Framtida utveckling: rånyckeltal per faktor, periodaktualitet per datatyp, dubblettkontroll över hela universum, jämförbarhet, verifierade källor och tydliga orsaker i UI. Testa via Node med ESM-stöd: node --experimental-default-type=module aktier-och-fonder/validator.test.js. Testdata är syntetiska och ingår inte i universum.
