# Chemistry, Class 12 — Spectroscopy

*Class 12 Chemistry, unit 18, book pages 275–294*


Part of **[Chemistry, Class 12](https://fbisefold.vercel.app/chemistry-12)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/chemistry-12/unit-18-spectroscopy>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

Spectroscopy works out the structure of a molecule from the way it interacts with electromagnetic radiation. This unit starts with the index of hydrogen deficiency, which gives the number of rings and π bonds from the molecular formula, then uses IR spectroscopy to find functional groups, UV-visible spectroscopy to detect conjugation and explain colour, atomic emission and absorption spectra to identify elements, and _{1}H and _{13}C NMR to find how the hydrogen and carbon atoms are arranged. Used together with mass spectrometry, these techniques identify organic compounds.

### Learning outcomes (12)

- Explain that the degree of unsaturation or index of hydrogen deficiency (IHD) can be used to determine from a molecular formula the number of rings or multiple bonds in a molecule.
- Explore how mass spectrometry (MS), proton nuclear magnetic resonance spectroscopy ( _{1}H NMR) and infrared spectroscopy (IR) are techniques that can be used to help identify compounds and to determine their structures.
- Interpret an infrared spectrum of a simple molecule to identify functional groups.
- Deduce possible structures of organic compounds using an IR spectrum and the molecular formula (examples: phenol, acetone, ethanol).
- Predict whether a given molecule will absorb in the UV-visible region.
- Predict the colour of a transition metal complex from its UV-visible spectrum.
- Explain atomic emission and atomic absorption spectra.
- Analyse different environments of carbon atoms present in a simple molecule using a _{13}C NMR spectrum.
- Use _{13}C NMR to deduce the possible structure of a simple molecule.
- Predict the number of peaks in the _{13}C NMR spectrum of a given molecule.
- Analyse different environments of protons present in a simple molecule using a proton ( _{1}H ) NMR spectrum.
- Use a proton NMR spectrum to deduce the relative number of each type of proton present and the number of equivalent protons on the carbon atom adjacent to the one to which a given proton is attached.

## Spectroscopy and the electromagnetic spectrum

When white light passes through a prism it spreads into a band of colours, as in the photograph at the start of this unit. Visible light is only a small part of a much larger family called **electromagnetic radiation**. This radiation carries energy in small packets called **photons**. Atoms and molecules can absorb or give out photons, and which photons they absorb depends on their structure. So the pattern of absorption tells a chemist what a substance is and how its atoms are joined.

- **Spectroscopy** — A technique used for structural elucidation (working out the structure) of molecules. It is based on the interaction of atoms or molecules with electromagnetic radiation.
- **Spectrum** — A graph that shows how much radiation a sample absorbs (or gives out) at each wavelength, frequency or wavenumber.
- **Electromagnetic spectrum** — The range of all frequencies of electromagnetic radiation, from radio waves to gamma rays.

All electromagnetic waves travel at the speed of light c. The **wavelength** λ is the distance between two neighbouring crests and the **frequency** ν is the number of waves passing a point per second. They are linked, and the energy E of one photon depends on the frequency:

> c = νλ E = hν = (hc)/(λ)
>

Here c = 3.00 × 10^{8} m s^{−1}, h = 6.63 × 10^{−34} J s is Planck's constant, λ is in metres and ν is in hertz (1 Hz = 1 s^{−1}). A short wavelength means a high frequency and a high photon energy.


![The electromagnetic spectrum from radio waves to gamma rays, with the regions used by NMR, IR and UV-visible spectroscopy marked](images/unit-18-spectroscopy-fig01.svg)

*The electromagnetic spectrum (after Fig 18.1). NMR uses radio waves, IR spectroscopy uses infrared, and UV-visible spectroscopy uses ultraviolet and visible light.*


**Regions of the electromagnetic spectrum and what they do to molecules.**

| Region | Typical wavelength | Effect on a molecule | Technique |
| --- | --- | --- | --- |
| Radio waves (in a strong magnet) | about 0.3 to 75 m (4 to 900 MHz) | flips the spin of nuclei such as _{1}H and _{13}C | NMR spectroscopy |
| Microwaves | about 1 mm to 1 m | makes whole molecules rotate faster | not studied in this unit |
| Infrared | 2.5 to 16 μm (4000 to 625 cm^{−1}) | makes bonds stretch and bend more strongly | IR spectroscopy |
| Visible | 400 to 800 nm | moves outer electrons to higher orbitals; gives colour | UV-visible spectroscopy |
| Ultraviolet | 200 to 400 nm (laboratory range) | moves outer electrons to higher orbitals | UV-visible spectroscopy |
| X-rays and gamma rays | below about 10 nm | removes inner electrons and breaks bonds | not used in this unit |

> **Intuition**
> Each technique uses the radiation whose photon energy matches an energy gap inside the molecule. Moving an electron needs a large energy (UV and visible light), making a bond vibrate needs less (infrared), and flipping a nuclear spin needs very little (radio waves).
>

#### Photon energies in three techniques

Calculate the energy of one photon of (a) infrared radiation of wavenumber 1715 cm^{−1} (absorbed by the C=O bond of propanone), (b) ultraviolet light of wavelength 217 nm (absorbed by buta-1,3-diene), (c) radio waves of frequency 400 MHz (used in proton NMR). Arrange them in order of energy.

1. (a) Wavenumber is waves per cm, so change it to waves per metre (multiply by 100). Then E = hcνˉ. νˉ = 1715 cm^{−1} = 1.715 × 10^{5} m^{−1}
2. Substitute. E = (6.63 × 10^{−34})(3.00 × 10^{8})(1.715 × 10^{5}) = 3.41 × 10^{−20} J
3. (b) Change nm to m and use E = hc/λ. E = ((6.63×10−34)(3.00×108))/(217×10−9) = 9.17 × 10^{−19} J
4. (c) Use E = hν with 400 MHz = 4.00 × 10^{8} Hz. E = (6.63 × 10^{−34})(4.00 × 10^{8}) = 2.65 × 10^{−25} J
5. Compare. The UV photon has about 27 times the energy of the IR photon, and the radio photon has about 100 000 times less energy than the IR photon.

E_{UV} (9.17 × 10^{−19} J) > E_{IR} (3.41 × 10^{−20} J) > E_{radio} (2.65 × 10^{−25} J)

## 18.1 Spectroscopic techniques

Four techniques are used most often to identify organic compounds. Each answers a different question about the molecule.

**The main techniques used to identify organic compounds.**

| Technique | What is used | What happens in the molecule | Information obtained |
| --- | --- | --- | --- |
| UV-visible spectroscopy | UV and visible light, 200 to 800 nm | electrons move to higher-energy orbitals | conjugation (alternating double bonds), colour, and concentration of a solution |
| IR spectroscopy | infrared, 4000 to 625 cm^{−1} | bonds vibrate more strongly | functional groups present, such as O−H, C=O, N−H |
| NMR spectroscopy | radio waves while the sample sits in a strong magnetic field | nuclei such as _{1}H and _{13}C flip their spin | the number and types of hydrogen-1 and carbon-13 atoms and how they are joined |
| Mass spectrometry (MS) | molecules are turned into ions and sorted by mass | no radiation is absorbed; the molecule is ionised and may break | molecular mass, masses of fragments, relative atomic masses of isotopes |

Each type of molecule absorbs electromagnetic radiation only in particular regions. On absorbing a particular wavelength, the molecule undergoes a particular type of change (an electron jump, a stronger bond vibration or a nuclear spin flip), and this change is observed. Measuring which wavelengths are absorbed therefore gives the key to the structure of an organic compound.

> **Remember**
> Mass spectrometry is not true spectroscopy, because no radiation is absorbed. The sample is turned into positive ions, which are separated by their mass-to-charge ratio
>
> m/z
>
> . The peak of the unbroken ion, the
>
> molecular ion
>
> M^{+}
>
> , gives the relative molecular mass. Mass spectrometry is studied in detail in Unit 17.
>

> **Tip**
> One technique alone is rarely enough. Chemists combine the molecular formula (from mass spectrometry and analysis), the index of hydrogen deficiency, the IR spectrum and the NMR spectra. The section
>
> Using the techniques together
>
> at the end of these notes shows how.
>

## 18.2 Index of hydrogen deficiency (degree of unsaturation) · Often examined

Start with the alkanes. An open-chain alkane C_{n}H_{2n+2} holds the largest possible number of hydrogen atoms for its number of carbon atoms, so it is called **saturated**. For example, ethane C_{2}H_{6} has 2(2) + 2 = 6 hydrogen atoms.

> H_{saturated} = 2C + 2
>

Now put a double bond into ethane: two hydrogen atoms must be removed, giving ethene C_{2}H_{4}. Joining the two ends of a chain into a ring also removes two hydrogen atoms: hexane C_{6}H_{14} becomes cyclohexane C_{6}H_{12}. So every π bond and every ring leaves the molecule short of one **pair** of hydrogen atoms.

- **Index of hydrogen deficiency (IHD) or degree of unsaturation** — The total number of rings plus π bonds in a molecule. It is found by comparing the molecular formula with the formula of the saturated open-chain compound that contains only σ bonds: each pair of missing hydrogen atoms counts as 1.

> IHD = (2C+2+N−H−X)/(2)
>

C = number of carbon atoms, H = number of hydrogen atoms, N = number of nitrogen atoms and X = number of halogen atoms (F, Cl, Br, I). Oxygen and sulphur atoms are ignored.

**What each feature contributes to the IHD.**

| Structural feature | Adds to IHD | Example |
| --- | --- | --- |
| a ring | 1 | cyclohexane C_{6}H_{12}: IHD = 1 |
| a double bond (C=C, C=O, C=N, N=O) | 1 | ethene C_{2}H_{4}, propanone C_{3}H_{6}O: IHD = 1 |
| a triple bond (C≡C, C≡N) | 2 (it contains two π bonds) | ethyne C_{2}H_{2}: IHD = 2 |
| a benzene ring | 4 (one ring and three C=C) | benzene C_{6}H_{6}: IHD = 4 |

### Derivation Why the IHD formula works

**Aim.** Show that the number of missing pairs of hydrogen atoms is (2C+2+N−H−X)/(2).

Assumptions.

- Carbon forms 4 bonds, nitrogen 3, oxygen 2, and hydrogen and the halogens 1.

1. A saturated open chain of C carbon atoms carries the largest number of hydrogen atoms. H_{max} = 2C + 2
2. A halogen atom forms one bond, exactly like hydrogen. So each halogen atom takes the place of one H: count it together with the hydrogen atoms. H ⟶ H + X
3. An oxygen atom forms two bonds, so it can be put between two atoms (C–O–C or C–O–H) without changing the number of H atoms needed. That is why O is ignored. CH_{3}−CH_{3} (6 H) CH_{3}−O−CH_{3} (6 H)
4. A nitrogen atom forms three bonds. Putting it into a chain makes room for one extra H atom, so each N raises the saturated count by 1. CH_{3}−CH_{3} (6 H) CH_{3}−NH−CH_{3} (7 H)
5. Missing hydrogen atoms = saturated count minus actual count. Each ring or π bond is responsible for 2 of them, so divide by 2. IHD = ((2C+2+N)−(H+X))/(2)

Result

IHD = rings + π bonds = (2C+2+N−H−X)/(2)

The IHD comes from the molecular formula alone. It gives the **sum** of rings and π bonds, but it does not say how many of each are present.

#### Example 18.1: degree of unsaturation of ethene

Calculate the degree of unsaturation in ethene (C_{2}H_{4}).

1. Count the atoms: C = 2 and H = 4. There are no nitrogen or halogen atoms, so N = 0 and X = 0.
2. Substitute into the formula. IHD = (2(2)+2+0−4−0)/(2) = (2)/(2) = 1
3. One unit of unsaturation matches the one C=C double bond in CH_{2}=CH_{2}.

> **Note**
> The book's working says 'number of halogen atoms'; it means that the number of halogen atoms is zero (
>
> X = 0
>
> ).
>

IHD of ethene = 1

#### Concept assessment 18.1

Calculate the degree of unsaturation in: (a) benzene (C_{6}H_{6}) (b) ethyne (C_{2}H_{2}).

1. (a) Benzene: C = 6, H = 6. IHD = (2(6)+2−6)/(2) = (8)/(2) = 4
2. This matches one ring plus three C=C bonds in the Kekulé structure: 1 + 3 = 4.
3. (b) Ethyne: C = 2, H = 2. IHD = (2(2)+2−2)/(2) = (4)/(2) = 2
4. Ethyne, HC≡CH, has one triple bond, which contains two π bonds.

![ethene (IHD 1)](../../images-shared/mol/67f56ffc88776d92.png)

*ethene (IHD 1)*

![ethyne (IHD 2)](../../images-shared/mol/1fcc393176ff193e.png)

*ethyne (IHD 2)*

![benzene (IHD 4)](../../images-shared/mol/8448043181b9a6b0.png)

*benzene (IHD 4)*

benzene: IHD = 4, ethyne: IHD = 2

**More practice with the IHD formula.**

| Formula | Working | IHD | What it can be |
| --- | --- | --- | --- |
| C_{2}H_{6}O | (4+2−6)/(2) | 0 | saturated: ethanol CH_{3}CH_{2}OH or dimethyl ether CH_{3}OCH_{3} |
| C_{3}H_{6}O | (6+2−6)/(2) | 1 | one C=O (propanone, propanal) or one C=C or one ring |
| C_{6}H_{6}O | (12+2−6)/(2) | 4 | a benzene ring: phenol C_{6}H_{5}OH |
| C_{6}H_{12} | (12+2−12)/(2) | 1 | cyclohexane (ring) or hex-1-ene (C=C) |
| C_{2}H_{5}Cl | (4+2−5−1)/(2) | 0 | saturated: chloroethane |
| C_{2}H_{3}N | (4+2+1−3)/(2) | 2 | one triple bond: ethanenitrile CH_{3}C≡N |
| C_{6}H_{5}NO_{2} | (12+2+1−5)/(2) | 5 | nitrobenzene: benzene ring (4) plus N=O (1) |

> **Common mistake**
> A triple bond counts as
>
> 2
>
> , not 1. Also remember that the IHD gives only the total:
>
> C_{6}H_{12}
>
> (IHD
>
> 1
>
> ) could be cyclohexane (a ring) or hex-1-ene (a
>
> C=C
>
> ). A spectrum must decide, for example the
>
> C=C
>
> band at
>
> 1620–1680 cm^{−1}
>
> in the IR spectrum of hex-1-ene, which cyclohexane does not show.
>

![cyclohexane](../../images-shared/mol/9970801bfb1ef5d1.png)

*cyclohexane*

![hex-1-ene](../../images-shared/mol/51634ed07974d7b3.png)

*hex-1-ene*

> **Tip**
> Always calculate the IHD first when you have to deduce a structure: it tells you what to look for in the spectra. An IHD of 4 or more in a compound with at least 6 carbon atoms usually means a benzene ring.
>

## 18.3, 18.3.1 IR spectroscopy and its principle · Often examined

**Infrared (IR) spectroscopy** makes use of the interaction of infrared radiation with organic molecules. Its typical range is from $4000\,\mathrm{cm^{-1}}$ to $625\,\mathrm{cm^{-1}}$, and it is used to find the functional groups present in an organic compound. Each functional group absorbs a specific part of the IR radiation, and so it is recognised. The technique is used for both organic and inorganic compounds. It is fast (high scan speed), sensitive and gives good resolution, which makes it a very useful tool for identifying molecular structure.

Positions in an IR spectrum are given as **wavenumber** $\bar{\nu}$ (read 'nu bar'), the number of waves in one centimetre. It is the reciprocal of the wavelength measured in centimetres, so its unit is $\mathrm{cm^{-1}}$. A larger wavenumber means a higher frequency and a higher photon energy.

> \bar{\nu}=\dfrac{1}{\lambda}\qquad\qquad E=h\nu=hc\,\bar{\nu}
>

For example, $\bar{\nu}=4000\,\mathrm{cm^{-1}}$ means $\lambda=\tfrac{1}{4000}\,\mathrm{cm}=2.5\,\mu\mathrm{m}$, and $625\,\mathrm{cm^{-1}}$ means $\lambda=16\,\mu\mathrm{m}$.

### Principle of IR spectroscopy

Think of a covalent bond as a spring joining two balls (the atoms). The bond is never still: it keeps **stretching** (the bond length changes) and **bending** (the bond angle changes). Each bond vibrates at its own natural frequency, which depends on the strength of the bond and the masses of the two atoms.


![Left: an O–H bond drawn as a spring whose length changes (stretching). Right: an H–C–H group whose bond angle changes (bending)](images/unit-18-spectroscopy-fig02.svg)

*The two kinds of bond vibration. Stretching changes the bond length; bending changes the bond angle.*


1. IR radiation falls on the sample. The electric field of the radiation interacts with the dipole moment of the bonds. Bonds to hetero atoms such as O and N are polar, so they interact strongly.
2. If the frequency of the IR radiation matches the natural vibrational frequency of a bond (or of a group of bonds), the radiation is absorbed.
3. The bond then vibrates with a greater amplitude, and its dipole moment changes.
4. The more polar the bond, the bigger the change in dipole moment and the more intense the absorption. This is why \ce{C=O} and \ce{O-H} give strong bands.
5. The frequencies absorbed are characteristic of the bonds and functional groups present. So the IR spectrum reveals the molecular structure, especially the functional groups.

> **Intuition**
> Two rules tell you roughly where a bond absorbs. Bonds to hydrogen absorb at high wavenumber (
>
> 2850\text{–}3500\,\mathrm{cm^{-1}}
>
> ) because hydrogen is so light. Stronger bonds absorb at higher wavenumber:
>
> \ce{C#C}
>
> (
>
> 2100\text{–}2260
>
> ) is above
>
> \ce{C=C}
>
> (
>
> 1620\text{–}1680
>
> ), which is above
>
> \ce{C-C}
>
> (about
>
> 1200\,\mathrm{cm^{-1}}
>
> ).
>

> **In real life**
> Only vibrations that change the dipole moment absorb IR. The non-polar molecules
>
> \ce{N2}
>
> and
>
> \ce{O2}
>
> , which make up 99% of air, do not absorb IR, but
>
> \ce{CO2}
>
> and
>
> \ce{H2O}
>
> do. Their absorption of the infrared radiation given off by the warm Earth is the cause of the greenhouse effect.
>

### The infrared spectrophotometer

The major components of an infrared spectrophotometer are: a source of IR radiation, a monochromator, a sample chamber, a detector, and a data collection and processing system.


![Block diagram: IR source, monochromator, sample chamber, detector and data system in a row, joined by arrows](images/unit-18-spectroscopy-fig03.svg)

*Main parts of an infrared spectrophotometer.*


- Source: a heated ceramic rod that gives out IR radiation of all wavenumbers.
- Monochromator: a prism or grating that separates the radiation so that one wavenumber at a time reaches the sample.
- Sample chamber: holds the sample, for example a thin liquid film between plates of sodium chloride. Glass cannot be used because it absorbs IR.
- Detector: measures how much radiation passes through the sample at each wavenumber.
- Data system: a computer plots percentage transmittance against wavenumber. This graph is the IR spectrum.

### Uses of IR spectroscopy

- Identifying the functional groups in an unknown compound, for example \ce{O-H} , \ce{C=O} and \ce{N-H} .
- Confirming the identity of a compound by matching its fingerprint region (below 1500\,\mathrm{cm^{-1}} ) with the spectrum of a known sample.
- Checking purity: extra bands show impurities. For example, a broad \ce{O-H} band in the spectrum of a ketone shows that water or an alcohol is present.
- Following a reaction: when ethanol is oxidised to ethanal, the broad \ce{O-H} band disappears and a strong \ce{C=O} band appears near 1720\,\mathrm{cm^{-1}} .
- Everyday analysis: breathalysers measure the IR absorption of ethanol in breath, and IR sensors measure \ce{CO2} and other gases in air.

## 18.3.2, 18.3.3 Reading an IR spectrum · Often examined

An IR spectrum is a graph of **percentage transmittance** $T$ (the percentage of the radiation that passes through the sample) against wavenumber. Two things look unusual at first. The wavenumber **decreases** from left ($4000\,\mathrm{cm^{-1}}$) to right. And absorption shows as a dip **downwards** from the $100\%$ line. Each dip is called an absorption band or peak, and each corresponds to a specific bond. The pattern of bands is a fingerprint of the compound.

### Two regions of the spectrum

**The two regions of an IR spectrum.**

| Region | Wavenumber | What it shows |
| --- | --- | --- |
| Functional group region | $4000$ to $1500\,\mathrm{cm^{-1}}$ | stretching of bonds such as $\ce{O-H}$, $\ce{N-H}$, $\ce{C-H}$, $\ce{C#C}$, $\ce{C=O}$ and $\ce{C=C}$. Each group absorbs at a predictable place, so these bands identify the functional groups. |
| Fingerprint region | below $1500\,\mathrm{cm^{-1}}$ | many overlapping bands from $\ce{C-C}$, $\ce{C-O}$ and $\ce{C-N}$ stretching and from bending. The pattern is unique to each compound, so it is used to confirm identity by matching with a known spectrum. |

### Characteristic absorption ranges (Table 18.1)

**Table 18.1: functional groups with wavenumber and intensity.**

| Functional group (bond) | Wavenumber / \mathrm{cm^{-1}} | Intensity |
| --- | --- | --- |
| Alkyl $\ce{C-H}$ | 2853–2962 | medium to strong |
| Alkenyl $\ce{=C-H}$ | 3010–3095 | medium |
| Alkenyl $\ce{C=C}$ | 1620–1680 | variable |
| Alkynyl $\ce{#C-H}$ | 3300 | strong |
| Alkynyl $\ce{C#C}$ | 2100–2260 | variable |
| Aromatic $\ce{Ar-H}$ | 3030 | variable |
| Aromatic ring $\ce{C=C}$ | 1400–1600 | variable |
| $\ce{O-H}$ of alcohols and phenols | 3200–3500 | broad, strong |
| $\ce{O-H}$ of carboxylic acids | 2500–3000 | broad, variable |
| $\ce{C-O}$ of alcohols | 1025–1060 | strong |
| $\ce{C=O}$ of aldehydes | 1690–1740 | strong |
| $\ce{C=O}$ of ketones | 1680–1750 | strong |
| $\ce{C=O}$ of esters | 1735–1750 | strong |
| $\ce{C=O}$ of carboxylic acids | 1710–1780 | strong |
| $\ce{C=O}$ of amides | 1630–1690 | strong |
| $\ce{N-H}$ of amines | 3300–3500 | medium |

> **Note**
> Two corrections to the book's table: the heading 'Akyl' should read 'Alkyl', and the row printed as '
>
> \ce{C-H}
>
> (alcohols)
>
> 1025\text{–}1060\,\mathrm{cm^{-1}}
>
> ' is the
>
> \ce{C-O}
>
> stretch of alcohols (a
>
> \ce{C-H}
>
> bond never absorbs so low). In general, the
>
> \ce{C-O}
>
> bonds of alcohols, ethers and esters absorb between about
>
> 1000
>
> and
>
> 1300\,\mathrm{cm^{-1}}
>
> .
>

### How to read an IR spectrum

1. Identify the significant (strong or broad) peaks, mainly in the functional group region above 1500\,\mathrm{cm^{-1}} .
2. Compare these peaks with the known wavenumber ranges of Table 18.1. Check the regions in turn: 3200\text{–}3500 (broad \ce{O-H} , or sharper \ce{N-H} ); about 3000 ( \ce{C-H} : just below 3000 for alkyl groups, just above 3000 for alkenes and aromatics); 2100\text{–}2260 (triple bonds); 1680\text{–}1750 (strong \ce{C=O} ); 1400\text{–}1680 ( \ce{C=C} ).
3. Use the matches to deduce the functional groups present. Note also which bands are absent : no strong band near 1700\,\mathrm{cm^{-1}} means no \ce{C=O} group.
4. Combine this with the molecular formula (and its IHD) to suggest a structure. Confirm it by comparing the fingerprint region with the spectrum of a known sample.

> **Tip**
> The
>
> shape
>
> of a band is a clue. Hydrogen bonding makes the
>
> \ce{O-H}
>
> band of alcohols and phenols broad and rounded; in carboxylic acids it is very broad (
>
> 2500\text{–}3000\,\mathrm{cm^{-1}}
>
> ) and runs into the
>
> \ce{C-H}
>
> bands. The
>
> \ce{C=O}
>
> band is sharp and is usually the strongest band in the spectrum.
>

#### Example 18.2: IR spectrum of ethanol

Interpret the IR spectrum of a simple molecule, ethanol ($\ce{C2H5OH}$). The spectrum shows a broad peak around $3300\,\mathrm{cm^{-1}}$, peaks around $2850\text{–}2960\,\mathrm{cm^{-1}}$ and a peak around $1050\text{–}1150\,\mathrm{cm^{-1}}$.IR spectrum of ethanol (liquid film)Liquid ethanol: broad $\ce{O-H}$ band near $3300\,\mathrm{cm^{-1}}$ (hydrogen bonded), $\ce{C-H}$ stretches at $2850\text{–}2980\,\mathrm{cm^{-1}}$ and a strong $\ce{C-O}$ band near $1050\,\mathrm{cm^{-1}}$ (redrawn and simplified).

1. **Identify the significant peaks and match them with Table 18.1.** The broad peak at about $3300\,\mathrm{cm^{-1}}$ lies in the $\ce{O-H}$ range ($3200\text{–}3500$). It is broad because the $\ce{O-H}$ groups are hydrogen bonded. This confirms an alcohol group.
2. The peaks at $2850\text{–}2960\,\mathrm{cm^{-1}}$ are $\ce{C-H}$ stretches of the ethyl group ($\ce{C2H5}$). They are just below $3000$, so the carbon atoms are saturated.
3. The strong peak near $1050\,\mathrm{cm^{-1}}$ is the $\ce{C-O}$ stretch. It also supports the presence of an alcohol group.
4. There is no band near $1700\,\mathrm{cm^{-1}}$, so there is no $\ce{C=O}$ group.

![ethanol](../../images-shared/mol/89b394fd02e5e5e6.png)

*ethanol*

> **Note**
> The book's Fig 18.2 is the spectrum of ethanol
>
> vapour
>
> . In the gas the molecules are far apart, so there is no hydrogen bonding and the free
>
> \ce{O-H}
>
> gives a sharp band at
>
> 3580\text{–}3670\,\mathrm{cm^{-1}}
>
> . In a liquid film (drawn above) hydrogen bonding moves the band down to about
>
> 3300\,\mathrm{cm^{-1}}
>
> and makes it broad, as the book's text says.
>

\text{ethanol: }\ce{O-H}\ (3300,\ \text{broad}),\ \ \ce{C-H}\ (2850\text{–}2960),\ \ \ce{C-O}\ (1050)

#### IR spectrum of propanone (acetone)

Interpret the IR spectrum of propanone (acetone), $\ce{CH3COCH3}$ (Fig 18.3).IR spectrum of propanone (acetone)Propanone: the very strong, sharp $\ce{C=O}$ stretch at $1715\,\mathrm{cm^{-1}}$ dominates the spectrum; there is no $\ce{O-H}$ band (redrawn and simplified from Fig 18.3).

1. The very strong, sharp absorption at $1700\text{–}1725\,\mathrm{cm^{-1}}$ (peak at $1715$) is the $\ce{C=O}$ stretch of a ketone. With a small shift in wavenumber, the same band is seen in aldehydes, carboxylic acids and their derivatives.
2. The weak bands near $3000\,\mathrm{cm^{-1}}$ are $\ce{C-H}$ stretches of the methyl groups.
3. The bands between $1215$ and $1435\,\mathrm{cm^{-1}}$ come from bending of the $\ce{C-H}$ bonds of the two $\ce{CH3}$ groups (near $1420$ and $1365$) and stretching of the $\ce{C-C-C}$ skeleton (near $1220$).
4. There is no broad band at $3200\text{–}3500\,\mathrm{cm^{-1}}$, so there is no $\ce{O-H}$ group.

![propanone](../../images-shared/mol/a2fe2176eec19e60.png)

*propanone*

> **Note**
> Fig 18.3 in the book labels the
>
> 1215\text{–}1435\,\mathrm{cm^{-1}}
>
> bands as '
>
> \ce{CH2}
>
> vibrations'. Propanone has no
>
> \ce{CH2}
>
> group: these are vibrations of its
>
> \ce{CH3}
>
> groups and carbon skeleton.
>

\text{propanone: strong } \ce{C=O}\ \text{at } 1715\,\mathrm{cm^{-1}},\ \text{no } \ce{O-H}

#### IR spectrum of phenol

Interpret the IR spectrum of phenol, $\ce{C6H5OH}$ (Fig 18.4).IR spectrum of phenolPhenol: broad $\ce{O-H}$ band centred near $3300\,\mathrm{cm^{-1}}$, a small $\ce{Ar-H}$ band just above $3000$, and sharp ring $\ce{C=C}$ bands at $1600$ and $1500\,\mathrm{cm^{-1}}$ (redrawn and simplified from Fig 18.4).

1. A broad, strong band centred near $3300\,\mathrm{cm^{-1}}$ (spread over about $3200\text{–}3550$) is the hydrogen-bonded $\ce{O-H}$ group attached to the aromatic ring.
2. A small band just above $3000\,\mathrm{cm^{-1}}$ (about $3040$) is the $\ce{Ar-H}$ stretch. Aromatic and alkene $\ce{C-H}$ bonds absorb just above $3000$; alkyl $\ce{C-H}$ bonds absorb just below $3000$.
3. Sharp bands near $1600$ and $1500\,\mathrm{cm^{-1}}$ are the $\ce{C=C}$ stretches of the conjugated benzene ring (arene vibrations).
4. A strong $\ce{C-O}$ band near $1230\,\mathrm{cm^{-1}}$ and strong ring $\ce{C-H}$ bending bands at $750$ and $690\,\mathrm{cm^{-1}}$ lie in the fingerprint region.

![phenol](../../images-shared/mol/3db4fe68296a6b09.png)

*phenol*

\text{phenol: broad } \ce{O-H}\ (3300),\ \ce{Ar-H}\ (3040),\ \text{ring } \ce{C=C}\ (1600,\ 1500)

### Deducing a structure from an IR spectrum and the molecular formula

#### Ethanol or dimethyl ether

Compounds A and B both have the formula $\ce{C2H6O}$. A shows a broad band at $3300\,\mathrm{cm^{-1}}$ and a strong band at $1050\,\mathrm{cm^{-1}}$. B shows no band above $3000\,\mathrm{cm^{-1}}$, only $\ce{C-H}$ bands near $2900$, and a strong band near $1100\,\mathrm{cm^{-1}}$. Identify A and B.

1. Find the IHD. It is zero, so there is no ring and no double bond. The oxygen must be in an $\ce{O-H}$ group or in a $\ce{C-O-C}$ link. $\text{IHD}=\dfrac{2(2)+2-6}{2}=0$
2. A: the broad band at $3300$ is $\ce{O-H}$ and the band at $1050$ is $\ce{C-O}$. A is an alcohol: ethanol, $\ce{CH3CH2OH}$.
3. B: there is no $\ce{O-H}$ band, but there is a $\ce{C-O}$ band. The oxygen must sit between two carbon atoms: B is dimethyl ether (methoxymethane), $\ce{CH3OCH3}$.

![A: ethanol](../../images-shared/mol/89b394fd02e5e5e6.png)

*A: ethanol*

![B: dimethyl ether](../../images-shared/mol/bdfa23441ff28040.png)

*B: dimethyl ether*

\text{A}=\ce{CH3CH2OH},\qquad \text{B}=\ce{CH3OCH3}

#### A carbonyl compound

A compound $\ce{C3H6O}$ gives a very strong IR band at $1715\,\mathrm{cm^{-1}}$ and no band between $3200$ and $3500\,\mathrm{cm^{-1}}$. Suggest its structure.

1. IHD first: one ring or one $\pi$ bond. $\text{IHD}=\dfrac{2(3)+2-6}{2}=1$
2. The band at $1715\,\mathrm{cm^{-1}}$ is a $\ce{C=O}$ stretch, which uses up the one unit of unsaturation. There is no $\ce{O-H}$ band, so the compound is not an alcohol.
3. Three carbon atoms and a $\ce{C=O}$ group give propanone, $\ce{CH3COCH3}$ (the book's Fig 18.3), or propanal, $\ce{CH3CH2CHO}$. Proton NMR decides: propanone gives one peak and propanal gives three (see *Using the techniques together*).

![propanone](../../images-shared/mol/a2fe2176eec19e60.png)

*propanone*

\ce{CH3COCH3}\ \text{(propanone)}

#### An aromatic compound

A compound $\ce{C6H6O}$ shows a broad IR band at $3200\text{–}3500\,\mathrm{cm^{-1}}$, a small band at $3040\,\mathrm{cm^{-1}}$ and sharp bands at $1600$ and $1500\,\mathrm{cm^{-1}}$. Identify it.

1. IHD first: 4, which suggests a benzene ring (one ring and three $\ce{C=C}$). $\text{IHD}=\dfrac{2(6)+2-6}{2}=4$
2. The bands at $1600$ and $1500$ are aromatic ring $\ce{C=C}$ stretches, and the band at $3040$ is $\ce{Ar-H}$.
3. The broad band at $3200\text{–}3500$ is $\ce{O-H}$. All six carbon atoms are in the ring, so the $\ce{O-H}$ is joined directly to the ring.

![phenol](../../images-shared/mol/3db4fe68296a6b09.png)

*phenol*

\ce{C6H5OH}\ \text{(phenol)}

## 18.4 UV-visible spectroscopy · Often examined

**UV-visible spectroscopy** is the technique in which the absorption of ultraviolet and visible light by a compound is measured. Its typical range of wavelength is $200$ to $800\,\mathrm{nm}$: $200\text{–}400\,\mathrm{nm}$ is ultraviolet and $400\text{–}800\,\mathrm{nm}$ is visible light. It can be used on liquids, solids and gases, and is widely used in material science and biochemistry. It is used in particular to find **conjugation** in unsaturated compounds.

Light of these wavelengths carries enough energy to **excite electrons**: an electron moves from a filled orbital to an empty orbital of higher energy. The filled orbitals are bonding orbitals ($\sigma$ and $\pi$) or non-bonding lone-pair orbitals ($n$). The empty orbitals are antibonding orbitals ($\sigma^*$ and $\pi^*$). The usual electronic transitions are $\pi\to\pi^*$, $n\to\pi^*$, $\sigma\to\sigma^*$ and $n\to\sigma^*$.


![Energy levels sigma, pi, n, pi star and sigma star with arrows for the four electronic transitions](images/unit-18-spectroscopy-fig04.svg)

*Electronic transitions. The longer the arrow, the more energy is needed and the shorter the wavelength absorbed. \sigma\to\sigma^* needs the most energy; n\to\pi^* needs the least.*


**The four electronic transitions.**

| Transition | Electrons come from | Example | Approximate \lambda_{\max} | Seen between 200 and 800 nm? |
| --- | --- | --- | --- | --- |
| $\sigma\to\sigma^*$ | single ($\sigma$) bonds | ethane ($\ce{C-C}$, $\ce{C-H}$) | about $135\,\mathrm{nm}$ | no (needs the most energy) |
| $n\to\sigma^*$ | a lone pair on O, N or a halogen | methanol, chloromethane | about $150\text{–}250\,\mathrm{nm}$ | usually not |
| $\pi\to\pi^*$ | a double or triple bond | ethene $171$, buta-1,3-diene $217$, benzene $254\,\mathrm{nm}$ | $170\,\mathrm{nm}$ upwards | yes, when the double bonds are conjugated or aromatic |
| $n\to\pi^*$ | a lone pair on the O of $\ce{C=O}$ | propanone $279\,\mathrm{nm}$ | $270\text{–}300\,\mathrm{nm}$ | yes (weak band) |

These transitions absorb particular ranges of wavelength and so give information about the molecular structure. A UV-visible spectrum is a graph of absorbance against wavelength. The wavelength at the top of an absorption band is called $\lambda_{\max}$ (lambda max). The energy gap and the wavelength absorbed are linked by

> \Delta E=h\nu=\dfrac{hc}{\lambda}
>

so a **large** energy gap means a **short** wavelength is absorbed, and a small gap means a long wavelength is absorbed. The absorbance is also directly proportional to the concentration of the absorbing substance.


![Block diagram of a UV-visible spectrometer: lamp, monochromator, cuvette with sample, detector, computer](images/unit-18-spectroscopy-fig05.svg)

*A UV-visible spectrometer passes light of one wavelength at a time through the sample and records the absorbance.*


### Why some compounds are coloured

A coloured compound absorbs a small range of wavelengths in the visible region ($400\text{–}800\,\mathrm{nm}$) and transmits (or reflects) the rest. The colour we see is **not** the colour that is absorbed. It is the colour of the light that is left, which is the **complementary colour** of the absorbed light. For example, a complex that absorbs blue or violet light appears yellow or yellow-green.

1. From the UV-visible spectrum, find the wavelength absorbed most strongly, \lambda_{\max} .
2. Find the colour of that wavelength and, if needed, the energy of the transition, \Delta E=hc/\lambda_{\max} . Short wavelengths (high energy) are violet and blue; long wavelengths (low energy) are orange and red.
3. The compound shows the complementary colour: use Table 18.2 or the colour wheel.

**Table 18.2: colour absorbed and colour observed.**

| Wavelength absorbed / nm | Colour absorbed | Colour observed |
| --- | --- | --- |
| 400–435 | violet | yellow-green |
| 435–480 | blue | yellow |
| 480–490 | green-blue | orange |
| 490–500 | blue-green | red |
| 500–560 | green | purple |
| 560–580 | yellow-green | violet |
| 580–595 | yellow | blue |
| 595–605 | orange | green-blue |
| 605–700 | red | blue-green |


![A colour wheel with six sectors: red, orange, yellow, green, blue and violet; opposite sectors are complementary colours](images/unit-18-spectroscopy-fig06.svg)

*Colour wheel. A substance that absorbs one colour looks like the colour on the opposite side of the wheel.*


#### Colour of the hexaaquatitanium(III) ion

The visible absorption spectrum of $\ce{[Ti(H2O)6]^3+}$ is shown (Fig 18.5). Predict the colour of the ion and find the energy of the transition.Visible absorption spectrum of $\ce{[Ti(H2O)6]^3+}$The band peaks near $520\,\mathrm{nm}$ in the green region (redrawn from Fig 18.5). Green and yellow light are absorbed, violet-blue and red light pass through, so the solution looks violet.

1. Read $\lambda_{\max}$: the band peaks at about $520\,\mathrm{nm}$, in the green region, and also covers the yellow region.
2. Green and yellow light are absorbed. Violet-blue and red light pass through, and together they look violet (purple). Table 18.2 agrees: absorbing $500\text{–}560\,\mathrm{nm}$ (green) gives purple.
3. Energy of the transition for one ion: $\Delta E=\dfrac{hc}{\lambda_{\max}}=\dfrac{(6.63\times10^{-34})(3.00\times10^{8})}{520\times10^{-9}}=3.83\times10^{-19}\,\mathrm{J}$
4. For one mole of ions multiply by the Avogadro constant, $N_A=6.02\times10^{23}\,\mathrm{mol^{-1}}$. $3.83\times10^{-19}\times6.02\times10^{23}=2.30\times10^{5}\,\mathrm{J\,mol^{-1}}=230\,\mathrm{kJ\,mol^{-1}}$

> **Note**
> Fig 18.5 prints '
>
> \lambda_{\max}\approx520\,\mathrm{mm}
>
> '. The unit should be nanometres:
>
> 520\,\mathrm{nm}
>
> . The absorption moves the single d electron of
>
> \ce{Ti^3+}
>
> between d orbitals of different energy.
>

\ce{[Ti(H2O)6]^3+}\ \text{looks violet};\quad \Delta E\approx230\,\mathrm{kJ\,mol^{-1}}

#### Concept assessment 18.2

Q1. A compound absorbs light with a wavelength of $500\text{–}560\,\mathrm{nm}$. What colour do you expect for this compound? Q2. What wavelength do you suggest about the absorption of light by the components of air?

**Q1.** Light of $500\text{–}560\,\mathrm{nm}$ is green. The compound shows the complementary colour of green, so it looks **purple** (reddish violet). This is the case of $\ce{[Ti(H2O)6]^3+}$ above.

**Q2.** The main components of air ($\ce{N2}$, $\ce{O2}$, argon, $\ce{CO2}$ and water vapour) are colourless: they absorb no visible light ($400\text{–}800\,\mathrm{nm}$), which is why air is transparent. Their electrons are held very tightly (only $\sigma$ bonds, very strong $\pi$ bonds, or single atoms), so their electronic absorptions need far-ultraviolet light of wavelength **below about $200\,\mathrm{nm}$**. Oxygen absorbs strongly below $200\,\mathrm{nm}$, and in the upper atmosphere ozone absorbs ultraviolet between about $200$ and $300\,\mathrm{nm}$. $\ce{CO2}$ and water vapour also absorb in the infrared region.

### Finding the concentration of a solution

Another use of UV-visible spectroscopy is to find the concentration of a solution. The absorbance is directly proportional to the concentration, which is stated by the **Beer–Lambert law**:

> A=\varepsilon\,c\,l
>

$A$ = absorbance (no unit), $c$ = concentration in $\mathrm{mol\,dm^{-3}}$, $l$ = path length of the cell (usually $1\,\mathrm{cm}$), and $\varepsilon$ = molar absorptivity, a constant for the substance at that wavelength (unit $\mathrm{dm^3\,mol^{-1}\,cm^{-1}}$).

1. Prepare standard solutions of known concentration and measure the absorbance of each at \lambda_{\max} .
2. Plot absorbance against concentration. This standard curve (calibration curve) is a straight line.
3. Measure the absorbance of the unknown solution in the same way and read its concentration from the graph.

#### Using a standard curve

Standard solutions of a coloured complex gave these absorbances at $\lambda_{\max}$: $0.2\,\mathrm{mmol\,dm^{-3}}$: $0.15$; $0.4$: $0.30$; $0.6$: $0.45$; $0.8$: $0.60$. A solution of unknown concentration has absorbance $0.39$. Find its concentration.

![Absorbance is proportional to concentration, so the standards lie on a straight line through the origin. The unknown's absorbance is read across to the line and down to the concentration axis.](../../images-shared/chart/263d0ab4c1586456.png) **Standard (calibration) curve**

*Absorbance is proportional to concentration, so the standards lie on a straight line through the origin. The unknown's absorbance is read across to the line and down to the concentration axis.*

1. The points lie on a straight line through the origin. Its gradient is the absorbance per unit concentration. $\text{gradient}=\dfrac{0.60}{0.8}=0.75\ \text{per}\ \mathrm{mmol\,dm^{-3}}$
2. Divide the unknown's absorbance by the gradient (or read it from the graph). $c=\dfrac{0.39}{0.75}=0.52\,\mathrm{mmol\,dm^{-3}}$

c=0.52\,\mathrm{mmol\,dm^{-3}}

### Uses of UV-visible spectroscopy

- Detecting conjugation and aromatic rings: conjugated compounds absorb above 200\,\mathrm{nm} , and the more conjugated, the longer \lambda_{\max} (next section).
- Predicting and explaining the colour of compounds, including transition metal complexes.
- Finding the concentration of a solution with a standard curve, for example iron or nitrate in water, and proteins ( 280\,\mathrm{nm} ) or DNA ( 260\,\mathrm{nm} ) in biochemistry.
- Following the rate of a reaction in which a coloured substance is used up or formed.
- Checking purity: a trace of benzene in ethanol shows up as a band near 254\,\mathrm{nm} , where pure ethanol does not absorb.
- Material science: studying dyes, pigments and semiconductors.

## 18.4.1 Predicting whether a compound absorbs in the UV-visible region · Often examined

To predict whether a compound will absorb in the UV-visible region, look at its electronic structure, especially at which electronic transitions are possible. If a compound has **conjugated double bonds**, an **aromatic ring**, or a group such as a **carbonyl** group that allows $\pi\to\pi^*$ or $n\to\pi^*$ transitions, it is likely to absorb in the UV-visible region.

- **Chromophore** — The group of atoms in a molecule that is responsible for absorbing UV or visible light, for example $\ce{C=C}$, $\ce{C=O}$, $\ce{C#C}$, $\ce{N=N}$, $\ce{NO2}$ and the benzene ring.
- **Conjugated system** — A chain of alternating single and double (or triple) bonds, such as $\ce{C=C-C=C}$. The p orbitals overlap along the whole chain, so the $\pi$ electrons are delocalised.
- **$\lambda_{\max}$** — The wavelength at which a compound absorbs most strongly.
- **Red shift (bathochromic shift)** — A move of $\lambda_{\max}$ to a longer wavelength, for example when conjugation is increased.

Ordinary UV-visible spectrometers work from $200\,\mathrm{nm}$ upwards, because below $200\,\mathrm{nm}$ the oxygen of the air and most solvents absorb strongly. A compound whose only absorption lies below $200\,\mathrm{nm}$ is therefore said **not to absorb** in the UV-visible region. Alkanes (only $\sigma\to\sigma^*$) and compounds with one isolated $\ce{C=C}$ bond are like this. This is why hexane, ethanol and water are good solvents for UV-visible work: they are transparent above $200\,\mathrm{nm}$.

### How conjugation shifts the absorption

In a conjugated molecule the p orbitals of neighbouring double bonds overlap side by side, so the $\pi$ electrons are spread (delocalised) over the whole chain. The longer this delocalised system, the closer together the highest filled $\pi$ orbital (HOMO) and the lowest empty $\pi^*$ orbital (LUMO) become. A **smaller energy gap** means that a photon of lower energy, that is, of **longer wavelength**, is absorbed ($\lambda=hc/\Delta E$). The absorption also becomes more intense.


![Three pairs of energy levels, pi and pi star, whose gap gets smaller from ethene to butadiene to hexatriene](images/unit-18-spectroscopy-fig07.svg)

*More conjugation, smaller HOMO–LUMO gap \Delta E , longer \lambda_{\max} . The gaps are drawn to scale ( \Delta E\propto1/\lambda_{\max} ).*


![Each extra conjugated $\ce{C=C}$ moves $\lambda_{\max}$ to a longer wavelength: ethene ($1$), buta-1,3-diene ($2$), hexa-1,3,5-triene ($3$), octa-1,3,5,7-tetraene ($4$). With $11$ conjugated double bonds, $\beta$-carotene absorbs visible light and is orange.](../../images-shared/chart/ccdb9fba79e3800c.png) **$\lambda_{\max}$ and conjugation**

*Each extra conjugated $\ce{C=C}$ moves $\lambda_{\max}$ to a longer wavelength: ethene ($1$), buta-1,3-diene ($2$), hexa-1,3,5-triene ($3$), octa-1,3,5,7-tetraene ($4$). With $11$ conjugated double bonds, $\beta$-carotene absorbs visible light and is orange.*

- **Example 1: benzene ( \ce{C6H6} ).** Benzene has a conjugated \pi system of alternating double bonds. It shows \pi\to\pi^* transitions and absorbs in the UV region at about 254\,\mathrm{nm} .
- **Example 2: buta-1,3-diene ( \ce{C4H6} ).** It has a conjugated system of double bonds, \ce{C=C-C=C} . It shows a \pi\to\pi^* transition and absorbs in the UV region at about 217\,\mathrm{nm} .
- **Example 3: acetone ( \ce{CH3COCH3} ).** It has a carbonyl group ( \ce{C=O} ), whose oxygen lone pair can undergo an n\to\pi^* transition. It absorbs in the UV region at about 279\,\mathrm{nm} (a weak band).

![benzene](../../images-shared/mol/8448043181b9a6b0.png)

*benzene*

![buta-1,3-diene](../../images-shared/mol/df1f2b70877b2b01.png)

*buta-1,3-diene*

![propanone (acetone)](../../images-shared/mol/a2fe2176eec19e60.png)

*propanone (acetone)*

**Predicting UV-visible absorption (approximate \lambda_{\max} values).**

| Compound | Chromophore | Transition | \lambda_{\max} / nm | Absorbs in 200–800 nm? |
| --- | --- | --- | --- | --- |
| ethane $\ce{CH3CH3}$ | none (only $\sigma$ bonds) | $\sigma\to\sigma^*$ | about 135 | no |
| ethene | one isolated $\ce{C=C}$ | $\pi\to\pi^*$ | 171 | no |
| cyclohexene | one isolated $\ce{C=C}$ | $\pi\to\pi^*$ | about 182 | no |
| buta-1,3-diene | two conjugated $\ce{C=C}$ | $\pi\to\pi^*$ | 217 | yes (UV) |
| hexa-1,3,5-triene | three conjugated $\ce{C=C}$ | $\pi\to\pi^*$ | 258 | yes (UV) |
| benzene | aromatic ring | $\pi\to\pi^*$ | 254 | yes (UV) |
| propanone | $\ce{C=O}$ | $n\to\pi^*$ | 279 (weak) | yes (UV) |
| $\beta$-carotene | 11 conjugated $\ce{C=C}$ | $\pi\to\pi^*$ | about 455 | yes (visible): orange |

![hexa-1,3,5-triene](../../images-shared/mol/1b79be26b3fd39d0.png)

*hexa-1,3,5-triene*

![cyclohexene](../../images-shared/mol/36a45fa1e351df1b.png)

*cyclohexene*

1. Look for chromophores: \pi bonds, and lone pairs on atoms next to \pi bonds.
2. Only \sigma bonds, or a single isolated \ce{C=C} : no absorption above 200\,\mathrm{nm} .
3. Conjugated \ce{C=C} bonds, an aromatic ring or a \ce{C=O} group: absorbs in the UV ( \pi\to\pi^* or n\to\pi^* ).
4. The more conjugated double bonds, the longer \lambda_{\max} and the stronger the absorption. With about 8 or more conjugated double bonds, \lambda_{\max} reaches the visible region and the compound is coloured.

> **In real life**
> Carrots and tomatoes owe their colour to long conjugated molecules.
>
> \beta
>
> -Carotene (11 conjugated
>
> \ce{C=C}
>
> ) absorbs blue light near
>
> 455\,\mathrm{nm}
>
> and looks orange; lycopene in tomatoes looks red. Sunscreens contain conjugated compounds that absorb harmful UV light before it reaches the skin.
>

> **In the exam**
> FBISE likes to ask which compound absorbs at the longest wavelength, or shows maximum absorption. Choose the compound with the most conjugated double bonds: hexa-1,3,5-triene before buta-1,3-diene before ethene or propene (2026 Set B, MCQ 15). The old-syllabus 2026 paper asked why buta-1,3-diene absorbs at a longer wavelength than cyclohexene.
>

## 18.5 Atomic emission spectroscopy

**Atomic emission spectroscopy (AES)** is a technique used to identify elements and to measure their amounts (quantify them) by measuring the particular wavelengths of light emitted by a sample whose atoms have first been excited. The source of excitation may be a flame, a plasma, an electric arc or a spark.

When an atom absorbs energy (from heat, electrical energy or light), its electrons are excited to higher energy levels. These excited electrons are unstable and soon return to lower energy levels or to the ground state. In each return the electron gives out the energy difference as a photon of light:

> \Delta E=E_2-E_1=h\nu=\dfrac{hc}{\lambda}
>

$E_2$ and $E_1$ are the energies of the higher and lower levels, and $\lambda$ is the wavelength of the emitted light. The energy levels of an atom are fixed (quantized), so only certain energy differences are possible. The emitted light therefore contains only certain wavelengths, and the spectrum is a series of separate bright lines, each of one wavelength. These are called **spectral lines**, and they represent the quantized energy levels of the atom. Each element has its own set of energy levels, so each element has a unique emission spectrum, often called its **fingerprint**.


![Energy level diagrams. Left: electrons jump up when photons are absorbed. Right: electrons fall down and photons are given out](images/unit-18-spectroscopy-fig08.svg)

*Absorption (left): an electron jumps up by absorbing a photon. Emission (right): an excited electron falls to a lower level and gives out a photon. Each jump corresponds to one spectral line.*


### How AES works

1. The sample, usually a solution, is sprayed into a flame or plasma. Here it is turned into free atoms and the atoms are excited.
2. The excited atoms emit light as their electrons return to lower levels (after the source of energy is removed, or as they leave the hot zone).
3. A prism or diffraction grating disperses the emitted light into its separate wavelengths.
4. A detector measures the intensity of each line.
5. The wavelengths of the lines identify the element (qualitative analysis). The intensity of a line depends on the number of emitting atoms, so it gives the amount of the element (quantitative analysis).

#### Energy gap from an emission line

Sodium atoms in a flame emit yellow light of wavelength $589\,\mathrm{nm}$. Calculate the energy difference between the two energy levels involved.

1. Use $\Delta E=hc/\lambda$ with $\lambda$ in metres. $\Delta E=\dfrac{(6.63\times10^{-34})(3.00\times10^{8})}{589\times10^{-9}}=3.38\times10^{-19}\,\mathrm{J}$
2. In electronvolts ($1\,\mathrm{eV}=1.60\times10^{-19}\,\mathrm{J}$): $\Delta E=\dfrac{3.38\times10^{-19}}{1.60\times10^{-19}}=2.11\,\mathrm{eV}$

\Delta E=3.38\times10^{-19}\,\mathrm{J}\ (2.11\,\mathrm{eV})

> **In real life**
> The flame test is a simple form of emission analysis: lithium gives a crimson flame, sodium golden yellow, potassium lilac, calcium brick red, strontium crimson, barium apple green and copper blue-green. Fireworks and sodium street lamps use the same emission. Flame photometers (simple AES instruments) measure sodium and potassium ions in blood serum.
>

## 18.6 Atomic absorption spectrum

An **atomic absorption spectrum** is observed when free atoms in the **ground state** absorb particular wavelengths of light and are excited to higher energy levels. If white light (all wavelengths) passes through the atoms, the wavelengths that match the energy gaps are removed, so **dark lines** appear in the spectrum at those wavelengths.


![Top: an emission spectrum with lines at five wavelengths. Bottom: a continuous absorption trace with dips at the same five wavelengths; dashed guides join matching lines](images/unit-18-spectroscopy-fig09.svg)

*Emission and absorption spectra of the same element (potassium, after Fig 18.6). The lines are at the same wavelengths. In a photograph, the emission lines are bright on a dark background and the absorption lines are dark on a bright background.*


Atomic emission and absorption spectra are both **line spectra** and give the same information. For the same element the lines appear at exactly the same wavelengths, as Fig 18.6 shows for potassium, because the same energy gaps are involved: in emission an electron falls across a gap, and in absorption it jumps up across the same gap. The only difference is the appearance: in AES **bright lines appear on a dark background**, while in AAS **dark lines appear on a bright background**.

### How atomic absorption spectroscopy (AAS) is used

1. The sample solution is sprayed into a flame, which breaks it into free atoms, most of them in the ground state.
2. Light of exactly the wavelength of the element being measured passes through the flame. It comes from a lamp made of that element (a hollow cathode lamp).
3. The ground-state atoms absorb part of this light, and the detector measures how much is absorbed.
4. The absorbance is proportional to the concentration of the element. AAS is very sensitive, so it is used to measure traces of metals such as lead, mercury and cadmium in water, food and blood.

**Comparison of AES and AAS.**

| Feature | Atomic emission (AES) | Atomic absorption (AAS) |
| --- | --- | --- |
| What is measured | light **emitted** by excited atoms | light **absorbed** by ground-state atoms |
| Electron movement | from a higher level down to a lower level | from the ground state up to a higher level |
| Energy or light source | a flame, plasma, arc or spark excites the atoms; no separate lamp is needed | a lamp gives the element's own wavelengths; the flame only makes free atoms |
| Appearance of the spectrum | bright coloured lines on a dark background | dark lines on a bright (continuous) background |
| Typical use | many elements at once; $\ce{Na}$ and $\ce{K}$ by flame photometry | very sensitive measurement of one metal at a time, for example traces of $\ce{Pb}$ or $\ce{Hg}$ |

> **In the exam**
> For the principle of AES or AAS, write the energy-level explanation with
>
> \Delta E=hc/\lambda
>
> . For the difference between them, give at least three points from the table above, and state that both give line spectra with lines at the same wavelengths for the same element.
>

## 18.7, 18.7.1, 18.7.2 Nuclear magnetic resonance: principle and NMR-active nuclei · Often examined

**Nuclear magnetic resonance (NMR) spectroscopy**, also called magnetic resonance spectroscopy (MRS), is based on the re-orientation of atomic nuclei that have a non-zero nuclear spin, when they are placed in an external magnetic field. The re-orientation happens when the nuclei absorb electromagnetic radiation in the **radio-frequency** region, roughly $4$ to $900\,\mathrm{MHz}$. The exact frequency depends on the isotope and increases in proportion to the strength of the external magnetic field.

Most importantly, the resonance frequency of each NMR-active nucleus depends on its **chemical environment** (the atoms and electrons around it). So an NMR spectrum gives information about the functional groups in the sample and about how neighbouring nuclei are connected. Because NMR spectra are unique or highly characteristic of individual compounds, NMR is one of the most important methods for identifying the structures of organic compounds.

### Principle

A spinning charged nucleus behaves like a tiny bar magnet, a **nuclear magnet**. Normally these nuclear magnets point in random directions and all have the same energy. When a strong external magnetic field $B_0$ is applied, a nucleus of spin $\tfrac12$, such as $\ce{^1H}$ or $\ce{^{13}C}$, can take up only two orientations (spin states):

- aligned with the applied field: the lower-energy state, spin quantum number m=+\tfrac12 ;
- opposed to the applied field: the higher-energy state, m=-\tfrac12 .


![Energy against applied field: one level at zero field splits into two levels whose gap grows as the field increases](images/unit-18-spectroscopy-fig10.svg)

*Effect of an external magnetic field (after Fig 18.7). Without a field there is one energy level. In a field the level splits into two spin states, and the gap \Delta E grows as B_0 increases.*


The energy difference $\Delta E$ between the two states corresponds to radio-wave frequencies. When radio waves of exactly this energy fall on the sample, nuclei in the lower state absorb them and **flip** their spin to the higher state. This matching of the radio frequency with the energy gap is called **resonance**. When the nuclei return to the lower state they give out the absorbed energy at the same frequency. This emitted radio-frequency signal is detected and gives the NMR spectrum of the compound.

> \Delta E=h\nu\qquad\qquad \Delta E\propto B_0
>

$\nu$ is the radio frequency absorbed. A stronger magnet makes $\Delta E$ larger, so a higher frequency is needed. Instruments are named by the frequency at which their protons resonate, for example a $400\,\mathrm{MHz}$ spectrometer.

> **Intuition**
> Think of a compass needle in a magnetic field. Pointing along the field is comfortable (low energy); turning it to point against the field needs energy. Radio waves supply exactly the energy needed to turn the nuclear 'needles' around.
>

> **In real life**
> Magnetic resonance imaging (MRI) in hospitals is NMR of the
>
> \ce{^1H}
>
> nuclei in the water and fat of the body. It uses no harmful ionising radiation, because radio photons carry very little energy.
>

### NMR-active nuclei

NMR-active nuclei are those that possess **spin**: the charged nucleus spins about an axis and so produces its own magnetic dipole moment. Hydrogen-1 ($\ce{^1H}$), carbon-13 ($\ce{^{13}C}$), fluorine-19 ($\ce{^{19}F}$) and phosphorus-31 ($\ce{^{31}P}$) all have magnetic moments and can be observed by NMR. Organic chemists mostly use $\ce{^1H}$ and $\ce{^{13}C}$ NMR.

To be NMR-active, a nucleus must have a non-zero nuclear spin quantum number, $I\neq0$. It is this spin that lets the nucleus interact with an external magnetic field and give a signal. Whether $I$ is zero depends on the numbers of protons and neutrons in the nucleus:

**How to tell whether a nucleus is NMR-active.**

| Protons and neutrons in the nucleus | Nuclear spin I | NMR-active? | Examples |
| --- | --- | --- | --- |
| odd mass number (odd total of protons + neutrons) | half-integer: $\tfrac12,\ \tfrac32,\ \tfrac52\ldots$ | yes | $\ce{^1H}$, $\ce{^{13}C}$, $\ce{^{15}N}$, $\ce{^{19}F}$, $\ce{^{31}P}$ (all $I=\tfrac12$) |
| odd number of protons and odd number of neutrons | whole number: $1,\ 2,\ 3\ldots$ | yes | $\ce{^2H}$ (deuterium) and $\ce{^{14}N}$, both $I=1$ |
| even number of protons and even number of neutrons | $0$ | no | $\ce{^{12}C}$, $\ce{^{16}O}$, $\ce{^{32}S}$ |

> **Note**
> The book says that nuclei with an odd number of protons
>
> and
>
> an odd number of neutrons have half-integer spin. This is a slip: such nuclei (for example
>
> \ce{^2H}
>
> and
>
> \ce{^{14}N}
>
> ) have whole-number spin,
>
> I=1
>
> , and they are still NMR-active. Half-integer spin comes from an odd mass number.
>

#### Which nuclei are NMR-active?

State whether each nucleus is NMR-active: $\ce{^1H}$, $\ce{^{12}C}$, $\ce{^{13}C}$, $\ce{^{16}O}$, $\ce{^{19}F}$, $\ce{^{31}P}$.

| Nucleus | Protons | Neutrons | Reasoning | NMR-active? |
| --- | --- | --- | --- | --- |
| $\ce{^1H}$ | 1 | 0 | odd mass number, $I=\tfrac12$ | yes |
| $\ce{^{12}C}$ | 6 | 6 | even and even, $I=0$ | no |
| $\ce{^{13}C}$ | 6 | 7 | odd mass number, $I=\tfrac12$ | yes |
| $\ce{^{16}O}$ | 8 | 8 | even and even, $I=0$ | no |
| $\ce{^{19}F}$ | 9 | 10 | odd mass number, $I=\tfrac12$ | yes |
| $\ce{^{31}P}$ | 15 | 16 | odd mass number, $I=\tfrac12$ | yes |

Because $\ce{^{12}C}$ and $\ce{^{16}O}$ are inactive, the carbon and oxygen atoms of an organic molecule give no signal in a proton spectrum: only the hydrogen atoms are seen.

\text{active: } \ce{^1H},\ \ce{^{13}C},\ \ce{^{19}F},\ \ce{^{31}P};\quad \text{inactive: } \ce{^{12}C},\ \ce{^{16}O}

## 18.8, 18.8.1, 18.8.2 Proton NMR: deuterated solvents and TMS · Often examined

**Proton NMR** ($\ce{^1H}$ NMR, also called PMR) is the application of NMR spectroscopy to the hydrogen-1 nuclei in the molecules of a substance, in order to find the structure of its molecules. It is the most used form of NMR, because almost every organic compound contains hydrogen, and $99.98\%$ of natural hydrogen is $\ce{^1H}$, which gives strong signals.

### Use of deuterated solvents

The sample is dissolved in a solvent before its spectrum is recorded, and the solvent is present in far greater amount than the sample. If the solvent contained ordinary hydrogen atoms, it would give a huge peak that would swamp (hide) the small peaks of the sample.

So solvents are used in which the hydrogen atoms are replaced by **deuterium** ($\ce{^2H}$, often written D). Examples are deuterochloroform $\ce{CDCl3}$ (the most widely used), deuterated water $\ce{D2O}$ and deuterated acetone $\ce{(CD3)2CO}$. Solvents that contain no hydrogen at all, such as tetrachloromethane $\ce{CCl4}$ and carbon disulphide $\ce{CS2}$, are also used. In each case there are no solvent protons to interfere with the analysis.

> **Remember**
> Deuterium nuclei do respond to radio waves, but at a very different frequency from
>
> \ce{^1H}
>
> (about
>
> 61\,\mathrm{MHz}
>
> on a
>
> 400\,\mathrm{MHz}
>
> proton instrument). At the frequency used for protons they give no signal, so a deuterated solvent is 'invisible' in a proton spectrum. Chemically, a deuterated solvent behaves almost exactly like the ordinary solvent, so it dissolves the same compounds.
>

> **Tip**
> A tiny peak at
>
> \delta=7.26
>
> often appears in spectra run in
>
> \ce{CDCl3}
>
> . It comes from the trace of ordinary
>
> \ce{CHCl3}
>
> left in the solvent; do not mistake it for a peak of the sample.
>

### Tetramethylsilane (TMS) as the standard of chemical shift

Chemical shifts are measured from the signal of a reference compound, **tetramethylsilane (TMS)**, $\ce{Si(CH3)4}$. A small amount is added to the sample. Its signal is defined as chemical shift $\delta=0\,\mathrm{ppm}$.

![tetramethylsilane (TMS)](../../images-shared/mol/a7efa64ab2b7d4e0.png)

*tetramethylsilane (TMS)*

- One sharp signal. TMS is a symmetrical, tetrahedral molecule. All 12 hydrogen atoms are chemically equivalent, so they give a single peak.
- Highly shielded. Silicon (electronegativity 1.8 ) is less electronegative than carbon ( 2.5 ), so electron density is pushed towards the methyl groups. The TMS protons are more shielded than the protons of almost all organic compounds, so the TMS peak lies at the far right, clear of the other peaks. Its position is taken as \delta=0 .
- Strong signal. With 12 equivalent protons, only a small amount of TMS is needed.
- Inert, soluble and volatile. TMS does not react with the sample, it dissolves in most organic solvents, and it boils at about 27^\circ\mathrm{C} , so it can be evaporated off afterwards to recover the sample.

The proton peaks of most organic compounds lie between about $0$ and $12\,\mathrm{ppm}$ (the book gives the full possible range as $+14$ to $-4\,\mathrm{ppm}$). Proton spectra also show spin-spin coupling between neighbouring protons (18.8.4). TMS is used as the reference for $\ce{^{13}C}$ NMR too, where its carbon atoms appear at $\delta=0$.

> **In the exam**
> For 'What is TMS? Tell its significance', write the full name and formula,
>
> \ce{Si(CH3)4}
>
> , then give at least three reasons from the list: one sharp signal from 12 equivalent H; highly shielded, so it defines
>
> \delta=0
>
> and lies upfield of other peaks; inert; volatile and soluble. The same points answered 2026 Set D Q.6 OR (a).
>

## 18.8.3 Nuclear spin flipping and chemical shift · Often examined

**Nuclear spin flipping** is a quantum-mechanical process in which a nucleus absorbs energy from an external source and changes its spin state. When a nucleus is irradiated with radio waves of the proper frequency, it absorbs energy and 'flips' from the lower-energy spin state to the higher-energy spin state.

If every proton in a molecule felt exactly the same magnetic field, all of them would flip at the same frequency and every spectrum would show a single peak. This does not happen, because each nucleus is surrounded by electrons, and the electrons change the field that the nucleus actually feels.

### Shielding and deshielding

In the applied field $B_0$, the electrons around a nucleus circulate and produce a small magnetic field of their own that **opposes** $B_0$. The nucleus therefore feels a slightly smaller field than $B_0$: it is **shielded** by its electrons. A shielded nucleus comes into resonance at a lower frequency.


![A nucleus inside an electron cloud in an applied field, with the induced field opposing the applied field; below, a delta scale from 12 on the left to 0 on the right](images/unit-18-spectroscopy-fig11.svg)

*Shielding. The induced field of the electrons opposes B_0 . Nuclei in electron-rich surroundings are shielded (right, upfield); nuclei whose electrons are pulled away are deshielded (left, downfield).*


- **Shielding** — When the electron density around a nucleus is high, the opposing field of the electrons is large and the nucleus feels less of the applied field. Its peak appears at low $\delta$ (to the right, **upfield**).
- **Deshielding** — When the electron density around a nucleus is reduced, for example by a nearby electronegative atom such as O or Cl, the opposing field is smaller and the nucleus feels more of the applied field. Its peak appears at high $\delta$ (to the left, **downfield**).

### Chemical shift

The **chemical shift** $\delta$ of a nucleus is the difference between its resonance frequency and that of a standard (TMS) in the same magnetic field. It is expressed in parts per million (ppm) of the operating frequency of the spectrometer, and it is a key property for working out a molecule's structure:

> \delta=\dfrac{\nu_{\text{sample}}-\nu_{\text{TMS}}}{\nu_{\text{spectrometer}}}\times10^{6}\ \ \mathrm{ppm}
>

$\nu_{\text{sample}}$ and $\nu_{\text{TMS}}$ are the resonance frequencies of the proton and of TMS (in Hz), and $\nu_{\text{spectrometer}}$ is the operating frequency of the instrument (in Hz). Dividing by the operating frequency makes $\delta$ the same on every instrument, whatever the strength of its magnet.

#### Calculating a chemical shift

On a $400\,\mathrm{MHz}$ spectrometer, the $\ce{CH2}$ protons of chloroethane resonate $1428\,\mathrm{Hz}$ above the TMS signal. Calculate their chemical shift. What frequency difference would they show on a $60\,\mathrm{MHz}$ instrument?

1. Use the definition of $\delta$, with $400\,\mathrm{MHz}=400\times10^{6}\,\mathrm{Hz}$. $\delta=\dfrac{1428}{400\times10^{6}}\times10^{6}=3.57\,\mathrm{ppm}$
2. On a $60\,\mathrm{MHz}$ instrument $\delta$ is the same, so rearrange for the frequency difference. $\Delta\nu=\dfrac{\delta\times\nu_{\text{spectrometer}}}{10^{6}}=\dfrac{3.57\times60\times10^{6}}{10^{6}}=214\,\mathrm{Hz}$
3. The frequency difference depends on the instrument, but the chemical shift does not. This is why shifts are quoted in ppm.

\delta=3.57\,\mathrm{ppm};\qquad \Delta\nu=214\,\mathrm{Hz}\ \text{at}\ 60\,\mathrm{MHz}

The exact frequency needed for resonance depends on three things: the strength of the external magnetic field, the identity of the nucleus ($\ce{^1H}$, $\ce{^{13}C}$ and so on), and the **electronic environment** of the nucleus. It is the third that makes NMR so useful.

### What a proton NMR spectrum tells us

1. Number of peaks (signals) = number of different chemical environments of the hydrogen atoms.
2. Position of each peak (chemical shift \delta ) = the type of environment: next to O, Cl, \ce{C=O} , a benzene ring and so on.
3. Ratio of the areas under the peaks = ratio of the numbers of hydrogen atoms in each environment. The instrument draws an integration trace whose step heights give this ratio.
4. Splitting of each peak = the number of hydrogen atoms on the neighbouring carbon atom ( n+1 rule, next section).

**Approximate \ce{^1H} chemical shifts. This is standard data added to help you predict shifts; the book gives examples but no table.**

| Type of proton | Example | \delta / ppm (approximate) |
| --- | --- | --- |
| $\ce{Si(CH3)4}$ | TMS (reference) | 0 |
| alkyl $\ce{R-CH3}$ | ethane, propane | 0.9 |
| alkyl $\ce{R-CH2-R}$ | butane | 1.3 |
| $\ce{CH3-C=O}$ (next to a carbonyl group) | propanone | 2.1–2.6 |
| $\ce{R-O-H}$ (alcohol) | ethanol | 1–5 (varies) |
| $\ce{R-NH2}$ (amine) | ethylamine | 1–5 (varies) |
| $\ce{H-C-Cl}$ | chloroethane | 3.0–4.0 |
| $\ce{H-C-O}$ (alcohol or ether) | ethanol, dimethyl ether | 3.3–4.0 |
| alkene $\ce{C=C-H}$ | ethene | 4.5–6.5 |
| aromatic $\ce{Ar-H}$ | benzene (7.2) | 6.5–8.0 |
| aldehyde $\ce{R-CHO}$ | ethanal | 9–10 |
| carboxylic acid $\ce{R-COOH}$ | ethanoic acid | 10–12 |

### Examples from the book

Simple molecules give simple spectra. Chloroethane (ethyl chloride), $\ce{CH3CH2Cl}$, gives a peak at $1.5\,\mathrm{ppm}$ for the three alike protons of the methyl ($\ce{CH3}$) group and a peak at $3.5\,\mathrm{ppm}$ for the two protons of the methylene ($\ce{CH2}$) group. The $\ce{CH2}$ protons are nearer to the highly electronegative chlorine atom, which pulls electron density away from them. They are more deshielded, feel more of the external field and so absorb further downfield ($3.5\,\mathrm{ppm}$) than the $\ce{CH3}$ protons ($1.5\,\mathrm{ppm}$). The peak areas are in the ratio $2:3$.

![Chloroethane, $\ce{CH3CH2Cl}$ (after Fig 18.8): the $\ce{CH2}$ protons next to Cl are deshielded ($\delta=3.5$) and the $\ce{CH3}$ protons are further upfield ($\delta=1.5$). Peak areas $2:3$.](../../images-shared/chart/eef7397dffb43599.png) **$\ce{^1H}$ NMR of chloroethane (ethyl chloride)**

*Chloroethane, $\ce{CH3CH2Cl}$ (after Fig 18.8): the $\ce{CH2}$ protons next to Cl are deshielded ($\delta=3.5$) and the $\ce{CH3}$ protons are further upfield ($\delta=1.5$). Peak areas $2:3$.*

![chloroethane](../../images-shared/mol/6ce77cbe5aaa32f3.png)

*chloroethane*

Benzene, $\ce{C6H6}$, gives a single peak at about $7.2\,\mathrm{ppm}$, because all six protons are equivalent. The peak is far downfield because of the **ring current**: in the applied field the delocalised $\pi$ electrons circulate around the ring, and the field they produce adds to $B_0$ at the positions of the hydrogen atoms outside the ring, so these protons are strongly deshielded.

> **Common mistake**
> Do not mix up the directions.
>
> Downfield
>
> means to the left: larger
>
> \delta
>
> , deshielded.
>
> Upfield
>
> means to the right: smaller
>
> \delta
>
> , shielded. TMS is at the right-hand end (
>
> \delta=0
>
> ).
>

#### Concept assessment 18.3 (Q1 and Q2)

Q1. How many peaks do you expect in the proton NMR spectrum of benzene? Q2. Why do the two protons attached to the alpha carbon of ethyl alcohol have a greater chemical shift than the $\ce{CH2}$ group of ethyl chloride?

**Q1.** One peak (a singlet) at about $7.2\,\mathrm{ppm}$. Benzene is a regular hexagon, so all six hydrogen atoms are in exactly the same environment. Equivalent protons do not split each other, so the single peak is not split, and its area corresponds to 6 H.

**Q2.** In ethanol the alpha carbon ($\ce{CH2}$) is bonded to oxygen; in chloroethane it is bonded to chlorine. Oxygen (electronegativity $3.5$) is more electronegative than chlorine ($3.0$), so it pulls more electron density away from the $\ce{CH2}$ protons. These protons are more deshielded and resonate further downfield: about $3.7\,\mathrm{ppm}$ in ethanol compared with about $3.5\,\mathrm{ppm}$ in chloroethane.

> **Note**
> The book prints 'the ethylene group of ethyl chloride'; it means the methylene (
>
> \ce{CH2}
>
> ) group.
>

## 18.8.4 Environment of a proton and spin-spin splitting (multiplicity) · Often examined

**Equivalent protons.** In proton NMR, all the hydrogen atoms attached to the same carbon atom have the same environment. Hydrogen atoms on **different** carbon atoms can also have the same environment, if those carbon atoms are bonded to exactly the same chemical groups, so that the molecule is symmetrical. For example, the two $\ce{CH3}$ groups of propanone, $\ce{CH3COCH3}$, are equivalent, and all six protons give one peak.

> **Tip**
> To count environments: draw the full structure, give each different set of equivalent hydrogen atoms a letter (a, b, c ...), and use symmetry. If a mirror or a rotation swaps two groups and gives the same molecule, their hydrogen atoms are equivalent.
>

### Why peaks split

Each proton is itself a tiny magnet. The protons on the **neighbouring carbon atom** can be aligned with or against $B_0$, so they slightly increase or decrease the field felt by the proton being observed. Each possible arrangement of the neighbouring spins gives a slightly different resonance frequency, so the signal splits into several lines. This is called **spin-spin splitting** (spin-spin coupling).

- No hydrogen on the adjacent atoms: the signal stays a single peak, a singlet .
- One hydrogen on the adjacent atom: it can be up or down (2 arrangements), so the signal splits into two peaks of equal size, a doublet ( 1:1 ).
- Two equivalent protons on the adjacent carbon: the arrangements are ↑↑, ↑↓ or ↓↑, and ↓↓. This gives three lines, a triplet ( 1:2:1 ). The middle line is twice as tall because it can arise in two ways.
- Three equivalent protons on the adjacent carbon: four lines, a quartet ( 1:3:3:1 ).

> \text{number of lines in a signal}=n+1
>

Here $n$ is the number of equivalent hydrogen atoms on the neighbouring carbon atom(s). This is the **$n+1$ rule**. It gives valuable information about the neighbourhood of a proton. The relative heights of the lines follow Pascal's triangle ($1:1$, $1:2:1$, $1:3:3:1$, $1:4:6:4:1$ ...).


![Four stick patterns: singlet, doublet 1:1, triplet 1:2:1 and quartet 1:3:3:1, labelled with the number of neighbouring hydrogens](images/unit-18-spectroscopy-fig12.svg)

*Multiplicity of NMR peaks (after Fig 18.9): a proton with n equivalent neighbours gives n+1 lines.*


**Summary of splitting patterns in \ce{^1H} NMR (after Fig 18.9, with two extra rows).**

| Fragment | Signal of the first group | Signal of the second group |
| --- | --- | --- |
| $\ce{-CH-CH-}$ (one H on each carbon) | doublet ($1+1=2$) | doublet ($1+1=2$) |
| $\ce{-CH-CH2-}$ | CH: triplet ($2+1=3$) | $\ce{CH2}$: doublet ($1+1=2$) |
| $\ce{-CH2-CH2-}$ (different ends) | triplet ($2+1=3$) | triplet ($2+1=3$) |
| $\ce{-CH-CH3}$ | CH: quartet ($3+1=4$) | $\ce{CH3}$: doublet ($1+1=2$) |
| $\ce{-CH2-CH3}$ (ethyl group) | $\ce{CH2}$: quartet ($3+1=4$) | $\ce{CH3}$: triplet ($2+1=3$) |
| $\ce{-CH(CH3)2}$ (isopropyl group) | CH: septet ($6+1=7$) | $\ce{CH3}$: doublet ($1+1=2$) |

This is why, in the spectrum of chloroethane, the $\ce{CH2}$ peak is a **quartet** (3 neighbouring protons on the $\ce{CH3}$ group) and the $\ce{CH3}$ peak is a **triplet** (2 neighbouring protons on the $\ce{CH2}$ group).

> **Remember**
> (1) Equivalent protons do not split each other: the six H of propanone give a singlet. (2) Splitting comes from H atoms on the
>
> adjacent
>
> carbon (three bonds away, H–C–C–H); protons further away usually do not split. (3) The
>
> \ce{O-H}
>
> proton of an alcohol usually appears as a singlet and does not split its neighbours, because it passes rapidly from molecule to molecule. (4) The
>
> area
>
> tells how many H are in the group itself; the
>
> splitting
>
> tells how many H are on the neighbouring carbon.
>

### Worked examples: predicting proton NMR spectra

**Proton NMR spectra of some simple molecules (approximate shifts).**

| Compound | Environments | Signals: \delta / ppm, splitting, number of H |
| --- | --- | --- |
| ethanol $\ce{CH3CH2OH}$ | 3 | $\ce{CH3}$ 1.2 triplet (3H); $\ce{CH2}$ 3.7 quartet (2H); $\ce{OH}$ about 2.6, varies, singlet (1H) |
| propanone $\ce{CH3COCH3}$ | 1 | $\ce{CH3}$ 2.2 singlet (6H) |
| dimethyl ether $\ce{CH3OCH3}$ | 1 | $\ce{CH3}$ 3.3 singlet (6H) |
| chloroethane $\ce{CH3CH2Cl}$ | 2 | $\ce{CH3}$ 1.5 triplet (3H); $\ce{CH2}$ 3.5 quartet (2H) |
| ethoxyethane $\ce{CH3CH2OCH2CH3}$ | 2 | $\ce{CH3}$ 1.2 triplet (6H); $\ce{CH2}$ 3.5 quartet (4H) |
| benzene $\ce{C6H6}$ | 1 | 7.2 singlet (6H) |
| methanol $\ce{CH3OH}$ | 2 | $\ce{CH3}$ 3.4 singlet (3H); $\ce{OH}$ singlet (1H) |
| 2-chloropropane $\ce{(CH3)2CHCl}$ | 2 | $\ce{CH3}$ 1.5 doublet (6H); CH 4.2 septet (1H) |

#### Proton NMR spectrum of ethanol

Predict and explain the proton NMR spectrum of ethanol, $\ce{CH3CH2OH}$.

1. Label the environments: $\ce{CH3}$ (a), $\ce{CH2}$ (b) and $\ce{OH}$ (c). Three environments give three signals, with areas $3:2:1$.
2. (a) The $\ce{CH3}$ protons have 2 H on the neighbouring $\ce{CH2}$: $2+1=3$ lines, a **triplet**, at about $1.2\,\mathrm{ppm}$ (far from O, so well shielded).
3. (b) The $\ce{CH2}$ protons have 3 H on the neighbouring $\ce{CH3}$: $3+1=4$ lines, a **quartet**, at about $3.7\,\mathrm{ppm}$ (bonded to the carbon next to O, so deshielded). The OH proton does not split them.
4. (c) The $\ce{OH}$ proton gives a **singlet**, usually between $2$ and $5\,\mathrm{ppm}$; its position changes with concentration because of hydrogen bonding. It disappears when the sample is shaken with $\ce{D2O}$ (18.8.5).

![Ethanol, $\ce{CH3CH2OH}$: three signals with areas $3:2:1$. The $\ce{OH}$ position varies (about $2$ to $5\,\mathrm{ppm}$) with concentration.](../../images-shared/chart/8b88b8c4ef79e8f3.png) **$\ce{^1H}$ NMR of ethanol**

*Ethanol, $\ce{CH3CH2OH}$: three signals with areas $3:2:1$. The $\ce{OH}$ position varies (about $2$ to $5\,\mathrm{ppm}$) with concentration.*

![ethanol](../../images-shared/mol/89b394fd02e5e5e6.png)

*ethanol*

3\ \text{signals: triplet (3H, 1.2), quartet (2H, 3.7), singlet (1H, OH)}

#### Propanone and dimethyl ether

Predict the number of peaks, their splitting and their approximate chemical shifts in the proton NMR spectra of propanone, $\ce{CH3COCH3}$, and dimethyl ether, $\ce{CH3OCH3}$.

1. **Propanone.** The molecule is symmetrical about the $\ce{C=O}$ group, so both $\ce{CH3}$ groups are equivalent: one environment, one peak for 6 H.
2. The neighbour of each $\ce{CH3}$ is the carbonyl carbon, which carries no hydrogen, so $n=0$: a **singlet**. Being next to $\ce{C=O}$, it appears at about $\delta=2.2\,\mathrm{ppm}$.
3. **Dimethyl ether.** The molecule is symmetrical about the O atom, so both $\ce{CH3}$ groups are equivalent: one peak for 6 H.
4. The neighbour of each $\ce{CH3}$ is the O atom, which has no hydrogen, so the peak is a **singlet**. The $\ce{CH3}$ groups are bonded directly to the electronegative O atom, so they are more deshielded than in propanone: $\delta\approx3.3\,\mathrm{ppm}$.

![propanone](../../images-shared/mol/a2fe2176eec19e60.png)

*propanone*

![dimethyl ether](../../images-shared/mol/bdfa23441ff28040.png)

*dimethyl ether*

> **Tip**
> Both compounds give one singlet, but at different shifts. Their
>
> \ce{^{13}C}
>
> spectra also differ: propanone gives 2 peaks (one near
>
> 206\,\mathrm{ppm}
>
> ), dimethyl ether gives 1 peak (near
>
> 60\,\mathrm{ppm}
>
> ).
>

\text{propanone: 1 singlet } (\delta\approx2.2);\quad \text{dimethyl ether: 1 singlet } (\delta\approx3.3)

#### Concept assessment 18.3 (Q3)

Given is the H-NMR spectrum of an organic compound x with molecular formula $\ce{C4H10O}$. Deduce its structural formula by using its H-NMR spectrum.H-NMR of compound xProton NMR spectrum of compound x, $\ce{C4H10O}$ (redrawn from Concept assessment 18.3).

1. Find the IHD. It is zero: no ring, no $\ce{C=C}$ and no $\ce{C=O}$. The oxygen is in an $\ce{O-H}$ group or a $\ce{C-O-C}$ link. $\text{IHD}=\dfrac{2(4)+2-10}{2}=0$
2. Apart from TMS there are only **two** signals, so the ten hydrogen atoms are in only two environments. The molecule must be symmetrical.
3. The upfield signal (about $1.2\,\mathrm{ppm}$) is a **triplet**: a $\ce{CH3}$ group next to a $\ce{CH2}$. The downfield signal is a **quartet**: a $\ce{CH2}$ next to a $\ce{CH3}$. Together they show **ethyl groups**, $\ce{CH3CH2-}$.
4. The $\ce{CH2}$ signal is far downfield (between $3.5$ and $4\,\mathrm{ppm}$), so the $\ce{CH2}$ is bonded to the oxygen atom. There is no $\ce{O-H}$ singlet.
5. Two ethyl groups ($\ce{C4H10}$) plus one O use up the whole formula: the compound is ethoxyethane (diethyl ether). The area ratio $\ce{CH2}:\ce{CH3}=4:6=2:3$ fits. $\ce{CH3CH2-O-CH2CH3}$
6. Check the isomers: the alcohols $\ce{C4H9OH}$ would show an $\ce{OH}$ peak and more signals (butan-1-ol gives five), and 2-methylpropan-2-ol gives two singlets, not a quartet and a triplet.

![ethoxyethane (compound x)](../../images-shared/mol/0df3bfd023bf88e3.png)

*ethoxyethane (compound x)*

> **Note**
> The book's sketch puts the quartet near
>
> 4\,\mathrm{ppm}
>
> ; the measured value for ethoxyethane is
>
> 3.5\,\mathrm{ppm}
>
> .
>

\text{x}=\ce{CH3CH2-O-CH2CH3}\ \text{(ethoxyethane, diethyl ether)}

#### Concept assessment 18.4 (Q1 and Q2)

Q1. How many peaks do you expect in the NMR spectrum of acetone? If it is a single peak, describe the reason. Q2. What would be the difference between the proton NMR spectra of ethyl alcohol and ethyl chloride? Why is the chemical shift of the OH proton in alcohol greater?

**Q1.** Acetone (propanone) gives **one** peak, a singlet at about $2.2\,\mathrm{ppm}$ with an area of 6 H. The molecule is symmetrical: both $\ce{CH3}$ groups are attached to the same $\ce{C=O}$ carbon, so all six protons are equivalent. The carbonyl carbon next to them carries no hydrogen ($n=0$), so the peak is not split.

**Q2.** Ethyl alcohol gives **three** signals: $\ce{CH3}$ triplet ($1.2\,\mathrm{ppm}$, 3H), $\ce{CH2}$ quartet ($3.7\,\mathrm{ppm}$, 2H) and $\ce{OH}$ singlet (about $2.6\,\mathrm{ppm}$, 1H). Ethyl chloride gives only **two**: $\ce{CH3}$ triplet ($1.5\,\mathrm{ppm}$, 3H) and $\ce{CH2}$ quartet ($3.5\,\mathrm{ppm}$, 2H). So the alcohol has an extra singlet, which disappears on shaking with $\ce{D2O}$, and its $\ce{CH2}$ quartet is slightly further downfield because O is more electronegative than Cl.

The $\ce{OH}$ proton has a greater chemical shift than the alkyl ($\ce{CH3}$) protons because it is bonded **directly** to the highly electronegative oxygen atom. Oxygen pulls the bonding electrons towards itself, leaving very little electron density around the H nucleus, so it is strongly deshielded. Hydrogen bonding deshields it further, which is why its position varies with concentration.

## 18.8.5 Proton exchange by D2O (deuterium exchange) · Often examined

The peaks of $\ce{O-H}$ and $\ce{N-H}$ protons are hard to recognise. Their chemical shift changes with concentration, solvent and temperature because of hydrogen bonding, and they usually appear as singlets that are not split. A simple test picks them out.

When an NMR sample that contains $\ce{O-H}$ or $\ce{N-H}$ protons is shaken with a few drops of deuterium oxide, $\ce{D2O}$ (heavy water), the $\ce{O-H}$ or $\ce{N-H}$ protons **exchange** with deuterium atoms from $\ce{D2O}$:

> \ce{CH3CH2O-H + D2O <=> CH3CH2O-D + HOD}
>

> \ce{R-NH2 + 2D2O <=> R-ND2 + 2HOD}
>

Deuterium gives no signal in a proton NMR spectrum. So when the spectrum is recorded again, the peak of the $\ce{O-H}$ or $\ce{N-H}$ proton has **disappeared**. This shows that the peak belonged to an $\ce{O-H}$ or $\ce{N-H}$ proton. The method is called **deuterium exchange** (the '$\ce{D2O}$ shake'). Hydrogen atoms bonded to carbon do not exchange, because $\ce{C-H}$ bonds are not polar enough to lose $\ce{H+}$.

![After the $\ce{D2O}$ shake the $\ce{O-H}$ signal near $2.6\,\mathrm{ppm}$ has gone, because $\ce{CH3CH2OD}$ gives no signal for its O–D group. The $\ce{C-H}$ signals are unchanged.](../../images-shared/chart/adf604d85ddd3270.png) **Ethanol after shaking with $\ce{D2O}$**

*After the $\ce{D2O}$ shake the $\ce{O-H}$ signal near $2.6\,\mathrm{ppm}$ has gone, because $\ce{CH3CH2OD}$ gives no signal for its O–D group. The $\ce{C-H}$ signals are unchanged.*

> **Note**
> The book says that deuterium is 'NMR inactive'. More exactly,
>
> \ce{^2H}
>
> has spin
>
> I=1
>
> and is NMR-active, but it resonates at a very different frequency from
>
> \ce{^1H}
>
> , so it is invisible in a proton spectrum. The result is the same: the exchanged peak vanishes. (A small new peak for HOD may appear near
>
> 4.7\,\mathrm{ppm}
>
> .)
>

### Uses of deuterium exchange

- It confirms that a compound contains an \ce{O-H} group (alcohol, phenol, carboxylic acid) or an \ce{N-H} group (amine, amide).
- It shows which peak in the spectrum is the \ce{O-H} or \ce{N-H} peak, even when its position is unusual.
- It removes an \ce{O-H} peak that overlaps a \ce{C-H} peak, so the \ce{C-H} peak can be measured properly.

> **In the exam**
> A full answer to 'What is the deuterium exchange method and what is its use?' has three parts: (1) shaking with
>
> \ce{D2O}
>
> replaces the
>
> \ce{O-H}
>
> or
>
> \ce{N-H}
>
> hydrogen by D, with an equation; (2) D gives no signal in the proton spectrum, so that peak disappears; (3) use: it identifies
>
> \ce{O-H}
>
> and
>
> \ce{N-H}
>
> protons.
>

## 18.9, 18.9.1, 18.9.2 Carbon-13 NMR · Often examined

About $1\%$ (more exactly $1.1\%$) of all carbon atoms are the isotope $\ce{^{13}C}$. The rest are $\ce{^{12}C}$, apart from tiny amounts of radioactive $\ce{^{14}C}$. **Carbon-13 NMR** ($\ce{^{13}C}$ NMR, also called CMR) is based on the magnetic properties of the $\ce{^{13}C}$ nuclei. A $\ce{^{13}C}$ nucleus ($I=\tfrac12$) is NMR-active and behaves like a small magnet; a $\ce{^{12}C}$ nucleus ($I=0$) does not.

Like a proton, a $\ce{^{13}C}$ nucleus in an external magnetic field $B_0$ can be aligned with the field or opposed to it. The opposed alignment is less stable (higher energy). Supplying exactly the right amount of energy, with radio waves of just the right frequency, flips the nucleus from the more stable to the less stable alignment, and this is detected as a peak on a graph. The flipping of the $\ce{^{13}C}$ nucleus from one magnetic alignment to the other by the radio waves is known as the **resonance condition**.

Because only about 1 carbon atom in 90 is $\ce{^{13}C}$, the signals are weak, and the computer adds together many scans. There is also a useful simplification: two $\ce{^{13}C}$ atoms are hardly ever next to each other, and the spectra are normally recorded in a way that stops the attached hydrogen atoms from splitting the carbon peaks. So **each different carbon environment gives one single line**, as in all the $\ce{^{13}C}$ spectra in the book.

### Chemical shift in 13C NMR

TMS is again the reference ($\delta=0$). A peak at a chemical shift of $60\,\mathrm{ppm}$ is said to be **downfield** of TMS; the further to the left a peak is, the more downfield it is. $\ce{^{13}C}$ chemical shifts are much bigger than proton shifts: they range up to about $200\,\mathrm{ppm}$ (about $220\,\mathrm{ppm}$ for ketones), depending on the environment of the carbon atom.

The same ideas apply as for protons. A carbon bonded to an electronegative atom (O, N, Cl) is deshielded and appears downfield. The $\ce{sp^2}$ carbons of $\ce{C=C}$ bonds and benzene rings appear at $100\text{–}150\,\mathrm{ppm}$. The carbon of a $\ce{C=O}$ group, joined to oxygen by a double bond, is the most deshielded of all ($155\text{–}220\,\mathrm{ppm}$).

### Deducing the structure of a molecule with 13C NMR

The $\ce{^{13}C}$ NMR spectrum of each different molecule is distinct. The number of peaks gives the number of different carbon environments. The position of each peak, compared with standard values, gives the type of carbon atom: alkane, alkene, alkyne, aromatic and carbonyl carbons are easily recognised from their chemical shift ranges. Symmetrical molecules are simple and give fewer peaks, because some of their carbon atoms are in identical positions.

**Table 18.3: approximate chemical shifts in \ce{^{13}C} NMR (the alkyne row is standard data added to the book's table).**

| Type of carbon | \delta / ppm |
| --- | --- |
| $\ce{(CH3)4Si}$ (TMS) | 0 |
| $\ce{R-CH3}$ | 8–30 |
| $\ce{R-CH2-R}$ | 15–55 |
| $\ce{R3CH}$ | 20–60 |
| $\ce{R4C}$ | 30–50 |
| $\ce{C-I}$ | −20 to 40 |
| $\ce{C-Br}$ | 25–65 |
| $\ce{C-Cl}$ | 35–80 |
| $\ce{C-O}$ (alcohols, ethers, esters) | 40–80 |
| $\ce{C-N}$ (amines) | 30–65 |
| $\ce{C#C}$ (alkynes; added row) | 65–90 |
| $\ce{C=C}$ (alkenes) | 100–150 |
| aromatic ring carbons | 110–170 |
| $\ce{C#N}$ (nitriles) | 110–140 |
| $\ce{C=N}$ | 150–170 |
| $\ce{C=O}$ of amides | 155–185 |
| $\ce{C=O}$ of carboxylic acids and esters | 165–185 |
| $\ce{C=O}$ of aldehydes and ketones | 190–220 |

Comparing the peaks of a spectrum with these values helps to predict the structure of the molecule. In general, one spectroscopic technique on its own does not settle a structure. The combined information from different spectroscopic techniques, together with mass spectrometry, is used to find the structural formulae of organic compounds.

#### $\ce{^{13}C}$ NMR spectrum of ethanol

Explain the $\ce{^{13}C}$ NMR spectrum of ethanol (Fig 18.10).

![Ethanol (after Fig 18.10, solvent $\ce{CDCl3}$): C1, bonded to O, at $58\,\mathrm{ppm}$; C2, the methyl carbon, at $18\,\mathrm{ppm}$.](../../images-shared/chart/8f5ab9ca4061cdb0.png) **$\ce{^{13}C}$ NMR of ethanol**

*Ethanol (after Fig 18.10, solvent $\ce{CDCl3}$): C1, bonded to O, at $58\,\mathrm{ppm}$; C2, the methyl carbon, at $18\,\mathrm{ppm}$.*

1. Ethanol has two different carbon atoms, so the spectrum has **two** peaks (plus TMS at $0$).
2. C1 is bonded to the highly electronegative O atom. It is strongly deshielded and appears at a higher chemical shift, $58\,\mathrm{ppm}$.
3. C2, the methyl carbon, is bonded to three hydrogen atoms and to C1. It feels only a small inductive effect from the oxygen, so it is better shielded and appears at $18\,\mathrm{ppm}$.

![ethanol](../../images-shared/mol/89b394fd02e5e5e6.png)

*ethanol*

2\ \text{peaks: } 58\ (\ce{CH2-O})\ \text{and}\ 18\ (\ce{CH3})\ \mathrm{ppm}

#### $\ce{^{13}C}$ NMR spectrum of propanone (acetone)

Explain why propanone gives only two peaks in its $\ce{^{13}C}$ NMR spectrum (Fig 18.11).

![Propanone (after Fig 18.11): three carbon atoms but only two peaks, the two equivalent $\ce{CH3}$ carbons at $30.8\,\mathrm{ppm}$ and the $\ce{C=O}$ carbon at $206.6\,\mathrm{ppm}$.](../../images-shared/chart/142b1e43f126f752.png) **$\ce{^{13}C}$ NMR of propanone**

*Propanone (after Fig 18.11): three carbon atoms but only two peaks, the two equivalent $\ce{CH3}$ carbons at $30.8\,\mathrm{ppm}$ and the $\ce{C=O}$ carbon at $206.6\,\mathrm{ppm}$.*

1. Propanone has three carbon atoms, but the two methyl carbons are identical (the molecule is symmetrical about the $\ce{C=O}$ group). They are well shielded and give one peak at $30.8\,\mathrm{ppm}$.
2. The carbonyl carbon is joined by a double bond to the highly electronegative O atom, so it is strongly deshielded and gives a peak at $206.6\,\mathrm{ppm}$.

> **Note**
> The book's Fig 18.11 is titled 'porpanone'; it means propanone.
>

2\ \text{peaks: } 30.8\ (2\,\ce{CH3})\ \text{and}\ 206.6\ (\ce{C=O})\ \mathrm{ppm}

### Comparing proton NMR (PMR) and carbon-13 NMR (CMR)

**PMR and CMR compared.**

| Feature | \ce{^1H} NMR (PMR) | \ce{^{13}C} NMR (CMR) |
| --- | --- | --- |
| Nucleus observed | $\ce{^1H}$ | $\ce{^{13}C}$ |
| Natural abundance | $99.98\%$ | $1.1\%$ |
| Signal strength | strong; spectrum recorded quickly | weak; many scans are added |
| Range of $\delta$ | $0$ to about $12\,\mathrm{ppm}$ | $0$ to about $220\,\mathrm{ppm}$ |
| Reference | TMS, $\delta=0$ | TMS, $\delta=0$ |
| Splitting | peaks split by neighbouring H ($n+1$ rule) | one single line for each carbon environment |
| Peak areas | proportional to the number of H (integration used) | not proportional to the number of C |
| Information | number and types of H environments, ratio of H atoms, number of neighbouring H | number and types of C environments, the carbon skeleton, and C atoms with no H (such as $\ce{C=O}$) |
| Example: propanone | 1 peak (singlet, 6H) | 2 peaks ($30.8$ and $206.6\,\mathrm{ppm}$) |

> **In the exam**
> The acetone question (one peak in PMR, two in CMR) is a favourite. Say clearly that all six H are equivalent (one environment, and no H on the neighbouring
>
> \ce{C=O}
>
> carbon, so a singlet), but there are two kinds of carbon: the two equivalent
>
> \ce{CH3}
>
> carbons and the
>
> \ce{C=O}
>
> carbon.
>

## 18.9.3 Predicting the number of peaks in a 13C NMR spectrum · Often examined

In a $\ce{^{13}C}$ NMR spectrum, each unique carbon environment in the molecule gives a separate peak. The number of peaks equals the number of chemically different carbon atoms.

1. Look for symmetry in the molecule. Carbon atoms that are swapped by the symmetry are equivalent and give one peak.
2. Identify each unique carbon environment . Carbon atoms in different chemical environments (different neighbouring atoms or bonds) give separate peaks.
3. Use Table 18.3 to predict where each peak appears.

**Number of \ce{^{13}C} peaks for some molecules. The first four are the book's examples 1 to 4.**

| Compound | Unique carbons | Expected peaks: approximate \delta / ppm |
| --- | --- | --- |
| ethanol $\ce{CH3CH2OH}$ | 2 | $\ce{CH3}$ 10–20 (18); $\ce{CH2}$ bonded to O 50–60 (58) |
| propanone $\ce{(CH3)2CO}$ | 2 | two equivalent $\ce{CH3}$ 20–30 (30.8); $\ce{C=O}$ 190–210 (206.6) |
| butane $\ce{CH3CH2CH2CH3}$ | 2 | two equivalent $\ce{CH3}$ 10–20 (13); two equivalent $\ce{CH2}$ 20–40 (25) |
| benzene $\ce{C6H6}$ | 1 | all six ring carbons 120–140 (128) |
| dimethyl ether $\ce{CH3OCH3}$ | 1 | two equivalent $\ce{CH3}$ bonded to O (about 60) |
| ethoxyethane $\ce{CH3CH2OCH2CH3}$ | 2 | $\ce{CH3}$ (about 15); $\ce{CH2}$ bonded to O (about 66) |
| propan-1-ol $\ce{CH3CH2CH2OH}$ | 3 | about 10, 26 and 64 |
| propan-2-ol $\ce{(CH3)2CHOH}$ | 2 | two equivalent $\ce{CH3}$ (about 25); CH bonded to O (about 64) |
| methylbenzene $\ce{C6H5CH3}$ | 5 | $\ce{CH3}$ (about 21); four kinds of ring carbon (125–138) |
| pentan-3-one $\ce{CH3CH2COCH2CH3}$ | 3 | $\ce{CH3}$ (about 8); $\ce{CH2}$ (about 35); $\ce{C=O}$ (about 211) |
| propanoic acid $\ce{CH3CH2COOH}$ | 3 | $\ce{CH3}$ 8.9; $\ce{CH2}$ 27.6; $\ce{COOH}$ 181.5 |

![butane (2 peaks)](../../images-shared/mol/56900fb1d337cf72.png)

*butane (2 peaks)*

![propan-1-ol (3 peaks)](../../images-shared/mol/59d8b57bbf08cec6.png)

*propan-1-ol (3 peaks)*

![propan-2-ol (2 peaks)](../../images-shared/mol/35326b933c862842.png)

*propan-2-ol (2 peaks)*

![methylbenzene (5 peaks)](../../images-shared/mol/e0830a4b1100584a.png)

*methylbenzene (5 peaks)*

#### Why does methylbenzene give 5 peaks?

Methylbenzene (toluene), $\ce{C6H5CH3}$, has 7 carbon atoms. Explain why its $\ce{^{13}C}$ NMR spectrum shows only 5 peaks.

1. Number the ring carbons: C1 carries the $\ce{CH3}$ group, then C2 to C6 round the ring.
2. A mirror plane passes through the $\ce{CH3}$ carbon, C1 and C4. It swaps C2 with C6 and C3 with C5, so each of these pairs is equivalent.
3. Different environments: $\ce{CH3}$, C1, C2 and C6, C3 and C5, C4. That is 5 environments, so 5 peaks.

5\ \text{peaks from 7 carbon atoms}

#### Concept assessment 18.4 (Q3): compound y

Use the $\ce{^{13}C}$ NMR spectrum of compound y to answer: (a) How many carbon atoms are present in compound y? (b) Which of the three values is the chemical shift of the $\ce{CH3}$ carbon? (c) One C is directly attached to two oxygen atoms; can you tell its chemical shift? (d) Deduce the possible structure of y if its molecular mass is 74 amu.C-13 NMR of compound y$\ce{^{13}C}$ NMR spectrum of compound y (redrawn from Concept assessment 18.4).

1. **(a)** Apart from TMS there are **three** peaks, so y has three different carbon environments. A small molecule of mass 74 has no room for repeated groups here, so y has **3 carbon atoms** (confirmed in part d).
2. **(b)** The $\ce{CH3}$ carbon is the most shielded: peak a at $8.9\,\mathrm{ppm}$ (range for $\ce{R-CH3}$ is $8\text{–}30$).
3. **(c)** A carbon bonded to two oxygen atoms is the carbon of a $\ce{COOH}$ (or ester) group, range $165\text{–}185$: peak c at $181.5\,\mathrm{ppm}$.
4. **(d)** The pieces are $\ce{CH3}$ (a), a $\ce{CH2}$ next to the carboxyl group (b, $27.6\,\mathrm{ppm}$) and $\ce{COOH}$ (c). Joined together they give propanoic acid. Check the mass: $M_r(\ce{CH3CH2COOH})=3(12)+6(1)+2(16)=74$

![propanoic acid (compound y)](../../images-shared/mol/103f2657047ad454.png)

*propanoic acid (compound y)*

> **Note**
> The book prints 'One C is dirty attached to two oxygen atoms'; 'dirty' is a misprint for 'directly'.
>

\text{y}=\ce{CH3CH2COOH}\ \text{(propanoic acid)}

#### Concept assessment 18.5

Q1. How many types of C atoms are present in ethoxyethane (diethyl ether)? Draw an approximate $\ce{^{13}C}$ NMR spectrum of this molecule, using the table of chemical shifts. Q2. Why are the chemical shifts in a $\ce{^{13}C}$ NMR spectrum much greater than in $\ce{^1H}$ NMR?

**Q1.** Ethoxyethane, $\ce{CH3CH2-O-CH2CH3}$, is symmetrical about the O atom, so the two ethyl groups are equivalent. There are **two** types of carbon: the $\ce{CH3}$ carbons (range $8\text{–}30$, about $15\,\mathrm{ppm}$) and the $\ce{CH2}$ carbons bonded to O (range $40\text{–}80$, about $66\,\mathrm{ppm}$).

![Ethoxyethane (diethyl ether): two carbon environments, $\ce{CH2}$ bonded to O near $66\,\mathrm{ppm}$ and $\ce{CH3}$ near $15\,\mathrm{ppm}$.](../../images-shared/chart/b3a0158d31859d2b.png) **$\ce{^{13}C}$ NMR of ethoxyethane (sketch)**

*Ethoxyethane (diethyl ether): two carbon environments, $\ce{CH2}$ bonded to O near $66\,\mathrm{ppm}$ and $\ce{CH3}$ near $15\,\mathrm{ppm}$.*

**Q2.** Shielding depends on the electrons around a nucleus. A hydrogen atom has only one electron, in a spherical $1s$ orbital, and its surroundings can change its electron density only a little. A carbon atom has more electrons, including $p$ electrons in its bonds, and it is bonded directly to its neighbouring atoms. Electronegative atoms bonded to carbon, double bonds ($\ce{sp^2}$ carbon) and especially $\ce{C=O}$ groups change the electron density around the carbon nucleus far more strongly. So carbon shifts spread over about $220\,\mathrm{ppm}$, compared with about $12\,\mathrm{ppm}$ for protons.

> **Common mistake**
> Count
>
> carbon
>
> atoms, not hydrogen atoms, in a
>
> \ce{^{13}C}
>
> question. A carbon with no hydrogen, such as the
>
> \ce{C=O}
>
> carbon of propanone, still gives a
>
> \ce{^{13}C}
>
> peak even though it gives no
>
> \ce{^1H}
>
> peak.
>

## Using the techniques together · Often examined

No single technique gives the whole structure. Each one answers a different question, and together they usually fix the structure without doubt.

1. Mass spectrometry: the molecular ion peak \ce{M+} gives the relative molecular mass; with analysis data this gives the molecular formula.
2. IHD from the molecular formula: the number of rings plus \pi bonds.
3. IR spectrum: the functional groups ( \ce{O-H} , \ce{C=O} , \ce{N-H} , \ce{C=C} and so on).
4. ** \ce{^{13}C} NMR:** the number of carbon environments and their types, for example a \ce{C=O} carbon near 200\,\mathrm{ppm} .
5. ** \ce{^1H} NMR:** the number of hydrogen environments, their ratio and their neighbours. A \ce{D2O} shake picks out \ce{O-H} and \ce{N-H} protons.
6. Put the pieces together and check that the structure explains every peak.

#### Telling the isomers of $\ce{C2H6O}$ apart

Show how IR and NMR distinguish ethanol from dimethyl ether (both $\ce{C2H6O}$, IHD $0$).

| Technique | Ethanol \ce{CH3CH2OH} | Dimethyl ether \ce{CH3OCH3} |
| --- | --- | --- |
| IR | broad $\ce{O-H}$ band at $3200\text{–}3500$; $\ce{C-O}$ near $1050\,\mathrm{cm^{-1}}$ | no $\ce{O-H}$ band; $\ce{C-O}$ near $1100\,\mathrm{cm^{-1}}$ |
| $\ce{^1H}$ NMR | 3 signals: $1.2$ (t, 3H), $3.7$ (q, 2H), OH (s, 1H) | 1 signal: $3.3$ (s, 6H) |
| $\ce{^{13}C}$ NMR | 2 peaks: $18$ and $58\,\mathrm{ppm}$ | 1 peak: about $60\,\mathrm{ppm}$ |
| $\ce{D2O}$ shake | the OH peak disappears | no change |

![ethanol](../../images-shared/mol/89b394fd02e5e5e6.png)

*ethanol*

![dimethyl ether](../../images-shared/mol/bdfa23441ff28040.png)

*dimethyl ether*

#### Telling propanone from propanal

Propanone and propanal are both $\ce{C3H6O}$ (IHD $1$). Show how their spectra differ.

| Technique | Propanone \ce{CH3COCH3} | Propanal \ce{CH3CH2CHO} |
| --- | --- | --- |
| IR | strong $\ce{C=O}$ at $1715\,\mathrm{cm^{-1}}$ | strong $\ce{C=O}$ near $1730\,\mathrm{cm^{-1}}$ (plus weak aldehyde $\ce{C-H}$ bands near $2720$ and $2820$, not in Table 18.1) |
| $\ce{^1H}$ NMR | 1 signal: $2.2$ (s, 6H) | 3 signals: $1.1$ (t, 3H), $2.5$ (multiplet, 2H), $9.8$ (t, 1H, CHO) |
| $\ce{^{13}C}$ NMR | 2 peaks: $30.8$ and $206.6\,\mathrm{ppm}$ | 3 peaks: about $6$, $37$ and $203\,\mathrm{ppm}$ |

IR alone cannot tell these two apart easily, because both have a $\ce{C=O}$ band. Proton NMR settles it at once: one singlet for propanone, three signals including the very downfield aldehyde proton near $9.8\,\mathrm{ppm}$ for propanal.

![propanone](../../images-shared/mol/a2fe2176eec19e60.png)

*propanone*

![propanal](../../images-shared/mol/72e102d3b371fac9.png)

*propanal*

#### Project: spectra of pentan-3-one

Draw approximate proton NMR and $\ce{^{13}C}$ NMR spectra of 3-pentanone (pentan-3-one), $\ce{CH3CH2COCH2CH3}$.

1. **Symmetry.** The molecule is symmetrical about the $\ce{C=O}$ group, so the two ethyl groups are equivalent.
2. **Proton NMR: two signals.** The $\ce{CH3}$ protons (6H) have 2 H on the neighbouring $\ce{CH2}$, so they give a triplet; they are far from the $\ce{C=O}$, so $\delta\approx1.1\,\mathrm{ppm}$. The $\ce{CH2}$ protons (4H) have 3 H on the neighbouring $\ce{CH3}$, so they give a quartet; they are next to the $\ce{C=O}$ group, so $\delta\approx2.4\,\mathrm{ppm}$. Area ratio $\ce{CH2}:\ce{CH3}=4:6=2:3$.

![Pentan-3-one: two signals, a quartet at $\delta\approx2.4$ ($\ce{CH2}$ next to $\ce{C=O}$) and a triplet at $\delta\approx1.1$ ($\ce{CH3}$), area ratio $4:6=2:3$.](../../images-shared/chart/c2b2daba7da3850b.png) **$\ce{^1H}$ NMR of pentan-3-one (sketch)**

*Pentan-3-one: two signals, a quartet at $\delta\approx2.4$ ($\ce{CH2}$ next to $\ce{C=O}$) and a triplet at $\delta\approx1.1$ ($\ce{CH3}$), area ratio $4:6=2:3$.*

1. **Carbon-13 NMR: three peaks.** $\ce{CH3}$ (about $8\,\mathrm{ppm}$, range $8\text{–}30$), $\ce{CH2}$ next to $\ce{C=O}$ (about $35\,\mathrm{ppm}$) and $\ce{C=O}$ (about $211\,\mathrm{ppm}$, in the ketone range $190\text{–}220$).

![Pentan-3-one: three carbon environments, $\ce{C=O}$ (about $211$), $\ce{CH2}$ (about $35$) and $\ce{CH3}$ (about $8\,\mathrm{ppm}$).](../../images-shared/chart/747d9f6aea8b5cee.png) **$\ce{^{13}C}$ NMR of pentan-3-one (sketch)**

*Pentan-3-one: three carbon environments, $\ce{C=O}$ (about $211$), $\ce{CH2}$ (about $35$) and $\ce{CH3}$ (about $8\,\mathrm{ppm}$).*

![pentan-3-one](../../images-shared/mol/ed3751f9cb43640c.png)

*pentan-3-one*

\ce{^1H}\text{: triplet (6H) and quartet (4H)};\quad \ce{^{13}C}\text{: 3 peaks}

> **In the exam**
> In a 'deduce the structure' question, show the IHD calculation, name each IR band you use, and explain every NMR signal (number of H, splitting, chemical shift). Examiners give marks for each piece of evidence, not only for the final structure.
>

## Formula sheet

**Wave equation**

$$ c=\nu\lambda $$
$c$ = speed of light ($3.00\times10^{8}\,\mathrm{m\,s^{-1}}$), $\nu$ = frequency, $\lambda$ = wavelength
Units: $\nu$ in Hz, $\lambda$ in m

**Energy of a photon**

$$ E=h\nu=\dfrac{hc}{\lambda} $$
$h$ = Planck's constant ($6.63\times10^{-34}\,\mathrm{J\,s}$); the same relation gives the energy gap $\Delta E$ of an electronic, vibrational or spin transition
Unit: J

**Wavenumber**

$$ \bar{\nu}=\dfrac{1}{\lambda},\qquad E=hc\,\bar{\nu} $$
$\bar{\nu}$ = number of waves per centimetre, used for positions in IR spectra ($4000$ to $625\,\mathrm{cm^{-1}}$)
Unit: $\mathrm{cm^{-1}}$ ($\lambda$ in cm)

**Index of hydrogen deficiency**

$$ \text{IHD}=\dfrac{2C+2+N-H-X}{2} $$
$C$, $H$, $N$, $X$ = numbers of carbon, hydrogen, nitrogen and halogen atoms; O and S are ignored. IHD = rings + $\pi$ bonds
no unit

**Atomic line (emission or absorption)**

$$ \Delta E=E_2-E_1=h\nu=\dfrac{hc}{\lambda} $$
$E_2$, $E_1$ = energies of the upper and lower levels; $\lambda$ = wavelength of the spectral line
Unit: J

**Beer–Lambert law**

$$ A=\varepsilon\,c\,l $$
$A$ = absorbance, $\varepsilon$ = molar absorptivity, $c$ = concentration, $l$ = path length
$A$ no unit; $c$ in $\mathrm{mol\,dm^{-3}}$; $l$ in cm; $\varepsilon$ in $\mathrm{dm^3\,mol^{-1}\,cm^{-1}}$

**NMR resonance condition**

$$ \Delta E=h\nu,\qquad \Delta E\propto B_0 $$
$\nu$ = radio frequency absorbed; $B_0$ = applied magnetic field
Unit: $\nu$ in Hz (MHz range)

**Chemical shift**

$$ \delta=\dfrac{\nu_{\text{sample}}-\nu_{\text{TMS}}}{\nu_{\text{spectrometer}}}\times10^{6} $$
$\nu_{\text{sample}}$, $\nu_{\text{TMS}}$ = resonance frequencies of the nucleus and of TMS; $\nu_{\text{spectrometer}}$ = operating frequency
Unit: ppm

**n + 1 rule (splitting)**

$$ \text{number of lines}=n+1 $$
$n$ = number of equivalent H atoms on the neighbouring carbon atom(s); line intensities follow Pascal's triangle ($1:1$, $1:2:1$, $1:3:3:1$)
no unit

## Key terms

- **Spectroscopy** — A technique for structural elucidation of molecules based on the interaction of atoms or molecules with electromagnetic radiation.
- **Spectrum** — A graph of how much radiation a sample absorbs or emits at each wavelength, frequency or wavenumber.
- **Electromagnetic spectrum** — The whole range of electromagnetic radiation, from radio waves to gamma rays.
- **Mass spectrometry** — A technique that ionises molecules and sorts the ions by mass-to-charge ratio to find molecular masses, fragment masses and isotope abundances.
- **Index of hydrogen deficiency (degree of unsaturation)** — The total number of rings plus $\pi$ bonds in a molecule, found from the molecular formula.
- **Wavenumber** — The number of waves per centimetre, $\bar{\nu}=1/\lambda$; unit $\mathrm{cm^{-1}}$.
- **IR spectroscopy** — Spectroscopy using infrared radiation ($4000$ to $625\,\mathrm{cm^{-1}}$), which makes bonds vibrate; used to identify functional groups.
- **Stretching** — A vibration in which the bond length changes.
- **Bending** — A vibration in which the bond angle changes.
- **Percentage transmittance** — The percentage of the incident radiation that passes through the sample; the y-axis of an IR spectrum.
- **Functional group region** — The part of an IR spectrum from $4000$ to $1500\,\mathrm{cm^{-1}}$ where functional groups absorb at predictable wavenumbers.
- **Fingerprint region** — The part of an IR spectrum below $1500\,\mathrm{cm^{-1}}$ whose complex pattern is unique to each compound.
- **UV-visible spectroscopy** — Measurement of the absorption of UV and visible light ($200$ to $800\,\mathrm{nm}$), which excites electrons; used to find conjugation and concentration and to explain colour.
- **Electronic transition** — The movement of an electron from a filled orbital ($\sigma$, $\pi$ or $n$) to an empty antibonding orbital ($\sigma^*$ or $\pi^*$).
- **Chromophore** — The group of atoms responsible for absorbing UV or visible light, such as $\ce{C=C}$, $\ce{C=O}$ or a benzene ring.
- **Conjugation** — Alternating single and multiple bonds whose p orbitals overlap so that the $\pi$ electrons are delocalised.
- **$\lambda_{\max}$** — The wavelength of greatest absorption.
- **Complementary colour** — The colour seen when a substance absorbs light of another colour; opposite colours on the colour wheel.
- **Beer–Lambert law** — Absorbance is directly proportional to concentration and path length: $A=\varepsilon cl$.
- **Atomic emission spectroscopy (AES)** — Identification and measurement of elements from the wavelengths of light emitted by their excited atoms.
- **Atomic absorption spectrum** — Dark lines produced when ground-state atoms absorb particular wavelengths from light passing through them.
- **Spectral lines** — Lines of single wavelengths in an atomic spectrum; each corresponds to a jump between two quantized energy levels.
- **NMR spectroscopy** — Spectroscopy in which nuclei with spin, placed in a strong magnetic field, absorb radio waves and change their spin orientation.
- **NMR-active nucleus** — A nucleus with non-zero spin ($I\neq0$), such as $\ce{^1H}$ or $\ce{^{13}C}$, which behaves like a small magnet.
- **Resonance** — Absorption of radio waves whose energy exactly matches the gap between the two spin states of a nucleus.
- **Nuclear spin flipping** — The change of a nucleus from the lower-energy to the higher-energy spin state on absorbing radio waves.
- **Shielding** — Reduction of the field felt by a nucleus by the opposing field of its surrounding electrons; gives a low chemical shift (upfield).
- **Deshielding** — Loss of electron density around a nucleus, e.g. near an electronegative atom, so it feels more of the applied field; gives a high chemical shift (downfield).
- **Chemical shift** — The difference between the resonance frequency of a nucleus and that of TMS, in ppm of the operating frequency; symbol $\delta$.
- **Tetramethylsilane (TMS)** — $\ce{Si(CH3)4}$, the reference compound of NMR whose signal defines $\delta=0$.
- **Deuterated solvent** — A solvent in which H is replaced by deuterium, such as $\ce{CDCl3}$, so it gives no signal in a proton spectrum.
- **Equivalent protons** — Hydrogen atoms in identical chemical environments; they give one signal and do not split each other.
- **Spin-spin splitting** — Splitting of an NMR signal into several lines by the spins of protons on the neighbouring carbon atom.
- **n + 1 rule** — A proton with $n$ equivalent neighbouring protons gives a signal of $n+1$ lines.
- **Integration** — The measurement of peak areas in proton NMR; the areas are in the ratio of the numbers of H atoms.
- **Deuterium exchange** — Shaking a sample with $\ce{D2O}$ so that $\ce{O-H}$ and $\ce{N-H}$ protons are replaced by D and their peaks disappear.
- **Carbon-13 NMR (CMR)** — NMR of the $\ce{^{13}C}$ nuclei (1.1% of carbon); one line per carbon environment, shifts $0$ to $220\,\mathrm{ppm}$.
- **Proton NMR (PMR)** — NMR of the $\ce{^1H}$ nuclei of a compound.
- **Upfield and downfield** — Towards the right (low $\delta$, shielded) and towards the left (high $\delta$, deshielded) of an NMR spectrum.

## Multiple choice questionsp. 291

### Qi

Spectroscopy is a technique in which matter interacts with:

- **A. Light** ← correct answer
- B. Sulphuric acid
- C. Magnetic field
- D. Plasma

**Why**

Spectroscopy studies the interaction of atoms and molecules with electromagnetic radiation, that is, light in the wide sense (radio waves, infrared, visible, ultraviolet). A magnetic field is used in NMR, but the sample absorbs radio waves, not the field itself, so (C) is not the general answer.

### Qii

Which technique is used to detect conjugation in an unsaturated hydrocarbon?

- A. NMR
- **B. UV-Visible spectroscopy** ← correct answer
- C. Mass Spectrometry
- D. IR spectroscopy

**Why**

Conjugation lowers the energy gap between the $\pi$ and $\pi^*$ orbitals, so conjugated compounds absorb UV or visible light above $200\,\mathrm{nm}$, and more conjugation gives a longer $\lambda_{\max}$. IR detects functional groups and NMR detects hydrogen and carbon environments.

**Note.** The book labels both the second and third options '(b)'; the third option (Mass Spectrometry) is option (c).

### Qiii

Coloured compounds absorb in the wavelength between:

- A. $1\,\mathrm{nm}$ to $200\,\mathrm{nm}$
- B. $200$ to $400\,\mathrm{nm}$
- C. $400$ to $600\,\mathrm{nm}$
- **D. $400$ to $800\,\mathrm{nm}$** ← correct answer

**Why**

Visible light has wavelengths from $400$ to $800\,\mathrm{nm}$ (as given in the book). A compound is coloured when it absorbs part of this range and transmits the rest. $200\text{–}400\,\mathrm{nm}$ is ultraviolet, which the eye cannot see, and (C) leaves out the orange and red part of the visible region.

### Qiv

IR Spectroscopy is used to detect:

- **A. Functional group** ← correct answer
- B. Conjugation
- C. Type of hydrogens
- D. Number of rings

**Why**

Each functional group ($\ce{O-H}$, $\ce{C=O}$, $\ce{N-H}$ ...) absorbs infrared radiation at its own characteristic wavenumber, so IR identifies functional groups. Conjugation is found by UV-visible spectroscopy, types of hydrogen by proton NMR, and the number of rings plus $\pi$ bonds from the IHD.

### Qv

Which radiations are used in NMR spectroscopy?

- A. UV
- B. Visible
- C. X-rays
- **D. Radio waves** ← correct answer

**Why**

The energy gap between the two nuclear spin states in a magnetic field is very small, and it matches the energy of radio-frequency photons (about $4$ to $900\,\mathrm{MHz}$). UV and visible light excite electrons, and X-rays remove inner electrons.

### Qvi

Which bond shows greater chemical shift in $\ce{^1H}$ NMR?

- **A. $\ce{O-H}$** ← correct answer
- B. $\ce{N-H}$
- C. $\ce{C-H}$
- D. $\ce{Si-H}$

**Why**

The chemical shift of a proton increases as the atom it is bonded to becomes more electronegative, because that atom pulls electron density away and deshields the proton. Oxygen ($3.5$) is more electronegative than N ($3.0$), C ($2.5$) and Si ($1.8$), so the $\ce{O-H}$ proton has the greatest shift. Protons on silicon are the most shielded, which is why TMS defines $\delta=0$.

## Short answer questionsp. 292

### Qi · 2026 Annual I, Set B, Q.2 (xii) OR · 3 marks

Write basic principle of IR spectroscopy.

**Solution**

**Principle:** a covalent bond behaves like a spring between two atoms and keeps vibrating (stretching and bending) at its own natural frequency, which depends on the bond strength and the masses of the atoms. When infrared radiation ($4000$ to $625\,\mathrm{cm^{-1}}$) passes through a sample, a bond **absorbs** the radiation whose frequency **matches its natural vibrational frequency**, provided the vibration changes the dipole moment of the bond.

The bond then vibrates with a larger amplitude. Polar bonds such as $\ce{C=O}$ and $\ce{O-H}$ give strong absorptions. Since each bond or functional group absorbs at a characteristic wavenumber, the pattern of absorption bands (percentage transmittance against wavenumber) identifies the functional groups present, for example $\ce{C=O}$ at about $1715\,\mathrm{cm^{-1}}$.

### Qii · 3 marks

How can you identify functional group of an organic compound by using IR spectroscopy?

**Solution**

Every functional group absorbs IR radiation in its own characteristic range of wavenumber, mostly in the functional group region ($4000$ to $1500\,\mathrm{cm^{-1}}$). The method is:

1. Record the IR spectrum and pick out the strong or broad bands.
2. Compare their wavenumbers with a table of characteristic absorptions (Table 18.1).
3. A broad band at 3200\text{–}3500\,\mathrm{cm^{-1}} shows \ce{O-H} (alcohol or phenol); a sharper band at 3300\text{–}3500 shows \ce{N-H} ; a strong sharp band at 1680\text{–}1750 shows \ce{C=O} ; 2100\text{–}2260 shows \ce{C#C} ; 1025\text{–}1060 shows the \ce{C-O} of an alcohol.
4. Note the absent bands too, and confirm the compound by matching its fingerprint region (below 1500\,\mathrm{cm^{-1}} ) with a known spectrum.

Example: ethanol shows a broad band at $3300$ ($\ce{O-H}$), bands at $2850\text{–}2960$ ($\ce{C-H}$) and a band near $1050\,\mathrm{cm^{-1}}$ ($\ce{C-O}$), so it is an alcohol.

### Qiii · 3 marks

With the help of UV-Visible spectrum of an unseen compound, how can you predict it's colour?

**Solution**

A coloured compound absorbs part of the visible light ($400\text{–}800\,\mathrm{nm}$) and transmits the rest. The colour we see is the **complementary colour** of the light absorbed, not the absorbed colour itself.

1. From the spectrum, read \lambda_{\max} , the wavelength at which absorbance is highest.
2. Find which colour of light has this wavelength (for example 500\text{–}560\,\mathrm{nm} is green).
3. Use the colour wheel or Table 18.2 to find the complementary colour; this is the colour of the compound.

Example: $\ce{[Ti(H2O)6]^3+}$ absorbs most strongly at about $520\,\mathrm{nm}$ (green and yellow light), so it appears violet (purple). If no band lies between $400$ and $800\,\mathrm{nm}$, the compound is colourless.

### Qiv · 3 marks

Draw a rough UV-Visible spectrum of a compound which is yellow in colour.

**Solution**

A compound looks yellow because it absorbs the **complementary colour**, blue (or violet-blue) light, of wavelength about $435\text{–}480\,\mathrm{nm}$, and transmits the green, yellow, orange and red light. So its spectrum has an absorption band with $\lambda_{\max}$ near $450\,\mathrm{nm}$ and low absorbance above about $500\,\mathrm{nm}$.

![One broad band in the blue region ($\lambda_{\max}\approx450\,\mathrm{nm}$). Blue light is absorbed; green, yellow, orange and red light pass through, and the compound looks yellow.](../../images-shared/chart/e3e83b0504b4e484.png) **UV-visible spectrum of a yellow compound (sketch)**

*One broad band in the blue region ($\lambda_{\max}\approx450\,\mathrm{nm}$). Blue light is absorbed; green, yellow, orange and red light pass through, and the compound looks yellow.*

On the sketch, label the axes (absorbance against wavelength in nm), mark $\lambda_{\max}\approx450\,\mathrm{nm}$ in the blue region, and show that the absorbance is small over the rest of the visible range. Examples of yellow substances are potassium chromate solution and $\beta$-carotene in dilute solution (which absorbs near $450\,\mathrm{nm}$).

### Qv · 3 marks

Explain principles of AES and AAS.

**Solution**

Both techniques depend on the fixed (quantized) energy levels of the electrons in an atom. An electron can move only between these levels, and each jump involves a photon of one exact wavelength: $\Delta E=E_2-E_1=h\nu=hc/\lambda$.

**AES (atomic emission spectroscopy):** atoms are excited by a flame, plasma, arc or spark, so their electrons move to higher levels. As the excited electrons fall back to lower levels, they **emit** light of particular wavelengths. The emitted light is dispersed, and bright lines appear on a dark background. The wavelengths identify the element and the intensity gives its amount.

**AAS (atomic absorption spectroscopy):** light is passed through free atoms in the ground state. The atoms **absorb** the wavelengths that match their energy gaps, so dark lines appear on a bright background. The amount absorbed is proportional to the concentration of the element.

### Qvi · 3 marks

How is atomic absorption spectroscopy different from atomic emission spectroscopy?

**Solution**

| Atomic absorption spectroscopy (AAS) | Atomic emission spectroscopy (AES) |
| --- | --- |
| measures the light **absorbed** by atoms | measures the light **emitted** by atoms |
| atoms are in the ground state; electrons jump up to higher levels | atoms are first excited; electrons fall from higher to lower levels |
| a lamp of the element supplies the light; the flame only makes free atoms | the flame, plasma, arc or spark itself excites the atoms; no separate lamp |
| dark lines on a bright, continuous background | bright coloured lines on a dark background |
| very sensitive; one metal at a time, e.g. traces of Pb or Hg | many elements at once, e.g. $\ce{Na}$ and $\ce{K}$ by flame photometry |

In both, the lines of one element appear at the **same wavelengths**, because the same energy gaps are involved ($\Delta E=hc/\lambda$).

### Qvii · 3 marks

What are NMR active nuclei? How can you tell about a nucleus, whether it is NMR active or not?

**Solution**

**NMR-active nuclei** are nuclei that possess **spin**: the charged nucleus spins about an axis and produces its own magnetic dipole moment, so it behaves like a tiny magnet and can interact with an external magnetic field. Examples: $\ce{^1H}$, $\ce{^{13}C}$, $\ce{^{19}F}$ and $\ce{^{31}P}$.

A nucleus is NMR-active if its nuclear spin quantum number $I$ is not zero. This is decided by the numbers of protons and neutrons:

- odd mass number: half-integer spin ( I=\tfrac12,\tfrac32\ldots ), active; e.g. \ce{^1H} , \ce{^{13}C} ;
- odd protons and odd neutrons: whole-number spin ( I=1,2\ldots ), active; e.g. \ce{^2H} , \ce{^{14}N} ;
- even protons and even neutrons: I=0 , inactive ; e.g. \ce{^{12}C} , \ce{^{16}O} .

**Note.** The book states that nuclei with odd numbers of both protons and neutrons have half-integer spin; they have whole-number spin (see the note in section 18.7).

### Qviii · 3 marks

What is the effect of external magnetic field on the spinning nuclei?

**Solution**

Without an external field, the tiny nuclear magnets point in random directions and all have the **same energy**. When an external magnetic field $B_0$ is applied, a spin-$\tfrac12$ nucleus such as $\ce{^1H}$ or $\ce{^{13}C}$ can take up only **two orientations**: aligned with the field (lower energy, $m=+\tfrac12$) or opposed to the field (higher energy, $m=-\tfrac12$).


![One energy level at zero field splits into two levels whose gap grows as the applied field increases](images/unit-18-spectroscopy-fig13.svg)

*The applied field splits one level into two spin states; the gap grows with B_0 .*


So the field splits one energy level into two. The gap $\Delta E$ is proportional to $B_0$ and lies in the radio-frequency region. Nuclei in the lower state absorb radio waves of energy $\Delta E=h\nu$ and **flip** to the higher state (resonance); this absorption is recorded as the NMR signal.

### Qix · 3 marks

Explain chemical shift.

**Solution**

The **chemical shift** $\delta$ of a nucleus is the difference between its resonance frequency and that of the reference, tetramethylsilane (TMS), expressed in parts per million (ppm) of the spectrometer's operating frequency:

> \delta=\dfrac{\nu_{\text{sample}}-\nu_{\text{TMS}}}{\nu_{\text{spectrometer}}}\times10^{6}\ \mathrm{ppm}
>

It arises from **shielding**. Electrons around a nucleus set up a small field that opposes $B_0$. A proton with high electron density around it is shielded and appears at low $\delta$ (upfield). A proton near an electronegative atom (O, Cl) or a $\ce{C=O}$ group loses electron density, is deshielded, and appears at high $\delta$ (downfield). Example: in chloroethane the $\ce{CH2}$ protons (next to Cl) appear at $3.5\,\mathrm{ppm}$ and the $\ce{CH3}$ protons at $1.5\,\mathrm{ppm}$. TMS is at $\delta=0$.

### Qx · 3 marks

Why do the peaks in NMR spectrum split into doublet, triplets or quartets etc?

**Solution**

Splitting is caused by **spin-spin coupling**. Each proton on the **neighbouring carbon atom** is itself a tiny magnet that can be aligned with or against the applied field. These neighbouring spins slightly increase or decrease the field felt by the proton being observed, and each possible arrangement gives a slightly different resonance frequency. So the signal splits into several lines.

By the **$n+1$ rule**, a proton with $n$ equivalent neighbouring protons gives $n+1$ lines: $n=0$ singlet, $n=1$ doublet ($1:1$), $n=2$ triplet ($1:2:1$), $n=3$ quartet ($1:3:3:1$).


![Stick patterns of a singlet, doublet, triplet and quartet with their intensity ratios](images/unit-18-spectroscopy-fig14.svg)

*Multiplicity from the n+1 rule.*


Example: in chloroethane the $\ce{CH2}$ signal is a quartet (3 H on the neighbouring $\ce{CH3}$) and the $\ce{CH3}$ signal is a triplet (2 H on the $\ce{CH2}$). Equivalent protons do not split each other.

### Qxi · 3 marks

What is deuterium exchange method and what is it's use?

**Solution**

**Deuterium exchange** is the method in which an NMR sample containing $\ce{O-H}$ or $\ce{N-H}$ protons is shaken with a few drops of deuterium oxide, $\ce{D2O}$. These acidic protons exchange with deuterium atoms:

> \ce{R-OH + D2O <=> R-OD + HOD}
>

Deuterium gives no signal in the proton NMR spectrum, so when the spectrum is recorded again the $\ce{O-H}$ (or $\ce{N-H}$) peak **disappears**. $\ce{C-H}$ protons do not exchange, so their peaks stay.

**Use:** it identifies which peak belongs to an $\ce{O-H}$ or $\ce{N-H}$ proton, whose position otherwise varies with concentration and hydrogen bonding. It confirms the presence of alcohols, phenols, acids and amines. For example, the $\ce{OH}$ singlet of ethanol vanishes after the $\ce{D2O}$ shake.

### Qxii · 3 marks

Why does acetone give a single peak in proton-NMR and two peaks in $\ce{^{13}C}$-NMR? Explain with reason.

**Solution**

![acetone (propanone)](../../images-shared/mol/a2fe2176eec19e60.png)

*acetone (propanone)*

**Proton NMR, one peak:** acetone, $\ce{CH3COCH3}$, is symmetrical about the $\ce{C=O}$ group. Both $\ce{CH3}$ groups are joined to the same carbonyl carbon, so all six hydrogen atoms are in the **same environment** and give one signal (area 6H) at about $\delta=2.2\,\mathrm{ppm}$. The neighbouring carbonyl carbon carries no hydrogen ($n=0$), so the peak is not split: it is a singlet.

**$\ce{^{13}C}$ NMR, two peaks:** acetone has two kinds of carbon. The two methyl carbons are equivalent and give one peak at $30.8\,\mathrm{ppm}$. The carbonyl carbon is different: it is double-bonded to the electronegative oxygen, strongly deshielded, and gives a second peak at $206.6\,\mathrm{ppm}$. The $\ce{C=O}$ carbon has no hydrogen, so it gives no proton signal, but it does give a carbon signal.

### Qxiii · 2026 Annual I, Set D, Q.6 OR (a) · 3 marks

What is TMS? Tell its significance?

**Solution**

**TMS** is tetramethylsilane, $\ce{Si(CH3)4}$, a tetrahedral molecule with four methyl groups on a silicon atom. A small amount is added to NMR samples as the **reference (standard)** of chemical shift; its signal is taken as $\delta=0\,\mathrm{ppm}$.

![tetramethylsilane](../../images-shared/mol/a7efa64ab2b7d4e0.png)

*tetramethylsilane*

- All 12 protons (and all 4 carbons) are chemically equivalent, so TMS gives one sharp singlet , and a strong one even in small amounts.
- Silicon is less electronegative than carbon, so the TMS protons are highly shielded ; its peak lies upfield of almost all organic peaks and does not overlap them.
- It is inert , soluble in organic solvents and volatile (b.p. about 27^\circ\mathrm{C} ), so it can be removed to recover the sample.
- It is used as the zero for both \ce{^1H} and \ce{^{13}C} NMR.

### Qxiv · 2026 Annual I, Set B, Q.2 (xiii) · 2026 Annual I, Set D, Q.6 OR (b) · 3 marks

Why deuterated solvents are used in proton NMR spectroscopy?

**Solution**

NMR samples are run as solutions, and the solvent is present in far larger amount than the sample. If the solvent contained ordinary hydrogen ($\ce{^1H}$), its protons would give a very large peak that would **swamp (hide) the small peaks** of the sample.

In a deuterated solvent, such as $\ce{CDCl3}$ (deuterochloroform), $\ce{D2O}$ or $\ce{(CD3)2CO}$, the hydrogen atoms are replaced by deuterium ($\ce{^2H}$). Deuterium resonates at a very different frequency from $\ce{^1H}$, so it gives **no signal** in the proton spectrum and does not interfere with the analysis.

At the same time a deuterated solvent has almost the same chemical properties as the ordinary solvent, so it dissolves the sample equally well. Solvents with no hydrogen at all, such as $\ce{CCl4}$ and $\ce{CS2}$, can be used for the same reason.

## Long answer questionsp. 292

### Qi · 8 marks

Write the details of IR spectroscopy including its principle, spectrum and uses.

**Solution**

##### Introduction

**Infrared (IR) spectroscopy** studies the interaction of infrared radiation with molecules. Its typical range is $4000$ to $625\,\mathrm{cm^{-1}}$ (wavelength $2.5$ to $16\,\mu\mathrm{m}$). Positions are given as wavenumber, $\bar{\nu}=1/\lambda$ in $\mathrm{cm^{-1}}$. It is mainly used to find the **functional groups** in organic compounds, and it is fast, sensitive and gives good resolution.

##### Principle

1. A covalent bond is like a spring joining two atoms. It is always vibrating: stretching (bond length changes) and bending (bond angle changes).
2. Each bond has a natural vibrational frequency that depends on the bond strength and the masses of the atoms. Bonds to H absorb at high wavenumber, and stronger bonds (e.g. \ce{C#C} over \ce{C=C} ) absorb at higher wavenumber.
3. When IR radiation of exactly the natural frequency falls on the bond, it is absorbed , and the bond vibrates with a larger amplitude.
4. Only vibrations that change the dipole moment absorb. Polar bonds such as \ce{C=O} and \ce{O-H} give strong bands.

##### Instrument


![Block diagram: IR source, monochromator, sample chamber, detector and data system](images/unit-18-spectroscopy-fig15.svg)

*An IR spectrophotometer: a heated rod gives IR, a monochromator selects the wavenumber, the sample (e.g. between NaCl plates) absorbs, the detector measures the light left, and a computer plots the spectrum.*


##### The IR spectrum

The spectrum is a plot of **percentage transmittance** against wavenumber, with wavenumber decreasing from $4000$ on the left. Absorption appears as a downward dip (band) from the $100\%$ line. It has two regions: the **functional group region** ($4000$ to $1500\,\mathrm{cm^{-1}}$), where each group absorbs at a predictable place, and the **fingerprint region** (below $1500\,\mathrm{cm^{-1}}$), whose complex pattern is unique to each compound.

![Liquid ethanol: broad $\ce{O-H}$ band near $3300\,\mathrm{cm^{-1}}$ (hydrogen bonded), $\ce{C-H}$ stretches at $2850\text{–}2980\,\mathrm{cm^{-1}}$ and a strong $\ce{C-O}$ band near $1050\,\mathrm{cm^{-1}}$ (redrawn and simplified).](../../images-shared/chart/57b176c76d05b086.png) **IR spectrum of ethanol (liquid film)**

*Liquid ethanol: broad $\ce{O-H}$ band near $3300\,\mathrm{cm^{-1}}$ (hydrogen bonded), $\ce{C-H}$ stretches at $2850\text{–}2980\,\mathrm{cm^{-1}}$ and a strong $\ce{C-O}$ band near $1050\,\mathrm{cm^{-1}}$ (redrawn and simplified).*

**Some characteristic IR absorptions.**

| Bond | Wavenumber / \mathrm{cm^{-1}} | Appearance |
| --- | --- | --- |
| $\ce{O-H}$ (alcohol, phenol) | 3200–3500 | broad, strong |
| $\ce{N-H}$ (amine) | 3300–3500 | medium |
| alkyl $\ce{C-H}$ | 2853–2962 | medium to strong |
| $\ce{C#C}$ | 2100–2260 | variable |
| $\ce{C=O}$ | 1680–1750 | strong, sharp |
| $\ce{C=C}$ (alkene) | 1620–1680 | variable |
| $\ce{C-O}$ (alcohol) | 1025–1060 | strong |

Reading the ethanol spectrum: the broad band at $3300$ is a hydrogen-bonded $\ce{O-H}$, the bands at $2850\text{–}2960$ are $\ce{C-H}$, and the band near $1050\,\mathrm{cm^{-1}}$ is $\ce{C-O}$; there is no $\ce{C=O}$ band near $1700$. So ethanol is an alcohol.

##### Uses

- Identifying the functional groups of an unknown compound.
- Confirming the identity of a compound by matching its fingerprint region with a known spectrum.
- Checking purity: an \ce{O-H} band in a ketone shows water or alcohol as impurity.
- Following reactions, e.g. oxidation of ethanol to ethanal (the \ce{O-H} band disappears and a \ce{C=O} band appears).
- Breathalysers (ethanol in breath) and monitoring of \ce{CO2} and other gases in air.

### Qii · 8 marks

Explain the uses of UV-visible spectroscopy.

**Solution**

##### Introduction

**UV-visible spectroscopy** measures the absorption of ultraviolet ($200\text{–}400\,\mathrm{nm}$) and visible ($400\text{–}800\,\mathrm{nm}$) light by a compound. The light excites electrons from filled orbitals ($\sigma$, $\pi$, $n$) to empty antibonding orbitals ($\sigma^*$, $\pi^*$). The spectrum is a plot of absorbance against wavelength, and the wavelength of greatest absorption is $\lambda_{\max}$. The energy gap and wavelength are linked by $\Delta E=hc/\lambda$.

##### 1. Detecting conjugation and unsaturation

Alkanes and compounds with one isolated $\ce{C=C}$ absorb below $200\,\mathrm{nm}$ and show no band in the normal range. Conjugated double bonds, aromatic rings and $\ce{C=O}$ groups absorb above $200\,\mathrm{nm}$ ($\pi\to\pi^*$ and $n\to\pi^*$). The more conjugated double bonds, the smaller the HOMO–LUMO gap and the longer $\lambda_{\max}$: ethene $171$, buta-1,3-diene $217$, hexa-1,3,5-triene $258\,\mathrm{nm}$. So $\lambda_{\max}$ tells us the extent of conjugation.

![Each extra conjugated $\ce{C=C}$ moves $\lambda_{\max}$ to a longer wavelength: ethene ($1$), buta-1,3-diene ($2$), hexa-1,3,5-triene ($3$), octa-1,3,5,7-tetraene ($4$). With $11$ conjugated double bonds, $\beta$-carotene absorbs visible light and is orange.](../../images-shared/chart/ccdb9fba79e3800c.png) **$\lambda_{\max}$ and conjugation**

*Each extra conjugated $\ce{C=C}$ moves $\lambda_{\max}$ to a longer wavelength: ethene ($1$), buta-1,3-diene ($2$), hexa-1,3,5-triene ($3$), octa-1,3,5,7-tetraene ($4$). With $11$ conjugated double bonds, $\beta$-carotene absorbs visible light and is orange.*

##### 2. Predicting and explaining colour

A compound that absorbs in the visible region shows the complementary colour of the light absorbed. For example, $\ce{[Ti(H2O)6]^3+}$ absorbs green light ($\lambda_{\max}\approx520\,\mathrm{nm}$) and looks violet; $\beta$-carotene (11 conjugated $\ce{C=C}$) absorbs blue light and looks orange. This is used to study transition metal complexes, dyes and pigments.

##### 3. Finding the concentration of a solution

Absorbance is directly proportional to concentration (Beer–Lambert law, $A=\varepsilon cl$). The absorbances of standard solutions are plotted against concentration to give a straight-line standard curve, and the concentration of an unknown is read from it. Examples: iron or nitrate in water, proteins at $280\,\mathrm{nm}$ and DNA at $260\,\mathrm{nm}$.

##### 4. Other uses

- Reaction rates: the change of absorbance with time follows a coloured reactant or product.
- Purity: a trace of benzene in ethanol shows up as a band near 254\,\mathrm{nm} .
- Identification: \lambda_{\max} values are compared with those of known compounds.
- Material science and biochemistry: sunscreens, semiconductors, enzymes and drugs are studied by their UV absorption.

### Qiii · 8 marks

Nuclear magnetic resonance is a powerful tool for the elucidation of structures of organic compounds. Defend the statement.

**Solution**

##### Principle

Nuclei with spin, such as $\ce{^1H}$ and $\ce{^{13}C}$, behave like tiny magnets. In a strong magnetic field they take up two spin states of slightly different energy. Radio waves of the right frequency are absorbed and flip the nuclei to the higher state (resonance). The exact frequency depends on the **chemical environment** of each nucleus, so every different kind of H or C atom gives its own signal. This is why NMR spectra are highly characteristic of individual compounds.

##### Information from a proton NMR spectrum

1. Number of signals = number of different hydrogen environments. Propanone gives 1 signal, ethanol gives 3.
2. Chemical shift \delta = type of environment: \ce{CH3} near 0.9 , \ce{CH2} next to O near 3.7 , aromatic H near 7.2 , aldehyde H near 9.8\,\mathrm{ppm} .
3. Peak areas (integration) = ratio of the numbers of H atoms, e.g. 3:2:1 in ethanol.
4. Splitting ( n+1 rule) = number of H atoms on the neighbouring carbon, which shows how the groups are joined; an ethyl group gives a triplet and a quartet.
5. ** \ce{D2O} exchange** identifies \ce{O-H} and \ce{N-H} protons.

![Ethanol, $\ce{CH3CH2OH}$: three signals with areas $3:2:1$. The $\ce{OH}$ position varies (about $2$ to $5\,\mathrm{ppm}$) with concentration.](../../images-shared/chart/8b88b8c4ef79e8f3.png) **$\ce{^1H}$ NMR of ethanol**

*Ethanol, $\ce{CH3CH2OH}$: three signals with areas $3:2:1$. The $\ce{OH}$ position varies (about $2$ to $5\,\mathrm{ppm}$) with concentration.*

##### Information from a 13C NMR spectrum

Each different carbon environment gives one line, so the number of peaks gives the number of kinds of carbon and shows the symmetry of the carbon skeleton. The shift shows the type of carbon: alkyl $8\text{–}55$, $\ce{C-O}$ $40\text{–}80$, $\ce{C=C}$ and aromatic $100\text{–}170$, $\ce{C=O}$ $155\text{–}220\,\mathrm{ppm}$. Carbons with no hydrogen, such as $\ce{C=O}$, are also seen.

##### Example: telling isomers apart

Ethanol and dimethyl ether are both $\ce{C2H6O}$. Ethanol gives three proton signals (triplet 3H, quartet 2H, OH singlet 1H) and two $\ce{^{13}C}$ peaks ($18$ and $58\,\mathrm{ppm}$). Dimethyl ether gives one proton singlet (6H, $3.3\,\mathrm{ppm}$) and one $\ce{^{13}C}$ peak. Similarly, the NMR spectrum of $\ce{C4H10O}$ with only a triplet and a quartet proves the structure $\ce{CH3CH2OCH2CH3}$.

##### Conclusion

No other single technique shows the number, type, ratio and connection of the atoms in this way. It needs only a few milligrams of sample, does not destroy it, and the same principle is used in MRI scanners in medicine. Combined with IR and mass spectrometry, NMR usually fixes a structure without doubt, so the statement is justified.

### Qiv · 6 marks

How is PMR different from CMR?

**Solution**

**PMR** (proton magnetic resonance, $\ce{^1H}$ NMR) studies the hydrogen-1 nuclei of a compound. **CMR** (carbon-13 magnetic resonance, $\ce{^{13}C}$ NMR) studies its carbon-13 nuclei. Both use the same principle: nuclei with spin $\tfrac12$ in a magnetic field absorb radio waves, and TMS is the reference ($\delta=0$). They differ as follows.

| Feature | PMR | CMR |
| --- | --- | --- |
| Nucleus observed | $\ce{^1H}$ | $\ce{^{13}C}$ |
| Natural abundance | $99.98\%$ of hydrogen | only $1.1\%$ of carbon |
| Signal strength | strong; recorded quickly | weak; many scans are added by computer |
| Range of $\delta$ | about $0$ to $12\,\mathrm{ppm}$ | about $0$ to $220\,\mathrm{ppm}$ |
| Splitting | signals split by neighbouring H ($n+1$ rule) | normally one single line for each carbon environment |
| Peak areas | proportional to the number of H atoms | not proportional to the number of C atoms |
| What it shows | number, type and ratio of H environments and their neighbours | number and type of C environments; the carbon skeleton, including C with no H |
| $\ce{D2O}$ exchange | used to find $\ce{O-H}$ and $\ce{N-H}$ | not used |

##### Why the shift ranges differ

A hydrogen atom has only one electron, so its surroundings change its shielding only a little. A carbon nucleus has more electrons, including $p$ electrons, and is bonded directly to its neighbours; electronegative atoms and double bonds change its electron density much more, so $\ce{^{13}C}$ shifts spread over a much wider range.

##### Example: propanone and ethanol

Propanone gives one PMR peak (a singlet, 6H, $2.2\,\mathrm{ppm}$) but two CMR peaks ($30.8$ for the two $\ce{CH3}$ carbons and $206.6\,\mathrm{ppm}$ for $\ce{C=O}$). Ethanol gives three PMR signals (triplet, quartet, singlet) but two CMR peaks ($18$ and $58\,\mathrm{ppm}$).

![Propanone (after Fig 18.11): three carbon atoms but only two peaks, the two equivalent $\ce{CH3}$ carbons at $30.8\,\mathrm{ppm}$ and the $\ce{C=O}$ carbon at $206.6\,\mathrm{ppm}$.](../../images-shared/chart/142b1e43f126f752.png) **$\ce{^{13}C}$ NMR of propanone**

*Propanone (after Fig 18.11): three carbon atoms but only two peaks, the two equivalent $\ce{CH3}$ carbons at $30.8\,\mathrm{ppm}$ and the $\ce{C=O}$ carbon at $206.6\,\mathrm{ppm}$.*

So PMR shows how the hydrogen atoms are arranged and connected, while CMR shows the carbon framework; the two are used together.

## Projectp. 292

### QProject · 6 marks

Draw approximate proton NMR spectrum and $\ce{^{13}C}$-NMR spectrum of 3-pentanone.

**Solution**

![pentan-3-one](../../images-shared/mol/ed3751f9cb43640c.png)

*pentan-3-one*

##### Symmetry

Pentan-3-one, $\ce{CH3CH2COCH2CH3}$, is symmetrical about the $\ce{C=O}$ group, so its two ethyl groups are equivalent. It has two hydrogen environments ($\ce{CH3}$ and $\ce{CH2}$) and three carbon environments ($\ce{CH3}$, $\ce{CH2}$, $\ce{C=O}$).

##### Proton NMR

- \ce{CH3} protons (6H): 2 H on the neighbouring \ce{CH2} , so a triplet ; far from \ce{C=O} , so \delta\approx1.1\,\mathrm{ppm} .
- \ce{CH2} protons (4H): 3 H on the neighbouring \ce{CH3} , so a quartet ; next to \ce{C=O} , so deshielded, \delta\approx2.4\,\mathrm{ppm} .
- Area ratio \ce{CH2}:\ce{CH3}=4:6=2:3 .

![Pentan-3-one: two signals, a quartet at $\delta\approx2.4$ ($\ce{CH2}$ next to $\ce{C=O}$) and a triplet at $\delta\approx1.1$ ($\ce{CH3}$), area ratio $4:6=2:3$.](../../images-shared/chart/c2b2daba7da3850b.png) **$\ce{^1H}$ NMR of pentan-3-one (sketch)**

*Pentan-3-one: two signals, a quartet at $\delta\approx2.4$ ($\ce{CH2}$ next to $\ce{C=O}$) and a triplet at $\delta\approx1.1$ ($\ce{CH3}$), area ratio $4:6=2:3$.*

##### Carbon-13 NMR

- \ce{CH3} carbons: about 8\,\mathrm{ppm} (range 8\text{–}30 ).
- \ce{CH2} carbons next to \ce{C=O} : about 35\,\mathrm{ppm} .
- \ce{C=O} carbon: about 211\,\mathrm{ppm} (ketone range 190\text{–}220 ).

![Pentan-3-one: three carbon environments, $\ce{C=O}$ (about $211$), $\ce{CH2}$ (about $35$) and $\ce{CH3}$ (about $8\,\mathrm{ppm}$).](../../images-shared/chart/747d9f6aea8b5cee.png) **$\ce{^{13}C}$ NMR of pentan-3-one (sketch)**

*Pentan-3-one: three carbon environments, $\ce{C=O}$ (about $211$), $\ce{CH2}$ (about $35$) and $\ce{CH3}$ (about $8\,\mathrm{ppm}$).*

## FBISE 2026 questions

Questions from the FBISE HSSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### 2026 Annual I, Set B, MCQ 15 · 1 mark

Which compound will show **maximum absorption** in UV/visible region?

- A. Ethene
- B. 1,3-Butadiene
- C. Propene
- **D. 1,3,5-Hexatriene** ← correct answer

**Why**

The absorption moves to longer wavelength and becomes more intense as conjugation increases. Hexa-1,3,5-triene has three conjugated $\ce{C=C}$ bonds ($\lambda_{\max}\approx258\,\mathrm{nm}$), buta-1,3-diene has two ($217\,\mathrm{nm}$), and ethene and propene have one isolated $\ce{C=C}$ each (below $200\,\mathrm{nm}$, so no absorption in the normal UV-visible range).

### 2026 Annual I, Set B, MCQ 16 · 1 mark

Propanone ($\ce{CH3-CO-CH3}$) gives how many $\ce{^{13}C}$ NMR signals?

- A. 4
- B. 3
- **C. 2** ← correct answer
- D. 1

**Why**

The two $\ce{CH3}$ carbons are equivalent (the molecule is symmetrical about $\ce{C=O}$) and give one signal at $30.8\,\mathrm{ppm}$; the carbonyl carbon gives the second at $206.6\,\mathrm{ppm}$. Three carbon atoms, but only two environments.

### 2026 Annual I, Set B, Q.2 (xii) OR · 2+1 = 3 marks

Write principle of IR spectroscopy. Enlist any one application of IR spectroscopy.

**Solution**

##### Principle (2 marks)

A covalent bond behaves like a spring and vibrates (stretches and bends) at a natural frequency that depends on the bond strength and the masses of the bonded atoms. When infrared radiation ($4000$ to $625\,\mathrm{cm^{-1}}$) passes through a sample, each bond absorbs the radiation whose frequency matches its natural vibrational frequency, if the vibration changes its dipole moment. The bond then vibrates with a larger amplitude. Each functional group absorbs at a characteristic wavenumber (for example $\ce{C=O}$ near $1715\,\mathrm{cm^{-1}}$, $\ce{O-H}$ at $3200\text{–}3500\,\mathrm{cm^{-1}}$), so the spectrum of % transmittance against wavenumber reveals the functional groups.

##### One application (1 mark)

Identification of the functional groups in an unknown organic compound, for example a broad band at $3300\,\mathrm{cm^{-1}}$ shows an alcohol $\ce{O-H}$ group. (Other acceptable answers: checking purity, following a reaction such as the oxidation of ethanol, confirming identity from the fingerprint region, breathalysers.)

### 2026 Annual I, Set B, Q.2 (xiii) · 3 marks

Why deuterated solvents are required in NMR spectroscopy.

**Solution**

An NMR sample is dissolved in a solvent, and the solvent molecules greatly outnumber the sample molecules. A solvent with ordinary hydrogen ($\ce{^1H}$) would give a huge signal that would **swamp** the small signals of the sample and hide them.

In deuterated solvents, such as $\ce{CDCl3}$, $\ce{D2O}$ and $\ce{(CD3)2CO}$, hydrogen is replaced by deuterium ($\ce{^2H}$ or D). Deuterium absorbs at a very different frequency from $\ce{^1H}$, so the solvent gives **no peak** in the proton spectrum and does not interfere with the analysis.

Deuterated solvents have almost the same chemical properties as the normal solvents, so they dissolve the sample in the same way. (Solvents without hydrogen, such as $\ce{CCl4}$, serve the same purpose.)

### 2026 Annual I, Set D, MCQ 17 · 1 mark

($\ce{CH3CH2OH}$) has ______ different carbon environments in its $\ce{^{13}C}$ NMR spectrum.

- A. 3
- **B. 2** ← correct answer
- C. 1
- D. 4

**Why**

Ethanol has two carbon atoms in different environments: C1 bonded to O ($58\,\mathrm{ppm}$) and the $\ce{CH3}$ carbon ($18\,\mathrm{ppm}$). So there are 2 environments and 2 peaks.

### 2026 Annual I, Set D, Q.2 (xii) OR · 1x3 = 3 marks

Identify the functional groups (type of bond) corresponding to the following IR absorption bands: $3300\text{–}3500\,\mathrm{cm^{-1}}$, $1700\text{–}1725\,\mathrm{cm^{-1}}$, and $1050\text{–}1150\,\mathrm{cm^{-1}}$.

**Solution**

| Band / \mathrm{cm^{-1}} | Bond (functional group) | Reason |
| --- | --- | --- |
| 3300–3500 | $\ce{O-H}$ stretch of an alcohol or phenol (or $\ce{N-H}$ of an amine) | bonds to light H atoms absorb at high wavenumber; the $\ce{O-H}$ band is broad because of hydrogen bonding, the $\ce{N-H}$ band is sharper |
| 1700–1725 | $\ce{C=O}$ stretch of a carbonyl group (aldehyde, ketone or carboxylic acid) | strong, sharp band; e.g. propanone at $1715$ |
| 1050–1150 | $\ce{C-O}$ stretch (alcohol, ether or ester) | single bond to O; e.g. ethanol near $1050$ |

One mark for each correct bond. Together, these three bands are typical of compounds such as ethanol ($\ce{O-H}$ and $\ce{C-O}$) and propanone ($\ce{C=O}$), the examples of the book (Figs 18.2 and 18.3).

### 2026 Annual I, Set D, Q.2 (xiii) · 1+2 = 3 marks

How many peaks are expected in the $\ce{^1H}$-NMR spectrum of dimethyl ether? Justify your answer.

**Solution**

##### Number of peaks (1 mark)

**One peak** (a singlet), at about $\delta=3.3\,\mathrm{ppm}$, with an area corresponding to 6 H.

##### Justification (2 marks)

![dimethyl ether](../../images-shared/mol/bdfa23441ff28040.png)

*dimethyl ether*

Dimethyl ether, $\ce{CH3-O-CH3}$, is symmetrical about the oxygen atom. Both $\ce{CH3}$ groups are bonded to the same O atom, so all six hydrogen atoms are **chemically equivalent** (one environment), and equivalent protons give one signal. The atom next to each $\ce{CH3}$ is oxygen, which carries no hydrogen ($n=0$), so by the $n+1$ rule the peak is not split. Because the $\ce{CH3}$ groups are bonded to electronegative oxygen, they are deshielded and appear downfield at about $3.3\,\mathrm{ppm}$.

![Dimethyl ether gives a single peak at $\delta\approx3.3\,\mathrm{ppm}$.](../../images-shared/chart/19c5738cb38ac6b3.png) **$\ce{^1H}$ NMR of dimethyl ether (sketch)**

*Dimethyl ether gives a single peak at $\delta\approx3.3\,\mathrm{ppm}$.*

### 2026 Annual I, Set D, Q.6 OR · 3+3 = 6 marks

A student records a $\ce{^1H}$ NMR spectrum using tetramethylsilane (TMS) as a reference. (a) Why TMS is used as a standard for chemical shift measurements? Explain. (b) Why deuterated solvents are required in NMR spectroscopy? Explain.

**Solution**

##### (a) TMS as the standard (3 marks)

Tetramethylsilane, $\ce{Si(CH3)4}$, is added in small amount, and its signal is taken as $\delta=0\,\mathrm{ppm}$. Chemical shifts of all other protons are measured from it: $\delta=\dfrac{\nu_{\text{sample}}-\nu_{\text{TMS}}}{\nu_{\text{spectrometer}}}\times10^{6}$. It is chosen because:

![TMS](../../images-shared/mol/a7efa64ab2b7d4e0.png)

*TMS*

- One sharp signal: the molecule is tetrahedral and symmetrical, so all 12 protons are equivalent and give a single strong singlet; only a little TMS is needed.
- Highly shielded: silicon (electronegativity 1.8 ) is less electronegative than carbon ( 2.5 ), so electron density is pushed onto the methyl groups. The TMS protons are more shielded than those of almost all organic compounds, so its peak lies upfield, at one end of the spectrum, and does not overlap the sample peaks.
- Inert, soluble and volatile: it does not react with the sample, dissolves in most organic solvents, and boils at about 27^\circ\mathrm{C} , so it is easily removed to recover the sample.
- It serves as the reference for both \ce{^1H} and \ce{^{13}C} NMR.

##### (b) Deuterated solvents (3 marks)

The sample is dissolved in a solvent that is present in much greater amount than the sample. If the solvent contained ordinary $\ce{^1H}$ atoms, its very large peak would swamp and hide the small peaks of the sample.

In deuterated solvents, such as $\ce{CDCl3}$, $\ce{D2O}$ and $\ce{(CD3)2CO}$, the hydrogen atoms are replaced by deuterium. Deuterium resonates at a very different frequency from $\ce{^1H}$, so the solvent gives **no signal** in the proton spectrum and does not interfere. Chemically, the deuterated solvent behaves like the ordinary solvent and dissolves the sample equally well. (A small peak at $7.26\,\mathrm{ppm}$ from traces of $\ce{CHCl3}$ in $\ce{CDCl3}$ is ignored.)

**Note.** Part (a) is book short question xiii and part (b) is book short question xiv.

### 2026 Annual I, Old syllabus (Curriculum 2006), Q.2 (xiv) OR, old syllabus · 3 marks

Compare the UV absorption of cyclohexene and 1,3-butadiene and explain the difference in terms of conjugation. (Exact range of UV radiations is not required.)

**Solution**

![cyclohexene](../../images-shared/mol/36a45fa1e351df1b.png)

*cyclohexene*

![buta-1,3-diene](../../images-shared/mol/df1f2b70877b2b01.png)

*buta-1,3-diene*

**Comparison:** cyclohexene has one **isolated** $\ce{C=C}$ bond. Its $\pi\to\pi^*$ absorption lies at about $182\,\mathrm{nm}$, below $200\,\mathrm{nm}$, so it shows practically no absorption in the normal UV region. Buta-1,3-diene has two **conjugated** $\ce{C=C}$ bonds ($\ce{C=C-C=C}$) and absorbs at a longer wavelength, $\lambda_{\max}=217\,\mathrm{nm}$, with a more intense band.

**Explanation:** in buta-1,3-diene the p orbitals of the two double bonds overlap side by side, so the $\pi$ electrons are delocalised over four carbon atoms. This raises the highest filled $\pi$ orbital and lowers the lowest empty $\pi^*$ orbital, so the energy gap $\Delta E$ becomes smaller. Since $\lambda=hc/\Delta E$, a smaller gap means that light of **longer wavelength** (lower energy) is absorbed. Cyclohexene has no conjugation, so its gap is larger and it absorbs at a shorter wavelength.


![Two pairs of pi and pi star levels; the gap for buta-1,3-diene is smaller than for cyclohexene](images/unit-18-spectroscopy-fig16.svg)

*Conjugation narrows the \pi\to\pi^* gap, so buta-1,3-diene absorbs a longer wavelength.*


## Exam focus

1. Write the principle of IR spectroscopy and one application. (short) Asked in 2026 (Set B Q.2 (xii) OR) and the basis of long question i. Go to answer
2. Identify the bonds for IR bands at $3300\text{–}3500$, $1700\text{–}1725$ and $1050\text{–}1150\,\mathrm{cm^{-1}}$. (short) Asked in 2026 (Set D); needs Table 18.1 learnt by heart. Go to answer
3. Why are deuterated solvents used in NMR? What is TMS and why is it the standard? (long) Asked three times in 2026 (Set B Q.2 (xiii), Set D Q.6 OR a and b). Go to answer
4. Predict the number of $\ce{^1H}$ and $\ce{^{13}C}$ NMR peaks of simple molecules (acetone, ethanol, dimethyl ether). (short) Three 2026 MCQs and a 3-mark question (dimethyl ether) test peak counting. Go to answer
5. Compare the UV absorption of cyclohexene and buta-1,3-diene; which compound absorbs at the longest wavelength? (short) Conjugation was asked in the old-syllabus paper and in Set B MCQ 15. Go to answer
6. Calculate the index of hydrogen deficiency from a molecular formula. (numerical) An SLO of the unit; also the first step of every structure-deduction question. Go to answer
7. Explain chemical shift, shielding and the n+1 splitting rule. (short) Book short questions ix and x; needed to explain any NMR spectrum. Go to answer
8. What is the deuterium exchange method and its use? (short) Book short question xi; a standard 3-mark question. Go to answer
9. Predict the colour of a compound from its UV-visible spectrum. (short) SLO of the unit; book short questions iii and iv. Go to answer
10. Principles of AES and AAS and the differences between them. (short) Book short questions v and vi. Go to answer
11. How is PMR different from CMR? NMR as a tool for structure elucidation. (long) Book long questions iii and iv, likely Section C questions. Go to answer

