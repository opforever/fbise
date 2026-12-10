# Chemistry, Class 12 — Organic synthesis

*Class 12 Chemistry, unit 14, book pages 227–230*


Part of **[Chemistry, Class 12](https://fbisefold.vercel.app/chemistry-12)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/chemistry-12/unit-14-organic-synthesis>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

The book's unit 14 is about artificial intelligence in organic synthesis: how AI tools process huge amounts of data, screen millions of molecules, generate new structures, optimise lead compounds and predict activity and toxicity, so that new medicines are found faster and more cheaply. The case of halicin, a diabetes drug that an MIT deep learning model identified as an antibiotic, shows the whole process. Two supplementary sections link the reactions of units 8 to 13 into synthetic routes and explain retrosynthesis, which FBISE examined in 2026.

### Learning outcomes (1)

- Describe the use of artificial intelligence tools in designing organic molecules which may have the potential to be used as medicine (halicin can be used as an example).

## Unit 14 introduction Artificial intelligence in organic synthesis

**Organic synthesis** is the planned making of organic compounds from simpler ones. Its most valuable use is making new **medicines** (drugs). Finding a new drug the traditional way is slow and costly: chemists make and test thousands of compounds, and it often takes 10 to 15 years and more than a billion US dollars to bring one medicine to patients. Most candidate molecules fail along the way.

**Artificial intelligence (AI)** is the ability of a computer program to do tasks that normally need human intelligence, such as recognising patterns, learning from examples and making predictions. In this unit the book shows how AI tools help chemists decide **which molecules are worth making and testing** as medicines.

- **Artificial intelligence (AI)** — Computer systems that learn from data and make predictions or decisions that normally need human intelligence.
- **Machine learning (ML)** — A branch of AI in which a program learns patterns from a large set of examples (data) instead of being given fixed rules.
- **Deep learning** — Machine learning that uses artificial neural networks with many layers; it can learn very complex patterns, for example between a molecule's structure and its activity.
- **Drug candidate** — A molecule that is expected to have a useful effect on the body and is chosen for further testing.

How can a computer 'read' a molecule? The structure is turned into numbers. One way is a **SMILES string**, a line of text that describes the atoms and bonds (ethanol is CCO); another is a **molecular graph**, in which atoms are points and bonds are lines. The model learns links between these structures and measured properties such as antibacterial activity or toxicity, then predicts the same properties for molecules nobody has tested.


![Six stages of drug discovery in a vertical flow chart: target identification, hit discovery, lead optimisation, preclinical tests, clinical trials, approval and use; beside each, a note on how AI helps.](images/unit-14-organic-synthesis-fig01.svg)

*The main stages of drug discovery and development, and where AI tools help.*


> **AI and the Nobel Prize**
> In 2024 the Nobel Prize in Chemistry was shared by Demis Hassabis and John Jumper for AlphaFold, an AI program that predicts the 3D shape of proteins from their amino acid sequence, and by David Baker for computer design of new proteins. Knowing a protein's shape helps chemists design drug molecules that fit it.
>

> **What these notes cover**
> The book's unit 14 text covers only the use of AI in drug discovery (sections 14.1 to 14.3). Sections 5 and 6 of these notes add the standard 'organic synthesis' skills (planning routes, functional group interconversions and retrosynthesis) that link the reactions of units 8 to 13; FBISE asked two retrosynthesis questions in 2026.
>

## 14.1 Influence of artificial intelligence on pharmaceutical research · Often examined

AI has strongly influenced pharmaceutical research and development, especially the search for natural and synthetic compounds that could be used as medicines. The book lists five advantages of AI tools. Learn the five headings; each makes a good short answer.

### 1. Data-driven discovery

AI can process **vast amounts** of chemical, biological and pharmacological data, far more than a team of scientists could read, to identify possible drug candidates. It finds patterns that link structure to activity. Example: **halicin** was discovered by an AI model trained on a dataset of known medicinal compounds; the model predicted antibacterial properties of halicin that had not been noticed before.

### 2. Virtual screening

**Virtual screening** is the computer-based (online) testing of huge libraries of chemical compounds to pick out those most likely to interact with a particular biological target, such as an enzyme or a bacterial membrane. Only the top-ranked molecules are then made or bought and tested in the laboratory. This speeds up the early stages of drug development and narrows the pool of candidates from **millions to a manageable number**. For halicin, the AI examined over **100 million molecules** in the **ZINC15** database, a free online library of commercially available compounds.

**Virtual screening does not replace laboratory tests; it decides which few molecules are worth testing.**

|  | Traditional (high-throughput) screening | Virtual screening |
| --- | --- | --- |
| How | each compound is physically tested in the lab | a computer model scores each compound |
| Number tested | thousands to about a million | hundreds of millions |
| Time and cost | months, expensive chemicals and robots | days, mainly computer time |
| Output | measured activity | a short ranked list, which must then be tested in the lab |

### 3. Molecular generation

Instead of only searching known molecules, **generative models** invent new ones. They learn the patterns of real chemical structures and then create **new molecules with desired properties** that can be synthesised and tested. They are useful for exploring chemical structures outside the known compounds. Two types named in the book:

- Variational autoencoder (VAE): an encoder turns each molecule into a short list of numbers (a point in a 'chemical space'), and a decoder turns numbers back into a molecule. Picking new points between or near good molecules gives new, similar molecules.
- Generative adversarial network (GAN): two networks compete. The generator makes new molecules; the discriminator tries to tell them apart from real drug-like molecules. As they compete, the generator learns to make realistic, useful molecules.

> **Note**
> The book writes 'variable autoencoder'. The correct name is
>
> variational autoencoder
>
> (VAE).
>

### 4. Optimizing lead compounds

A **lead compound** is a molecule that already shows the desired biological activity but needs improvement (for example it is too weak, too toxic or breaks down too quickly in the body). Chemists change its structure step by step: add or swap functional groups, change chain length, and so on. AI speeds up this cycle of design and testing by **predicting how each change in structure will affect performance (potency), stability and safety** before the molecule is made, and it recommends the most promising changes.

### 5. Prediction of biological activity and toxicity

Machine learning models forecast how a substance will behave in the body and whether it is likely to be **toxic**. By comparing a new molecular structure with existing data on similar structures, the model flags potentially dangerous substances early, which reduces the need for extensive laboratory and animal testing. Machine learning also helps to understand **how new medicines work** (their mechanism) and to propose their molecular effects in living systems, which guides further improvement.

> **In the exam**
> A short question on any of these five points is marked as: definition or statement (1), how AI does it (1), example or benefit (1). Use halicin as the example wherever possible: data-driven discovery, screening of ZINC15, and prediction of activity.
>

> **AI that plans syntheses**
> AI is also used to plan how to make a molecule. Retrosynthesis programs such as Synthia (earlier called Chematica) and IBM RXN work backwards from the target structure through millions of known reactions and suggest practical synthetic routes. This is the same 'work backwards' idea explained in section 6.
>

## 14.2 Case study: halicin · Often examined

**Halicin** is the best-known example of a medicine candidate found by AI. It was first studied as a possible **diabetes drug** but was not developed further. In 2020 researchers at the **Massachusetts Institute of Technology (MIT)**, Cambridge, USA, found with a deep learning model that it is a powerful **antibiotic**. It is named after HAL 9000, the computer in the film *2001: A Space Odyssey*.

![halicin C_{5}H_{3}N_{5}O_{2}S_{3}: a nitrothiazole ring joined through S to an aminothiadiazole ring](../../images-shared/mol/88d75af4531b75ed.png)

*halicin C_{5}H_{3}N_{5}O_{2}S_{3}: a nitrothiazole ring joined through S to an aminothiadiazole ring*

### Key steps and the role of AI

**The halicin story (book section 14.2, with standard details from the MIT study).**

| Step | What was done | Role of AI |
| --- | --- | --- |
| 1. Training | About 2300 molecules (known drugs and natural products) were tested for their ability to stop the growth of the bacterium *E. coli*. | A deep learning model learned the link between molecular structure and antibacterial activity. |
| 2. Screening a drug library | The trained model scored about 6000 molecules already studied as drugs. | It ranked halicin highly, although its structure is unlike any known antibiotic (drug repurposing). |
| 3. Screening ZINC15 | Over 100 million molecules were scored in a few days. | Virtual screening found further candidates; this would be impossible in a laboratory. |
| 4. Predicting action and safety | Top candidates were checked for predicted toxicity. | Halicin was predicted to have low toxicity to human cells and to disrupt bacterial cell membranes. |
| 5. Laboratory confirmation | Halicin was tested on bacteria and in mice. | The AI prediction was confirmed: it killed many antibiotic-resistant bacteria. |

**How it works:** halicin disrupts the bacterial cell membrane. It destroys the difference in hydrogen-ion concentration (the electrochemical gradient) across the membrane that bacteria need to make ATP (energy). This is a different target from most antibiotics, which is why bacteria that resist older drugs are still killed, and why in the laboratory *E. coli* did not become resistant to halicin in 30 days while it became resistant to ciprofloxacin within days.

**Results:** laboratory tests showed that halicin works against many antibiotic-resistant bacteria, for example *Acinetobacter baumannii*, *Clostridioides difficile* and *Mycobacterium tuberculosis*. Halicin is still being studied; it has not yet been approved as a medicine for humans.

### Why the case matters

- It proved that AI can find a useful drug that human experts had missed, because its structure did not look like an antibiotic.
- It is an example of drug repurposing : finding a new use for an existing compound, which saves time because some safety data already exist.
- It shows how AI can help against antibiotic resistance , one of the most serious health threats.
- The success of halicin underscores the power of AI to identify and optimize new drugs, and promises faster, more effective development of medicines in future.

> **Note**
> The book spells the name 'Hallicin' and 'helicin' in places. The correct spelling is
>
> halicin
>
> .
>

## 14.3 Advantages of AI in drug development

The book sums up the use of AI in drug development in three advantages:

- **Speed** — AI greatly reduces the time needed to find new drug candidates: screening that would take years in a laboratory takes days on a computer.
- **Cost-effectiveness** — By narrowing down the list of possible candidates early, AI reduces the costs of experimental testing: fewer chemicals, fewer failed experiments and fewer animal tests.
- **Innovation** — AI can explore new chemical structures that traditional methods may not consider, leading to entirely new classes of drugs (halicin is structurally unlike older antibiotics).

> **Common mistake**
> AI does
>
> not
>
> remove the need for laboratory tests and clinical trials, and it does not manufacture drugs. Every AI prediction must still be confirmed by experiment, and a new medicine must still pass clinical trials and approval by regulatory bodies.
>

### Limitations (for a balanced long answer)

- A model is only as good as its training data : too little or poor-quality data gives wrong predictions.
- Many models are a 'black box': they do not explain why a molecule should work.
- A predicted molecule may be very hard or expensive to synthesise .

## Supplement (units 8 to 13) Synthetic routes and functional group interconversions

A **synthetic route** is the sequence of reactions used to make a **target molecule** from available starting materials. Most routes change one functional group into another (a **functional group interconversion**) and sometimes lengthen the carbon chain. The reactions below come from units 8 to 13 and from grade 11; together they form a 'map' for planning routes.


![Reaction map with boxes for alkane, alkene, halogenoalkane, amine, nitrile, alcohol, ketone, aldehyde, carboxylic acid and ester, joined by arrows labelled with reagents and conditions.](images/unit-14-organic-synthesis-fig02.svg)

*Key interconversions. Halogenoalkanes and alcohols are the 'crossroads' of organic synthesis.*


**Reagents and conditions to learn for route questions.**

| Change | Reagent and conditions | Type of reaction |
| --- | --- | --- |
| alkane → halogenoalkane | Cl_{2} or Br_{2}, UV light | free radical substitution |
| alkene → alkane | H_{2}, Ni catalyst, 150^{∘}C | addition (hydrogenation) |
| alkene → halogenoalkane | HBr (or HCl), room temperature | electrophilic addition |
| alkene → alcohol | steam, H_{3}PO_{4} catalyst, 300^{∘}C, 60 atm | electrophilic addition (hydration) |
| halogenoalkane → alcohol | NaOH (aq) or KOH (aq), heat under reflux | nucleophilic substitution |
| halogenoalkane → alkene | KOH in ethanol, heat | elimination |
| halogenoalkane → nitrile | KCN in ethanol, heat under reflux | nucleophilic substitution (adds 1 C) |
| halogenoalkane → amine | excess concentrated NH_{3} in ethanol, heat in a sealed tube | nucleophilic substitution |
| nitrile → carboxylic acid | dilute HCl or H_{2}SO_{4}, heat under reflux | hydrolysis |
| nitrile → amine | LiAlH_{4} in dry ether (or H_{2}, Ni) | reduction |
| alcohol → halogenoalkane | PCl_{5}, SOCl_{2}, or HBr (from NaBr + conc. H_{2}SO_{4}) | substitution |
| alcohol → alkene | concentrated H_{2}SO_{4}, 170^{∘}C (or Al_{2}O_{3}, 350^{∘}C) | elimination (dehydration) |
| 1° alcohol → aldehyde | K_{2}Cr_{2}O_{7} / dilute H_{2}SO_{4}, warm, distil the aldehyde off as it forms | oxidation |
| 1° alcohol or aldehyde → carboxylic acid | excess K_{2}Cr_{2}O_{7} / dilute H_{2}SO_{4}, heat under reflux | oxidation |
| 2° alcohol → ketone | K_{2}Cr_{2}O_{7} / dilute H_{2}SO_{4}, heat | oxidation |
| aldehyde or ketone → alcohol | NaBH_{4} (or LiAlH_{4}) | reduction |
| aldehyde or ketone → hydroxynitrile | HCN with a little KCN | nucleophilic addition (adds 1 C) |
| carboxylic acid → ester | alcohol, a few drops of concentrated H_{2}SO_{4}, heat | esterification (condensation) |
| carboxylic acid → acyl chloride | PCl_{5} or SOCl_{2} | substitution |
| benzene → nitrobenzene | concentrated HNO_{3} + concentrated H_{2}SO_{4}, below 55^{∘}C | electrophilic substitution |
| nitrobenzene → phenylamine | Sn + concentrated HCl, heat, then NaOH | reduction |
| phenylamine → benzenediazonium chloride | NaNO_{2} + HCl, below 10^{∘}C | diazotisation |
| benzenediazonium ion → phenol | warm with water | hydrolysis (N_{2} evolved) |
| benzene → methylbenzene | CH_{3}Cl, anhydrous AlCl_{3} | Friedel-Crafts alkylation |

### Making the carbon chain longer

Most interconversions keep the number of carbon atoms the same. When the target has **one more carbon** than the starting material, a C−C bond must be made. The two reactions at this level that do this both use the cyanide ion:

> CH_{3}CH_{2}Br + CN^{−} ethanolreflux CH_{3}CH_{2}CN + Br^{−}
>

halogenoalkane to nitrile: bromoethane (2 C) gives propanenitrile (3 C)

> CH_{3}CHO + HCN KCN CH_{3}CH(OH)CN
>

aldehyde to hydroxynitrile: ethanal (2 C) gives 2-hydroxypropanenitrile (3 C)

The −CN group is then hydrolysed to −COOH or reduced to −CH_{2}NH_{2}. Friedel-Crafts alkylation and acylation do the same job for benzene rings.

> **Remember**
> Watch the difference between
>
> aqueous
>
> and
>
> alcoholic
>
> KOH
>
> with halogenoalkanes: aqueous gives an
>
> alcohol
>
> (substitution); alcoholic (ethanolic) gives an
>
> alkene
>
> (elimination).
>

### Choosing a good route

- Fewer steps are better. Every step loses some product, so the overall yield falls quickly with the number of steps.
- Each step should give one main product without unwanted isomers or side reactions.
- Starting materials should be cheap and available; reagents and conditions should be safe (for example, KCN and HCN are very toxic and need great care).

> overall yield = y_{1} × y_{2} × y_{3} × ⋯
>

y_{1}, y_{2}, …: fractional yields of the separate steps

#### Overall yield of a three-step route

A route has three steps with yields of 80%, 70% and 90%. What is the overall yield?

1. Multiply the fractional yields, because each step uses only the product of the step before. 0.80 × 0.70 × 0.90 = 0.504
2. Convert to a percentage. 0.504 × 100% = 50.4%

overall yield ≈ 50%

## Supplement (section 9.6 and units 8 to 13) Retrosynthesis: working backwards from the target

**Retrosynthesis** (retrosynthetic analysis) is a way of planning a synthesis by starting from the **target molecule** and working **backwards**, one step at a time, to simple starting materials. At each step you ask: 'Which known reaction could make this compound, and from what?' The backward step is shown with an open arrow, ⇒, which means 'can be made from'. The idea was developed by E. J. Corey (Nobel Prize in Chemistry, 1990). The book introduces it for halogenoalkanes in section 9.6.

- **Target molecule** — The compound that has to be made.
- **Disconnection** — An imaginary breaking of a bond in the target to find simpler pieces that a known reaction could join.
- **Precursor** — The compound one step before the target in a synthetic route.

### Method

1. Identify the functional group(s) in the target and in the starting material given.
2. Count the carbon atoms. If the chain is longer by one, a C−C bond must be formed (use CN^{−} ).
3. Work backwards: find a reaction that makes the target's functional group and write its precursor. Repeat until you reach the starting material.
4. Now write the route forwards , with reagents and conditions over each arrow, and check each step.

#### Retrosynthesis of propan-2-ol from a halogenoalkane

Given the alcohol product CH_{3}CH(OH)CH_{3}, deduce the halogenoalkane starting material using retrosynthesis.

1. The target is a secondary alcohol with 3 carbon atoms. An −OH group is put on a carbon by nucleophilic substitution of a halogen by OH^{−}, so disconnect the C−OH bond. CH_{3}CH(OH)CH_{3} ⇒ CH_{3}CH(X)CH_{3} + OH^{−}
2. The carbon that carried OH must have carried the halogen. So the precursor is 2-bromopropane (2-chloropropane or 2-iodopropane would also work). CH_{3}CH(OH)CH_{3} ⇒ CH_{3}CHBrCH_{3}
3. Write the forward reaction with conditions. CH_{3}CHBrCH_{3} + NaOH (aq) heat CH_{3}CH(OH)CH_{3} + NaBr

![2-bromopropane starting material](../../images-shared/mol/88961c118ffe8d6c.png)

*2-bromopropane starting material*

![propan-2-ol target](../../images-shared/mol/35326b933c862842.png)

*propan-2-ol target*

starting material: CH_{3}CHBrCH_{3} (2-bromopropane)

> **In the exam**
> This was 2026 Set B Q.2 (vii) (3 marks), and the same idea for butan-2-ol (
>
> CH_{3}CH(OH)CH_{2}CH_{3} ⇒ CH_{3}CHBrCH_{2}CH_{3}
>
> , 2-bromobutane) was Set D Q.2 (viii) OR. Both are answered in full in the unit 9 notes. Marks: the backward step with
>
> ⇒
>
> (1), the name and formula of the halogenoalkane (1), the forward equation with aqueous
>
> NaOH
>
> (1).
>

#### Ethanol to propanoic acid (chain lengthened by one carbon)

Suggest a three-step synthesis of propanoic acid, CH_{3}CH_{2}COOH, from ethanol.

**Analysis.** The target has 3 C, ethanol has 2 C, so a C−C bond must be made with CN^{−}. Working backwards:

> CH_{3}CH_{2}COOH ⇒ CH_{3}CH_{2}CN ⇒ CH_{3}CH_{2}Br ⇒ CH_{3}CH_{2}OH
>

**Forward route:**

1. Step 1: convert the alcohol to a halogenoalkane (substitution). CH_{3}CH_{2}OH + HBr NaBr, conc. H2SO4 CH_{3}CH_{2}Br + H_{2}O
2. Step 2: add one carbon with cyanide (nucleophilic substitution). CH_{3}CH_{2}Br + KCN ethanolreflux CH_{3}CH_{2}CN + KBr
3. Step 3: hydrolyse the nitrile with dilute acid. CH_{3}CH_{2}CN + 2 H_{2}O + HCl reflux CH_{3}CH_{2}COOH + NH_{4}Cl

![ethanol](../../images-shared/mol/89b394fd02e5e5e6.png)

*ethanol*

![bromoethane](../../images-shared/mol/6950681a7a31f798.png)

*bromoethane*

![propanenitrile](../../images-shared/mol/e67773e0084f17bc.png)

*propanenitrile*

![propanoic acid](../../images-shared/mol/103f2657047ad454.png)

*propanoic acid*

CH_{3}CH_{2}OH CH_{3}CH_{2}Br CH_{3}CH_{2}CN CH_{3}CH_{2}COOH

#### Ethene to ethyl ethanoate

Using ethene as the only organic starting material, show how ethyl ethanoate, CH_{3}COOCH_{2}CH_{3}, can be made.

**Analysis.** An ester is made from an acid and an alcohol: CH_{3}COOCH_{2}CH_{3} ⇒ CH_{3}COOH + CH_{3}CH_{2}OH. Both pieces have 2 C, so both can come from ethene: ethanol by hydration, and ethanoic acid by oxidising part of that ethanol.

1. Hydration of ethene gives ethanol. CH_{2}=CH_{2} + H_{2}O H3PO4300^{∘}C, 60 atm CH_{3}CH_{2}OH
2. Oxidise part of the ethanol fully to ethanoic acid (excess oxidant, reflux). CH_{3}CH_{2}OH + 2 [O] K2Cr2O7/H+reflux CH_{3}COOH + H_{2}O
3. Esterify the acid with the rest of the ethanol. CH_{3}COOH + CH_{3}CH_{2}OH conc. H2SO4heat CH_{3}COOCH_{2}CH_{3} + H_{2}O

![ethene](../../images-shared/mol/67f56ffc88776d92.png)

*ethene*

![ethanol](../../images-shared/mol/89b394fd02e5e5e6.png)

*ethanol*

![ethanoic acid](../../images-shared/mol/6a2307f86745c292.png)

*ethanoic acid*

![ethyl ethanoate](../../images-shared/mol/9c82a341e1dcedda.png)

*ethyl ethanoate*

#### Benzene to phenol

Outline a synthesis of phenol from benzene, giving reagents and conditions.

**Analysis.** An −OH cannot be put directly on a benzene ring by substitution. Phenol is made from a diazonium salt, which comes from phenylamine, which comes from nitrobenzene: C_{6}H_{5}OH ⇒ C_{6}H_{5}N_{2}^{+} ⇒ C_{6}H_{5}NH_{2} ⇒ C_{6}H_{5}NO_{2} ⇒ C_{6}H_{6}.

1. Nitration (electrophilic substitution). C_{6}H_{6} + HNO_{3} conc. H2SO455^{∘}C C_{6}H_{5}NO_{2} + H_{2}O
2. Reduction of the nitro group. C_{6}H_{5}NO_{2} + 6 [H] Sn, conc. HClheat C_{6}H_{5}NH_{2} + 2 H_{2}O
3. Diazotisation in the cold (the diazonium salt decomposes above about 10^{∘}C). C_{6}H_{5}NH_{2} + NaNO_{2} + 2 HCl below 10^{∘}C C_{6}H_{5}N_{2}^{+}Cl^{−} + NaCl + 2 H_{2}O
4. Warm the diazonium solution with water; nitrogen gas is given off. C_{6}H_{5}N_{2}^{+}Cl^{−} + H_{2}O warm C_{6}H_{5}OH + N_{2} + HCl

![benzene](../../images-shared/mol/8448043181b9a6b0.png)

*benzene*

![nitrobenzene](../../images-shared/mol/fa28c81ff66380f5.png)

*nitrobenzene*

![phenylamine](../../images-shared/mol/9e83fe5a5d956a5c.png)

*phenylamine*

![phenol](../../images-shared/mol/3db4fe68296a6b09.png)

*phenol*

> **Common mistake**
> Do not reverse the arrow symbols. In a retrosynthesis the open arrow
>
> ⇒
>
> points from the target back to its precursor; in the forward route the ordinary reaction arrow
>
> →
>
> carries the reagents and conditions.
>

## Formula sheet

**Halogenoalkane to alcohol**

$$ \ce{R-X + OH- ->[\text{aq},\ \text{heat}] R-OH + X-} $$
$\ce{R}$: alkyl group; $\ce{X}$: Cl, Br or I

**Halogenoalkane to nitrile (adds one carbon)**

$$ \ce{R-X + CN- ->[\text{ethanol}][\text{reflux}] R-CN + X-} $$
the new $\ce{C-C}$ bond lengthens the chain by one carbon

**Hydrolysis of a nitrile**

$$ \ce{R-CN + 2H2O + H+ ->[\text{reflux}] R-COOH + NH4+} $$
dilute acid, heat under reflux

**Esterification**

$$ \ce{RCOOH + R'OH <=>[\text{conc. H2SO4}][\text{heat}] RCOOR' + H2O} $$
$\ce{R}$, $\ce{R'}$: alkyl groups

**Retrosynthetic step**

$$ \text{target} \Rightarrow \text{precursor} $$
the open arrow $\Rightarrow$ means 'can be made from'

**Overall yield of a multistep route**

$$ \text{overall yield} = y_1 \times y_2 \times y_3 \times \cdots $$
$y_1, y_2, \ldots$: fractional yields of the separate steps
Units: fraction or percentage

## Key terms

- **Organic synthesis** — The planned preparation of organic compounds, often medicines, from simpler starting materials.
- **Artificial intelligence (AI)** — Computer systems that learn from data and make predictions or decisions that normally need human intelligence.
- **Machine learning** — A branch of AI in which a program learns patterns from examples (data) instead of following fixed rules.
- **Deep learning** — Machine learning with artificial neural networks of many layers, able to learn complex links such as structure to activity.
- **Drug candidate** — A molecule expected to have a useful effect on the body and chosen for further testing.
- **Data-driven discovery** — Using AI to process vast chemical, biological and pharmacological data to identify possible drug candidates.
- **Virtual screening** — Computer-based testing of very large libraries of compounds to find those most likely to interact with a biological target.
- **ZINC15** — A free online database of over 100 million commercially available compounds; it was screened by AI in the discovery of halicin.
- **Molecular generation** — Use of generative AI models to create new molecules with desired properties.
- **Variational autoencoder (VAE)** — A generative model that encodes molecules as numbers in a chemical space and decodes new points back into new molecules.
- **Generative adversarial network (GAN)** — A generative model in which a generator makes new molecules and a discriminator judges them, so the generator improves.
- **Lead compound** — A molecule that shows the desired biological activity and is used as the starting point for structural improvement.
- **Lead optimisation** — Improving a lead compound's potency, stability and safety by changing its structure; AI predicts the effect of each change.
- **Toxicity prediction** — Use of machine learning to forecast whether a substance is likely to be harmful before it is tested.
- **Drug repurposing** — Finding a new medical use for a compound originally developed for another purpose.
- **Halicin** — A compound ($\ce{C5H3N5O2S3}$) first developed as a diabetes drug and identified by AI at MIT as an antibiotic effective against resistant bacteria.
- **Antibiotic resistance** — The ability of bacteria to survive antibiotics that used to kill them.
- **Synthetic route** — The sequence of reactions used to make a target molecule from available starting materials.
- **Functional group interconversion** — A reaction that changes one functional group into another, such as an alcohol into an aldehyde.
- **Retrosynthesis** — Planning a synthesis by working backwards from the target molecule to simpler starting materials.
- **Target molecule** — The compound that has to be synthesised.
- **Disconnection** — An imaginary breaking of a bond in the target to find simpler pieces that a known reaction could join.

## Multiple choice questionsp. 228

### Qi

What is the primary function of AI in drug discovery as exemplified by the discovery of Halicin?

- A. Manufacturing drugs
- B. Predicting biological activity and toxicity
- C. Performing virtual screening
- **D. Both B and C** ← correct answer

**Why**

In the halicin study the AI model did both jobs: it **predicted antibacterial activity** (and low toxicity) from structure, and it **virtually screened** over 100 million molecules in the ZINC15 database. AI does not manufacture drugs, so A is wrong, and choosing only B or only C leaves out half of its role.

### Qii

What was Halicin originally developed for before being repurposed as an antibiotic?

- A. Cancer treatment
- **B. Diabetes** ← correct answer
- C. Cardiovascular disease
- D. Alzheimer's disease

**Why**

Halicin was first studied as a possible **diabetes** drug. AI later predicted its antibacterial activity, so it was repurposed as an antibiotic.

### Qiii

Which database was used to screen molecules when discovering Halicin?

- A. PubChem
- B. DrugBank
- **C. ZINC15** ← correct answer
- D. ChemSpider

**Why**

The AI model examined over 100 million molecules in the **ZINC15** database, a free online library of commercially available compounds. PubChem, DrugBank and ChemSpider are other chemical databases but were not the one named in this case.

### Qiv

What advantage does AI offer in the early stages of drug discovery?

- A. Increased manufacturing speed
- B. Reduction in the need for clinical trials
- **C. Cost-effective narrowing down of potential candidates** ← correct answer
- D. Ensuring drug approval from regulatory bodies

**Why**

In the early stages AI screens huge libraries and narrows millions of molecules down to a few worth testing, which saves time and money. It does not affect manufacturing, cannot replace clinical trials, and cannot guarantee approval.

### Qv

What was the original purpose of the compound Halicin before its antibiotic properties were discovered?

- A. An anti-inflammatory agent
- **B. A diabetes drug** ← correct answer
- C. A painkiller
- D. A cholesterol-lowering drug

**Why**

Halicin was originally developed as a **diabetes drug** (the same fact as MCQ ii). Its antibacterial activity was found later by an AI model at MIT.

## Short answer questionsp. 228

### Qi · 3 marks

What is the significance of AI in predicting the biological activity and toxicity of compounds?

**Solution**

Machine learning models learn from data on thousands of compounds whose activity and toxicity are already known. By comparing a new molecular structure with this data, they **forecast how the substance will behave in the body** (its biological activity) and **whether it is likely to be toxic**, before it is made.

**Significance:** (1) dangerous substances are identified at an early stage, so time and money are not wasted on them; (2) the need for extensive laboratory and **animal testing** is reduced; (3) the models help explain how new medicines work and suggest improvements. Example: the MIT model predicted that halicin would kill bacteria and have low toxicity to human cells, and lab tests confirmed it.

### Qii · 3 marks

Explain how AI models help in the optimization of lead compounds during drug discovery.

**Solution**

A **lead compound** is a molecule that already shows the desired biological activity but needs improvement, for example because it is weak, toxic or unstable in the body. Chemists improve it by changing its structure (adding, removing or swapping groups).

AI models **predict how each change in structure will affect the molecule's performance (potency), stability and safety** before it is synthesised. They recommend the most promising changes, so fewer molecules have to be made and tested. This speeds up the repeated cycle of design, synthesis and testing, and gives a better drug candidate in less time and at lower cost.

### Qiii · 3 marks

Describe the process of virtual screening and its importance in the context of AI-driven drug discovery.

**Solution**

**Virtual screening** is the computer-based testing of very large libraries of chemical compounds to find those most likely to interact with a particular biological target (for example an enzyme or a bacterial membrane).

**Process:** (1) an AI model is trained on known active and inactive molecules; (2) the structures of millions of molecules from a database are fed into the model; (3) the model scores and ranks every molecule; (4) only the top-ranked few are bought or synthesised and tested in the laboratory.

**Importance:** it narrows the pool from millions to a manageable number, which speeds up the early stages of drug development and lowers costs. For halicin, over 100 million molecules of the ZINC15 database were screened in days.

### Qiv · 3 marks

What role did the deep learning model play in the discovery of Halicin as an antibiotic?

**Solution**

MIT researchers trained a **deep learning model** on the molecular structures and measured antibacterial activity of about 2300 compounds. The model learned which structural features stop the growth of bacteria.

The trained model then screened thousands of known drug molecules and ranked **halicin**, originally a diabetes drug, as a likely antibiotic, although its structure is unlike known antibiotics. It also predicted low toxicity and an ability to disrupt bacterial cell membranes. Laboratory tests confirmed that halicin kills many antibiotic-resistant bacteria. So the model **identified** the candidate and **predicted** its activity; experiment confirmed it.

### Qv · 3 marks

Why is MIT notable in the field of AI and drug discovery?

**Solution**

The **Massachusetts Institute of Technology (MIT)**, Cambridge, USA, is notable because its researchers made the first well-known discovery of an antibiotic by deep learning. In 2020 they trained a model on the structures and bioactivity of thousands of compounds and used it to identify **halicin**, an old diabetes drug, as a powerful new antibiotic.

Their model screened over 100 million molecules, and laboratory tests confirmed that halicin kills many antibiotic-resistant bacteria. This showed that AI can find drugs that human experts miss and can speed up the fight against antibiotic resistance. MIT groups have since used the same approach to find other candidate antibiotics.

## Long answer questionsp. 228

### Qi · 7 marks

Discuss the various stages of drug discovery where AI tools are utilized, providing examples for each stage. How does AI improve the efficiency and effectiveness of these stages?

**Solution**

#### Introduction

Drug discovery is the long process of finding a new medicine and proving it safe and effective. Traditionally it takes 10 to 15 years and costs over a billion US dollars, and most candidates fail. Artificial intelligence (AI), especially machine learning, now helps at almost every stage.


![Six stages of drug discovery in a vertical flow chart with a note on how AI helps at each stage.](images/unit-14-organic-synthesis-fig03.svg)

*Stages of drug discovery and the role of AI.*


#### Stages where AI is used (with examples)

- Target identification: AI analyses vast biological data to find the protein or process a drug should act on. Example: AlphaFold predicts the 3D shapes of proteins, so drugs can be designed to fit them.
- Hit discovery (data-driven discovery and virtual screening): AI models trained on known compounds scan huge libraries and pick molecules likely to be active. Example: the MIT model screened over 100 million molecules in the ZINC15 database and found halicin.
- Molecular generation: generative models such as variational autoencoders (VAE) and generative adversarial networks (GAN) design completely new molecules with the desired properties.
- Lead optimisation: AI predicts how changes in a lead compound's structure will affect its potency, stability and safety, and recommends the best changes.
- Preclinical testing: machine learning predicts biological activity and toxicity, so harmful molecules are dropped early and fewer animal tests are needed. Example: halicin was predicted to have low toxicity to human cells.
- Clinical trials and after approval: AI helps select suitable patients, design trials and monitor reports of side effects.

#### How AI improves efficiency and effectiveness

- Speed: screening that would take years in a laboratory takes days on a computer.
- Cost-effectiveness: narrowing millions of candidates to a few reduces the cost of experimental testing.
- Innovation: AI explores new chemical structures that chemists might not consider, leading to new classes of drugs (halicin is unlike any older antibiotic).
- Better success rate: predicting toxicity and activity early means fewer late, expensive failures.

> **In the exam**
> Conclude with one line: AI predictions must still be confirmed in the laboratory and by clinical trials, so AI makes drug discovery faster and cheaper but does not replace experiments.
>

### Qii · 7 marks

Examine the case study of Halicin to illustrate the broader implications of AI in drug repurposing. What were the key steps involved, and how did AI contribute to each step? What does this case study suggest about the future of AI in medicinal chemistry?

**Solution**

#### Background

**Drug repurposing** means finding a new medical use for a compound that was developed for something else. **Halicin** was originally developed as a **diabetes drug**. In 2020 researchers at MIT used artificial intelligence to show that it is a powerful **antibiotic**.

![halicin $\ce{C5H3N5O2S3}$](../../images-shared/mol/88d75af4531b75ed.png)

*halicin $\ce{C5H3N5O2S3}$*

#### Key steps and the contribution of AI

- Step 1, collecting data and training: about 2300 molecules were tested for their ability to stop the growth of E. coli . A deep learning model was trained on their structures and activity, so it learned which structural features give antibacterial action.
- Step 2, screening known drugs: the trained model scored thousands of molecules already studied as drugs. It ranked halicin highly even though its structure does not resemble any known antibiotic, something a human chemist would probably have missed.
- Step 3, virtual screening on a large scale: the model examined over 100 million molecules in the ZINC15 database within days, showing how AI can search chemical space far beyond laboratory capacity.
- Step 4, predicting action and safety: the AI predicted low toxicity to human cells and an ability to disrupt bacterial cell membranes (the electrochemical gradient the cell needs for energy).
- Step 5, laboratory confirmation: tests confirmed that halicin kills many antibiotic-resistant bacteria, such as Acinetobacter baumannii and Clostridioides difficile , and that bacteria did not easily become resistant to it.

#### Broader implications for drug repurposing

Because repurposed compounds have already been made and partly studied, AI screening of existing drug libraries can quickly turn old molecules into new treatments, saving much of the time and cost of developing a new molecule from zero. It is especially valuable against **antibiotic resistance**, where new drugs are urgently needed.

#### Future of AI in medicinal chemistry

- AI will be used routinely to identify and optimise drug candidates, making discovery faster, cheaper and more innovative .
- Generative models will design entirely new classes of molecules, and AI tools will also plan how to synthesise them.
- Scientists will still be needed: AI predictions must be confirmed by laboratory tests and clinical trials, and good results need large, high-quality data.

> **Remember**
> Halicin has not yet been approved as a medicine for humans; it shows the power of AI but is still being tested.
>

## Exam focus

1. The five ways AI is used in pharmaceutical research (data-driven discovery, virtual screening, molecular generation, lead optimisation, prediction of activity and toxicity). (long) Book section 14.1 in full; every short question of the exercise is one of these points. Go to answer
2. Case study of halicin: key steps and the role of AI. (long) Book long question (ii) and three MCQs come from this case. Go to answer
3. Stages of drug discovery where AI is used, with examples. (long) Book long question (i); the flow chart earns marks. Go to answer
4. What is virtual screening? Why is it important? (short) Definition plus the halicin example (ZINC15, over 100 million molecules) is a likely 3-mark question. Go to answer
5. Advantages of AI in drug development: speed, cost-effectiveness, innovation. (short) Book section 14.3 and MCQ iv; easy marks. Go to answer
6. Role of AI in lead optimisation and in predicting toxicity. (short) Book short questions (i) and (ii). Go to answer
7. Retrosynthesis: deduce the halogenoalkane that gives a given alcohol. (short) Asked twice in 2026 (Set B Q.2 (vii), Set D Q.2 (viii) OR; mapped to unit 9). Go to answer
8. Reagents and conditions for key interconversions; lengthening a chain with cyanide. (short) Route questions from units 8 to 13 need this reaction map. Go to answer

