# Mathematics, Class 10 — Chords and arcs of a circle

*Class 10 Mathematics, unit 9, book pages 196–214*


Part of **[Mathematics, Class 10](https://fbisefold.vercel.app/maths-10)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/maths-10/unit-9-chords-and-arcs-of-a-circle>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

A chord joins two points of a circle and an arc is a part of the circle. This unit proves how chords relate to the centre (a unique circle through three points, the perpendicular from the centre bisects a chord, equal chords are equidistant from the centre) and how equal arcs, equal chords and equal angles at the centre go together. It then measures arcs, chords, perimeters of semicircles and segments, and areas of sectors, and uses them for real problems such as windows, bridges, decorations and roller-coaster tracks.

### Learning outcomes (10)

- One and only one circle can pass through three non-collinear points.
- A straight line drawn from the centre of a circle to bisect the chord is perpendicular to the chord.
- Perpendicular drawn from the centre of a circle on a chord bisects it.
- Two congruent chords of a circle are equidistant from the centre.
- Two chords of a circle equidistant from the centre are congruent.
- If two arcs of a circle (or of congruent circles) are congruent, then the corresponding chords are equal.
- If two chords of a circle (or of congruent circles) are equal, then their corresponding arcs (minor, major or semicircle) are congruent.
- Equal chords of a circle (or of congruent circles) subtend equal angles at the centre (at the corresponding centres).
- If the angles subtended by two chords of a circle (or congruent circles) at the centre (corresponding circles) are equal, the chords are equal.
- Apply concepts of chords and arcs to real life word problems such as decorative features, rainbow, bridges and roller coaster track.

## 9.1 Chords of a circle and Theorem 9.1

Circle theorems are statements in geometry that give important results about circles. They are used to solve many geometry questions and have useful applications in design and engineering. The theorems show relationships between the angles and lengths in a circle. Together with the angle properties you already know, they let you find missing angles and lengths without a protractor.

### Chord of a circle

- **Chord** — A line segment joining two points of a circle is called a **chord** of that circle.

A chord that passes through the centre is a **diameter**, the longest chord of the circle. Every other chord is shorter than the diameter and leaves the centre to one side.

### Theorem 9.1: circle through three points

> **Remember**
> Theorem 9.1.
>
> One and only one circle can pass through three non-collinear points.
>

Three points are **non-collinear** when they do not lie on one straight line. Joining them gives a triangle.

#### Class activity

1. Take three non-collinear points A , B and C on a sheet of paper and join them to obtain a triangle.
2. Draw the right bisectors (perpendicular bisectors) of the sides. They meet at only one point P (say).
3. With centre P and radius PA draw a circle. Notice that the circle passes through B and C as well.

### Derivation Proof of Theorem 9.1

**Aim.** Show that exactly one circle passes through three given non-collinear points A, B, C.


![A circle through three points A, B and C on its circumference. The dashed right bisectors of AB and BC cross at the centre P, with right angle marks at the midpoints of the chords.](images/unit-9-chords-and-arcs-of-a-circle-fig01.svg)

*Figure 9.1: the right bisectors of A B and B C meet at P . The circle with centre P and radius P A passes through A , B and C .*


1. Join AB and BC. Draw the right bisector of AB and the right bisector of BC. Every point on the right bisector of a segment is at the same distance from its two end points.
2. The two right bisectors are not parallel. If they were, AB and BC (which are perpendicular to them) would be parallel, and since they share the point B they would be the same line. Then A, B, C would be collinear, which is not allowed. So the bisectors meet at one point, say P.
3. P lies on the right bisector of AB, and P lies on the right bisector of BC. PA = PB and PB = PC ⇒ PA = PB = PC
4. So the circle with centre P and radius PA passes through A, B and C. At least one circle exists.
5. Suppose any circle passes through A, B, C. Its centre is the same distance from A and B, so it lies on the right bisector of AB. In the same way it lies on the right bisector of BC. The only point on both is P, so the centre is P and the radius is PA. There is no second circle.

Result

Exactly one circle passes through three non-collinear points

The point where the right bisectors of the sides of a triangle meet is the centre of the circle through its vertices. This is the idea behind finding the centre of a circle when only an arc is given.

#### Corollaries

- One and only one circle can pass through two points lying on the same line.
- Two circles cannot intersect each other at more than two points. If they met at three points, then one circle would pass through three non-collinear points of both circles, and by Theorem 9.1 the two circles would be the same circle.

> **Note**
> The first corollary is printed in the book as "one and only one circle can pass through two points lying on the same line". Through two given points there are in fact many circles (the centre can be any point on the right bisector of the segment joining them). The sense of the corollary is the other one:
>
> no circle passes through three collinear points
>
> . Use that form in exams.
>

#### Example: circle through the vertices of a square

Construct a square with sides 6 cm long. Show that one and only one circle can be drawn through the vertices of the square. Measure the radius of the circle.

1. Construct a square ABCD with each side 6 cm long.
2. Draw the diagonals AC and BD. They bisect each other at the point O.
3. With centre O and radius OA draw a circle. You will see that it also passes through B, C and D.
4. Why it works: the diagonals of a square are equal and bisect each other, so O is the same distance from all four vertices. OA = OB = OC = OD
5. Only one circle: the three vertices A, B, C are non-collinear, so by Theorem 9.1 only one circle passes through them, and it is this one. It passes through D as well. So one and only one circle can be drawn through the vertices of the square.
6. Radius. In the right triangle ABC (the angle at B is 90^{∘}) use Pythagoras. (AC)^{2} = (AB)^{2} + (BC)^{2} = (6)^{2} + (6)^{2} = 36 + 36 = 72
7. Take the square root of both sides. AC = √(72) = 6√(2) cm
8. The radius is half of the diagonal. Radius = OA = (1)/(2)AC = 3√(2) cm ≈ 4.24 cm


![A square ABCD with side 6 cm inscribed in a dashed circle. The diagonals AC and BD cross at the centre O.](images/unit-9-chords-and-arcs-of-a-circle-fig02.svg)

*Figure 9.2: the diagonals of the square meet at O , the centre of the circle through A , B , C , D .*


Radius = 3√(2) cm ≈ 4.24 cm

> **Remember**
> Key fact.
>
> If two chords of a circle do not pass through the centre, they cannot bisect each other.
>

> **Intuition**
> Why? Suppose two chords bisected each other at
>
> P
>
> . The line joining the centre
>
> O
>
> to the midpoint of a chord is perpendicular to that chord (Theorem 9.2 below). That would make
>
> OP
>
> perpendicular to both chords, so the chords would be parallel, and as they share
>
> P
>
> they would be one line, a diameter. So only diameters can bisect each other.
>

> **In the exam**
> Exercise 9.1 starts here: construct a triangle or rectangle, draw the circle through its vertices and state the radius. Always say which theorem makes the circle unique (Theorem 9.1), and find the radius from the diagonal or from the right bisectors.
>

## Theorem 9.2 Line from the centre to the midpoint of a chord · Often examined

### Theorem 9.2

> **Remember**
> Theorem 9.2.
>
> A straight line drawn from the centre of a circle to bisect a chord is perpendicular to the chord.
>

In words: join the centre to the **midpoint** of a chord and the joining line meets the chord at a right angle.

#### Class activity

1. Draw a chord AB of a circle with centre O .
2. Take a point C on the chord such that AC = BC .
3. Join O to C and measure ∠OCA and ∠OCB . The angles are equal, so ∠OCA = ∠OCB , that is OC ⊥ AB .

### Derivation Proof of Theorem 9.2

**Aim.** Given a chord AB of a circle with centre O and its midpoint C (AC = CB), prove that OC ⊥ AB.


![A circle with centre O and a horizontal chord AB below the centre. C is the midpoint of AB, marked with equal tick marks on AC and CB, and a right angle mark where OC meets AB.](images/unit-9-chords-and-arcs-of-a-circle-fig03.svg)

*Figure 9.3: C is the midpoint of the chord A B , and the line O C meets A B at a right angle.*


1. Join O to A and to B. Now compare the triangles OAC and OBC.
2. OA = OB because both are radii. AC = CB is given. OC is a side of both triangles. OA = OB, AC = CB, OC = OC
3. The three sides of one triangle equal the three sides of the other, so the triangles are congruent (SSS). △OAC ≅ △OBC
4. Corresponding angles of congruent triangles are equal. ∠OCA = ∠OCB
5. These two angles lie side by side on the straight line AB, so they add up to 180^{∘}. Two equal angles with sum 180^{∘} are 90^{∘} each. ∠OCA + ∠OCB = 180^{∘} ⇒ ∠OCA = ∠OCB = 90^{∘}

Result

OC ⊥ AB

The line from the centre to the midpoint of a chord is always at right angles to the chord.

> **Tip**
> The chord must not be a diameter. The midpoint of a diameter is the centre itself, so there is no line from
>
> O
>
> to it. For every other chord the theorem holds.
>

#### Corollaries

- If a diameter or radial segment (a line from the centre to the circumference) of a circle bisects a chord, it is perpendicular to the chord.
- The diameter or radial segment of a circle passes through the midpoints of two parallel chords of the circle.

The second corollary follows from Theorem 9.3 (next section). Draw the line from O perpendicular to one chord. It bisects that chord, and because the chords are parallel the same line is perpendicular to the other chord as well, so it bisects that chord too. Both midpoints lie on one diameter.

## Theorem 9.3 Perpendicular from the centre bisects the chord · Often examined

### Theorem 9.3

> **Remember**
> Theorem 9.3.
>
> The perpendicular drawn from the centre of a circle on a chord bisects it.
>

This is the converse of Theorem 9.2. In Theorem 9.2 the midpoint is given and the right angle is proved. In Theorem 9.3 the right angle is given and the midpoint is proved.

#### Class activity

1. Draw a chord AB of a circle with centre O .
2. Take a point C on the chord such that ∠OCA = 90^{∘} .
3. Measure AC and BC . They are equal, that is AC = BC .

### Derivation Proof of Theorem 9.3

**Aim.** Given a chord AB of a circle with centre O and OC ⊥ AB at C, prove that AC = CB.


![A circle with centre O and a chord AB. A right angle mark shows OC perpendicular to AB at C, and equal tick marks show AC equals CB.](images/unit-9-chords-and-arcs-of-a-circle-fig04.svg)

*Figure 9.4: O C ⊥ A B , so C is the midpoint of A B .*


1. Join O to A and to B. The triangles OCA and OCB are right-angled at C.
2. Compare the two triangles. The hypotenuses OA and OB are radii, so they are equal. The side OC is common. ∠OCA = ∠OCB = 90^{∘}, OA = OB, OC = OC
3. A right angle, the hypotenuse and one side are equal, so the triangles are congruent (RHS). △OCA ≅ △OCB
4. Corresponding sides of congruent triangles are equal. AC = CB

Result

AC = CB

A perpendicular from the centre cuts a chord into two equal halves. Pythagoras gives the same result: AC^{2} = OA^{2} − OC^{2} = OB^{2} − OC^{2} = CB^{2}.

#### Corollaries

- If a diameter of a circle is perpendicular to a chord, it bisects the chord.
- The perpendicular (right) bisector of a chord of a circle passes through the centre of the circle.

The second corollary is used to **find the centre** of a circle: draw two chords, draw their right bisectors, and the point where they meet is the centre. It is also the reason the right bisectors in Theorem 9.1 meet at the centre.

> **Remember**
> Key fact.
>
> Diameters of a circle bisect each other.
>

> **Remember**
> Every question in this section uses one right triangle. Its hypotenuse is the radius
>
> r
>
> , one side is the distance
>
> d
>
> from the centre to the chord, and the other side is
>
> half
>
> the chord. So
>
> r^{2} = d^{2} + ((chord)/(2))^{2}
>
> .
>

#### Example: distance of a chord from the centre

A diameter and a chord of a circle are 20 cm and 16 cm long respectively and are perpendicular to each other. Calculate the distance of the chord from the centre.

1. Write down the data. Let the diameter be CD and the chord AB and let them meet at E. CD = 20 cm, AB = 16 cm
2. The radius is half of the diameter. OA = (1)/(2) × 20 = 10 cm
3. The diameter and the chord are perpendicular, so the diameter bisects the chord (Theorem 9.3). AE = BE = (1)/(2) × 16 = 8 cm
4. The distance of the chord from the centre is OE. In the right triangle AEO apply Pythagoras. (AE)^{2} + (OE)^{2} = (OA)^{2} ⇒ (8)^{2} + (OE)^{2} = (10)^{2}
5. Solve for OE. (OE)^{2} = 100 − 64 = 36 ⇒ OE = √(36) = 6 cm
6. Check: 6^{2} + 8^{2} = 36 + 64 = 100 = 10^{2}.


![A circle with centre O, a vertical diameter CD and a horizontal chord AB crossing it at E below O. OA is 10 cm, AE is 8 cm and OE is marked with a question mark.](images/unit-9-chords-and-arcs-of-a-circle-fig05.svg)

*Figure 9.5: the right triangle A E O with O A = 10 , A E = 8 and O E to find.*


Distance of chord from centre = 6 cm

#### Worked example: find the mistake in a chord distance

A circle has radius 17 cm and a chord AB = 30 cm. A student says: "the half chord is 15 and the radius is 17, so the distance of the chord from the centre is 17 − 15 = 2 cm". Find the mistake and give the correct distance.

1. The mistake: the student subtracted two lengths. r, d and the half chord do not lie on one line. They are the three sides of a right triangle OCA with the right angle at C (Theorem 9.3), and r = 17 is the **hypotenuse**. Subtracting is wrong.
2. Half of the chord. The perpendicular from O bisects AB. AC = (1)/(2) × 30 = 15 cm
3. Use Pythagoras in the triangle OCA. OC^{2} = OA^{2} − AC^{2} = 17^{2} − 15^{2} = 289 − 225 = 64
4. Take the square root. OC = √(64) = 8 cm
5. Check by substituting back: 8^{2} + 15^{2} = 64 + 225 = 289 = 17^{2}, so the sides fit. A distance of 2 cm would give 2^{2} + 15^{2} = 229 = 289.


![A circle with centre O and radius 17 cm. A chord AB of length 30 cm lies below the centre. C is its midpoint, AC is 15 cm, OA is 17 cm and the distance OC is marked d in accent colour.](images/unit-9-chords-and-arcs-of-a-circle-fig06.svg)

*Figure 9.6: d = O C is a side of the right triangle O C A , not the difference 17 − 15 .*


d = 8 cm (not 2 cm)

> **In the exam**
> Exercise 9.1 questions 2 to 5 and 8 to 11 all follow this pattern: identify the right triangle, write
>
> r^{2} = d^{2} + (half chord)^{2}
>
> and solve. State the theorem (9.3) when you say the chord is bisected. Question 11 asks you to prove
>
> AC = BC
>
> : use that a diameter perpendicular to a chord bisects it, so
>
> CD
>
> is the right bisector of
>
> AB
>
> and every point of it is equidistant from
>
> A
>
> and
>
> B
>
> .
>

## Theorems 9.4, 9.5 Chords and their distances from the centre · Often examined

### Theorem 9.4

> **Remember**
> Theorem 9.4.
>
> Two congruent chords of a circle are equidistant from the centre.
>

**Equidistant** means at equal distance. The distance of a chord from the centre is the length of the perpendicular from the centre to the chord (the shortest distance).

#### Class activity

1. Draw two equal chords AB and CD of a circle.
2. Draw the perpendiculars OE and OF on the chords AB and CD respectively.
3. Measure OE and OF . They are equal.

### Derivation Proof of Theorem 9.4

**Aim.** Given equal chords AB = CD of a circle with centre O, and OE ⊥ AB, OF ⊥ CD, prove that OE = OF.


![A circle with centre O and two chords AB and CD of equal length marked with double ticks. The perpendiculars OE and OF to the chords are marked with right angles and single ticks. Dashed radii OA and OC are drawn.](images/unit-9-chords-and-arcs-of-a-circle-fig07.svg)

*Figure 9.7: equal chords A B and C D have equal perpendicular distances O E and O F from the centre.*


1. Join O to A and to C. The perpendicular from the centre bisects a chord (Theorem 9.3). AE = (1)/(2)AB and CF = (1)/(2)CD
2. The chords are equal, so their halves are equal. AB = CD ⇒ AE = CF
3. Compare the right triangles OEA and OFC. The right angles are at E and F, the hypotenuses OA and OC are radii, and AE = CF. ∠OEA = ∠OFC = 90^{∘}, OA = OC, AE = CF
4. The triangles are congruent (RHS), so the remaining sides are equal. △OEA ≅ △OFC ⇒ OE = OF

Result

OE = OF

Equal chords are the same distance from the centre.

### Theorem 9.5

> **Remember**
> Theorem 9.5.
>
> Two chords of a circle equidistant from the centre are congruent.
>

This is the converse of Theorem 9.4: equal chords give equal distances, and equal distances give equal chords.

#### Class activity

1. Draw two chords AB and CD of a circle so that they are equidistant from the centre.
2. Measure the chords AB and CD . They are equal in length.

### Derivation Proof of Theorem 9.5

**Aim.** Given chords AB and CD of a circle with centre O and OE ⊥ AB, OF ⊥ CD with OE = OF, prove that AB = CD.


![A circle with centre O, two chords AB and CD in accent colour, and perpendiculars OE and OF of equal length marked with single ticks and right angles at E and F.](images/unit-9-chords-and-arcs-of-a-circle-fig08.svg)

*Figure 9.8: O E = O F makes the chords A B and C D equal.*


1. Join O to A and to C. Compare the right triangles OEA and OFC. ∠OEA = ∠OFC = 90^{∘}, OA = OC (radii), OE = OF (given)
2. The triangles are congruent (RHS), so the third sides are equal. △OEA ≅ △OFC ⇒ AE = CF
3. A perpendicular from the centre bisects the chord (Theorem 9.3), so each chord is twice its half. AB = 2AE = 2CF = CD

Result

AB = CD

Chords at the same distance from the centre are equal.

#### Corollaries

- If two chords of a circle are unequal, then the longer chord is nearer to the centre and vice versa.
- If two chords of two congruent circles are congruent, then they are equidistant from their respective centres and vice versa.

> **Intuition**
> The first corollary comes from
>
> d^{2} = r^{2} − ((chord)/(2))^{2}
>
> . When the chord grows, the number taken from
>
> r^{2}
>
> grows, so
>
> d
>
> becomes smaller. A diameter is the longest chord and has
>
> d = 0
>
> , it passes through the centre.
>

> **In the exam**
> To show that two chords are equal, show they are equidistant from the centre (Theorem 9.5). To find a distance when the chords are equal, copy it from the other chord (Theorem 9.4). Exercise 9.2 question 2 uses this: both chords are
>
> 4 cm
>
> in circles of the same radius, so the distances are equal.
>

## Theorem 9.5 (examples) Parallel chords · Often examined

Problems on **parallel chords** use Theorem 9.3 twice: draw the perpendicular from the centre to each chord. Because the chords are parallel, the two perpendiculars lie on one straight line through the centre. Then build one right triangle for each chord, with the radius as hypotenuse.

> **Remember**
> Let two parallel chords be at distances
>
> d_1
>
> and
>
> d_2
>
> from the centre. If they lie on
>
> opposite sides
>
> of the centre, the distance between them is
>
> d_1+d_2
>
> . If they lie on the
>
> same side
>
> , it is the difference
>
> d_1\sim d_2
>
> (the larger minus the smaller).
>

#### Example: find the radius from two parallel chords

In the figure $\overline{AB}\parallel\overline{CD}$ with $AB=24\,\mathrm{cm}$ and $CD=10\,\mathrm{cm}$. Find the radius of the circle if the distance between the chords is $17\,\mathrm{cm}$.

1. Let the radius be $r$ with centre $P$. Draw $\overline{PE}\perp\overline{AB}$ and $\overline{PF}\perp\overline{CD}$. The perpendicular bisects the chord. $BE=\tfrac12AB=12\,\mathrm{cm},\qquad CF=\tfrac12CD=5\,\mathrm{cm}$
2. The chords are parallel, so $E$, $P$ and $F$ are collinear and $EF=17\,\mathrm{cm}$. Let $PE=x$. Then $PF=17-x$.
3. Join $P$ to $B$ and to $C$, so that $PB=PC=r$. The triangles $PBE$ and $PCF$ are right-angled. Apply Pythagoras to each. $(PB)^2=(PE)^2+(EB)^2\;\Rightarrow\;r^2=x^2+12^2\quad\cdots(\mathrm{i})$
4. In the second triangle: $(PC)^2=(PF)^2+(FC)^2\;\Rightarrow\;r^2=(17-x)^2+5^2\quad\cdots(\mathrm{ii})$
5. Both right-hand sides equal $r^2$, so compare (i) and (ii) and expand. $x^2+144=289-34x+x^2+25$
6. The $x^2$ terms cancel. Collect the terms. $34x=289+25-144=170\;\Rightarrow\;x=5$
7. Put $x=5$ in (i). $r^2=5^2+12^2=25+144=169\;\Rightarrow\;r=13\,\mathrm{cm}$
8. Check with (ii): $(17-5)^2+5^2=144+25=169$, the same.


![A circle with centre P and two horizontal parallel chords AB above and CD below P. Perpendicular PE and PF lie along one vertical line through P. Lengths 12 cm and 5 cm mark BE and CF, radii PB and PC are drawn.](images/unit-9-chords-and-arcs-of-a-circle-fig09.svg)

*Figure 9.9: the parallel chords AB and CD lie on opposite sides of the centre P , with PE=x and PF=17-x .*


\text{Radius}=13\,\mathrm{cm}

#### Example: distance between two parallel chords

Two parallel chords $AB$ and $CD$ of lengths $16\,\mathrm{cm}$ and $12\,\mathrm{cm}$ respectively are drawn on the opposite sides of the centre $O$ of a circle. Find the distance between the chords if the radius of the circle is $10\,\mathrm{cm}$.

1. Data: radius $OA=OC=10\,\mathrm{cm}$, $AB=16\,\mathrm{cm}$, $CD=12\,\mathrm{cm}$. Draw $\overline{OE}\perp\overline{AB}$ and $\overline{OF}\perp\overline{CD}$. The perpendiculars bisect the chords. $AE=\tfrac12AB=8\,\mathrm{cm},\qquad CF=\tfrac12CD=6\,\mathrm{cm}$
2. The chords are parallel, so $E$, $O$ and $F$ are collinear.
3. Right triangle $OAE$. $(OE)^2+(AE)^2=(OA)^2\;\Rightarrow\;(OE)^2+8^2=10^2\;\Rightarrow\;(OE)^2=100-64=36$
4. Take the square root. $OE=6\,\mathrm{cm}$
5. Right triangle $OCF$. $(OF)^2+(CF)^2=(OC)^2\;\Rightarrow\;(OF)^2+6^2=10^2\;\Rightarrow\;(OF)^2=100-36=64$
6. Take the square root. $OF=8\,\mathrm{cm}$
7. The chords are on opposite sides, so the distances add. $EF=OE+OF=6+8=14\,\mathrm{cm}$


![A circle with centre O and two parallel horizontal chords AB above and CD below the centre, joined by a dashed vertical line EF through O. AE is 8 cm, CF is 6 cm and OA is 10 cm. OE and OF are marked as unknowns.](images/unit-9-chords-and-arcs-of-a-circle-fig10.svg)

*Figure 9.10: the chords are on opposite sides of O , so the distance between them is OE+OF .*


\text{Distance between the chords}=14\,\mathrm{cm}

> **Remember**
> Key fact.
>
> If
>
> AB
>
> is a chord and the diameter
>
> CD
>
> is the right bisector of
>
> AB
>
> , then
>
> AC=BC
>
> and
>
> AD=BD
>
> . (Every point on the right bisector of
>
> AB
>
> is equidistant from
>
> A
>
> and
>
> B
>
> .)
>

#### Worked example: parallel chords on either side of the centre

A circle has radius $25\,\mathrm{cm}$. Two parallel chords of lengths $48\,\mathrm{cm}$ and $14\,\mathrm{cm}$ are drawn. Find the distance between them when they lie (a) on the same side of the centre, (b) on opposite sides of the centre.

1. For each chord the right triangle has hypotenuse $25$, one side equal to half the chord and the other side equal to the distance $d$ from the centre.
2. Chord of $48\,\mathrm{cm}$: the half chord is $24\,\mathrm{cm}$. $d_1^2=25^2-24^2=625-576=49\;\Rightarrow\;d_1=7\,\mathrm{cm}$
3. Chord of $14\,\mathrm{cm}$: the half chord is $7\,\mathrm{cm}$. $d_2^2=25^2-7^2=625-49=576\;\Rightarrow\;d_2=24\,\mathrm{cm}$
4. (a) Same side: the chords are on one side, so the shorter chord is farther. The distance between them is the difference. $d_2-d_1=24-7=17\,\mathrm{cm}$
5. (b) Opposite sides: the perpendiculars lie on one line on both sides of the centre, so the distances add. $d_1+d_2=7+24=31\,\mathrm{cm}$
6. Check: $7^2+24^2=49+576=625=25^2$. The longer chord (48) is nearer the centre ($7<24$), as the corollary of Theorem 9.5 says.


![Two circles with centre O. In panel (a) both parallel chords of 48 cm and 14 cm are above the centre and the distance between them is 17. In panel (b) the 48 cm chord is above and the 14 cm chord below the centre and the distance between them is 31.](images/unit-9-chords-and-arcs-of-a-circle-fig11.svg)

*Figure 9.11: the same two chords drawn in both arrangements. The accent line is the distance between them: 17\,\mathrm{cm} in (a) and 31\,\mathrm{cm} in (b).*


\text{(a) }17\,\mathrm{cm},\qquad\text{(b) }31\,\mathrm{cm}

> **Common mistake**
> Read the question for the position of the chords. "Same side" means subtract the distances, "opposite sides" means add them. Drawing the figure first shows which case it is. In Exercise 9.2, questions 5 and 8 are opposite sides, questions 7 and 9 are the same side.
>

## Arcs of Circles Arcs of circles

### Arc of a circle

- **Arc** — An **arc** is a part of a circle. In the figure, $AB$ is an arc of the circle with centre $P$. It is denoted by $\widehat{AB}$.

> **Remember**
> Key fact.
>
> There is a difference between a circle and a circular region. A circular region is the union of the circle and its interior.
>

### Semicircle

- **Semicircle** — A diameter divides a circle into two equal parts. Each part is called a **semicircle** or **half circle**.

A semicircle is named by **three letters**. The first and third letters are the end points of the diameter. In the figure $\widehat{XAY}$ is a semicircle. The other semicircle is $\widehat{XBY}$.


![Two circles with centre marked. On the left a dashed circle with the arc AB drawn solid in accent colour. On the right a circle with horizontal diameter XY and the upper half XAY drawn in accent colour, with points A at the top and B at the bottom.](images/unit-9-chords-and-arcs-of-a-circle-fig12.svg)

*Figure 9.12: left, the arc AB of the circle with centre P (in accent). Right, the semicircle XAY cut off by the diameter XY .*


### Minor and major arcs

- **Minor arc** — The arc included in a semicircle is called a **minor arc**.
- **Major arc** — The arc which includes a semicircle is called a **major arc**.

In the figure $\widehat{EF}$ is the minor arc and $\widehat{ECF}$ is the major arc.

> **Remember**
> Key fact.
>
> (i) A major arc of a circle and a semicircle are denoted by three letters. (ii) A minor arc is less than a semicircle and a major arc is greater than a semicircle.
>

### Central angle

- **Central angle** — The angle subtended by an arc at the centre of a circle is called the **central angle** of the arc. It is an angle whose vertex is the centre of the circle and whose arms pass through the end points of the arc.


![Two circles. On the left points E and F close together at the upper right with the short arc EF in accent colour and a point C on the left, so ECF is the major arc. On the right a circle with centre O, radii OA and OB, the angle AOB marked by a small arc, and the arc AB in accent colour.](images/unit-9-chords-and-arcs-of-a-circle-fig13.svg)

*Figure 9.13: left, the minor arc EF in accent and the rest of the circle is the major arc ECF . Right, the central angle \angle AOB of the arc AB .*


> **Remember**
> Key fact.
>
> If an arc is included in a semicircle, then its central angle is less than
>
> 180^\circ
>
> . The central angle of a semicircle is a straight angle (
>
> 180^\circ
>
> ). The central angle of a major arc of the circle is greater than
>
> 180^\circ
>
> . In the figure
>
> \angle AOB
>
> is the central angle.
>

**Arc and its central angle**

| Arc | Central angle |
| --- | --- |
| Minor arc | less than $180^\circ$ |
| Semicircle | $180^\circ$ (a straight angle) |
| Major arc | greater than $180^\circ$ |
| Whole circle | $360^\circ$ |

### Congruent arcs

- **Congruent arcs** — Two arcs of a circle (or of two congruent circles) are **congruent** if their central angles are congruent.

> **Tip**
> Congruent arcs have equal central angles, and so the same length when the circles have the same radius. This definition is what lets the proofs in the next sections move between equal arcs and equal angles.
>

## Theorems 9.6, 9.7 Congruent arcs and equal chords · Often examined

### Theorem 9.6

> **Remember**
> Theorem 9.6.
>
> If two arcs of a circle (or of congruent circles) are congruent, then the corresponding chords are equal.
>

#### Class activity

1. Take two congruent arcs AB and CD of a circle with centre O .
2. Join C to D and A to B .
3. Measure the chords AB and CD . You will see that AB=CD .

### Derivation Proof of Theorem 9.6

**Aim.** Given congruent arcs $\widehat{AB}\cong\widehat{CD}$ of a circle with centre $O$, prove that the chords $AB=CD$.


![A circle with centre O, arcs AB at the lower right and CD at the upper left each marked with double ticks, chords AB and CD in accent colour, and dashed radii to A, B, C and D.](images/unit-9-chords-and-arcs-of-a-circle-fig14.svg)

*Figure 9.14: the arcs AB and CD are congruent (arc ticks), so the chords AB and CD (accent) are equal.*


1. Join $O$ to $A$, $B$, $C$ and $D$. The arcs are congruent, so by the definition of congruent arcs their central angles are equal. $\angle AOB=\angle COD$
2. Compare the triangles $AOB$ and $COD$. Two sides of each are radii. $OA=OC,\qquad OB=OD\quad(\text{radii})$
3. Two sides and the included angle are equal, so the triangles are congruent (SAS). $\triangle AOB\cong\triangle COD$
4. The third sides of congruent triangles are equal. $AB=CD$

Result

AB=CD

Equal arcs cut off equal chords.

> **Remember**
> Key fact.
>
> If two arcs of two congruent circles are congruent, then the corresponding chords of both circles are equal. The proof is the same, because congruent circles have equal radii.
>

### Theorem 9.7

> **Remember**
> Theorem 9.7.
>
> If two chords of a circle (or of congruent circles) are equal, then their corresponding arcs (minor, major or semicircle) are congruent.
>

This is the converse of Theorem 9.6.

#### Class activity

1. Draw two equal chords AB and CD of a circle with centre O .
2. Measure the corresponding arcs AB and CD . They are congruent.

### Derivation Proof of Theorem 9.7

**Aim.** Given equal chords $AB=CD$ of a circle with centre $O$, prove that the minor arcs $\widehat{AB}\cong\widehat{CD}$.


![A circle with centre O, chords AB and CD each marked with double ticks, the minor arcs AB and CD drawn in accent colour and dashed radii to the four points.](images/unit-9-chords-and-arcs-of-a-circle-fig15.svg)

*Figure 9.15: the chords AB and CD are equal (chord ticks), so the arcs AB and CD (accent) are congruent.*


1. Join $O$ to $A$, $B$, $C$ and $D$. Compare the triangles $AOB$ and $COD$. $OA=OC,\qquad OB=OD\ (\text{radii}),\qquad AB=CD\ (\text{given})$
2. The three sides are equal, so the triangles are congruent (SSS). $\triangle AOB\cong\triangle COD$
3. Corresponding angles are equal, so the central angles of the two arcs are equal. $\angle AOB=\angle COD$
4. Arcs with equal central angles are congruent (definition of congruent arcs). $\widehat{AB}\cong\widehat{CD}$
5. The remaining parts of the circle are then congruent too. The major arcs have central angles $360^\circ-\angle AOB$ and $360^\circ-\angle COD$, which are equal.

Result

\widehat{AB}\cong\widehat{CD}

Equal chords cut off congruent arcs, whether minor or major.

#### Corollaries

- If two chords of a circle (or of congruent circles) are equal, then their corresponding minor or major arcs are congruent.
- If two chords of a circle (or of congruent circles) are equal, then their corresponding semicircles are congruent.

> **Remember**
> Theorems 9.6 and 9.7 together: **equal arcs
>
> \Leftrightarrow
>
> equal chords**. Both use the central angles of the arcs: equal arcs have equal central angles, and equal central angles give equal chords.
>

## Theorems 9.8, 9.9 Chords, arcs and angles at the centre · Often examined

### Theorem 9.8

> **Remember**
> Theorem 9.8.
>
> Equal chords of a circle (or of congruent circles) subtend equal angles at the centre (at the corresponding centres).
>

A chord **subtends** an angle at the centre when the angle is formed by the radii drawn to the two end points of the chord.

#### Class activity

1. Draw two equal chords AB and CD of a circle with centre O .
2. Join O to A , B , C and D .
3. Measure the corresponding angles AOB and COD . They are equal in measure.

### Derivation Proof of Theorem 9.8

**Aim.** Given equal chords $AB=CD$ of a circle with centre $O$, prove that $\angle AOB=\angle COD$.


![A circle with centre O, radii to A, B, C and D, chords AB and CD with double ticks and the angles AOB and COD marked with accent arcs.](images/unit-9-chords-and-arcs-of-a-circle-fig16.svg)

*Figure 9.16: the chords AB and CD are equal (ticks), so the angles \angle AOB and \angle COD (accent arcs) are equal.*


1. Join $O$ to $A$, $B$, $C$ and $D$. Compare the triangles $AOB$ and $COD$. $OA=OC,\qquad OB=OD\ (\text{radii}),\qquad AB=CD\ (\text{given})$
2. All three sides are equal, so the triangles are congruent (SSS). $\triangle AOB\cong\triangle COD$
3. The angles opposite the equal sides $AB$ and $CD$ are equal. $\angle AOB=\angle COD$

Result

\angle AOB=\angle COD

Equal chords subtend equal angles at the centre.

### Theorem 9.9

> **Remember**
> Theorem 9.9.
>
> If the angles subtended by two chords of a circle (or congruent circles) at the centre (corresponding centres) are equal, the chords are equal.
>

This is the converse of Theorem 9.8.

#### Class activity

1. Draw two chords AB and CD of a circle such that \angle AOB=\angle COD .
2. Measure the corresponding chords AB and CD . They are equal in measure.

### Derivation Proof of Theorem 9.9

**Aim.** Given $\angle AOB=\angle COD$ at the centre $O$ of a circle, prove that $AB=CD$.


![A circle with centre O, radii to A, B, C and D, double angle arcs marking angles AOB and COD equal, and the chords AB and CD in accent colour.](images/unit-9-chords-and-arcs-of-a-circle-fig17.svg)

*Figure 9.17: the angles \angle AOB and \angle COD are equal (double arcs), so the chords AB and CD (accent) are equal.*


1. Compare the triangles $AOB$ and $COD$. $OA=OC,\qquad OB=OD\ (\text{radii}),\qquad \angle AOB=\angle COD\ (\text{given})$
2. Two sides and the included angle are equal, so the triangles are congruent (SAS). $\triangle AOB\cong\triangle COD$
3. The third sides of congruent triangles are equal. $AB=CD$

Result

AB=CD

Equal angles at the centre cut equal chords.

> **Remember**
> Key fact.
>
> If two arcs of a circle are unequal, then the chord and the angle corresponding to the greater arc are greater.
>

> **Tip**
> Use this key fact for arcs that are minor arcs. A wider opening of two radii gives a longer chord, and a larger central angle belongs to a longer arc. Equal arcs give equal angles and equal chords. But the chord is
>
> not
>
> proportional to the arc: a central angle twice as big does not give a chord twice as long. Worked example 3 below shows this.
>

> **Remember**
> Summary of Theorems 9.6 to 9.9.
>
> For equal circles (or one circle): equal arcs, equal chords and equal central angles always go together. If one of the three is equal, the other two are equal as well.
>

## Theorems 9.6 to 9.9 (examples) Worked problems on chords, arcs and angles · Often examined

#### Example: angles at the centre

In the figure, $\widehat{AB}=4\,\widehat{BC}$ and $\angle AOB=120^\circ$. Find (a) $\angle BOC$, (b) $\angle OBC$, (c) $\angle OBA$, (d) $\angle OAB+\angle ABC+\angle BCO+\angle COA$.

1. (a) The arc $AB$ is four times the arc $BC$, so its central angle is four times as big. Let $\angle BOC=x$. $\angle AOB=4x$
2. But $\angle AOB=120^\circ$ is given. $4x=120^\circ\;\Rightarrow\;x=30^\circ$
3. So the angle is: $\angle BOC=30^\circ$
4. (b) $\triangle OBC$ is isosceles because $OB=OC$ (radii), so the angles opposite the equal sides are equal: $\angle OBC=\angle OCB$. Their sum is $180^\circ-30^\circ$. $\angle OBC=\tfrac12(180^\circ-30^\circ)=75^\circ$
5. (c) $\triangle OAB$ is isosceles because $OA=OB$ (radii), so $\angle OAB=\angle OBA$. $\angle OBA=\tfrac12(180^\circ-120^\circ)=30^\circ$
6. (d) Find the four angles first. $\angle OAB=30^\circ$, $\angle ABC=\angle OBA+\angle OBC=30^\circ+75^\circ$, $\angle BCO=75^\circ$ and $\angle COA=\angle COB+\angle BOA=30^\circ+120^\circ$.
7. Add them. $30^\circ+105^\circ+75^\circ+150^\circ=360^\circ$
8. This is the sum of the angles of the quadrilateral $OABC$, as it should be.


![A circle with centre O and points A, B, C on it. Radii OA, OB and OC and chords AB and BC are drawn. The angle AOB is 120 degrees and the angle BOC is marked x.](images/unit-9-chords-and-arcs-of-a-circle-fig18.svg)

*Figure 9.18: \angle AOB=120^\circ and \angle BOC=x .*


\text{(a) }30^\circ,\ \text{(b) }75^\circ,\ \text{(c) }30^\circ,\ \text{(d) }360^\circ

#### Example: pentagon inscribed in a circle

The diagram shows a pentagon $ABCDE$ inscribed in a circle with centre $P$. If $\widehat{AB}=\widehat{BC}=\widehat{CD}$ and $\angle ABC=140^\circ$, find (a) $\angle AEB$, (b) $\angle AED$, (c) $\angle BPD$.

1. (a) The arcs are equal, so the corresponding chords are equal (Theorem 9.6). $AB=BC=CD$
2. $ABCE$ is a cyclic quadrilateral (all four vertices are on the circle), so its opposite angles add up to $180^\circ$. $\angle ABC+\angle AEC=180^\circ\;\Rightarrow\;\angle AEC=180^\circ-140^\circ=40^\circ$
3. The line $EB$ splits the angle $AEC$ into two parts (angle sum). $\angle AEB+\angle BEC=40^\circ$
4. The equal chords $AB$ and $BC$ subtend equal angles at the point $E$ of the circumference, so $\angle AEB=\angle BEC$. $2\angle AEB=40^\circ\;\Rightarrow\;\angle AEB=20^\circ$
5. (b) $AB=BC=CD$, so they subtend equal angles at $E$. $\angle AEB=\angle BEC=\angle CED=20^\circ$
6. Add the three angles to get the angle $AED$. $\angle AED=20^\circ+20^\circ+20^\circ=60^\circ$
7. (c) The angle at the centre is double the angle at a point on the circumference standing on the same arc $BD$. Here $\angle BED=\angle BEC+\angle CED=40^\circ$. $\angle BPD=2\angle BED=2\times40^\circ=80^\circ$


![A circle with centre P and an inscribed pentagon ABCDE. The arcs AB, BC and CD carry single ticks. The angle ABC at B is marked 140 degrees. Dashed lines join E to B and C, and P to B and D.](images/unit-9-chords-and-arcs-of-a-circle-fig19.svg)

*Figure 9.19: pentagon ABCDE with \widehat{AB}=\widehat{BC}=\widehat{CD} (arc ticks) and \angle ABC=140^\circ . The dashed lines are the ones used in the solution.*


\text{(a) }20^\circ,\ \text{(b) }60^\circ,\ \text{(c) }80^\circ

> **Tip**
> This example uses two facts from earlier classes: opposite angles of a cyclic quadrilateral add up to
>
> 180^\circ
>
> , and the angle at the centre is double the angle at the circumference on the same arc. The new idea from this unit is that equal arcs have equal chords and subtend equal angles.
>

#### Example: chords parallel, arcs equal

In the figure the chords $\overline{EF}\parallel\overline{GH}$. Prove that $\widehat{EG}=\widehat{FH}$.

1. Join $P$ to $E$, $G$, $F$ and $H$. (The figure shows the diagonals $EH$ and $FG$ through the centre $P$.)
2. The angle at the centre is double the angle at the circumference on the same arc $EG$. $\angle EPG=2\angle EFG\;\Rightarrow\;\angle EFG=\tfrac12\angle EPG\quad\cdots(\mathrm{i})$
3. Similarly for the arc $FH$. $\angle FGH=\tfrac12\angle FPH\quad\cdots(\mathrm{ii})$
4. $EF\parallel GH$ and $FG$ cuts them, so the alternate angles are equal. $\angle EFG=\angle FGH$
5. From (i) and (ii) the halves are equal, so the angles at the centre are equal. $\angle EPG=\angle FPH$
6. Arcs that subtend equal angles at the centre of the circle are equal. $\widehat{EG}=\widehat{FH}$


![A circle with centre P, parallel horizontal chords EF above and GH below, dashed diagonals EH and FG crossing at P, and the left arc EG and right arc FH in accent colour with single ticks.](images/unit-9-chords-and-arcs-of-a-circle-fig20.svg)

*Figure 9.20: parallel chords EF and GH cut off equal arcs EG and FH (accent).*


\widehat{EG}=\widehat{FH}

> **Note**
> In the book's solution the first line reads "Draw
>
> \overline{EF}
>
> and
>
> \overline{FG}
>
> passing through the centre
>
> P
>
> ". The figure shows the diagonals
>
> \overline{EH}
>
> and
>
> \overline{FG}
>
> through
>
> P
>
> . The proof does not need them to be diameters: only
>
> PE
>
> ,
>
> PF
>
> ,
>
> PG
>
> ,
>
> PH
>
> are used.
>

#### Check point: non-parallel sides of a cyclic trapezium

Prove that the non-parallel sides of a cyclic trapezium are equal.

1. Let $ABCD$ be a trapezium inscribed in a circle with $AB\parallel CD$. The non-parallel sides are $AD$ and $BC$.
2. $AB$ and $CD$ are parallel chords of the circle. By the previous example, parallel chords cut off equal arcs between them. $\widehat{AD}=\widehat{BC}$
3. Equal arcs have equal chords (Theorem 9.6). $AD=BC$

AD=BC

#### Worked example: find the mistake in comparing chords

In a circle of radius $10\,\mathrm{cm}$ the chord $AB$ subtends $60^\circ$ at the centre $O$ and the chord $CD$ subtends $120^\circ$. A student says: "$120^\circ$ is twice $60^\circ$, so $CD=2AB$". Find the mistake and find both chords.

1. The mistake: the central angle and the arc are proportional, but the chord is **not**. Equal angles give equal chords (Theorem 9.8), but twice the angle does not give twice the chord.
2. Chord $AB$. In the triangle $AOB$, $OA=OB=10$ and $\angle AOB=60^\circ$, so the other two angles are $\tfrac12(180^\circ-60^\circ)=60^\circ$ each. The triangle is equilateral. $AB=OA=10\,\mathrm{cm}$
3. Chord $CD$. Draw $OM\perp CD$. It bisects $CD$ (Theorem 9.3) and bisects the angle $COD$, so $\angle COM=60^\circ$ and $\angle OCM=30^\circ$. In a right triangle the side opposite $30^\circ$ is half the hypotenuse. $OM=\tfrac12\times10=5\,\mathrm{cm}$
4. Pythagoras in the triangle $OMC$. $CM=\sqrt{10^2-5^2}=\sqrt{75}=5\sqrt3\,\mathrm{cm}$
5. The chord is twice $CM$. $CD=2\times5\sqrt3=10\sqrt3\approx17.32\,\mathrm{cm}$
6. Check: $CD\approx17.32$, not $2\times10=20$. The larger angle does give the longer chord ($17.32>10$), as the key fact says. Also $17.32<20$, because no chord is longer than the diameter ($20\,\mathrm{cm}$).


![A circle with centre O and radius 10 cm. Chord AB with central angle 60 degrees in accent colour has length 10 cm. Chord CD with central angle 120 degrees has length 10 root 3, about 17.3 cm.](images/unit-9-chords-and-arcs-of-a-circle-fig21.svg)

*Figure 9.21: the chord for 120^\circ is about 1.73 times the chord for 60^\circ , not twice.*


AB=10\,\mathrm{cm},\qquad CD=10\sqrt3\approx17.32\,\mathrm{cm}\ (\text{not }20\,\mathrm{cm})

> **In the exam**
> Exercise 9.3 asks for proofs and angle values. A reliable plan: (1) join the centre to the end points, (2) mark the equal radii, (3) quote the theorem (9.6 to 9.9) or a congruence (SSS, SAS), (4) write the conclusion with its reason in brackets. For parallel chords or equal angles on the circumference, use arcs: equal angles at the centre means equal arcs and equal chords.
>

## Applications of Chords and Arcs Arc length · Often examined

This part of the unit uses chords and arcs to measure lengths and areas: the length of an arc, the length of a chord, the perimeter of a semicircle or of a segment, and the area of a sector. These results solve real word problems about decorative features, rainbows, bridges, windows and roller-coaster tracks.

### Arc length

The length of an arc of a circle of radius $r$ that subtends an angle $\theta$ at the centre is a fraction of the whole circumference. The fraction is the central angle divided by $360^\circ$, the angle of a full turn.

### Derivation Arc length formula

**Aim.** Find the length $l$ of an arc of a circle of radius $r$ whose central angle is $\theta$ (in degrees).


![A circle with centre O, two radii forming an angle theta, and the arc between them in accent colour labelled arc length l.](images/unit-9-chords-and-arcs-of-a-circle-fig22.svg)

*Figure 9.22: the arc of length l (accent) subtends the angle \theta at the centre O of a circle of radius r .*


1. The whole circle has central angle $360^\circ$ and circumference $2\pi r$.
2. The arc length is proportional to its central angle. An arc with central angle $\theta$ is $\dfrac{\theta}{360^\circ}$ of the circle. $\dfrac{l}{2\pi r}=\dfrac{\theta}{360^\circ}$
3. Multiply both sides by $2\pi r$. $l=\dfrac{\theta}{360^\circ}\times2\pi r$

Result

\text{Arc length }l=\dfrac{\theta}{360^\circ}\times2\pi r

Here $360^\circ$ is the angle subtended by the whole circle. Check: $\theta=180^\circ$ gives half the circumference, $\pi r$, and $\theta=90^\circ$ gives a quarter.

> **Remember**
> In
>
> l=\dfrac{\theta}{360^\circ}\times2\pi r
>
> the angle
>
> \theta
>
> is in
>
> degrees
>
> . The arc length
>
> l
>
> is in the same unit as
>
> r
>
> (cm, m, ft). To find
>
> \theta
>
> from
>
> l
>
> and
>
> r
>
> rearrange:
>
> \theta=\dfrac{l}{2\pi r}\times360^\circ
>
> .
>

> **Tip**
> Exercise 9.3 question 6 and Exercise 9.4 questions 1, 3, 9, 10, 12 and 13 all use this formula. In question 3 the hour hand turns
>
> 30^\circ
>
> every hour, so in
>
> 5
>
> hours
>
> \theta=150^\circ
>
> .
>

## Applications of Chords and Arcs Chord length · Often examined

### Chord length

The length of a chord of a circle of radius $r$ lying at a distance $d$ from the centre is $AB=2\sqrt{r^2-d^2}$. The idea is the same as in Theorem 9.3: the perpendicular from the centre bisects the chord, and $AC$ is half of $AB$.

### Derivation Chord length formula

**Aim.** Find the length of the chord $AB$ of a circle of radius $r$ whose distance from the centre $O$ is $d$.


![A circle with centre O, chord AB in accent colour below the centre, the perpendicular OC of length d with a right angle at C and the radius OA of length r. AC is labelled half of AB.](images/unit-9-chords-and-arcs-of-a-circle-fig23.svg)

*Figure 9.23: the chord AB at distance d from the centre. AC is half of AB .*


1. Draw $OC\perp AB$ with $C$ on $AB$. Then $OC=d$ and $OA=r$. The triangle $OCA$ has a right angle at $C$.
2. Apply Pythagoras in the triangle $OCA$. $AC^2=OA^2-OC^2=r^2-d^2\;\Rightarrow\;AC=\sqrt{r^2-d^2}$
3. The perpendicular from the centre bisects the chord (Theorem 9.3), so $AB$ is twice $AC$. $AB=2\,AC=2\sqrt{r^2-d^2}$

Result

AB=2\sqrt{r^2-d^2}

If you know the chord and $d$, the radius is $r=\sqrt{d^2+\left(\tfrac{AB}2\right)^2}$. If you know the chord and $r$, the distance is $d=\sqrt{r^2-\left(\tfrac{AB}2\right)^2}$. These are the three forms of the Pythagoras relation used throughout Exercises 9.1 and 9.2.

> **Remember**
> Use the formula
>
> AB=2\sqrt{r^2-d^2}
>
> only when
>
> d
>
> is the
>
> perpendicular
>
> distance from the centre. For
>
> d=0
>
> it gives
>
> AB=2r
>
> , the diameter.
>

## Applications of Chords and Arcs Perimeter of a semicircle and of a segment · Often examined

### Perimeter of a semicircle

A semicircle is bounded by a straight edge, the diameter $2r$, and a curved edge, half of the circumference.

**Perimeter of a semicircle**

> P=2\times\text{radius}+\text{arc length}=2r+\pi r
>

The arc length is $\pi r$ because a semicircle has central angle $180^\circ$: $\dfrac{180^\circ}{360^\circ}\times2\pi r=\pi r$.

### Perimeter of a segment of a circle

A **segment** is the part of a circle cut off by a chord. Its boundary is the arc and the chord, so

**Perimeter of a segment**

> P=\text{arc length}+\text{chord length}=\dfrac{\theta}{360^\circ}\times2\pi r+2\sqrt{r^2-d^2}
>


![A circular segment: a chord with the arc above it. The arc is labelled arc length and the chord is labelled chord length, both in accent colour.](images/unit-9-chords-and-arcs-of-a-circle-fig24.svg)

*Figure 9.24: the perimeter of a segment is the arc length plus the chord length (both in accent).*


> **In the exam**
> Exercise 9.4 question 5 (iii) asks for the perimeter of the segment along the chord
>
> LM
>
> (find the arc and the chord separately, then add), and question 11 asks for the perimeter of the lower portion of a circular window below the chord
>
> PQ
>
> (that is the
>
> major
>
> segment: major arc plus chord). Question 8 asks for the perimeter of a semicircular window:
>
> 2r+\pi r
>
> .
>

## Applications of Chords and Arcs Area of a sector and of a segment · Often examined

### Area of a sector of a circle

A **sector** is the part of a circle between two radii and the arc they cut off, like a slice of pie. Its area is the same fraction of the area of the circle as its central angle is of $360^\circ$.

### Derivation Area of a sector

**Aim.** Find the area $A$ of a sector of a circle of radius $r$ whose central angle is $\theta$ (in degrees).


![A circle with a shaded sector between two radii with central angle theta and radius r. The arc of the sector is drawn in accent colour.](images/unit-9-chords-and-arcs-of-a-circle-fig25.svg)

*Figure 9.25: a sector of radius r and central angle \theta (shaded). Its arc is in accent.*


1. The whole circle has central angle $360^\circ$ and area $\pi r^2$.
2. The area of a sector is proportional to its central angle. $\dfrac{A}{\pi r^2}=\dfrac{\theta}{360^\circ}$
3. Multiply both sides by $\pi r^2$. $A=\dfrac{\theta}{360^\circ}\times\pi r^2$

Result

A=\dfrac{\theta}{360^\circ}\times\pi r^2

The angle $\theta$ is measured in degrees. A semicircle is the sector with $\theta=180^\circ$, so its area is $\tfrac12\pi r^2$. A quadrant has $\theta=90^\circ$.

#### Example: arc length and area of a sector

Find the length of arc and the area of the sector of a circle with central angle $60^\circ$ and radius $14\,\mathrm{cm}$.

1. Data. $\theta=60^\circ,\qquad r=14\,\mathrm{cm}$
2. Arc length. Use $\pi=\tfrac{22}{7}$. $l=\dfrac{\theta}{360^\circ}\times2\pi r=\dfrac{60^\circ}{360^\circ}\times2\times\dfrac{22}{7}\times14$
3. Simplify: $\tfrac{60}{360}=\tfrac16$ and $2\times\tfrac{22}{7}\times14=88$. $l=\dfrac{88}{6}=14.67\,\mathrm{cm}$
4. Area of the sector. $A=\dfrac{\theta}{360^\circ}\times\pi r^2=\dfrac{60^\circ}{360^\circ}\times\dfrac{22}{7}\times(14)^2$
5. Simplify: $\tfrac{22}{7}\times196=616$. $A=\dfrac{616}{6}=102.67\,\mathrm{cm}^2$

l=14.67\,\mathrm{cm},\qquad A=102.67\,\mathrm{cm}^2

#### Example: cost of a circular decoration piece

A circular decoration piece consists of two equal parts as shown in the figure. Find the length of one part of the piece. What is the cost of the decoration piece at Rs. 8 per centimetre? (Radius $56\,\mathrm{cm}$, marked angle $90^\circ$.)

1. Data: the radius and the marked angle. $r=56\,\mathrm{cm},\qquad\theta=90^\circ$
2. Length of the arc for $90^\circ$ (one quarter of the circle). $l=\dfrac{\theta}{360^\circ}\times2\pi r=\dfrac{90^\circ}{360^\circ}\times2\times\dfrac{22}{7}\times56=\dfrac14\times352=88\,\mathrm{cm}$
3. One part of the piece consists of two such arcs (half of the circle). $\text{Length of one part}=2\times88=176\,\mathrm{cm}$
4. The whole piece has two equal parts. Multiply the total length by the rate. $\text{Cost}=2\times176\times8=\text{Rs. }2{,}816$
5. Check: the whole piece is a complete circle, and $2\pi r=2\times\tfrac{22}{7}\times56=352\,\mathrm{cm}=2\times176$.

\text{Length of one part}=176\,\mathrm{cm},\qquad\text{Cost}=\text{Rs. }2{,}816

> **Tip**
> Choose the value of
>
> \pi
>
> from the numbers. When the radius is a multiple of
>
> 7
>
> (such as
>
> 14
>
> ,
>
> 21
>
> ,
>
> 56
>
> ) use
>
> \pi=\tfrac{22}7
>
> and cancel the
>
> 7
>
> . Otherwise use
>
> \pi\approx3.14
>
> or the
>
> \pi
>
> key of the calculator.
>

### Area of a segment and of a triangle in a circle

Some questions in Exercise 9.4 (question 5 (vi) and question 11) ask for the area of a **segment**, the region between a chord and its arc. It is found from the sector and the triangle formed by the two radii and the chord:

> \text{Area of minor segment}=\text{area of sector }OAB-\text{area of triangle }OAB
>

The triangle $OAB$ has base $AB$ (the chord) and height $d$, so its area is $\tfrac12\times AB\times d$. For a major segment add the triangle instead of subtracting it.

#### Worked example: central angle and area of a sector from its arc

A sector of a circle of radius $12\,\mathrm{cm}$ has an arc of length $8\pi\,\mathrm{cm}$. Find its central angle and its area.

1. Data. $r=12\,\mathrm{cm},\qquad l=8\pi\,\mathrm{cm}$
2. The circumference of the whole circle. $2\pi r=2\pi\times12=24\pi\,\mathrm{cm}$
3. From $l=\dfrac{\theta}{360^\circ}\times2\pi r$ find the fraction of the circle, then $\theta$. $\dfrac{\theta}{360^\circ}=\dfrac{l}{2\pi r}=\dfrac{8\pi}{24\pi}=\dfrac13\;\Rightarrow\;\theta=\dfrac{360^\circ}{3}=120^\circ$
4. Area of the sector. It is one third of the circle. $A=\dfrac{\theta}{360^\circ}\times\pi r^2=\dfrac13\times\pi\times12^2=48\pi\,\mathrm{cm}^2\approx150.8\,\mathrm{cm}^2$
5. Check: put $\theta=120^\circ$ back in the arc formula: $\dfrac{120}{360}\times2\pi\times12=8\pi$, which is the given arc.


![A shaded sector with centre O, radius 12 cm, central angle 120 degrees and the arc of length 8 pi cm in accent colour.](images/unit-9-chords-and-arcs-of-a-circle-fig26.svg)

*Figure 9.26: a sector of radius 12\,\mathrm{cm} whose arc is 8\pi\,\mathrm{cm} has central angle 120^\circ , one third of the circle.*


\theta=120^\circ,\qquad A=48\pi\,\mathrm{cm}^2\approx150.8\,\mathrm{cm}^2

#### Worked example: perimeter and area of a segment

A chord $AB$ of a circle of radius $21\,\mathrm{cm}$ subtends $60^\circ$ at the centre $O$. Find the perimeter and the area of the minor segment cut off by $AB$. Use $\pi=\tfrac{22}7$ and $\sqrt{330.75}\approx18.1865$.

1. The triangle $OAB$ has $OA=OB=21$ and the angle $60^\circ$ between them, so the other two angles are $60^\circ$ each. It is equilateral. $AB=OA=OB=21\,\mathrm{cm}$
2. Check the chord with the formula. The distance is $d^2=21^2-\left(\tfrac{21}2\right)^2=441-110.25=330.75$, so $AB=2\sqrt{r^2-d^2}=2\sqrt{441-330.75}=2\sqrt{110.25}=2\times10.5=21\,\mathrm{cm}$
3. Arc length for $60^\circ$. $l=\dfrac{60^\circ}{360^\circ}\times2\times\dfrac{22}7\times21=\dfrac{132}{6}=22\,\mathrm{cm}$
4. Perimeter of the segment is arc plus chord. $P=22+21=43\,\mathrm{cm}$
5. Area of the sector $OAB$. $\dfrac{60^\circ}{360^\circ}\times\dfrac{22}7\times21^2=\dfrac16\times1386=231\,\mathrm{cm}^2$
6. Area of the triangle $OAB$ from its base $AB$ and its height $d$, the distance of the chord from the centre (found above: $d=\sqrt{330.75}\approx18.1865$). $\tfrac12\times AB\times d=\tfrac12\times21\times18.1865\approx190.96\,\mathrm{cm}^2$
7. Subtract the triangle from the sector. $\text{Segment area}=231-190.96\approx40.04\,\mathrm{cm}^2$


![A circle with centre O and two radii OA and OB of 21 cm making 60 degrees. The shaded region between the chord AB and the arc AB is the segment. The arc and chord are drawn in accent colour and the radii are dashed.](images/unit-9-chords-and-arcs-of-a-circle-fig27.svg)

*Figure 9.27: the minor segment (shaded) is the sector OAB without the triangle OAB . Its boundary (accent) is the arc and the chord.*


P=43\,\mathrm{cm},\qquad\text{Segment area}\approx40.04\,\mathrm{cm}^2

> **Common mistake**
> Do not mix up the three pieces. The
>
> arc
>
> is a curve (length formula), the
>
> sector
>
> is a slice with two radii (area formula
>
> \tfrac{\theta}{360^\circ}\pi r^2
>
> ), and the
>
> segment
>
> lies between the chord and the arc (sector minus triangle). Also never use
>
> \theta
>
> in radians in these formulas: the book works in degrees.
>

> **In the exam**
> Exercise 9.4 mixes these formulas with the chord results of the first part of the unit. Read the figure, write the angle and the radius, then pick the formula for the quantity asked: arc length, chord length, perimeter or area.
>

## Formula sheet

**Arc length**

$$ l=\dfrac{\theta}{360^\circ}\times2\pi r $$
$r$: radius; $\theta$: central angle of the arc in degrees
same unit as $r$

**Chord length**

$$ AB=2\sqrt{r^{2}-d^{2}} $$
$r$: radius; $d$: perpendicular distance of the chord from the centre
same unit as $r$

**Perimeter of a semicircle**

$$ P=2r+\pi r $$
$r$: radius (diameter $2r$ plus arc $\pi r$)
same unit as $r$

**Perimeter of a segment**

$$ P=\dfrac{\theta}{360^\circ}\times2\pi r+2\sqrt{r^{2}-d^{2}} $$
arc length plus chord length; $\theta$ in degrees, $d$ the distance of the chord from the centre
same unit as $r$

**Area of a sector**

$$ A=\dfrac{\theta}{360^\circ}\times\pi r^{2} $$
$r$: radius; $\theta$: central angle in degrees
square units of $r$

## Key terms

- **Chord** — A line segment joining two points of a circle.
- **Non-collinear points** — Points that do not lie on one straight line. One and only one circle passes through three of them.
- **Radial segment** — A line segment from the centre of a circle to a point on the circle, that is, a radius.
- **Equidistant** — At the same distance. The distance of a chord from the centre is the length of the perpendicular from the centre to the chord.
- **Arc** — A part of a circle, written $\widehat{AB}$.
- **Semicircle** — Each of the two equal parts into which a diameter divides a circle. It is named with three letters, the first and third being the ends of the diameter.
- **Minor arc** — An arc included in a semicircle; its central angle is less than $180^\circ$.
- **Major arc** — An arc that includes a semicircle; its central angle is greater than $180^\circ$. It is named with three letters.
- **Central angle** — The angle subtended by an arc at the centre of the circle: its vertex is the centre and its arms pass through the end points of the arc.
- **Congruent arcs** — Two arcs of a circle (or of congruent circles) whose central angles are congruent.
- **Subtend** — A chord or arc subtends an angle at a point when the lines from that point to its end points form the angle.
- **Circular region** — The union of a circle and its interior (a circle is only the boundary).
- **Arc length** — The length of an arc: $l=\dfrac{\theta}{360^\circ}\times2\pi r$.
- **Segment** — The part of a circle cut off by a chord; its perimeter is arc length plus chord length.
- **Sector** — The part of a circle between two radii and their arc; its area is $\dfrac{\theta}{360^\circ}\pi r^2$.

## Exercise 9.1p. 199–200

Perpendicular from the centre to a chord, and the circle through three non-collinear points. Join the centre to an end of the chord to make a right triangle with the radius as hypotenuse, then use $r^2=d^2+\left(\tfrac{c}{2}\right)^2$ (Theorems 9.1 to 9.3).

### Q1

Construct an equilateral triangle with side 5 cm long. Show that one and only one circle can be drawn through the vertices of triangle. What is the radius of circle drawn?

**Solution**

##### Construction

1. Draw $BC=5\,\text{cm}$ with a ruler.
2. With the compass set to $5\,\text{cm}$, put the point on $B$ and draw an arc above $BC$.
3. With the same opening, put the point on $C$ and draw a second arc that cuts the first at $A$.
4. Join $AB$ and $AC$. Triangle $ABC$ is equilateral.
5. Draw the right bisector of $BC$ and the right bisector of $AB$. They meet at one point $O$ only.
6. With centre $O$ and radius $OA$ draw a circle. It also passes through $B$ and $C$.


![Equilateral triangle ABC of side 5 cm with its three perpendicular bisectors meeting at the centre O of the circle through A, B and C.](images/unit-9-chords-and-arcs-of-a-circle-fig28.svg)

*The three perpendicular bisectors of the sides meet at O. The circle (accent) with centre O and radius OA passes through A , B and C .*


##### Why only one circle

1. The centre of any circle through $A$, $B$ and $C$ is at the same distance from $A$ and $B$, so it lies on the right bisector of $AB$. In the same way it lies on the right bisector of $BC$.
2. Two different straight lines meet in only one point, so the centre can only be $O$. Then the radius $OA=OB=OC$ is fixed. Hence one and only one circle passes through the vertices (Theorem 9.1).

##### Radius

1. In an equilateral triangle the right bisector of a side is also the altitude. Find the altitude $AM$ where $M$ is the midpoint of $BC$, so $BM=2.5\,\text{cm}$. $AM=\sqrt{AB^2-BM^2}=\sqrt{25-6.25}=\sqrt{18.75}=4.33\,\text{cm}$
2. The point $O$ is at $\tfrac23$ of the altitude from the vertex (the right bisectors are also the medians, which meet at this point). So the radius is $OA=\dfrac23\times4.33=2.89\,\text{cm}$
3. Check by measuring $OA$ with the ruler on the drawing: it is about $2.9\,\text{cm}$.

r=\dfrac{5}{\sqrt3}\approx2.89\,\text{cm}

**Note.** The book key gives no printed answer for this question. The radius is $\frac{a}{\sqrt3}$ for a side $a$.

### Q2

Given that P is the centre of each of the circles. Find the values of unknown if line segment drawn from the centre of each circle is perpendicular to the chord.

**Solution**

**(i) P is the centre, $PA=5\,\text{cm}$, $PD=3\,\text{cm}$ and $PD\perp AB$. Find $x=DB$.**


![Circle with centre P, radius PA of 5 cm, PD of 3 cm perpendicular to chord AB at D, and x marking DB.](images/unit-9-chords-and-arcs-of-a-circle-fig29.svg)

*Circle with centre P, radius PA of 5 cm, PD of 3 cm perpendicular to chord AB at D, and x marking DB.*


1. The perpendicular from the centre bisects the chord, so $AD=DB=x$ (Theorem 9.3). Triangle $PDA$ has a right angle at $D$.
2. Apply the theorem of Pythagoras in the right triangle $PDA$. $(PA)^2=(PD)^2+(AD)^2$
3. Substitute $PA=5$ and $PD=3$. $5^2=3^2+(AD)^2\;\Rightarrow\;(AD)^2=25-9=16$
4. Take the positive square root. $AD=4\,\text{cm}$
5. Since $DB=AD$, the unknown is $x=DB=4\,\text{cm}$

x=4\,\text{cm}

**(ii) P is the centre, $PF=10\,\text{cm}$, $DF=8\,\text{cm}$ and $PD\perp EF$. Find $y=PD$.**


![Circle with centre P, radius PF of 10 cm, PD of length y perpendicular to chord EF, and DF of 8 cm.](images/unit-9-chords-and-arcs-of-a-circle-fig30.svg)

*Circle with centre P, radius PF of 10 cm, PD of length y perpendicular to chord EF, and DF of 8 cm.*


1. The triangle $PDF$ has a right angle at $D$ and its hypotenuse is the radius $PF$.
2. Apply the theorem of Pythagoras. $(PF)^2=(PD)^2+(DF)^2$
3. Substitute $PF=10$ and $DF=8$. $10^2=y^2+8^2\;\Rightarrow\;y^2=100-64=36$
4. Take the positive square root. $y=6\,\text{cm}$

y=6\,\text{cm}

### Q3

Find the length of diameter CD of the circle when AB = 10 cm, PE = 12 cm. Also find CE.


![Circle with centre P, diameter DC perpendicular to chord AB at E, with AB of 10 cm and PE of 12 cm.](images/unit-9-chords-and-arcs-of-a-circle-fig31.svg)

*Circle with centre P, diameter DC perpendicular to chord AB at E, with AB of 10 cm and PE of 12 cm.*


**Solution**

1. The diameter $CD$ is perpendicular to the chord $AB$ at $E$, so it bisects the chord (Theorem 9.3).
2. Half of the chord is $AE=\dfrac12AB=\dfrac{10}{2}=5\,\text{cm}$
3. Join $P$ to $A$. The triangle $PEA$ has a right angle at $E$, and $PA$ is a radius. Apply the theorem of Pythagoras. $(PA)^2=(PE)^2+(AE)^2=12^2+5^2=144+25=169$
4. Take the square root to get the radius. $PA=13\,\text{cm}$
5. The diameter is twice the radius. $CD=2\times13=26\,\text{cm}$
6. $PC$ is also a radius, and $E$ lies on $PC$ with $PE=12$. So $CE=PC-PE=13-12=1\,\text{cm}$

CD=26\,\text{cm},\quad CE=1\,\text{cm}

**Book answer.** $CD=26$ cm, $CE=1$ cm

### Q4

In the following diagram, OB = 15 cm, OF = 9 cm. Find the length of chord CD given that $\overline{OF}\perp\overline{CD}$.


![Circle with centre O, radius OB of 15 cm, and OF of 9 cm perpendicular to chord CD at F.](images/unit-9-chords-and-arcs-of-a-circle-fig32.svg)

*Circle with centre O, radius OB of 15 cm, and OF of 9 cm perpendicular to chord CD at F.*


**Solution**

1. Join $O$ to $D$. $OD$ is a radius, so $OD=OB=15\,\text{cm}$.
2. In the right triangle $OFD$ (right angle at $F$) use the theorem of Pythagoras. $(FD)^2=(OD)^2-(OF)^2=15^2-9^2=225-81=144$
3. Take the square root. $FD=12\,\text{cm}$
4. $OF\perp CD$ from the centre, so $F$ is the midpoint of $CD$ (Theorem 9.3). $CD=2\times FD=2\times12=24\,\text{cm}$

CD=24\,\text{cm}

**Book answer.** $CD=24$ cm

### Q5

Calculate the length of chord AB in the following diagram if $\overline{OC}\perp\overline{AB}$.


![Circle with centre O(3, 6), radius OA of 13 cm, and OC perpendicular to chord AB, with C(7, 9) on the chord.](images/unit-9-chords-and-arcs-of-a-circle-fig33.svg)

*Circle with centre O(3, 6), radius OA of 13 cm, and OC perpendicular to chord AB, with C(7, 9) on the chord.*


**Solution**

1. The distance $OC$ comes from the distance formula for $O(3,6)$ and $C(7,9)$. $OC=\sqrt{(7-3)^2+(9-6)^2}=\sqrt{16+9}=\sqrt{25}=5\,\text{cm}$
2. $OA$ is a radius, $OA=13\,\text{cm}$. The triangle $OCA$ has a right angle at $C$. Apply the theorem of Pythagoras. $(AC)^2=(OA)^2-(OC)^2=13^2-5^2=169-25=144$
3. Take the square root. $AC=12\,\text{cm}$
4. $OC\perp AB$ from the centre, so $C$ bisects the chord (Theorem 9.3). $AB=2\times AC=2\times12=24\,\text{cm}$

AB=24\,\text{cm}

**Book answer.** $AB=24$ cm

**Note.** The figure is not drawn to scale: the coordinates give $OC=5$ cm, which is what the question needs.

### Q6

Construct a rectangle EFGH such that EF = 6 cm and FG = 4 cm. Draw a circle passing through its vertices and prove that it is the only circle that can be drawn through vertices.

**Solution**

##### Construction

1. Draw $EF=6\,\text{cm}$.
2. At $F$ draw a perpendicular to $EF$ and mark $FG=4\,\text{cm}$ on it. At $E$ draw a perpendicular and mark $EH=4\,\text{cm}$.
3. Join $GH$. $EFGH$ is the required rectangle.
4. Draw the diagonals $EG$ and $FH$. They meet at $O$.
5. With centre $O$ and radius $OE$ draw a circle. It passes through $F$, $G$ and $H$.


![Rectangle EFGH, 6 cm by 4 cm, with its diagonals meeting at O and the circle through E, F, G and H.](images/unit-9-chords-and-arcs-of-a-circle-fig34.svg)

*The diagonals EG and FH meet at O . The circle (accent) through all four vertices has centre O .*


##### Proof that it is the only circle

1. The diagonals of a rectangle are equal and bisect each other, so $OE=OF=OG=OH$. Hence the circle with centre $O$ passes through all four vertices.
2. Take the three vertices $E$, $F$, $G$. They are not on a line, so by Theorem 9.1 one and only one circle passes through them. This circle is the circle of centre $O$.
3. The fourth vertex $H$ is on this circle, so every circle through the four vertices is this same circle. Hence it is the only circle that can be drawn through the vertices.
4. Radius: in the right triangle $EFG$, $EG^2=EF^2+FG^2$. $EG=\sqrt{6^2+4^2}=\sqrt{52}=2\sqrt{13}\,\text{cm},\quad OE=\tfrac12EG=\sqrt{13}\approx3.61\,\text{cm}$

**Book answer.** As the circle has only one centre $O$, one and only one circle can pass through the vertices of the rectangle.

### Q7

Take four non collinear points A, B, C and D such that AB = BC = DB = 4cm. Draw all possible circles that can pass through A, C and D.

**Solution**

1. Given $AB=BC=DB=4\,\text{cm}$. A point at the same distance from $A$, $C$ and $D$ is the centre of a circle through them. $BA=BC=BD=4\,\text{cm}$
2. So the circle with centre $B$ and radius $4\,\text{cm}$ passes through $A$, $C$ and $D$.
3. A, C and D are three different points of one circle. A line meets a circle in at most two points, so the three points cannot be on one line: they are non-collinear.
4. By Theorem 9.1, one and only one circle passes through three non-collinear points. So the circle with centre $B$ is the only possible circle.


![Point B with segments BA, BC and BD each marked 4 cm, and the circle with centre B through A, C and D.](images/unit-9-chords-and-arcs-of-a-circle-fig35.svg)

*B is the same distance 4\,\text{cm} from A , C and D , so the circle (accent) with centre B and radius 4\,\text{cm} passes through all three.*


\text{one circle only: centre }B,\ \text{radius }4\,\text{cm}

**Book answer.** As the circle has only one centre $B$, one and only one circle can pass through the points $A$, $C$ and $D$.

### Q8

In the diagram, PU = 16 cm and RS = 10 cm. (i) Express OU in terms of radius r. (ii) Form an equation in r and solve it to find radius r. Hint: 16 − OU = r

**Solution**


![Circle with horizontal diameter PQ and vertical chord RS meeting PQ at U, with centre O and radius OR labelled r.](images/unit-9-chords-and-arcs-of-a-circle-fig36.svg)

*PQ is a diameter. RS is perpendicular to it at U , so RU=US=5\,\text{cm} .*


##### (i) OU in terms of r

1. The diameter $PQ$ is made of $PO$ and $OU$ and $U$ lies beyond $O$ towards $Q$. $PO$ is a radius $r$. $PU=PO+OU=r+OU=16$
2. Solve for $OU$. $OU=16-r$

##### (ii) Equation in r and its solution

1. The diameter $PQ$ is perpendicular to the chord $RS$, so it bisects it (Theorem 9.2 and 9.3). $RU=\dfrac{RS}{2}=\dfrac{10}{2}=5\,\text{cm}$
2. In the right triangle $OUR$, $OR=r$ is the hypotenuse. $(OR)^2=(OU)^2+(RU)^2\;\Rightarrow\;r^2=(16-r)^2+5^2$
3. Expand the bracket. $r^2=256-32r+r^2+25$
4. The $r^2$ cancels on both sides. $32r=281$
5. Divide. $r=\dfrac{281}{32}=8.78\,\text{cm}\approx8.8\,\text{cm}$
6. Check: $OU=16-8.78=7.22$ and $\sqrt{7.22^2+5^2}=\sqrt{77.1}=8.78$.

OU=16-r,\quad r=8.8\,\text{cm}

**Book answer.** (i) $OU=16-r$ (ii) $r^2=5^2+(16-r)^2$; $r=8.8$ cm

**Note.** The hint "$16-OU=r$" is the same as $OU=16-r$.

### Q9

In the following diagram, AB = 16 cm, DE = 4 cm. Find the radius of the circle.


![Circle with centre P, diameter CD perpendicular to chord AB at E, with AB of 16 cm and DE of 4 cm.](images/unit-9-chords-and-arcs-of-a-circle-fig37.svg)

*Circle with centre P, diameter CD perpendicular to chord AB at E, with AB of 16 cm and DE of 4 cm.*


**Solution**

1. The diameter $CD$ is perpendicular to $AB$, so $E$ is the midpoint of $AB$. $AE=\dfrac{AB}{2}=8\,\text{cm}$
2. Let the radius be $r$. Then $PD=PA=r$. $E$ lies on $PD$ and $DE=4$, so $PE=PD-DE=r-4$
3. The triangle $PEA$ has a right angle at $E$. $(PA)^2=(PE)^2+(AE)^2\;\Rightarrow\;r^2=(r-4)^2+8^2$
4. Expand. $r^2=r^2-8r+16+64$
5. Cancel $r^2$ and solve. $8r=80\;\Rightarrow\;r=10\,\text{cm}$

r=10\,\text{cm}

**Book answer.** $r=10$ cm

**Note.** The book prints "DE 4= cm", a misprint for $DE=4$ cm.

### Q10

Given that diameter and chord of a circle are 10 cm and 8 cm long respectively. The diameter bisects the chord and the distance between chord and centre of the circle is 3 cm. Show that the diameter bisects the chord perpendicularly.

**Solution**


![Circle with diameter AB, chord CD of 8 cm, M the midpoint of CD, OM of 3 cm and OC of 5 cm.](images/unit-9-chords-and-arcs-of-a-circle-fig38.svg)

*OM=3\,\text{cm} , CM=4\,\text{cm} and OC=5\,\text{cm} : the sides of triangle OCM form the Pythagorean triple 3,4,5 .*


1. The diameter is $AB=10\,\text{cm}$, so the radius is $OC=\dfrac{10}{2}=5\,\text{cm}$
2. The diameter bisects the chord $CD=8\,\text{cm}$ at $M$, and the distance of the chord from the centre is $OM=3\,\text{cm}$. $CM=\dfrac{8}{2}=4\,\text{cm}$
3. Test the triangle $OCM$ with the converse of the theorem of Pythagoras. $OM^2+CM^2=3^2+4^2=9+16=25=5^2=OC^2$
4. The sides satisfy Pythagoras, so the triangle is right angled at $M$. $\angle OMC=90^\circ$
5. Hence $AB\perp CD$: the diameter bisects the chord perpendicularly.

**Book answer.** The sides of triangle $OCM$ satisfy the Pythagorean triplet $(3,4,5)$. Therefore $\angle OMC=90^\circ$, proving the result.

### Q11

In the figure O is centre of the circle. AB is the chord and CD ⊥ AB passes through centre. Show that AC = BC.


![Circle with centre O, chord AB, and CD perpendicular to AB through the centre, with the triangle ACB drawn.](images/unit-9-chords-and-arcs-of-a-circle-fig39.svg)

*Circle with centre O, chord AB, and CD perpendicular to AB through the centre, with the triangle ACB drawn.*


**Solution**

1. Compare the triangles $ACD$ and $BCD$. $CD$ passes through the centre and is perpendicular to the chord $AB$, so it bisects $AB$ (Theorem 9.2 and 9.3). $AD=BD$
2. The side $CD$ is common to both triangles. $CD=CD$
3. $CD\perp AB$, so the angles at $D$ are right angles. $\angle ADC=\angle BDC=90^\circ$
4. Two sides and the included angle are equal (SAS postulate). $\triangle ACD\cong\triangle BCD$
5. Corresponding sides of congruent triangles are equal. $AC=BC$

Hence $AC=BC$, as required.

**Book answer.** Prove $\triangle ACD\cong\triangle BCD$ with the help of the SAS postulate, then $AC=BC$.

## Exercise 9.2p. 202–203

Equal chords and their distances from the centre, and parallel chords. For two parallel chords, the perpendicular from the centre meets both. Add the two distances when the chords are on opposite sides of the centre and subtract them when they are on the same side (Theorems 9.4 and 9.5).

### Q1

In the figure, O is centre of the circle and ∠COF = 150°. Find the values of ∠OCF and ∠CFD.


![Circle with centre O, chord AB with foot C of the perpendicular from O, chord CD with foot F, and angle COF of 150 degrees.](images/unit-9-chords-and-arcs-of-a-circle-fig40.svg)

*The accent lines are the perpendiculars OC and OF from the centre to the chords AB and CD .*


**Solution**

1. The figure shows $AB=CD$, with $OC\perp AB$ and $OF\perp CD$. Equal chords are equidistant from the centre (Theorem 9.4), so $OC=OF$
2. Hence triangle $OCF$ is isosceles and its base angles are equal. Use the angle sum of a triangle, with $\angle OCF=\angle OFC$. $\angle OCF+\angle OFC+\angle COF=180^\circ$
3. Substitute $\angle COF=150^\circ$. $2\angle OCF=180^\circ-150^\circ=30^\circ\;\Rightarrow\;\angle OCF=15^\circ$
4. $OF\perp CD$, so $\angle OFD=90^\circ$. The segment $FC$ lies inside this right angle, and $\angle OFC=15^\circ$, so the rest of the right angle is $\angle CFD$. $\angle CFD=\angle OFD-\angle OFC=90^\circ-15^\circ=75^\circ$

\angle OCF=15^\circ,\quad\angle CFD=75^\circ

**Book answer.** $\angle OCF=15^\circ$, $\angle CFD=75^\circ$

**Note.** The book labels two different points $C$ (the foot on $AB$ and the lower end of the second chord). Here $C$ means the foot on $AB$. The question does not say $AB=CD$, but the key value $15^\circ$ needs $OC=OF$, which holds for the equal chords drawn.

### Q2

Two circles of radius 3 cm each are drawn with centres P and Q. AB and CD are their chords such that AB = CD = 4 cm. Find shortest distances of the chords from the respective centres. Are they equal?


![Two circles of radius 3 cm, each with a chord of 4 cm and the perpendicular from the centre to the chord.](images/unit-9-chords-and-arcs-of-a-circle-fig41.svg)

*Two circles of radius 3 cm, each with a chord of 4 cm and the perpendicular from the centre to the chord.*


**Solution**

1. Let $E$ and $F$ be the feet of the perpendiculars from $P$ and $Q$ to the chords. The shortest distance of a point from a line is the perpendicular distance.
2. The perpendicular from the centre bisects the chord (Theorem 9.3). $AE=\dfrac{AB}{2}=2\,\text{cm},\qquad CF=\dfrac{CD}{2}=2\,\text{cm}$
3. Right triangle $PEA$, with $PA=3$ the radius. $PE=\sqrt{PA^2-AE^2}=\sqrt{3^2-2^2}=\sqrt{5}\approx2.24\,\text{cm}$
4. Right triangle $QFC$ with $QC=3$ and $CF=2$. $QF=\sqrt{QC^2-CF^2}=\sqrt{9-4}=\sqrt5\approx2.24\,\text{cm}$
5. The two distances are equal. This agrees with Theorem 9.4: equal chords of congruent circles are equidistant from their centres.

PE=QF=\sqrt5\approx2.24\,\text{cm};\ \text{yes, they are equal}

**Book answer.** $2.24$ cm; yes, they are equal.

### Q3

Find the distance between two chords PQ and RS of circle shown in the adjoining figure if: PQ = 6 cm, RS = 8 cm and radius = 5 cm


![Circle with centre A and radius 5 cm, with chord PQ of 6 cm above the centre and chord RS of 8 cm below it, both perpendicular to the line through A.](images/unit-9-chords-and-arcs-of-a-circle-fig42.svg)

*Circle with centre A and radius 5 cm, with chord PQ of 6 cm above the centre and chord RS of 8 cm below it, both perpendicular to the line through A.*


**Solution**

1. $PQ\parallel RS$, and $AT\perp PQ$, $AU\perp RS$, so $T$, $A$ and $U$ lie on one straight line. The chords are on opposite sides of $A$, so the distance between them is $TU=TA+AU$
2. The perpendicular from the centre bisects the chord. $PT=\dfrac{6}{2}=3\,\text{cm},\qquad RU=\dfrac{8}{2}=4\,\text{cm}$
3. Right triangle $ATP$, with $AP=5$ the radius. $AT=\sqrt{AP^2-PT^2}=\sqrt{25-9}=\sqrt{16}=4\,\text{cm}$
4. Right triangle $AUR$, with $AR=5$. $AU=\sqrt{AR^2-RU^2}=\sqrt{25-16}=\sqrt9=3\,\text{cm}$
5. Add the two distances. $TU=AT+AU=4+3=7\,\text{cm}$

7\,\text{cm}

**Book answer.** $7$ cm

### Q4

Given that O is the centre of each of the circles. Find the values of unknown. All dimensions are in cm.

**Solution**

**(i) Find $a$ and $y$ (all dimensions in cm).**


![Circle with centre O: a chord of 18, a radius of 15 to one end of it, and a chord of 24 with its perpendicular a from O.](images/unit-9-chords-and-arcs-of-a-circle-fig43.svg)

*Circle with centre O: a chord of 18, a radius of 15 to one end of it, and a chord of 24 with its perpendicular a from O.*


1. The lower chord is $24$, and the perpendicular $a$ from $O$ bisects it, so its half is $12$. $\text{half chord}=\dfrac{24}{2}=12$
2. The radius is $15$. In the right triangle with hypotenuse $15$ and one side $12$, the other side is $a$. $a=\sqrt{15^2-12^2}=\sqrt{225-144}=\sqrt{81}=9$
3. For the angle $y$: the upper chord is $18$, so its half is $9$. The distance $h$ from $O$ to this chord is $h=\sqrt{15^2-9^2}=\sqrt{225-81}=\sqrt{144}=12$
4. In the right triangle formed by $O$, the foot on the upper chord and the end of the chord, the side opposite $y$ is $h$ and the hypotenuse is the radius $15$. $\sin y=\dfrac{h}{15}=\dfrac{12}{15}=0.8$
5. Find the angle with a calculator. $y=\sin^{-1}(0.8)=53.13^\circ\approx53^\circ$

a=9\,\text{cm},\quad y=53^\circ

**(ii) Find $a$, $x$ and $y$ (all dimensions in cm).**


![Circle with centre O: two chords of 12, the distance 6 from O to one chord, the distance a from O to the other, a radius y to one end of the upper chord, and the angle x between that radius and the chord.](images/unit-9-chords-and-arcs-of-a-circle-fig44.svg)

*Circle with centre O: two chords of 12, the distance 6 from O to one chord, the distance a from O to the other, a radius y to one end of the upper chord, and the angle x between that radius and the chord.*


1. The lower chord of length $12$ is at distance $6$ from $O$. Its half is $6$, and the radius is the hypotenuse of the right triangle with sides $6$ and $6$. $r=\sqrt{6^2+6^2}=\sqrt{72}=6\sqrt2\approx8.49$
2. The two chords are equal ($12=12$). Equal chords are equidistant from the centre (Theorem 9.4). $a=6$
3. $y$ is a radius, so $y=r=6\sqrt2\approx8.49$
4. For $x$: in the right triangle formed by $O$, the foot of $a$ and the end of the chord, the side opposite $x$ is $a=6$ and the hypotenuse is $r=6\sqrt2$. $\sin x=\dfrac{6}{6\sqrt2}=\dfrac1{\sqrt2}\;\Rightarrow\;x=45^\circ$

a=6\,\text{cm},\ x=45^\circ,\ y=6\sqrt2\approx8.49\,\text{cm}

**Note.** In part (i) the 15 is a radius and $y$ is the angle between that radius and the chord of 18, which gives the key value $53^\circ$. In part (ii) $x$ is the angle between the radius $y$ and the upper chord of 12.

### Q5

Two parallel chords of lengths 24 cm and 12 cm are drawn on the opposite sides of a circle of radius 13 cm. Find the distance between the chords.

**Solution**


![Circle of radius 13 cm with a chord of 24 cm above the centre and a parallel chord of 12 cm below it.](images/unit-9-chords-and-arcs-of-a-circle-fig45.svg)

*The chords are on opposite sides of the centre, so the distance between them is the sum OM+ON .*


1. Let $AB=24$ and $CD=12$. Draw the perpendicular from $O$. It is perpendicular to both parallel chords, meets them at $M$ and $N$, and bisects each. $BM=12\,\text{cm},\quad DN=6\,\text{cm}$
2. Right triangle $OMB$ with $OB=13$. $OM=\sqrt{13^2-12^2}=\sqrt{169-144}=5\,\text{cm}$
3. Right triangle $OND$ with $OD=13$ and $ND=6$. $ON=\sqrt{13^2-6^2}=\sqrt{169-36}=\sqrt{133}=11.53\,\text{cm}$
4. The chords lie on opposite sides of $O$, so add. $MN=OM+ON=5+11.53=16.53\,\text{cm}$

5+\sqrt{133}\approx16.53\,\text{cm}

**Book answer.** $16.53$ cm

### Q6

AB is chord of a bigger circle of radius 10 cm centered at O. Find the radius of the smaller circle passing through midpoint of AB. Also find the difference of radii of both circles.

**Solution**


![Circle of radius 10 cm with chord AB of 16 cm, and a smaller concentric circle through the midpoint M of AB.](images/unit-9-chords-and-arcs-of-a-circle-fig46.svg)

*The smaller circle (accent) has the same centre O and passes through the midpoint M of AB .*


1. The smaller circle has centre $O$ and passes through the midpoint $M$ of $AB$, so its radius is $OM$. $\text{radius of smaller circle}=OM$
2. $M$ is the midpoint of the chord, so $OM\perp AB$ (Corollary of Theorem 9.2). Also $AM=\tfrac12AB$. $AM=\dfrac{16}{2}=8\,\text{cm}$
3. Right triangle $OMA$ with $OA=10$. $OM=\sqrt{OA^2-AM^2}=\sqrt{100-64}=\sqrt{36}=6\,\text{cm}$
4. Difference of the radii of the two circles. $10-6=4\,\text{cm}$

6\,\text{cm},\quad\text{difference}=4\,\text{cm}

**Book answer.** $6$ cm, $4$ cm

### Q7

Two parallel chords of lengths 18 cm and 80 cm are drawn on the same side of a circle of radius 41 cm. Find the distance between the chords.

**Solution**


![Circle of radius 41 cm with parallel chords of 80 cm and 18 cm on the same side of the centre.](images/unit-9-chords-and-arcs-of-a-circle-fig47.svg)

*Both chords are on the same side of the centre, so the distance between them is the difference ON-OM .*


1. Let $AB=80$ and $CD=18$. The perpendicular from $O$ meets them at $M$ and $N$ and bisects them. $AM=40\,\text{cm},\quad CN=9\,\text{cm}$
2. Right triangle $OMA$ with $OA=41$. $OM=\sqrt{41^2-40^2}=\sqrt{1681-1600}=\sqrt{81}=9\,\text{cm}$
3. Right triangle $ONC$ with $OC=41$. $ON=\sqrt{41^2-9^2}=\sqrt{1681-81}=\sqrt{1600}=40\,\text{cm}$
4. The chords are on the same side of $O$, so subtract. $MN=ON-OM=40-9=31\,\text{cm}$

31\,\text{cm}

**Book answer.** $31$ cm

### Q8

Two parallel chords AB and CD are 4 cm apart and lie on the opposite sides of the centre of a circle. If AB = 2 cm and CD = 6 cm, find the radius of the circle.

**Solution**


![Circle with parallel chords AB of 2 cm and CD of 6 cm on opposite sides of the centre O, 4 cm apart.](images/unit-9-chords-and-arcs-of-a-circle-fig48.svg)

*The chords are 4 cm apart on opposite sides of the centre: OM+ON=4 .*


1. Let $r$ be the radius and $OM=x$ the distance from $O$ to the chord $AB$ of $2$ cm. The chords are on opposite sides of $O$ and $4$ cm apart, so the distance from $O$ to $CD$ is $ON=4-x$
2. The perpendicular bisects each chord. $AM=\dfrac22=1\,\text{cm},\qquad CN=\dfrac62=3\,\text{cm}$
3. Right triangles $OMA$ and $ONC$ both have hypotenuse $r$. $r^2=x^2+1^2\qquad\text{and}\qquad r^2=(4-x)^2+3^2$
4. Equate the two values of $r^2$ and expand. $x^2+1=16-8x+x^2+9$
5. The $x^2$ cancels. Solve for $x$. $8x=24\;\Rightarrow\;x=3\,\text{cm}$
6. Find the radius. $r^2=3^2+1^2=10\;\Rightarrow\;r=\sqrt{10}\approx3.16\,\text{cm}$
7. Check with the second chord: $ON=4-3=1$ and $1^2+3^2=10$.

r=\sqrt{10}\approx3.16\,\text{cm}

**Book answer.** $\sqrt{10}$ cm $=3.16$ cm

### Q9

PQ and RS are two parallel chords lying on the same side of the centre of a circle and are 2 cm apart. If PQ = 8 cm and RS = 10 cm, find the radius of the circle.

**Solution**


![Circle with parallel chords RS of 10 cm and PQ of 8 cm on the same side of the centre O, 2 cm apart.](images/unit-9-chords-and-arcs-of-a-circle-fig49.svg)

*Both chords are on the same side of the centre, 2 cm apart.*


1. Let the distance from $O$ to the longer chord $RS$ be $x$. The chords are on the same side of $O$ and $2$ cm apart, and the shorter chord is farther from the centre, so the distance from $O$ to $PQ$ is $x+2$
2. The perpendicular bisects each chord. $\dfrac{RS}{2}=5\,\text{cm},\qquad\dfrac{PQ}{2}=4\,\text{cm}$
3. Pythagoras in the two right triangles, both with hypotenuse $r$. $r^2=x^2+5^2\qquad\text{and}\qquad r^2=(x+2)^2+4^2$
4. Equate and expand. $x^2+25=x^2+4x+4+16$
5. The $x^2$ cancels. Solve. $4x=5\;\Rightarrow\;x=1.25\,\text{cm}$
6. Find the radius. $r^2=1.25^2+25=26.5625\;\Rightarrow\;r=\sqrt{26.5625}\approx5.15\,\text{cm}$
7. Check with the other chord: $(1.25+2)^2+16=10.5625+16=26.5625$.

r\approx5.15\,\text{cm}

**Book answer.** $5.15$ cm

## Exercise 9.3p. 207–209

Arcs, chords and central angles. Equal arcs, equal chords and equal central angles go together, and a greater arc has a greater chord and a greater angle (Theorems 9.6 to 9.9). Use the angle at the centre being double the angle at the circumference for angle problems.

### Q1

In the figure, chord AB = chord BC. (i) Is $\widehat{AB}=\widehat{BC}$? (ii) Is ∠APB = ∠BPC? (iii) If $\widehat{AB}<\widehat{AD}$, then what is relation between corresponding chords?


![Circle with centre P, chords AB and BC equal, and a chord AD longer than AB.](images/unit-9-chords-and-arcs-of-a-circle-fig50.svg)

*Circle with centre P, chords AB and BC equal, and a chord AD longer than AB.*


**Solution**

**(i) Is $\widehat{AB}=\widehat{BC}$?**

1. Given: chord $AB=$ chord $BC$.
2. If two chords of a circle are equal, their corresponding arcs are congruent (Theorem 9.7).
3. So the minor arcs $\widehat{AB}$ and $\widehat{BC}$ are equal.

\text{Yes, }\widehat{AB}=\widehat{BC}

**(ii) Is $\angle APB=\angle BPC$?**

1. Equal chords of a circle subtend equal angles at the centre (Theorem 9.8).
2. $AB=BC$, so the angles they subtend at the centre $P$ are equal.
3. Hence $\angle APB=\angle BPC$

\text{Yes, }\angle APB=\angle BPC

**(iii) If $\widehat{AB}<\widehat{AD}$, then what is the relation between the corresponding chords?**

1. If two arcs of a circle are unequal, the chord and the angle corresponding to the greater arc are greater (Key fact on page 207).
2. $\widehat{AB}$ is the smaller arc, so its chord is the smaller chord.
3. Hence $\text{chord }AB<\text{chord }AD$

\text{chord }AB<\text{chord }AD

### Q2

In the figure, $\widehat{AC}=\widehat{BD}$. Prove that: $\overline{AB}\parallel\overline{CD}$

**Solution**


![Circle with centre O, chords AB and CD, and equal arcs AC and BD on the left and right.](images/unit-9-chords-and-arcs-of-a-circle-fig51.svg)

*Circle with centre O, chords AB and CD, and equal arcs AC and BD on the left and right.*


1. Join $O$ to $A$, $B$, $C$, $D$ and join $B$ to $C$. Given arc $\widehat{AC}=$ arc $\widehat{BD}$. Equal arcs have equal central angles (definition of congruent arcs). $\angle AOC=\angle BOD$
2. The angle at the centre is double the angle at a point on the circumference standing on the same arc. The angle $\angle ABC$ stands on arc $AC$ and $\angle BCD$ stands on arc $BD$. $\angle ABC=\tfrac12\angle AOC,\qquad\angle BCD=\tfrac12\angle BOD$
3. The right-hand sides are equal, so $\angle ABC=\angle BCD$
4. These two angles are alternate angles made by the transversal $BC$ with the lines $AB$ and $CD$. Equal alternate angles mean the lines are parallel. $\overline{AB}\parallel\overline{CD}$

Hence $\overline{AB}\parallel\overline{CD}$.

### Q3

In the given figure, chords AB and CD intersect at P. If AB = CD, then prove that: $\widehat{AB}=\widehat{CD}$

**Solution**


![Circle with centre O and equal chords AB and CD meeting at P inside the circle.](images/unit-9-chords-and-arcs-of-a-circle-fig52.svg)

*Circle with centre O and equal chords AB and CD meeting at P inside the circle.*


1. Given: chords $AB$ and $CD$ of the same circle are equal. $AB=CD$
2. If two chords of a circle are equal, then their corresponding arcs (minor, major or semicircle) are congruent (Theorem 9.7). $\text{minor arc }\widehat{AB}=\text{minor arc }\widehat{CD}$

Hence $\widehat{AB}=\widehat{CD}$. The point where the chords meet does not matter: Theorem 9.7 applies to any two equal chords of a circle.

### Q4

Consider two circles of radii 2 cm and 4 cm centered at P and Q respectively. $\widehat{AB}$ and $\widehat{CD}$ are their arcs such that ∠APB = ∠CQD. i. Are $\widehat{AB}$ and $\widehat{CD}$ congruent? ii. What is relation between the lengths of $\widehat{AB}$ and $\widehat{CD}$? iii. Show that ΔAPB ~ ΔCQD

**Solution**


![Two circles of radii 2 cm and 4 cm with centres P and Q, with arcs AB and CD subtending equal angles at their centres.](images/unit-9-chords-and-arcs-of-a-circle-fig53.svg)

*Two circles of radii 2 cm and 4 cm with centres P and Q, with arcs AB and CD subtending equal angles at their centres.*


**(i) Are the arcs congruent?**

1. Two arcs are congruent when their central angles are equal and they belong to the same circle or to congruent circles (page 204).
2. Here $\angle APB=\angle CQD$, but the circles have different radii ($2$ cm and $4$ cm), so the circles are not congruent.
3. Hence the arcs are **not** congruent: $\widehat{AB}$ is smaller than $\widehat{CD}$.

**(ii) Relation between the lengths**

1. Let the common central angle be $\theta$. Use arc length $l=\dfrac{\theta}{360^\circ}\times2\pi r$. $\widehat{AB}=\dfrac{\theta}{360^\circ}\times2\pi(2),\qquad\widehat{CD}=\dfrac{\theta}{360^\circ}\times2\pi(4)$
2. Divide the two lengths. Everything cancels except the radii. $\dfrac{\widehat{AB}}{\widehat{CD}}=\dfrac24=\dfrac12$
3. The lengths of the arcs are in the ratio $1:2$, the same as the ratio of the radii. The arc lengths are proportional to the radii.

**(iii) Show that triangle APB is similar to triangle CQD**

1. $PA=PB=2$ and $QC=QD=4$ (radii). The sides containing the equal angles are in the same ratio. $\dfrac{PA}{QC}=\dfrac24=\dfrac12,\qquad\dfrac{PB}{QD}=\dfrac24=\dfrac12$
2. The angles between these sides are equal (given). $\angle APB=\angle CQD$
3. Two sides in proportion and the included angles equal (SAS similarity). $\triangle APB\sim\triangle CQD$

\text{(i) no, (ii) lengths in the ratio }1:2,\ \text{(iii) }\triangle APB\sim\triangle CQD

**Book answer.** (i) no (ii) both are proportional

**Note.** The two arcs have the same central angle but not the same size, which is why they are similar (same shape) but not congruent.

### Q5

O is centre of two concentric circles of radii 3 cm and 6 cm. OA and OB are radii of larger circle and they meet smaller circle at C and D respectively. i. Are $\overline{AB}$ and $\overline{CD}$ parallel? ii. If AB = 8 cm, then find CD. iii. Find distance between $\overline{AB}$ and $\overline{CD}$.

**Solution**


![Two concentric circles with centre O and radii 3 cm and 6 cm; OA and OB are radii of the larger circle meeting the smaller circle at C and D.](images/unit-9-chords-and-arcs-of-a-circle-fig54.svg)

*Two concentric circles with centre O and radii 3 cm and 6 cm; OA and OB are radii of the larger circle meeting the smaller circle at C and D.*


**(i) Are AB and CD parallel?**

1. $C$ and $D$ are the midpoints of $OA$ and $OB$, since $OC=3$ and $OA=6$. $\dfrac{OC}{OA}=\dfrac36=\dfrac12,\qquad\dfrac{OD}{OB}=\dfrac36=\dfrac12$
2. Triangles $OCD$ and $OAB$ have the angle at $O$ common and the sides around it in the same ratio, so they are similar (SAS).
3. Corresponding angles of similar triangles are equal. $\angle OCD=\angle OAB$
4. These are corresponding angles on the transversal $OA$, so $\overline{CD}\parallel\overline{AB}$. Yes, they are parallel.

**(ii) Find CD**

1. From the similarity the sides are in the ratio $1:2$. $\dfrac{CD}{AB}=\dfrac{OC}{OA}=\dfrac12$
2. Substitute $AB=8$. $CD=\dfrac12\times8=4\,\text{cm}$

**(iii) Distance between AB and CD**

1. Let the perpendicular from $O$ meet $AB$ at $M$ and $CD$ at $N$. It is perpendicular to both parallel chords, and bisects them: $AM=4$ and $CN=2$.
2. Right triangle $OMA$ with $OA=6$. $OM=\sqrt{OA^2-AM^2}=\sqrt{36-16}=\sqrt{20}=4.47\,\text{cm}$
3. Right triangle $ONC$ with $OC=3$. $ON=\sqrt{OC^2-CN^2}=\sqrt{9-4}=\sqrt5=2.24\,\text{cm}$
4. Both chords are on the same side of $O$, so subtract. $MN=OM-ON=4.47-2.24=2.24\,\text{cm}$

\text{(i) yes, (ii) }CD=4\,\text{cm},\ \text{(iii) }\sqrt5\approx2.24\,\text{cm}

**Book answer.** (i) yes (ii) $CD=4$ cm (iii) $2.24$ cm

### Q6

The length of an arc of a circle is 4 cm and its central angle is of measure 60°. Find central angle of the arc whose length is 8 cm.

**Solution**

1. Arc length is proportional to the central angle in the same circle ($l=\dfrac{\theta}{360^\circ}\times2\pi r$ and $2\pi r$ does not change). $\dfrac{l_1}{\theta_1}=\dfrac{l_2}{\theta_2}$
2. Substitute $l_1=4$ cm, $\theta_1=60^\circ$, $l_2=8$ cm. $\dfrac{4}{60^\circ}=\dfrac{8}{\theta_2}$
3. Cross-multiply and solve. $\theta_2=\dfrac{8\times60^\circ}{4}=120^\circ$
4. The arc is twice as long, so its central angle is twice as large.

120^\circ

**Book answer.** $120^\circ$

### Q7

Given that M is a point on a circle centered at P. If M is equidistant from the two radii PE and PF, show that $\widehat{ME}=\widehat{MF}$.

**Solution**


![Circle with centre P, radii PE and PF, a point M on the circle between E and F, and perpendiculars MX and MY from M to the two radii.](images/unit-9-chords-and-arcs-of-a-circle-fig55.svg)

*M is equidistant from the radii PE and PF : MX=MY .*


1. Draw $MX\perp PE$ and $MY\perp PF$. The distance of $M$ from a radius is the length of the perpendicular, and $M$ is equidistant from the two radii. $MX=MY$
2. Compare the right triangles $PXM$ and $PYM$. They share the hypotenuse. $PM=PM$
3. Right angle, hypotenuse and one side equal (RHS). $\triangle PXM\cong\triangle PYM$
4. Corresponding angles of congruent triangles are equal. $\angle MPE=\angle MPF$
5. These are the angles at the centre of the arcs $\widehat{ME}$ and $\widehat{MF}$. Arcs with equal angles at the centre are congruent. $\widehat{ME}=\widehat{MF}$

### Q8

Consider two circles centered at A and B respectively. $\overline{CD}$ and $\overline{EF}$ are their chords such that CD = 12 cm, EF = 8 cm and ∠CAD = ∠EBF. Find radius of circle A if radius of circle B is 4 cm.

**Solution**


![Two circles with centres A and B, chords CD and EF, and equal angles CAD and EBF at the centres.](images/unit-9-chords-and-arcs-of-a-circle-fig56.svg)

*Not to scale: the equal angles at the centres make the two isosceles triangles similar.*


1. Compare $\triangle ACD$ and $\triangle BEF$. $AC=AD$ and $BE=BF$ are radii, so both triangles are isosceles with the apex angle at the centre.
2. The apex angles are equal (given). $\angle CAD=\angle EBF$
3. In isosceles triangles with equal apex angles the base angles are equal too, because each base angle is $\tfrac12(180^\circ-\text{apex angle})$. All three angles agree, so the triangles are similar. $\triangle ACD\sim\triangle BEF$
4. Corresponding sides of similar triangles are in the same ratio. Let the radius of circle $A$ be $r$. $\dfrac{AC}{BE}=\dfrac{CD}{EF}\;\Rightarrow\;\dfrac{r}{4}=\dfrac{12}{8}$
5. Solve. $r=\dfrac{12\times4}{8}=6\,\text{cm}$

> **Note**
> With radius
>
> 4
>
> cm, the longest chord of circle
>
> B
>
> is its diameter,
>
> 8
>
> cm. So
>
> EF=8
>
> cm means
>
> \angle EBF=180^\circ
>
> and
>
> \angle CAD=180^\circ
>
> , i.e.
>
> CD
>
> is a diameter of circle
>
> A
>
> and
>
> r=\tfrac{12}{2}=6
>
> cm. The answer is the same, but the figure cannot be drawn to scale.
>

6\,\text{cm}

**Book answer.** $6$ cm

### Q9

In the figure, ABDC is cyclic quadrilateral such that: AB = CD. Prove that: AC = BD

**Solution**


![Cyclic quadrilateral ABDC with equal sides AB and CD and the diagonals AD and BC drawn.](images/unit-9-chords-and-arcs-of-a-circle-fig57.svg)

*The diagonals (accent) AD and BC of the cyclic quadrilateral ABDC . The ticks show AB=CD .*


1. Given $AB=CD$. Equal chords of a circle have congruent corresponding arcs (Theorem 9.7). $\widehat{AB}=\widehat{CD}$
2. Add the arc $\widehat{BD}$ to both sides. On the left the arc from $A$ to $D$ through $B$ is made, and on the right the arc from $C$ to $B$ through $D$. $\widehat{AB}+\widehat{BD}=\widehat{CD}+\widehat{BD}\;\Rightarrow\;\widehat{ABD}=\widehat{CDB}$
3. Congruent arcs have equal chords (Theorem 9.6). $AD=BC$

> **Note**
> With the vertices in the order
>
> A,B,D,C
>
> drawn in the figure, the sides
>
> AB
>
> and
>
> CD
>
> are opposite sides and the lines
>
> AD
>
> and
>
> BC
>
> are the diagonals. The equal pair that follows from
>
> AB=CD
>
> is therefore the diagonals
>
> AD=BC
>
> (proved above). The sides
>
> AC
>
> and
>
> BD
>
> are equal only when the quadrilateral is also a rectangle, or when
>
> AB\parallel CD
>
> is given: a cyclic quadrilateral with one pair of equal opposite sides is an isosceles trapezium with
>
> AC\parallel BD
>
> , whose sides
>
> AC
>
> and
>
> BD
>
> need not be equal. The question as printed, "
>
> AC=BD
>
> ", seems to mean the diagonals of the figure.
>

**Note.** The statement "$AC=BD$" does not follow from $AB=CD$ for the vertex order in the figure; the diagonals $AD$ and $BC$ are what come out equal. See the note in the solution.

### Q10

In the given figure, ABC is an isosceles triangle inscribed in a circle centered at O. Prove that $\overline{AD}$ bisects ∠BDC.

**Solution**


![Isosceles triangle ABC inscribed in a circle with centre O, and the line AD joined to the point D on the arc BC.](images/unit-9-chords-and-arcs-of-a-circle-fig58.svg)

*Isosceles triangle ABC inscribed in a circle with centre O, and the line AD joined to the point D on the arc BC.*


1. In the isosceles triangle $ABC$ the equal sides are the chords $AB$ and $AC$. $AB=AC$
2. Equal chords of a circle subtend equal angles at a point on the circumference (the book uses this on page 207). The angle $\angle ADB$ stands on the chord $AB$ and the angle $\angle ADC$ stands on the chord $AC$. $\angle ADB=\angle ADC$
3. So the line $DA$ splits $\angle BDC$ into two equal parts. $\angle BDC=\angle ADB+\angle ADC,\ \ \angle ADB=\angle ADC$

Hence $\overline{AD}$ bisects $\angle BDC$.

### Q11

ABCDE is a pentagon inscribed in a circle. If AB = BC = CD, ∠BCD = 130° and ∠BAE = 120° Find: (a) ∠ABC (b) ∠CDE (c) ∠AED (d) ∠EAD

**Solution**


![Pentagon ABCDE inscribed in a circle with centre P and the diagonals BD, AD and AC drawn dashed.](images/unit-9-chords-and-arcs-of-a-circle-fig59.svg)

*Pentagon ABCDE in a circle. The ticks show AB=BC=CD ; the grey lines are the diagonals used in the solution.*


**(a) Find angle ABC**

1. $ABCD$ is a cyclic quadrilateral, so opposite angles add up to $180^\circ$. $\angle BAD+\angle BCD=180^\circ\;\Rightarrow\;\angle BAD=180^\circ-130^\circ=50^\circ$
2. Equal chords $BC=CD$ subtend equal angles at the point $A$ of the circumference. $\angle BAC=\angle CAD=\tfrac12\times50^\circ=25^\circ$
3. In triangle $ABC$, $AB=BC$, so the angles opposite them are equal. $\angle BCA=\angle BAC=25^\circ$
4. Angle sum of triangle $ABC$. $\angle ABC=180^\circ-25^\circ-25^\circ=130^\circ$

**(b) Find angle CDE**

1. In triangle $BCD$, $BC=CD$ and $\angle BCD=130^\circ$, so the base angles are $\angle CDB=\angle CBD=\dfrac{180^\circ-130^\circ}{2}=25^\circ$
2. $ABDE$ is also a cyclic quadrilateral, so $\angle BAE+\angle BDE=180^\circ$. $\angle BDE=180^\circ-120^\circ=60^\circ$
3. Add the two parts of the angle at $D$. $\angle CDE=\angle CDB+\angle BDE=25^\circ+60^\circ=85^\circ$

**(c) Find angle AED**

1. In $ABDE$, $\angle ABD=\angle ABC-\angle CBD=130^\circ-25^\circ=105^\circ$.
2. Opposite angles of the cyclic quadrilateral $ABDE$ add up to $180^\circ$. $\angle AED=180^\circ-\angle ABD=180^\circ-105^\circ=75^\circ$

**(d) Find angle EAD**

1. The angle $\angle BAE=120^\circ$ is made of $\angle BAD$ and $\angle EAD$. $\angle EAD=\angle BAE-\angle BAD=120^\circ-50^\circ=70^\circ$
2. Check with triangle $AED$: $\angle ADE=180^\circ-75^\circ-70^\circ=35^\circ$. Also $\angle CDA=\angle CDB+\angle BDA=25^\circ+25^\circ=50^\circ$, and $50^\circ+35^\circ=85^\circ=\angle CDE$, as found in (b).

\angle ABC=130^\circ,\ \angle CDE=85^\circ,\ \angle AED=75^\circ,\ \angle EAD=70^\circ

**Book answer.** (a) $130^\circ$ (b) $85^\circ$ (c) $75^\circ$ (d) $70^\circ$

### Q12

Given that O is the centre of a circle. Diameters $\overline{AB}$ and $\overline{CD}$ are perpendicular to each other. Prove that the line segments joining in order the end points of diameters form a square.

**Solution**


![Circle with perpendicular diameters AB and CD and the square ADBC formed by joining their end points in order.](images/unit-9-chords-and-arcs-of-a-circle-fig60.svg)

*The perpendicular diameters AB and CD meet at O ; the figure ADBC (accent) is the square.*


1. $AB$ and $CD$ are diameters meeting at the centre $O$, so all four segments are radii. $OA=OB=OC=OD$
2. The diameters are perpendicular, so the four angles at $O$ are right angles. Join $A$, $D$, $B$, $C$ in order. $\angle AOD=\angle DOB=\angle BOC=\angle COA=90^\circ$
3. The four triangles $AOD$, $DOB$, $BOC$, $COA$ have two sides (radii) and the included right angle equal, so they are congruent (SAS). $AD=DB=BC=CA$
4. So $ADBC$ has four equal sides. Each triangle is isosceles and right angled, so its base angles are $45^\circ$. $\angle ODA=\angle ODB=45^\circ$
5. At vertex $D$ the two base angles meet. $\angle ADB=45^\circ+45^\circ=90^\circ$
6. In the same way the other three angles are $90^\circ$.

A quadrilateral with four equal sides and a right angle is a square. Hence the line segments joining the end points of the diameters in order form a square.

### Q13

In the figure, O is centre of the circle. AB = CD and ∠OAB = 40°. Find ∠AOB and ∠COD. Are the angles equal? If yes, then why?

**Solution**


![Circle with centre O, equal chords AB and CD, radii to their end points, and angle OAB of 40 degrees.](images/unit-9-chords-and-arcs-of-a-circle-fig61.svg)

*Circle with centre O, equal chords AB and CD, radii to their end points, and angle OAB of 40 degrees.*


1. $OA=OB$ (radii), so triangle $OAB$ is isosceles and its base angles are equal. $\angle OBA=\angle OAB=40^\circ$
2. Angle sum of triangle $OAB$. $\angle AOB=180^\circ-40^\circ-40^\circ=100^\circ$
3. $AB=CD$. Equal chords of a circle subtend equal angles at the centre (Theorem 9.8). $\angle COD=\angle AOB=100^\circ$

The angles are equal. Reason: the chords $AB$ and $CD$ are equal, and equal chords of a circle subtend equal angles at the centre.

\angle AOB=\angle COD=100^\circ

**Book answer.** $\angle AOB=\angle COD=100^\circ$; equal chords of a circle subtend equal angles at the centre.

### Q14

In the figure, diameters AB and CD of circle are perpendicular. (i) Prove that all the four chords make equal central angles. (ii) Find ∠PCB and ∠ACB. (iii) Find other angles that are equal to ∠ACB. (iv) What is the name of inscribed polygon? (v) How many circles can be drawn through the vertices of polygon formed?

**Solution**


![Circle with perpendicular diameters AB and CD meeting at P, and the chords AC, CB, BD and DA drawn.](images/unit-9-chords-and-arcs-of-a-circle-fig62.svg)

*Circle with perpendicular diameters AB and CD meeting at P, and the chords AC, CB, BD and DA drawn.*


**(i) The four chords make equal central angles**

1. The diameters $AB$ and $CD$ are perpendicular, so each of the four angles at $P$ is a right angle. $\angle APC=\angle CPB=\angle BPD=\angle DPA=90^\circ$
2. These are the angles the chords $AC$, $CB$, $BD$, $DA$ subtend at the centre, so all four chords make equal central angles of $90^\circ$ each.

**(ii) Find angle PCB and angle ACB**

1. $PC=PB$ (radii), so triangle $PCB$ is isosceles with a right angle at $P$. The two base angles are equal. $\angle PCB=\dfrac{180^\circ-90^\circ}{2}=45^\circ$
2. In the same way $\angle PCA=45^\circ$, so $\angle ACB=\angle ACP+\angle PCB=45^\circ+45^\circ=90^\circ$

**(iii) Other angles equal to angle ACB**

1. The four chords are equal (equal central angles), so the quadrilateral $ACBD$ has four equal sides and, by the same working as in (ii), every angle at a vertex is $45^\circ+45^\circ$.
2. Therefore the angles at the other vertices are also right angles. $\angle CBD=\angle BDA=\angle DAC=90^\circ$

**(iv) Name of the inscribed polygon**

1. Four equal sides and four right angles: the inscribed polygon $ACBD$ is a **square**.

**(v) How many circles?**

1. The four vertices lie on the given circle. Any three of them are non-collinear, and by Theorem 9.1 only one circle passes through them. So **one and only one** circle can be drawn through the vertices.

\angle PCB=45^\circ,\ \angle ACB=90^\circ;\ \angle CBD,\angle BDA,\angle DAC;\ \text{square};\ 1

**Book answer.** (i) All four chords make central angles of $90^\circ$. (ii) $\angle PCB=45^\circ$, $\angle ACB=90^\circ$ (iii) $\angle CBD,\angle BDA,\angle DAC$ (iv) square (v) one and only one

### Q15

In the adjoining figure, RS = 3PQ and ∠PTQ + ∠RTS = 180°. (i) Find ∠PTQ and ∠RTS. (ii) What is the ratio between measures of ∠PTQ and ∠RTS?

**Solution**


![Circle with centre T and arcs PQ and RS with their central angles PTQ and RTS.](images/unit-9-chords-and-arcs-of-a-circle-fig63.svg)

*Circle with centre T and arcs PQ and RS with their central angles PTQ and RTS.*


1. Arc lengths of the same circle are proportional to their central angles. $RS=3PQ$ refers to the arcs $\widehat{RS}=3\,\widehat{PQ}$, so the central angles are in the same ratio. $\angle RTS=3\angle PTQ$
2. Let $\angle PTQ=x$. Then $\angle RTS=3x$. Use the given sum. $x+3x=180^\circ$
3. Solve. $4x=180^\circ\;\Rightarrow\;x=45^\circ$
4. Find the other angle. $\angle PTQ=45^\circ,\qquad\angle RTS=3\times45^\circ=135^\circ$
5. (ii) Ratio of the two angles. $\angle PTQ:\angle RTS=45^\circ:135^\circ=1:3$

\angle PTQ=45^\circ,\ \angle RTS=135^\circ;\ \text{ratio }1:3

**Book answer.** (i) $\angle PTQ=45^\circ$, $\angle RTS=135^\circ$ (ii) $1:3$

**Note.** The printed "$RS=3PQ$" has to mean the arcs $\widehat{RS}=3\,\widehat{PQ}$ (a central angle is proportional to its arc, not to its chord), which is the only reading that gives the key values.

## Exercise 9.4p. 211–213

Arc length, chord length, sector and segment. Use $l=\dfrac{\theta}{360^\circ}\times2\pi r$ for an arc, $A=\dfrac{\theta}{360^\circ}\times\pi r^2$ for a sector, chord $=2\sqrt{r^2-d^2}$, and for a segment add or subtract the triangle.

### Q1

In the figure, radius of circle is 7 cm. Find: (i) the length of minor arc $\widehat{PQ}$ and major arc $\widehat{PAQ}$. (ii) the circumference of circle. Is the sum of lengths of minor arc and major arc equal to circumference of circle?

**Solution**


![Circle of radius 7 cm with centre O, radii OP, OQ and OA, and a central angle of 100 degrees between OP and OQ.](images/unit-9-chords-and-arcs-of-a-circle-fig64.svg)

*The minor arc \widehat{PQ} (accent) has central angle 100^\circ ; the major arc \widehat{PAQ} has central angle 360^\circ-100^\circ=260^\circ .*


Given

- r = 7\,\text{cm}
- \angle POQ = 100^\circ
- \pi = 3.14

To find

- \widehat{PQ},\ \widehat{PAQ}
- \text{circumference}

1. (ii) Circumference of the circle. $C=2\pi r=2\times3.14\times7=43.96\,\text{cm}$
2. (i) Minor arc $\widehat{PQ}$: the central angle is $100^\circ$. Use $l=\dfrac{\theta}{360^\circ}\times2\pi r$. $\widehat{PQ}=\dfrac{100^\circ}{360^\circ}\times43.96=12.21\,\text{cm}$
3. The major arc $\widehat{PAQ}$ has central angle $360^\circ-100^\circ=260^\circ$. $\widehat{PAQ}=\dfrac{260^\circ}{360^\circ}\times43.96=31.75\,\text{cm}$
4. Add the two arcs. $12.21+31.75=43.96\,\text{cm}=43.96\,\text{cm}$
5. Yes, the sum of the minor arc and the major arc is equal to the circumference, because the two arcs together make the whole circle.

\widehat{PQ}=12.21\,\text{cm},\ \widehat{PAQ}=31.75\,\text{cm},\ C=43.96\,\text{cm};\ \text{yes}

**Book answer.** (i) minor arc $=12.21$ cm, major arc $=31.75$ cm (ii) $43.96$ cm; yes

**Note.** The key values come from $\pi=3.14$.

### Q2

Given the radius of circle is 8 cm. Find: (i) the area of minor sector and major sector. (iii) the area of circle. Is the sum of areas of minor and major sectors equal to area of circle?

**Solution**


![Circle of radius 8 cm with a shaded sector of 60 degrees at the centre.](images/unit-9-chords-and-arcs-of-a-circle-fig65.svg)

*The shaded minor sector has angle 60^\circ ; the rest of the circle is the major sector with angle 300^\circ .*


Given

- r = 8\,\text{cm}
- \theta_{\text{minor}} = 60^\circ

To find

- \text{minor sector}
- \text{major sector}
- \text{circle}

1. Area of a sector: $A=\dfrac{\theta}{360^\circ}\times\pi r^2$. First find $\pi r^2$. $\pi r^2=\pi\times8^2=201.06\,\text{cm}^2$
2. (i) Minor sector with $\theta=60^\circ$. $A_1=\dfrac{60^\circ}{360^\circ}\times201.06=33.51\,\text{cm}^2$
3. Major sector: its angle is $360^\circ-60^\circ=300^\circ$. $A_2=\dfrac{300^\circ}{360^\circ}\times201.06=167.55\,\text{cm}^2$
4. (iii) Area of the circle. $A=\pi r^2=201.06\,\text{cm}^2$
5. Check the sum. $33.51+167.55=201.06\,\text{cm}^2$
6. Yes, the sum of the areas of the minor and major sectors is equal to the area of the circle.

A_1=33.51,\ A_2=167.55,\ A=201.06\ (\text{cm}^2);\ \text{yes}

**Book answer.** (i) minor sector $=33.51$ cm$^2$, major sector $=167.55$ cm$^2$ (ii) $201.06$ cm$^2$; yes

**Note.** The book numbers the parts (i) and (iii) and has no (ii); the three quantities asked are the minor sector, the major sector and the circle. The key values use the calculator value of $\pi$.

### Q3

Find the distance covered by the tip of hour hand of a clock in 5 hours if the length of hour hand is 10 cm.

**Solution**


![Clock face with the hour hand moving from 12 to 5, an arc of 150 degrees traced by its tip, hand length 10 cm.](images/unit-9-chords-and-arcs-of-a-circle-fig66.svg)

*In 5 hours the hour hand turns 5\times30^\circ=150^\circ . The tip travels along an arc (accent) of radius 10 cm.*


Given

- r = 10\,\text{cm}
- \text{time} = 5\ \text{hours}

To find

- \text{distance covered by the tip}

1. The hour hand makes one full turn of $360^\circ$ in 12 hours, so it turns $\dfrac{360^\circ}{12}=30^\circ$ in one hour. $30^\circ\text{ per hour}$
2. In 5 hours the angle turned is $\theta=5\times30^\circ=150^\circ$
3. The tip of the hand moves along an arc of a circle of radius $10$ cm. Distance $=$ arc length. $l=\dfrac{\theta}{360^\circ}\times2\pi r=\dfrac{150^\circ}{360^\circ}\times2\times\pi\times10=26.18\,\text{cm}$

26.2\,\text{cm}

**Book answer.** $26.2$ cm

### Q4

Given is the sector of circle. Find: (i) the length of outer minor arc. (ii) the length of inner minor arc. (iii) the difference of lengths of both arcs. (iv) the area of minor sector of bigger circle. (v) the area of minor sector of smaller circle. (vi) the area of shaded part of sector.

**Solution**


![Sector of angle 60 degrees and outer radius 21 cm with an inner sector of radius 10 cm removed, leaving a shaded band.](images/unit-9-chords-and-arcs-of-a-circle-fig67.svg)

*A sector of radius 21 cm with a sector of radius 10 cm cut out of it. The shaded part lies between the two arcs.*


Given

- R = 21\,\text{cm}
- r = 10\,\text{cm}
- \theta = 60^\circ
- \pi = \tfrac{22}{7}

To find

- \text{arcs, difference, sector areas, shaded area}

1. (i) Outer minor arc, radius $21$ cm. $l_1=\dfrac{60^\circ}{360^\circ}\times2\times\dfrac{22}{7}\times21=22.00\approx22\,\text{cm}$
2. (ii) Inner minor arc, radius $10$ cm. $l_2=\dfrac{60^\circ}{360^\circ}\times2\times\dfrac{22}{7}\times10=10.48\approx10.5\,\text{cm}$
3. (iii) Difference of the two arcs. $l_1-l_2=22-10.5=11.5\,\text{cm}$
4. (iv) Area of the minor sector of the bigger circle, $A=\dfrac{\theta}{360^\circ}\pi R^2$. $A_1=\dfrac{60^\circ}{360^\circ}\times\dfrac{22}{7}\times21^2=\dfrac{1}{6}\times\dfrac{22}{7}\times441=231\,\text{cm}^2$
5. (v) Area of the minor sector of the smaller circle. $A_2=\dfrac{60^\circ}{360^\circ}\times\dfrac{22}{7}\times10^2=52.4\,\text{cm}^2$
6. (vi) The shaded part is the big sector with the small sector removed. $A_1-A_2=231-52.4=178.6\,\text{cm}^2$

22,\ 10.5,\ 11.5\ \text{cm};\ 231,\ 52.4,\ 178.6\ \text{cm}^2

**Book answer.** (i) $22$ cm (ii) $10.5$ cm (iii) $11.5$ cm (iv) $231$ cm$^2$ (v) $52.4$ cm$^2$ (vi) $178.6$ cm$^2$

**Note.** The key values use $\pi=\tfrac{22}{7}$.

### Q5

Radius of the given circle is 14 cm. Find: (i) length of $\overline{LM}$. (ii) length of $\widehat{LM}$. (iii) perimeter of segment along chord $\overline{LM}$. (iv) area of triangle OLM. (v) area of sector OLM. (vi) area of segment along chord $\overline{LM}$.

**Solution**


![Circle of radius 14 cm with centre O, radii OL and OM at right angles, the chord LM and the shaded sector OLM.](images/unit-9-chords-and-arcs-of-a-circle-fig68.svg)

*The sector OLM (shaded) has a right angle at O . The chord LM (accent) cuts off the segment between the chord and the arc.*


Given

- r = 14\,\text{cm}
- \angle LOM = 90^\circ
- \pi = \tfrac{22}{7}

To find

- LM,\ \widehat{LM},\ \text{perimeter, areas}

1. (i) Chord $LM$: the triangle $OLM$ has a right angle at $O$ and $OL=OM=14$. Use Pythagoras. $LM=\sqrt{14^2+14^2}=14\sqrt2=19.8\,\text{cm}\approx19.8\,\text{cm}$
2. (ii) Arc $\widehat{LM}$ with central angle $90^\circ$. $\widehat{LM}=\dfrac{90^\circ}{360^\circ}\times2\times\dfrac{22}{7}\times14=22\,\text{cm}$
3. (iii) Perimeter of the segment $=$ arc length $+$ chord length. $P=22+19.8=41.8\,\text{cm}$
4. (iv) Area of triangle $OLM$, a right triangle with legs $14$ and $14$. $\tfrac12\times14\times14=98\,\text{cm}^2$
5. (v) Area of sector $OLM$. $\dfrac{90^\circ}{360^\circ}\times\dfrac{22}{7}\times14^2=154\,\text{cm}^2$
6. (vi) Area of the segment $=$ area of sector $-$ area of triangle. $154-98=56\,\text{cm}^2$

19.8\,\text{cm},\ 22\,\text{cm},\ 41.8\,\text{cm},\ 98\,\text{cm}^2,\ 154\,\text{cm}^2,\ 56\,\text{cm}^2

**Book answer.** (i) $19.8$ cm (ii) $22$ cm (iii) $41.8$ cm (iv) $98$ cm$^2$ (v) $154$ cm$^2$ (vi) $56$ cm$^2$

**Note.** The figure shows a right angle at $O$; the key values are for $\angle LOM=90^\circ$.

### Q6

In a circle whose diameter is 12 cm, there is a central angle whose measure is 120°. A chord joins the endpoints of the arc cut off by the angle. Find the length of arc along the chord.

**Solution**


![Circle with a chord AB subtending 120 degrees at the centre O and the minor arc AB drawn on top.](images/unit-9-chords-and-arcs-of-a-circle-fig69.svg)

*The chord AB cuts off the arc \widehat{AB} (accent) whose central angle is 120^\circ .*


Given

- d = 12\,\text{cm}
- \theta = 120^\circ

To find

- \text{arc along the chord}

1. The radius is half the diameter. $r=\dfrac{12}{2}=6\,\text{cm}$
2. The arc cut off by the chord has central angle $120^\circ$, so its length is $l=\dfrac{120^\circ}{360^\circ}\times2\pi\times6=\dfrac13\times12\pi=4\pi=12.57\,\text{cm}$

4\pi\approx12.57\,\text{cm}

**Book answer.** $12.57$ cm

### Q7

The diameter of a circle is 10 cm long and a chord parallel to it is 6cm long. Find the distance between the chord and the diameter of the circle

**Solution**


![Circle of diameter 10 cm with a parallel chord of 6 cm below it and the perpendicular distance d from the centre to the chord.](images/unit-9-chords-and-arcs-of-a-circle-fig70.svg)

*The distance between the chord and the diameter is the perpendicular distance d from the centre to the chord.*


Given

- \text{diameter} = 10\,\text{cm}
- \text{chord} = 6\,\text{cm}

To find

- d=\text{distance between the chord and the diameter}

1. The radius is half the diameter. $r=5\,\text{cm}$
2. The diameter is parallel to the chord and passes through the centre, so the distance between them is the distance of the chord from the centre. The perpendicular from the centre bisects the chord. $\text{half chord}=\dfrac62=3\,\text{cm}$
3. Right triangle with hypotenuse $r=5$ and sides $d$ and $3$ (or use the formula chord $=2\sqrt{r^2-d^2}$). $d=\sqrt{5^2-3^2}=\sqrt{25-9}=\sqrt{16}=4\,\text{cm}$

4\,\text{cm}

**Book answer.** $4$ cm

### Q8

Find the area and perimeter of semicircular window if its radius is 2.8feet.

**Solution**


![Semicircular window of radius 2.8 feet with its arc and base.](images/unit-9-chords-and-arcs-of-a-circle-fig71.svg)

*The semicircular window: the arc (accent) and the straight base together make the perimeter.*


Given

- r = 2.8\,\text{ft}
- \pi = \tfrac{22}{7}

To find

- \text{area},\ \text{perimeter}

1. Area of a semicircle is half of the area of the circle. $A=\dfrac12\pi r^2=\dfrac12\times\dfrac{22}{7}\times(2.8)^2=12.32\,\text{ft}^2$
2. Perimeter of a semicircle $=2r+\pi r$ (the diameter plus the curved part). $P=2\times2.8+\dfrac{22}{7}\times2.8=5.6+8.8=14.4\,\text{ft}$

A=12.32\,\text{ft}^2,\ P=14.4\,\text{ft}

**Book answer.** $A=12.32$ ft$^2$; $P=14.4$ ft

### Q9

The building shown resembles a flying saucer that has landed on its four legs. Find the length of supporting beam AB if it makes an angle of 98° with center and the radius of the beam is 21 m.

**Solution**


![Circle with centre O, radii OA and OB making an angle of 98 degrees, and the arc AB on top.](images/unit-9-chords-and-arcs-of-a-circle-fig72.svg)

*The supporting beam is the arc AB (accent) of a circle of radius 21 m with central angle 98^\circ .*


Given

- r = 21\,\text{m}
- \theta = 98^\circ
- \pi = \tfrac{22}{7}

To find

- \text{length of the beam }AB

1. The beam is a curved arc $AB$ of the circle, so its length is an arc length. $l=\dfrac{\theta}{360^\circ}\times2\pi r$
2. Substitute the values. $l=\dfrac{98^\circ}{360^\circ}\times2\times\dfrac{22}{7}\times21=\dfrac{98}{360}\times132=35.93\,\text{m}$

35.9\,\text{m}

**Book answer.** $35.9$ m

### Q10

Figure shows a bridge of semi-circular shape with arc length of 44 m. Find the length of road constructed below.

**Solution**


![Semicircular arch of arc length 44 metres with the straight road along its diameter.](images/unit-9-chords-and-arcs-of-a-circle-fig73.svg)

*The semicircular arch has arc length 44 m. The road is the diameter (accent) below it.*


Given

- \text{arc of semicircle} = 44\,\text{m}
- \pi = \tfrac{22}{7}

To find

- \text{length of the road}=\text{diameter}

1. The arc of a semicircle is half of the circumference. $\pi r=44$
2. Substitute $\pi=\tfrac{22}{7}$ and solve for $r$. $\dfrac{22}{7}\,r=44\;\Rightarrow\;r=44\times\dfrac{7}{22}=14\,\text{m}$
3. The road below the arch is along the diameter, so its length is $2r=2\times14=28\,\text{m}$

28\,\text{m}

**Book answer.** $28$ m

### Q11

Find the perimeter of lower portion (below the line PQ) of circular window if: radius of window = 2.1 feet, ∠POQ = 105°, and shortest distance between centre O and $\overline{PQ}$ = 1.4 feet. Also find the area of upper portion (above line PQ) of window.

**Solution**


![Circular window of radius 2.1 feet with chord PQ, central angle POQ of 105 degrees and the distance of 1.4 feet from the centre to PQ; the segment above PQ is shaded.](images/unit-9-chords-and-arcs-of-a-circle-fig74.svg)

*The chord PQ (accent) divides the window. The shaded part above PQ is the minor segment; the part below has the major arc as its curved edge.*


Given

- r = 2.1\,\text{ft}
- \angle POQ = 105^\circ
- d = 1.4\,\text{ft}
- \pi = \tfrac{22}{7}

To find

- \text{perimeter of the lower part},\ \text{area of the upper part}

1. Chord $PQ$ at distance $d=1.4$ from the centre. $PQ=2\sqrt{r^2-d^2}=2\sqrt{2.1^2-1.4^2}=2\sqrt{2.45}=3.13\,\text{ft}$
2. The lower part is bounded by the chord $PQ$ and the major arc. The major arc has central angle $360^\circ-105^\circ=255^\circ$. $\text{major arc}=\dfrac{255^\circ}{360^\circ}\times2\times\dfrac{22}{7}\times2.1=9.35\,\text{ft}$
3. Perimeter of the lower portion $=$ major arc $+$ chord. $P=9.35+3.13=12.48\,\text{ft}$
4. Upper portion = minor segment $=$ sector $POQ$ $-$ triangle $POQ$. Sector with angle $105^\circ$. $\text{sector}=\dfrac{105^\circ}{360^\circ}\times\dfrac{22}{7}\times2.1^2=4.04\,\text{ft}^2$
5. Triangle $POQ$ has base $PQ$ and height $d=1.4$. $\text{triangle}=\tfrac12\times3.13\times1.4=2.19\,\text{ft}^2$
6. Subtract. $A=4.04-2.19=1.85\,\text{ft}^2$

P=12.48\,\text{ft},\ A=1.85\,\text{ft}^2

**Book answer.** $P=12.48$ ft; $A=1.85$ ft$^2$

**Note.** The data are not perfectly consistent: with $r=2.1$ and $d=1.4$ the angle would be about $96^\circ$, not $105^\circ$. The key follows the working above (angle for the arc and sector, distance for the chord and triangle).

### Q12

A circular roller coaster is shown in the figure. Find the distance covered by driver of train between two points making an angle of 80° with the centre of roller coaster if its radius is 21ft.

**Solution**


![Circular roller coaster track with two points A and B making an angle of 80 degrees at the centre O; the arc AB is drawn on the track.](images/unit-9-chords-and-arcs-of-a-circle-fig75.svg)

*The driver moves along the arc AB (accent) between two points that make 80^\circ with the centre.*


Given

- r = 21\,\text{ft}
- \theta = 80^\circ
- \pi = \tfrac{22}{7}

To find

- \text{distance along the track (arc length)}

1. The train follows the circular track, so the distance is the arc length. $l=\dfrac{\theta}{360^\circ}\times2\pi r$
2. Substitute. $l=\dfrac{80^\circ}{360^\circ}\times2\times\dfrac{22}{7}\times21=\dfrac{80}{360}\times132=29.33\,\text{ft}$

29.3\,\text{ft}

**Book answer.** $29.3$ ft

### Q13

Building shown in the figure is located in Guangzhou province, China. The building's height is 138 m with 33 stories. It has an empty circular core almost 59 m in diameter. (i) What is the covered area of the building? (ii) Find the circular length of the part of building that touches ground if it makes an angle of 54° with the centre.

**Solution**


![Ring-shaped building seen from the front: outer circle of diameter 138 metres, inner empty circle of diameter 59 metres, and an arc of 54 degrees at the bottom.](images/unit-9-chords-and-arcs-of-a-circle-fig76.svg)

*The building is a ring. The outer diameter is the height 138 m and the empty core has diameter 59 m. The arc (accent) touching the ground makes 54^\circ at the centre.*


Given

- \text{outer diameter}=\text{height} = 138\,\text{m}
- \text{inner diameter} = 59\,\text{m}
- \theta = 54^\circ
- \pi = \tfrac{22}{7}

To find

- \text{covered area},\ \text{arc length on the ground}

1. The building is circular and its height is the outer diameter, so the outer radius is $R=\dfrac{138}{2}=69$ m. The empty core has radius $r=\dfrac{59}{2}=29.5$ m.
2. (i) The covered area is the area of the ring: outer circle minus the empty core. $A=\pi R^2-\pi r^2=\pi(R^2-r^2)=\dfrac{22}{7}\left(69^2-29.5^2\right)$
3. Calculate the squares. $69^2=4761,\qquad29.5^2=870.25,\qquad4761-870.25=3890.75$
4. Multiply. $A=\dfrac{22}{7}\times3890.75=12228.1\,\text{m}^2$
5. (ii) The part touching the ground is an arc of the outer circle with central angle $54^\circ$. $l=\dfrac{54^\circ}{360^\circ}\times2\times\dfrac{22}{7}\times69=65.06\,\text{m}$

\text{(i) }12228.1\,\text{m}^2,\ \text{(ii) }65.1\,\text{m}

**Book answer.** (i) $12228.1$ m$^2$ (ii) $65.1$ m

**Note.** The key values come from taking the outer diameter as the height $138$ m, the core diameter $59$ m, and $\pi=\tfrac{22}{7}$.

## Miscellaneous Exercise 9p. 213–214

Multiple choice questions on chords and arcs. Recall the theorems of the unit: three non-collinear points fix one circle, a perpendicular from the centre bisects a chord, equal chords are equidistant from the centre and subtend equal angles at the centre, and equal chords have equal arcs.

### Q1(i)

One and only one circle can pass through ...... non collinear points.

- A. 2
- **B. 3** ← correct answer
- C. 4
- D. 5

**Why**

1. Theorem 9.1: one and only one circle can pass through three non-collinear points.
2. With two points, many circles pass through them (their centres lie anywhere on the right bisector). With four points a circle does not always exist.

**Book answer.** (b) 3

### Q1(ii)

............ number of circles can pass through a point.

- A. 1
- B. 2
- C. 3
- **D. infinite** ← correct answer

**Why**

1. Take any point $P$. Any other point $O$ at a distance $r$ from $P$ is the centre of a circle of radius $r$ through $P$.
2. There are infinitely many such centres and radii, so infinitely many circles pass through one point.

**Book answer.** (d) infinite

### Q1(iii)

Diameter of circle which bisects the chord is ........... to the chord.

- A. collinear
- B. parallel
- **C. perpendicular** ← correct answer
- D. equal

**Why**

A straight line from the centre which bisects a chord is perpendicular to the chord (Theorem 9.2). A diameter passes through the centre, so it is perpendicular to the chord it bisects.

**Book answer.** (c) perpendicular

### Q1(iv)

In the figure, OC = 3 cm, AB = 8 cm. The radius of circle is:


![Circle with centre O and a chord AB of 8 cm, with OC of 3 cm perpendicular to the chord at C.](images/unit-9-chords-and-arcs-of-a-circle-fig77.svg)

*Circle with centre O and a chord AB of 8 cm, with OC of 3 cm perpendicular to the chord at C.*


- A. 4 cm
- B. 4.5 cm
- **C. 5 cm** ← correct answer
- D. 10 cm

**Why**

1. $OC\perp AB$, so $C$ is the midpoint of $AB$. $AC=\dfrac82=4\,\text{cm}$
2. Right triangle $OCA$ with the radius $OA$ as hypotenuse. $OA=\sqrt{OC^2+AC^2}=\sqrt{9+16}=\sqrt{25}=5\,\text{cm}$

The tempting option (a) is only half of the chord, not the radius.

**Book answer.** (c) 5 cm

### Q1(v)

Diameter of circle perpendicular to the chord ............. the chord.

- A. intersects
- **B. bisects** ← correct answer
- C. trisects
- D. touches

**Why**

The perpendicular from the centre to a chord bisects it (Theorem 9.3). A diameter passes through the centre, so a diameter perpendicular to a chord bisects it. It also intersects the chord, but "bisects" is the property of Theorem 9.3.

**Book answer.** (b) bisects

### Q1(vi)

Two chords which are equidistant from the ......... are congruent.

- **A. centre** ← correct answer
- B. diameter
- C. circle
- D. chord

**Why**

Two chords equidistant from the centre are congruent (Theorem 9.5). Distance is measured from the centre.

**Book answer.** (a) centre

### Q1(vii)

Two ......... which are equidistant from the centre are congruent.

- A. circles
- B. diameters
- C. segments
- **D. chords** ← correct answer

**Why**

Theorem 9.5: two chords of a circle equidistant from the centre are congruent. Diameters all pass through the centre (distance $0$) and are all equal anyway, but the theorem is about chords.

**Book answer.** (d) chords

### Q1(viii)

Length of chord of a circle of radius 5 cm is 8 cm. The distance of chord from centre is:

- **A. 3 cm** ← correct answer
- B. 4 cm
- C. 5 cm
- D. 6 cm

**Why**

1. The perpendicular from the centre bisects the chord. $\text{half chord}=4\,\text{cm}$
2. Right triangle with hypotenuse $r=5$ and sides $d$ and $4$. $d=\sqrt{5^2-4^2}=\sqrt{9}=3\,\text{cm}$

Option (b) 4 cm is the half chord, not the distance.

**Book answer.** (a) 3 cm

### Q1(ix)

What is the radius of circle in the figure?


![Circle with centre O, a chord of 24 cm and the perpendicular of 5 cm from the centre to the chord.](images/unit-9-chords-and-arcs-of-a-circle-fig78.svg)

*Circle with centre O, a chord of 24 cm and the perpendicular of 5 cm from the centre to the chord.*


- A. 26 cm
- B. 10 cm
- C. 5 cm
- **D. 13 cm** ← correct answer

**Why**

1. The perpendicular from the centre bisects the chord of $24$ cm. $\text{half chord}=12\,\text{cm}$
2. Right triangle with sides $5$ and $12$; the radius is the hypotenuse. $r=\sqrt{5^2+12^2}=\sqrt{169}=13\,\text{cm}$

Option (a) 26 cm is the diameter.

**Book answer.** (d) 13 cm

### Q1(x)

In the figure, AB = 4 cm, OC = 3 cm. Chord DE passes through mid of OC and is parallel to AB. What is the length of DE?


![Circle with centre O, chord AB with foot C at 3 cm below O, and a parallel chord DE through the midpoint of OC.](images/unit-9-chords-and-arcs-of-a-circle-fig79.svg)

*DE (accent) is parallel to AB and passes through the midpoint of OC , so it is 1.5 cm from O .*


- A. 4.5 cm
- B. 5.6 cm
- **C. 6.6 cm** ← correct answer
- D. 3.3 cm

**Why**

1. $OC\perp AB$, so $AC=\dfrac42=2$ cm. Right triangle $OCA$ gives the radius. $r^2=OC^2+AC^2=3^2+2^2=13$
2. $DE$ passes through the midpoint of $OC$ and is parallel to $AB$, so its distance from $O$ is half of $OC$. $d=\dfrac32=1.5\,\text{cm}$
3. Half of $DE$ from the right triangle with hypotenuse $r$. $\text{half }DE=\sqrt{13-1.5^2}=\sqrt{13-2.25}=\sqrt{10.75}=3.28\,\text{cm}$
4. Double it. $DE=2\times3.28=6.56\,\text{cm}\approx6.6\,\text{cm}$

Option (b) 5.6 cm is not obtained; option (a) 4.5 cm would come from forgetting to double the half chord and adding $AB$.

So $DE\approx6.6$ cm, option (c). The longer chord $DE$ is nearer to the centre than $AB$, as it should be.

**Book answer.** (c) 6.6 cm

### Q1(xi)

An angle whose vertex is centre of circle and whose arms pass through end points of an arc is known as _______ angle.

- A. inscribed
- **B. central** ← correct answer
- C. interior
- D. exterior

**Why**

This is the definition of the central angle of an arc (page 204).

**Book answer.** (b) central

### Q1(xii)

Corresponding arcs of two congruent chords of a circle are ___________.

- A. unequal
- B. major
- **C. congruent** ← correct answer
- D. minor

**Why**

If two chords of a circle are equal, their corresponding arcs (minor, major or semicircle) are congruent (Theorem 9.7).

**Book answer.** (c) congruent

### Q1(xiii)

Length of two chords of a circle are in the ratio 1 : 3, and central angle of one arc is 60°, the second arc is _______.

- A. minor
- **B. major** ← correct answer
- C. semicircle
- D. circle

**Why**

The greater chord corresponds to the greater arc and the greater central angle (Key fact, page 207). The ratio $1:3$ makes the second chord the greater one, so its arc is greater than the arc with central angle $60^\circ$; the book takes it to be a major arc.

Check: a chord $1$ unit long with $60^\circ$ at the centre means $r=1$, and a chord three times as long, $3$ units, is longer than the diameter $2r=2$. So the data cannot occur in one circle, and the book's key answer (b) is the choice that goes with "greater chord, greater arc".

**Book answer.** (b) major

**Note.** The ratio $1:3$ cannot occur for chords of one circle if one of them has a $60^\circ$ arc (the longer chord would exceed the diameter). The key answer (b) major follows the rule "greater chord, greater arc".

### Q1(xiv)

The central angle of quadrant of a circle is ___________.

- A. 30°
- B. 45°
- C. 60°
- **D. 90°** ← correct answer

**Why**

A quadrant is one quarter of a circle, so its central angle is $\dfrac{360^\circ}{4}=90^\circ$.

**Book answer.** (d) 90°

### Q1(xv)

If a circle is divided into ten equal arcs, then central angle of each arc is _______.

- A. 10°
- **B. 36°** ← correct answer
- C. 60°
- D. 90°

**Why**

1. The full angle at the centre is $360^\circ$, shared equally among 10 arcs. $\dfrac{360^\circ}{10}=36^\circ$

**Book answer.** (b) 36°

### Q1(xvi)

How many central angles of an arc can be drawn?

- **A. one** ← correct answer
- B. two
- C. finite
- D. infinite

**Why**

The central angle of an arc is formed by the two radii to its end points. There is only one such pair of radii, so only one central angle of an arc can be drawn (the arc and its complementary arc give $\theta$ and $360^\circ-\theta$, but each arc has just one).

**Book answer.** (a) one

### Q1(xvii)

Two congruent chords of two congruent circles have ......... central angles.

- A. different
- **B. same** ← correct answer
- C. proportional
- D. acute

**Why**

Equal chords of congruent circles subtend equal angles at the corresponding centres (Theorem 9.8), so the central angles are the same.

**Book answer.** (b) same

### Q1(xviii)

Central angle of an arc which includes a semicircle in it is _________.

- A. < 90°
- B. > 90°
- C. < 180°
- **D. > 180°** ← correct answer

**Why**

An arc that includes a semicircle is a major arc, and the central angle of a major arc is greater than $180^\circ$ (Key fact, page 204). Option (b) is true as well, but it is too weak: the angle is more than a straight angle. Option (c) describes an arc included in a semicircle.

**Book answer.** (d) > 180°

## FBISE 2026 questions

Questions from the FBISE SSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### FBISE SSC-II 2026 Annual I, Set B, MCQ 9 · 1 mark

A roller coaster loop is best modeled as:

- A. Straight line
- B. Triangle
- **C. Circular arc** ← correct answer
- D. Rectangle

**Why**

A loop of a roller coaster track bends smoothly round a centre, so it is a part of a circle, that is, a circular arc. This is one of the real-life uses of arcs listed in the unit.

A straight line does not bend at all, and a triangle or a rectangle has sharp corners and straight sides, so none of them can describe a smooth curved loop.

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (vii) OR · 4 marks

In a circle of radius 13 cm, a chord is 10 cm away from the centre. Find the length of the chord.

**Solution**

The distance of a chord from the centre is the length of the perpendicular from the centre to the chord. A perpendicular from the centre bisects the chord, so $M$ is the midpoint of $AB$ and $AB=2\,MB$. The right-angled triangle $OMB$ gives $MB$.


![A circle with centre O and a horizontal chord AB below the centre. M is the midpoint of AB, OM is perpendicular to AB with length 10 centimetres, and OB is a radius of 13 centimetres.](images/unit-9-chords-and-arcs-of-a-circle-fig80.svg)

*Chord AB of a circle of radius 13\,\text{cm} , with OM\perp AB and OM=10\,\text{cm} .*


Given

- OB = 13\,\text{cm} radius
- OM = 10\,\text{cm} distance of the chord from the centre

To find

- AB

1. Draw $OM\perp AB$. It bisects the chord, so $AB=2\,MB$. $AB=2\,MB$
2. Triangle $OMB$ has a right angle at $M$. Apply Pythagoras' theorem with $OB$ as the hypotenuse. $OB^{2}=OM^{2}+MB^{2}$
3. Put in the values. $13^{2}=10^{2}+MB^{2}$
4. Solve for $MB^{2}$. $MB^{2}=169-100=69$
5. Take the positive square root. $MB=\sqrt{69}\,\text{cm}$
6. Double it to get the whole chord. $AB=2\sqrt{69}\,\text{cm}\approx16.61\,\text{cm}$

Check: $MB^{2}+OM^{2}=69+100=169=13^{2}$. Also $\sqrt{69}\approx8.307$, which is less than the radius $13$, as a half-chord must be.

AB=2\sqrt{69}\,\text{cm}\approx16.61\,\text{cm}

**Note.** With the numbers as printed (13 cm and 10 cm) the half-chord is $\sqrt{69}$ cm, so the answer is not a whole number. Leave it as $2\sqrt{69}$ cm, or give the decimal.

### FBISE SSC-II 2026 Annual I, Set D, MCQ 9 · 1 mark

Which real-life object best demonstrates equal arcs subtended by equal chords?

- A. Square table top
- B. Ladder
- C. Door frame
- **D. Round clock face making** ← correct answer

**Why**

Equal chords of a circle cut off equal arcs. Only a circular object can show this, and the round face of a clock is a circle whose 12 hour marks divide it into 12 equal arcs, each with its own equal chord.

A square table top, a ladder and a door frame are made of straight sides and have no circle in them, so they have no arcs at all.

**Note.** Option D is printed as 'Round clock face making' in the paper; it means a round clock face.

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (vii) OR · 4 marks

If the radius of a circle is 10 cm and the distance of a chord from the centre is 6 cm, find length of the chord.

**Solution**

The distance of a chord from the centre is the length of the perpendicular from the centre to the chord. A perpendicular from the centre bisects the chord, so $M$ is the midpoint of $AB$ and $AB=2\,MB$. The right-angled triangle $OMB$ gives $MB$.


![A circle with centre O and a horizontal chord AB below the centre. M is the midpoint of AB, OM is perpendicular to AB with length 6 centimetres, and OB is a radius of 10 centimetres.](images/unit-9-chords-and-arcs-of-a-circle-fig81.svg)

*Chord AB of a circle of radius 10\,\text{cm} , with OM\perp AB and OM=6\,\text{cm} .*


Given

- OB = 10\,\text{cm} radius
- OM = 6\,\text{cm} distance of the chord from the centre

To find

- AB

1. Draw $OM\perp AB$. It bisects the chord, so $AB=2\,MB$. $AB=2\,MB$
2. Triangle $OMB$ has a right angle at $M$. Apply Pythagoras' theorem with $OB$ as the hypotenuse. $OB^{2}=OM^{2}+MB^{2}$
3. Put in the values. $10^{2}=6^{2}+MB^{2}$
4. Solve for $MB^{2}$. $MB^{2}=100-36=64$
5. Take the positive square root. $MB=\sqrt{64}=8\,\text{cm}$
6. Double it to get the whole chord. $AB=2\times8=16\,\text{cm}$

Check: the triangle with sides $6$, $8$, $10$ is a right-angled triangle, since $6^{2}+8^{2}=36+64=100=10^{2}$.

AB=16\,\text{cm}

### FBISE SSC-II 2026 Annual I, Set M, MCQ 14 · 1 mark

The length of curved part of a circular road showing radius 16 m and central angle $45^\circ$ is:

- A. $8\pi$
- **B. $4\pi$** ← correct answer
- C. $\dfrac{\pi}{4}$
- D. $64\pi$

**Why**

The curved part is an arc with $r=16\,\text{m}$ and $\theta=45^\circ$. Then $l=\dfrac{\theta}{360^\circ}\times2\pi r=\dfrac{45}{360}\times2\pi\times16=\dfrac18\times32\pi=4\pi\,\text{m}$.

Option A, $8\pi$, comes from using $\dfrac14$ instead of $\dfrac{45}{360}=\dfrac18$. Option D, $64\pi$, is larger than the whole circumference $2\pi r=32\pi$, so it cannot be the length of a part of the circle. Option C, $\dfrac{\pi}{4}$, is far too small.

**Note.** The figure shows a circle with a sector of two radii of 16 m and a central angle of 45 degrees, and the arc between them marked with a question mark.

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (ii) OR · 4 marks

The radius of a circle is 17 cm. The distance of a chord from the centre is 8 cm. Find the length of the chord.

**Solution**

The distance of a chord from the centre is the length of the perpendicular from the centre to the chord. A perpendicular from the centre bisects the chord, so $M$ is the midpoint of $AB$ and $AB=2\,MB$. The right-angled triangle $OMB$ gives $MB$.


![A circle with centre O and a horizontal chord AB below the centre. M is the midpoint of AB, OM is perpendicular to AB with length 8 centimetres, and OB is a radius of 17 centimetres.](images/unit-9-chords-and-arcs-of-a-circle-fig82.svg)

*Chord AB of a circle of radius 17\,\text{cm} , with OM\perp AB and OM=8\,\text{cm} .*


Given

- OB = 17\,\text{cm} radius
- OM = 8\,\text{cm} distance of the chord from the centre

To find

- AB

1. Draw $OM\perp AB$. It bisects the chord, so $AB=2\,MB$. $AB=2\,MB$
2. Triangle $OMB$ has a right angle at $M$. Apply Pythagoras' theorem with $OB$ as the hypotenuse. $OB^{2}=OM^{2}+MB^{2}$
3. Put in the values. $17^{2}=8^{2}+MB^{2}$
4. Solve for $MB^{2}$. $MB^{2}=289-64=225$
5. Take the positive square root. $MB=\sqrt{225}=15\,\text{cm}$
6. Double it to get the whole chord. $AB=2\times15=30\,\text{cm}$

Check: the triangle with sides $8$, $15$, $17$ is a right-angled triangle, since $8^{2}+15^{2}=64+225=289=17^{2}$.

AB=30\,\text{cm}

## Exam focus

1. A chord of a circle is at a given distance from the centre. Find its length using the perpendicular from the centre and Pythagoras' theorem. (short) Asked in all three 2026 sets as the 4-mark OR question: Set B Q.2 (vii) OR (radius 13 cm, distance 10 cm), Set D Q.2 (vii) OR (10 cm, 6 cm) and Set M Q.2 (ii) OR (17 cm, 8 cm). Same method every time: half the chord, then double. Go to answer
2. Prove that the perpendicular from the centre of a circle to a chord bisects the chord, and use it to find a chord, radius or distance. (long) This theorem is what makes the 2026 chord-length questions work, and Exercise 9.1 is built on it (questions 3, 4, 5, 9 and 10). The proof is a standard theorem-style long question. Go to answer
3. Prove that equal chords of a circle are equidistant from the centre, and the converse. (long) A book theorem and one of the unit's learning outcomes. It was not asked as a theorem in 2026 but is a likely long question. Go to answer
4. Find the length of an arc from the radius and the central angle, or the angle from the arc length. (problem) Set M MCQ 14 asked the length of a $45^\circ$ arc of radius 16 m. The formula $l=\dfrac{\theta}{360^\circ}\times2\pi r$ is used again in Exercise 9.4 (questions 1, 3, 10, 12, 13). Go to answer
5. Arcs and chords: equal chords cut equal arcs, equal arcs have equal chords and equal central angles. (mcq) Set B MCQ 9 (roller coaster loop as a circular arc) and Set D MCQ 9 (equal arcs by equal chords) were both 1-mark questions on this idea. Go to answer
6. Prove results about equal chords, equal arcs and equal central angles, for example Exercise 9.3 questions 2, 3, 9 and 10. (long) The unit's proof questions. No full proof was asked in 2026, so these stay as practice for theorem-type questions. Go to answer
7. Two parallel chords on the same or opposite sides of the centre: find the distance between them. (problem) Not asked in 2026, but it applies the chord-distance method twice; Exercise 9.2 questions 5, 7, 8 and 9 practise it. Go to answer
8. Area of a sector, perimeter of a semicircle and of a segment, with real word problems (windows, bridges, roller coaster). (problem) No 2026 question, but Exercise 9.4 is word-problem based and the learning outcomes end with real-life applications of chords and arcs. Go to answer

