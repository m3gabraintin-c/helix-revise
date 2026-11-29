import json, re, sys
OUT = "/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/work/evidence/chem/reword-0-2.json"
REPORT = "/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/reports/chem/2022chem-report.txt"
P = {
 "chem-2022-mc-Q16": ("Naming a branched haloalkane that also carries a hydroxyl group.", None),
 "chem-2022-mc-Q18": ("Predicting the spontaneous direction of a redox reaction from standard electrode potentials.", None),
 "chem-2022-mc-Q19": ("Identifying which carbon in a molecule is a stereocentre.", None),
 "chem-2022-mc-Q21": ("Distinguishing how enzymes and coenzymes behave during catalysed reactions.", None),
 "chem-2022-mc-Q23": ("Writing the recharge equation for a lithium-ion cell.", None),
 "chem-2022-mc-Q24": ("Explaining how side-group polarity affects retention in chromatography.", None),
 "chem-2022-mc-Q25": ("Relating water uptake of biodiesel to the polarity of its functional groups.", None),
 "chem-2022-mc-Q26": ("Interpreting calorimeter calibration data to compare calibration factors.", None),
 "chem-2022-mc-Q28": ("Reading key information from a carbon-13 NMR spectrum.", None),
 "chem-2022-mc-Q29": ("Relating bond energies to whether a halogenation step releases or absorbs energy.", None),
 "chem-2022-mc-Q30": ("Ranking species by standard electrode potential to judge redox reactivity.", None),
 "chem-2022-wr-Q1b": ("Drawing the product structure of a specified reaction.", "Many responses gave a constitutional isomer that the stated reaction could not produce."),
 "chem-2022-wr-Q1dii": ("Writing an esterification equation using the alcohol identified earlier.", "Some candidates used the wrong alcohol and carried an earlier incorrect product into this answer."),
 "chem-2022-wr-Q2a": ("Converting a gas quantity into moles as the opening step of a calculation.", "The most frequent error was heading straight for a mass rather than an amount of substance."),
 "chem-2022-wr-Q2bii": ("Explaining the role of a selectively permeable membrane in an electrochemical cell.", "Many candidates thought the membrane's job was to keep reactants apart, not to let ions pass."),
 "chem-2022-wr-Q2cii": ("Calculating the reaction quotient from equilibrium concentrations.", None),
 "chem-2022-wr-Q3bi": ("Stating how the equilibrium constant responds to a change in conditions.", "Often the response omitted a clear statement that concentrations of both reactants and products shifted."),
 "chem-2022-wr-Q3bii": ("Comparing forward reaction rates before and after a change at equilibrium.", None),
 "chem-2022-wr-Q4aii": ("Explaining why digested protein must supply the amino acids the body needs.", "Some candidates wrongly claimed gelatin could simply re-condense into collagen."),
 "chem-2022-wr-Q4bi": ("Identifying a dietary source of a vitamin.", None),
 "chem-2022-wr-Q4bii": ("Explaining the mechanism by which an antioxidant protects another substance.", "Stating only that it is an antioxidant earned nothing, since the mechanism was what the stem asked for."),
 "chem-2022-wr-Q4ci": ("Comparing the energy yield per gram of two fuels.", "Many candidates wrongly attributed higher energy per gram to a longer carbon chain."),
 "chem-2022-wr-Q4cii": ("Calculating energy released from a given mass of fuel and its energy content.", None),
 "chem-2022-wr-Q5ci": ("Identifying the source of a minor peak in a mass spectrum of a chlorine-containing compound.", None),
 "chem-2022-wr-Q5cii": ("Using peak pattern in a mass spectrum to infer relative isotope abundance.", "Most responses discussed base peaks or fragmentation and missed the isotope-abundance reasoning."),
 "chem-2022-wr-Q5d": ("Counting distinct proton environments in a molecule.", None),
 "chem-2022-wr-Q5e": ("Drawing a structure consistent with a given molecular formula and clues.", None),
 "chem-2022-wr-Q6a": ("Calculating energy released per fixed mass of a food sample.", None),
 "chem-2022-wr-Q6c": ("Selecting valid supporting reasons from a list of options.", None),
 "chem-2022-wr-Q6d": ("Ranking substances by a physical property.", None),
 "chem-2022-wr-Q6e": ("Explaining why heating an enzyme stops its catalytic activity.", None),
 "chem-2022-wr-Q6f": ("Recognising the degree of unsaturation in a set of fatty acids.", None),
 "chem-2022-wr-Q7a": ("Writing a balanced thermochemical equation for combustion with its enthalpy change.", None),
 "chem-2022-wr-Q7b": ("Calculating a mass of fuel from an energy quantity and an enthalpy of combustion.", None),
 "chem-2022-wr-Q7e": ("Judging which listed responses are valid answers to a stated question.", None),
 "chem-2022-wr-Q8a": ("Explaining why repeated concordant titres support the precision of a method.", None),
 "chem-2022-wr-Q8b": ("Calculating the mass of solute in a measured volume of a solution.", None),
 "chem-2022-wr-Q8d": ("Relating titre volume to the number of acidic groups in a sample.", None),
 "chem-2022-wr-Q8e": ("Identifying the product formed when a primary alcohol is oxidised.", None),
 "chem-2022-wr-Q8fi": ("Interpreting how the rate of an oxidation changes with reactant concentration.", None),
}
patches = {}
for eid, (skill, note) in P.items():
    f = {"skill": skill}
    if note is not None:
        f["examiner_note"] = note
    patches[eid] = f
# Limits
for eid, f in patches.items():
    assert len(f["skill"].split()) <= 20, (eid, "skill too long")
    if "examiner_note" in f:
        assert len(f["examiner_note"].split()) <= 25, (eid, "note too long")
json.dump({"patches": patches}, open(OUT, "w"), ensure_ascii=False, indent=1)
# Overlap check: any run of 8+ shared words with the report
norm = lambda s: re.findall(r"[a-z0-9]+", s.lower().replace("’", "'"))
rep = norm(open(REPORT, encoding="utf-8", errors="ignore").read())
grams = set(tuple(rep[i:i+8]) for i in range(len(rep)-7))
bad = []
for eid, f in patches.items():
    for k in ("skill", "examiner_note"):
        if k in f:
            w = norm(f[k])
            for i in range(len(w)-7):
                if tuple(w[i:i+8]) in grams:
                    bad.append((eid, k, " ".join(w[i:i+8])))
print("patched:", len(patches))
print("overlaps:", bad)
