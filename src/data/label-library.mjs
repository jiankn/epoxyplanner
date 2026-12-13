// Numeric data only. Null means not verified for use as a preset.
export const checked = "2026-12-13";
export const labels = [
  ["TotalBoat TableTop","1:1","1.2:1",null,"https://support.totalboat.com/hc/en-us/articles/42950167264923-TotalBoat-TableTop-Epoxy-Instruction-Sheet-and-TDS","2 qt, 1 and 2 US gal. Flood coat at ¼ in covers about 6.4 ft² per US gal."],
  ["TotalBoat Fathom","2:1","100:44",null,"https://support.totalboat.com/hc/en-us/articles/43167106626459-TotalBoat-Fathom-Deep-Pour-Epoxy-Instruction-Sheet-and-TDS","1.5, 3 or 6 US gal of mixed product. Keep layer limits separate from batch limits."],
  ["EcoPoxy FlowCast","2:1","2.3:1",null,"https://www.ecopoxy.com/products/flowcast","13–38 mm for pours up to 30 L under the specified conditions. Not FlowCast SPR."],
  ["MAS Table Top Pro","1:1","100:83",null,"https://masepoxies.com/pages/faq","Table Top Pro section of the MAS FAQ. Coating range ⅛–¼ in."],
  ["MAS Deep Pour","3:1",null,null,"https://masepoxies.com/products/deep-pour-epoxy-resin","Original Deep Pour, not Deep Pour X."],
  ["WEST SYSTEM 105 / 206","5:1",null,null,"https://www.westsystem.com/app/uploads/2022/12/105-206-Epoxy-Resin.pdf","The 105/206 sheet gives 5.36:1 by weight while general guidance rounds to 5:1. Weight preset withheld. Check your exact instructions."],
  ["ArtResin","1:1",null,null,"https://www.artresin.com/pages/faq","Equal volumes. Typical self-leveling film around ⅛ in."],
  ["Stone Coat Countertop Epoxy","1:1",null,null,"https://stonecoatcountertops.com/pages/frequently-asked-questions","Countertop Epoxy section only."],
  ["Promise Table Top","1:1",null,null,"https://promiseepoxy.com/pages/faq","FAQ gives about ⅛–¼ in per coat. Do not weigh equal amounts."],
  ["Superclear Liquid Glass 2:1 · bulk",null,null,null,"https://superepoxysystems.com/products/liquid-glass%C2%AE-deep-pour-epoxy-casting-resin-2-1-bulk-kits","9, 15 and 21 US gal bulk kits. Basis not established on this listing. No preset."],
  ["Sikafloor-263 SL N",null,"79:21",1.44,"https://gbr.sika.com/content/dam/dms/gb01/r/sikafloor_-263_sln.pdf","GB 02.02 (2020) · mixed A+B at 23 °C, before filler."],
  ["Sikafloor-150 Plus",null,"74:26",1.08,"https://fra.sika.com/dam/dms/fr01/4/sikafloor-150-plus.pdf","FR 01.03 (2025) · A+B."],
  ["Sikafloor-151",null,"85:15",1.47,"https://fra.sika.com/dam/dms/fr01/g/sikafloor-151.pdf","FR 12.01 (2023) · A+B at 23 °C."],
  ["Diamont · 3.6 kg",null,"2:1",null,"https://www.resinaepoxidiamont.com.ar/calculadora-de-resina/","Manufacturer workshop example."]
].map(([product,volume,weight,density,url,note])=>({product,volume,weight,density,url,note}));
