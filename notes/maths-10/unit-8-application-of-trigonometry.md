# Mathematics, Class 10 — Application of trigonometry

*Class 10 Mathematics, unit 8, book pages 160–195*


Part of **[Mathematics, Class 10](https://fbisefold.vercel.app/maths-10)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/maths-10/unit-8-application-of-trigonometry>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

Trigonometry is used to find lengths, angles and areas that cannot be measured directly. This unit extends sine and cosine to angles between 90 and 180 degrees, solves right-angled triangles, and then solves any triangle with the laws of cosines, sines and tangents and the half-angle formulae. It also gives the area of a triangle in three ways, the radii of the circles connected with a triangle, and trigonometric problems in three dimensions.

### Learning outcomes (4)

- Extend sine and cosine functions to angles between 90^{∘} and 180^{∘} .
- Solve problems using laws of sines, cosines and the area formula for any triangle.
- Solve simple trigonometric problems in three dimensions.
- Apply concepts of trigonometry to real life world problems such as video games, flight engineering, navigation and sound waves.

## 8.1 Quadrantal angles and trigonometric ratios

### Quadrantal angles

In a coordinate plane the two axes divide the plane into four equal parts called **quadrants**. If the terminal ray of an angle in standard position falls on one of the axes, the angle is called a **quadrantal angle**. The measure of a quadrantal angle is a multiple of 90^{∘}.

- **Quadrantal angle** — An angle in standard position whose terminal ray lies on a coordinate axis. In degrees it is a multiple of 90^{∘}, for example 0^{∘}, 90^{∘}, 180^{∘}, 270^{∘}, 360^{∘}, 450^{∘}, … In radians it is a multiple of (π)/(2), for example 0, (π)/(2), π, (3π)/(2), 2π, (5π)/(2), 3π, …
- **Coterminal angles** — Two angles in standard position that have the same terminal ray.

> **Key fact**
> Two angles having the same terminal ray in standard position are called coterminal angles. For example
>
> 30^{∘}
>
> and
>
> 390^{∘}
>
> are coterminal, because
>
> 390^{∘} = 360^{∘} + 30^{∘}
>
> ends on the same ray as
>
> 30^{∘}
>
> .
>

### Trigonometric ratios of an acute angle

The ratio between any two sides of a right-angled triangle is called a **trigonometric ratio**. In triangle ABC, ∠C = 90^{∘} and ∠A = θ. With respect to the acute angle θ, BC = a is the length of the **perpendicular**, AC = b is the length of the **base** and AB = c is the length of the **hypotenuse**.


![Right triangle ABC with the right angle at C, angle theta at A, side a opposite theta, side b along the ground and hypotenuse c.](images/unit-8-application-of-trigonometry-fig01.svg)

*Figure 8.1: Right-angled triangle ABC with the acute angle θ at A: perpendicular a , base b and hypotenuse c .*


- **Sine** — The ratio of the perpendicular to the hypotenuse: sin θ = (Perpendicular)/(Hypotenuse) = (a)/(c).
- **Cosine** — The ratio of the base to the hypotenuse: cos θ = (Base)/(Hypotenuse) = (b)/(c).
- **Tangent** — The ratio of the perpendicular to the base: tan θ = (Perpendicular)/(Base) = (a)/(b).

The other three ratios are the reciprocals of these three.

**Cosecant, secant and cotangent in terms of the sides of the right-angled triangle.**

| Ratio | Definition | Reciprocal form |
| --- | --- | --- |
| cosec θ | (Hypotenuse)/(Perpendicular) = (c)/(a) | (1)/(sinθ) |
| sec θ | (Hypotenuse)/(Base) = (c)/(b) | (1)/(cosθ) |
| cot θ | (Base)/(Perpendicular) = (b)/(a) | (1)/(tanθ) |

> **Tip**
> These definitions need a right-angled triangle, so they work only for an acute angle
>
> θ
>
> . The next topic extends sine and cosine to angles up to
>
> 180^{∘}
>
> with the help of the unit circle.
>

## 8.1 Trigonometric ratios with the help of the unit circle

A circle whose radius is 1 unit is called a **unit circle**. Take a unit circle with centre O and a point P(x, y) on it. Join P with O and draw PC perpendicular to the x-axis. Then OC = x, PC = y and OP = 1. Let ∠COP = θ where 0 < θ < 180^{∘}.


![Unit circle with centre O, point P in the first quadrant at angle theta, foot C on the x-axis, and points A(1,0) and B(0,1).](images/unit-8-application-of-trigonometry-fig02.svg)

*Figure 8.2: Point P ( x , y ) on the unit circle. The right-angled triangle O C P has hypotenuse O P = 1 , base O C = x and perpendicular P C = y .*


In the right-angled triangle OCP the hypotenuse is 1, so the definitions of sine and cosine give

> cos θ = (x)/(1) and sin θ = (y)/(1) (i)
>

The other ratios follow from the definitions:

> tan θ = (y)/(x), cot θ = (x)/(y), sec θ = (1)/(x), cosec θ = (1)/(y)
>

From (i), x = cos θ and y = sin θ. So the point P(x, y) = P(cos θ, sin θ).

> **Key result**
> If
>
> P
>
> is a point on the unit circle with centre O and
>
> ∠COP = θ
>
> , then the coordinates of
>
> P
>
> are
>
> (cos θ, sin θ)
>
> .
>

> **Intuition**
> On a unit circle the hypotenuse is 1, so dividing by it changes nothing. That is why the
>
> x
>
> -coordinate is the cosine and the
>
> y
>
> -coordinate is the sine. A coordinate can be negative, so this idea lets sine and cosine have meaning beyond the first quadrant, which the next two topics use.
>

## 8.1 Signs of trigonometric ratios in different quadrants · Often examined

On the unit circle cos θ = x and sin θ = y. So the signs of the trigonometric ratios depend on the signs of x and y, which change from quadrant to quadrant. The figure shows the sign of each ratio in each quadrant.


![Four quadrants each listing the six trigonometric ratios with plus or minus signs.](images/unit-8-application-of-trigonometry-fig03.svg)

*Figure 8.3: Signs of the six trigonometric ratios in the four quadrants.*


**The signs follow from cos θ = x , sin θ = y and tan θ = y / x .**

| Quadrant | x | y | Positive ratios | Negative ratios |
| --- | --- | --- | --- | --- |
| I | + | + | all six | none |
| II | − | + | sin θ, cosec θ | cos θ, sec θ, tan θ, cot θ |
| III | − | − | tan θ, cot θ | sin θ, cos θ, sec θ, cosec θ |
| IV | + | − | cos θ, sec θ | sin θ, tan θ, cot θ, cosec θ |

> **Tip**
> You never need to memorise the table. Decide the signs of
>
> x
>
> and
>
> y
>
> for the quadrant, then
>
> cos θ = x
>
> ,
>
> sin θ = y
>
> ,
>
> tan θ = y/x
>
> , and each reciprocal ratio has the sign of its partner (cosec with sin, sec with cos, cot with tan).
>

## 8.1 Trigonometric ratios between 90° and 180° · Often examined

So far sine and cosine were found for angles in the first quadrant. What if the angle lies in the second quadrant, 90^{∘} < θ < 180^{∘}? The unit circle and a reflection in the y-axis give the answer.

### Derivation Sine and cosine of an angle between 90° and 180°

**Aim.** Express sin θ, cos θ and tan θ of an angle θ in the second quadrant in terms of the angle 180^{∘} − θ in the first quadrant.

Assumptions.

- P(a, b) lies on the unit circle in the first quadrant.
- Reflection in the y -axis preserves angle measure.


![Unit circle with P in the first quadrant and its reflection P-prime in the second quadrant, angles theta and 180 minus theta marked.](images/unit-8-application-of-trigonometry-fig04.svg)

*P ( a , b ) and its mirror image P ′ ( − a , b ) in the y -axis. ∠ R O P ′ = θ and ∠ R O P = ∠ R ′ O P ′ = 18 0 ∘ − θ .*


1. Take the unit circle and the points R(1, 0) and P(a, b) on it, with P in the first quadrant. Reflect in the y-axis. The image of P(a, b) is P^{′}(−a, b) and the image of R(1, 0) is R^{′}(−1, 0).
2. A reflection in a line preserves angle measure, so the angle at O between the image points equals the angle between the original points. ∠ROP = ∠R^{′}OP^{′}
3. R, O and R^{′} lie on one straight line, so ∠ROP^{′} and ∠R^{′}OP^{′} are supplementary angles. ∠ROP^{′} + ∠R^{′}OP^{′} = 180^{∘} (i)
4. Replace ∠R^{′}OP^{′} in (i) by ∠ROP, which is equal to it by step 2. ∠ROP^{′} + ∠ROP = 180^{∘} ⇒ ∠ROP = 180^{∘} − ∠ROP^{′}
5. Let ∠ROP^{′} = θ, an angle in the second quadrant. Then ∠ROP = 180^{∘} − θ.
6. **Case 1.** ∠ROP^{′} = θ. The point P^{′} of the unit circle at angle θ has coordinates (cos θ, sin θ), and it is known that P^{′} = (−a, b). cos θ = −a and sin θ = b (ii)
7. **Case 2.** ∠ROP = 180^{∘} − θ. The point P at this angle has coordinates (cos(180^{∘} − θ), sin(180^{∘} − θ)), and P = (a, b). cos(180^{∘} − θ) = a and sin(180^{∘} − θ) = b (iii)
8. Compare (ii) and (iii). The cosines are −a and a; the sines are both b. cos(180^{∘} − θ) = − cos θ and sin(180^{∘} − θ) = sin θ
9. Divide sine by cosine to get the tangent. tan(180^{∘} − θ) = (sin(180∘−θ))/(cos(180∘−θ)) = (sinθ)/(−cosθ) = − tan θ

Result

sin(180^{∘} − θ) = sin θ, cos(180^{∘} − θ) = − cos θ, tan(180^{∘} − θ) = − tan θ

The sine of a second-quadrant angle equals the sine of its first-quadrant partner 180^{∘} − θ; the cosine and tangent have the same size but the opposite sign. The reciprocal ratios follow the same pattern: cosec(180^{∘} − θ) = cosec θ, sec(180^{∘} − θ) = − sec θ and cot(180^{∘} − θ) = − cot θ.

### Finding sine and cosine of an angle between 90° and 180°

1. Measure the angle between the terminal side of the given angle and the horizontal axis. This is the reference angle .
2. Find the values of the cosine and sine of the reference angle.
3. Give the cosine the same sign as the x -values in the quadrant of the original angle.
4. Give the sine the same sign as the y -values in the quadrant of the original angle.

For an angle θ in the second quadrant the reference angle is 180^{∘} − θ (in radians, π − θ).

#### Example 1

Find the exact values of sin 150^{∘}, cos 150^{∘} and tan 150^{∘}.


![Unit circle with the terminal ray of 150 degrees and its mirror ray at 30 degrees.](images/unit-8-application-of-trigonometry-fig05.svg)

*The angle 15 0 ∘ has the reference angle 3 0 ∘ . The two points have the same height and opposite x -coordinates.*


1. The reference angle of 150^{∘} is 180^{∘} − 150^{∘} = 30^{∘}. Use sin(180^{∘} − θ) = sin θ. sin 150^{∘} = sin(180^{∘} − 150^{∘}) = sin 30^{∘} = (1)/(2)
2. Use cos(180^{∘} − θ) = − cos θ. cos 150^{∘} = − cos(180^{∘} − 150^{∘}) = − cos 30^{∘} = −(3)/(2)
3. Use tan(180^{∘} − θ) = − tan θ. tan 150^{∘} = − tan(180^{∘} − 150^{∘}) = − tan 30^{∘} = −(1)/(3)

sin 150^{∘} = (1)/(2), cos 150^{∘} = −(3)/(2), tan 150^{∘} = −(1)/(3)

> **Key fact**
> Angles have cosines and sines with the same absolute value as their reference angles. The sign (positive or negative) is decided by the quadrant of the angle.
>

#### Worked example: ratios of an obtuse angle from one ratio

If sin θ = (3)/(5) and θ is an angle between 90^{∘} and 180^{∘}, find cos θ and tan θ. A student writes cos θ = (4)/(5). Find the mistake.


![Right triangle in the second quadrant with legs 4 and 3 and hypotenuse 5, point P at minus 4, 3.](images/unit-8-application-of-trigonometry-fig06.svg)

*For sin θ = 5 3 in the second quadrant, the point on the terminal ray is ( − 4 , 3 ) at distance 5 from O. The reference angle is φ = 18 0 ∘ − θ .*


1. The reference angle φ = 180^{∘} − θ is acute with sin φ = sin θ = (3)/(5). A right-angled triangle with perpendicular 3 and hypotenuse 5 has base √(52−32) = 4. cos φ = (4)/(5), tan φ = (3)/(4)
2. θ is in the second quadrant, where x is negative, so the cosine and tangent are negative. Use cos(180^{∘} − θ) = − cos θ and tan(180^{∘} − θ) = − tan θ. cos θ = − cos φ = −(4)/(5), tan θ = − tan φ = −(3)/(4)
3. Check with sin^{2} θ + cos^{2} θ = 1. ((3)/(5))^{2} + (−(4)/(5))^{2} = (9)/(25) + (16)/(25) = 1
4. The mistake: the student gave the cosine of the reference angle but forgot the sign. In the second quadrant x < 0, so cos θ must be negative.

cos θ = −(4)/(5), tan θ = −(3)/(4)

## 8.2 Solution of right-angled triangles · Often examined

The solution of right-angled triangles was studied in the previous class. Any triangle has six quantities: three sides and three angles. In the right-angled triangle ABC (right angle at C) the sides are $a,b,c$ and the angles are $\alpha,\beta,\gamma$ with $\gamma=90^\circ$. To **solve** the triangle means to find all the unknown sides and angles. A right-angled triangle can be solved when

1. two sides are given, or
2. one acute angle and one side are given.

> **Remember**
> Tools for a right-angled triangle with
>
> \gamma=90^\circ
>
> : Pythagoras theorem
>
> a^2+b^2=c^2
>
> ; the two acute angles satisfy
>
> \alpha+\beta=90^\circ
>
> ; and
>
> \sin
>
> ,
>
> \cos
>
> ,
>
> \tan
>
> of an acute angle connect the angle to two sides.
>

### Case 1: when two sides are given

#### Example 1

Solve the right triangle ABC in which $\gamma=90^\circ$, $a=5\,\mathrm{cm}$, $c=13\,\mathrm{cm}$.

Given

- \gamma = 90^\circ
- a = 5\,\mathrm{cm}
- c = 13\,\mathrm{cm}

To find

- b
- \alpha
- \beta


![Right triangle with right angle at C, a=5 cm, c=13 cm.](images/unit-8-application-of-trigonometry-fig07.svg)

*Triangle for Example 1.*


1. Use Pythagoras theorem to find $b$. $a^2+b^2=c^2\ \Rightarrow\ 5^2+b^2=13^2$
2. Solve for $b^2$. $b^2=13^2-5^2=169-25=144\ \Rightarrow\ b=12\,\mathrm{cm}$
3. $a$ is the base and $c$ the hypotenuse for the angle $\beta$, so use cosine. $\cos\beta=\dfrac{a}{c}=\dfrac{5}{13}=0.385$
4. Take the inverse cosine. $\beta=\cos^{-1}(0.385)=67.4^\circ$
5. The acute angles add to $90^\circ$. $\alpha=90^\circ-\beta=90^\circ-67.4^\circ=22.6^\circ$

b=12\,\mathrm{cm},\quad\beta=67.4^\circ,\quad\alpha=22.6^\circ

### Case 2: when one side and one angle are given

#### Example 2

Solve the right triangle ABC in which $\gamma=90^\circ$, $\beta=45^\circ$, $a=10\,\mathrm{cm}$.

Given

- \gamma = 90^\circ
- \beta = 45^\circ
- a = 10\,\mathrm{cm}

To find

- b
- c
- \alpha


![Right triangle with beta 45 degrees at B and a=10 cm.](images/unit-8-application-of-trigonometry-fig08.svg)

*Triangle for Example 2.*


1. The acute angles add to $90^\circ$. $\alpha=90^\circ-\beta=90^\circ-45^\circ=45^\circ$
2. For the angle $\beta$, $b$ is the perpendicular and $a$ is the base, so use tangent. $\dfrac{b}{a}=\tan45^\circ\ \Rightarrow\ b=a\tan45^\circ=10\times1=10\,\mathrm{cm}$
3. Find $c$ by Pythagoras theorem. $c^2=a^2+b^2=10^2+10^2=200$
4. Take the square root. $c=\sqrt{200}=10\sqrt2\,\mathrm{cm}$

\alpha=45^\circ,\quad b=10\,\mathrm{cm},\quad c=10\sqrt2\,\mathrm{cm}

#### Example 3

From a small plane Z the angle of depression of a boat is $25^\circ$. The angle of depression of a boat on the other side of the plane is $50^\circ$. The plane is flying at an altitude of $1500\,\mathrm{m}$. How far apart are the boats?


![Triangle XYZ with the perpendicular ZU of 1500 m, angles 25 degrees at X and 50 degrees at Y.](images/unit-8-application-of-trigonometry-fig09.svg)

*Boats at X and Y, plane at Z, and U the point on the sea directly below the plane. The dashed line through Z is horizontal.*


1. The boats are at X and Y and $U$ is the point directly below the plane, so the distance between the boats is $XY=XU+UY$. $XY=XU+UY$
2. The horizontal line through Z is parallel to XY, so the angles of depression equal the angles at the boats (alternate angles). $\angle X=25^\circ,\qquad\angle Y=50^\circ$
3. In right triangle $XUZ$ use tangent. $\tan25^\circ=\dfrac{ZU}{XU}\ \Rightarrow\ XU=\dfrac{1500}{\tan25^\circ}=\dfrac{1500}{0.466}=3216.76\,\mathrm{m}$
4. In right triangle $YUZ$ use tangent. $\tan50^\circ=\dfrac{ZU}{YU}\ \Rightarrow\ YU=\dfrac{1500}{\tan50^\circ}=\dfrac{1500}{1.192}=1258.65\,\mathrm{m}$
5. Add the two distances. $XY=3216.76+1258.65=4475.41\,\mathrm{m}$

XY\approx4475.41\,\mathrm{m}

#### Example 4

Find the measure of $\angle F$ in the figure.


![Two right triangles DEG and EGF sharing the side GE.](images/unit-8-application-of-trigonometry-fig10.svg)

*Right angles at E and G; \angle D=34^\circ , DG=14.4\,\mathrm{cm} and GF=9.6\,\mathrm{cm} .*


1. To find $\angle F$, first find the length of $GE$. In right triangle $DEG$, $GE$ is opposite the angle $34^\circ$ and $GD$ is the hypotenuse. $\sin34^\circ=\dfrac{GE}{GD}$
2. Solve for $GE$. $GE=GD\sin34^\circ=14.4\times0.559=8.05\,\mathrm{cm}$
3. In right triangle $EGF$ (right angle at G), $GE$ is opposite $\angle F$ and $GF=9.6\,\mathrm{cm}$ is adjacent to it, so use tangent. $\tan F=\dfrac{GE}{GF}=\dfrac{8.05}{9.6}=0.839$
4. Take the inverse tangent. $\angle F=\tan^{-1}(0.839)\approx40^\circ$

\angle F\approx40^\circ

> **Note**
> The book writes
>
> \sin F=\dfrac{GE}{GF}=\dfrac{8.05}{9.6}
>
> and gets
>
> 57^\circ2^{\prime}
>
> . That treats
>
> GF
>
> as the hypotenuse, but the hypotenuse of triangle
>
> EGF
>
> is
>
> EF
>
> , and
>
> GF
>
> is the base. The correct ratio is
>
> \tan F=\dfrac{GE}{GF}
>
> , which gives about
>
> 40^\circ
>
> . The figure also prints
>
> 96\,\mathrm{cm}
>
> where the working uses
>
> 9.6\,\mathrm{cm}
>
> .
>

> **Check point**
> Check point: Abbas flies a kite with a
>
> 65\,\mathrm{m}
>
> string at an angle of elevation of
>
> 70^\circ
>
> . The height is the perpendicular and the string is the hypotenuse, so
>
> h=65\sin70^\circ=65\times0.940\approx61.1\,\mathrm{m}
>
> .
>

#### Worked example: angle of depression and the common slip

A car is seen from the top of a $40\,\mathrm{m}$ tower at an angle of depression of $30^\circ$. Find the distance $d$ of the car from the foot of the tower. A student writes $d=40\tan30^\circ\approx23.1\,\mathrm{m}$. Find the mistake and give the correct answer.


![Tower of 40 m, car at distance d on the ground, angle of depression 30 degrees at the top, 30 degrees at the car.](images/unit-8-application-of-trigonometry-fig11.svg)

*The angle of depression is measured from the horizontal at the top, down to the line of sight. It equals the angle of elevation of the top as seen from the car.*


1. The horizontal line through the top is parallel to the ground, so the angle at the car is also $30^\circ$ (alternate angles). The angle is at the car, not at the foot of the tower.
2. For the $30^\circ$ angle at the car, the height $40$ is the perpendicular and $d$ is the base, so $\tan30^\circ=\dfrac{40}{d}$. $d=\dfrac{40}{\tan30^\circ}=40\sqrt3\approx69.3\,\mathrm{m}$
3. Check: $\tan$ of the angle at the car, $\dfrac{40}{69.3}=0.577=\tan30^\circ$.
4. The mistake: the student used $\tan30^\circ=\dfrac{d}{40}$, which treats $30^\circ$ as the angle at the top of the tower measured from the tower. The angle of depression is measured from the horizontal, not from the vertical.

d=40\sqrt3\approx69.3\,\mathrm{m}

## 8.3 Oblique triangles and the law of cosines · Often examined

An **oblique triangle** is any triangle that is not a right triangle. It may be an acute triangle (all angles less than $90^\circ$) or an obtuse triangle (one angle greater than $90^\circ$).


![An acute triangle and an obtuse triangle.](images/unit-8-application-of-trigonometry-fig12.svg)

*Figure 8.4: An acute triangle and an obtuse triangle are both oblique.*


Pythagoras theorem and the trigonometric ratios handle any right triangle, but they cannot be used directly when the triangle is oblique. To solve oblique triangles, certain laws are used known as the **law of cosines**, the **law of sines** and the **law of tangents**.

### Law of cosines

When two sides and the included angle of a triangle are known (SAS), the size and shape of the triangle are determined, so it must be possible to find the third side. Sometimes all three sides are given (SSS) and the three angles are required. Both cases are handled by the law of cosines.

- **Law of cosines** — If $a,b,c$ are the three sides and $\alpha,\beta,\gamma$ the three angles of a triangle with the usual notation ($a$ opposite $\alpha$, $b$ opposite $\beta$, $c$ opposite $\gamma$), then $a^2=b^2+c^2-2bc\cos\alpha$, $b^2=a^2+c^2-2ac\cos\beta$ and $c^2=a^2+b^2-2ab\cos\gamma$.

> a^2=b^2+c^2-2bc\cos\alpha\qquad(1)
>

> b^2=a^2+c^2-2ac\cos\beta\qquad(2)
>

> c^2=a^2+b^2-2ab\cos\gamma\qquad(3)
>

### Derivation Law of cosines (acute-angled triangle)

**Aim.** Prove $b^2=a^2+c^2-2ac\cos\beta$ for an acute-angled triangle ABC.

Assumptions.

- Triangle ABC is acute-angled with the usual notation.


![Acute triangle ABC with the perpendicular AD to side BC.](images/unit-8-application-of-trigonometry-fig13.svg)

*Figure 8.5: Acute triangle ABC with AD\perp BC and AD=h .*


1. Draw $AD\perp BC$, meeting $BC$ at $D$. This makes two right-angled triangles, $ABD$ and $ACD$.
2. In right triangle $ABD$ the base for $\beta$ is $BD$ and the hypotenuse is $AB=c$. $\dfrac{BD}{AB}=\cos\beta\ \Rightarrow\ BD=c\cos\beta\qquad\text{(i)}$
3. In the same triangle the perpendicular for $\beta$ is $AD$. $\dfrac{AD}{AB}=\sin\beta\ \Rightarrow\ AD=c\sin\beta\qquad\text{(ii)}$
4. $D$ lies between $B$ and $C$, so $CD=BC-BD$. Use (i). $CD=BC-BD=a-c\cos\beta$
5. Apply Pythagoras theorem in right triangle $ACD$. $(AC)^2=(AD)^2+(CD)^2$
6. Substitute $AC=b$, $AD=c\sin\beta$ from (ii) and $CD=a-c\cos\beta$. $b^2=(c\sin\beta)^2+(a-c\cos\beta)^2$
7. Expand both squares. $b^2=c^2\sin^2\beta+a^2+c^2\cos^2\beta-2ac\cos\beta$
8. Take $c^2$ common from the terms with sine and cosine squared. $b^2=a^2+c^2(\sin^2\beta+\cos^2\beta)-2ac\cos\beta$
9. Use $\sin^2\beta+\cos^2\beta=1$. $b^2=a^2+c^2-2ac\cos\beta$

Result

b^2=a^2+c^2-2ac\cos\beta

Drawing the perpendicular from the other vertices in the same way gives $a^2=b^2+c^2-2bc\cos\alpha$ and $c^2=a^2+b^2-2ab\cos\gamma$. The three formulas are the same rule: the square of a side equals the sum of the squares of the other two sides minus twice their product times the cosine of the angle between them.

### Derivation Law of cosines (obtuse-angled triangle)

**Aim.** Check point of the book: prove $b^2=a^2+c^2-2ac\cos\beta$ when the angle $\beta$ is obtuse.

Assumptions.

- Angle \beta of triangle ABC is obtuse.


![Obtuse triangle ABC with the perpendicular from A meeting the extension of CB at D.](images/unit-8-application-of-trigonometry-fig14.svg)

*Figure 8.6: Obtuse angle at B; the perpendicular from A meets CB extended at D .*


1. Draw $AD\perp BC$ with $BC$ extended to meet it at $D$. Now $B$ lies between $D$ and $C$, and $\angle ABD=180^\circ-\beta$.
2. In right triangle $ABD$ use the angle $180^\circ-\beta$, with $\cos(180^\circ-\beta)=-\cos\beta$ and $\sin(180^\circ-\beta)=\sin\beta$. $BD=c\cos(180^\circ-\beta)=-c\cos\beta,\qquad AD=c\sin(180^\circ-\beta)=c\sin\beta$
3. $B$ is between $D$ and $C$, so $DC=DB+BC$. $DC=-c\cos\beta+a=a-c\cos\beta$
4. Pythagoras theorem in right triangle $ADC$. $b^2=AD^2+DC^2=(c\sin\beta)^2+(a-c\cos\beta)^2$
5. Expand and use $\sin^2\beta+\cos^2\beta=1$, exactly as in the acute case. $b^2=c^2\sin^2\beta+a^2+c^2\cos^2\beta-2ac\cos\beta=a^2+c^2-2ac\cos\beta$

Result

b^2=a^2+c^2-2ac\cos\beta

The same formula holds when the angle is obtuse, because the cosine of an obtuse angle is negative and the term $-2ac\cos\beta$ then adds to the sum of squares.

Solving the three formulas for the cosines gives the forms used when three sides are given and the angles are required:

> \cos\alpha=\dfrac{b^2+c^2-a^2}{2bc},\qquad\cos\beta=\dfrac{a^2+c^2-b^2}{2ac},\qquad\cos\gamma=\dfrac{a^2+b^2-c^2}{2ab}
>

> **Key fact**
> The law of cosines is applicable when two sides and the included angle are given, or when three sides are given.
>

> **Key fact**
> If
>
> \alpha=90^\circ
>
> in
>
> a^2=b^2+c^2-2bc\cos\alpha
>
> , then
>
> \cos90^\circ=0
>
> and
>
> a^2=b^2+c^2
>
> , which is Pythagoras theorem. So Pythagoras theorem is a special case of the law of cosines.
>

#### Example 1

Use the law of cosines to solve the triangle ABC when $a=12\,\mathrm{cm}$, $b=7\,\mathrm{cm}$, $\gamma=59^\circ30^{\prime}$.

Given

- a = 12\,\mathrm{cm}
- b = 7\,\mathrm{cm}
- \gamma = 59^\circ30^{\prime}

To find

- c
- \alpha
- \beta


![Triangle ABC with a=12 cm, b=7 cm and angle gamma at C.](images/unit-8-application-of-trigonometry-fig15.svg)

*Two sides and the included angle \gamma are given.*


1. Two sides and the included angle are given, so use the law of cosines for $c$. $c^2=a^2+b^2-2ab\cos\gamma$
2. Substitute the values. $c^2=12^2+7^2-2\times12\times7\times\cos59^\circ30^{\prime}$
3. Evaluate, with $\cos59^\circ30^{\prime}=0.506$. $c^2=144+49-168\times0.506=108$
4. Take the square root. $c=\sqrt{108}=10.4\,\mathrm{cm}$
5. Now use the formula for $\cos\alpha$. $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}=\dfrac{7^2+10.4^2-12^2}{2\times7\times10.4}$
6. Simplify and take the inverse cosine. $\cos\alpha=\dfrac{13.16}{145.6}=0.0904\ \Rightarrow\ \alpha=\cos^{-1}(0.0904)=84^\circ49^{\prime}$
7. The three angles add to $180^\circ$. $\beta=180^\circ-\alpha-\gamma=180^\circ-84^\circ49^{\prime}-59^\circ30^{\prime}=35^\circ41^{\prime}$

c=10.4\,\mathrm{cm},\quad\alpha=84^\circ49^{\prime},\quad\beta=35^\circ41^{\prime}

#### Check point: two forces

Two forces of magnitude $20\,\mathrm{N}$ and $30\,\mathrm{N}$ are inclined at an angle of $105^\circ$ with each other. Find the magnitude of the resultant force. Can you find the angle between the force of $20\,\mathrm{N}$ and the resultant?

1. Draw the two forces as two sides of a triangle, one after the other. The angle of the triangle between them is $180^\circ-105^\circ=75^\circ$ and the third side is the resultant $R$.
2. Law of cosines for the side $R$ opposite the $75^\circ$ angle. $R^2=20^2+30^2-2\times20\times30\cos75^\circ=1300-1200(0.2588)=989.4$
3. Take the square root. $R=\sqrt{989.4}\approx31.5\,\mathrm{N}$
4. Yes, the angle can be found. Let $\phi$ be the angle opposite the $30\,\mathrm{N}$ side, which is the angle between the $20\,\mathrm{N}$ force and the resultant. Law of sines. $\dfrac{\sin\phi}{30}=\dfrac{\sin75^\circ}{R}\ \Rightarrow\ \sin\phi=\dfrac{30\times0.9659}{31.45}=0.921$
5. Take the inverse sine. The other value $180^\circ-67^\circ=113^\circ$ is impossible, because $113^\circ+75^\circ>180^\circ$. $\phi=\sin^{-1}(0.921)\approx67^\circ$

R\approx31.5\,\mathrm{N},\quad\phi\approx67^\circ

## 8.4 Law of sines · Often examined

The law of cosines cannot be used directly when two angles and one side (AAS or ASA) are given, or when one angle and two sides (SSA, the angle not included) are given. For these cases another law is used, the **law of sines**.

- **Law of sines** — If $a,b,c$ are the three sides and $\alpha,\beta,\gamma$ the three angles of a triangle with the usual notation, then $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$. Equivalently $\dfrac{\sin\alpha}{a}=\dfrac{\sin\beta}{b}=\dfrac{\sin\gamma}{c}$.

> \dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}
>

### Derivation Law of sines (obtuse-angled triangle)

**Aim.** Prove that $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$ for the obtuse triangle ABC.

Assumptions.

- Triangle ABC is obtuse-angled at C, with the usual notation.


![Obtuse triangle ABC with the perpendicular BD from B to the extension of AC.](images/unit-8-application-of-trigonometry-fig16.svg)

*Figure 8.7: Obtuse triangle ABC with the height h=BD on the extended base AC .*


1. Let $h$ be the height of the triangle with respect to the base $AC$. Draw the perpendicular $BD$ from $B$ to $AC$ extended, so $BD=h$ and $\angle BCD=\pi-\gamma$.
2. In right triangle $ABD$, $BD$ is opposite the angle $\alpha$ and $AB=c$ is the hypotenuse. $\dfrac{BD}{AB}=\sin\alpha\ \Rightarrow\ BD=AB\sin\alpha=c\sin\alpha\ \Rightarrow\ h=c\sin\alpha\qquad\text{(i)}$
3. In right triangle $CBD$, $BD$ is opposite the angle $\pi-\gamma$ and $CB=a$ is the hypotenuse. $\dfrac{BD}{CB}=\sin(\pi-\gamma)\ \Rightarrow\ BD=CB\sin(\pi-\gamma)$
4. Use $\sin(\pi-\gamma)=\sin\gamma$ (second-quadrant rule). $h=a\sin\gamma\qquad\text{(ii)}$
5. Equate (i) and (ii), both equal to $h$. $a\sin\gamma=c\sin\alpha\ \Rightarrow\ \dfrac{a}{\sin\alpha}=\dfrac{c}{\sin\gamma}$
6. Draw the perpendicular on the other sides in the same way. This gives the other two pairs. $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}\quad\text{and}\quad\dfrac{c}{\sin\gamma}=\dfrac{b}{\sin\beta}$
7. Combine the three results. $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$

Result

\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}

In every triangle the ratio of a side to the sine of the opposite angle is the same for all three sides. So the larger side is opposite the larger angle.

### Derivation Law of sines (acute-angled triangle)

**Aim.** Check point of the book: prove the law of sines for an acute triangle.

Assumptions.

- Triangle ABC is acute-angled.


![Acute triangle ABC with the perpendicular BD to AC.](images/unit-8-application-of-trigonometry-fig17.svg)

*Figure 8.8: Acute triangle ABC with the height h=BD on the side AC .*


1. Draw the perpendicular $BD$ from $B$ to $AC$, so $BD=h$. Now $D$ lies on the side $AC$ itself.
2. In right triangle $ABD$. $\sin\alpha=\dfrac{h}{c}\ \Rightarrow\ h=c\sin\alpha$
3. In right triangle $CBD$. $\sin\gamma=\dfrac{h}{a}\ \Rightarrow\ h=a\sin\gamma$
4. Equate the two values of $h$. $c\sin\alpha=a\sin\gamma\ \Rightarrow\ \dfrac{a}{\sin\alpha}=\dfrac{c}{\sin\gamma}$
5. A perpendicular drawn from another vertex gives the remaining ratio $\dfrac{b}{\sin\beta}$ in the same way.

Result

\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}

### To determine the number of solutions in triangle ABC

**Task.** Given the sides $a$, $b$ and the angle $\alpha$ (the angle opposite $a$), use the law of sines to find $\sin\beta$. The law gives $\sin\beta=\dfrac{b\sin\alpha}{a}$, and the value found decides how many triangles exist. This is the SSA case.

#### Case 1: $\sin\beta>1$ or $\sin\beta=1$

- When \sin\beta>1 there is no triangle, so no solution.
- When \sin\beta=1 there is one right triangle (one solution) if \alpha is acute, and no triangle (no solution) if \alpha is obtuse.

#### Case 2: $\alpha$ acute and $\sin\beta<1$

There are two possible values of $\beta$, one acute and one obtuse: $0<\beta<90^\circ$ and $\beta^{\prime}=180^\circ-\beta$.

- If \alpha+\beta^{\prime}<180^\circ , there are two possible triangles, \triangle ABC and \triangle AB^{\prime}C .
- If \alpha+\beta^{\prime}\ge180^\circ , there is only one triangle, \triangle ABC .

#### Case 3: $\alpha$ obtuse and $\sin\beta<1$

Then $\beta$ must be acute.

- If \alpha+\beta<180^\circ , there is only one triangle, \triangle ABC .
- If \alpha+\beta\ge180^\circ , there is no triangle, so no solution.

Alternatively, let $h=b\sin\alpha$ be the height of the triangle. The number of possible triangles for given $a$, $b$ and $\alpha$ can then be summarised in a table.

**Number of triangles in the SSA case, with h=b\sin\alpha .**

| Angle \alpha | Acute a<h | Acute a=h | Acute h<a<b | Acute a>b | Obtuse a<h | Obtuse a>b |
| --- | --- | --- | --- | --- | --- | --- |
| Possible triangles | none | one right triangle | two triangles | one triangle | none | one triangle |


![Angle alpha at A, side b to C, a dashed height h, and an arc of radius a about C meeting the base line at two points B and B prime.](images/unit-8-application-of-trigonometry-fig18.svg)

*Figure 8.9: Two triangles when \alpha is acute and h<a<b . The arc of radius a about C cuts the line from A at B and at B^{\prime} .*


> **Note**
> For an obtuse
>
> \alpha
>
> the side
>
> a
>
> must be the longest side, so there is no triangle whenever
>
> a\le b
>
> , not only when
>
> a<h
>
> . The book lists only
>
> a<h
>
> for the "none" column; the safe rule is that an obtuse
>
> \alpha
>
> needs
>
> a>b
>
> .
>

#### Example 1

Use the law of sines to solve the triangle ABC when $a=25\,\mathrm{cm}$, $\alpha=66^\circ51^{\prime}$, $\gamma=44^\circ12^{\prime}$.

Given

- a = 25\,\mathrm{cm}
- \alpha = 66^\circ51^{\prime}
- \gamma = 44^\circ12^{\prime}

To find

- b
- c
- \beta

1. The three angles add to $180^\circ$, so find $\beta$ first. $\beta=180^\circ-66^\circ51^{\prime}-44^\circ12^{\prime}=68^\circ57^{\prime}$
2. Law of sines for $a$ and $c$. $\dfrac{a}{\sin\alpha}=\dfrac{c}{\sin\gamma}\ \Rightarrow\ \dfrac{25}{\sin66^\circ51^{\prime}}=\dfrac{c}{\sin44^\circ12^{\prime}}$
3. Solve for $c$. $c=\dfrac{25\times\sin44^\circ12^{\prime}}{\sin66^\circ51^{\prime}}=18.96\,\mathrm{cm}$
4. Law of sines for $a$ and $b$. $\dfrac{b}{\sin\beta}=\dfrac{a}{\sin\alpha}\ \Rightarrow\ \dfrac{b}{\sin68^\circ57^{\prime}}=\dfrac{25}{\sin66^\circ51^{\prime}}$
5. Solve for $b$. $b=\dfrac{25}{\sin66^\circ51^{\prime}}\times\sin68^\circ57^{\prime}=25.37\,\mathrm{cm}$

\beta=68^\circ57^{\prime},\quad c=18.96\,\mathrm{cm},\quad b=25.37\,\mathrm{cm}

> **Check point**
> Check point: the triangle can also be checked with the law of cosines once all three sides are known. With
>
> b=25.37
>
> ,
>
> c=18.96
>
> and
>
> \alpha=66^\circ51^{\prime}
>
> :
>
> a^2=b^2+c^2-2bc\cos\alpha=643.6+359.5-962.0\times0.3935\approx624.6
>
> , so
>
> a\approx25\,\mathrm{cm}
>
> , which agrees with the given side. (The law of cosines cannot start this problem, because with two angles and one side no two sides and an included angle are known.)
>

#### Example 2

Find the values of the unknowns in the figure ($A$, $C$, $D$ lie on a line; the figure is not to scale).


![Triangle ABD with C on AD, AC 900 m, BD 1200 m, angle A 32 degrees, angle BCD 70 degrees.](images/unit-8-application-of-trigonometry-fig19.svg)

*AC=900\,\mathrm{m} , BD=1200\,\mathrm{m} , \angle A=32^\circ , \angle BCD=70^\circ . The unknowns are a=BC , c=AB and \angle D .*


1. $\angle ACB$ and $\angle BCD$ lie on the straight line $AD$, so they are supplementary. In triangle $ABC$: $\angle ACB=180^\circ-70^\circ=110^\circ$
2. The angles of triangle $ABC$ add to $180^\circ$. $\angle ABC=180^\circ-32^\circ-110^\circ=38^\circ$
3. Law of sines in triangle $ABC$ for the side $a=BC$ (opposite $32^\circ$) and $AC=900$ (opposite $38^\circ$). $\dfrac{a}{\sin32^\circ}=\dfrac{900}{\sin38^\circ}\ \Rightarrow\ a=\dfrac{900}{\sin38^\circ}\times\sin32^\circ=774.66\,\mathrm{m}$
4. Law of sines again for the side $c=AB$ (opposite $110^\circ$). $\dfrac{c}{\sin110^\circ}=\dfrac{774.66}{\sin32^\circ}\ \Rightarrow\ c=\dfrac{774.66}{\sin32^\circ}\times\sin110^\circ=1373.69\,\mathrm{m}$
5. In triangle $BCD$, $a=BC$ is opposite $\angle D$ and $BD=1200$ is opposite the $70^\circ$ angle. $\dfrac{a}{\sin\angle D}=\dfrac{1200}{\sin70^\circ}\ \Rightarrow\ \dfrac{774.66}{\sin\angle D}=\dfrac{1200}{\sin70^\circ}$
6. Solve for $\sin\angle D$ and take the inverse sine. $\sin\angle D=\dfrac{774.66\times\sin70^\circ}{1200}=0.607\ \Rightarrow\ \angle D=\sin^{-1}(0.607)=37^\circ21^{\prime}$

a=774.66\,\mathrm{m},\quad c=1373.69\,\mathrm{m},\quad\angle D=37^\circ21^{\prime}

#### Worked example: how many triangles?

In triangle ABC, $\alpha=40^\circ$, $b=10\,\mathrm{cm}$ and $a=8\,\mathrm{cm}$. Use the law of sines to find how many triangles are possible and solve each of them.

Given

- \alpha = 40^\circ
- b = 10\,\mathrm{cm}
- a = 8\,\mathrm{cm}

To find

- \beta
- \gamma
- c

1. Compute the height $h=b\sin\alpha$ to see which row of the table applies. $h=10\sin40^\circ=6.43\,\mathrm{cm}$
2. $\alpha$ is acute and $h<a<b$ ($6.43<8<10$), so there are **two** triangles, as in Figure 8.9. Check with the law of sines. $\sin\beta=\dfrac{b\sin\alpha}{a}=\dfrac{10\sin40^\circ}{8}=0.8035$
3. Two angles have this sine: an acute one and an obtuse one. $\beta=53.5^\circ\quad\text{or}\quad\beta^{\prime}=180^\circ-53.5^\circ=126.5^\circ$
4. Both are possible because $\alpha+\beta^{\prime}=40^\circ+126.5^\circ=166.5^\circ<180^\circ$.
5. **Triangle 1** ($\beta=53.5^\circ$): find $\gamma$ and then $c$ by the law of sines. $\gamma=180^\circ-40^\circ-53.5^\circ=86.5^\circ,\qquad c=\dfrac{a\sin\gamma}{\sin\alpha}=\dfrac{8\sin86.5^\circ}{\sin40^\circ}=12.42\,\mathrm{cm}$
6. **Triangle 2** ($\beta^{\prime}=126.5^\circ$). $\gamma^{\prime}=180^\circ-40^\circ-126.5^\circ=13.5^\circ,\qquad c^{\prime}=\dfrac{8\sin13.5^\circ}{\sin40^\circ}=2.90\,\mathrm{cm}$
7. Check triangle 2 with the law of cosines: $a^2=b^2+c^{\prime2}-2bc^{\prime}\cos\alpha$. $10^2+2.90^2-2(10)(2.90)\cos40^\circ=100+8.41-44.43=63.98\approx8^2$

\text{Two triangles: }\beta=53.5^\circ,\ \gamma=86.5^\circ,\ c=12.42\,\mathrm{cm};\ \text{or }\beta=126.5^\circ,\ \gamma=13.5^\circ,\ c=2.90\,\mathrm{cm}

## 8.5 Law of tangents

The law of tangents is also used to solve oblique triangles. It handles the same situations as the law of cosines (two sides and the included angle).

- **Law of tangents** — If $a,b,c$ are the three sides and $\alpha,\beta,\gamma$ the three angles of a triangle with the usual notation, then $\dfrac{a+b}{a-b}=\dfrac{\tan\frac{\alpha+\beta}{2}}{\tan\frac{\alpha-\beta}{2}}$, $\dfrac{b+c}{b-c}=\dfrac{\tan\frac{\beta+\gamma}{2}}{\tan\frac{\beta-\gamma}{2}}$ and $\dfrac{c+a}{c-a}=\dfrac{\tan\frac{\gamma+\alpha}{2}}{\tan\frac{\gamma-\alpha}{2}}$.

> \dfrac{a+b}{a-b}=\dfrac{\tan\left(\dfrac{\alpha+\beta}{2}\right)}{\tan\left(\dfrac{\alpha-\beta}{2}\right)},\qquad\dfrac{b+c}{b-c}=\dfrac{\tan\left(\dfrac{\beta+\gamma}{2}\right)}{\tan\left(\dfrac{\beta-\gamma}{2}\right)},\qquad\dfrac{c+a}{c-a}=\dfrac{\tan\left(\dfrac{\gamma+\alpha}{2}\right)}{\tan\left(\dfrac{\gamma-\alpha}{2}\right)}
>

### Derivation Law of tangents

**Aim.** Prove $\dfrac{a+b}{a-b}=\dfrac{\tan\frac{\alpha+\beta}{2}}{\tan\frac{\alpha-\beta}{2}}$ for any triangle ABC.

1. Start with the law of sines for the sides $a$ and $b$. $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}$
2. Rearrange to put the sides on one side. $\dfrac{a}{b}=\dfrac{\sin\alpha}{\sin\beta}$
3. Apply componendo and dividendo: if $\dfrac pq=\dfrac rs$ then $\dfrac{p+q}{p-q}=\dfrac{r+s}{r-s}$. $\dfrac{a+b}{a-b}=\dfrac{\sin\alpha+\sin\beta}{\sin\alpha-\sin\beta}$
4. Change the sum and the difference of sines into products, using $\sin P+\sin Q=2\sin\frac{P+Q}{2}\cos\frac{P-Q}{2}$ and $\sin P-\sin Q=2\cos\frac{P+Q}{2}\sin\frac{P-Q}{2}$. $\dfrac{a+b}{a-b}=\dfrac{2\sin\dfrac{\alpha+\beta}{2}\cos\dfrac{\alpha-\beta}{2}}{2\cos\dfrac{\alpha+\beta}{2}\sin\dfrac{\alpha-\beta}{2}}$
5. Cancel the 2. Group sine over cosine for each angle, which is a tangent. $\dfrac{a+b}{a-b}=\dfrac{\tan\dfrac{\alpha+\beta}{2}}{\tan\dfrac{\alpha-\beta}{2}}$
6. Similarly, starting from the law of sines for $b,c$ and for $c,a$ gives the other two forms. $\dfrac{b+c}{b-c}=\dfrac{\tan\frac{\beta+\gamma}{2}}{\tan\frac{\beta-\gamma}{2}},\qquad\dfrac{c+a}{c-a}=\dfrac{\tan\frac{\gamma+\alpha}{2}}{\tan\frac{\gamma-\alpha}{2}}$

Result

\dfrac{a+b}{a-b}=\dfrac{\tan\frac{\alpha+\beta}{2}}{\tan\frac{\alpha-\beta}{2}}

The sum of two sides divided by their difference equals the tangent of half the sum of the opposite angles divided by the tangent of half their difference. If two sides and the included angle are known, the half-sum of the other two angles is $\dfrac{180^\circ-\text{included angle}}{2}$, so the half-difference can be found.

> **Check point**
> Check point: to prove
>
> \dfrac{a+c}{a-c}=\dfrac{\tan\frac{\alpha+\gamma}{2}}{\tan\frac{\alpha-\gamma}{2}}
>
> , repeat the same steps starting from
>
> \dfrac{a}{\sin\alpha}=\dfrac{c}{\sin\gamma}
>
> :
>
> \dfrac ac=\dfrac{\sin\alpha}{\sin\gamma}
>
> , then componendo and dividendo, then the sum and difference of sines as products.
>

> **Key fact**
> It is better to use
>
> \dfrac{a+c}{a-c}=\dfrac{\tan\frac{\alpha+\gamma}{2}}{\tan\frac{\alpha-\gamma}{2}}
>
> rather than
>
> \dfrac{c+a}{c-a}=\dfrac{\tan\frac{\gamma+\alpha}{2}}{\tan\frac{\gamma-\alpha}{2}}
>
> when
>
> a>c
>
> in the given situation. Put the larger side first so the difference is positive.
>

#### Example 1

Use the law of tangents to solve the triangle ABC when $a=500\,\mathrm{mm}$, $b=600\,\mathrm{mm}$, $\gamma=50^\circ20^{\prime}$.

Given

- a = 500\,\mathrm{mm}
- b = 600\,\mathrm{mm}
- \gamma = 50^\circ20^{\prime}

To find

- c
- \alpha
- \beta

1. The angles add to $180^\circ$, so find $\alpha+\beta$. $\alpha+\beta=180^\circ-\gamma=180^\circ-50^\circ20^{\prime}=129^\circ40^{\prime}\qquad\text{(i)}$
2. Here $b>a$, so use the law of tangents with $b$ first. $\dfrac{b+a}{b-a}=\dfrac{\tan\dfrac{\beta+\alpha}{2}}{\tan\dfrac{\beta-\alpha}{2}}$
3. Substitute $b$, $a$ and $\dfrac{\beta+\alpha}{2}=64^\circ50^{\prime}$. $\dfrac{600+500}{600-500}=\dfrac{\tan64^\circ50^{\prime}}{\tan\dfrac{\beta-\alpha}{2}}\ \Rightarrow\ \dfrac{1100}{100}=\dfrac{\tan64^\circ50^{\prime}}{\tan\dfrac{\beta-\alpha}{2}}$
4. Solve for the tangent of the half-difference. $\tan\dfrac{\beta-\alpha}{2}=\dfrac{\tan64^\circ50^{\prime}}{11}\ \Rightarrow\ \tan\dfrac{\beta-\alpha}{2}=0.193$
5. Take the inverse tangent and double. $\dfrac{\beta-\alpha}{2}=\tan^{-1}(0.193)=10^\circ57^{\prime}\ \Rightarrow\ \beta-\alpha=21^\circ54^{\prime}\qquad\text{(ii)}$
6. Add (i) and (ii) to get $2\beta$, and subtract to get $2\alpha$. $\beta=75^\circ47^{\prime},\qquad\alpha=53^\circ53^{\prime}$
7. Find $c$ by the law of sines. $\dfrac{c}{\sin\gamma}=\dfrac{b}{\sin\beta}\ \Rightarrow\ c=\dfrac{b\sin\gamma}{\sin\beta}=\dfrac{600\times\sin50^\circ20^{\prime}}{\sin75^\circ47^{\prime}}=476.45\,\mathrm{mm}$

\beta=75^\circ47^{\prime},\quad\alpha=53^\circ53^{\prime},\quad c=476.45\,\mathrm{mm}

> **Note**
> The book prints the units of this example as mm in the question and cm in the "Given" line. The sides are the same numbers; the answer for
>
> c
>
> is in the unit of the question, mm.
>

#### Check point: law of tangents and law of sines

Solve the triangle ABC using both the law of tangents and the law of sines when $b=50\,\mathrm{cm}$, $c=40\,\mathrm{cm}$, $\alpha=80^\circ30^{\prime}$.

1. Find the sum of the other two angles. $\beta+\gamma=180^\circ-80^\circ30^{\prime}=99^\circ30^{\prime},\qquad\dfrac{\beta+\gamma}{2}=49^\circ45^{\prime}$
2. Law of tangents with $b>c$. $\dfrac{b+c}{b-c}=\dfrac{\tan\frac{\beta+\gamma}{2}}{\tan\frac{\beta-\gamma}{2}}\ \Rightarrow\ \dfrac{90}{10}=\dfrac{\tan49^\circ45^{\prime}}{\tan\frac{\beta-\gamma}{2}}$
3. Solve. $\tan\dfrac{\beta-\gamma}{2}=\dfrac{1.182}{9}=0.1314\ \Rightarrow\ \dfrac{\beta-\gamma}{2}\approx7^\circ29^{\prime}\ \Rightarrow\ \beta-\gamma\approx14^\circ58^{\prime}$
4. Add and subtract with $\beta+\gamma=99^\circ30^{\prime}$. $\beta\approx57^\circ14^{\prime},\qquad\gamma\approx42^\circ16^{\prime}$
5. Law of sines for the third side $a$. $a=\dfrac{b\sin\alpha}{\sin\beta}=\dfrac{50\sin80^\circ30^{\prime}}{\sin57^\circ14^{\prime}}\approx58.65\,\mathrm{cm}$
6. Check with the law of cosines. $a^2=50^2+40^2-2(50)(40)\cos80^\circ30^{\prime}=4100-660.2=3439.8\ \Rightarrow\ a=58.65\,\mathrm{cm}$

a\approx58.65\,\mathrm{cm},\quad\beta\approx57^\circ14^{\prime},\quad\gamma\approx42^\circ16^{\prime}

## 8.6 When the law of sines and the law of cosines are used · Often examined

The law of cosines and the law of sines can be used to find the three remaining measures of any triangle when one side and any two other components are known (two sides, two angles, or one side and one angle). The method depends on what is given.


![Four triangles marked to show: two sides with the included angle, three sides, two angles and a side, and two sides with an angle opposite one of them.](images/unit-8-application-of-trigonometry-fig20.svg)

*Figure 8.10: The four situations. Equal tick marks show equal sides; arcs show the given angles.*


#### 1. Given: two sides and the included angle (SAS)

- Use the law of cosines to find the third side.
- Use the law of sines or the law of cosines to find the measure of another angle.
- Use the sum of the angles of a triangle to find the third angle.

#### 2. Given: three sides (SSS)

- Use the law of cosines to find an angle.
- Use the law of sines or the law of cosines to find another angle.
- Use the sum of the angles of a triangle to find the third angle.

#### 3. Given: two angles and a side (AAS or ASA)

- Use the sum of the angles of a triangle to find the third angle.
- Use the law of sines to find the remaining sides.

#### 4. Given: two sides and an angle opposite one of them (SSA)

- Use the law of sines to find the possible measure(s) of another angle.
- Determine whether there are two, one or no possible triangles.
- If there is a triangle, use the sum of the angles to find the measure(s) of the third angle.
- Use the law of sines or the law of cosines to find the measure(s) of the third side.

**Choosing the law for an oblique triangle.**

| Given | Name | First step |
| --- | --- | --- |
| Two sides and the included angle | SAS | Law of cosines (third side) |
| Three sides | SSS | Law of cosines (an angle) |
| Two angles and a side | AAS or ASA | Third angle, then law of sines |
| Two sides and an angle opposite one | SSA | Law of sines, count the triangles |

> **In the exam**
> In an exam question, first name the case (SAS, SSS, AAS/ASA or SSA). That tells you the first formula to write down and, for SSA, that you must check for two possible triangles.
>

## 8.7 Half-angle formulae · Often examined

Sometimes it is convenient to use the half-angle formulae to solve an oblique triangle when the three sides are given. Here are the derivations of the half-angle formulae for the cosine, the sine and the tangent. In all of them $S$ is the **semi-perimeter** of the triangle:

> S=\dfrac{a+b+c}{2}
>

### (a) Cosine of a half angle

### Derivation Cosine of half angle

**Aim.** In any triangle ABC with the usual notation, prove $\cos\dfrac{\alpha}{2}=\sqrt{\dfrac{S(S-a)}{bc}}$, where $S=\dfrac{a+b+c}{2}$.

Assumptions.

- S=\dfrac{a+b+c}{2} .
- Each half angle of a triangle is less than 90^\circ , so its sine, cosine and tangent are positive.

1. Start from the law of cosines in the form for $\cos\alpha$. $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}$
2. Use the double-angle identity $\cos\alpha=2\cos^2\dfrac{\alpha}{2}-1$. $2\cos^2\dfrac{\alpha}{2}-1=\dfrac{b^2+c^2-a^2}{2bc}$
3. Move the $-1$ to the right and write it over the common denominator $2bc$. $2\cos^2\dfrac{\alpha}{2}=\dfrac{b^2+c^2-a^2}{2bc}+1=\dfrac{b^2+c^2+2bc-a^2}{2bc}$
4. The numerator is $(b+c)^2-a^2$, a difference of two squares. $2\cos^2\dfrac{\alpha}{2}=\dfrac{(b+c)^2-a^2}{2bc}=\dfrac{(b+c+a)(b+c-a)}{2bc}$
5. Since $a+b+c=2S$, it follows that $b+c-a=2S-2a=2(S-a)$. $2\cos^2\dfrac{\alpha}{2}=\dfrac{2S\times2(S-a)}{2bc}$
6. Divide both sides by 2. $\cos^2\dfrac{\alpha}{2}=\dfrac{S(S-a)}{bc}$
7. Take the positive square root (the half angle is acute, so its cosine is positive). $\cos\dfrac{\alpha}{2}=\sqrt{\dfrac{S(S-a)}{bc}}$

Result

\cos\dfrac{\alpha}{2}=\sqrt{\dfrac{S(S-a)}{bc}},\quad\cos\dfrac{\beta}{2}=\sqrt{\dfrac{S(S-b)}{ac}},\quad\cos\dfrac{\gamma}{2}=\sqrt{\dfrac{S(S-c)}{ab}}

The other two formulae are proved in the same way, starting from the law of cosines for $\cos\beta$ and $\cos\gamma$. Only the three sides are needed.

> **Check point**
> Check point: to prove
>
> \cos\dfrac{\gamma}{2}=\sqrt{\dfrac{S(S-c)}{ab}}
>
> start from
>
> \cos\gamma=\dfrac{a^2+b^2-c^2}{2ab}
>
> and repeat every step, replacing
>
> (a,b,c)
>
> by
>
> (c,a,b)
>
> . You get
>
> 2\cos^2\dfrac{\gamma}{2}=\dfrac{(a+b)^2-c^2}{2ab}=\dfrac{2S\times2(S-c)}{2ab}
>
> .
>

### (b) Sine of a half angle

### Derivation Sine of half angle

**Aim.** In any triangle ABC prove $\sin\dfrac{\alpha}{2}=\sqrt{\dfrac{(S-b)(S-c)}{bc}}$.

1. Start from the law of cosines. $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}$
2. Use $\cos\alpha=1-2\sin^2\dfrac{\alpha}{2}$. $1-2\sin^2\dfrac{\alpha}{2}=\dfrac{b^2+c^2-a^2}{2bc}\ \Rightarrow\ 2\sin^2\dfrac{\alpha}{2}=1-\dfrac{b^2+c^2-a^2}{2bc}$
3. Write over the common denominator. The numerator is now $a^2-(b-c)^2$, a difference of two squares. $2\sin^2\dfrac{\alpha}{2}=\dfrac{a^2-(b-c)^2}{2bc}=\dfrac{(a-b+c)(a+b-c)}{2bc}$
4. From $a+b+c=2S$: $a+c-b=2S-2b=2(S-b)$ and $a+b-c=2S-2c=2(S-c)$. $2\sin^2\dfrac{\alpha}{2}=\dfrac{2(S-b)\times2(S-c)}{2bc}=\dfrac{2(S-b)(S-c)}{bc}$
5. Divide by 2. $\sin^2\dfrac{\alpha}{2}=\dfrac{(S-b)(S-c)}{bc}$
6. Take the positive square root. $\sin\dfrac{\alpha}{2}=\sqrt{\dfrac{(S-b)(S-c)}{bc}}$

Result

\sin\dfrac{\alpha}{2}=\sqrt{\dfrac{(S-b)(S-c)}{bc}},\quad\sin\dfrac{\beta}{2}=\sqrt{\dfrac{(S-a)(S-c)}{ac}},\quad\sin\dfrac{\gamma}{2}=\sqrt{\dfrac{(S-a)(S-b)}{ab}}

The other two are obtained similarly from the law of cosines for $\cos\beta$ and $\cos\gamma$.

> **Check point**
> Check point:
>
> \sin\dfrac{\gamma}{2}=\sqrt{\dfrac{(S-a)(S-b)}{ab}}
>
> is proved from
>
> \cos\gamma=\dfrac{a^2+b^2-c^2}{2ab}
>
> and
>
> \cos\gamma=1-2\sin^2\dfrac{\gamma}{2}
>
> :
>
> 2\sin^2\dfrac{\gamma}{2}=\dfrac{c^2-(a-b)^2}{2ab}=\dfrac{(c-a+b)(c+a-b)}{2ab}=\dfrac{2(S-a)\times2(S-b)}{2ab}
>
> .
>

### (c) Tangent of a half angle

### Derivation Tangent of half angle

**Aim.** In any triangle ABC prove $\tan\dfrac{\alpha}{2}=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}$.

1. Write the tangent as sine over cosine, and use the two formulae just proved. $\tan\dfrac{\alpha}{2}=\dfrac{\sin\dfrac{\alpha}{2}}{\cos\dfrac{\alpha}{2}}=\dfrac{\sqrt{\dfrac{(S-b)(S-c)}{bc}}}{\sqrt{\dfrac{S(S-a)}{bc}}}$
2. The common factor $bc$ cancels. $\tan\dfrac{\alpha}{2}=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}$

Result

\tan\dfrac{\alpha}{2}=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}},\quad\tan\dfrac{\beta}{2}=\sqrt{\dfrac{(S-a)(S-c)}{S(S-b)}},\quad\tan\dfrac{\gamma}{2}=\sqrt{\dfrac{(S-a)(S-b)}{S(S-c)}}

The tangent formula needs no $bc$ terms, so it uses only $S$ and the three values $S-a$, $S-b$, $S-c$.

**Half-angle formulae, with S=\dfrac{a+b+c}{2} .**

| Half angle | Cosine | Sine | Tangent |
| --- | --- | --- | --- |
| $\dfrac{\alpha}{2}$ | $\sqrt{\dfrac{S(S-a)}{bc}}$ | $\sqrt{\dfrac{(S-b)(S-c)}{bc}}$ | $\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}$ |
| $\dfrac{\beta}{2}$ | $\sqrt{\dfrac{S(S-b)}{ac}}$ | $\sqrt{\dfrac{(S-a)(S-c)}{ac}}$ | $\sqrt{\dfrac{(S-a)(S-c)}{S(S-b)}}$ |
| $\dfrac{\gamma}{2}$ | $\sqrt{\dfrac{S(S-c)}{ab}}$ | $\sqrt{\dfrac{(S-a)(S-b)}{ab}}$ | $\sqrt{\dfrac{(S-a)(S-b)}{S(S-c)}}$ |

#### Example 1

Use the half-angle formulae to solve the triangle ABC when $a=5\,\mathrm{cm}$, $b=6\,\mathrm{cm}$, $c=7\,\mathrm{cm}$.

Given

- a = 5\,\mathrm{cm}
- b = 6\,\mathrm{cm}
- c = 7\,\mathrm{cm}

To find

- \alpha
- \beta
- \gamma

1. Find the semi-perimeter. $S=\dfrac{a+b+c}{2}=\dfrac{5+6+7}{2}=9$
2. Use the half-angle formula for the cosine to find $\alpha$. $\cos\dfrac{\alpha}{2}=\sqrt{\dfrac{S(S-a)}{bc}}=\sqrt{\dfrac{9(9-5)}{6\times7}}=\sqrt{\dfrac{36}{42}}=0.926$
3. Take the inverse cosine and double. $\dfrac{\alpha}{2}=\cos^{-1}(0.926)=22.18^\circ\ \Rightarrow\ \alpha=44.36^\circ$
4. Do the same for $\beta$. $\cos\dfrac{\beta}{2}=\sqrt{\dfrac{S(S-b)}{ac}}=\sqrt{\dfrac{9(9-6)}{5\times7}}=\sqrt{\dfrac{27}{35}}=0.878$
5. Take the inverse cosine and double. $\dfrac{\beta}{2}=\cos^{-1}(0.878)=28.58^\circ\ \Rightarrow\ \beta=57.20^\circ$
6. The angles add to $180^\circ$. $\gamma=180^\circ-\alpha-\beta=180^\circ-44.36^\circ-57.20^\circ=78.44^\circ$

\alpha=44.36^\circ,\quad\beta=57.20^\circ,\quad\gamma=78.44^\circ

> **Note**
> The book rounds each half angle to two decimal places, so its angles differ from the exact values (
>
> 44.42^\circ
>
> ,
>
> 57.12^\circ
>
> ,
>
> 78.46^\circ
>
> ) in the second decimal place. Both are acceptable.
>

#### Check point: half-angle formulae for sines and tangents

Solve the triangle ABC when $a=5\,\mathrm{cm}$, $b=6\,\mathrm{cm}$, $c=7\,\mathrm{cm}$ using the half-angle formulae for sines and tangents. Which method is easier?

1. $S=9$, as before, so $S-a=4$, $S-b=3$, $S-c=2$.
2. Sine method for $\alpha$. $\sin\dfrac{\alpha}{2}=\sqrt{\dfrac{(S-b)(S-c)}{bc}}=\sqrt{\dfrac{3\times2}{42}}=0.378\ \Rightarrow\ \dfrac{\alpha}{2}=22.21^\circ,\ \alpha=44.42^\circ$
3. Tangent method for $\alpha$ (same answer). $\tan\dfrac{\alpha}{2}=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}=\sqrt{\dfrac{6}{36}}=0.408\ \Rightarrow\ \alpha=44.42^\circ$
4. Tangent method for $\beta$. $\tan\dfrac{\beta}{2}=\sqrt{\dfrac{(S-a)(S-c)}{S(S-b)}}=\sqrt{\dfrac{4\times2}{9\times3}}=0.544\ \Rightarrow\ \dfrac{\beta}{2}=28.56^\circ,\ \beta=57.12^\circ$
5. Third angle. $\gamma=180^\circ-44.42^\circ-57.12^\circ=78.46^\circ$
6. The tangent formula has the simplest numbers here, because the denominator $S(S-a)$ is just a product of two small numbers and no side product $bc$ is needed. The cosine method needs a different square root of products of sides for each angle. Whichever you pick, all three give the same angles.

\alpha\approx44.42^\circ,\quad\beta\approx57.12^\circ,\quad\gamma\approx78.46^\circ

#### Check point: isosceles triangle

The base of an isosceles triangle measures $14.5\,\mathrm{cm}$ and the vertex angle measures $110^\circ$. (a) Find one of the congruent sides to the nearest hundredth. (b) Find the perimeter.

1. The base angles are equal and add to $180^\circ-110^\circ=70^\circ$, so each is $35^\circ$. The base is opposite the $110^\circ$ angle and a congruent side $x$ is opposite a $35^\circ$ angle. $\dfrac{x}{\sin35^\circ}=\dfrac{14.5}{\sin110^\circ}$
2. (a) Solve for $x$. $x=\dfrac{14.5\sin35^\circ}{\sin110^\circ}=\dfrac{14.5\times0.5736}{0.9397}=8.85\,\mathrm{cm}$
3. (b) Perimeter $=$ base $+$ two congruent sides. $P=14.5+2(8.85)=32.2\,\mathrm{cm}$

x\approx8.85\,\mathrm{cm},\quad P\approx32.2\,\mathrm{cm}

#### Check point: diameter of the circle

Find the diameter of the circle in the figure: a chord of length $8.3$ is cut off by two radii that make an angle of $110^\circ$ at the centre.


![Circle with centre O, two radii at 110 degrees and the chord joining their ends of length 8.3.](images/unit-8-application-of-trigonometry-fig21.svg)

*The two radii r and the chord 8.3 form an isosceles triangle with vertex angle 110^\circ .*


1. The two radii are equal, so the triangle is isosceles with vertex angle $110^\circ$ and base angles $\dfrac{180^\circ-110^\circ}{2}=35^\circ$.
2. Law of sines: the chord $8.3$ is opposite $110^\circ$ and the radius is opposite $35^\circ$. $\dfrac{r}{\sin35^\circ}=\dfrac{8.3}{\sin110^\circ}\ \Rightarrow\ r=\dfrac{8.3\times0.5736}{0.9397}=5.07$
3. The diameter is twice the radius. $d=2r\approx10.13$

d\approx10.13

## 8.8 Area of a triangular region · Often examined

### (a) Area when two sides and the included angle are given

When two sides and the included angle of a triangle are known, the size and shape of the triangle are determined. So these values can be used to find the area. Take an acute-angled triangle ABC.

### Derivation Area of a triangle from two sides and the included angle

**Aim.** Prove that $\Delta=\dfrac12bc\sin\alpha=\dfrac12ac\sin\beta=\dfrac12ab\sin\gamma$.

Assumptions.

- Triangle ABC is acute-angled.


![Acute triangle ABC with the perpendicular CD of length h to the base AB.](images/unit-8-application-of-trigonometry-fig22.svg)

*Figure 8.11: Triangle ABC with the height h=CD on the base AB=c .*


1. The area of a triangle is half the base times the height. Take $AB=c$ as the base and $CD=h$ as the height. $\Delta=\dfrac12\times AB\times CD=\dfrac12\times c\times h\qquad\text{(i)}$
2. In right triangle $ACD$, $h$ is opposite the angle $\alpha$ and $AC=b$ is the hypotenuse. $\dfrac{h}{b}=\sin\alpha\ \Rightarrow\ h=b\sin\alpha$
3. Put this $h$ in (i). $\Delta=\dfrac12\times c\times b\sin\alpha=\dfrac12bc\sin\alpha$
4. In right triangle $BCD$, $h$ is opposite the angle $\beta$ and $BC=a$ is the hypotenuse. $\dfrac{h}{a}=\sin\beta\ \Rightarrow\ h=a\sin\beta$
5. Put this $h$ in (i). $\Delta=\dfrac12\times c\times a\sin\beta=\dfrac12ac\sin\beta$
6. Taking the perpendicular on side $a$ gives in the same way the third form. $\Delta=\dfrac12ab\sin\gamma$

Result

\Delta=\dfrac12bc\sin\alpha=\dfrac12ac\sin\beta=\dfrac12ab\sin\gamma

The area of a triangle is half the product of two sides times the sine of the angle between them (the included angle).

### Derivation Area formula for an obtuse triangle

**Aim.** Challenge of the book: take an obtuse-angled triangle and prove $\Delta=\dfrac12ab\sin\gamma$. Here the obtuse angle is taken at A, so the proof is for $\Delta=\dfrac12bc\sin\alpha$; the other forms follow in the same way.

Assumptions.

- The angle \alpha at A is obtuse.


![Obtuse triangle ABC with the perpendicular from C meeting BA extended at D.](images/unit-8-application-of-trigonometry-fig23.svg)

*Figure 8.12: Obtuse angle at A; the height h=CD falls on BA extended.*


1. Draw $CD\perp BA$ extended, with $CD=h$. The angle $\angle CAD=180^\circ-\alpha$ is acute.
2. The area is half the base $AB=c$ times the height $h$. $\Delta=\dfrac12\,c\,h$
3. In right triangle $ADC$, $h$ is opposite $180^\circ-\alpha$ and $AC=b$ is the hypotenuse. $h=b\sin(180^\circ-\alpha)$
4. Use $\sin(180^\circ-\alpha)=\sin\alpha$. $h=b\sin\alpha$
5. Substitute. $\Delta=\dfrac12\,c\,b\sin\alpha=\dfrac12bc\sin\alpha$

Result

\Delta=\dfrac12bc\sin\alpha

The formula also holds when the included angle is obtuse, because $\sin\alpha=\sin(180^\circ-\alpha)$ is positive.

#### Example 1

Find the area of triangle DEF if $DE=10$, $EF=8$ and $\angle E=30^\circ$.

1. The angle $E$ is included between the sides $DE$ and $EF$, so use $\Delta=\dfrac12\times DE\times EF\times\sin E$. $\Delta=\dfrac12\times10\times8\times\sin30^\circ$
2. Simplify with $\sin30^\circ=0.5$. $\Delta=40\times0.5=20$

\Delta=20\ \text{square units}

> **Check point**
> Check point 1: in a parallelogram ABCD the adjacent angles
>
> A
>
> and
>
> B
>
> are supplementary, so
>
> \sin A=\sin(180^\circ-B)=\sin B
>
> . So
>
> (AB)(BC)\sin B
>
> and
>
> (AB)(BC)\sin A
>
> are equal, and Rashid and Shehzad both got the correct area.
>

> **Check point**
> Check point 2: Urwa is right. A rhombus is a parallelogram with all sides equal, so its area is
>
> (PQ)(PS)\sin P=(PQ)(PQ)\sin P=(PQ)^2\sin P
>
> .
>

#### Worked example: area of a plot and a cross-check

A triangular plot has two sides of $12\,\mathrm{m}$ and $9\,\mathrm{m}$ meeting at an angle of $130^\circ$. Find its area. Then find the third side with the law of cosines and check the area with Heron's formula.


![Triangle with sides 12 m and 9 m meeting at A at an angle of 130 degrees.](images/unit-8-application-of-trigonometry-fig24.svg)

*Two sides and the included angle of 130^\circ .*


1. The angle $130^\circ$ is between the two given sides, so use $\Delta=\dfrac12ab\sin\gamma$. For an obtuse angle $\sin130^\circ=\sin50^\circ=0.7660$. $\Delta=\dfrac12\times12\times9\times\sin130^\circ=54\times0.7660=41.4\,\mathrm{m^2}$
2. Third side by the law of cosines. For an obtuse angle $\cos130^\circ=-\cos50^\circ=-0.6428$. $a^2=12^2+9^2-2(12)(9)\cos130^\circ=225+138.8=363.8\ \Rightarrow\ a=19.07\,\mathrm{m}$
3. Semi-perimeter. $S=\dfrac{12+9+19.07}{2}=20.04$
4. Heron's formula. $\Delta=\sqrt{20.04\times(20.04-12)(20.04-9)(20.04-19.075)}=\sqrt{20.04\times8.04\times11.04\times0.965}\approx41.4\,\mathrm{m^2}$
5. The two areas agree (the small difference comes from rounding).

\Delta\approx41.4\,\mathrm{m^2}

### (b) Area when two angles and one side are given

If $a$ is a side of triangle ABC and two angles, say $\beta$ and $\gamma$, are given, then

> \Delta=\dfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}
>

### Derivation Area from one side and two angles

**Aim.** Prove $\Delta=\dfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}$.

1. It was proved above that the area is given by $\Delta=\dfrac12ab\sin\gamma$. $\Delta=\dfrac12ab\sin\gamma\qquad\text{(i)}$
2. Here $b$ is not given, so replace it using the law of sines $\dfrac{b}{\sin\beta}=\dfrac{a}{\sin\alpha}$. $b=\dfrac{a\sin\beta}{\sin\alpha}$
3. Substitute this $b$ in (i). $\Delta=\dfrac12a\left(\dfrac{a\sin\beta}{\sin\alpha}\right)\sin\gamma$
4. Simplify. $\Delta=\dfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}$

Result

\Delta=\dfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}

In the same way, $\Delta=\dfrac12b^2\dfrac{\sin\alpha\sin\gamma}{\sin\beta}$ and $\Delta=\dfrac12c^2\dfrac{\sin\alpha\sin\beta}{\sin\gamma}$. If the given side is $b$, use the second form; if it is $c$, use the third. The given side is squared and sits in front, and the sine of the opposite angle is in the denominator.

> **Check point**
> Check point: to prove
>
> \Delta=\dfrac12b^2\dfrac{\sin\alpha\sin\gamma}{\sin\beta}
>
> start from
>
> \Delta=\dfrac12bc\sin\alpha
>
> and replace
>
> c
>
> with
>
> c=\dfrac{b\sin\gamma}{\sin\beta}
>
> . For
>
> \Delta=\dfrac12c^2\dfrac{\sin\alpha\sin\beta}{\sin\gamma}
>
> start from
>
> \Delta=\dfrac12bc\sin\alpha
>
> and replace
>
> b
>
> with
>
> b=\dfrac{c\sin\beta}{\sin\gamma}
>
> .
>

#### Example 2

Calculate the cost of grass cutting at Rs 10 per square unit of a triangular plot ABC if $a=16.5$, $\alpha=40.5^\circ$, $\beta=65^\circ$.

1. To find the area, the third angle is needed: $\gamma$. $\gamma=180^\circ-\alpha-\beta=180^\circ-40.5^\circ-65^\circ=74.5^\circ$
2. One side and two angles are known, so use $\Delta=\dfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}$. $\Delta=\dfrac12(16.5)^2\dfrac{\sin65^\circ\sin74.5^\circ}{\sin40.5^\circ}$
3. Evaluate. $\Delta=183.05\ \text{square units}$
4. Multiply by the rate. $\text{Cost}=10\times183.05=\text{Rs }1830.50$

\text{Rs }1830.50

### (c) Area when three sides are given (Heron's formula)

If $a,b,c$ are the sides of triangle ABC and $S=\dfrac{a+b+c}{2}$, then

> \Delta=\sqrt{S(S-a)(S-b)(S-c)}
>

### Derivation Heron's (Hero's) formula

**Aim.** Prove $\Delta=\sqrt{S(S-a)(S-b)(S-c)}$, where $S=\dfrac{a+b+c}{2}$.

1. It was proved above that the area is $\Delta=\dfrac12bc\sin\alpha$. $\Delta=\dfrac12bc\sin\alpha$
2. Write $\sin\alpha=2\sin\dfrac{\alpha}{2}\cos\dfrac{\alpha}{2}$ (double-angle formula). $\Delta=\dfrac12bc\times2\sin\dfrac{\alpha}{2}\cos\dfrac{\alpha}{2}=bc\sin\dfrac{\alpha}{2}\cos\dfrac{\alpha}{2}$
3. Use the half-angle formulae for $\sin\dfrac{\alpha}{2}$ and $\cos\dfrac{\alpha}{2}$. $\Delta=bc\times\sqrt{\dfrac{(S-b)(S-c)}{bc}}\times\sqrt{\dfrac{S(S-a)}{bc}}$
4. Multiply the roots. $bc\times\sqrt{\dfrac{1}{bc\cdot bc}}=bc\times\dfrac{1}{bc}=1$. $\Delta=\sqrt{S(S-a)(S-b)(S-c)}$

Result

\Delta=\sqrt{S(S-a)(S-b)(S-c)}

The area depends only on the three sides. This formula is known as Hero's formula or Heron's formula.

#### Example 3

Find the area of a triangle with sides $16$, $18$, $20$.

1. Let $a=16$, $b=18$, $c=20$. Find $S$. $S=\dfrac{16+18+20}{2}=\dfrac{54}{2}=27$
2. Apply Heron's formula. $\Delta=\sqrt{27(27-16)(27-18)(27-20)}=\sqrt{27\times11\times9\times7}=\sqrt{18711}$
3. Take the square root. $\Delta=136.79$

\Delta=136.79\ \text{square units}

#### Check point: two equal sides

Two sides of a triangle are $20\,\mathrm{cm}$ long each. Find the angle between both sides if the area of the triangle is $200$ square units.

1. The angle $\theta$ is included between the two sides, so use $\Delta=\dfrac12ab\sin\theta$. $200=\dfrac12\times20\times20\times\sin\theta=200\sin\theta$
2. Solve for $\sin\theta$. $\sin\theta=1\ \Rightarrow\ \theta=90^\circ$

\theta=90^\circ

> **In the exam**
> Choose the area formula from what is given: two sides and the included angle use
>
> \dfrac12ab\sin\gamma
>
> ; one side and two angles use
>
> \dfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}
>
> (find the third angle first if needed); three sides use Heron's formula.
>

## 8.9 Circles connected with triangles · Often examined

### (a) Circumcircle

A circle passing through the vertices of any triangle (polygon) is called the **circumcircle**. Its centre is called the **circumcentre** and its radius the **circumradius**, denoted by $R$.

### (b) Incircle

A circle drawn inside a triangle (polygon) and touching its sides is called the **incircle** or inscribed circle. It is the largest circle contained in the triangle. Its centre is called the **incentre**, usually denoted by $I$, and its radius is called the **inradius**, denoted by $r$.

### (c) Escribed circle

A circle touching one side of a triangle externally and the extensions of the other two sides internally is called an **escribed circle** (e-circle or ex-circle). Its centre is called the **e-centre** and its radius the **e-radius**. If the circle touches the extended arms of the angle $A$ (the circle drawn opposite to the vertex $A$) of triangle ABC, its centre and radius are denoted by $I_1$ and $r_1$. Similarly:

- the centre and radius of the e-circle opposite to the vertex B are denoted by I_2 and r_2 ;
- the centre and radius of the e-circle opposite to the vertex C are denoted by I_3 and r_3 .


![Three drawings: a circle through the vertices of a triangle, a circle inside a triangle, and a circle touching one side and the extensions of the other two.](images/unit-8-application-of-trigonometry-fig25.svg)

*Figure 8.13: Circumcircle (radius R ), incircle (radius r ) and an escribed circle (radius r_1 , opposite vertex A).*


> **Key fact**
> (i) The circumcentre is the point of intersection of the right bisectors (perpendicular bisectors) of the sides of a triangle. (ii) The incentre is the point of intersection of the angle bisectors of a triangle. (iii) The e-centre is the point of intersection of one internal bisector of an angle and the external bisectors of the other two angles.
>

### Circumradius in terms of a side and the opposite angle

### Derivation Circumradius $R=\dfrac{a}{2\sin\alpha}$

**Aim.** Let $O$ be the circumcentre of triangle ABC. Prove $R=\dfrac{a}{2\sin\alpha}$ for an acute, obtuse and right angle $\alpha$.


![Three circles with a triangle ABC inscribed: alpha acute with diameter BD, alpha obtuse with diameter BD, and alpha right with BC as diameter.](images/unit-8-application-of-trigonometry-fig26.svg)

*Figure 8.14: The diameter BD and the chord BC=a for an acute, an obtuse and a right angle \alpha .*


1. Draw the diameter $BD$ through $O$ and join $C$ to $D$. Then $BD=2R$ and $BC=a$.
2. **Case 1: $\alpha$ acute (figure i).** $\alpha$ and $\angle BDC$ are angles in the same segment on the chord $BC$, so they are equal. $\angle BDC=\alpha$
3. $\angle BCD=90^\circ$ (angle in a semicircle), so in right triangle $BCD$ the side $BC$ is opposite $\angle BDC$ and $BD$ is the hypotenuse. $\dfrac{BC}{BD}=\sin\angle BDC=\sin\alpha\ \Rightarrow\ \dfrac{a}{2R}=\sin\alpha\ \Rightarrow\ R=\dfrac{a}{2\sin\alpha}$
4. **Case 2: $\alpha$ obtuse (figure ii).** $ABDC$ is a cyclic quadrilateral, so opposite angles add to $180^\circ$. $\alpha+\angle BDC=180^\circ\ \Rightarrow\ \angle BDC=\pi-\alpha$
5. In right triangle $BCD$ use $\sin(\pi-\alpha)=\sin\alpha$. $\dfrac{BC}{BD}=\sin(\pi-\alpha)=\sin\alpha\ \Rightarrow\ \dfrac{a}{2R}=\sin\alpha\ \Rightarrow\ R=\dfrac{a}{2\sin\alpha}$
6. **Case 3: $\alpha$ right (figure iii).** An angle in a semicircle is a right angle, so $BC$ is a diameter and $a=BC=2R$. $\dfrac{a}{2R}=1=\sin\dfrac{\pi}{2}=\sin\alpha\ \Rightarrow\ R=\dfrac{a}{2\sin\alpha}$
7. In the same way for the other two angles. $R=\dfrac{b}{2\sin\beta}\quad\text{and}\quad R=\dfrac{c}{2\sin\gamma}$

Result

R=\dfrac{a}{2\sin\alpha}=\dfrac{b}{2\sin\beta}=\dfrac{c}{2\sin\gamma}

The three cases cover every kind of angle, so the result holds for any triangle.

> **Key fact**
> Since
>
> R=\dfrac{a}{2\sin\alpha}=\dfrac{b}{2\sin\beta}=\dfrac{c}{2\sin\gamma}
>
> , it follows that
>
> \dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}=2R
>
> , which is the law of sines. The common ratio in the law of sines is the diameter of the circumcircle.
>

### Circumradius in terms of the sides of the triangle

### Derivation Circumradius $R=\dfrac{abc}{4\Delta}$

**Aim.** Prove $R=\dfrac{abc}{4\Delta}$.

1. Start from the result of the previous derivation. $R=\dfrac{a}{2\sin\alpha}$
2. Write $\sin\alpha=2\sin\dfrac{\alpha}{2}\cos\dfrac{\alpha}{2}$. $R=\dfrac{a}{2\times2\sin\dfrac{\alpha}{2}\cos\dfrac{\alpha}{2}}$
3. Use the half-angle formulae for $\sin\dfrac{\alpha}{2}$ and $\cos\dfrac{\alpha}{2}$. $R=\dfrac{a}{4\sqrt{\dfrac{(S-b)(S-c)}{bc}}\sqrt{\dfrac{S(S-a)}{bc}}}$
4. Combine the roots. The two $bc$ in the denominators give $\sqrt{\dfrac{1}{b^2c^2}}=\dfrac{1}{bc}$, which moves $bc$ to the top. $R=\dfrac{abc}{4\sqrt{S(S-a)(S-b)(S-c)}}$
5. By Heron's formula the root is the area $\Delta$. $R=\dfrac{abc}{4\Delta}$

Result

R=\dfrac{abc}{4\Delta}

The circumradius needs only the three sides: the area comes from Heron's formula.

### Inradius of a triangle

### Derivation Inradius $r=\dfrac{\Delta}{S}$

**Aim.** Prove $r=\dfrac{\Delta}{S}$ where $r$ is the radius of the incircle of triangle ABC and $S=\dfrac{a+b+c}{2}$.


![Triangle ABC with its incircle, centre I, and perpendicular radii to the three sides at D, E and F.](images/unit-8-application-of-trigonometry-fig27.svg)

*Figure 8.15: The incentre I and the three radii ID , IE , IF to the sides.*


1. Draw the three angle bisectors. They meet at the incentre $I$. Joining $I$ to the vertices divides the triangle into three triangles $IBC$, $IAC$ and $IAB$.
2. Draw the altitudes $ID$, $IE$, $IF$ of these triangles on the sides $BC$, $AC$, $AB$. Each is a radius of the incircle. $ID=IE=IF=r$
3. The area of triangle ABC is the sum of the areas of the three small triangles. $\Delta=\dfrac12\times BC\times ID+\dfrac12\times AC\times IE+\dfrac12\times AB\times IF$
4. Put $BC=a$, $AC=b$, $AB=c$ and the altitudes $r$. $\Delta=\dfrac12ar+\dfrac12br+\dfrac12cr=\dfrac12r(a+b+c)$
5. Since $\dfrac{a+b+c}{2}=S$: $\Delta=r\times\dfrac{a+b+c}{2}=rS$
6. Solve for $r$. $r=\dfrac{\Delta}{S}$

Result

r=\dfrac{\Delta}{S}

The inradius is the area divided by the semi-perimeter.

> **Key fact**
> The book remarks that a circle and a triangle are made of different ideas (curves and straight lines), and that the combination of a circumcircle and an incircle with a triangle is used by engineers in making parts of machines.
>

### E-radius of a triangle

### Derivation E-radius $r_1=\dfrac{\Delta}{S-a}$

**Aim.** Prove $r_1=\dfrac{\Delta}{S-a}$ for the e-circle opposite the vertex A.


![Triangle ABC with the excircle opposite A on the far side of BC, touching BC and the extensions of AB and AC.](images/unit-8-application-of-trigonometry-fig28.svg)

*Figure 8.16: The e-circle opposite A, with centre I_1 and the radii I_1D , I_1E , I_1F to the lines AB , BC , AC .*


1. Draw the internal bisector of $\angle A$ and the external bisectors of $\angle B$ and $\angle C$. They meet at $I_1$, the centre of the e-circle. Join $I_1$ to $A$, $B$, $C$.
2. Draw the altitudes $I_1D$ on $AB$, $I_1E$ on $BC$ and $I_1F$ on $AC$. Each is a radius of the e-circle. $I_1D=I_1E=I_1F=r_1$
3. The triangle $I_1AB$ and $I_1AC$ together cover the triangle ABC and the triangle $I_1BC$. So the area of ABC is found by subtracting $I_1BC$. $\Delta=\text{area }I_1AB+\text{area }I_1AC-\text{area }I_1BC$
4. Write each area as half base times height. $\Delta=\dfrac12\times AB\times I_1D+\dfrac12\times AC\times I_1F-\dfrac12\times BC\times I_1E$
5. Put $AB=c$, $AC=b$, $BC=a$ and the three heights $r_1$. $\Delta=\dfrac12cr_1+\dfrac12br_1-\dfrac12ar_1=\dfrac12r_1(c+b-a)$
6. Use $a+b+c=2S$, so $b+c-a=2S-2a$. $\Delta=r_1\times\dfrac{2S-2a}{2}=r_1\times\dfrac{2(S-a)}{2}=r_1(S-a)$
7. Solve for $r_1$. $r_1=\dfrac{\Delta}{S-a}$

Result

r_1=\dfrac{\Delta}{S-a},\qquad r_2=\dfrac{\Delta}{S-b},\qquad r_3=\dfrac{\Delta}{S-c}

The other two e-radii are obtained in the same way, using the e-circles opposite B and C.

**The radii of the circles connected with a triangle, with \Delta=\sqrt{S(S-a)(S-b)(S-c)} and S=\dfrac{a+b+c}{2} .**

| Radius | Formula | Meaning |
| --- | --- | --- |
| $R$ | $\dfrac{abc}{4\Delta}=\dfrac{a}{2\sin\alpha}$ | circumradius |
| $r$ | $\dfrac{\Delta}{S}$ | inradius |
| $r_1,\ r_2,\ r_3$ | $\dfrac{\Delta}{S-a},\ \dfrac{\Delta}{S-b},\ \dfrac{\Delta}{S-c}$ | e-radii opposite $A$, $B$, $C$ |

#### Example 1

Find $r$, $R$ and $r_2$ when $a=8$, $b=9$, $c=11$.

Given

- a = 8
- b = 9
- c = 11

To find

- r
- R
- r_2

1. Find the semi-perimeter. $S=\dfrac{8+9+11}{2}=\dfrac{28}{2}=14$
2. Find the area by Heron's formula. $\Delta=\sqrt{14(14-8)(14-9)(14-11)}=\sqrt{14\times6\times5\times3}=\sqrt{1260}=35.5$
3. Inradius. $r=\dfrac{\Delta}{S}=\dfrac{35.5}{14}=2.54$
4. Circumradius. $R=\dfrac{abc}{4\Delta}=\dfrac{8\times9\times11}{4\times35.5}=\dfrac{792}{142}=5.58$
5. E-radius opposite $B$. $r_2=\dfrac{\Delta}{S-b}=\dfrac{35.5}{14-9}=\dfrac{35.5}{5}=7.1$

r=2.54,\quad R=5.58,\quad r_2=7.1

#### Check point: e-radii

Find $r_1$, $r_2$ and $r_3$ when $a=5.4$, $b=7.6$ and $c=10.2$.

1. Semi-perimeter. $S=\dfrac{5.4+7.6+10.2}{2}=11.6$
2. Area by Heron's formula, with $S-a=6.2$, $S-b=4.0$, $S-c=1.4$. $\Delta=\sqrt{11.6\times6.2\times4.0\times1.4}=\sqrt{402.75}=20.07$
3. Use $r_1=\dfrac{\Delta}{S-a}$, $r_2=\dfrac{\Delta}{S-b}$, $r_3=\dfrac{\Delta}{S-c}$. $r_1=\dfrac{20.07}{6.2}=3.24,\qquad r_2=\dfrac{20.07}{4.0}=5.02,\qquad r_3=\dfrac{20.07}{1.4}=14.34$

r_1\approx3.24,\quad r_2\approx5.02,\quad r_3\approx14.34

#### Example 2

Prove that $r_2=4R\cos\dfrac{\alpha}{2}\cos\dfrac{\gamma}{2}\sin\dfrac{\beta}{2}$.

1. Start with the right-hand side and put $R=\dfrac{abc}{4\Delta}$ and the half-angle formulae. $\text{R.H.S.}=4R\cos\dfrac{\alpha}{2}\cos\dfrac{\gamma}{2}\sin\dfrac{\beta}{2}=4\times\dfrac{abc}{4\Delta}\times\sqrt{\dfrac{S(S-a)}{bc}}\times\sqrt{\dfrac{S(S-c)}{ab}}\times\sqrt{\dfrac{(S-a)(S-c)}{ac}}$
2. Multiply the three roots. The product of the denominators is $bc\times ab\times ac=a^2b^2c^2$, and the numerators give $S^2(S-a)^2(S-c)^2$. $=\dfrac{abc}{\Delta}\times\sqrt{\dfrac{S^2(S-a)^2(S-c)^2}{a^2b^2c^2}}=\dfrac{abc}{\Delta}\times\dfrac{S(S-a)(S-c)}{abc}$
3. Cancel $abc$. Multiply top and bottom of the fraction by $(S-b)$ to bring in $\Delta^2=S(S-a)(S-b)(S-c)$. $=\dfrac{1}{\Delta}\times\dfrac{S(S-a)(S-b)(S-c)}{S-b}=\dfrac{\Delta^2}{\Delta(S-b)}$
4. Cancel one $\Delta$. $=\dfrac{\Delta}{S-b}=r_2=\text{L.H.S.}$

r_2=4R\cos\dfrac{\alpha}{2}\cos\dfrac{\gamma}{2}\sin\dfrac{\beta}{2}

> **Check point**
> Check point: to show
>
> 4R\cos\dfrac{\alpha}{2}\cos\dfrac{\beta}{2}\sin\dfrac{\gamma}{2}=r_3
>
> , repeat the same working with the half-angle formulae for
>
> \cos\dfrac{\alpha}{2}
>
> ,
>
> \cos\dfrac{\beta}{2}
>
> and
>
> \sin\dfrac{\gamma}{2}
>
> . The product of the three roots is
>
> \dfrac{S(S-a)(S-b)}{abc}
>
> , so the whole expression is
>
> \dfrac{abc}{\Delta}\times\dfrac{S(S-a)(S-b)}{abc}=\dfrac{S(S-a)(S-b)(S-c)}{\Delta(S-c)}=\dfrac{\Delta^2}{\Delta(S-c)}=\dfrac{\Delta}{S-c}=r_3
>
> .
>

#### Worked example: the circles of the 13, 14, 15 triangle

A triangle has sides $a=14$, $b=15$, $c=13$. Find its inradius $r$, circumradius $R$ and the e-radius $r_1$ opposite A. Check $R$ with the law of sines.

Given

- a = 14
- b = 15
- c = 13

To find

- r
- R
- r_1


![Triangle with sides 13, 14, 15 and its incircle touching all three sides.](images/unit-8-application-of-trigonometry-fig29.svg)

*The triangle drawn to scale with its incircle of radius r=4 .*


1. Semi-perimeter and area (Heron). $S=\dfrac{14+15+13}{2}=21,\qquad\Delta=\sqrt{21\times7\times6\times8}=\sqrt{7056}=84$
2. Inradius. $r=\dfrac{\Delta}{S}=\dfrac{84}{21}=4$
3. Circumradius. $R=\dfrac{abc}{4\Delta}=\dfrac{14\times15\times13}{4\times84}=\dfrac{2730}{336}=8.125$
4. E-radius opposite $A$ (the side $a=14$ is opposite $A$, so use $S-a=7$). $r_1=\dfrac{\Delta}{S-a}=\dfrac{84}{7}=12$
5. Check with $R=\dfrac{a}{2\sin\alpha}$. By the law of cosines $\cos\alpha=\dfrac{15^2+13^2-14^2}{2\times15\times13}=\dfrac{198}{390}=0.5077$, so $\sin\alpha=0.8615$. $R=\dfrac{14}{2\times0.8615}=8.125$

r=4,\quad R=8.125,\quad r_1=12

## 8.10 Trigonometric problems in three dimensions · Often examined

3-D trigonometry is an application of the trigonometric skills developed for three-dimensional shapes, used to find unknown sides and angles. Pythagoras theorem, the trigonometric ratios, the law of sines (sine rule) and the law of cosines (cosine rule) are combined to find missing angles and sides of triangles that lie inside 3-dimensional shapes.

The flowchart below helps to decide which path to use.


![Flowchart: if the triangle has a right angle, use SOH CAH TOA when angles are involved, otherwise Pythagoras theorem; if it has no right angle, use the sine rule when a side and its opposite angle are known, otherwise the cosine rule.](images/unit-8-application-of-trigonometry-fig30.svg)

*Figure 8.17: Which rule to use for a triangle drawn inside a 3-D shape.*


In order to find a missing angle or side within a 3-dimensional shape:

1. Step 1. Find the missing side or angle of a triangle (one that can be solved from the given data).
2. Step 2. Sketch and label the second triangle using the information from Step 1.
3. Step 3. Calculate the missing side or angle of the final triangle.

> **Tip**
> In a 3-D shape, pick out a flat triangle that contains the unknown and redraw it on its own with its true lengths and angles. SOH CAH TOA here means: sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, tangent is opposite over adjacent. Every right angle in the shape (an edge standing straight up from the floor, or the angle between two faces of a box) gives a right-angled triangle.
>

#### Example 1

Find the length of $EC$ in the given cuboid ($AE=12\,\mathrm{cm}$, $BC=16\,\mathrm{cm}$, $\angle CAB=45^\circ$).


![Cuboid with vertices A to H, with EC drawn as a thick diagonal, AC dashed, 12 cm height, 16 cm width and an angle of 45 degrees at A.](images/unit-8-application-of-trigonometry-fig31.svg)

*Cuboid with the base ABCD and the top EFGH . The required length is the diagonal EC ; AC is the diagonal of the base.*


1. **Step 1: find $AC$ from the right triangle $ABC$** (right angle at $B$). $AC$ is the hypotenuse $H$ and $BC=16$ is opposite $\theta=45^\circ$. $\sin\theta=\dfrac{16}{H}\ \Rightarrow\ H=\dfrac{16}{\sin45^\circ}=\dfrac{16}{0.707}=22.63\,\mathrm{cm}$
2. **Step 2: sketch the second triangle $EAC$.** The edge $EA$ stands straight up from the base, so it is perpendicular to $AC$. $EA=12$, $AC=22.63$ and $EC=x$ is the hypotenuse.
3. **Step 3: Pythagoras theorem in the right triangle $EAC$.** $x^2=12^2+22.63^2=144+512.12=656.12$
4. Take the square root. $x=\sqrt{656.12}=25.61\,\mathrm{cm}$

EC=25.61\,\mathrm{cm}

#### Example 2

$ABCDEF$ is an isosceles triangular prism. $BC=8\,\mathrm{cm}$, $\angle DFE=70^\circ$ and $\angle FCD=45^\circ$. Find $CD$.


![Triangular prism with end triangles ABC and DEF, the diagonal CD drawn thick, angle 70 degrees at F and 45 degrees at C.](images/unit-8-application-of-trigonometry-fig32.svg)

*Triangular prism: the end faces are the isosceles triangles ABC and DEF , and CF , BE , AD are the parallel edges. The required length is CD .*


To find $CD$, the length $DF$ is needed. So first consider triangle $DEF$ to find $DF$. Since the prism is right, $EF=BC=8\,\mathrm{cm}$. Let $G$ be the midpoint of $EF$. As $DEF$ is isosceles, $DG\perp EF$ and $GF=4\,\mathrm{cm}$.


![Two right triangles: DGF with base GF 4 cm and angle 70 degrees, and CFD with DF 11.695 and angle 45 degrees at C.](images/unit-8-application-of-trigonometry-fig33.svg)

*Left: right triangle DGF with GF=4\,\mathrm{cm} and \angle F=70^\circ . Right: right triangle CFD with the right angle at F .*


1. **Step 1: right triangle $DGF$.** $GF$ is adjacent to $70^\circ$ and $DF$ is the hypotenuse. $\cos70^\circ=\dfrac{4}{DF}\ \Rightarrow\ DF=\dfrac{4}{\cos70^\circ}=11.695\,\mathrm{cm}$
2. **Step 2: the second triangle $CFD$.** The edge $CF$ is perpendicular to the end face $DEF$, so $\angle CFD=90^\circ$. $DF=11.695$ is opposite the $45^\circ$ angle at $C$ and $CD$ is the hypotenuse.
3. **Step 3: sine ratio in $CFD$.** $\sin45^\circ=\dfrac{11.695}{CD}\ \Rightarrow\ CD=\dfrac{11.695}{\sin45^\circ}=16.54\,\mathrm{cm}$

CD=16.54\,\mathrm{cm}

#### Example 3

Find $\angle x$ in the figure, where $P$ is the midpoint of $DC$ ($AF=40\,\mathrm{cm}$, $\angle EAF=30^\circ$, $PF=50\,\mathrm{cm}$).


![Box with A, B, C, D in front and E, F, G, H behind, P the midpoint of DC, with lines PE and PF and the angle x at P.](images/unit-8-application-of-trigonometry-fig34.svg)

*A box with the points E and F on the top back edge and P the midpoint of the bottom front edge DC . The required angle x=\angle EPF .*


To find $x$, the length $EF=a$ is needed, which is a side of the triangle $AEF$.


![Right triangle AEF with hypotenuse 40 cm and angle 30 degrees, and the isosceles triangle PEF with two sides of 50 cm and base 20 cm.](images/unit-8-application-of-trigonometry-fig35.svg)

*Left: right triangle AEF (right angle at E ). Right: isosceles triangle PEF .*


1. **Step 1: right triangle $AEF$.** $EF=a$ is opposite the $30^\circ$ angle and $AF=40$ is the hypotenuse. $\dfrac{EF}{AF}=\sin30^\circ\ \Rightarrow\ \dfrac{a}{40}=\dfrac12\ \Rightarrow\ a=20,\quad EF=20\,\mathrm{cm}$
2. **Step 2: the triangle $PEF$.** $P$ is the midpoint of $DC$, so by symmetry $PE=PF=50\,\mathrm{cm}$. Triangle $PEF$ is isosceles with sides $50$, $50$, $20$.
3. **Step 3: no right angle, three sides known, so use the law of cosines** for the angle $x$ opposite the side $20$. $\cos x=\dfrac{50^2+50^2-20^2}{2(50)(50)}=\dfrac{2500+2500-400}{5000}=\dfrac{4600}{5000}=0.92$
4. Take the inverse cosine. $x=\cos^{-1}(0.92)=23.1^\circ$

\angle EPF=23.1^\circ

#### Worked example: angle between a diagonal and the base

A box is $8\,\mathrm{cm}$ long, $6\,\mathrm{cm}$ wide and $5\,\mathrm{cm}$ high. Find the length of the diagonal $AG$ from the corner $A$ of the floor to the opposite top corner $G$, and the angle $\theta$ it makes with the floor. A student writes $\tan\theta=\dfrac{5}{8}$. Find the mistake.


![Box with the space diagonal AG drawn thick, the floor diagonal AC dashed, 8 cm long, 6 cm wide and 5 cm high, angle theta at A.](images/unit-8-application-of-trigonometry-fig36.svg)

*The space diagonal AG (thick) and the floor diagonal AC (dashed).*


1. **Step 1: the floor diagonal** $AC$ in the right triangle $ABC$ (right angle at $B$, $AB=8$, $BC=6$). $AC=\sqrt{8^2+6^2}=\sqrt{100}=10\,\mathrm{cm}$
2. **Step 2: the triangle $ACG$.** $CG$ stands straight up from the floor, so $\angle ACG=90^\circ$, $AC=10$, $CG=5$.
3. **Step 3: Pythagoras theorem** for the space diagonal. $AG=\sqrt{10^2+5^2}=\sqrt{125}=11.18\,\mathrm{cm}$
4. The angle $\theta$ between $AG$ and the floor is the angle between $AG$ and its shadow $AC$ on the floor, so it is $\angle GAC$. $CG$ is opposite and $AC$ is adjacent. $\tan\theta=\dfrac{CG}{AC}=\dfrac{5}{10}=0.5\ \Rightarrow\ \theta=26.6^\circ$
5. Check with the sine: $\sin\theta=\dfrac{5}{11.18}=0.447$, and $\sin26.6^\circ=0.448$.
6. The mistake: the student used the edge $AB=8$ as the adjacent side. The adjacent side must be the floor diagonal $AC=10$, because the angle with the floor is measured against the line on the floor directly below $AG$.

AG=\sqrt{125}\approx11.18\,\mathrm{cm},\quad\theta\approx26.6^\circ

## Formula sheet

**Point on the unit circle**

$$ P(\cos\theta,\ \sin\theta) $$
$\theta$ is the angle COP, $0<\theta<180^\circ$; $x=\cos\theta$, $y=\sin\theta$

**Angles between 90° and 180°**

$$ \sin(180^\circ-\theta)=\sin\theta,\quad\cos(180^\circ-\theta)=-\cos\theta,\quad\tan(180^\circ-\theta)=-\tan\theta $$
$180^\circ-\theta$ is the reference angle of the second-quadrant angle $\theta$

**Right-angled triangle**

$$ a^2+b^2=c^2,\qquad\alpha+\beta=90^\circ $$
$c$ is the hypotenuse, $\gamma=90^\circ$

**Law of cosines**

$$ a^2=b^2+c^2-2bc\cos\alpha,\quad b^2=a^2+c^2-2ac\cos\beta,\quad c^2=a^2+b^2-2ab\cos\gamma $$
$a,b,c$ are the sides opposite $\alpha,\beta,\gamma$

**Angles from three sides**

$$ \cos\alpha=\dfrac{b^2+c^2-a^2}{2bc},\quad\cos\beta=\dfrac{a^2+c^2-b^2}{2ac},\quad\cos\gamma=\dfrac{a^2+b^2-c^2}{2ab} $$
Used when the three sides are given

**Law of sines**

$$ \dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma} $$
Each side over the sine of its opposite angle; the common value is $2R$

**Height in the SSA case**

$$ h=b\sin\alpha $$
Compare $a$ with $h$ and $b$ to count the triangles

**Law of tangents**

$$ \dfrac{a+b}{a-b}=\dfrac{\tan\frac{\alpha+\beta}{2}}{\tan\frac{\alpha-\beta}{2}},\quad\dfrac{b+c}{b-c}=\dfrac{\tan\frac{\beta+\gamma}{2}}{\tan\frac{\beta-\gamma}{2}},\quad\dfrac{c+a}{c-a}=\dfrac{\tan\frac{\gamma+\alpha}{2}}{\tan\frac{\gamma-\alpha}{2}} $$
Use the larger side first

**Semi-perimeter**

$$ S=\dfrac{a+b+c}{2} $$
Half the perimeter of the triangle

**Cosines of half angles**

$$ \cos\dfrac{\alpha}{2}=\sqrt{\dfrac{S(S-a)}{bc}},\quad\cos\dfrac{\beta}{2}=\sqrt{\dfrac{S(S-b)}{ac}},\quad\cos\dfrac{\gamma}{2}=\sqrt{\dfrac{S(S-c)}{ab}} $$

**Sines of half angles**

$$ \sin\dfrac{\alpha}{2}=\sqrt{\dfrac{(S-b)(S-c)}{bc}},\quad\sin\dfrac{\beta}{2}=\sqrt{\dfrac{(S-a)(S-c)}{ac}},\quad\sin\dfrac{\gamma}{2}=\sqrt{\dfrac{(S-a)(S-b)}{ab}} $$

**Tangents of half angles**

$$ \tan\dfrac{\alpha}{2}=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}},\quad\tan\dfrac{\beta}{2}=\sqrt{\dfrac{(S-a)(S-c)}{S(S-b)}},\quad\tan\dfrac{\gamma}{2}=\sqrt{\dfrac{(S-a)(S-b)}{S(S-c)}} $$

**Area from two sides and the included angle**

$$ \Delta=\dfrac12bc\sin\alpha=\dfrac12ac\sin\beta=\dfrac12ab\sin\gamma $$
The angle is between the two sides used
square units

**Area from two angles and a side**

$$ \Delta=\dfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}=\dfrac12b^2\dfrac{\sin\alpha\sin\gamma}{\sin\beta}=\dfrac12c^2\dfrac{\sin\alpha\sin\beta}{\sin\gamma} $$
The squared side is the given side
square units

**Heron's formula**

$$ \Delta=\sqrt{S(S-a)(S-b)(S-c)} $$
Area from the three sides
square units

**Circumradius**

$$ R=\dfrac{a}{2\sin\alpha}=\dfrac{b}{2\sin\beta}=\dfrac{c}{2\sin\gamma}=\dfrac{abc}{4\Delta} $$
$R$ is the radius of the circle through the vertices
same unit as the sides

**Inradius**

$$ r=\dfrac{\Delta}{S} $$
$r$ is the radius of the inscribed circle
same unit as the sides

**E-radii**

$$ r_1=\dfrac{\Delta}{S-a},\quad r_2=\dfrac{\Delta}{S-b},\quad r_3=\dfrac{\Delta}{S-c} $$
$r_1,r_2,r_3$ are the radii of the e-circles opposite A, B, C
same unit as the sides

## Key terms

- **Quadrantal angle** — An angle in standard position whose terminal ray lies on a coordinate axis; a multiple of $90^\circ$ (or of $\dfrac{\pi}{2}$).
- **Coterminal angles** — Angles in standard position that have the same terminal ray.
- **Trigonometric ratio** — The ratio between two sides of a right-angled triangle, such as $\sin\theta$, $\cos\theta$, $\tan\theta$.
- **Unit circle** — A circle of radius 1 unit; a point at angle $\theta$ on it is $(\cos\theta,\sin\theta)$.
- **Reference angle** — The angle between the terminal side of a given angle and the horizontal axis.
- **Solving a triangle** — Finding all the unknown sides and angles of a triangle.
- **Oblique triangle** — Any triangle that is not a right-angled triangle (acute or obtuse).
- **Law of cosines** — $a^2=b^2+c^2-2bc\cos\alpha$ and its two companions; used for SAS and SSS.
- **Law of sines** — $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$; used for AAS, ASA and SSA.
- **Law of tangents** — $\dfrac{a+b}{a-b}=\dfrac{\tan\frac{\alpha+\beta}{2}}{\tan\frac{\alpha-\beta}{2}}$; handles the same cases as the law of cosines.
- **Semi-perimeter** — $S=\dfrac{a+b+c}{2}$, half the perimeter of the triangle.
- **Heron's formula** — The area $\Delta=\sqrt{S(S-a)(S-b)(S-c)}$ of a triangle from its three sides.
- **Circumcircle** — The circle passing through the three vertices of a triangle; centre the circumcentre, radius the circumradius $R$.
- **Incircle** — The largest circle inside a triangle, touching its three sides; centre the incentre $I$, radius the inradius $r$.
- **Escribed circle** — A circle touching one side of a triangle and the extensions of the other two; centre the e-centre, radius the e-radius $r_1$, $r_2$ or $r_3$.
- **3-D trigonometry** — Applying Pythagoras theorem, the trigonometric ratios and the laws of sines and cosines to triangles inside three-dimensional shapes.

## Exercise 8.1p. 163

Trigonometric ratios of angles between $90^\circ$ and $180^\circ$ by the reference angle: $\sin(180^\circ-\theta)=\sin\theta$, $\cos(180^\circ-\theta)=-\cos\theta$, $\tan(180^\circ-\theta)=-\tan\theta$.

### Q1

Find the reference angles of the following angles.

> **Remember**
> Reference angle (p. 163): the angle between the terminal side and the horizontal axis. For an angle
>
> \theta
>
> with
>
> 90^\circ<\theta<180^\circ
>
> it is
>
> 180^\circ-\theta
>
> .
>

**Solution**

**(i) $125^\circ$**

1. The angle $125^\circ$ lies between $90^\circ$ and $180^\circ$, so its terminal side is in the second quadrant.
2. In the second quadrant the reference angle is the acute angle between the terminal side and the negative $x$-axis: subtract the angle from $180^\circ$. $180^\circ-125^\circ=55^\circ$

55^\circ

**(ii) $138^\circ$**

1. The angle $138^\circ$ lies between $90^\circ$ and $180^\circ$, so its terminal side is in the second quadrant.
2. In the second quadrant the reference angle is the acute angle between the terminal side and the negative $x$-axis: subtract the angle from $180^\circ$. $180^\circ-138^\circ=42^\circ$

42^\circ

**(iii) $111^\circ$**

1. The angle $111^\circ$ lies between $90^\circ$ and $180^\circ$, so its terminal side is in the second quadrant.
2. In the second quadrant the reference angle is the acute angle between the terminal side and the negative $x$-axis: subtract the angle from $180^\circ$. $180^\circ-111^\circ=69^\circ$

69^\circ

**(iv) $142^\circ$**

1. The angle $142^\circ$ lies between $90^\circ$ and $180^\circ$, so its terminal side is in the second quadrant.
2. In the second quadrant the reference angle is the acute angle between the terminal side and the negative $x$-axis: subtract the angle from $180^\circ$. $180^\circ-142^\circ=38^\circ$

38^\circ

**Book answer.** (i) 55°; (ii) 42°; (iii) 69°; (iv) 38°

### Q2

If $\theta=36^\circ$. Find equivalent angle $\alpha$ in the second quadrant for which $\sin\alpha=\sin\theta$.

**Solution**


![Unit circle with a first quadrant angle of 36 degrees and its reflection in the y-axis](images/unit-8-application-of-trigonometry-fig37.svg)

*The angle \alpha=180^\circ-\theta (in accent) is the reflection of \theta in the y -axis, so P' has the same y -coordinate as P .*


1. From the unit circle, the angle $180^\circ-\theta$ in the second quadrant has the same sine as $\theta$ (the $y$-coordinate does not change under reflection in the $y$-axis). $\sin(180^\circ-\theta)=\sin\theta$
2. So the required angle is $\alpha=180^\circ-\theta$. $\alpha=180^\circ-36^\circ=144^\circ$
3. Check: $\sin144^\circ=\sin(180^\circ-36^\circ)=\sin36^\circ\approx0.588$, which equals $\sin36^\circ$.

\alpha=144^\circ

**Book answer.** 144°

### Q3

If $\theta=87^\circ$. Find equivalent angle $\beta$ in the second quadrant for which $\cos\beta=-\cos\theta$.

**Solution**


![Unit circle with a first quadrant angle of 87 degrees and its reflection in the y-axis](images/unit-8-application-of-trigonometry-fig38.svg)

*\beta=180^\circ-\theta (in accent): the reflection changes the sign of the x -coordinate, which is the cosine.*


1. Reflection in the $y$-axis changes $x$ to $-x$ and leaves $y$ unchanged, so for $\beta=180^\circ-\theta$: $\cos(180^\circ-\theta)=-\cos\theta$
2. So the required angle is $\beta=180^\circ-\theta$. $\beta=180^\circ-87^\circ=93^\circ$
3. Check: $\cos93^\circ\approx-0.052$ and $-\cos87^\circ\approx-0.052$.

\beta=93^\circ

**Book answer.** 93°

### Q4

Using a reference angle, find the exact values of $\sin120^\circ$, $\cos120^\circ$ and $\tan120^\circ$.

**Solution**


![Unit circle showing 60 degrees and 120 degrees](images/unit-8-application-of-trigonometry-fig39.svg)

*120^\circ lies in the second quadrant; its reference angle is 60^\circ (accent arc is 120^\circ ).*


1. $120^\circ$ is in the second quadrant, where sine is positive and cosine and tangent are negative.
2. Reference angle: $180^\circ-120^\circ=60^\circ$
3. Sine keeps the sign of $y$ (positive). $\sin120^\circ=\sin60^\circ=\dfrac{\sqrt3}{2}$
4. Cosine takes the sign of $x$ (negative). $\cos120^\circ=-\cos60^\circ=-\dfrac12$
5. Tangent is sine divided by cosine, so it is negative. $\tan120^\circ=-\tan60^\circ=-\sqrt3$

\sin120^\circ=\dfrac{\sqrt3}{2},\ \cos120^\circ=-\dfrac12,\ \tan120^\circ=-\sqrt3

**Book answer.** $\sin120^\circ=\sin60^\circ=\frac{\sqrt3}{2}$, $\cos120^\circ=-\cos60^\circ=-\frac12$, $\tan120^\circ=-\sqrt3$

### Q5

Using the reference angle, find $\cos\dfrac{3\pi}{4}$, $\sin\dfrac{3\pi}{4}$ and $\tan\dfrac{3\pi}{4}$.

**Solution**


![Unit circle showing pi over 4 and 3 pi over 4](images/unit-8-application-of-trigonometry-fig40.svg)

*\dfrac{3\pi}{4} (accent) is in the second quadrant with reference angle \dfrac{\pi}{4} .*


1. $\dfrac{3\pi}{4}=135^\circ$ lies in the second quadrant (between $\dfrac\pi2$ and $\pi$).
2. Reference angle: subtract from $\pi$. $\pi-\dfrac{3\pi}{4}=\dfrac{\pi}{4}$
3. Sine is positive in the second quadrant. $\sin\dfrac{3\pi}{4}=\sin\dfrac{\pi}{4}=\dfrac{1}{\sqrt2}$
4. Cosine is negative in the second quadrant. $\cos\dfrac{3\pi}{4}=-\cos\dfrac{\pi}{4}=-\dfrac{\sqrt2}{2}$
5. Tangent is the ratio, hence negative. $\tan\dfrac{3\pi}{4}=\dfrac{\sin}{\cos}=-\tan\dfrac\pi4=-1$

\cos\dfrac{3\pi}{4}=-\dfrac{\sqrt2}{2},\ \sin\dfrac{3\pi}{4}=\dfrac{1}{\sqrt2},\ \tan\dfrac{3\pi}{4}=-1

**Book answer.** $\sin\frac{3\pi}{4}=\frac{1}{\sqrt2}$, $\cos\frac{3\pi}{4}=-\frac{\sqrt2}{2}$, $\tan\frac{3\pi}{4}=-1$

### Q6

If $\cos\theta=0.559$, find the values of:

> **Remember**
> For the second quadrant:
>
> \sin(180^\circ-\theta)=\sin\theta
>
> ,
>
> \cos(180^\circ-\theta)=-\cos\theta
>
> ,
>
> \tan(180^\circ-\theta)=-\tan\theta
>
> . The reciprocal ratios follow the sign of their partners.
>

**Solution**

**(i) $\cos(180^\circ-\theta)$**

1. Use $\cos(180^\circ-\theta)=-\cos\theta$. $\cos(180^\circ-\theta)=-0.559$

-0.559

**(ii) $\sin(180^\circ-\theta)$**

1. Use $\sin(180^\circ-\theta)=\sin\theta$. First find $\sin\theta$ from $\sin^2\theta+\cos^2\theta=1$. $\sin\theta=\sqrt{1-0.559^2}=\sqrt{1-0.3125}=\sqrt{0.6875}\approx0.8292$
2. So $\sin(180^\circ-\theta)=\sin\theta$. $\sin(180^\circ-\theta)\approx0.83$

0.83

**(iii) $\tan(180^\circ-\theta)$**

1. Use $\tan(180^\circ-\theta)=-\tan\theta$ and $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$. $\tan(180^\circ-\theta)=-\dfrac{0.8292}{0.559}\approx-1.483$
2. The book rounds $\sin\theta$ to $0.83$ first, and so prints $-\dfrac{0.83}{0.559}\approx-1.485$. Both are correct to two decimal places of working.

\approx-1.48

**(iv) $\cot(180^\circ-\theta)$**

1. $\cot(180^\circ-\theta)=\dfrac{1}{\tan(180^\circ-\theta)}$, the reciprocal of part (iii). $\cot(180^\circ-\theta)=-\dfrac{0.559}{0.8292}\approx-0.674$

\approx-0.674

**(v) $\sec(180^\circ-\theta)$**

1. $\sec(180^\circ-\theta)=\dfrac{1}{\cos(180^\circ-\theta)}$, the reciprocal of part (i). $\sec(180^\circ-\theta)=\dfrac{1}{-0.559}\approx-1.789$

\approx-1.789

**(vi) $\operatorname{cosec}(180^\circ-\theta)$**

1. $\operatorname{cosec}(180^\circ-\theta)=\dfrac{1}{\sin(180^\circ-\theta)}$, the reciprocal of part (ii). $\operatorname{cosec}(180^\circ-\theta)=\dfrac{1}{0.8292}\approx1.206$
2. The book, using $\sin\theta=0.83$, prints $1.204$.

\approx1.206

**Book answer.** (i) −0.559; (ii) 0.83; (iii) −1.485; (iv) −0.674; (v) −1.789; (vi) 1.204

**Note.** The book rounds $\sin\theta$ to $0.83$ before dividing, so parts (iii) and (vi) differ slightly in the last digit ($-1.483$ against $-1.485$, $1.206$ against $1.204$). Using $\sin\theta=0.8292$ is more accurate; both are acceptable.

## Exercise 8.2p. 165–166

Solving right-angled triangles and height and distance problems: choose $\sin$, $\cos$ or $\tan$ from the sides involved, and remember that the angle of depression equals the angle of elevation measured from below (alternate angles).

### Q1

Solve the following right-angled triangles.

> **Remember**
> Right triangle ratios:
>
> \sin\theta=\dfrac{\text{perpendicular}}{\text{hypotenuse}}
>
> ,
>
> \cos\theta=\dfrac{\text{base}}{\text{hypotenuse}}
>
> ,
>
> \tan\theta=\dfrac{\text{perpendicular}}{\text{base}}
>
> , and
>
> \alpha+\beta=90^\circ
>
> . To solve a right triangle, find all three sides and all three angles.
>

**Solution**

**(i) Triangle with $\gamma=90^\circ$, hypotenuse $c=15\,\mathrm{m}$ and $\alpha=40^\circ$ at A.**


![Right triangle with hypotenuse 15 m and angle 40 degrees at A](images/unit-8-application-of-trigonometry-fig41.svg)

*Unknown quantities a , b , \beta are in accent.*


1. The angles of a triangle add to $180^\circ$, so the acute angles add to $90^\circ$. $\beta=90^\circ-\alpha=90^\circ-40^\circ=50^\circ$
2. $a$ is opposite to $\alpha$, so use sine. $\sin40^\circ=\dfrac{a}{15}\;\Rightarrow\;a=15\sin40^\circ=15(0.6428)=9.64\ \mathrm{m}$
3. $b$ is adjacent to $\alpha$, so use cosine. $\cos40^\circ=\dfrac{b}{15}\;\Rightarrow\;b=15\cos40^\circ=15(0.7660)=11.49\ \mathrm{m}$
4. Check with Pythagoras: $9.64^2+11.49^2=92.9+132.0=224.9\approx15^2=225$.

\beta=50^\circ,\ a\approx9.64\,\mathrm{m},\ b\approx11.49\,\mathrm{m}

**(ii) Triangle with $\gamma=90^\circ$, $b=AC=50\,\mathrm{m}$ and $\beta=35.5^\circ$ at B.**


![Right triangle with side 50 m and angle 35.5 degrees at B](images/unit-8-application-of-trigonometry-fig42.svg)

*Unknown quantities \alpha , a , c are in accent.*


1. The acute angles add to $90^\circ$. $\alpha=90^\circ-35.5^\circ=54.5^\circ$
2. $b=50$ is opposite to $\beta$ and $a$ is adjacent, so use tangent. $\tan35.5^\circ=\dfrac{50}{a}\;\Rightarrow\;a=\dfrac{50}{\tan35.5^\circ}=\dfrac{50}{0.7133}=70.1\ \mathrm{m}$
3. $b$ is opposite and $c$ is the hypotenuse, so use sine. $\sin35.5^\circ=\dfrac{50}{c}\;\Rightarrow\;c=\dfrac{50}{\sin35.5^\circ}=\dfrac{50}{0.5807}=86.1\ \mathrm{m}$

\alpha=54.5^\circ,\ a\approx70.1\,\mathrm{m},\ c\approx86.1\,\mathrm{m}

**(iii) Triangle with $\gamma=90^\circ$, $b=AC=15\,\mathrm{cm}$ and $a=CB=12.5\,\mathrm{cm}$.**


![Right triangle with legs 15 cm and 12.5 cm](images/unit-8-application-of-trigonometry-fig43.svg)

*Both legs are known; c , \alpha , \beta (accent) are to be found.*


1. Use Pythagoras for the hypotenuse. $c^2=a^2+b^2=12.5^2+15^2=156.25+225=381.25\;\Rightarrow\;c=\sqrt{381.25}\approx19.52\ \mathrm{cm}$
2. $\alpha$ is at A. Its opposite side is $a=12.5$ and its adjacent side is $b=15$. $\tan\alpha=\dfrac{a}{b}=\dfrac{12.5}{15}=0.8333\;\Rightarrow\;\alpha=\tan^{-1}(0.8333)\approx39.8^\circ$
3. The acute angles add to $90^\circ$. $\beta=90^\circ-39.8^\circ=50.2^\circ$

c\approx19.5\,\mathrm{cm},\ \alpha\approx39.8^\circ,\ \beta\approx50.2^\circ

**Book answer.** (i) β = 50°, a = 9.64 m, b = 11.49 m; (ii) α = 54.5°, c = 86.1 m, a = 70.1 m; (iii) c = 19.5 cm, α = 50.20°, β = 39.8°

**Note.** In part (iii) the book gives $\alpha=50.20^\circ$ and $\beta=39.8^\circ$. In the printed figure $\alpha$ is at A, opposite the side $a=12.5$, so $\tan\alpha=\dfrac{12.5}{15}$ gives $\alpha=39.8^\circ$ and $\beta=50.2^\circ$. The key has the two angles interchanged.

### Q2

Solve right-angled triangles ABC in which $\gamma=90^\circ$ and

> **Remember**
> Right triangle ratios:
>
> \sin\theta=\dfrac{\text{perpendicular}}{\text{hypotenuse}}
>
> ,
>
> \cos\theta=\dfrac{\text{base}}{\text{hypotenuse}}
>
> ,
>
> \tan\theta=\dfrac{\text{perpendicular}}{\text{base}}
>
> , and
>
> \alpha+\beta=90^\circ
>
> . To solve a right triangle, find all three sides and all three angles.
>

**Solution**

**(i) $a=12\,\mathrm{cm}$, $\beta=35^\circ$**


![Right triangle with a=12 cm and beta=35 degrees](images/unit-8-application-of-trigonometry-fig44.svg)

*Given a and \beta ; unknowns in accent.*


1. $\alpha=90^\circ-\beta$. $\alpha=90^\circ-35^\circ=55^\circ$
2. $b$ is opposite to $\beta$ and $a$ is adjacent to it: tangent. $\tan35^\circ=\dfrac{b}{12}\;\Rightarrow\;b=12(0.7002)=8.40\ \mathrm{cm}$
3. $a$ is adjacent and $c$ is the hypotenuse: cosine. $\cos35^\circ=\dfrac{12}{c}\;\Rightarrow\;c=\dfrac{12}{0.8192}=14.65\ \mathrm{cm}$

\alpha=55^\circ,\ b\approx8.40\,\mathrm{cm},\ c\approx14.65\,\mathrm{cm}

**(ii) $b=30\,\mathrm{cm}$, $\alpha=25^\circ35'$**


![Right triangle with b=30 cm and alpha=25 degrees 35 minutes](images/unit-8-application-of-trigonometry-fig45.svg)

*Given b and \alpha ; unknowns in accent.*


1. Convert the minutes: $35'=\dfrac{35}{60}^\circ\approx0.583^\circ$, so $\alpha=25.583^\circ$. Then $\beta=90^\circ-\alpha$. $\beta=90^\circ-25^\circ35'=64^\circ25'\approx64.42^\circ$
2. $b$ is adjacent to $\alpha$ and $a$ is opposite: tangent. $\tan25.583^\circ=\dfrac{a}{30}\;\Rightarrow\;a=30(0.4788)\approx14.36\ \mathrm{cm}$
3. $b$ is adjacent and $c$ is the hypotenuse: cosine. $\cos25.583^\circ=\dfrac{30}{c}\;\Rightarrow\;c=\dfrac{30}{0.9019}\approx33.26\ \mathrm{cm}$
4. Check: $14.36^2+30^2=206.2+900=1106.2$ and $33.26^2=1106.2$.

\beta\approx64.42^\circ,\ a\approx14.36\,\mathrm{cm},\ c\approx33.26\,\mathrm{cm}

**(iii) $a=50\,\mathrm{cm}$, $b=25\,\mathrm{cm}$**


![Right triangle with legs 50 cm and 25 cm](images/unit-8-application-of-trigonometry-fig46.svg)

*Two legs given.*


1. Pythagoras. $c=\sqrt{50^2+25^2}=\sqrt{3125}\approx55.9\ \mathrm{cm}$
2. $\alpha$ has opposite side $a$ and adjacent side $b$. $\tan\alpha=\dfrac{50}{25}=2\;\Rightarrow\;\alpha=\tan^{-1}2\approx63.43^\circ$
3. $\beta=90^\circ-\alpha$. $\beta=90^\circ-63.43^\circ=26.57^\circ$

c\approx55.9\,\mathrm{cm},\ \alpha\approx63.43^\circ,\ \beta\approx26.57^\circ

**(iv) $a=30\,\mathrm{cm}$, $c=40\,\mathrm{cm}$**


![Right triangle with leg 30 cm and hypotenuse 40 cm](images/unit-8-application-of-trigonometry-fig47.svg)

*Leg and hypotenuse given.*


1. Pythagoras for the missing leg. $b=\sqrt{c^2-a^2}=\sqrt{1600-900}=\sqrt{700}\approx26.46\ \mathrm{cm}$
2. $a$ is opposite to $\alpha$ and $c$ is the hypotenuse: sine. $\sin\alpha=\dfrac{30}{40}=0.75\;\Rightarrow\;\alpha=\sin^{-1}0.75\approx48.59^\circ$
3. $\beta=90^\circ-\alpha$. $\beta=90^\circ-48.59^\circ=41.41^\circ$
4. Check: $\cos\beta=\dfrac{a}{c}=0.75$ and $\cos41.41^\circ=0.75$.

b\approx26.46\,\mathrm{cm},\ \alpha\approx48.59^\circ,\ \beta\approx41.41^\circ

**(v) $a=24\,\mathrm{cm}$, $\alpha=36^\circ15'$**


![Right triangle with a=24 cm and alpha=36 degrees 15 minutes](images/unit-8-application-of-trigonometry-fig48.svg)

*Given a and \alpha .*


1. $\beta=90^\circ-\alpha$. $\beta=90^\circ-36^\circ15'=53^\circ45'=53.75^\circ$
2. $a$ is opposite $\alpha$ and $b$ is adjacent: tangent. ($15'=0.25^\circ$, so $\alpha=36.25^\circ$.) $\tan36.25^\circ=\dfrac{24}{b}\;\Rightarrow\;b=\dfrac{24}{0.7332}\approx32.73\ \mathrm{cm}$
3. $a$ is opposite and $c$ is the hypotenuse: sine. $\sin36.25^\circ=\dfrac{24}{c}\;\Rightarrow\;c=\dfrac{24}{0.5913}\approx40.59\ \mathrm{cm}$

\beta=53.75^\circ,\ b\approx32.73\,\mathrm{cm},\ c\approx40.59\,\mathrm{cm}

**(vi) $b=10\,\mathrm{cm}$, $\alpha=70.5^\circ$**


![Right triangle with b=10 cm and alpha=70.5 degrees](images/unit-8-application-of-trigonometry-fig49.svg)

*Given b and \alpha . The side a is long because \alpha is large.*


1. $\beta=90^\circ-\alpha$. $\beta=90^\circ-70.5^\circ=19.5^\circ$
2. $b$ is adjacent to $\alpha$ and $a$ is opposite: tangent. $\tan70.5^\circ=\dfrac{a}{10}\;\Rightarrow\;a=10(2.824)\approx28.24\ \mathrm{cm}$
3. $b$ is adjacent and $c$ is the hypotenuse: cosine. $\cos70.5^\circ=\dfrac{10}{c}\;\Rightarrow\;c=\dfrac{10}{0.3338}\approx29.96\ \mathrm{cm}$
4. Check: $28.24^2+10^2=797.5+100=897.5$ and $29.96^2=897.6$.

\beta=19.5^\circ,\ a\approx28.24\,\mathrm{cm},\ c\approx29.96\,\mathrm{cm}

**Book answer.** (i) α = 55°, H = 14.64 cm, P = 8.4 cm; (ii) β = 64.41°, a = 14.54 cm, c = 33.5 cm; (iii) c ≅ 56 cm, α ≅ 63.43°, β ≅ 26.57°; (iv) b ≅ 26.46 cm, α ≅ 41.84°, β ≅ 48.16°; (v) c ≅ 40.5 cm, a ≅ 32.6 cm, β ≅ 53.75°; (vi) c ≅ 38.7 cm, b ≅ 37.32 cm, β ≅ 14.12°

**Note.** Parts (i), (iii) and (v) agree with the key to rounding. Parts (ii), (iv) and (vi) do not, and each was checked by substituting back (Pythagoras and a second ratio). (ii) $a=14.36$, $c=33.26$ (the key's 14.54 and 33.5 do not satisfy $a^2+b^2=c^2$); (iv) $\alpha=\sin^{-1}0.75=48.59^\circ$, not $41.84^\circ$; (vi) $\beta=90^\circ-70.5^\circ=19.5^\circ$, $a=28.24$, $c=29.96$. The key's values for (vi) do not fit the given data.

### Q3

A tower casts a shadow that is $20\,m$ long when the angle of elevation of the sun is $65^\circ$. How tall is the tower?

**Solution**


![Right triangle: tower, shadow of 20 m and sun ray at 65 degrees](images/unit-8-application-of-trigonometry-fig50.svg)

*The shadow is the base and the sun's ray the hypotenuse. Figures are sketches and not drawn to scale.*


Given

- \text{shadow (base)} = 20\,\mathrm{m}
- \text{angle of elevation} = 65^\circ

To find

- \text{height of the tower } h

1. The tower, its shadow and the sun's ray form a right triangle. The tower is opposite to the angle of elevation and the shadow is adjacent, so use tangent. $\tan65^\circ=\dfrac{h}{20}$
2. Solve for $h$ ($\tan65^\circ=2.1445$). $h=20\tan65^\circ=20(2.1445)=42.89\ \mathrm{m}$

h\approx42.89\,\mathrm{m}

**Book answer.** 42.89 m

### Q4

Arif is standing on top of a cliff $105\,m$ above a lake. The measurement of the angle of depression to a boat on the lake is $42^\circ$. How far is the boat from Arif?

**Solution**


![Right triangle from a cliff top with 42 degree angle of depression](images/unit-8-application-of-trigonometry-fig51.svg)

*Arif at A on the cliff, the boat at B, foot of the cliff F. Figures are sketches and not drawn to scale.*


Given

- \text{height of cliff} = 105\,\mathrm{m}
- \text{angle of depression} = 42^\circ

To find

- \text{distance from Arif to the boat (line of sight) } c

1. The angle of depression is measured from the horizontal at Arif, so it equals the angle of elevation of Arif as seen from the boat (alternate angles). In the right triangle, the cliff is opposite this angle.
2. The distance from Arif to the boat is the hypotenuse (line of sight), so use sine. $\sin42^\circ=\dfrac{105}{c}\;\Rightarrow\;c=\dfrac{105}{\sin42^\circ}=\dfrac{105}{0.6691}=156.9\ \mathrm{m}$
3. The horizontal distance from the foot of the cliff to the boat is the base $x$: $\tan42^\circ=\dfrac{105}{x}$, so $x=\dfrac{105}{0.9004}=116.6\ \mathrm{m}$. The book's answer $116.5\,\mathrm{m}$ is this horizontal distance.

\text{horizontal distance}\approx116.6\,\mathrm{m}\ (\text{line of sight}\approx156.9\,\mathrm{m})

**Book answer.** 116.5 m

**Note.** The question asks for the distance of the boat from Arif; the book's answer is the horizontal distance from the foot of the cliff, $\dfrac{105}{\tan42^\circ}\approx116.6\,\mathrm{m}$ (the key prints $116.5$). The straight-line distance along the line of sight is $156.9\,\mathrm{m}$.

### Q5

A ladder that is $20\,ft$. long is leaning against the side of a building. If the angle formed between the ladder and the ground is $75^\circ$, how far is the bottom of the ladder from the base of the building?

**Solution**


![Ladder of 20 ft leaning on a wall at 75 degrees with the ground](images/unit-8-application-of-trigonometry-fig52.svg)

*The ladder TS leans on the wall TB. Figures are sketches and not drawn to scale.*


Given

- \text{length of ladder} = 20\,\mathrm{ft}
- \text{angle with the ground} = 75^\circ

To find

- \text{distance of the foot of the ladder from the wall } x

1. The ladder is the hypotenuse. The distance $x$ from the wall is adjacent to the $75^\circ$ angle, so use cosine. $\cos75^\circ=\dfrac{x}{20}$
2. Solve ($\cos75^\circ=0.2588$). $x=20\cos75^\circ=20(0.2588)=5.18\ \mathrm{ft}$

x\approx5.18\,\mathrm{ft}

**Book answer.** 5.18 ft

### Q6

Uzma is standing $50$ meters from a hot air balloon that is preparing to take off. The angle of elevation to the top of the balloon is $28^\circ$. Find the height of the balloon.

**Solution**


![Right triangle with base 50 m and elevation angle 28 degrees](images/unit-8-application-of-trigonometry-fig53.svg)

*U is Uzma, B the base and T the top of the balloon. Figures are sketches and not drawn to scale.*


Given

- \text{horizontal distance} = 50\,\mathrm{m}
- \text{angle of elevation} = 28^\circ

To find

- \text{height } h

1. The height is opposite and the distance on the ground is adjacent to the angle of elevation: tangent. $\tan28^\circ=\dfrac{h}{50}$
2. Solve ($\tan28^\circ=0.5317$). $h=50\tan28^\circ=50(0.5317)=26.59\ \mathrm{m}$

h\approx26.59\,\mathrm{m}

**Book answer.** 26.59 m

### Q7

A man is in a boat that is floating $175$ feet from the base of a $200$-foot cliff. What is the angle of depression between the cliff and the boat?

**Solution**


![Cliff of 200 ft and boat 175 ft away, angle of depression at the top](images/unit-8-application-of-trigonometry-fig54.svg)

*The angle of depression \theta (accent) is measured down from the horizontal at the cliff top T to the boat S. Figures are sketches and not drawn to scale.*


Given

- \text{height of cliff} = 200\,\mathrm{ft}
- \text{distance of boat from base} = 175\,\mathrm{ft}

To find

- \text{angle of depression } \theta

1. The angle of depression from the top of the cliff equals the angle of elevation of the cliff top seen from the boat. In the right triangle the cliff (200 ft) is opposite $\theta$ and the distance (175 ft) is adjacent. $\tan\theta=\dfrac{200}{175}=1.1429$
2. Use the inverse tangent. $\theta=\tan^{-1}(1.1429)\approx48.8^\circ$

\theta\approx48.8^\circ

**Book answer.** 48.6°

**Note.** Using $\tan^{-1}\dfrac{200}{175}$ gives $48.81^\circ$; the key prints $48.6^\circ$, which differs by about $0.2^\circ$.

### Q8

A flagpole casts a shadow $40$ feet long when the measurement of the angle of elevation to the sun is $31^\circ$. How tall is the flagpole?

**Solution**


![Flagpole with a 40 ft shadow and sun elevation 31 degrees](images/unit-8-application-of-trigonometry-fig55.svg)

*The flagpole TB, its shadow BS and the sun's ray TS. Figures are sketches and not drawn to scale.*


Given

- \text{shadow} = 40\,\mathrm{ft}
- \text{angle of elevation} = 31^\circ

To find

- \text{height } h

1. Height is opposite and shadow is adjacent: tangent. $\tan31^\circ=\dfrac{h}{40}$
2. Solve ($\tan31^\circ=0.6009$). $h=40\tan31^\circ=40(0.6009)=24.03\ \mathrm{ft}$

h\approx24\,\mathrm{ft}

**Book answer.** 24 ft

### Q9

A straight waterslide is $175$ feet above ground and is $200$ feet long. What is the angle of depression to the bottom of the slide?

**Solution**


![Waterslide of length 200 ft at height 175 ft](images/unit-8-application-of-trigonometry-fig56.svg)

*The slide TS is the hypotenuse; \theta is the angle of depression at the top. Figures are sketches and not drawn to scale.*


Given

- \text{height} = 175\,\mathrm{ft}
- \text{length of slide} = 200\,\mathrm{ft}

To find

- \text{angle of depression } \theta

1. The slide is the hypotenuse and the height is opposite the angle of depression (alternate angles), so use sine. $\sin\theta=\dfrac{175}{200}=0.875$
2. Use the inverse sine. $\theta=\sin^{-1}(0.875)\approx61.04^\circ$

\theta\approx61^\circ

**Book answer.** 61°

### Q10

Zain wants to measure the height of a tree. He walks exactly $50\,m$ from the base of the tree and looks up that the angle from the ground to the top of the tree is $33^\circ$. How tall is the tree?

**Solution**


![Tree seen from 50 m at an angle of elevation of 33 degrees](images/unit-8-application-of-trigonometry-fig57.svg)

*Z is Zain, B the base and T the top of the tree. Figures are sketches and not drawn to scale.*


Given

- \text{distance from the tree} = 50\,\mathrm{m}
- \text{angle of elevation} = 33^\circ

To find

- \text{height } h

1. Height is opposite and the distance is adjacent: tangent. $\tan33^\circ=\dfrac{h}{50}$
2. Solve ($\tan33^\circ=0.6494$). $h=50\tan33^\circ=50(0.6494)=32.47\ \mathrm{m}$

h\approx32.47\,\mathrm{m}

**Book answer.** 32.47 m

### Q11

From a $100\,m$ observation tower on the beach, a man sights a whale in difficulty. The angle of depression of the whale is $7^\circ$. How far is the whale from the shoreline?

**Solution**


![Tower of 100 m with a whale sighted at 7 degrees depression](images/unit-8-application-of-trigonometry-fig58.svg)

*T is the man on the tower, B its base and W the whale. Figures are sketches and not drawn to scale.*


Given

- \text{height of tower} = 100\,\mathrm{m}
- \text{angle of depression} = 7^\circ

To find

- \text{distance from the shore (base of the tower) } x

1. The angle of depression equals the angle of elevation of the tower top seen from the whale. The tower is opposite and the distance $x$ is adjacent: tangent. $\tan7^\circ=\dfrac{100}{x}$
2. Solve for $x$ ($\tan7^\circ=0.12278$). $x=\dfrac{100}{\tan7^\circ}=\dfrac{100}{0.12278}\approx814.4\ \mathrm{m}$

x\approx814.4\,\mathrm{m}

**Book answer.** 814.3 m

**Note.** The key prints $814.3$ because $\tan7^\circ$ was rounded; $100\div\tan7^\circ=814.43$.

### Q12

Urooba is sitting on the ground midway between two trees, $100\,m$ apart. The angles of elevation of the tops of the trees are $13^\circ$ and $18^\circ$. How much taller is one tree than the other?

**Solution**


![Two trees 100 m apart with Urooba midway and angles of elevation 13 and 18 degrees](images/unit-8-application-of-trigonometry-fig59.svg)

*Trees at P and Q with heights h_1 and h_2 ; U is Urooba. The heights are exaggerated in the sketch. Figures are sketches and not drawn to scale.*


Given

- \text{distance between trees} = 100\,\mathrm{m}
- \text{angles of elevation} = 13^\circ,\ 18^\circ

To find

- h_2-h_1

1. Urooba is midway, so she is $\dfrac{100}{2}=50\ \mathrm{m}$ from each tree.
2. First tree (angle $13^\circ$): height is opposite, distance is adjacent. $h_1=50\tan13^\circ=50(0.2309)=11.54\ \mathrm{m}$
3. Second tree (angle $18^\circ$). $h_2=50\tan18^\circ=50(0.3249)=16.25\ \mathrm{m}$
4. Subtract to find the difference. $h_2-h_1=16.25-11.54=4.70\ \mathrm{m}$

h_2-h_1\approx4.7\,\mathrm{m}

**Book answer.** 4.7 m

### Q13

The angle of elevation of the top of a tree, T is $27^\circ$. From the same point on the ground, the angle of elevation of a hawk H, flying directly above the tree is $43^\circ$. The tree is $12.7\,m$ tall. How high is the hawk above the ground?

**Solution**


![Tree and hawk seen from the same ground point at 27 and 43 degrees](images/unit-8-application-of-trigonometry-fig60.svg)

*S is the point on the ground, B the foot of the tree, T its top and H the hawk. Figures are sketches and not drawn to scale.*


Given

- \text{height of tree } BT = 12.7\,\mathrm{m}
- \angle BST = 27^\circ
- \angle BSH = 43^\circ

To find

- \text{height of the hawk } BH

1. In right $\triangle SBT$ the tree is opposite $27^\circ$. Find the distance $SB$ from the point to the tree. $\tan27^\circ=\dfrac{12.7}{SB}\;\Rightarrow\;SB=\dfrac{12.7}{0.5095}=24.92\ \mathrm{m}$
2. The hawk is directly above the tree, so $\triangle SBH$ has the same base $SB$. $BH$ is opposite $43^\circ$. $\tan43^\circ=\dfrac{BH}{SB}\;\Rightarrow\;BH=24.92\tan43^\circ$
3. Calculate ($\tan43^\circ=0.9325$). $BH=24.92(0.9325)=23.24\ \mathrm{m}$
4. As a check, $BH=12.7\times\dfrac{\tan43^\circ}{\tan27^\circ}=12.7\times1.830=23.24$.

BH\approx23.2\,\mathrm{m}

**Book answer.** 23.2 m

### Q14

This diagram shows a falcon F, on a tree, with a squirrel S, and a chipmunk C, on the ground. From the falcon, the angles of depression of the animals are $36^\circ$ and $47^\circ$. How far apart are the animals on the ground?

**Solution**


![Falcon on a tree 15 m high seeing a chipmunk at 47 degrees and a squirrel at 36 degrees depression](images/unit-8-application-of-trigonometry-fig61.svg)

*F is the falcon at the top of the tree FG; the distance CS (accent) is wanted. Figures are sketches and not drawn to scale.*


Given

- \text{height of falcon } FG = 15\,\mathrm{m}
- \text{depression to } S = 36^\circ
- \text{depression to } C = 47^\circ

To find

- CS

1. The angle of depression from F equals the angle of elevation of F seen from the animal. The smaller angle $36^\circ$ belongs to the farther animal S and $47^\circ$ to the nearer animal C.
2. In right $\triangle FGC$, $FG$ is opposite the $47^\circ$ angle at C. $\tan47^\circ=\dfrac{15}{GC}\;\Rightarrow\;GC=\dfrac{15}{1.0724}=13.99\ \mathrm{m}$
3. In right $\triangle FGS$, $FG$ is opposite the $36^\circ$ angle at S. $\tan36^\circ=\dfrac{15}{GS}\;\Rightarrow\;GS=\dfrac{15}{0.7265}=20.65\ \mathrm{m}$
4. The animals are on the same side of G, so subtract. $CS=GS-GC=20.65-13.99=6.66\ \mathrm{m}$

CS\approx6.66\,\mathrm{m}

**Book answer.** 6.66 m

### Q15

Two guy wires support a flagpole FH. The first wire is $11.2\,m$ long and has an angle of elevation of $39^\circ$. The second wire has an angle of elevation of $47^\circ$. How tall is the flagpole?

**Solution**


![Flagpole with two guy wires at 39 and 47 degrees](images/unit-8-application-of-trigonometry-fig62.svg)

*Wires EG and EF are fixed at E; the flagpole is FH. Figures are sketches and not drawn to scale.*


Given

- \text{first wire } EG = 11.2\,\mathrm{m}
- \angle GEH = 39^\circ
- \angle FEH = 47^\circ

To find

- \text{height of the flagpole } FH

1. In right $\triangle EGH$, $EG$ is the hypotenuse. Find the distance $EH$ from the pole to the foot of the wire. $\cos39^\circ=\dfrac{EH}{11.2}\;\Rightarrow\;EH=11.2(0.7771)=8.70\ \mathrm{m}$
2. The second wire reaches the top F. In right $\triangle EFH$, $FH$ is opposite $47^\circ$ and $EH$ is adjacent. $\tan47^\circ=\dfrac{FH}{EH}$
3. Solve ($\tan47^\circ=1.0724$). $FH=8.70(1.0724)=9.33\ \mathrm{m}$

FH\approx9.33\,\mathrm{m}

**Book answer.** 9.33 m

## Exercise 8.3p. 177–178

Solving oblique triangles with the law of cosines (SAS, SSS), the half-angle formulae, the law of sines (ASA, AAS, SSA) and the law of tangents (SAS), and applying them to distance and height problems.

### Q1

Use the Law of Cosines to find the remaining side(s) and angle(s) in triangle ABC.

> **Remember**
> Law of cosines:
>
> a^2=b^2+c^2-2bc\cos\alpha
>
> ,
>
> b^2=a^2+c^2-2ac\cos\beta
>
> ,
>
> c^2=a^2+b^2-2ab\cos\gamma
>
> , or
>
> \cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}
>
> . Use it when two sides and the included angle (SAS) or three sides (SSS) are given.
>

**Solution**

**(i) $a=7$, $b=12$, $\gamma=58.5^\circ$**


![Triangle ABC with two sides and the included angle given](images/unit-8-application-of-trigonometry-fig63.svg)

*Known sides and angle are in plain text; the unknowns (accent) are to be found.*


1. Two sides and the included angle are given (SAS), so start with the law of cosines for the third side $c$. $c^2=a^2+b^2-2(a)(b)\cos\gamma$
2. Substitute $a=7$, $b=12$ and $\gamma=58.5^\circ$. $c^2=7^2+12^2-2(7)(12)\cos58.5^\circ=49+144-87.78=105.22$
3. Take the square root. $c=\sqrt{105.22}\approx10.26$
4. Find the angle opposite side $a$ from the cosine formula $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}$. $\cos\alpha=\dfrac{12^2+10.26^2-7^2}{2(12)(10.26)}=0.8133\;\Rightarrow\;\alpha\approx35.58^\circ$
5. The angles of a triangle add to $180^\circ$, so the last angle is found by subtraction. $\beta=180^\circ-\gamma-\alpha=180^\circ-58.5^\circ-35.58^\circ=85.92^\circ$

c\approx10.26,\ \alpha\approx35.58^\circ,\ \beta\approx85.92^\circ

**(ii) $b=20$, $c=15$, $\alpha=36^\circ$**


![Triangle ABC with two sides and the included angle given](images/unit-8-application-of-trigonometry-fig64.svg)

*Known sides and angle are in plain text; the unknowns (accent) are to be found.*


1. Two sides and the included angle are given (SAS), so start with the law of cosines for the third side $a$. $a^2=b^2+c^2-2(b)(c)\cos\alpha$
2. Substitute $b=20$, $c=15$ and $\alpha=36^\circ$. $a^2=20^2+15^2-2(20)(15)\cos36^\circ=400+225-485.41=139.59$
3. Take the square root. $a=\sqrt{139.59}\approx11.81$
4. Find the angle opposite side $b$ from the cosine formula $\cos\beta=\dfrac{c^2+a^2-b^2}{2ca}$. $\cos\beta=\dfrac{15^2+11.81^2-20^2}{2(15)(11.81)}=-0.0999\;\Rightarrow\;\beta\approx95.73^\circ$
5. The angles of a triangle add to $180^\circ$, so the last angle is found by subtraction. $\gamma=180^\circ-\alpha-\beta=180^\circ-36^\circ-95.73^\circ=48.27^\circ$

a\approx11.81,\ \beta\approx95.73^\circ,\ \gamma\approx48.27^\circ

**(iii) $a=150$, $c=150$, $\beta=15^\circ$**


![Triangle ABC with two sides and the included angle given](images/unit-8-application-of-trigonometry-fig65.svg)

*Known sides and angle are in plain text; the unknowns (accent) are to be found.*


1. Two sides and the included angle are given (SAS), so start with the law of cosines for the third side $b$. $b^2=a^2+c^2-2(a)(c)\cos\beta$
2. Substitute $a=150$, $c=150$ and $\beta=15^\circ$. $b^2=150^2+150^2-2(150)(150)\cos15^\circ=22500+22500-43466.66=1533.34$
3. Take the square root. $b=\sqrt{1533.34}\approx39.16$
4. Find the angle opposite side $a$ from the cosine formula $\cos\alpha=\dfrac{c^2+b^2-a^2}{2cb}$. $\cos\alpha=\dfrac{150^2+39.16^2-150^2}{2(150)(39.16)}=0.1305\;\Rightarrow\;\alpha\approx82.5^\circ$
5. The angles of a triangle add to $180^\circ$, so the last angle is found by subtraction. $\gamma=180^\circ-\beta-\alpha=180^\circ-15^\circ-82.5^\circ=82.5^\circ$
6. Check: $a=c$, so the triangle is isosceles and $\alpha=\gamma=\dfrac{180^\circ-15^\circ}{2}=82.5^\circ$.

b\approx39.16,\ \alpha\approx82.5^\circ,\ \gamma\approx82.5^\circ

**(iv) $\beta=45^\circ$, $a=30$, $c=42$**


![Triangle ABC with two sides and the included angle given](images/unit-8-application-of-trigonometry-fig66.svg)

*Known sides and angle are in plain text; the unknowns (accent) are to be found.*


1. Two sides and the included angle are given (SAS), so start with the law of cosines for the third side $b$. $b^2=a^2+c^2-2(a)(c)\cos\beta$
2. Substitute $a=30$, $c=42$ and $\beta=45^\circ$. $b^2=30^2+42^2-2(30)(42)\cos45^\circ=900+1764-1781.91=882.09$
3. Take the square root. $b=\sqrt{882.09}\approx29.7$
4. Find the angle opposite side $a$ from the cosine formula $\cos\alpha=\dfrac{c^2+b^2-a^2}{2cb}$. $\cos\alpha=\dfrac{42^2+29.7^2-30^2}{2(42)(29.7)}=0.6999\;\Rightarrow\;\alpha\approx45.58^\circ$
5. The angles of a triangle add to $180^\circ$, so the last angle is found by subtraction. $\gamma=180^\circ-\beta-\alpha=180^\circ-45^\circ-45.58^\circ=89.42^\circ$

b\approx29.7,\ \alpha\approx45.58^\circ,\ \gamma\approx89.42^\circ

**(v) $a=7$, $b=10$, $c=12$**


![Triangle ABC with three sides given](images/unit-8-application-of-trigonometry-fig67.svg)

*Three sides given; all three angles (accent) are unknown.*


1. Three sides are given (SSS), so use the law of cosines in the form $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}$ to find an angle. $\cos\alpha=\dfrac{10^2+12^2-7^2}{2(10)(12)}=\dfrac{195}{240}=0.8125\;\Rightarrow\;\alpha\approx35.66^\circ$
2. In the same way, $\cos\beta=\dfrac{a^2+c^2-b^2}{2ac}$. $\cos\beta=\dfrac{7^2+12^2-10^2}{2(7)(12)}=\dfrac{93}{168}=0.5536\;\Rightarrow\;\beta\approx56.39^\circ$
3. The angles add to $180^\circ$. $\gamma=180^\circ-35.66^\circ-56.39^\circ=87.95^\circ$

\alpha\approx35.66^\circ,\ \beta\approx56.39^\circ,\ \gamma\approx87.95^\circ

**(vi) $a=3$, $b=3$, $c=5$**


![Triangle ABC with three sides given](images/unit-8-application-of-trigonometry-fig68.svg)

*Three sides given; all three angles (accent) are unknown.*


1. Three sides are given (SSS), so use the law of cosines in the form $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}$ to find an angle. $\cos\alpha=\dfrac{3^2+5^2-3^2}{2(3)(5)}=\dfrac{25}{30}=0.8333\;\Rightarrow\;\alpha\approx33.56^\circ$
2. In the same way, $\cos\beta=\dfrac{a^2+c^2-b^2}{2ac}$. $\cos\beta=\dfrac{3^2+5^2-3^2}{2(3)(5)}=\dfrac{25}{30}=0.8333\;\Rightarrow\;\beta\approx33.56^\circ$
3. The angles add to $180^\circ$. $\gamma=180^\circ-33.56^\circ-33.56^\circ=112.89^\circ$
4. Check: $a=b$, so $\alpha=\beta$, and $3+3>5$ so the triangle exists.

\alpha\approx33.56^\circ,\ \beta\approx33.56^\circ,\ \gamma\approx112.89^\circ

**(vii) $a=30$, $b=45$, $c=50$**


![Triangle ABC with three sides given](images/unit-8-application-of-trigonometry-fig69.svg)

*Three sides given; all three angles (accent) are unknown.*


1. Three sides are given (SSS), so use the law of cosines in the form $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}$ to find an angle. $\cos\alpha=\dfrac{45^2+50^2-30^2}{2(45)(50)}=\dfrac{3625}{4500}=0.8056\;\Rightarrow\;\alpha\approx36.34^\circ$
2. In the same way, $\cos\beta=\dfrac{a^2+c^2-b^2}{2ac}$. $\cos\beta=\dfrac{30^2+50^2-45^2}{2(30)(50)}=\dfrac{1375}{3000}=0.4583\;\Rightarrow\;\beta\approx62.72^\circ$
3. The angles add to $180^\circ$. $\gamma=180^\circ-36.34^\circ-62.72^\circ=80.94^\circ$

\alpha\approx36.34^\circ,\ \beta\approx62.72^\circ,\ \gamma\approx80.94^\circ

**(viii) $a=6$, $b=6$, $c=6$**


![Triangle ABC with three sides given](images/unit-8-application-of-trigonometry-fig70.svg)

*Three sides given; all three angles (accent) are unknown.*


1. Three sides are given (SSS), so use the law of cosines in the form $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}$ to find an angle. $\cos\alpha=\dfrac{6^2+6^2-6^2}{2(6)(6)}=\dfrac{36}{72}=0.5\;\Rightarrow\;\alpha\approx60^\circ$
2. In the same way, $\cos\beta=\dfrac{a^2+c^2-b^2}{2ac}$. $\cos\beta=\dfrac{6^2+6^2-6^2}{2(6)(6)}=\dfrac{36}{72}=0.5\;\Rightarrow\;\beta\approx60^\circ$
3. The angles add to $180^\circ$. $\gamma=180^\circ-60^\circ-60^\circ=60^\circ$
4. All sides are equal, so the triangle is equilateral and every angle is $60^\circ$.

\alpha\approx60^\circ,\ \beta\approx60^\circ,\ \gamma\approx60^\circ

**(ix) $a=5$, $b=12$, $c=13$**


![Triangle ABC with three sides given](images/unit-8-application-of-trigonometry-fig71.svg)

*Three sides given; all three angles (accent) are unknown.*


1. Three sides are given (SSS), so use the law of cosines in the form $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}$ to find an angle. $\cos\alpha=\dfrac{12^2+13^2-5^2}{2(12)(13)}=\dfrac{288}{312}=0.9231\;\Rightarrow\;\alpha\approx22.62^\circ$
2. In the same way, $\cos\beta=\dfrac{a^2+c^2-b^2}{2ac}$. $\cos\beta=\dfrac{5^2+13^2-12^2}{2(5)(13)}=\dfrac{50}{130}=0.3846\;\Rightarrow\;\beta\approx67.38^\circ$
3. The angles add to $180^\circ$. $\gamma=180^\circ-22.62^\circ-67.38^\circ=90^\circ$
4. Check: $5^2+12^2=169=13^2$, so $\gamma=90^\circ$ by the converse of Pythagoras (the law of cosines then gives $\cos\gamma=0$).

\alpha\approx22.62^\circ,\ \beta\approx67.38^\circ,\ \gamma\approx90^\circ

**Book answer.** (i) α=36.1°, β=85.4°, c=10.2; (ii) γ=48.3°, β=95.7°, c=11.8; (iii) α=86°, γ=79°, b=38.9; (iv) α=71.57°, γ=63.43°, b=30; (v) α=37.7°, β=58.3°, γ=88.0°; (vi) α=33.33°, β=33.33°, γ=112.89°; (vii) α=36.3°, β=62.7°, γ=81.0°; (viii) 60°, 60°, 60°; (ix) α=22.62°, β=67.38°, γ=90°

**Note.** Parts (vii), (viii) and (ix) agree with the key. In (ii) the key's $c=11.8$ is the side $a$ ($a=11.81$, $c=15$ is given). The other parts disagree and were verified by substituting back: (i) $c=10.26$, $\alpha=35.58^\circ$, $\beta=85.92^\circ$; (iii) the triangle is isosceles, so $\alpha=\gamma=82.5^\circ$ and $b=39.16$; (iv) $b=29.70$, $\alpha=45.58^\circ$, $\gamma=89.42^\circ$; (v) $\alpha=35.66^\circ$, $\beta=56.39^\circ$, $\gamma=87.95^\circ$ (the key's angles add to $184^\circ$); (vi) $\alpha=\beta=33.56^\circ$ (the key has $33.33^\circ$).

### Q2

Use the half angles formulae to solve parts (v) to (ix) in Q.1 where possible.

> **Remember**
> Half-angle formulae with
>
> S=\dfrac{a+b+c}{2}
>
> :
>
> \cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}
>
> ,
>
> \sin\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{bc}}
>
> ,
>
> \tan\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}
>
> , and the same with the letters rotated.
>

**Solution**

**(v) Q.1 (v): $a=7$, $b=10$, $c=12$**

1. The semi-perimeter is half the sum of the sides. $S=\dfrac{a+b+c}{2}=\dfrac{7+10+12}{2}=14.5$
2. Half-angle formula for cosine, $\cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}$. $\cos\dfrac\alpha2=\sqrt{\dfrac{14.5(14.5-7)}{(10)(12)}}=\sqrt{\dfrac{108.75}{120}}=0.952$
3. Take the inverse cosine and double. $\dfrac\alpha2=17.83^\circ\;\Rightarrow\;\alpha=35.66^\circ$
4. Similarly, $\cos\dfrac\beta2=\sqrt{\dfrac{S(S-b)}{ac}}$. $\cos\dfrac\beta2=\sqrt{\dfrac{14.5(14.5-10)}{(7)(12)}}=0.8814\;\Rightarrow\;\dfrac\beta2=28.19^\circ\;\Rightarrow\;\beta=56.39^\circ$
5. The third angle comes from the angle sum. $\gamma=180^\circ-35.66^\circ-56.39^\circ=87.95^\circ$
6. Check with the sine half-angle formula $\sin\dfrac\gamma2=\sqrt{\dfrac{(S-a)(S-b)}{ab}}$. $\sin\dfrac\gamma2=0.6944\;\Rightarrow\;\dfrac\gamma2=43.98^\circ\;\Rightarrow\;\gamma=87.95^\circ$

\alpha\approx35.66^\circ,\ \beta\approx56.39^\circ,\ \gamma\approx87.95^\circ

**(vi) Q.1 (vi): $a=3$, $b=3$, $c=5$**

1. The semi-perimeter is half the sum of the sides. $S=\dfrac{a+b+c}{2}=\dfrac{3+3+5}{2}=5.5$
2. Half-angle formula for cosine, $\cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}$. $\cos\dfrac\alpha2=\sqrt{\dfrac{5.5(5.5-3)}{(3)(5)}}=\sqrt{\dfrac{13.75}{15}}=0.9574$
3. Take the inverse cosine and double. $\dfrac\alpha2=16.78^\circ\;\Rightarrow\;\alpha=33.56^\circ$
4. Similarly, $\cos\dfrac\beta2=\sqrt{\dfrac{S(S-b)}{ac}}$. $\cos\dfrac\beta2=\sqrt{\dfrac{5.5(5.5-3)}{(3)(5)}}=0.9574\;\Rightarrow\;\dfrac\beta2=16.78^\circ\;\Rightarrow\;\beta=33.56^\circ$
5. The third angle comes from the angle sum. $\gamma=180^\circ-33.56^\circ-33.56^\circ=112.89^\circ$
6. Check with the sine half-angle formula $\sin\dfrac\gamma2=\sqrt{\dfrac{(S-a)(S-b)}{ab}}$. $\sin\dfrac\gamma2=0.8333\;\Rightarrow\;\dfrac\gamma2=56.44^\circ\;\Rightarrow\;\gamma=112.89^\circ$

\alpha\approx33.56^\circ,\ \beta\approx33.56^\circ,\ \gamma\approx112.89^\circ

**(vii) Q.1 (vii): $a=30$, $b=45$, $c=50$**

1. The semi-perimeter is half the sum of the sides. $S=\dfrac{a+b+c}{2}=\dfrac{30+45+50}{2}=62.5$
2. Half-angle formula for cosine, $\cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}$. $\cos\dfrac\alpha2=\sqrt{\dfrac{62.5(62.5-30)}{(45)(50)}}=\sqrt{\dfrac{2031.25}{2250}}=0.9501$
3. Take the inverse cosine and double. $\dfrac\alpha2=18.17^\circ\;\Rightarrow\;\alpha=36.34^\circ$
4. Similarly, $\cos\dfrac\beta2=\sqrt{\dfrac{S(S-b)}{ac}}$. $\cos\dfrac\beta2=\sqrt{\dfrac{62.5(62.5-45)}{(30)(50)}}=0.8539\;\Rightarrow\;\dfrac\beta2=31.36^\circ\;\Rightarrow\;\beta=62.72^\circ$
5. The third angle comes from the angle sum. $\gamma=180^\circ-36.34^\circ-62.72^\circ=80.94^\circ$
6. Check with the sine half-angle formula $\sin\dfrac\gamma2=\sqrt{\dfrac{(S-a)(S-b)}{ab}}$. $\sin\dfrac\gamma2=0.6491\;\Rightarrow\;\dfrac\gamma2=40.47^\circ\;\Rightarrow\;\gamma=80.94^\circ$

\alpha\approx36.34^\circ,\ \beta\approx62.72^\circ,\ \gamma\approx80.94^\circ

**(viii) Q.1 (viii): $a=6$, $b=6$, $c=6$**

1. The semi-perimeter is half the sum of the sides. $S=\dfrac{a+b+c}{2}=\dfrac{6+6+6}{2}=9$
2. Half-angle formula for cosine, $\cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}$. $\cos\dfrac\alpha2=\sqrt{\dfrac{9(9-6)}{(6)(6)}}=\sqrt{\dfrac{27}{36}}=0.866$
3. Take the inverse cosine and double. $\dfrac\alpha2=30^\circ\;\Rightarrow\;\alpha=60^\circ$
4. Similarly, $\cos\dfrac\beta2=\sqrt{\dfrac{S(S-b)}{ac}}$. $\cos\dfrac\beta2=\sqrt{\dfrac{9(9-6)}{(6)(6)}}=0.866\;\Rightarrow\;\dfrac\beta2=30^\circ\;\Rightarrow\;\beta=60^\circ$
5. The third angle comes from the angle sum. $\gamma=180^\circ-60^\circ-60^\circ=60^\circ$
6. Check with the sine half-angle formula $\sin\dfrac\gamma2=\sqrt{\dfrac{(S-a)(S-b)}{ab}}$. $\sin\dfrac\gamma2=0.5\;\Rightarrow\;\dfrac\gamma2=30^\circ\;\Rightarrow\;\gamma=60^\circ$

\alpha\approx60^\circ,\ \beta\approx60^\circ,\ \gamma\approx60^\circ

**(ix) Q.1 (ix): $a=5$, $b=12$, $c=13$**

1. The semi-perimeter is half the sum of the sides. $S=\dfrac{a+b+c}{2}=\dfrac{5+12+13}{2}=15$
2. Half-angle formula for cosine, $\cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}$. $\cos\dfrac\alpha2=\sqrt{\dfrac{15(15-5)}{(12)(13)}}=\sqrt{\dfrac{150}{156}}=0.9806$
3. Take the inverse cosine and double. $\dfrac\alpha2=11.31^\circ\;\Rightarrow\;\alpha=22.62^\circ$
4. Similarly, $\cos\dfrac\beta2=\sqrt{\dfrac{S(S-b)}{ac}}$. $\cos\dfrac\beta2=\sqrt{\dfrac{15(15-12)}{(5)(13)}}=0.8321\;\Rightarrow\;\dfrac\beta2=33.69^\circ\;\Rightarrow\;\beta=67.38^\circ$
5. The third angle comes from the angle sum. $\gamma=180^\circ-22.62^\circ-67.38^\circ=90^\circ$
6. Check with the sine half-angle formula $\sin\dfrac\gamma2=\sqrt{\dfrac{(S-a)(S-b)}{ab}}$. $\sin\dfrac\gamma2=0.7071\;\Rightarrow\;\dfrac\gamma2=45^\circ\;\Rightarrow\;\gamma=90^\circ$

\alpha\approx22.62^\circ,\ \beta\approx67.38^\circ,\ \gamma\approx90^\circ

**Book answer.** Not printed in the key (the answers are those of Q.1 (v) to (ix))

**Note.** All five triangles exist ($a+b>c$ in each), so the half-angle formulae can be used for every part. The answers agree with the law of cosines in Q.1, which confirms the working (and the corrections to Q.1 (v) and (vi)).

### Q3

Use the Law of Sines to solve triangle ABC in the following (where possible).

> **Remember**
> Law of sines:
>
> \dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}
>
> . With two angles and a side, find the third angle first, then the other two sides.
>

**Solution**

**(i) $a=10$, $\alpha=40^\circ$, $\beta=60^\circ$**


![Triangle ABC with one side and two angles given](images/unit-8-application-of-trigonometry-fig72.svg)

*One side and two angles given; unknowns in accent.*


1. Two angles are given, so the third angle follows from the angle sum of a triangle. $\gamma=180^\circ-\alpha-\beta=180^\circ-40^\circ-60^\circ=80^\circ$
2. Use the law of sines $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$ with the known pair $a$ and $\alpha$. $\dfrac{a}{\sin\alpha}=\dfrac{10}{\sin40^\circ}=15.5572$
3. Side $b$ is opposite $\beta$. $b=\dfrac{10\sin60^\circ}{\sin40^\circ}=13.47$
4. Side $c$ is opposite $\gamma$. $c=\dfrac{10\sin80^\circ}{\sin40^\circ}=15.32$

\gamma\approx80^\circ,\ b\approx13.47,\ c\approx15.32

**(ii) $b=20$, $\alpha=50^\circ$, $\beta=70^\circ$**


![Triangle ABC with one side and two angles given](images/unit-8-application-of-trigonometry-fig73.svg)

*One side and two angles given; unknowns in accent.*


1. Two angles are given, so the third angle follows from the angle sum of a triangle. $\gamma=180^\circ-\alpha-\beta=180^\circ-50^\circ-70^\circ=60^\circ$
2. Use the law of sines $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$ with the known pair $b$ and $\beta$. $\dfrac{b}{\sin\beta}=\dfrac{20}{\sin70^\circ}=21.2836$
3. Side $a$ is opposite $\alpha$. $a=\dfrac{20\sin50^\circ}{\sin70^\circ}=16.3$
4. Side $c$ is opposite $\gamma$. $c=\dfrac{20\sin60^\circ}{\sin70^\circ}=18.43$

\gamma\approx60^\circ,\ a\approx16.3,\ c\approx18.43

**(iii) $c=12$, $\alpha=45^\circ$, $\beta=75^\circ$**


![Triangle ABC with one side and two angles given](images/unit-8-application-of-trigonometry-fig74.svg)

*One side and two angles given; unknowns in accent.*


1. Two angles are given, so the third angle follows from the angle sum of a triangle. $\gamma=180^\circ-\alpha-\beta=180^\circ-45^\circ-75^\circ=60^\circ$
2. Use the law of sines $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$ with the known pair $c$ and $\gamma$. $\dfrac{c}{\sin\gamma}=\dfrac{12}{\sin60^\circ}=13.8564$
3. Side $a$ is opposite $\alpha$. $a=\dfrac{12\sin45^\circ}{\sin60^\circ}=9.8$
4. Side $b$ is opposite $\beta$. $b=\dfrac{12\sin75^\circ}{\sin60^\circ}=13.38$

\gamma\approx60^\circ,\ a\approx9.8,\ b\approx13.38

**(iv) $b=18$, $\beta=40^\circ35'$, $\gamma=120^\circ$**


![Triangle ABC with one side and two angles given](images/unit-8-application-of-trigonometry-fig75.svg)

*One side and two angles given; unknowns in accent.*


1. Convert the minutes to a decimal: $35'=\dfrac{35}{60}^\circ$, so $\beta=40^\circ35'=40.583^\circ$.
2. Two angles are given, so the third angle follows from the angle sum of a triangle. $\alpha=180^\circ-\beta-\gamma=180^\circ-40.58^\circ-120^\circ=19.42^\circ$
3. Use the law of sines $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$ with the known pair $b$ and $\beta$. $\dfrac{b}{\sin\beta}=\dfrac{18}{\sin40.58^\circ}=27.6688$
4. Side $a$ is opposite $\alpha$. $a=\dfrac{18\sin19.42^\circ}{\sin40.58^\circ}=9.2$
5. Side $c$ is opposite $\gamma$. $c=\dfrac{18\sin120^\circ}{\sin40.58^\circ}=23.96$

\alpha\approx19.42^\circ,\ a\approx9.2,\ c\approx23.96

**(v) $a=14.6$, $\alpha=25^\circ10'$, $\beta=85.5^\circ$**


![Triangle ABC with one side and two angles given](images/unit-8-application-of-trigonometry-fig76.svg)

*One side and two angles given; unknowns in accent.*


1. Convert the minutes to a decimal: $10'=\dfrac{10}{60}^\circ$, so $\alpha=25^\circ10'=25.167^\circ$.
2. Two angles are given, so the third angle follows from the angle sum of a triangle. $\gamma=180^\circ-\alpha-\beta=180^\circ-25.17^\circ-85.5^\circ=69.33^\circ$
3. Use the law of sines $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$ with the known pair $a$ and $\alpha$. $\dfrac{a}{\sin\alpha}=\dfrac{14.6}{\sin25.17^\circ}=34.3325$
4. Side $b$ is opposite $\beta$. $b=\dfrac{14.6\sin85.5^\circ}{\sin25.17^\circ}=34.23$
5. Side $c$ is opposite $\gamma$. $c=\dfrac{14.6\sin69.33^\circ}{\sin25.17^\circ}=32.12$

\gamma\approx69.33^\circ,\ b\approx34.23,\ c\approx32.12

**(vi) $c=52$, $\alpha=42.3^\circ$, $\gamma=85^\circ14'$**


![Triangle ABC with one side and two angles given](images/unit-8-application-of-trigonometry-fig77.svg)

*One side and two angles given; unknowns in accent.*


1. Convert the minutes to a decimal: $14'=\dfrac{14}{60}^\circ$, so $\gamma=85^\circ14'=85.233^\circ$.
2. Two angles are given, so the third angle follows from the angle sum of a triangle. $\beta=180^\circ-\alpha-\gamma=180^\circ-42.3^\circ-85.23^\circ=52.47^\circ$
3. Use the law of sines $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$ with the known pair $c$ and $\gamma$. $\dfrac{c}{\sin\gamma}=\dfrac{52}{\sin85.23^\circ}=52.1805$
4. Side $a$ is opposite $\alpha$. $a=\dfrac{52\sin42.3^\circ}{\sin85.23^\circ}=35.12$
5. Side $b$ is opposite $\beta$. $b=\dfrac{52\sin52.47^\circ}{\sin85.23^\circ}=41.38$

\beta\approx52.47^\circ,\ a\approx35.12,\ b\approx41.38

**Book answer.** (i) γ=80°, b≅13.5, c≅15.3; (ii) γ=60°, a≅16.3, c≅18.4; (iii) γ=60°, a≅9.8, c≅13.4; (iv) α≅19.42°, a≅9.1, c≅23.8; (v) γ≅69.33°, b≅34.2, c≅32.1; (vi) β≅52.28°, a≅35.2, b≅41.2

**Note.** Parts (i), (ii), (iii) and (v) agree with the key. In (iv) the key prints $a\approx9.1$ and $c\approx23.8$; with $\alpha=19.42^\circ$ the law of sines gives $9.20$ and $23.96$. In (vi) $\beta=180^\circ-42.3^\circ-85^\circ14'=52^\circ28'=52.47^\circ$ (the key's $52.28^\circ$ looks like a slip), so $a\approx35.12$ and $b\approx41.38$. In every part two angles are given, so the triangle exists and is unique.

### Q4

Solve parts (i) to (iv) of Q.1 by using the Law of Tangents.

> **Remember**
> Law of tangents:
>
> \dfrac{a-b}{a+b}=\dfrac{\tan\frac{\alpha-\beta}{2}}{\tan\frac{\alpha+\beta}{2}}
>
> , and the same with the letters rotated. Write the larger side first so that the difference is positive. It needs two sides and the included angle.
>

**Solution**

**(i) Q.1 (i): $a=7$, $b=12$, $\gamma=58.5^\circ$**


![Triangle with two sides and included angle](images/unit-8-application-of-trigonometry-fig78.svg)

*Two sides and the included angle given; unknowns in accent.*


1. The sum of the other two angles is found from the angle sum of a triangle, because $\gamma$ is given. $\beta+\alpha=180^\circ-\gamma=180^\circ-58.5^\circ=121.5^\circ\;\Rightarrow\;\dfrac{\beta+\alpha}{2}=60.75^\circ$
2. Use the law of tangents with the larger side first ($b>a$): $\dfrac{b-a}{b+a}=\dfrac{\tan\frac{\beta-\alpha}{2}}{\tan\frac{\beta+\alpha}{2}}$. $\dfrac{12-7}{12+7}=\dfrac{\tan\frac{\beta-\alpha}{2}}{\tan60.75^\circ}\;\Rightarrow\;\tan\dfrac{\beta-\alpha}{2}=0.2632\times1.7856=0.4699$
3. Take the inverse tangent. $\dfrac{\beta-\alpha}{2}=25.17^\circ$
4. Add and subtract the half-sum and half-difference to get both angles. $\beta=60.75^\circ+25.17^\circ=85.92^\circ,\qquad \alpha=60.75^\circ-25.17^\circ=35.58^\circ$
5. Find the third side $c$ by the law of sines. $c=\dfrac{b\sin\gamma}{\sin\beta}=\dfrac{12\sin58.5^\circ}{\sin85.92^\circ}=10.26$

c\approx10.26,\ \beta\approx85.92^\circ,\ \alpha\approx35.58^\circ

**(ii) Q.1 (ii): $b=20$, $c=15$, $\alpha=36^\circ$**


![Triangle with two sides and included angle](images/unit-8-application-of-trigonometry-fig79.svg)

*Two sides and the included angle given; unknowns in accent.*


1. The sum of the other two angles is found from the angle sum of a triangle, because $\alpha$ is given. $\beta+\gamma=180^\circ-\alpha=180^\circ-36^\circ=144^\circ\;\Rightarrow\;\dfrac{\beta+\gamma}{2}=72^\circ$
2. Use the law of tangents with the larger side first ($b>c$): $\dfrac{b-c}{b+c}=\dfrac{\tan\frac{\beta-\gamma}{2}}{\tan\frac{\beta+\gamma}{2}}$. $\dfrac{20-15}{20+15}=\dfrac{\tan\frac{\beta-\gamma}{2}}{\tan72^\circ}\;\Rightarrow\;\tan\dfrac{\beta-\gamma}{2}=0.1429\times3.0777=0.4397$
3. Take the inverse tangent. $\dfrac{\beta-\gamma}{2}=23.73^\circ$
4. Add and subtract the half-sum and half-difference to get both angles. $\beta=72^\circ+23.73^\circ=95.73^\circ,\qquad \gamma=72^\circ-23.73^\circ=48.27^\circ$
5. Find the third side $a$ by the law of sines. $a=\dfrac{b\sin\alpha}{\sin\beta}=\dfrac{20\sin36^\circ}{\sin95.73^\circ}=11.81$

a\approx11.81,\ \beta\approx95.73^\circ,\ \gamma\approx48.27^\circ

**(iii) Q.1 (iii): $a=150$, $c=150$, $\beta=15^\circ$**


![Triangle with two sides and included angle](images/unit-8-application-of-trigonometry-fig80.svg)

*Two sides and the included angle given; unknowns in accent.*


1. The two given sides are equal ($a=c$), so $\dfrac{a-c}{a+c}=0$.
2. Put this in the law of tangents. A zero ratio means the tangent of the half-difference is zero, so the two angles are equal. $\tan\dfrac{\alpha-\gamma}{2}=0\;\Rightarrow\;\alpha=\gamma$
3. The angles add to $180^\circ$. $\alpha=\gamma=\dfrac{180^\circ-15^\circ}{2}=82.5^\circ$
4. Find the third side $b$ by the law of sines. $b=\dfrac{a\sin\beta}{\sin\alpha}=\dfrac{150\sin15^\circ}{\sin82.5^\circ}=39.16$

b\approx39.16,\ \alpha\approx82.5^\circ,\ \gamma\approx82.5^\circ

**(iv) Q.1 (iv): $\beta=45^\circ$, $a=30$, $c=42$**


![Triangle with two sides and included angle](images/unit-8-application-of-trigonometry-fig81.svg)

*Two sides and the included angle given; unknowns in accent.*


1. The sum of the other two angles is found from the angle sum of a triangle, because $\beta$ is given. $\gamma+\alpha=180^\circ-\beta=180^\circ-45^\circ=135^\circ\;\Rightarrow\;\dfrac{\gamma+\alpha}{2}=67.5^\circ$
2. Use the law of tangents with the larger side first ($c>a$): $\dfrac{c-a}{c+a}=\dfrac{\tan\frac{\gamma-\alpha}{2}}{\tan\frac{\gamma+\alpha}{2}}$. $\dfrac{42-30}{42+30}=\dfrac{\tan\frac{\gamma-\alpha}{2}}{\tan67.5^\circ}\;\Rightarrow\;\tan\dfrac{\gamma-\alpha}{2}=0.1667\times2.4142=0.4024$
3. Take the inverse tangent. $\dfrac{\gamma-\alpha}{2}=21.92^\circ$
4. Add and subtract the half-sum and half-difference to get both angles. $\gamma=67.5^\circ+21.92^\circ=89.42^\circ,\qquad \alpha=67.5^\circ-21.92^\circ=45.58^\circ$
5. Find the third side $b$ by the law of sines. $b=\dfrac{c\sin\beta}{\sin\gamma}=\dfrac{42\sin45^\circ}{\sin89.42^\circ}=29.7$

b\approx29.7,\ \gamma\approx89.42^\circ,\ \alpha\approx45.58^\circ

**Book answer.** Not printed in the key (the answers are those of Q.1 (i) to (iv))

**Note.** The law of tangents gives the same answers as the law of cosines in Q.1 (i) to (iv) (see the note there for the key's misprints).

### Q5

Solve by using appropriate law.

> **Tip**
> Which law? Two sides and the included angle (SAS) or three sides (SSS): cosines. Two angles and a side (ASA or AAS): sines. Two sides and an angle not between them (SSA): sines, then count the triangles with the height
>
> h=b\sin\alpha
>
> .
>

**Solution**

**(i) $a=10$, $b=8$, $\beta=80^\circ$**


![Ambiguous case: side b too short to reach the ray BA](images/unit-8-application-of-trigonometry-fig82.svg)

*The arc of radius b=8 about C (accent) falls short of the line BA because the height h=a\sin\beta=9.85 is greater than 8 .*


1. Two sides and an angle opposite one of them (SSA): use the law of sines to find $\sin\alpha$. $\dfrac{\sin\alpha}{a}=\dfrac{\sin\beta}{b}\;\Rightarrow\;\sin\alpha=\dfrac{a\sin\beta}{b}=\dfrac{10\sin80^\circ}{8}=\dfrac{10(0.9848)}{8}=1.231$
2. The sine of an angle can never be greater than $1$. There is no angle $\alpha$ with $\sin\alpha=1.231$, so no triangle exists.
3. This agrees with the height test of the book (case 1): the height from C to the line BA is $h=a\sin\beta=10\sin80^\circ=9.85$, and the side $b=8<h$ is too short to reach it.

\text{No triangle is possible}

**(ii) $b=20$, $c=14$, $\beta=70^\circ$**


![Triangle with b=20, c=14 and angle beta=70](images/unit-8-application-of-trigonometry-fig83.svg)

*Two sides and an angle opposite one of them (SSA).*


1. Two sides and the angle opposite $b$ are given (SSA). Find $\sin\gamma$ from the law of sines. $\dfrac{\sin\gamma}{c}=\dfrac{\sin\beta}{b}\;\Rightarrow\;\sin\gamma=\dfrac{14\sin70^\circ}{20}=\dfrac{14(0.9397)}{20}=0.6578$
2. Since $c<b$, the angle $\gamma$ opposite the shorter side is smaller than $\beta=70^\circ$, so it is acute and the obtuse value $180^\circ-\gamma$ is rejected. There is one triangle. $\gamma=\sin^{-1}(0.6578)\approx41.13^\circ$
3. Angle sum. $\alpha=180^\circ-70^\circ-41.13^\circ=68.87^\circ$
4. Law of sines for $a$. $a=\dfrac{b\sin\alpha}{\sin\beta}=\dfrac{20\sin68.87^\circ}{\sin70^\circ}=\dfrac{20(0.9327)}{0.9397}=19.85$

\gamma\approx41.13^\circ,\ \alpha\approx68.87^\circ,\ a\approx19.85

**(iii) $c=12$, $b=10$, $\gamma=64^\circ$**


![Triangle with c=12, b=10 and angle gamma=64](images/unit-8-application-of-trigonometry-fig84.svg)

*Two sides and an angle opposite one of them (SSA).*


1. The angle $\gamma$ is opposite $c$. Find $\sin\beta$ from the law of sines. $\sin\beta=\dfrac{b\sin\gamma}{c}=\dfrac{10\sin64^\circ}{12}=\dfrac{10(0.8988)}{12}=0.7490$
2. $b<c$, so $\beta<\gamma$ and $\beta$ must be acute. There is one triangle. $\beta=\sin^{-1}(0.7490)\approx48.50^\circ$
3. Angle sum. $\alpha=180^\circ-64^\circ-48.50^\circ=67.50^\circ$
4. Law of sines for $a$. $a=\dfrac{c\sin\alpha}{\sin\gamma}=\dfrac{12\sin67.5^\circ}{\sin64^\circ}=\dfrac{12(0.9239)}{0.8988}=12.33$

\beta\approx48.50^\circ,\ \alpha\approx67.50^\circ,\ a\approx12.33

**(iv) $b=18$, $\alpha=55^\circ5'$, $a=37$**


![Triangle with a=37, b=18 and angle alpha=55 degrees 5 minutes](images/unit-8-application-of-trigonometry-fig85.svg)

*Two sides and an angle opposite one of them (SSA).*


1. Convert: $5'=\dfrac{5}{60}^\circ$, so $\alpha=55.083^\circ$. The angle $\alpha$ is opposite $a$. Find $\sin\beta$. $\sin\beta=\dfrac{b\sin\alpha}{a}=\dfrac{18\sin55.083^\circ}{37}=\dfrac{18(0.8200)}{37}=0.3989$
2. $a>b$, so $\beta<\alpha$ and $\beta$ is acute. One triangle. $\beta=\sin^{-1}(0.3989)\approx23.5^\circ$
3. Angle sum. $\gamma=180^\circ-55.083^\circ-23.5^\circ=101.4^\circ$
4. Law of sines for $c$. $c=\dfrac{a\sin\gamma}{\sin\alpha}=\dfrac{37\sin101.4^\circ}{\sin55.083^\circ}=\dfrac{37(0.9803)}{0.8200}=44.2$

\beta\approx23.5^\circ,\ \gamma\approx101.4^\circ,\ c\approx44.2

**(v) $a=14.6$, $b=10.6$, $c=17.2$**


![Triangle with three sides given](images/unit-8-application-of-trigonometry-fig86.svg)

*Three sides: the law of cosines.*


1. Three sides are given (SSS), so use the law of cosines in the form $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}$ to find an angle. $\cos\alpha=\dfrac{10.6^2+17.2^2-14.6^2}{2(10.6)(17.2)}=\dfrac{195.04}{364.64}=0.5349\;\Rightarrow\;\alpha\approx57.66^\circ$
2. In the same way, $\cos\beta=\dfrac{a^2+c^2-b^2}{2ac}$. $\cos\beta=\dfrac{14.6^2+17.2^2-10.6^2}{2(14.6)(17.2)}=\dfrac{396.64}{502.24}=0.7897\;\Rightarrow\;\beta\approx37.84^\circ$
3. The angles add to $180^\circ$. $\gamma=180^\circ-57.66^\circ-37.84^\circ=84.5^\circ$

\alpha\approx57.66^\circ,\ \beta\approx37.84^\circ,\ \gamma\approx84.5^\circ

**(vi) $c=88$, $\beta=23.2^\circ$, $\gamma=73^\circ14'$**


![Triangle with c=88 and two angles](images/unit-8-application-of-trigonometry-fig87.svg)

*One side and two angles: the law of sines.*


1. Convert: $14'=\dfrac{14}{60}^\circ$, so $\gamma=73^\circ14'=73.233^\circ$.
2. Two angles are given, so the third angle follows from the angle sum of a triangle. $\alpha=180^\circ-\beta-\gamma=180^\circ-23.2^\circ-73.23^\circ=83.57^\circ$
3. Use the law of sines $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$ with the known pair $c$ and $\gamma$. $\dfrac{c}{\sin\gamma}=\dfrac{88}{\sin73.23^\circ}=91.9072$
4. Side $a$ is opposite $\alpha$. $a=\dfrac{88\sin83.57^\circ}{\sin73.23^\circ}=91.33$
5. Side $b$ is opposite $\beta$. $b=\dfrac{88\sin23.2^\circ}{\sin73.23^\circ}=36.21$

\alpha\approx83.57^\circ,\ a\approx91.33,\ b\approx36.21

**Book answer.** (i) α=48.6°, γ=51.4°, c=10.4; (ii) α=71.8°, γ=39.2°, a=20.1; (iii) α=90°, β=26°, a=13.8; (iv) γ=101.3°, β=23.6°, c=43; (v) α≅57.4°, β≅35.1°, γ≅87.5°; (vi) α≅83.6°, b≅36.2, c=88

**Note.** Choice of law: (i) to (iv) are SSA, so use the law of sines (and check how many triangles exist); (v) is SSS, so use the law of cosines; (vi) is AAS, so use the law of sines. Disagreements with the key (all checked by substituting back): (i) $\sin\alpha=1.231>1$, so no triangle exists with these data (the key's values do not fit); (ii) $\gamma=41.13^\circ$, $\alpha=68.87^\circ$, $a=19.85$; (iii) $\beta=48.50^\circ$, $\alpha=67.50^\circ$, $a=12.33$; (iv) $c=44.2$ (the key's angles agree to $0.1^\circ$); (v) $\alpha=57.66^\circ$, $\beta=37.84^\circ$, $\gamma=84.50^\circ$ (the key's angles add to $180^\circ$ but do not satisfy the law of cosines). In (vi) the key's $b\approx36.2$ agrees; the side $a\approx91.33$ is not printed.

### Q6

A pilot is flying from city A to city C, $500\,km$ apart. He starts his flight $20^\circ$ off course and flies on this course for $150\,km$ and is above city B. How far is he from city C?

**Solution**


![Triangle ABC with AB 150 km, AC 500 km and angle A 20 degrees](images/unit-8-application-of-trigonometry-fig88.svg)

*The pilot is at B; the distance a=BC (accent) is wanted. Figures are sketches and not drawn to scale.*


Given

- AB = 150\,\mathrm{km}
- AC = 500\,\mathrm{km}
- \angle BAC = 20^\circ

To find

- BC

1. Two sides ($AB$, $AC$) and the included angle $A$ are known, so use the law of cosines for the side $a=BC$ opposite $A$. $a^2=b^2+c^2-2bc\cos\alpha$
2. Substitute $b=AC=500$, $c=AB=150$, $\alpha=20^\circ$ ($\cos20^\circ=0.9397$). $a^2=500^2+150^2-2(500)(150)\cos20^\circ=250000+22500-140953.9=131546.1$
3. Take the square root. $a=\sqrt{131546.1}\approx362.7\ \mathrm{km}$

BC\approx362.7\,\mathrm{km}

**Book answer.** 362.75 km

### Q7

Two sides of a triangular plot have lengths $400\,m$ and $600\,m$. The measurement of angle between the sides is $45^\circ$. Find the perimeter and area of the plot.

**Solution**


![Triangular plot with sides 400 m and 600 m and included angle 45 degrees](images/unit-8-application-of-trigonometry-fig89.svg)

*The plot ABC; the third side a is found first. Figures are sketches and not drawn to scale.*


Given

- \text{two sides} = 400\,\mathrm{m},\ 600\,\mathrm{m}
- \text{included angle} = 45^\circ

To find

- \text{perimeter}
- \text{area}

1. Find the third side $a$ by the law of cosines, with $b=400$, $c=600$, $\alpha=45^\circ$ ($\cos45^\circ=0.7071$). $a^2=400^2+600^2-2(400)(600)\cos45^\circ=160000+360000-339411=180589$
2. Square root. $a=\sqrt{180589}\approx424.96\ \mathrm{m}$
3. Perimeter is the sum of the three sides. $P=400+600+424.96=1424.96\ \mathrm{m}\approx1425\ \mathrm{m}$
4. Area from two sides and the included angle, $\Delta=\tfrac12bc\sin\alpha$. $\Delta=\tfrac12(400)(600)\sin45^\circ=120000(0.70711)=84852.8\ \mathrm{m}^2$

P\approx1425\,\mathrm{m},\ \Delta\approx84852.8\,\mathrm{m}^2

**Book answer.** Perimeter = 1425 m, Area ≅ 84852.8 m²

### Q8

The sides of a triangle are $6.5\,cm$, $8.2\,cm$ and $5.8\,cm$. Find the measurement of smallest and largest angles.

**Solution**


![Triangle with sides 6.5, 8.2 and 5.8 cm](images/unit-8-application-of-trigonometry-fig90.svg)

*Largest angle \beta is opposite the longest side 8.2 ; smallest angle \gamma is opposite the shortest side 5.8 . Figures are sketches and not drawn to scale.*


1. The largest angle is opposite the longest side ($b=8.2$) and the smallest angle is opposite the shortest side ($c=5.8$). Label $a=6.5$, $b=8.2$, $c=5.8$.
2. Largest angle $\beta$ by the law of cosines. $\cos\beta=\dfrac{a^2+c^2-b^2}{2ac}=\dfrac{42.25+33.64-67.24}{2(6.5)(5.8)}=\dfrac{8.65}{75.4}=0.1147\;\Rightarrow\;\beta\approx83.41^\circ$
3. Smallest angle $\gamma$. $\cos\gamma=\dfrac{a^2+b^2-c^2}{2ab}=\dfrac{42.25+67.24-33.64}{2(6.5)(8.2)}=\dfrac{75.85}{106.6}=0.7115\;\Rightarrow\;\gamma\approx44.64^\circ$
4. For completeness the third angle is $\alpha=180^\circ-83.41^\circ-44.64^\circ=51.95^\circ$, between the other two, as expected.

\text{largest}\approx83.41^\circ,\ \text{smallest}\approx44.64^\circ

**Book answer.** Largest angle ≅ 83.41°, smallest angle ≅ 44.64°

### Q9

The sides of a parallelogram are $50\,cm$ and $70\,cm$. Find the length of each diagonal if the larger angle measures $110^\circ$.

**Solution**


![Parallelogram with sides 70 and 50 cm and angle 110 degrees](images/unit-8-application-of-trigonometry-fig91.svg)

*The longer diagonal BD (accent) is opposite the larger angle 110^\circ . Figures are sketches and not drawn to scale.*


Given

- \text{sides} = 50\,\mathrm{cm},\ 70\,\mathrm{cm}
- \text{larger angle} = 110^\circ

To find

- \text{both diagonals}

1. In parallelogram $ABCD$ take $AB=70$, $AD=50$ and $\angle A=110^\circ$. Adjacent angles add to $180^\circ$, so the other angle is $\angle B=180^\circ-110^\circ=70^\circ$.
2. Diagonal $BD$ lies opposite the $110^\circ$ angle in $\triangle ABD$. Law of cosines ($\cos110^\circ=-0.3420$). $BD^2=70^2+50^2-2(70)(50)\cos110^\circ=4900+2500+2394.1=9794.1\;\Rightarrow\;BD\approx98.97\ \mathrm{cm}$
3. Diagonal $AC$ lies opposite $\angle B=70^\circ$ in $\triangle ABC$ (with $BC=AD=50$). ($\cos70^\circ=0.3420$). $AC^2=70^2+50^2-2(70)(50)\cos70^\circ=7400-2394.1=5005.9\;\Rightarrow\;AC\approx70.75\ \mathrm{cm}$
4. The longer diagonal is the one opposite the larger angle.

\text{diagonals }\approx70.75\,\mathrm{cm}\text{ and }98.97\,\mathrm{cm}

**Book answer.** 70.75 cm, 98.97 cm

### Q10

For parallelogram ABCD, find:

**Solution**

**(i) Find $BC$ ($BD=20$ inch, $\angle ABD=30^\circ$, $\angle CDB=30^\circ$ shown at D, $\angle C=100^\circ$).**


![Parallelogram ABCD with diagonal BD of 20 inch and angles 30, 30 and 100 degrees](images/unit-8-application-of-trigonometry-fig92.svg)

*BC (accent) is the side wanted. Figures are sketches and not drawn to scale.*


1. In $\triangle BCD$ the angle at $C$ is $100^\circ$. Since $AB\parallel DC$, the alternate angles are equal: $\angle BDC=\angle ABD=30^\circ$. $\angle BDC=30^\circ$
2. Side $BC$ is opposite $\angle BDC$ and the diagonal $BD$ is opposite $\angle C$. Use the law of sines. $\dfrac{BC}{\sin30^\circ}=\dfrac{BD}{\sin100^\circ}$
3. Solve ($\sin100^\circ=0.9848$). $BC=\dfrac{20\sin30^\circ}{\sin100^\circ}=\dfrac{20(0.5)}{0.9848}=10.15\ \mathrm{inch}$

BC\approx10.15\,\mathrm{inch}

**(ii) Find $\angle BDC$ ($BD=20$ cm, $DC=15$ cm, $\angle C=120^\circ$).**


![Parallelogram ABCD with BD 20 cm, DC 15 cm and angle C 120 degrees](images/unit-8-application-of-trigonometry-fig93.svg)

*The angle \theta=\angle BDC (accent) is wanted. Figures are sketches and not drawn to scale.*


1. In $\triangle BCD$ the side $BD=20$ is opposite $\angle C=120^\circ$ and $DC=15$ is opposite $\angle DBC$. Law of sines. $\dfrac{\sin\angle DBC}{DC}=\dfrac{\sin C}{BD}\;\Rightarrow\;\sin\angle DBC=\dfrac{15\sin120^\circ}{20}=\dfrac{15(0.8660)}{20}=0.6495$
2. The angle $\angle DBC$ is acute (an obtuse angle $C$ is already in the triangle). $\angle DBC=\sin^{-1}(0.6495)\approx40.51^\circ$
3. Angle sum in $\triangle BCD$. $\angle BDC=180^\circ-120^\circ-40.51^\circ=19.49^\circ$

\angle BDC\approx19.49^\circ

**Book answer.** (i) BC = 10.15 inch; (ii) ∠BDC = 19.49°

### Q11

For the figure below find:

**Solution**

**(i) Find $BC$ ($CD=15$ m, $\angle ACB=40^\circ$, $\angle ADB=20^\circ$, right angle at B).**


![Right triangle ABD with C on BD, angles 40 and 20 degrees and CD 15 m](images/unit-8-application-of-trigonometry-fig94.svg)

*BC (accent) is wanted. Figures are sketches and not drawn to scale.*


1. $\angle ACB=40^\circ$ is an exterior angle of $\triangle ACD$, so it equals the sum of the two remote interior angles: $\angle CAD+\angle ADC$. $40^\circ=\angle CAD+20^\circ\;\Rightarrow\;\angle CAD=20^\circ$
2. Two angles of $\triangle ACD$ are equal ($\angle CAD=\angle ADC=20^\circ$), so the sides opposite them are equal. $AC=CD=15\ \mathrm{m}$
3. Now in the right triangle $ABC$, $BC$ is adjacent to the $40^\circ$ angle and $AC$ is the hypotenuse. $\cos40^\circ=\dfrac{BC}{15}\;\Rightarrow\;BC=15(0.7660)=11.49\ \mathrm{m}$

BC\approx11.49\,\mathrm{m}

**(ii) Find $\angle EDG$ ($DF=20$ cm, $DG=30$ cm, $\angle DFG=125^\circ$, right angle at E).**


![Right triangle DEG with F on EG, DF 20 cm, DG 30 cm and angle DFG 125 degrees](images/unit-8-application-of-trigonometry-fig95.svg)

*The angle x=\angle EDG (accent) is wanted. Figures are sketches and not drawn to scale.*


1. In $\triangle DFG$ the side $DG=30$ is opposite $\angle DFG=125^\circ$ and $DF=20$ is opposite $\angle G$. Law of sines. $\dfrac{\sin G}{DF}=\dfrac{\sin125^\circ}{DG}\;\Rightarrow\;\sin G=\dfrac{20\sin125^\circ}{30}=\dfrac{20(0.8192)}{30}=0.5461$
2. $G$ is acute because $\angle DFG$ is already obtuse. $\angle DGE=\sin^{-1}(0.5461)\approx33.1^\circ$
3. In the right triangle $DEG$ the acute angles add to $90^\circ$. $\angle EDG=90^\circ-33.1^\circ=56.9^\circ$

\angle EDG\approx56.9^\circ

**Book answer.** (i) BC = 11.49 m; (ii) ∠EDG = 56.9°

### Q12

Find the height of the building in the figure below.

**Solution**


![A building seen from two points 150 ft apart at angles of elevation 35 and 48 degrees](images/unit-8-application-of-trigonometry-fig96.svg)

*The height h=DT (accent) is wanted. Figures are sketches and not drawn to scale.*


Given

- AB = 150\,\mathrm{ft}
- \angle TAD = 35^\circ
- \angle TBD = 48^\circ

To find

- h

1. $\angle TBD=48^\circ$ is an exterior angle of $\triangle ABT$, so it equals the sum of the two remote interior angles. $\angle ATB=48^\circ-35^\circ=13^\circ$
2. Apply the law of sines in $\triangle ABT$ to find $AT$: $AT$ is opposite $\angle ABT=180^\circ-48^\circ=132^\circ$, and $AB$ is opposite $\angle ATB=13^\circ$. Since $\sin132^\circ=\sin48^\circ$: $\dfrac{AT}{\sin48^\circ}=\dfrac{150}{\sin13^\circ}\;\Rightarrow\;AT=\dfrac{150(0.7431)}{0.2250}=495.5\ \mathrm{ft}$
3. In the right triangle $ADT$ the height is opposite the $35^\circ$ angle. $h=AT\sin35^\circ=495.5(0.5736)=284.2\ \mathrm{ft}$

h\approx284.2\,\mathrm{ft}

**Book answer.** 284.51 ft

**Note.** With exact values $h=\dfrac{150\sin48^\circ\sin35^\circ}{\sin13^\circ}=284.23\ \mathrm{ft}$. The key prints $284.51$, which comes from using rounded sine values.

### Q13

Fire towers A and B are located $10$ miles apart at the same level of ground. Rangers at fire tower A spots a fire at $42^\circ$, and rangers at fire tower B spot the same fire at $64^\circ$. How far from tower A is the fire to the nearest tenth of a mile?

**Solution**


![Two fire towers 10 miles apart sighting the same fire at 42 and 64 degrees](images/unit-8-application-of-trigonometry-fig97.svg)

*The distance AF (accent) is wanted. Figures are sketches and not drawn to scale.*


Given

- AB = 10\ \text{miles}
- \angle FAB = 42^\circ
- \angle FBA = 64^\circ

To find

- AF

1. The angles of $\triangle ABF$ add to $180^\circ$. Find the angle at the fire $F$. $\angle AFB=180^\circ-42^\circ-64^\circ=74^\circ$
2. $AF$ is opposite $\angle B=64^\circ$ and $AB$ is opposite $\angle F=74^\circ$. Law of sines. $\dfrac{AF}{\sin64^\circ}=\dfrac{AB}{\sin74^\circ}$
3. Solve ($\sin64^\circ=0.8988$, $\sin74^\circ=0.9613$). $AF=\dfrac{10(0.8988)}{0.9613}=9.35\ \text{miles}$

AF\approx9.4\ \text{miles}

**Book answer.** 9.51 miles

**Note.** The law of sines gives $AF\approx9.35$ miles, which is $9.4$ miles to the nearest tenth. The key prints $9.51$, which does not match these data (the other distance is $BF\approx6.96$ miles).

### Q14

Circle O has a radius of $15\,cm$. The angle between radii $\overline{OA}$ and $\overline{OB}$ is $120^\circ$. Find the length of chord $\overline{AB}$.

**Solution**


![Circle of radius 15 cm with two radii at 120 degrees and the chord AB](images/unit-8-application-of-trigonometry-fig98.svg)

*The chord AB (accent) is the third side of the isosceles triangle OAB . Figures are sketches and not drawn to scale.*


Given

- OA=OB = 15\,\mathrm{cm}
- \angle AOB = 120^\circ

To find

- AB

1. $OA$ and $OB$ are radii, so $\triangle OAB$ has two sides $15$ and the included angle $120^\circ$. Use the law of cosines for $AB$ (opposite the angle at $O$). $AB^2=OA^2+OB^2-2(OA)(OB)\cos120^\circ$
2. Substitute ($\cos120^\circ=-\tfrac12$). $AB^2=225+225-2(15)(15)\left(-\tfrac12\right)=450+225=675$
3. Square root. $AB=\sqrt{675}=15\sqrt3\approx25.98\ \mathrm{cm}$
4. Check with the law of sines: the base angles are $\dfrac{180^\circ-120^\circ}{2}=30^\circ$, so $AB=\dfrac{15\sin120^\circ}{\sin30^\circ}=\dfrac{15(0.8660)}{0.5}=25.98$.

AB=15\sqrt3\approx25.98\,\mathrm{cm}

**Book answer.** 25.98 cm

### Q15

Two lighthouses are $12$ miles apart along a straight shore. A ship is $15$ miles from one lighthouse and $20$ miles from the other. Find, to the nearest degree, the measure of the angle between the lines of sight from the ship to each lighthouse.

**Solution**


![Triangle formed by two lighthouses and a ship with sides 12, 15 and 20 miles](images/unit-8-application-of-trigonometry-fig99.svg)

*A is the ship; B and C are the lighthouses (distances in miles). The angle \alpha (accent) is wanted. Figures are sketches and not drawn to scale.*


Given

- \text{lighthouses apart} = 12\ \text{miles}
- \text{ship to lighthouses} = 15\ \text{miles},\ 20\ \text{miles}

To find

- \alpha

1. Three sides are known (SSS). The angle at the ship is opposite the side $a=12$ between the lighthouses. $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}$
2. Substitute $a=12$, $b=15$, $c=20$. $\cos\alpha=\dfrac{225+400-144}{2(15)(20)}=\dfrac{481}{600}=0.8017$
3. Inverse cosine. $\alpha=\cos^{-1}(0.8017)\approx36.71^\circ$
4. To the nearest degree this is $37^\circ$.

\alpha\approx36.71^\circ\approx37^\circ

**Book answer.** 36.71°

## Exercise 8.4p. 181–182

Area of a triangle: $\tfrac12ab\sin\gamma$ (two sides and the included angle), $\tfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}$ (one side and two angles) and Heron's formula (three sides), and their use for parallelograms and other figures.

### Q1

Find the area of triangular region ABC in the following.

> **Remember**
> Area of a triangle:
>
> \Delta=\tfrac12bc\sin\alpha=\tfrac12ac\sin\beta=\tfrac12ab\sin\gamma
>
> (two sides and the included angle);
>
> \Delta=\tfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}
>
> (one side and two angles);
>
> \Delta=\sqrt{S(S-a)(S-b)(S-c)}
>
> with
>
> S=\dfrac{a+b+c}{2}
>
> (Heron, three sides).
>

**Solution**

**(i) $a=8$, $b=14$, $\gamma=68.7^\circ$**


![Triangle with two sides and the included angle](images/unit-8-application-of-trigonometry-fig100.svg)

*The triangle (included angle between the two given sides).*


1. Two sides and the included angle are given, so use $\Delta=\tfrac12(a)(b)\sin\gamma$ (the angle between the two sides). $\Delta=\tfrac12(a)(b)\sin\gamma$
2. Substitute $a=8$, $b=14$, $\gamma=68.7^\circ$. $\Delta=\tfrac12(8)(14)\sin68.7^\circ=\tfrac12(112)(0.9317)=52.17$

\Delta\approx52.17\ \text{sq. units}

**(ii) $b=30$, $c=25$, $\alpha=46^\circ$**


![Triangle with two sides and the included angle](images/unit-8-application-of-trigonometry-fig101.svg)

*The triangle (included angle between the two given sides).*


1. Two sides and the included angle are given, so use $\Delta=\tfrac12(b)(c)\sin\alpha$ (the angle between the two sides). $\Delta=\tfrac12(b)(c)\sin\alpha$
2. Substitute $b=30$, $c=25$, $\alpha=46^\circ$. $\Delta=\tfrac12(30)(25)\sin46^\circ=\tfrac12(750)(0.7193)=269.75$

\Delta\approx269.75\ \text{sq. units}

**(iii) $a=20$, $c=15$, $\beta=25^\circ$**


![Triangle with two sides and the included angle](images/unit-8-application-of-trigonometry-fig102.svg)

*The triangle (included angle between the two given sides).*


1. Two sides and the included angle are given, so use $\Delta=\tfrac12(a)(c)\sin\beta$ (the angle between the two sides). $\Delta=\tfrac12(a)(c)\sin\beta$
2. Substitute $a=20$, $c=15$, $\beta=25^\circ$. $\Delta=\tfrac12(20)(15)\sin25^\circ=\tfrac12(300)(0.4226)=63.39$

\Delta\approx63.39\ \text{sq. units}

**(iv) $\beta=46^\circ50'$, $a=43$, $c=52$**


![Triangle with two sides and the included angle](images/unit-8-application-of-trigonometry-fig103.svg)

*The triangle (included angle between the two given sides).*


1. Convert the minutes: $50'=\dfrac{50}{60}^\circ$, so $\beta=46^\circ50'=46.83^\circ$.
2. Two sides and the included angle are given, so use $\Delta=\tfrac12(a)(c)\sin\beta$ (the angle between the two sides). $\Delta=\tfrac12(a)(c)\sin\beta$
3. Substitute $a=43$, $c=52$, $\beta=46.83^\circ$. $\Delta=\tfrac12(43)(52)\sin46.83^\circ=\tfrac12(2236)(0.7294)=815.43$

\Delta\approx815.43\ \text{sq. units}

**(v) $b=4.5$, $c=2.5$, $\alpha=65.2^\circ$**


![Triangle with two sides and the included angle](images/unit-8-application-of-trigonometry-fig104.svg)

*The triangle (included angle between the two given sides).*


1. Two sides and the included angle are given, so use $\Delta=\tfrac12(b)(c)\sin\alpha$ (the angle between the two sides). $\Delta=\tfrac12(b)(c)\sin\alpha$
2. Substitute $b=4.5$, $c=2.5$, $\alpha=65.2^\circ$. $\Delta=\tfrac12(4.5)(2.5)\sin65.2^\circ=\tfrac12(11.25)(0.9078)=5.11$

\Delta\approx5.11\ \text{sq. units}

**(vi) $a=2$, $b=2$, $c=5$**

1. Heron's formula needs a triangle. Check the triangle inequality: the sum of two sides must exceed the third. $2+2=4<5$
2. Two sides together are shorter than the third side, so the three lengths cannot form a triangle (the factor $S-c$ is negative). $S=\dfrac{2+2+5}{2}=4.5,\quad S-c=-0.5<0$

\text{Not possible (not a triangle)}

**(vii) $a=12$, $\alpha=44^\circ$, $\beta=60^\circ$**


![Triangle with one side and two angles](images/unit-8-application-of-trigonometry-fig105.svg)

*One side and two angles; the third angle is found first.*


1. Two angles are given, so find the third angle: $\alpha+\beta+\gamma=180^\circ$. $\gamma=180^\circ-44^\circ-60^\circ=76^\circ$
2. One side and two angles: $\Delta=\tfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}$, where $a$ is opposite $\alpha$. $\Delta=\tfrac12(12)^2\dfrac{\sin60^\circ\sin76^\circ}{\sin44^\circ}=\tfrac12(144)\dfrac{(0.866)(0.9703)}{0.6947}=87.1$

\Delta\approx87.1\ \text{sq. units}

**(viii) $b=30$, $\alpha=40^\circ$, $\beta=80^\circ$**


![Triangle with one side and two angles](images/unit-8-application-of-trigonometry-fig106.svg)

*One side and two angles; the third angle is found first.*


1. Two angles are given, so find the third angle: $\alpha+\beta+\gamma=180^\circ$. $\gamma=180^\circ-40^\circ-80^\circ=60^\circ$
2. One side and two angles: $\Delta=\tfrac12b^2\dfrac{\sin\alpha\sin\gamma}{\sin\beta}$, where $b$ is opposite $\beta$. $\Delta=\tfrac12(30)^2\dfrac{\sin40^\circ\sin60^\circ}{\sin80^\circ}=\tfrac12(900)\dfrac{(0.6428)(0.866)}{0.9848}=254.37$

\Delta\approx254.37\ \text{sq. units}

**(ix) $c=10$, $\alpha=75^\circ$, $\beta=45^\circ$**


![Triangle with one side and two angles](images/unit-8-application-of-trigonometry-fig107.svg)

*One side and two angles; the third angle is found first.*


1. Two angles are given, so find the third angle: $\alpha+\beta+\gamma=180^\circ$. $\gamma=180^\circ-75^\circ-45^\circ=60^\circ$
2. One side and two angles: $\Delta=\tfrac12c^2\dfrac{\sin\alpha\sin\beta}{\sin\gamma}$, where $c$ is opposite $\gamma$. $\Delta=\tfrac12(10)^2\dfrac{\sin75^\circ\sin45^\circ}{\sin60^\circ}=\tfrac12(100)\dfrac{(0.9659)(0.7071)}{0.866}=39.43$

\Delta\approx39.43\ \text{sq. units}

**(x) $b=21$, $\beta=30^\circ15'$, $\gamma=110^\circ$**


![Triangle with one side and two angles](images/unit-8-application-of-trigonometry-fig108.svg)

*One side and two angles; the third angle is found first.*


1. Convert: $15'=\dfrac{15}{60}^\circ=0.25^\circ$, so $\beta=30.25^\circ$.
2. Two angles are given, so find the third angle: $\alpha+\beta+\gamma=180^\circ$. $\alpha=180^\circ-30.25^\circ-110^\circ=39.75^\circ$
3. One side and two angles: $\Delta=\tfrac12b^2\dfrac{\sin\alpha\sin\gamma}{\sin\beta}$, where $b$ is opposite $\beta$. $\Delta=\tfrac12(21)^2\dfrac{\sin39.75^\circ\sin110^\circ}{\sin30.25^\circ}=\tfrac12(441)\dfrac{(0.6394)(0.9397)}{0.5038}=263$

\Delta\approx263\ \text{sq. units}

**(xi) $a=18.4$, $\alpha=65^\circ10'$, $\beta=95.5^\circ$**


![Triangle with one side and two angles](images/unit-8-application-of-trigonometry-fig109.svg)

*One side and two angles; the third angle is found first.*


1. Convert: $10'=\dfrac{10}{60}^\circ$, so $\alpha=65^\circ10'=65.17^\circ$.
2. Two angles are given, so find the third angle: $\alpha+\beta+\gamma=180^\circ$. $\gamma=180^\circ-65.17^\circ-95.5^\circ=19.33^\circ$
3. One side and two angles: $\Delta=\tfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}$, where $a$ is opposite $\alpha$. $\Delta=\tfrac12(18.4)^2\dfrac{\sin95.5^\circ\sin19.33^\circ}{\sin65.17^\circ}=\tfrac12(338.56)\dfrac{(0.9954)(0.3311)}{0.9075}=61.47$

\Delta\approx61.47\ \text{sq. units}

**(xii) $c=25$, $\alpha=52.7^\circ$, $\gamma=79^\circ24'$**


![Triangle with one side and two angles](images/unit-8-application-of-trigonometry-fig110.svg)

*One side and two angles; the third angle is found first.*


1. Convert: $24'=\dfrac{24}{60}^\circ=0.4^\circ$, so $\gamma=79.4^\circ$.
2. Two angles are given, so find the third angle: $\alpha+\beta+\gamma=180^\circ$. $\beta=180^\circ-52.7^\circ-79.4^\circ=47.9^\circ$
3. One side and two angles: $\Delta=\tfrac12c^2\dfrac{\sin\alpha\sin\beta}{\sin\gamma}$, where $c$ is opposite $\gamma$. $\Delta=\tfrac12(25)^2\dfrac{\sin52.7^\circ\sin47.9^\circ}{\sin79.4^\circ}=\tfrac12(625)\dfrac{(0.7955)(0.742)}{0.9829}=187.65$

\Delta\approx187.65\ \text{sq. units}

**(xiii) $18,\ 21,\ 32$**


![Triangle with three sides given](images/unit-8-application-of-trigonometry-fig111.svg)

*Three sides given.*


1. Three sides are given, so use Heron's formula. First the semi-perimeter. $S=\dfrac{a+b+c}{2}=\dfrac{18+21+32}{2}=35.5$
2. Find $S-a$, $S-b$, $S-c$. $S-a=17.5,\quad S-b=14.5,\quad S-c=3.5$
3. Substitute in $\Delta=\sqrt{S(S-a)(S-b)(S-c)}$. $\Delta=\sqrt{(35.5)(17.5)(14.5)(3.5)}=\sqrt{31528.4375}=177.56$

\Delta\approx177.56\ \text{sq. units}

**(xiv) $20,\ 26,\ 37$**


![Triangle with three sides given](images/unit-8-application-of-trigonometry-fig112.svg)

*Three sides given.*


1. Three sides are given, so use Heron's formula. First the semi-perimeter. $S=\dfrac{a+b+c}{2}=\dfrac{20+26+37}{2}=41.5$
2. Find $S-a$, $S-b$, $S-c$. $S-a=21.5,\quad S-b=15.5,\quad S-c=4.5$
3. Substitute in $\Delta=\sqrt{S(S-a)(S-b)(S-c)}$. $\Delta=\sqrt{(41.5)(21.5)(15.5)(4.5)}=\sqrt{62234.4375}=249.47$

\Delta\approx249.47\ \text{sq. units}

**(xv) $\dfrac12,\ \dfrac13,\ \dfrac14$**


![Triangle with sides one half, one third and one quarter](images/unit-8-application-of-trigonometry-fig113.svg)

*Three sides given.*


1. Use the common denominator $24$: $a=\dfrac{12}{24}$, $b=\dfrac{8}{24}$, $c=\dfrac{6}{24}$. The semi-perimeter is $S=\dfrac12\left(\dfrac{12+8+6}{24}\right)=\dfrac{13}{24}$
2. Find the three differences. $S-a=\dfrac{13-12}{24}=\dfrac1{24},\quad S-b=\dfrac{13-8}{24}=\dfrac5{24},\quad S-c=\dfrac{13-6}{24}=\dfrac7{24}$
3. Substitute in Heron's formula. $\Delta=\sqrt{\dfrac{13}{24}\cdot\dfrac{1}{24}\cdot\dfrac{5}{24}\cdot\dfrac{7}{24}}=\dfrac{\sqrt{455}}{576}=\dfrac{21.33}{576}=0.037$

\Delta\approx0.037\ \text{sq. units}

**(xvi) $12.4,\ 13.7,\ 20.2$**


![Triangle with three sides given](images/unit-8-application-of-trigonometry-fig114.svg)

*Three sides given.*


1. Three sides are given, so use Heron's formula. First the semi-perimeter. $S=\dfrac{a+b+c}{2}=\dfrac{12.4+13.7+20.2}{2}=23.15$
2. Find $S-a$, $S-b$, $S-c$. $S-a=10.75,\quad S-b=9.45,\quad S-c=2.95$
3. Substitute in $\Delta=\sqrt{S(S-a)(S-b)(S-c)}$. $\Delta=\sqrt{(23.15)(10.75)(9.45)(2.95)}=\sqrt{6937.6643}=83.29$

\Delta\approx83.29\ \text{sq. units}

**(xvii) $1.6,\ 2.6,\ 4.1$**


![Triangle with three sides given](images/unit-8-application-of-trigonometry-fig115.svg)

*Three sides given.*


1. Three sides are given, so use Heron's formula. First the semi-perimeter. $S=\dfrac{a+b+c}{2}=\dfrac{1.6+2.6+4.1}{2}=4.15$
2. Find $S-a$, $S-b$, $S-c$. $S-a=2.55,\quad S-b=1.55,\quad S-c=0.05$
3. Substitute in $\Delta=\sqrt{S(S-a)(S-b)(S-c)}$. $\Delta=\sqrt{(4.15)(2.55)(1.55)(0.05)}=\sqrt{0.8201}=0.91$

\Delta\approx0.91\ \text{sq. units}

**Book answer.** (i) 52.27; (ii) 269.74; (iii) 63.3; (iv) 814.8; (v) 5.13; (vi) not possible (not triangle); (vii) 87.56; (viii) 254.73; (ix) 136.04; (x) 154.55; (xi) 61.5; (xii) 295.1; (xiii) 168; (xiv) 252; (xv) 0.033; (xvi) 74.53; (xvii) 1.69 (all in square units)

**Note.** Parts (ii), (iii), (vi) and (xi) agree with the key. Several key values differ in the last digits from the exact working: (i) $52.17$, (iv) $815.4$, (v) $5.11$, (vii) $87.10$, (viii) $254.37$, (xv) $0.037$. Others differ clearly and were checked by substituting back: (ix) the third angle is $60^\circ$, so $\Delta=\tfrac12(10)^2\dfrac{\sin75^\circ\sin45^\circ}{\sin60^\circ}=39.43$, not $136.04$; (x) $263.0$ (not $154.55$); (xii) $187.6$ (not $295.1$); (xiii) $177.56$ (not $168$); (xiv) $249.47$ (not $252$); (xvi) $83.29$ (not $74.53$); (xvii) $0.906$ (not $1.69$).

### Q2

The adjacent sides of parallelogram ABCD measure $12$ and $15$. The measure of one angle of the parallelogram is $135^\circ$. Find the area of the parallelogram.

**Solution**


![Parallelogram with sides 15 and 12 and angle 135 degrees](images/unit-8-application-of-trigonometry-fig116.svg)

*Parallelogram with sides 15 and 12 and an angle of 135^\circ . Figures are sketches and not drawn to scale.*


Given

- \text{adjacent sides} = 12,\ 15
- \text{angle} = 135^\circ

To find

- \text{area}

1. A diagonal divides the parallelogram into two congruent triangles, each with two sides $12$ and $15$ and the included angle $135^\circ$ (or its supplement $45^\circ$, which has the same sine).
2. Area of one triangle. $\tfrac12(12)(15)\sin135^\circ=90\sin135^\circ$
3. So the parallelogram has twice this area. $\text{Area}=2\times90\sin135^\circ=180(0.7071)=127.28$

\text{Area}\approx127.28\ \text{sq. units}

**Book answer.** 127.28 square units

### Q3

Three streets intersect in pairs enclosing a small triangular park. The measures of the distances between the intersections are $30\,m$, $34\,m$, and $27\,m$. Find the area of the park.

**Solution**


![Triangular park with sides 30 m, 34 m and 27 m](images/unit-8-application-of-trigonometry-fig117.svg)

*The park. Figures are sketches and not drawn to scale.*


Given

- \text{sides} = 30\,\mathrm{m},\ 34\,\mathrm{m},\ 27\,\mathrm{m}

To find

- \text{area}

1. All three sides are known, so use Heron's formula. Semi-perimeter: $S=\dfrac{30+34+27}{2}=45.5$
2. Differences. $S-a=15.5,\quad S-b=11.5,\quad S-c=18.5$
3. Substitute. $\Delta=\sqrt{45.5(15.5)(11.5)(18.5)}=\sqrt{150041.94}=387.35\ \mathrm{m}^2$

\Delta\approx387.4\,\mathrm{m}^2

**Book answer.** 387.4 square units

### Q4

A field is bordered by two pairs of parallel roads so that the shape of the field is a parallelogram. The lengths of two adjacent sides of the field are $2\,km$ and $3\,km$, and the length of the shorter diagonal of the field is $3\,km$.

**Solution**


![Parallelogram with sides 2 km and 3 km and shorter diagonal 3 km](images/unit-8-application-of-trigonometry-fig118.svg)

*Parallelogram with sides 2 and 3 and the shorter diagonal BD=3 opposite the acute angle \theta . Figures are sketches and not drawn to scale.*


**a. Find the cosine of the acute angle of the parallelogram.**

1. The shorter diagonal lies opposite the acute angle $\theta$, in the triangle with sides $2$ and $3$ and the diagonal $3$. Law of cosines. $3^2=2^2+3^2-2(2)(3)\cos\theta$
2. Simplify and solve. $9=13-12\cos\theta\;\Rightarrow\;12\cos\theta=4\;\Rightarrow\;\cos\theta=\dfrac13$

\cos\theta=\dfrac13

**b. Find the exact value of the sine of the acute angle of the parallelogram.**

1. Use $\sin^2\theta+\cos^2\theta=1$. $\sin^2\theta=1-\dfrac19=\dfrac89$
2. Take the positive root (the angle is acute). $\sin\theta=\dfrac{\sqrt8}{3}=\dfrac{2\sqrt2}{3}$

\sin\theta=\dfrac{2\sqrt2}{3}

**c. Find the exact value of the area of the field.**

1. Area of a parallelogram with sides $a$, $b$ and included angle $\theta$ is $ab\sin\theta$ (two congruent triangles). $\text{Area}=2\times\tfrac12(2)(3)\sin\theta=6\sin\theta$
2. Substitute. $\text{Area}=6\times\dfrac{2\sqrt2}{3}=4\sqrt2\ \text{sq. km}$

4\sqrt2\ \text{sq. km}

**d. Find the area of the field to the nearest integer.**

1. $4\sqrt2=4(1.4142)=5.657\approx6$.

\approx6\ \text{sq. km}

**Book answer.** (a) cos θ = 1/3; (b) sin θ = 2√2/3; (c) 5.66 sq. units; (d) 6 sq. units

**Note.** Part (c) asks for the exact value, which is $4\sqrt2$ square kilometres; the key prints its decimal value $5.66$.

### Q5

The roof of a shed consists of four congruent isosceles triangles. The length of each equal side of one triangular section is $22.0$ feet and the measure of the vertex angle of each triangle is $75^\circ$. Find the area of one triangular section of the roof.

**Solution**


![Isosceles triangle with equal sides 22 ft and vertex angle 75 degrees](images/unit-8-application-of-trigonometry-fig119.svg)

*One triangular section of the roof. Figures are sketches and not drawn to scale.*


Given

- \text{equal sides} = 22.0\,\mathrm{ft}
- \text{vertex angle} = 75^\circ

To find

- \text{area of one triangle}

1. The two equal sides enclose the vertex angle, so use $\Delta=\tfrac12ab\sin\gamma$ with $a=b=22$. $\Delta=\tfrac12(22)(22)\sin75^\circ$
2. Calculate ($\sin75^\circ=0.9659$). $\Delta=242(0.9659)=233.75\ \mathrm{ft}^2$

\Delta\approx233.75\,\mathrm{ft}^2

**Book answer.** A ≅ 233.75 sq units

### Q6

A garden is in the shape of an isosceles trapezoid. The lengths of the parallel sides of the garden are $30$ feet and $20$ feet, and the length of each of the other two sides is $10$ feet. If a base angle of the trapezoid measures $60^\circ$, find the exact area of the garden.

**Solution**


![Isosceles trapezoid with parallel sides 30 ft and 20 ft and legs 10 ft](images/unit-8-application-of-trigonometry-fig120.svg)

*The height h (accent) is found from the 60^\circ base angle. Figures are sketches and not drawn to scale.*


Given

- \text{parallel sides} = 30\,\mathrm{ft},\ 20\,\mathrm{ft}
- \text{legs} = 10\,\mathrm{ft}
- \text{base angle} = 60^\circ

To find

- \text{exact area}

1. Drop a perpendicular of height $h$ from a top corner to the long base. It forms a right triangle with the leg $10$ as hypotenuse and the $60^\circ$ base angle. $\sin60^\circ=\dfrac{h}{10}\;\Rightarrow\;h=10\cdot\dfrac{\sqrt3}{2}=5\sqrt3\ \mathrm{ft}$
2. Area of a trapezoid is half the sum of the parallel sides times the height. $\text{Area}=\tfrac12(30+20)(5\sqrt3)=25\times5\sqrt3=125\sqrt3\ \mathrm{ft}^2$
3. Decimal value, as a check: $125\times1.7321\approx216.5$.

\text{Area}=125\sqrt3\,\mathrm{ft}^2

**Book answer.** 125√3 sq units

### Q7

In triangle ABC, $\angle B=30^\circ$ and in triangle DEF, $\angle E=150^\circ$. Show that if $AB=DE$ and $BC=EF$, the areas of the two triangles are equal.

**Solution**


![Two triangles with angles 30 and 150 degrees and two equal sides](images/unit-8-application-of-trigonometry-fig121.svg)

*Triangles ABC and DEF with \angle B=30^\circ , \angle E=150^\circ , AB=DE and BC=EF . Figures are sketches and not drawn to scale.*


1. In each triangle two sides and the included angle are known, so use area $=\tfrac12$(side)(side)sin(included angle). For $\triangle ABC$ the included angle is $B$. $\text{Area}(ABC)=\tfrac12(AB)(BC)\sin30^\circ$
2. For $\triangle DEF$ the included angle is $E$. $\text{Area}(DEF)=\tfrac12(DE)(EF)\sin150^\circ$
3. Use the second-quadrant result $\sin(180^\circ-\theta)=\sin\theta$. $\sin150^\circ=\sin(180^\circ-30^\circ)=\sin30^\circ=\dfrac12$
4. Now put $DE=AB$ and $EF=BC$. $\text{Area}(DEF)=\tfrac12(AB)(BC)\sin30^\circ=\text{Area}(ABC)$

\text{Area}(ABC)=\text{Area}(DEF)

**Book answer.** Do yourself (a proof)

### Q8

Area of a triangular garden is $150\,m^2$. If two corner angles of a side measure $40^\circ$ and $65^\circ$, find the length of that side. Also find the third angle of garden.

**Solution**


![Triangular garden with angles 40 and 65 degrees at the ends of a side](images/unit-8-application-of-trigonometry-fig122.svg)

*The garden: the side a and the angle \alpha (accent) are wanted. Figures are sketches and not drawn to scale.*


Given

- \text{area} = 150\,\mathrm{m}^2
- \text{angles at the ends of the side} = 40^\circ,\ 65^\circ

To find

- \text{the side } a
- \text{the third angle } \alpha

1. The angles of a triangle add to $180^\circ$. Let the side $a$ have the angles $\beta=40^\circ$ and $\gamma=65^\circ$ at its ends. The third angle is opposite $a$. $\alpha=180^\circ-40^\circ-65^\circ=75^\circ$
2. One side and two angles: use the area formula $\Delta=\tfrac12a^2\dfrac{\sin\beta\sin\gamma}{\sin\alpha}$. $150=\tfrac12a^2\dfrac{\sin40^\circ\sin65^\circ}{\sin75^\circ}$
3. Solve for $a^2$ ($\sin40^\circ=0.6428$, $\sin65^\circ=0.9063$, $\sin75^\circ=0.9659$). $a^2=\dfrac{2(150)\sin75^\circ}{\sin40^\circ\sin65^\circ}=\dfrac{300(0.9659)}{(0.6428)(0.9063)}=497.4$
4. Square root. $a=\sqrt{497.4}\approx22.3\ \mathrm{m}$

a\approx22.3\,\mathrm{m},\ \alpha=75^\circ

**Book answer.** Length of side = 22.3 m, Third Angle = 75°

### Q9

An equilateral triangle is inscribed in a circle of radius $6\,cm$. Find the area of triangle.

**Solution**


![Equilateral triangle inscribed in a circle of radius 6 cm](images/unit-8-application-of-trigonometry-fig123.svg)

*The triangle ABC (accent) inscribed in the circle of radius 6 cm, divided into three triangles at the centre. Figures are sketches and not drawn to scale.*


Given

- \text{radius} = 6\,\mathrm{cm}

To find

- \text{area of the triangle}

1. Join the centre $O$ to the three vertices. This divides the equilateral triangle into three congruent triangles, each with two sides equal to the radius $6$. The angle at $O$ in each is $\dfrac{360^\circ}{3}=120^\circ$.
2. Area of one small triangle: two sides and the included angle. $\tfrac12(6)(6)\sin120^\circ=18\cdot\dfrac{\sqrt3}{2}=9\sqrt3$
3. The whole triangle is three of these. $\Delta=3\times9\sqrt3=27\sqrt3\ \mathrm{cm}^2$
4. Check with the circumradius formula: the side is $a=2R\sin60^\circ=6\sqrt3$ and $R=\dfrac{abc}{4\Delta}$ gives $\Delta=\dfrac{(6\sqrt3)^3}{4(6)}=\dfrac{648\sqrt3}{24}=27\sqrt3$.
5. As a decimal, $27\sqrt3\approx46.77\ \mathrm{cm}^2$.

\Delta=27\sqrt3\,\mathrm{cm}^2\approx46.77\,\mathrm{cm}^2

**Book answer.** 27√3 cm²

### Q10

Laiba wants to draw triangle ABC with $AB=15\,cm$, $BC=8\,cm$, and an area of $40\,cm^2$.

**Solution**


![Triangle ABC with AB 15 cm, BC 8 cm and angle B unknown](images/unit-8-application-of-trigonometry-fig124.svg)

*Triangle ABC with the included angle B (accent) unknown. Figures are sketches and not drawn to scale.*


**a. What must be the sine of $\angle B$?**

1. The sides $AB$ and $BC$ enclose $\angle B$, so the area is $\Delta=\tfrac12(AB)(BC)\sin B$. $40=\tfrac12(15)(8)\sin B=60\sin B$
2. Solve for $\sin B$. $\sin B=\dfrac{40}{60}=\dfrac23$

\sin B=\dfrac23

**b. Find the measure of $\angle B$.**

1. Use the inverse sine. $\angle B=\sin^{-1}\left(\dfrac23\right)\approx41.8^\circ$
2. Since the sine is also positive in the second quadrant, $180^\circ-41.8^\circ=138.2^\circ$ gives a second possible triangle with the same area (an obtuse $\angle B$). The book's answer is the acute angle.

\angle B\approx41.8^\circ

**Book answer.** (a) sin B = 2/3; (b) ∠B = 41.8°

### Q11

Let ABCD be a parallelogram with $AB=c$, $BC=a$, and $\angle B=\theta$.

**Solution**


![Parallelogram ABCD with sides c and a and angle theta at B](images/unit-8-application-of-trigonometry-fig125.svg)

*Parallelogram ABCD with AB=c , BC=a and \angle B=\theta . Figures are sketches and not drawn to scale.*


**a. Write a formula for the area of parallelogram in terms of $c$, $a$, and $\theta$.**

1. The diagonal $AC$ cuts the parallelogram into two congruent triangles $ABC$ and $CDA$. In $\triangle ABC$ the sides $AB=c$ and $BC=a$ enclose $\angle B=\theta$. $\text{Area}(ABC)=\tfrac12ac\sin\theta$
2. The parallelogram has twice this area. $\text{Area}=2\times\tfrac12ac\sin\theta=ac\sin\theta$

\text{Area}=ac\sin\theta

**b. For what value of $\theta$ does parallelogram have the greatest area?**

1. For fixed $a$ and $c$ the area $ac\sin\theta$ is largest when $\sin\theta$ is largest. The greatest value of a sine is $1$. $\sin\theta=1$
2. This happens for $0^\circ<\theta<180^\circ$ at $\theta=90^\circ$
3. Then the parallelogram is a rectangle and the area is $ac$.

\theta=90^\circ

**Book answer.** (a) Area = (ac) sin θ; (b) θ = 90°

## Exercise 8.5p. 186–187

Circles connected with triangles: the inradius $r=\dfrac\Delta S$, circumradius $R=\dfrac{abc}{4\Delta}$ and exradii $r_1=\dfrac{\Delta}{S-a}$, $r_2=\dfrac{\Delta}{S-b}$, $r_3=\dfrac{\Delta}{S-c}$, together with the half-angle formulae and $S(S-a)(S-b)(S-c)=\Delta^2$.

### Q1

Find $r$, $R$, $r_1$, $r_2$ and $r_3$ when

> **Remember**
> Facts from the notes, with
>
> S=\dfrac{a+b+c}{2}
>
> and
>
> \Delta=\sqrt{S(S-a)(S-b)(S-c)}
>
> : inradius
>
> r=\dfrac{\Delta}{S}
>
> , circumradius
>
> R=\dfrac{abc}{4\Delta}=\dfrac{a}{2\sin\alpha}
>
> , exradii
>
> r_1=\dfrac{\Delta}{S-a}
>
> ,
>
> r_2=\dfrac{\Delta}{S-b}
>
> ,
>
> r_3=\dfrac{\Delta}{S-c}
>
> . Half-angle formulae:
>
> \sin\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{bc}}
>
> ,
>
> \cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}
>
> ,
>
> \tan\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}
>
> (and the same for
>
> \beta
>
> ,
>
> \gamma
>
> ).
>

**Solution**

**(i) $a=10$, $b=13$, $c=17$**


![Triangle with incircle and circumcircle](images/unit-8-application-of-trigonometry-fig126.svg)

*The triangle with its incircle (accent, centre I) and circumcircle (muted, centre O).*


1. Semi-perimeter. $S=\dfrac{10+13+17}{2}=20$
2. Area by Heron's formula. $\Delta=\sqrt{S(S-a)(S-b)(S-c)}=\sqrt{(20)(10)(7)(3)}=\sqrt{42}=64.81$
3. Inradius $r=\dfrac\Delta S$. $r=\dfrac{64.81}{20}=3.24$
4. Circumradius $R=\dfrac{abc}{4\Delta}$. $R=\dfrac{(10)(13)(17)}{4(64.81)}=\dfrac{2210}{259.23}=8.53$
5. Exradii $r_1=\dfrac{\Delta}{S-a}$, $r_2=\dfrac{\Delta}{S-b}$, $r_3=\dfrac{\Delta}{S-c}$. $r_1=\dfrac{64.81}{10}=6.48,\quad r_2=\dfrac{64.81}{7}=9.26,\quad r_3=\dfrac{64.81}{3}=21.6$

r\approx3.24,\ R\approx8.53,\ r_1\approx6.48,\ r_2\approx9.26,\ r_3\approx21.6

**(ii) $a=22$, $b=24$, $c=30$**


![Triangle with incircle and circumcircle](images/unit-8-application-of-trigonometry-fig127.svg)

*The triangle with its incircle (accent, centre I) and circumcircle (muted, centre O).*


1. Semi-perimeter. $S=\dfrac{22+24+30}{2}=38$
2. Area by Heron's formula. $\Delta=\sqrt{S(S-a)(S-b)(S-c)}=\sqrt{(38)(16)(14)(8)}=\sqrt{68096}=260.95$
3. Inradius $r=\dfrac\Delta S$. $r=\dfrac{260.95}{38}=6.87$
4. Circumradius $R=\dfrac{abc}{4\Delta}$. $R=\dfrac{(22)(24)(30)}{4(260.95)}=\dfrac{15840}{1043.81}=15.18$
5. Exradii $r_1=\dfrac{\Delta}{S-a}$, $r_2=\dfrac{\Delta}{S-b}$, $r_3=\dfrac{\Delta}{S-c}$. $r_1=\dfrac{260.95}{16}=16.31,\quad r_2=\dfrac{260.95}{14}=18.64,\quad r_3=\dfrac{260.95}{8}=32.62$

r\approx6.87,\ R\approx15.18,\ r_1\approx16.31,\ r_2\approx18.64,\ r_3\approx32.62

**(iii) $a=3$, $b=4$, $c=5$**


![Triangle with incircle and circumcircle](images/unit-8-application-of-trigonometry-fig128.svg)

*The triangle with its incircle (accent, centre I) and circumcircle (muted, centre O).*


1. Semi-perimeter. $S=\dfrac{3+4+5}{2}=6$
2. Area by Heron's formula. $\Delta=\sqrt{S(S-a)(S-b)(S-c)}=\sqrt{(6)(3)(2)(1)}=\sqrt{36}=6$
3. Inradius $r=\dfrac\Delta S$. $r=\dfrac{6}{6}=1$
4. Circumradius $R=\dfrac{abc}{4\Delta}$. $R=\dfrac{(3)(4)(5)}{4(6)}=\dfrac{60}{24}=2.5$
5. Exradii $r_1=\dfrac{\Delta}{S-a}$, $r_2=\dfrac{\Delta}{S-b}$, $r_3=\dfrac{\Delta}{S-c}$. $r_1=\dfrac{6}{3}=2,\quad r_2=\dfrac{6}{2}=3,\quad r_3=\dfrac{6}{1}=6$
6. Check: $3^2+4^2=5^2$, so this is a right triangle. For a right triangle $R$ is half the hypotenuse, $R=\dfrac52=2.5$, which agrees.

r\approx1,\ R\approx2.5,\ r_1\approx2,\ r_2\approx3,\ r_3\approx6

**(iv) $a=50$, $b=60$, $c=70$**


![Triangle with incircle and circumcircle](images/unit-8-application-of-trigonometry-fig129.svg)

*The triangle with its incircle (accent, centre I) and circumcircle (muted, centre O).*


1. Semi-perimeter. $S=\dfrac{50+60+70}{2}=90$
2. Area by Heron's formula. $\Delta=\sqrt{S(S-a)(S-b)(S-c)}=\sqrt{(90)(40)(30)(20)}=\sqrt{216}=1469.69$
3. Inradius $r=\dfrac\Delta S$. $r=\dfrac{1469.69}{90}=16.33$
4. Circumradius $R=\dfrac{abc}{4\Delta}$. $R=\dfrac{(50)(60)(70)}{4(1469.69)}=\dfrac{210000}{5878.78}=35.72$
5. Exradii $r_1=\dfrac{\Delta}{S-a}$, $r_2=\dfrac{\Delta}{S-b}$, $r_3=\dfrac{\Delta}{S-c}$. $r_1=\dfrac{1469.69}{40}=36.74,\quad r_2=\dfrac{1469.69}{30}=48.99,\quad r_3=\dfrac{1469.69}{20}=73.48$

r\approx16.33,\ R\approx35.72,\ r_1\approx36.74,\ r_2\approx48.99,\ r_3\approx73.48

**Book answer.** (i) r≅3.24, R≅8.53, r₁≅6.48, r₂≅9.26, r₃≅21.6; (ii) r≅6.87, R≅15.18, r₁≅16.31, r₂≅18.64, r₃≅32.61; (iii) r=1, R=2.5, r₁=2, r₂=3, r₃=3; (iv) r≅16.33, R≅35.75, r₁≅36.74, r₂≅48.99, r₃≅73.48

**Note.** Parts (i) and (ii) agree with the key. In (iii) the key prints $r_3=3$, but $r_3=\dfrac{\Delta}{S-c}=\dfrac{6}{1}=6$ (and $\dfrac1{r_1}+\dfrac1{r_2}+\dfrac1{r_3}=\dfrac12+\dfrac13+\dfrac16=1=\dfrac S\Delta$ confirms it). In (iv) $R=\dfrac{210000}{4(1469.69)}=35.72$ (key $35.75$) and $r_3=73.48$ agrees.

### Q2

If ABC is an equilateral triangle, prove that:

Let each side be $a$, so $a=b=c$.

> **Remember**
> Facts from the notes, with
>
> S=\dfrac{a+b+c}{2}
>
> and
>
> \Delta=\sqrt{S(S-a)(S-b)(S-c)}
>
> : inradius
>
> r=\dfrac{\Delta}{S}
>
> , circumradius
>
> R=\dfrac{abc}{4\Delta}=\dfrac{a}{2\sin\alpha}
>
> , exradii
>
> r_1=\dfrac{\Delta}{S-a}
>
> ,
>
> r_2=\dfrac{\Delta}{S-b}
>
> ,
>
> r_3=\dfrac{\Delta}{S-c}
>
> . Half-angle formulae:
>
> \sin\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{bc}}
>
> ,
>
> \cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}
>
> ,
>
> \tan\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}
>
> (and the same for
>
> \beta
>
> ,
>
> \gamma
>
> ).
>

**Solution**

**(i) $r:R:r_1=1:2:3$**

1. For side $a$: $S=\dfrac{3a}{2}$, so $S-a=\dfrac a2$ for each side. $S=\dfrac{3a}2,\quad S-a=S-b=S-c=\dfrac a2$
2. Area (Heron). $\Delta=\sqrt{\dfrac{3a}2\cdot\dfrac a2\cdot\dfrac a2\cdot\dfrac a2}=\sqrt{\dfrac{3a^4}{16}}=\dfrac{\sqrt3}{4}a^2$
3. Inradius. $r=\dfrac\Delta S=\dfrac{\sqrt3a^2/4}{3a/2}=\dfrac{\sqrt3\,a}{6}$
4. Circumradius. $R=\dfrac{abc}{4\Delta}=\dfrac{a^3}{\sqrt3\,a^2}=\dfrac{a}{\sqrt3}=\dfrac{\sqrt3\,a}{3}$
5. Exradius. $r_1=\dfrac{\Delta}{S-a}=\dfrac{\sqrt3a^2/4}{a/2}=\dfrac{\sqrt3\,a}{2}$
6. Write the three with the common factor $\dfrac{\sqrt3\,a}{6}$. $r:R:r_1=\dfrac{\sqrt3a}{6}:\dfrac{2\sqrt3a}{6}:\dfrac{3\sqrt3a}{6}=1:2:3$

r:R:r_1=1:2:3

**(ii) $r_1:r_2:r_3=1:1:1$**

1. In an equilateral triangle $S-a=S-b=S-c=\dfrac a2$ and $\Delta=\dfrac{\sqrt3}4a^2$ (part (i)).
2. Each exradius has the same numerator and the same denominator. $r_1=\dfrac{\Delta}{S-a},\quad r_2=\dfrac{\Delta}{S-b},\quad r_3=\dfrac{\Delta}{S-c}\;\Rightarrow\;r_1=r_2=r_3=\dfrac{\sqrt3\,a}{2}$
3. Hence the ratio is $1:1:1$. $r_1:r_2:r_3=1:1:1$

r_1:r_2:r_3=1:1:1

**Book answer.** Proofs (no numerical answer in the key)

### Q3

Show that:

> **Remember**
> Facts from the notes, with
>
> S=\dfrac{a+b+c}{2}
>
> and
>
> \Delta=\sqrt{S(S-a)(S-b)(S-c)}
>
> : inradius
>
> r=\dfrac{\Delta}{S}
>
> , circumradius
>
> R=\dfrac{abc}{4\Delta}=\dfrac{a}{2\sin\alpha}
>
> , exradii
>
> r_1=\dfrac{\Delta}{S-a}
>
> ,
>
> r_2=\dfrac{\Delta}{S-b}
>
> ,
>
> r_3=\dfrac{\Delta}{S-c}
>
> . Half-angle formulae:
>
> \sin\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{bc}}
>
> ,
>
> \cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}
>
> ,
>
> \tan\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}
>
> (and the same for
>
> \beta
>
> ,
>
> \gamma
>
> ).
>

> **Tip**
> Two products that are used again and again:
>
> S(S-a)(S-b)(S-c)=\Delta^2
>
> , and
>
> (S-a)+(S-b)+(S-c)=S
>
> .
>

**Solution**

**(i) $\dfrac1{ab}+\dfrac1{bc}+\dfrac1{ca}=\dfrac{2S}{abc}=\dfrac1{2rR}$**

1. Take the common denominator $abc$ on the left side. $\dfrac1{ab}+\dfrac1{bc}+\dfrac1{ca}=\dfrac{c+a+b}{abc}$
2. Since $a+b+c=2S$, this is the first equality. $\dfrac{c+a+b}{abc}=\dfrac{2S}{abc}$
3. For the second equality find $2rR$ using $r=\dfrac\Delta S$ and $R=\dfrac{abc}{4\Delta}$. The $\Delta$ cancels. $2rR=2\cdot\dfrac{\Delta}{S}\cdot\dfrac{abc}{4\Delta}=\dfrac{abc}{2S}$
4. Take the reciprocal. $\dfrac{1}{2rR}=\dfrac{2S}{abc}$
5. The two results are equal, so all three expressions are equal. $\dfrac1{ab}+\dfrac1{bc}+\dfrac1{ca}=\dfrac{2S}{abc}=\dfrac1{2rR}$

\text{Proved}

**(ii) $\dfrac1{r_1}+\dfrac1{r_2}+\dfrac1{r_3}=\dfrac S\Delta$**

1. Use $r_1=\dfrac\Delta{S-a}$ so that $\dfrac1{r_1}=\dfrac{S-a}\Delta$, and similarly for the others. $\dfrac1{r_1}+\dfrac1{r_2}+\dfrac1{r_3}=\dfrac{(S-a)+(S-b)+(S-c)}{\Delta}$
2. The numerator is $3S-(a+b+c)=3S-2S=S$. $=\dfrac{3S-2S}{\Delta}=\dfrac S\Delta$

\text{Proved}

**(iii) $r_1r_2+r_2r_3+r_1r_3=S^2$**

1. Write each exradius with $\Delta$ and put $x=S-a$, $y=S-b$, $z=S-c$, so $x+y+z=S$ and $S\,xyz=\Delta^2$. $r_1r_2+r_2r_3+r_1r_3=\Delta^2\left(\dfrac1{xy}+\dfrac1{yz}+\dfrac1{xz}\right)$
2. Common denominator $xyz$. $=\Delta^2\cdot\dfrac{z+x+y}{xyz}=\Delta^2\cdot\dfrac{S}{xyz}$
3. Replace $xyz$ by $\dfrac{\Delta^2}{S}$. $=\Delta^2\cdot S\cdot\dfrac{S}{\Delta^2}=S^2$

\text{Proved}

**(iv) $r_1+r_2+r_3-r=4R$**

1. With $x=S-a$, $y=S-b$, $z=S-c$ (so $x+y+z=S$, $xyz=\dfrac{\Delta^2}{S}$), write the left side with $\Delta$. $r_1+r_2+r_3-r=\Delta\left(\dfrac1x+\dfrac1y+\dfrac1z-\dfrac1S\right)=\Delta\left(\dfrac{xy+yz+zx}{xyz}-\dfrac1S\right)$
2. Put $xyz=\dfrac{\Delta^2}{S}$ in the first fraction. $=\Delta\left(\dfrac{S(xy+yz+zx)}{\Delta^2}-\dfrac1S\right)=\dfrac{S(xy+yz+zx)}{\Delta}-\dfrac{\Delta}{S}$
3. In the second term use $\dfrac\Delta S=\dfrac{\Delta^2}{S\Delta}=\dfrac{xyz}{\Delta}$. $=\dfrac{S(xy+yz+zx)-xyz}{\Delta}$
4. Since $S=x+y+z$, the numerator is $(x+y+z)(xy+yz+zx)-xyz$, which expands and factorises as $(x+y)(y+z)(z+x)$. $(x+y+z)(xy+yz+zx)-xyz=(x+y)(y+z)(z+x)$
5. Now $x+y=(S-a)+(S-b)=c$, $y+z=a$ and $z+x=b$. $r_1+r_2+r_3-r=\dfrac{abc}{\Delta}$
6. Finally $R=\dfrac{abc}{4\Delta}$, so $\dfrac{abc}{\Delta}=4R$. $r_1+r_2+r_3-r=4R$

\text{Proved}

**(v) $\sqrt{rr_1r_2r_3}=\Delta$**

1. Multiply the four radii. Each has $\Delta$ on top. $rr_1r_2r_3=\dfrac{\Delta}{S}\cdot\dfrac{\Delta}{S-a}\cdot\dfrac{\Delta}{S-b}\cdot\dfrac{\Delta}{S-c}=\dfrac{\Delta^4}{S(S-a)(S-b)(S-c)}$
2. Use $S(S-a)(S-b)(S-c)=\Delta^2$. $rr_1r_2r_3=\dfrac{\Delta^4}{\Delta^2}=\Delta^2$
3. Take the square root. $\sqrt{rr_1r_2r_3}=\Delta$

\text{Proved}

**(vi) $r_1r_2r_3=rS^2$**

1. Multiply the three exradii. $r_1r_2r_3=\dfrac{\Delta^3}{(S-a)(S-b)(S-c)}$
2. Use $(S-a)(S-b)(S-c)=\dfrac{\Delta^2}{S}$. $r_1r_2r_3=\dfrac{\Delta^3\,S}{\Delta^2}=\Delta S$
3. Now $r=\dfrac\Delta S$ gives $\Delta=rS$. $r_1r_2r_3=(rS)S=rS^2$

\text{Proved}

**Book answer.** Proofs (no numerical answer in the key)

### Q4

Show that: $(\sin\alpha+\sin\beta+\sin\gamma)=\dfrac SR$

**Solution**

1. From $R=\dfrac{a}{2\sin\alpha}$ (and the same for the other angles) write each sine in terms of the side and $R$. $\sin\alpha=\dfrac a{2R},\quad\sin\beta=\dfrac b{2R},\quad\sin\gamma=\dfrac c{2R}$
2. Add the three sines. $\sin\alpha+\sin\beta+\sin\gamma=\dfrac{a+b+c}{2R}$
3. Use $a+b+c=2S$. $=\dfrac{2S}{2R}=\dfrac SR$

\sin\alpha+\sin\beta+\sin\gamma=\dfrac SR

**Book answer.** Proof (no numerical answer in the key)

### Q5

Prove that: $(r_1+r_2)\tan\dfrac\gamma2=(r_3-r)\cot\dfrac\gamma2=c$

> **Remember**
> Facts from the notes, with
>
> S=\dfrac{a+b+c}{2}
>
> and
>
> \Delta=\sqrt{S(S-a)(S-b)(S-c)}
>
> : inradius
>
> r=\dfrac{\Delta}{S}
>
> , circumradius
>
> R=\dfrac{abc}{4\Delta}=\dfrac{a}{2\sin\alpha}
>
> , exradii
>
> r_1=\dfrac{\Delta}{S-a}
>
> ,
>
> r_2=\dfrac{\Delta}{S-b}
>
> ,
>
> r_3=\dfrac{\Delta}{S-c}
>
> . Half-angle formulae:
>
> \sin\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{bc}}
>
> ,
>
> \cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}
>
> ,
>
> \tan\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}
>
> (and the same for
>
> \beta
>
> ,
>
> \gamma
>
> ).
>

**Solution**

1. Put $x=S-a$, $y=S-b$, $z=S-c$. The half-angle formula for the tangent gives $\tan\dfrac\gamma2$ in a form that contains $\Delta$. $\tan\dfrac\gamma2=\sqrt{\dfrac{(S-a)(S-b)}{S(S-c)}}=\dfrac{\sqrt{S(S-a)(S-b)(S-c)}}{S(S-c)}=\dfrac{\Delta}{S(S-c)}$
2. Then $\cot\dfrac\gamma2$ is the reciprocal. $\cot\dfrac\gamma2=\dfrac{S(S-c)}{\Delta}$
3. First expression: add $r_1$ and $r_2$ over a common denominator. $r_1+r_2=\Delta\left(\dfrac1{S-a}+\dfrac1{S-b}\right)=\Delta\cdot\dfrac{2S-a-b}{(S-a)(S-b)}=\dfrac{\Delta\,c}{(S-a)(S-b)}$
4. Multiply by $\tan\dfrac\gamma2$. $(r_1+r_2)\tan\dfrac\gamma2=\dfrac{\Delta\,c}{(S-a)(S-b)}\cdot\dfrac{\Delta}{S(S-c)}=\dfrac{\Delta^2c}{S(S-a)(S-b)(S-c)}=\dfrac{\Delta^2c}{\Delta^2}=c$
5. Second expression: $r_3-r$ over a common denominator. $r_3-r=\Delta\left(\dfrac1{S-c}-\dfrac1S\right)=\Delta\cdot\dfrac{S-(S-c)}{S(S-c)}=\dfrac{\Delta\,c}{S(S-c)}$
6. Multiply by $\cot\dfrac\gamma2$. $(r_3-r)\cot\dfrac\gamma2=\dfrac{\Delta\,c}{S(S-c)}\cdot\dfrac{S(S-c)}{\Delta}=c$
7. Both expressions equal $c$. $(r_1+r_2)\tan\dfrac\gamma2=(r_3-r)\cot\dfrac\gamma2=c$

(r_1+r_2)\tan\dfrac\gamma2=(r_3-r)\cot\dfrac\gamma2=c

**Book answer.** Proof (no numerical answer in the key)

### Q6

Show that:

> **Remember**
> Facts from the notes, with
>
> S=\dfrac{a+b+c}{2}
>
> and
>
> \Delta=\sqrt{S(S-a)(S-b)(S-c)}
>
> : inradius
>
> r=\dfrac{\Delta}{S}
>
> , circumradius
>
> R=\dfrac{abc}{4\Delta}=\dfrac{a}{2\sin\alpha}
>
> , exradii
>
> r_1=\dfrac{\Delta}{S-a}
>
> ,
>
> r_2=\dfrac{\Delta}{S-b}
>
> ,
>
> r_3=\dfrac{\Delta}{S-c}
>
> . Half-angle formulae:
>
> \sin\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{bc}}
>
> ,
>
> \cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}
>
> ,
>
> \tan\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}
>
> (and the same for
>
> \beta
>
> ,
>
> \gamma
>
> ).
>

> **Tip**
> Two products that are used again and again:
>
> S(S-a)(S-b)(S-c)=\Delta^2
>
> , and
>
> (S-a)+(S-b)+(S-c)=S
>
> .
>

**Solution**

**(i) $4rR\cos\dfrac\alpha2\cos\dfrac\beta2\cos\dfrac\gamma2=r^2\cot\dfrac\alpha2\cot\dfrac\beta2\cot\dfrac\gamma2=\Delta$**

1. Multiply the three cosine half-angle formulae. $\cos\dfrac\alpha2\cos\dfrac\beta2\cos\dfrac\gamma2=\sqrt{\dfrac{S(S-a)}{bc}\cdot\dfrac{S(S-b)}{ac}\cdot\dfrac{S(S-c)}{ab}}=\dfrac{S\sqrt{S(S-a)(S-b)(S-c)}}{abc}=\dfrac{S\Delta}{abc}$
2. First expression, using $r=\dfrac\Delta S$ and $R=\dfrac{abc}{4\Delta}$, so $4rR=4\cdot\dfrac\Delta S\cdot\dfrac{abc}{4\Delta}=\dfrac{abc}{S}$. $4rR\cos\dfrac\alpha2\cos\dfrac\beta2\cos\dfrac\gamma2=\dfrac{abc}{S}\cdot\dfrac{S\Delta}{abc}=\Delta$
3. Second expression: $\cot\dfrac\alpha2=\dfrac1{\tan(\alpha/2)}=\dfrac{S-a}{r}$, because $\tan\dfrac\alpha2=\dfrac{r}{S-a}$ (from $\tan\dfrac\alpha2=\dfrac{\Delta}{S(S-a)}$ and $\Delta=rS$). $\cot\dfrac\alpha2\cot\dfrac\beta2\cot\dfrac\gamma2=\dfrac{(S-a)(S-b)(S-c)}{r^3}$
4. Multiply by $r^2$ and use $(S-a)(S-b)(S-c)=\dfrac{\Delta^2}{S}$ and $r=\dfrac\Delta S$. $r^2\cot\dfrac\alpha2\cot\dfrac\beta2\cot\dfrac\gamma2=\dfrac{(S-a)(S-b)(S-c)}{r}=\dfrac{\Delta^2/S}{\Delta/S}=\Delta$
5. All three expressions are equal to $\Delta$. $4rR\cos\dfrac\alpha2\cos\dfrac\beta2\cos\dfrac\gamma2=r^2\cot\dfrac\alpha2\cot\dfrac\beta2\cot\dfrac\gamma2=\Delta$

\text{Proved}

**(ii) $r=4R\sin\dfrac\alpha2\sin\dfrac\beta2\sin\dfrac\gamma2=S\tan\dfrac\alpha2\tan\dfrac\beta2\tan\dfrac\gamma2$**

1. Multiply the three sine half-angle formulae. $\sin\dfrac\alpha2\sin\dfrac\beta2\sin\dfrac\gamma2=\sqrt{\dfrac{(S-b)(S-c)}{bc}\cdot\dfrac{(S-a)(S-c)}{ac}\cdot\dfrac{(S-a)(S-b)}{ab}}=\dfrac{(S-a)(S-b)(S-c)}{abc}$
2. Multiply by $4R=\dfrac{abc}{\Delta}$. $4R\sin\dfrac\alpha2\sin\dfrac\beta2\sin\dfrac\gamma2=\dfrac{abc}{\Delta}\cdot\dfrac{(S-a)(S-b)(S-c)}{abc}=\dfrac{(S-a)(S-b)(S-c)}{\Delta}$
3. Use $(S-a)(S-b)(S-c)=\dfrac{\Delta^2}{S}$. $=\dfrac{\Delta^2}{S\Delta}=\dfrac\Delta S=r$
4. Now the tangent product. $\tan\dfrac\alpha2\tan\dfrac\beta2\tan\dfrac\gamma2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}\cdot\dfrac{(S-a)(S-c)}{S(S-b)}\cdot\dfrac{(S-a)(S-b)}{S(S-c)}}=\sqrt{\dfrac{(S-a)(S-b)(S-c)}{S^3}}$
5. Multiply by $S$: the square root becomes $\dfrac{\Delta}{S}$. $S\tan\dfrac\alpha2\tan\dfrac\beta2\tan\dfrac\gamma2=S\sqrt{\dfrac{S(S-a)(S-b)(S-c)}{S^4}}=S\cdot\dfrac{\Delta}{S^2}=\dfrac\Delta S=r$
6. Both expressions equal $r$. $r=4R\sin\dfrac\alpha2\sin\dfrac\beta2\sin\dfrac\gamma2=S\tan\dfrac\alpha2\tan\dfrac\beta2\tan\dfrac\gamma2$

\text{Proved}

**(iii) $r=a\sin\dfrac\beta2\sin\dfrac\gamma2\sec\dfrac\alpha2=b\sin\dfrac\alpha2\sin\dfrac\gamma2\sec\dfrac\beta2=c\sin\dfrac\alpha2\sin\dfrac\beta2\sec\dfrac\gamma2$**

1. Start with the first expression. Write $\sec\dfrac\alpha2=\dfrac1{\cos(\alpha/2)}$ and use the half-angle formulae. $a\sin\dfrac\beta2\sin\dfrac\gamma2\sec\dfrac\alpha2=a\cdot\sqrt{\dfrac{(S-a)(S-c)}{ac}}\cdot\sqrt{\dfrac{(S-a)(S-b)}{ab}}\cdot\sqrt{\dfrac{bc}{S(S-a)}}$
2. Combine under one root. The letters $b$ and $c$ cancel, and $(S-a)^2$ leaves the root as $(S-a)$. $=a\sqrt{\dfrac{(S-a)^2(S-b)(S-c)\,bc}{a^2bc\,S(S-a)}}=a\cdot\dfrac1a\sqrt{\dfrac{(S-a)(S-b)(S-c)}{S}}$
3. Multiply top and bottom by $S$ under the root to see $\Delta$. $=\sqrt{\dfrac{S(S-a)(S-b)(S-c)}{S^2}}=\dfrac{\Delta}{S}=r$
4. The other two expressions are obtained in exactly the same way by rotating the letters ($a\to b\to c\to a$ and $\alpha\to\beta\to\gamma\to\alpha$); each also reduces to $\dfrac\Delta S$. $r=b\sin\dfrac\alpha2\sin\dfrac\gamma2\sec\dfrac\beta2=c\sin\dfrac\alpha2\sin\dfrac\beta2\sec\dfrac\gamma2$

\text{Proved}

**Book answer.** Proofs (no numerical answer in the key)

### Q7

Prove that:

> **Remember**
> Facts from the notes, with
>
> S=\dfrac{a+b+c}{2}
>
> and
>
> \Delta=\sqrt{S(S-a)(S-b)(S-c)}
>
> : inradius
>
> r=\dfrac{\Delta}{S}
>
> , circumradius
>
> R=\dfrac{abc}{4\Delta}=\dfrac{a}{2\sin\alpha}
>
> , exradii
>
> r_1=\dfrac{\Delta}{S-a}
>
> ,
>
> r_2=\dfrac{\Delta}{S-b}
>
> ,
>
> r_3=\dfrac{\Delta}{S-c}
>
> . Half-angle formulae:
>
> \sin\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{bc}}
>
> ,
>
> \cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}
>
> ,
>
> \tan\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}
>
> (and the same for
>
> \beta
>
> ,
>
> \gamma
>
> ).
>

**Solution**

**(i) $4R\sin\dfrac\alpha2\cos\dfrac\beta2\cos\dfrac\gamma2=r_1$**

1. Use the half-angle formulae for $\sin\dfrac\alpha2$, $\cos\dfrac\beta2$ and $\cos\dfrac\gamma2$ and multiply. $\sqrt{\dfrac{(S-b)(S-c)}{bc}\cdot\dfrac{S(S-b)}{ac}\cdot\dfrac{S(S-c)}{ab}}=\dfrac{S(S-b)(S-c)}{abc}$
2. Multiply by $4R=\dfrac{abc}{\Delta}$. $4R\sin\dfrac\alpha2\cos\dfrac\beta2\cos\dfrac\gamma2=\dfrac{abc}{\Delta}\cdot\dfrac{S(S-b)(S-c)}{abc}=\dfrac{S(S-b)(S-c)}{\Delta}$
3. Since $S(S-a)(S-b)(S-c)=\Delta^2$, it follows that $S(S-b)(S-c)=\dfrac{\Delta^2}{S-a}$. $=\dfrac{\Delta^2}{(S-a)\Delta}=\dfrac{\Delta}{S-a}=r_1$

\text{Proved}

**(ii) $4R\cos\dfrac\alpha2\sin\dfrac\beta2\cos\dfrac\gamma2=r_2$**

1. Use the formulae for $\cos\dfrac\alpha2$, $\sin\dfrac\beta2$ and $\cos\dfrac\gamma2$ and multiply. $\sqrt{\dfrac{S(S-a)}{bc}\cdot\dfrac{(S-a)(S-c)}{ac}\cdot\dfrac{S(S-c)}{ab}}=\dfrac{S(S-a)(S-c)}{abc}$
2. Multiply by $4R=\dfrac{abc}{\Delta}$. $4R\cos\dfrac\alpha2\sin\dfrac\beta2\cos\dfrac\gamma2=\dfrac{S(S-a)(S-c)}{\Delta}$
3. Use $S(S-a)(S-c)=\dfrac{\Delta^2}{S-b}$. $=\dfrac{\Delta^2}{(S-b)\Delta}=\dfrac{\Delta}{S-b}=r_2$

\text{Proved}

**Book answer.** Proofs (no numerical answer in the key)

### Q8

Prove that:

> **Remember**
> Facts from the notes, with
>
> S=\dfrac{a+b+c}{2}
>
> and
>
> \Delta=\sqrt{S(S-a)(S-b)(S-c)}
>
> : inradius
>
> r=\dfrac{\Delta}{S}
>
> , circumradius
>
> R=\dfrac{abc}{4\Delta}=\dfrac{a}{2\sin\alpha}
>
> , exradii
>
> r_1=\dfrac{\Delta}{S-a}
>
> ,
>
> r_2=\dfrac{\Delta}{S-b}
>
> ,
>
> r_3=\dfrac{\Delta}{S-c}
>
> . Half-angle formulae:
>
> \sin\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{bc}}
>
> ,
>
> \cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}
>
> ,
>
> \tan\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}
>
> (and the same for
>
> \beta
>
> ,
>
> \gamma
>
> ).
>

**Solution**

**(i) $r_1=S\tan\dfrac{\alpha}2$**

1. Start from the right side and use the half-angle formula for the tangent. $S\tan\dfrac{\alpha}2=S\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}$
2. Take $S$ inside the root (as $S^2$) and cancel one $S$. $=\sqrt{\dfrac{S^2(S-b)(S-c)}{S(S-a)}}=\sqrt{\dfrac{S(S-b)(S-c)}{S-a}}$
3. Multiply top and bottom of the fraction by $(S-a)$ so that $\Delta^2=S(S-a)(S-b)(S-c)$ appears. $=\sqrt{\dfrac{S(S-a)(S-b)(S-c)}{(S-a)^2}}=\dfrac{\Delta}{S-a}=r_1$

\text{Proved}

**(ii) $r_2=S\tan\dfrac{\beta}2$**

1. Start from the right side and use the half-angle formula for the tangent. $S\tan\dfrac{\beta}2=S\sqrt{\dfrac{(S-a)(S-c)}{S(S-b)}}$
2. Take $S$ inside the root (as $S^2$) and cancel one $S$. $=\sqrt{\dfrac{S^2(S-a)(S-c)}{S(S-b)}}=\sqrt{\dfrac{S(S-a)(S-c)}{S-b}}$
3. Multiply top and bottom of the fraction by $(S-b)$ so that $\Delta^2=S(S-a)(S-b)(S-c)$ appears. $=\sqrt{\dfrac{S(S-b)(S-a)(S-c)}{(S-b)^2}}=\dfrac{\Delta}{S-b}=r_2$

\text{Proved}

**(iii) $r_3=S\tan\dfrac{\gamma}2$**

1. Start from the right side and use the half-angle formula for the tangent. $S\tan\dfrac{\gamma}2=S\sqrt{\dfrac{(S-a)(S-b)}{S(S-c)}}$
2. Take $S$ inside the root (as $S^2$) and cancel one $S$. $=\sqrt{\dfrac{S^2(S-a)(S-b)}{S(S-c)}}=\sqrt{\dfrac{S(S-a)(S-b)}{S-c}}$
3. Multiply top and bottom of the fraction by $(S-c)$ so that $\Delta^2=S(S-a)(S-b)(S-c)$ appears. $=\sqrt{\dfrac{S(S-c)(S-a)(S-b)}{(S-c)^2}}=\dfrac{\Delta}{S-c}=r_3$

\text{Proved}

**Book answer.** Proofs (no numerical answer in the key)

### Q9

Prove that:

> **Remember**
> Facts from the notes, with
>
> S=\dfrac{a+b+c}{2}
>
> and
>
> \Delta=\sqrt{S(S-a)(S-b)(S-c)}
>
> : inradius
>
> r=\dfrac{\Delta}{S}
>
> , circumradius
>
> R=\dfrac{abc}{4\Delta}=\dfrac{a}{2\sin\alpha}
>
> , exradii
>
> r_1=\dfrac{\Delta}{S-a}
>
> ,
>
> r_2=\dfrac{\Delta}{S-b}
>
> ,
>
> r_3=\dfrac{\Delta}{S-c}
>
> . Half-angle formulae:
>
> \sin\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{bc}}
>
> ,
>
> \cos\dfrac\alpha2=\sqrt{\dfrac{S(S-a)}{bc}}
>
> ,
>
> \tan\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}
>
> (and the same for
>
> \beta
>
> ,
>
> \gamma
>
> ).
>

**Solution**

**(i) $r=(S-a)\tan\dfrac\alpha2=(S-b)\tan\dfrac\beta2=(S-c)\tan\dfrac\gamma2$**

1. Start with the first expression and use $\tan\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}$. Take $(S-a)$ inside the root as $(S-a)^2$. $(S-a)\tan\dfrac\alpha2=\sqrt{\dfrac{(S-a)^2(S-b)(S-c)}{S(S-a)}}=\sqrt{\dfrac{(S-a)(S-b)(S-c)}{S}}$
2. Multiply top and bottom under the root by $S$ to get $\Delta$. $=\sqrt{\dfrac{S(S-a)(S-b)(S-c)}{S^2}}=\dfrac\Delta S=r$
3. The same steps with the letters rotated give the other two. $(S-b)\tan\dfrac\beta2=\dfrac\Delta S=r,\qquad(S-c)\tan\dfrac\gamma2=\dfrac\Delta S=r$
4. All three expressions equal $r$. $r=(S-a)\tan\dfrac\alpha2=(S-b)\tan\dfrac\beta2=(S-c)\tan\dfrac\gamma2$

\text{Proved}

**Book answer.** Proof (no numerical answer in the key)

**Note.** The book prints the last term as $(S-a)\tan\dfrac\gamma2$. This is a misprint: the factor must be $(S-c)$, because $\tan\dfrac\gamma2=\sqrt{\dfrac{(S-a)(S-b)}{S(S-c)}}$. The proof above proves the corrected statement.

### Q10

Find the radius of in-circle and circum-circle of a triangle having sides: $7\,cm$, $12\,cm$ and $15\,cm$.

**Solution**


![Triangle 7, 12, 15 with incircle and circumcircle](images/unit-8-application-of-trigonometry-fig130.svg)

*The triangle with its incircle (accent) and circumcircle (muted). Figures are sketches and not drawn to scale.*


Given

- a,\ b,\ c = 7,\ 12,\ 15\ \mathrm{cm}

To find

- r
- R

1. Semi-perimeter. $S=\dfrac{7+12+15}{2}=17$
2. Area (Heron). $\Delta=\sqrt{17(17-7)(17-12)(17-15)}=\sqrt{17\cdot10\cdot5\cdot2}=\sqrt{1700}=41.23\ \mathrm{cm}^2$
3. Inradius. $r=\dfrac\Delta S=\dfrac{41.23}{17}=2.43\ \mathrm{cm}$
4. Circumradius. $R=\dfrac{abc}{4\Delta}=\dfrac{7\times12\times15}{4(41.23)}=\dfrac{1260}{164.92}=7.64\ \mathrm{cm}$

r\approx2.43\,\mathrm{cm},\ R\approx7.64\,\mathrm{cm}

**Book answer.** r ≅ 2.43 cm, R ≅ 7.64 cm

### Q11

The measures of sides of a triangle are $5\,cm$, $9\,cm$, $10\,cm$. Find the circumference of ex-circle:

**Solution**

Given

- a,\ b,\ c = 5,\ 9,\ 10\ \mathrm{cm}

To find

- \text{circumference of the ex-circle opposite the smallest side}
- \text{circumference of the ex-circle opposite the largest side}

1. Semi-perimeter. $S=\dfrac{5+9+10}{2}=12$
2. Area (Heron). $\Delta=\sqrt{12(12-5)(12-9)(12-10)}=\sqrt{12\cdot7\cdot3\cdot2}=\sqrt{504}=22.45\ \mathrm{cm}^2$
3. The circumference of a circle of radius $\rho$ is $2\pi\rho$, so first find the required exradii.

**(i) opposite to smaller side**


![Triangle with the ex-circle opposite the side of length 5](images/unit-8-application-of-trigonometry-fig131.svg)

*The ex-circle (accent) opposite the smallest side a=5 , with centre I_1 . Figures are sketches and not drawn to scale.*


1. The smaller side is $a=5$, so use $r_1=\dfrac{\Delta}{S-a}$. $r_1=\dfrac{22.45}{12-5}=\dfrac{22.45}{7}=3.21\ \mathrm{cm}$
2. Circumference. $2\pi r_1=2\pi(3.21)=20.15\ \mathrm{cm}$

2\pi r_1\approx20.15\,\mathrm{cm}

**(ii) opposite to larger side**


![Triangle with the ex-circle opposite the side of length 10](images/unit-8-application-of-trigonometry-fig132.svg)

*The ex-circle (accent) opposite the largest side c=10 , with centre I_3 . Figures are sketches and not drawn to scale.*


1. The larger side is $c=10$, so use $r_3=\dfrac{\Delta}{S-c}$. $r_3=\dfrac{22.45}{12-10}=\dfrac{22.45}{2}=11.22\ \mathrm{cm}$
2. Circumference. $2\pi r_3=2\pi(11.22)=70.53\ \mathrm{cm}$

2\pi r_3\approx70.53\,\mathrm{cm}

**Book answer.** (i) 2πr₁ ≅ 20.16 cm; (ii) 2πr₃ ≅ 70.56 cm

**Note.** Using $\Delta=\sqrt{504}=22.450$ the circumferences are $20.15$ and $70.53$; the key's $20.16$ and $70.56$ come from rounding $\Delta$ to $22.45$ and $\pi$ to $3.14$.

### Q12

Find the area and circumference of in-circle of a triangle having sides: $2.5\,cm$, $7.3\,cm$ and $6.2\,cm$.

**Solution**


![Triangle 2.5, 7.3, 6.2 with its incircle](images/unit-8-application-of-trigonometry-fig133.svg)

*The triangle with its incircle (accent), centre I. Figures are sketches and not drawn to scale.*


Given

- a,\ b,\ c = 2.5,\ 7.3,\ 6.2\ \mathrm{cm}

To find

- \text{area of the incircle}
- \text{circumference of the incircle}

1. Semi-perimeter. $S=\dfrac{2.5+7.3+6.2}{2}=8$
2. Area of the triangle (Heron). $\Delta=\sqrt{8(8-2.5)(8-7.3)(8-6.2)}=\sqrt{8(5.5)(0.7)(1.8)}=\sqrt{55.44}=7.446\ \mathrm{cm}^2$
3. Inradius. $r=\dfrac\Delta S=\dfrac{7.446}{8}=0.9307\ \mathrm{cm}$
4. Area of the incircle. $\pi r^2=\pi(0.9307)^2=2.72\ \mathrm{cm}^2$
5. Circumference of the incircle. $2\pi r=2\pi(0.9307)=5.85\ \mathrm{cm}$

\text{area}\approx2.72\,\mathrm{cm}^2,\ \text{circumference}\approx5.85\,\mathrm{cm}

**Book answer.** A ≅ 2.72 cm², C ≅ 5.85 cm

## Exercise 8.6p. 190–192

Trigonometry in three dimensions: break the solid into right-angled (or general) triangles in its faces and cross-sections, then use Pythagoras, the ratios, the sine rule and the cosine rule one triangle at a time.

### Q1

In the figure, ABCDEFGH is a cuboid. Calculate CF.

> **Tip**
> 3-D method (book, p. 188): Step 1, find a missing side or angle in one triangle; Step 2, sketch and label the second triangle using that result; Step 3, calculate the final side or angle. Pythagoras and the ratios work in a right-angled triangle; the sine rule and cosine rule work in any triangle.
>

**Solution**


![Cuboid ABCDEFGH with DC 24 cm, CG 8 cm and angle FHG 30 degrees](images/unit-8-application-of-trigonometry-fig134.svg)

*The cuboid with the diagonal HF of the back face and the required diagonal CF of the right face (accent). Figures are sketches and not drawn to scale.*


Given

- DC = 24\,\mathrm{cm}
- CG = 8\,\mathrm{cm}
- \angle FHG = 30^\circ

To find

- CF

1. Step 1: the back face $EFGH$ is a rectangle, so $HG=DC=24$ (opposite edges of a cuboid are equal) and $\angle HGF=90^\circ$. In the right triangle $HGF$ the height $GF$ is opposite the $30^\circ$ angle. $\tan30^\circ=\dfrac{GF}{HG}\;\Rightarrow\;GF=24\tan30^\circ=\dfrac{24}{\sqrt3}=8\sqrt3\approx13.86\ \mathrm{cm}$
2. Step 2: the right face $BCGF$ is a rectangle, so $\triangle CGF$ has a right angle at $G$ with $CG=8$ and $GF=8\sqrt3$.
3. Step 3: Pythagoras for the diagonal $CF$. $CF^2=CG^2+GF^2=8^2+(8\sqrt3)^2=64+192=256$
4. Square root. $CF=\sqrt{256}=16\ \mathrm{cm}$

CF=16\,\mathrm{cm}

**Book answer.** 16 cm

### Q2

Find the angle ACF in the given cuboid in the following figure.

> **Tip**
> 3-D method (book, p. 188): Step 1, find a missing side or angle in one triangle; Step 2, sketch and label the second triangle using that result; Step 3, calculate the final side or angle. Pythagoras and the ratios work in a right-angled triangle; the sine rule and cosine rule work in any triangle.
>

**Solution**


![Cuboid with DC 12 cm, CG 10 cm and AD 9 cm and the triangle ACF](images/unit-8-application-of-trigonometry-fig135.svg)

*The three face diagonals AC , CF and AF form \triangle ACF ; \theta=\angle ACF (accent). Figures are sketches and not drawn to scale.*


Given

- AD = 9\,\mathrm{cm}
- DC = 12\,\mathrm{cm}
- CG = 10\,\mathrm{cm}

To find

- \angle ACF

1. Every edge meets its neighbours at a right angle, so each side of $\triangle ACF$ is the diagonal of a rectangular face. Diagonal $AC$ of the front face $ABCD$. $AC=\sqrt{DC^2+AD^2}=\sqrt{12^2+9^2}=\sqrt{225}=15$
2. Diagonal $CF$ of the right face $BCGF$ (edges $CG=10$ and $GF=AD=9$). $CF=\sqrt{CG^2+GF^2}=\sqrt{10^2+9^2}=\sqrt{181}\approx13.45$
3. Diagonal $AF$ of the top face $ABFE$ (edges $AB=DC=12$ and $BF=CG=10$). $AF=\sqrt{AB^2+BF^2}=\sqrt{12^2+10^2}=\sqrt{244}\approx15.62$
4. All three sides of $\triangle ACF$ are known, so use the law of cosines for the angle at $C$, opposite $AF$. $\cos\angle ACF=\dfrac{AC^2+CF^2-AF^2}{2(AC)(CF)}=\dfrac{225+181-244}{2(15)(13.45)}=\dfrac{162}{403.6}=0.4014$
5. Inverse cosine. $\angle ACF=\cos^{-1}(0.4014)\approx66.3^\circ$

\angle ACF\approx66.3^\circ

**Book answer.** 78.86°

**Note.** The key's $78.86^\circ$ is obtained only if $AF$ is taken as the space diagonal $\sqrt{12^2+10^2+9^2}=\sqrt{325}$. But $A$ and $F$ are at the same height, so $AF$ is a diagonal of the top face, $\sqrt{244}$, and the angle is $66.3^\circ$. Check by vectors: $\cos\angle ACF=\dfrac{81}{15\sqrt{181}}=0.4014$.

### Q3

In the figure, perimeter of square based pyramid is $36\,cm$. Find the length of diagonal of the base and height of the pyramid.

> **Tip**
> 3-D method (book, p. 188): Step 1, find a missing side or angle in one triangle; Step 2, sketch and label the second triangle using that result; Step 3, calculate the final side or angle. Pythagoras and the ratios work in a right-angled triangle; the sine rule and cosine rule work in any triangle.
>

**Solution**


![Square based pyramid ABCDE with apex A, centre O and angle OAD 45 degrees](images/unit-8-application-of-trigonometry-fig136.svg)

*The pyramid; AO (accent) is the height, O the centre of the square base, \angle OAD=45^\circ . Figures are sketches and not drawn to scale.*


1. In the figure $AO$ is perpendicular to the base, so $\triangle AOD$ has a right angle at $O$. The angle at $A$ is $45^\circ$, so the angle at $D$ is also $45^\circ$ and the triangle is isosceles. $AO=OD$
2. The sloping edge $AD$ is the hypotenuse, so $AD=\sqrt2\,OD$. The base is a square with half-diagonal $OD$ and side $s=\sqrt2\,OD$. Hence $AD=s$: every base edge and every sloping edge equals $s$, and each triangular face is equilateral. $AD=\sqrt2\,OD=s$
3. The perimeter of $36$ cm is that of one triangular face ($s+s+s$); the key's answers agree with this reading. $3s=36\;\Rightarrow\;s=12\ \mathrm{cm}$
4. The base diagonal is $s\sqrt2$ (Pythagoras in the square). Its half is $OD$. $BD=12\sqrt2\approx16.97\ \mathrm{cm},\qquad OD=\dfrac{BD}{2}=6\sqrt2\approx8.49\ \mathrm{cm}$
5. Height: $AO=OD$ from the isosceles right triangle. $AO=6\sqrt2\approx8.49\ \mathrm{cm}$
6. Check with Pythagoras in $\triangle AOD$: $AO^2+OD^2=72+72=144=12^2=AD^2$.

BD=12\sqrt2\,\mathrm{cm},\ AO=6\sqrt2\,\mathrm{cm}

**Book answer.** 6√2 cm, 6√2 cm

**Note.** The key prints $6\sqrt2$ for both quantities. With the $45^\circ$ angle at the apex all edges are equal, so a perimeter of $36$ cm fits one triangular face ($s=12$). Then the half-diagonal $OD$ and the height $AO$ are both $6\sqrt2$ (the key's pair), while the whole diagonal $BD$ is $12\sqrt2$. The wording 'perimeter of the pyramid' is ambiguous; if it meant the perimeter of the square base, $s=9$, the diagonal would be $9\sqrt2\approx12.73$ and the height $\dfrac{9\sqrt2}{2}\approx6.36$.

### Q4

The diagram shows a cylinder. Find the value of $\gamma$ in triangle ABC.

> **Tip**
> 3-D method (book, p. 188): Step 1, find a missing side or angle in one triangle; Step 2, sketch and label the second triangle using that result; Step 3, calculate the final side or angle. Pythagoras and the ratios work in a right-angled triangle; the sine rule and cosine rule work in any triangle.
>

**Solution**


![Cylinder of height 30 cm and base radius 10 cm with triangle ABC](images/unit-8-application-of-trigonometry-fig137.svg)

*Cylinder with centre A of the base, B on the base rim, C on the top rim and \gamma=\angle ACB (accent). Figures are sketches and not drawn to scale.*


Given

- AB = 10\,\mathrm{cm}
- AC = 30\,\mathrm{cm}
- \angle BAC = 120^\circ

To find

- \gamma=\angle ACB

1. Read the data as printed: in $\triangle ABC$, $AB=10$ cm is the base radius, $AC=30$ cm is the length marked $30$ cm and the angle between them at $A$ is $120^\circ$. The side $BC$ is found first by the law of cosines. $BC^2=AB^2+AC^2-2(AB)(AC)\cos120^\circ$
2. Substitute ($\cos120^\circ=-\tfrac12$). $BC^2=10^2+30^2-2(10)(30)\left(-\tfrac12\right)=100+900+300=1300$
3. Square root. $BC=\sqrt{1300}\approx36.06\ \mathrm{cm}$
4. Now use the law of sines: $\gamma$ is opposite $AB$, and $120^\circ$ is opposite $BC$. $\dfrac{\sin\gamma}{AB}=\dfrac{\sin120^\circ}{BC}\;\Rightarrow\;\sin\gamma=\dfrac{10(0.8660)}{36.06}=0.2402$
5. $\gamma$ is acute (the triangle already has an obtuse angle). $\gamma=\sin^{-1}(0.2402)\approx13.9^\circ$

\gamma\approx13.9^\circ

**Book answer.** 13.9°

**Note.** The key value $13.9^\circ$ is reproduced by taking triangle $ABC$ with $AB=10$, $AC=30$ and $\angle A=120^\circ$, as above. The printed figure is not exactly consistent with this: if $C$ lies on the top rim, $AC=\sqrt{10^2+30^2}$ and the angle at $A$ cannot be as large as $120^\circ$. The answer therefore follows the numbers marked on the figure.

### Q5

In the figure, three workers are standing at positions B, D and H of a container of cuboid shape.

> **Tip**
> 3-D method (book, p. 188): Step 1, find a missing side or angle in one triangle; Step 2, sketch and label the second triangle using that result; Step 3, calculate the final side or angle. Pythagoras and the ratios work in a right-angled triangle; the sine rule and cosine rule work in any triangle.
>

**Solution**


![Cuboid container with the workers at B, D and H](images/unit-8-application-of-trigonometry-fig138.svg)

*The workers stand at B , D and H ; \theta=\angle DBH (accent). Container edges: AB=12 , BC=16 , CG=15 . Figures are sketches and not drawn to scale.*


**(i) Find the distance between workers at B and D.**

1. $B$ and $D$ are opposite corners of the rectangular floor $ABCD$ with $BC=16$ and $CD=AB=12$. Pythagoras in the right triangle $BCD$. $BD^2=BC^2+CD^2=16^2+12^2=256+144=400$
2. Square root. $BD=20\ \mathrm{cm}$

BD=20\,\mathrm{cm}

**(ii) Find the distance between workers at B and H.**

1. The edge $DH$ is vertical, so $DH\perp BD$ and $\triangle BDH$ has a right angle at $D$, with $DH=15$ (the height) and $BD=20$ from part (i).
2. Pythagoras. $BH^2=BD^2+DH^2=20^2+15^2=400+225=625$
3. Square root. $BH=25\ \mathrm{cm}$

BH=25\,\mathrm{cm}

**(iii) Find $\angle DBH$.**

1. In the right triangle $BDH$, the side opposite $\angle DBH$ is $DH=15$ and the adjacent side is $BD=20$. $\tan\angle DBH=\dfrac{DH}{BD}=\dfrac{15}{20}=0.75$
2. Inverse tangent. (Check with sine: $\sin\angle DBH=\dfrac{15}{25}=0.6$.) $\angle DBH=\tan^{-1}(0.75)\approx36.87^\circ$

\angle DBH\approx36.87^\circ

**Book answer.** (i) 20 cm; (ii) 25 cm; (iii) 26.9°

**Note.** Parts (i) and (ii) agree with the key. In (iii) $\tan^{-1}\dfrac{15}{20}=36.87^\circ$ and $\sin^{-1}\dfrac{15}{25}=36.87^\circ$; the key's $26.9^\circ$ looks like a misprint for $36.9^\circ$.

### Q6

In the figure, O is the centre of the square based pyramid ABCDE. Calculate the angle between side AB and plane BCDE if $OA=6\,cm$.

> **Tip**
> 3-D method (book, p. 188): Step 1, find a missing side or angle in one triangle; Step 2, sketch and label the second triangle using that result; Step 3, calculate the final side or angle. Pythagoras and the ratios work in a right-angled triangle; the sine rule and cosine rule work in any triangle.
>

**Solution**


![Square based pyramid with OA 6 cm and base edge 4 cm](images/unit-8-application-of-trigonometry-fig139.svg)

*The angle between the edge AB and the base plane is \theta=\angle ABO (accent), where O is the foot of the perpendicular from A . Figures are sketches and not drawn to scale.*


Given

- OA = 6\,\mathrm{cm}
- \text{base edge} = 4\,\mathrm{cm}

To find

- \text{angle between } AB \text{ and the base } BCDE

1. The angle between a line and a plane is the angle between the line and its projection on the plane. The projection of $AB$ on the base is $OB$ (because $AO\perp$ base), so the required angle is $\theta=\angle ABO$ in the right triangle $AOB$.
2. Find $OB$, half the diagonal of the square base. The diagonal is $BD=\sqrt{4^2+4^2}=4\sqrt2$. $OB=\dfrac{BD}{2}=2\sqrt2\approx2.83\ \mathrm{cm}$
3. In $\triangle AOB$, $OA=6$ is opposite $\theta$ and $OB$ is adjacent. $\tan\theta=\dfrac{OA}{OB}=\dfrac{6}{2.83}=2.121$
4. Inverse tangent. $\theta=\tan^{-1}(2.121)\approx64.8^\circ$
5. Check: $AB=\sqrt{6^2+(2\sqrt2)^2}=\sqrt{44}=6.63$ and $\sin\theta=\dfrac{6}{6.63}=0.905$, giving $64.8^\circ$.

\theta\approx64.8^\circ

**Book answer.** 46.7°

**Note.** The key's $46.7^\circ$ equals $\tan^{-1}\dfrac{6}{4\sqrt2}$, which uses the whole diagonal $BD=4\sqrt2$ in place of the half-diagonal $OB$. The projection of $AB$ on the base is $OB$, so the correct angle is $64.8^\circ$.

### Q7

Floor of a room is $9\,m$ long and $6\,m$ wide. The angle of elevation from the bottom left corner to the top right corner of the room is $49^\circ$.

> **Tip**
> 3-D method (book, p. 188): Step 1, find a missing side or angle in one triangle; Step 2, sketch and label the second triangle using that result; Step 3, calculate the final side or angle. Pythagoras and the ratios work in a right-angled triangle; the sine rule and cosine rule work in any triangle.
>

**Solution**


![Cuboid room 9 m by 6 m with the line of sight from a bottom corner to the opposite top corner](images/unit-8-application-of-trigonometry-fig140.svg)

*The room ABCDEFGH : floor ABCD ( AB=9 , BC=6 ), height h (accent), and the line of sight AG at 49^\circ above the floor diagonal AC . Figures are sketches and not drawn to scale.*


**(i) Find the distance from one corner of the floor to the opposite corner of the floor.**

1. The floor is a rectangle, so the diagonal $AC$ is the hypotenuse of a right triangle with legs $9$ and $6$. $AC=\sqrt{9^2+6^2}=\sqrt{117}\approx10.82\ \mathrm{m}$

AC\approx10.82\,\mathrm{m}

**(ii) Find the height of the room.**

1. The vertical edge $CG$ is perpendicular to the floor, so $\triangle ACG$ has a right angle at $C$. The angle of elevation $\angle CAG=49^\circ$ has opposite side $CG=h$ and adjacent side $AC$. $\tan49^\circ=\dfrac{h}{AC}$
2. Solve ($\tan49^\circ=1.1504$). $h=AC\tan49^\circ=10.82(1.1504)=12.44\ \mathrm{m}$

h\approx12.44\,\mathrm{m}

**(iii) Find the angle of elevation from the bottom corner of the $9\,m$ long wall to the opposite top corner of the wall.**

1. The $9$ m wall is a rectangle $9$ m by $h$. From a bottom corner to the opposite top corner is the diagonal of this wall, so the right triangle has legs $9$ (along the floor) and $h$ (height).
2. The height is opposite the angle of elevation. $\tan\theta=\dfrac{h}{9}=\dfrac{12.44}{9}=1.383$
3. Inverse tangent. $\theta=\tan^{-1}(1.383)\approx54.1^\circ$

\theta\approx54.1^\circ

**(iv) Find the angle of depression from the top corner of the $6\,m$ long wall to the opposite bottom corner of the wall.**

1. The $6$ m wall is a rectangle $6$ m by $h$. The angle of depression from a top corner to the opposite bottom corner equals the angle of elevation of that top corner seen from the bottom corner (alternate angles), so use the right triangle with legs $6$ and $h$.
2. Height opposite, floor edge adjacent. $\tan\phi=\dfrac{h}{6}=\dfrac{12.44}{6}=2.074$
3. Inverse tangent. $\phi=\tan^{-1}(2.074)\approx64.3^\circ$

\phi\approx64.3^\circ

**Book answer.** (i) 10.82 m; (ii) 12.44 m; (iii) 53.07°; (iv) 64.52°

**Note.** Parts (i) and (ii) agree with the key. For (iii) and (iv) the working with $h=12.44$ gives $54.1^\circ$ and $64.2^\circ$; the key's $53.07^\circ$ and $64.52^\circ$ are not consistent with $h=12.44$ (they would need heights $11.98$ and $12.56$).

### Q8

Three satellites A, B, and C, used for GPS navigation are orbiting the Earth in the same plane. The distance between satellites A and B is $15\,km$. If D is a house on Earth, such that $\angle BAD=70^\circ$ and ACBD is a rhombus then:

> **Tip**
> 3-D method (book, p. 188): Step 1, find a missing side or angle in one triangle; Step 2, sketch and label the second triangle using that result; Step 3, calculate the final side or angle. Pythagoras and the ratios work in a right-angled triangle; the sine rule and cosine rule work in any triangle.
>

**Solution**


![Rhombus ACBD with diagonal AB of 15 km and angle BAD of 70 degrees](images/unit-8-application-of-trigonometry-fig141.svg)

*Rhombus ACBD : AB is a diagonal and CD (accent) is the other diagonal. Figures are sketches and not drawn to scale.*


Given

- AB = 15\,\mathrm{km}
- \angle BAD = 70^\circ

To find

- AC
- BC
- CD

In the rhombus $ACBD$ the vertices are taken in order $A,C,B,D$, so $AC=CB=BD=DA$ (all sides equal) and $AB$, $CD$ are the diagonals. The diagonals bisect each other at right angles at a point $M$, so $AM=\dfrac{15}{2}=7.5$ km and $\angle AMD=90^\circ$.

**(i) Determine the distance between satellite A and satellite C.**

1. In the right triangle $AMD$, $AM=7.5$ is adjacent to $\angle MAD=70^\circ$ and $AD$ is the hypotenuse. $\cos70^\circ=\dfrac{AM}{AD}\;\Rightarrow\;AD=\dfrac{7.5}{\cos70^\circ}=\dfrac{7.5}{0.3420}=21.93\ \mathrm{km}$
2. The sides of a rhombus are equal, so $AC=AD$. $AC=AD\approx21.93\ \mathrm{km}$

AC\approx21.93\,\mathrm{km}

**(ii) Determine the distance between satellites B and C.**

1. $BC$ is also a side of the rhombus, so it equals $AC$. $BC=AC\approx21.93\ \mathrm{km}$

BC\approx21.93\,\mathrm{km}

**(iii) Find the distance from satellite C to the house D.**

1. $CD$ is the other diagonal, $CD=2\,MD$. In the right triangle $AMD$, $MD$ is opposite the $70^\circ$ angle and $AM=7.5$ is adjacent. $\tan70^\circ=\dfrac{MD}{7.5}\;\Rightarrow\;MD=7.5(2.7475)=20.61\ \mathrm{km}$
2. Double it. $CD=2(20.61)=41.21\ \mathrm{km}$

CD\approx41.21\,\mathrm{km}

**Book answer.** (i) 29 km; (ii) 29 km; (iii) 56 km

**Note.** With $\angle BAD=70^\circ$ as printed, $AC=BC=21.9$ km and $CD=41.2$ km (checked with the law of sines in $\triangle ABD$: $AD=\dfrac{15\sin70^\circ}{\sin40^\circ}=21.93$). The key's $29$, $29$ and $56$ km are exactly the answers for $\angle BAD=75^\circ$ ($\dfrac{7.5}{\cos75^\circ}=29.0$ and $15\tan75^\circ=56.0$), so the key seems to use $75^\circ$.

## Miscellaneous Exercise-8p. 192–195

### Q1 (i)

In right $\triangle ABC$, $a=2\,cm$, $c=4\,cm$, what is $\alpha$?

- **A. $30^\circ$** ← correct answer
- B. $45^\circ$
- C. $60^\circ$
- D. $120^\circ$

**Why**

In a right triangle the hypotenuse is the longest side, so $c=4$ is the hypotenuse and $a=2$ is opposite $\alpha$.

> \sin\alpha=\dfrac{a}{c}=\dfrac{2}{4}=\dfrac12\;\Rightarrow\;\alpha=30^\circ
>

A right triangle cannot have an angle of $120^\circ$, and $\sin45^\circ$ and $\sin60^\circ$ are not $\dfrac12$.

**Book answer.** a

### Q1 (ii)

If in a triangle $a=10$, $b=15$, $\alpha=32^\circ$, then $\beta=\dots$

- A. $42.5^\circ$
- B. $46.5^\circ$
- **C. $52.7^\circ$** ← correct answer
- D. $62.8^\circ$

**Why**

Use the law of sines.

> \sin\beta=\dfrac{b\sin\alpha}{a}=\dfrac{15\sin32^\circ}{10}=1.5(0.5299)=0.7949\;\Rightarrow\;\beta\approx52.7^\circ
>

The supplementary value $127.3^\circ$ is also possible for a triangle, but it is not among the options, so the answer is (c).

**Book answer.** c

### Q1 (iii)

The area of an equilateral triangle having side $a$ is:

- A. $\dfrac{\sqrt3}{8}a$
- **B. $\dfrac{\sqrt3}{4}a^2$** ← correct answer
- C. $\dfrac{\sqrt3}{16}a^2$
- D. $\dfrac{\sqrt3}{16}a^2$

**Why**

Every angle is $60^\circ$, so $\Delta=\dfrac12ab\sin\gamma$ gives

> \Delta=\dfrac12a\cdot a\sin60^\circ=\dfrac12a^2\cdot\dfrac{\sqrt3}{2}=\dfrac{\sqrt3}{4}a^2
>

Area has units of length squared, so option (a), which has $a$ only, cannot be right.

**Book answer.** b

**Note.** Options (c) and (d) are printed with the same expression, $\dfrac{\sqrt3}{16}a^2$; this does not change the answer.

### Q1 (iv)

If $a$, $a$ and $b$ are the lengths of the sides of an isosceles triangle, then $S=\dots$

- A. $\dfrac a2+b$
- B. $a+\dfrac{a+b}{2}$
- C. $a-\dfrac{a+b}{2}$
- **D. $a+\dfrac b2$** ← correct answer

**Why**

$S$ is the semi-perimeter, half the sum of the sides.

> S=\dfrac{a+a+b}{2}=\dfrac{2a+b}{2}=a+\dfrac b2
>

**Book answer.** d

### Q1 (v)

The area of a triangle $ABC$ with $a=20$, $b=30$, $\gamma=90^\circ$ is:

- A. $0$
- B. $30$
- **C. $300$** ← correct answer
- D. $600$

**Why**

The angle between $a$ and $b$ is $90^\circ$, so they are the base and height.

> \Delta=\dfrac12ab\sin\gamma=\dfrac12(20)(30)(1)=300
>

Option (d), $600$, forgets the factor $\dfrac12$.

**Book answer.** c

### Q1 (vi)

For an equilateral triangle, $r:r_1:R=\dots$

- A. $1:2:3$
- B. $3:2:1$
- C. $1:1:2$
- **D. $1:3:2$** ← correct answer

**Why**

For an equilateral triangle of side $a$: $S=\dfrac{3a}{2}$ and $\Delta=\dfrac{\sqrt3}{4}a^2$.

> r=\dfrac{\Delta}{S}=\dfrac{a}{2\sqrt3},\quad r_1=\dfrac{\Delta}{S-a}=\dfrac{\sqrt3}{2}a,\quad R=\dfrac{abc}{4\Delta}=\dfrac{a}{\sqrt3}
>

Multiply each by $2\sqrt3/a$.

> r:r_1:R=1:3:2
>

**Book answer.** d

### Q1 (vii)

The radius of the circum-circle for sides $6$, $8$, $10$ is:

- A. $6$
- **B. $5$** ← correct answer
- C. $4$
- D. $2$

**Why**

Since $6^2+8^2=10^2$, the triangle is right-angled with hypotenuse $10$, and the hypotenuse is a diameter of the circum-circle.

> R=\dfrac{10}{2}=5
>

Check with $R=\dfrac{abc}{4\Delta}=\dfrac{480}{4(24)}=5$.

**Book answer.** b

### Q1 (viii)

If $a=5$, $b=10$, $c=20$ are the sides of a triangle $ABC$, then the angle $\alpha$ is:

- **A. not possible** ← correct answer
- B. acute
- C. obtuse
- D. $0^\circ$

**Why**

The sum of any two sides of a triangle must exceed the third side.

> a+b=5+10=15<20=c
>

The condition fails, so no such triangle exists and $\alpha$ cannot be found. (The law of cosines would give $\cos\alpha=\dfrac{100+400-25}{400}>1$.)

**Book answer.** a

### Q1 (ix)

The radius of the circum-circle is $R=\dots$

- A. $\dfrac a2\sec\dfrac\alpha2$
- B. $\dfrac b2\sec\dfrac\beta2$
- **C. $\dfrac c2\csc\dfrac\gamma2$** ← correct answer
- D. $\dfrac c2\cos\dfrac\gamma2$

**Why**

From the law of sines, $\dfrac{c}{\sin\gamma}=2R$, so

> R=\dfrac{c}{2\sin\gamma}=\dfrac c2\csc\gamma
>

Only option (c) has the form $\dfrac c2\csc(\text{angle})$, the others use $\sec$ or $\cos$, so (c) is the intended answer.

**Book answer.** c

**Note.** Taken literally, $\dfrac c2\csc\dfrac\gamma2$ is not equal to $R$ in general (the correct expression is $\dfrac c2\csc\gamma$). The half-angle in the printed option looks like a misprint; (c) is the only option of the right form and it is the key's answer.

### Q1 (x)

If in a triangle $ABC$, $a=b=c$, then $\tan\dfrac\alpha2=\dots$

- A. $\sqrt{\dfrac{S-a}{a}}$
- B. $\sqrt{\dfrac{S-b}{b}}$
- C. $\sqrt{\dfrac{S-c}{c}}$
- **D. all (a), (b) and (c)** ← correct answer

**Why**

When $a=b=c$ the three expressions are identical, because $S-a=S-b=S-c$ and $a=b=c$.

> \sqrt{\dfrac{S-a}{a}}=\sqrt{\dfrac{S-b}{b}}=\sqrt{\dfrac{S-c}{c}}
>

So all of (a), (b) and (c) are equal, and the answer is (d).

**Book answer.** d

**Note.** The true value is $\tan30^\circ=\dfrac{1}{\sqrt3}$, and the half-angle formula $\tan\dfrac\alpha2=\sqrt{\dfrac{(S-b)(S-c)}{S(S-a)}}$ reduces to $\sqrt{\dfrac{S-a}{S}}$ for an equilateral triangle. The options print $a$ (or $b$, $c$) in the denominator instead of $S$, which gives $\dfrac{1}{\sqrt2}$. This is a misprint, but all three printed options are equal to each other, so (d) is still the key's answer.

### Q1 (xi)

The shadow of a man $5.6\,ft$ tall makes an angle of elevation of $45^\circ$ with the Sun. What is the length of the shadow?

- A. $2.8\,ft$
- **B. $5.6\,ft$** ← correct answer
- C. $8.4\,ft$
- D. $11.2\,ft$

**Why**

The man, his shadow and the Sun's ray form a right triangle with the angle at the tip of the shadow equal to $45^\circ$.

> \tan45^\circ=\dfrac{5.6}{\text{shadow}}\;\Rightarrow\;\text{shadow}=\dfrac{5.6}{1}=5.6\,\mathrm{ft}
>

At $45^\circ$ the two legs of the right triangle are equal.

**Book answer.** b

### Q1 (xii)

$R(\sin\alpha+\sin\beta+\sin\gamma)=\dots$

- **A. $S$** ← correct answer
- B. $S^2$
- C. $\dfrac1S$
- D. $\dfrac1{S^2}$

**Why**

By the law of sines, $\sin\alpha=\dfrac{a}{2R}$, $\sin\beta=\dfrac{b}{2R}$, $\sin\gamma=\dfrac{c}{2R}$.

> R(\sin\alpha+\sin\beta+\sin\gamma)=R\cdot\dfrac{a+b+c}{2R}=\dfrac{a+b+c}{2}=S
>

**Book answer.** a

### Q2

Solve the following oblique triangles.

**Solution**

**(i) $a=8$, $\alpha=15^\circ$, $\beta=20^\circ$**


![Triangle ABC with side a and two angles given](images/unit-8-application-of-trigonometry-fig142.svg)

*The given side and angles are in plain text; the unknowns (accent) are to be found.*


1. Two angles are given, so the third angle follows from the angle sum of a triangle. $\gamma=180^\circ-\alpha-\beta=180^\circ-15^\circ-20^\circ=145^\circ$
2. Use the law of sines $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$ with the known pair $a$ and $\alpha$. $\dfrac{a}{\sin\alpha}=\dfrac{8}{\sin15^\circ}=30.9096$
3. Side $b$ is opposite $\beta$. $b=\dfrac{8\sin20^\circ}{\sin15^\circ}=10.57$
4. Side $c$ is opposite $\gamma$. $c=\dfrac{8\sin145^\circ}{\sin15^\circ}=17.73$

\gamma=145^\circ,\ b\approx10.57,\ c\approx17.73

**(ii) $a=34$, $b=41$, $\alpha=115^\circ$**

1. Two sides and an angle opposite one of them are given (SSA), so try the law of sines for $\beta$. $\dfrac{\sin\beta}{b}=\dfrac{\sin\alpha}{a}\;\Rightarrow\;\sin\beta=\dfrac{b\sin\alpha}{a}=\dfrac{41\sin115^\circ}{34}=\dfrac{41(0.9063)}{34}=1.0929$
2. The sine of an angle cannot exceed $1$, so there is no such angle $\beta$.
3. The same conclusion follows without a calculator: $\alpha=115^\circ$ is obtuse, so $\alpha$ must be the largest angle and $a$ the longest side. But $a=34<b=41$, which is a contradiction.

> **Note**
> An obtuse angle must be opposite the longest side. When the given obtuse angle is opposite the shorter of the two given sides, no triangle exists.
>

\text{No triangle exists, since }\sin\beta=1.0929>1

**(iii) $b=17.3$, $c=14.5$, $\beta=98.2^\circ$**


![Triangle ABC with sides b and c and the obtuse angle beta given](images/unit-8-application-of-trigonometry-fig143.svg)

*Two sides and an angle opposite one of them are given; the unknowns (accent) are to be found.*


1. Two sides and an angle opposite one of them are given (SSA). Use the law of sines for $\gamma$. $\sin\gamma=\dfrac{c\sin\beta}{b}=\dfrac{14.5\sin98.2^\circ}{17.3}=0.8296$
2. The angle $\beta$ is obtuse, so $\gamma$ must be acute (a triangle has at most one obtuse angle). There is only one solution. $\gamma=\sin^{-1}(0.8296)\approx56.06^\circ$
3. Angle sum. $\alpha=180^\circ-\beta-\gamma=180^\circ-98.2^\circ-56.06^\circ=25.74^\circ$
4. Law of sines for the side $a$. $a=\dfrac{b\sin\alpha}{\sin\beta}=\dfrac{17.3\sin25.74^\circ}{\sin98.2^\circ}\approx7.59$

\gamma\approx56.06^\circ,\ \alpha\approx25.74^\circ,\ a\approx7.59

**(iv) $c=55.4$, $\alpha=115^\circ$, $\beta=45^\circ$**


![Triangle ABC with side c and two angles given](images/unit-8-application-of-trigonometry-fig144.svg)

*The given side and angles are in plain text; the unknowns (accent) are to be found.*


1. Two angles are given, so the third angle follows from the angle sum of a triangle. $\gamma=180^\circ-\alpha-\beta=180^\circ-115^\circ-45^\circ=20^\circ$
2. Use the law of sines $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$ with the known pair $c$ and $\gamma$. $\dfrac{c}{\sin\gamma}=\dfrac{55.4}{\sin20^\circ}=161.9788$
3. Side $a$ is opposite $\alpha$. $a=\dfrac{55.4\sin115^\circ}{\sin20^\circ}=146.8$
4. Side $b$ is opposite $\beta$. $b=\dfrac{55.4\sin45^\circ}{\sin20^\circ}=114.54$

\gamma=20^\circ,\ a\approx146.8,\ b\approx114.54

**(v) $a=34$, $c=48$, $\beta=108^\circ$**


![Triangle ABC with sides a and c and the included angle beta given](images/unit-8-application-of-trigonometry-fig145.svg)

*Two sides and the included angle are given; the unknowns (accent) are to be found.*


1. Two sides and the included angle are given (SAS), so start with the law of cosines for the third side $b$. $b^2=a^2+c^2-2(a)(c)\cos\beta$
2. Substitute $a=34$, $c=48$ and $\beta=108^\circ$. $b^2=34^2+48^2-2(34)(48)\cos108^\circ=1156+2304--1008.63=4468.63$
3. Take the square root. $b=\sqrt{4468.63}\approx66.85$
4. Find the angle opposite side $a$ from the cosine formula $\cos\alpha=\dfrac{c^2+b^2-a^2}{2cb}$. $\cos\alpha=\dfrac{48^2+66.85^2-34^2}{2(48)(66.85)}=0.8752\;\Rightarrow\;\alpha\approx28.93^\circ$
5. The angles of a triangle add to $180^\circ$, so the last angle is found by subtraction. $\gamma=180^\circ-\beta-\alpha=180^\circ-108^\circ-28.93^\circ=43.07^\circ$

b\approx66.85,\ \alpha\approx28.93^\circ,\ \gamma\approx43.07^\circ

**(vi) $a=44$, $b=33$, $c=55$**


![Triangle ABC with three sides given](images/unit-8-application-of-trigonometry-fig146.svg)

*Three sides given; all three angles (accent) are unknown.*


1. Three sides are given (SSS), so use the law of cosines in the form $\cos\alpha=\dfrac{b^2+c^2-a^2}{2bc}$ to find an angle. $\cos\alpha=\dfrac{33^2+55^2-44^2}{2(33)(55)}=\dfrac{2178}{3630}=0.6\;\Rightarrow\;\alpha\approx53.13^\circ$
2. In the same way, $\cos\beta=\dfrac{a^2+c^2-b^2}{2ac}$. $\cos\beta=\dfrac{44^2+55^2-33^2}{2(44)(55)}=\dfrac{3872}{4840}=0.8\;\Rightarrow\;\beta\approx36.87^\circ$
3. The angles add to $180^\circ$. $\gamma=180^\circ-53.13^\circ-36.87^\circ=90^\circ$
4. Check: $a^2+b^2=44^2+33^2=1936+1089=3025=55^2=c^2$, so the triangle is right-angled at $C$ (Pythagoras).

\alpha\approx53.13^\circ,\ \beta\approx36.87^\circ,\ \gamma=90^\circ

**Book answer.** (i) $\gamma=145^\circ$, $b=10.6$, $c=17.7$; (ii) $\beta=32.4^\circ$, $\gamma=32.6^\circ$, $c=63.5$; (iii) $\gamma=56.9^\circ$, $\alpha=24.9^\circ$, $a=7.37$; (iv) $b\approx114.74$, $a\approx146.99$, $\gamma=20^\circ$; (v) $b\approx66.86$, $\alpha=28.88^\circ$, $\gamma=43.12^\circ$; (vi) $\alpha=53.13^\circ$, $\beta=36.87^\circ$, $\gamma=90^\circ$

**Note.** Parts (i) and (vi) agree with the key. In (ii) the data are impossible ($\sin\beta=1.093$), so there is no triangle; the key's values do not satisfy $a=34$, $b=41$ (they belong to a triangle with sides about $107$, $63$ and $63.5$), so (ii) is probably misprinted. (If the $115^\circ$ were the included angle $\gamma$ between $a=34$ and $b=41$, the law of cosines would give $c\approx63.4$, close to the key's $c=63.5$, but the key's angles would still not match, so no reading of the printed data reproduces the key.) In (iii) substituting back, $\sin\gamma=0.8291$ gives $\gamma=56.06^\circ$, $\alpha=25.74^\circ$, $a=7.59$; the key's $56.9^\circ$, $24.9^\circ$, $7.37$ do not satisfy the law of sines for $b=17.3$, $c=14.5$. In (iv) and (v) the key differs from the exact values only in the last digits ($b=114.54$, $a=146.80$; $b=66.85$, $\alpha=28.93^\circ$, $\gamma=43.07^\circ$), which comes from rounding intermediate sines.

### Q3

The diagonals of a parallelogram measure $12$ centimetres and $22$ centimetres and intersect at an angle of $143$ degrees. Find the length of the longer sides of the parallelogram.

**Solution**


![Parallelogram with diagonals 12 and 22 meeting at 143 degrees](images/unit-8-application-of-trigonometry-fig147.svg)

*Parallelogram PQRS with diagonals meeting at T ; the longer side x (accent) is the side opposite the obtuse angle. Figures are sketches and not drawn to scale.*


Given

- d_1 = 12\,\mathrm{cm}
- d_2 = 22\,\mathrm{cm}
- \text{angle between diagonals} = 143^\circ

To find

- \text{the longer side}

1. The diagonals of a parallelogram bisect each other, so $T$ divides them into halves of $6$ and $11$. $TP=TR=6,\quad TQ=TS=11$
2. Each side of the parallelogram is the third side of a triangle with sides $6$ and $11$ enclosing either $143^\circ$ or its supplement $180^\circ-143^\circ=37^\circ$.
3. The side opposite the $143^\circ$ angle (triangle $RTS$) is longer, since it is opposite the larger angle. Law of cosines. $x^2=6^2+11^2-2(6)(11)\cos143^\circ=157-132(-0.7986)=262.42$
4. Take the square root. $x=\sqrt{262.42}\approx16.20\,\mathrm{cm}$
5. For comparison, the shorter side comes from the $37^\circ$ angle. $y^2=157-132\cos37^\circ=157-105.42=51.58\;\Rightarrow\;y\approx7.18\,\mathrm{cm}$

\text{longer side}\approx16.20\,\mathrm{cm}

**Book answer.** 14.48 cm

**Note.** Substituting back: with half-diagonals $6$ and $11$ meeting at $143^\circ$ the sides are $16.20$ and $7.18$ cm. Check with the parallelogram law $2(16.20^2+7.18^2)=2(262.4+51.6)=628\approx12^2+22^2=628$. The key's $14.48$ cm does not satisfy this, so it appears to be a slip.

### Q4

Usman and Abubakar follow a triangular path when they take a walk. They walk from home for $1.5\,km$ along a straight road, turn at an angle of $100^\circ$, walk for another $0.95\,km$ and then return home.

**Solution**

**(a) Find the length of the last portion of their walk.**


![Triangle ABC with sides 1.5 km and 0.95 km enclosing 80 degrees](images/unit-8-application-of-trigonometry-fig148.svg)

*Home A , the turning point B and the road back b (accent). The path turns through 100^\circ , so the angle inside the triangle at B is 80^\circ . Figures are sketches and not drawn to scale.*


1. Turning through $100^\circ$ means the new direction differs from the old by $100^\circ$, so the interior angle of the triangle at the turning point is $180^\circ-100^\circ=80^\circ$. $\beta=80^\circ$
2. Two sides and the included angle are known, so use the law of cosines for the last portion $b$. $b^2=a^2+c^2-2ac\cos\beta=0.95^2+1.5^2-2(0.95)(1.5)\cos80^\circ$
3. Substitute $\cos80^\circ=0.1736$. $b^2=0.9025+2.25-0.4949=2.6576$
4. Square root. $b=\sqrt{2.6576}\approx1.63\,\mathrm{km}$

\text{last portion}\approx1.63\,\mathrm{km}

**(b) Find the total distance that they walk.**

1. Add the three portions. $1.5+0.95+1.63=4.08\,\mathrm{km}$

\text{total}\approx4.08\,\mathrm{km}

**Book answer.** (a) 1.8 km; (b) 4.25 km

**Note.** Taking the $100^\circ$ as the turning angle, the interior angle is $80^\circ$ and the last portion is $1.63$ km (total $4.08$ km). If $100^\circ$ were instead taken as the interior angle, the last portion would be $\sqrt{3.6474}=1.91$ km (total $4.36$ km). The key's $1.8$ km and $4.25$ km (which add up consistently) match neither reading, so they look like a slip.

### Q5

A kite is in the shape of a quadrilateral with two pairs of congruent adjacent sides. The lengths of two sides are $20.0$ inches and the lengths of the other two sides are $35.0$ inches. The two shorter sides meet at an angle of $115^\circ$.

**Solution**

**(a) Find the length of the diagonal between the points at which the unequal sides meet.**


![Kite with sides 20 and 35 and diagonal d](images/unit-8-application-of-trigonometry-fig149.svg)

*The kite PSRQ ; the diagonal d=PR joins the points where a 20 side meets a 35 side. \theta (accent) is the angle between the longer sides. Figures are sketches and not drawn to scale.*


1. The diagonal $PR$ is the third side of the triangle $PSR$ with $SP=SR=20$ and the included angle $115^\circ$. Law of cosines. $d^2=20^2+20^2-2(20)(20)\cos115^\circ$
2. Substitute $\cos115^\circ=-0.4226$. $d^2=800-800(-0.4226)=800+338.1=1138.1$
3. Square root. $d=\sqrt{1138.1}\approx33.73\,\mathrm{in}$

d\approx33.73\,\mathrm{inches}

**(b) Using the answer to part (a), find the measure of the angle at which the two longer sides meet.**

1. In the triangle $PQR$, the sides are $QP=QR=35$ and the third side is $PR=d=33.73$. Use the law of cosines for the angle $\theta$ at $Q$ (opposite $d$). $\cos\theta=\dfrac{35^2+35^2-d^2}{2(35)(35)}=\dfrac{2450-1138.1}{2450}=0.5355$
2. Inverse cosine. $\theta=\cos^{-1}(0.5355)\approx57.6^\circ$

\theta\approx57.6^\circ

**Book answer.** (a) 33.73 inches; (b) 57.5°

**Note.** Part (a) agrees. In (b) $\cos^{-1}(0.5355)=57.62^\circ$, so the answer is $57.6^\circ$; the key's $57.5^\circ$ differs only in the last digit through rounding.

### Q6

Three streets intersect in pairs enclosing a small triangular park. The measures of the distances between the intersections are $55\,m$, $63\,m$ and $77\,m$. Find the area of the park.

**Solution**


![Triangle with sides 55, 63 and 77 metres](images/unit-8-application-of-trigonometry-fig150.svg)

*The park is the triangle formed by the three streets. Figures are sketches and not drawn to scale.*


Given

- a = 55\,\mathrm{m}
- b = 63\,\mathrm{m}
- c = 77\,\mathrm{m}

To find

- \text{area}\ \Delta

1. All three sides are known, so use Heron's formula. First the semi-perimeter. $S=\dfrac{55+63+77}{2}=\dfrac{195}{2}=97.5$
2. Find $S-a$, $S-b$ and $S-c$. $S-a=42.5,\quad S-b=34.5,\quad S-c=20.5$
3. Heron's formula. $\Delta=\sqrt{S(S-a)(S-b)(S-c)}=\sqrt{97.5\times42.5\times34.5\times20.5}$
4. Multiply under the root. $\Delta=\sqrt{4143.75\times707.25}=\sqrt{2930667}\approx1711.92\,\mathrm{m^2}$

\Delta\approx1711.92\,\mathrm{m^2}

**Book answer.** 1717.62 m$^2$

**Note.** Recalculating, $97.5\times42.5\times34.5\times20.5=2930667$ and its square root is $1711.92$; the key's $1717.62$ is about $6\,\mathrm{m^2}$ too large.

### Q7

The base of an isosceles triangle measures $14.5$ centimetres and the vertex angle measures $110^\circ$.

**Solution**

**(a) Find the measure of one of the congruent sides of the triangle.**


![Isosceles triangle with base 14.5 cm and vertex angle 110 degrees](images/unit-8-application-of-trigonometry-fig151.svg)

*Isosceles triangle with base c=14.5 and vertex angle \gamma=110^\circ ; the equal sides a=b (accent) are to be found. Figures are sketches and not drawn to scale.*


1. The base angles are equal, and the angles add to $180^\circ$. $\alpha=\beta=\dfrac{180^\circ-110^\circ}{2}=35^\circ$
2. Law of sines with the base $c$ opposite the vertex angle $\gamma$. $\dfrac{a}{\sin\alpha}=\dfrac{c}{\sin\gamma}\;\Rightarrow\;a=\dfrac{14.5\sin35^\circ}{\sin110^\circ}=\dfrac{14.5(0.5736)}{0.9397}$
3. Evaluate. $a\approx8.85\,\mathrm{cm}$

a=b\approx8.85\,\mathrm{cm}

**(b) Find the perimeter of the triangle.**

1. Add the three sides. $P=a+b+c=2(8.85)+14.5=32.2\,\mathrm{cm}$

P\approx32.2\,\mathrm{cm}

**Book answer.** (a) 8.84 m; (b) 32.18 m

**Note.** The key prints the units as m, but the base is given in centimetres, so the answers are in cm. The key's $8.84$ and $32.18$ differ from the exact $8.85$ and $32.20$ only through rounding of $\sin35^\circ$ and $\sin110^\circ$.

### Q8

Three streets intersect in pairs enclosing a small park. Two of the angles at which the streets intersect measure $80^\circ$ and $60^\circ$. The length of the longest side of the park is $90\,m$. Find the lengths of the other two sides of the park.

**Solution**


![Triangle with angles 80, 60 and 40 degrees and longest side 90 metres](images/unit-8-application-of-trigonometry-fig152.svg)

*The longest side is opposite the largest angle 80^\circ , so a=90 . The other sides (accent) are to be found. Figures are sketches and not drawn to scale.*


1. The third angle follows from the angle sum. $\gamma=180^\circ-80^\circ-60^\circ=40^\circ$
2. The longest side lies opposite the largest angle, which is $80^\circ$. So take $a=90\,\mathrm{m}$ opposite $\alpha=80^\circ$.
3. Law of sines. $\dfrac{a}{\sin\alpha}=\dfrac{90}{\sin80^\circ}=\dfrac{90}{0.9848}=91.39$
4. Side opposite $60^\circ$. $b=\dfrac{90\sin60^\circ}{\sin80^\circ}=79.14\,\mathrm{m}$
5. Side opposite $40^\circ$. $c=\dfrac{90\sin40^\circ}{\sin80^\circ}=58.74\,\mathrm{m}$

b\approx79.14\,\mathrm{m},\quad c\approx58.74\,\mathrm{m}

**Book answer.** 137.3 meters and 121.6 meters

**Note.** Both of the key's lengths are greater than $90$ m, which contradicts the statement that $90$ m is the longest side. With $90$ m opposite $80^\circ$ the other sides are $79.14$ m and $58.74$ m, and these satisfy the law of sines. The key's figures come out (about $137.9$ m and $121.3$ m) only if the $90$ m side is the shortest side, opposite the $40^\circ$ angle, which contradicts the wording "longest side". With the question as printed, the answer above stands.

### Q9

Aamir wants to draw a parallelogram with the measure of one side $12\,cm$, the measure of one diagonal $10\,cm$ and the measure of one angle $120^\circ$. Is this possible? Explain why or why not. (Hint: use the law of sines.)

**Solution**


![Parallelogram with side 12 cm, angle 60 degrees at A and the diagonal BD](images/unit-8-application-of-trigonometry-fig153.svg)

*A parallelogram ABCD with AB=12 and an angle of 120^\circ at B (so 60^\circ at A ). The diagonal BD (accent) would have to be 10 . Figures are sketches and not drawn to scale.*


1. The angles of a parallelogram are $120^\circ$ and $60^\circ$ (adjacent angles are supplementary). The diagonal across the $120^\circ$ angle is longer than either side, because it lies opposite the obtuse angle; so $12<$ that diagonal and a diagonal of $10$ cannot be it.
2. So the $10$ cm diagonal must be the one that cuts the $60^\circ$ angle at $A$. In triangle $ABD$ the angle at $A$ is $60^\circ$, $AB=12$ and $BD=10$. Use the law of sines to find $\angle ADB$. $\dfrac{\sin\angle ADB}{AB}=\dfrac{\sin\angle A}{BD}\;\Rightarrow\;\sin\angle ADB=\dfrac{12\sin60^\circ}{10}=\dfrac{12(0.8660)}{10}=1.039$
3. A sine cannot exceed $1$, so no such triangle $ABD$ exists.
4. The same conclusion holds if the $12$ cm side is the other side at the $60^\circ$ vertex, since the roles of the two sides are symmetrical. Also the shortest possible diagonal across a $60^\circ$ angle with a side of $12$ is when the other side is $6$: $BD^2=12^2+x^2-2(12)x\cos60^\circ=(x-6)^2+108\ge108\;\Rightarrow\;BD\ge\sqrt{108}\approx10.39>10$

> **Note**
> So the figure cannot be drawn: every parallelogram with a side of
>
> 12
>
> cm and a
>
> 120^\circ
>
> angle has both diagonals longer than
>
> 10.39
>
> cm.
>

\text{No, it is not possible}

**Book answer.** Yes, it is possible; the other diagonal is about 20.8 cm.

**Note.** The key says it is possible. Checking: the shorter diagonal of such a parallelogram satisfies $BD^2=(x-6)^2+108\ge108$, so it is at least $10.39$ cm, and the longer one is longer still. A diagonal of $10$ cm would need $x^2-12x+44=0$, which has no real root (discriminant $144-176<0$). Because the law of sines gives $\sin\angle ADB=1.039>1$, the key's claim cannot be correct. The key's other diagonal $20.8\approx12\sqrt3$ is the long diagonal of a rhombus of side $12$ cm with a $120^\circ$ angle, but the short diagonal of that rhombus is $12$ cm, not $10$ cm.

### Q10

The angle of depression from an observer in an apartment complex to a pipe on the building next door is $55^\circ$. From a point five stories below the original observer, the angle of inclination to the pipe is $20^\circ$. Find the distance from each observer to the pipe and the distance from the pipe to the apartment complex. It is given that one story of a building is $9$ feet high.

**Solution**


![Two observers on a wall sighting a pipe at depression angles 55 and 20 degrees](images/unit-8-application-of-trigonometry-fig154.svg)

*The higher observer O and the lower observer L , 45 ft apart on the same wall, and the pipe P on the other building at horizontal distance h (accent). Figures are sketches and not drawn to scale.*


Given

- \text{depression from }O = 55^\circ
- \text{depression from }L = 20^\circ
- OL = 5\times9=45\,\mathrm{ft}

To find

- OP
- LP
- h

1. Five stories are $5\times9=45$ ft, so $OL=45$ ft. The pipe is below both observers (the angle at the lower observer is read as an angle of depression of $20^\circ$, smaller than $55^\circ$ because $L$ is nearer to the pipe's level). $OL=45\,\mathrm{ft}$
2. Let $h$ be the horizontal distance from the apartment complex to the pipe. The pipe lies $h\tan55^\circ$ below $O$ and $h\tan20^\circ$ below $L$. The difference of these drops is $OL$. $h\tan55^\circ-h\tan20^\circ=45$
3. Solve for $h$ using $\tan55^\circ=1.4281$ and $\tan20^\circ=0.3640$. $h=\dfrac{45}{1.4281-0.3640}=\dfrac{45}{1.0641}\approx42.3\,\mathrm{ft}$
4. Distance from the higher observer: $\cos55^\circ=\dfrac{h}{OP}$. $OP=\dfrac{h}{\cos55^\circ}=\dfrac{42.29}{0.5736}\approx73.7\,\mathrm{ft}$
5. Distance from the lower observer: $\cos20^\circ=\dfrac{h}{LP}$. $LP=\dfrac{h}{\cos20^\circ}=\dfrac{42.29}{0.9397}\approx45\,\mathrm{ft}$

OP\approx73.7\,\mathrm{ft},\quad LP\approx45\,\mathrm{ft},\quad h\approx42.3\,\mathrm{ft}

**Book answer.** Higher observer 73.8 ft, lower observer 45.3 ft, distance to the apartment complex 42.3 ft

**Note.** The wording "angle of inclination" is not exact; reading it as an angle of depression from the lower observer reproduces the key's figures. The horizontal distance $42.3$ agrees. The distances come to $73.7$ and $45.0$; the key's $73.8$ and $45.3$ differ slightly because of rounding. Substituting back, $OP\cos55^\circ=42.29$ and $LP\cos20^\circ=42.29$, as required. In triangle $OLP$ the angles at $O$ and at $P$ are both $35^\circ$, so $LP=OL=45$ ft exactly.

### Q11

A geologist wants to measure the diameter of a crater. From her camp, it is $4$ miles to the northern-most point of the crater and $2$ miles to the southern-most point. If the angle between the two lines of sight is $117^\circ$, what is the diameter of the crater?

**Solution**


![Triangle with sides 4 and 2 miles enclosing 117 degrees](images/unit-8-application-of-trigonometry-fig155.svg)

*Camp at A ; the crater's two end points are B and C , and the diameter a=BC (accent) is opposite the camp angle 117^\circ . Figures are sketches and not drawn to scale.*


Given

- \text{camp to north} = 4\,\mathrm{mi}
- \text{camp to south} = 2\,\mathrm{mi}
- \text{angle} = 117^\circ

To find

- \text{diameter}

1. The diameter is the third side of the triangle with two known sides and the included angle. Law of cosines. $d^2=4^2+2^2-2(4)(2)\cos117^\circ$
2. Substitute $\cos117^\circ=-0.4540$. $d^2=16+4-16(-0.4540)=20+7.264=27.264$
3. Square root. $d=\sqrt{27.264}\approx5.22\,\mathrm{miles}$

d\approx5.22\,\mathrm{miles}

**Book answer.** 5.22 miles

### Q12

The side of an equilateral triangle is $6\,cm$ long. Find the circumference of the circum-circle and the ex-circle.

**Solution**


![Equilateral triangle with its circum-circle](images/unit-8-application-of-trigonometry-fig156.svg)

*The triangle with its circum-circle (muted), centre O . Figures are sketches and not drawn to scale.*

  

![Equilateral triangle with an ex-circle](images/unit-8-application-of-trigonometry-fig157.svg)

*The same triangle with the ex-circle opposite A (accent), centre I_1 . Figures are sketches and not drawn to scale.*


Given

- a=b=c = 6\,\mathrm{cm}

To find

- \text{circumference of the circum-circle}
- \text{circumference of an ex-circle}

1. Semi-perimeter and area (Heron or $\dfrac{\sqrt3}{4}a^2$). $S=\dfrac{6+6+6}{2}=9,\quad \Delta=\dfrac{\sqrt3}{4}(6)^2=9\sqrt3\approx15.59\,\mathrm{cm^2}$
2. Circum-radius $R=\dfrac{abc}{4\Delta}$. $R=\dfrac{6\times6\times6}{4(9\sqrt3)}=\dfrac{216}{36\sqrt3}=\dfrac{6}{\sqrt3}=2\sqrt3\approx3.464\,\mathrm{cm}$
3. Circumference of the circum-circle. $C_R=2\pi R=2\pi(3.464)\approx21.77\,\mathrm{cm}$
4. The three ex-circles are equal in an equilateral triangle. Ex-radius $r_1=\dfrac{\Delta}{S-a}$. $r_1=\dfrac{9\sqrt3}{9-6}=3\sqrt3\approx5.196\,\mathrm{cm}$
5. Circumference of the ex-circle. $C_{r_1}=2\pi r_1=2\pi(5.196)\approx32.65\,\mathrm{cm}$

C_R\approx21.77\,\mathrm{cm},\quad C_{r_1}\approx32.65\,\mathrm{cm}

**Book answer.** Both are 21.9 cm

**Note.** The circum-circle agrees with the key only approximately ($21.77$ against $21.9$). The ex-circle cannot have the same circumference: its radius is $3\sqrt3=5.196$ cm, which is larger than $R=3.464$ cm (indeed $r_1=\dfrac32R$), so its circumference is $32.65$ cm. Substituting back, $r_1=\dfrac{\Delta}{S-a}=\dfrac{15.59}{3}=5.196$.

### Q13

Use the Law of Cosines to prove that if the angle between two congruent sides of a triangle measures $60^\circ$, the triangle is equilateral.

**Solution**

##### Given and to prove

In $\triangle ABC$ let $b=c$ and the angle between them be $\alpha=60^\circ$. The aim is to prove $a=b=c$.

##### Proof

1. Law of cosines for the side $a$ opposite $\alpha$. $a^2=b^2+c^2-2bc\cos\alpha$
2. Put $c=b$ and $\cos60^\circ=\dfrac12$. $a^2=b^2+b^2-2(b)(b)\left(\dfrac12\right)$
3. Simplify. $a^2=2b^2-b^2=b^2$
4. Take positive square roots (lengths are positive). $a=b$
5. Together with $b=c$ this gives all three sides equal. $a=b=c$

Hence the triangle is equilateral. (Its other two angles are then also $60^\circ$.)

### Q14

Prove that $\dfrac1{r^2}+\dfrac1{r_1^2}+\dfrac1{r_2^2}+\dfrac1{r_3^2}=\dfrac{a^2+b^2+c^2}{\Delta^2}$.

**Solution**

> **Remember**
> r=\dfrac{\Delta}{S}
>
> ,
>
> r_1=\dfrac{\Delta}{S-a}
>
> ,
>
> r_2=\dfrac{\Delta}{S-b}
>
> ,
>
> r_3=\dfrac{\Delta}{S-c}
>
> and
>
> 2S=a+b+c
>
> .
>

1. Invert each radius. $\dfrac1r=\dfrac S\Delta,\quad\dfrac1{r_1}=\dfrac{S-a}\Delta,\quad\dfrac1{r_2}=\dfrac{S-b}\Delta,\quad\dfrac1{r_3}=\dfrac{S-c}\Delta$
2. Square and add. $\text{LHS}=\dfrac{S^2+(S-a)^2+(S-b)^2+(S-c)^2}{\Delta^2}$
3. Expand the squares in the numerator. $S^2+(S-a)^2+(S-b)^2+(S-c)^2=4S^2-2S(a+b+c)+(a^2+b^2+c^2)$
4. Use $a+b+c=2S$. $4S^2-2S(2S)+(a^2+b^2+c^2)=4S^2-4S^2+(a^2+b^2+c^2)=a^2+b^2+c^2$
5. Substitute back. $\text{LHS}=\dfrac{a^2+b^2+c^2}{\Delta^2}=\text{RHS}$

Hence proved.

### Q15

Prove that: (i) $r_1=a\cos\dfrac\beta2\cos\dfrac\gamma2\sec\dfrac\alpha2$; (ii) $r_2=b\cos\dfrac\alpha2\cos\dfrac\gamma2\sec\dfrac\beta2$; (iii) $r_3=c\cos\dfrac\alpha2\cos\dfrac\beta2\sec\dfrac\gamma2$.

**Solution**

> **Remember**
> Facts used:
>
> \tan\dfrac\alpha2=\dfrac{r_1}{S}
>
> ,
>
> \tan\dfrac\beta2=\dfrac{r_2}{S}
>
> ,
>
> \tan\dfrac\gamma2=\dfrac{r_3}{S}
>
> ; the law of sines
>
> a=2R\sin\alpha
>
> (and similarly for
>
> b
>
> ,
>
> c
>
> ); and
>
> S=\dfrac{a+b+c}{2}
>
> .
>

##### Step 1: a formula for $S$

1. By the law of sines, $a+b+c=2R(\sin\alpha+\sin\beta+\sin\gamma)$, so $S=R(\sin\alpha+\sin\beta+\sin\gamma)$
2. Use the sum to product formula $\sin\alpha+\sin\beta=2\sin\dfrac{\alpha+\beta}2\cos\dfrac{\alpha-\beta}2$, and $\dfrac{\alpha+\beta}{2}=90^\circ-\dfrac\gamma2$. $\sin\alpha+\sin\beta=2\cos\dfrac\gamma2\cos\dfrac{\alpha-\beta}2$
3. Also $\sin\gamma=2\sin\dfrac\gamma2\cos\dfrac\gamma2=2\cos\dfrac\gamma2\cos\dfrac{\alpha+\beta}2$, because $\sin\dfrac\gamma2=\cos\dfrac{\alpha+\beta}2$. Add. $\sin\alpha+\sin\beta+\sin\gamma=2\cos\dfrac\gamma2\left[\cos\dfrac{\alpha-\beta}2+\cos\dfrac{\alpha+\beta}2\right]=4\cos\dfrac\alpha2\cos\dfrac\beta2\cos\dfrac\gamma2$
4. Therefore $S=4R\cos\dfrac\alpha2\cos\dfrac\beta2\cos\dfrac\gamma2$

##### Step 2: part (i)

1. Start from $r_1=S\tan\dfrac\alpha2$ and substitute $S$. $r_1=4R\cos\dfrac\alpha2\cos\dfrac\beta2\cos\dfrac\gamma2\cdot\dfrac{\sin\frac\alpha2}{\cos\frac\alpha2}=4R\sin\dfrac\alpha2\cos\dfrac\beta2\cos\dfrac\gamma2$
2. Multiply and divide by $\cos\dfrac\alpha2$ and use $2\sin\dfrac\alpha2\cos\dfrac\alpha2=\sin\alpha$. $r_1=\dfrac{2R\left(2\sin\frac\alpha2\cos\frac\alpha2\right)\cos\frac\beta2\cos\frac\gamma2}{\cos\frac\alpha2}=\dfrac{2R\sin\alpha\cos\frac\beta2\cos\frac\gamma2}{\cos\frac\alpha2}$
3. Use $2R\sin\alpha=a$. $r_1=a\cos\dfrac\beta2\cos\dfrac\gamma2\sec\dfrac\alpha2$

##### Steps 3 and 4: parts (ii) and (iii)

The formula for $S$ is symmetric in the three angles. Starting from $r_2=S\tan\dfrac\beta2$ and $r_3=S\tan\dfrac\gamma2$, exactly the same working, with $2R\sin\beta=b$ and $2R\sin\gamma=c$, gives

> r_2=b\cos\dfrac\alpha2\cos\dfrac\gamma2\sec\dfrac\beta2,\qquad r_3=c\cos\dfrac\alpha2\cos\dfrac\beta2\sec\dfrac\gamma2
>

Hence proved.

### Q16

A mountain climber is on top of a mountain that is $680\,m$ high. The angles of depression of two points on opposite sides of the mountain are $48^\circ$ and $32^\circ$. How long would a tunnel be that runs between the two points?

**Solution**


![Mountain of height 680 metres with two points on opposite sides](images/unit-8-application-of-trigonometry-fig158.svg)

*The climber at P , the foot of the mountain at F and the two points A and B on opposite sides; the tunnel AB is accent. The angles of depression equal the angles of elevation at A and B (alternate angles). Figures are sketches and not drawn to scale.*


Given

- PF = 680\,\mathrm{m}
- \angle A = 48^\circ
- \angle B = 32^\circ

To find

- AB

1. The angle of depression from $P$ equals the angle of elevation of $P$ from the point on the ground. In the right triangle $PFA$, $\tan48^\circ=\dfrac{PF}{AF}$. $AF=\dfrac{680}{\tan48^\circ}=\dfrac{680}{1.1106}\approx612.3\,\mathrm{m}$
2. In the right triangle $PFB$, $\tan32^\circ=\dfrac{PF}{FB}$. $FB=\dfrac{680}{\tan32^\circ}=\dfrac{680}{0.6249}\approx1088.2\,\mathrm{m}$
3. The tunnel runs along $AB=AF+FB$. $AB=612.3+1088.2\approx1700.5\,\mathrm{m}$

AB\approx1700.5\,\mathrm{m}

**Book answer.** 1702.3 meters

**Note.** The key's $1702.3$ m is $1.8$ m more than the computed $1700.5$ m, a small rounding difference (using $\tan48^\circ=1.1106$ and $\tan32^\circ=0.6249$ gives $612.3+1088.2$).

### Q17

Find the measure of $\angle C$ in the adjoining figure.

**Solution**


![Quadrilateral ABCD with right angles at D in triangle ABD and at B in triangle BCD](images/unit-8-application-of-trigonometry-fig159.svg)

*BD\perp AD and BD\perp BC ; AD=12.6 , CD=22.5 and \angle A=37^\circ . The required angle C is accent. Figures are sketches and not drawn to scale.*


Given

- AD = 12.6\,\mathrm{cm}
- \angle A = 37^\circ
- CD = 22.5\,\mathrm{cm}

To find

- \angle C

1. In the right triangle $ABD$ (right angle at $D$), the side $BD$ is opposite $\angle A=37^\circ$ and $AD$ is adjacent. $\tan37^\circ=\dfrac{BD}{AD}\;\Rightarrow\;BD=12.6\tan37^\circ=12.6(0.7536)\approx9.49\,\mathrm{cm}$
2. In the right triangle $BCD$ (right angle at $B$), the hypotenuse is $CD=22.5$ and $BD$ is opposite $\angle C$. $\sin C=\dfrac{BD}{CD}=\dfrac{9.49}{22.5}=0.422$
3. Inverse sine. $\angle C=\sin^{-1}(0.422)\approx24.96^\circ$

\angle C\approx24.96^\circ

**Book answer.** 24.96°

### Q18

The sides of a square prism are $12\,cm$, $5\,cm$ and $5\,cm$ long as shown. Find the measure of angle $a$.

**Solution**


![Square prism 12 by 5 by 5 with the angle between the base diagonal AC and the space diagonal AG](images/unit-8-application-of-trigonometry-fig160.svg)

*The base diagonal AC and the space diagonal AG ; \alpha=\angle CAG (accent) is the angle between them. Figures are sketches and not drawn to scale.*


Given

- AB = 12\,\mathrm{cm}
- BC = 5\,\mathrm{cm}
- CG = 5\,\mathrm{cm}

To find

- \alpha=\angle CAG

1. Find the base diagonal $AC$ in the right triangle $ABC$ (right angle at $B$). $AC^2=AB^2+BC^2=12^2+5^2=169\;\Rightarrow\;AC=13\,\mathrm{cm}$
2. The edge $CG$ is vertical, so triangle $ACG$ has a right angle at $C$, with $CG=5$ opposite $\alpha$ and $AC=13$ adjacent. $\tan\alpha=\dfrac{CG}{AC}=\dfrac{5}{13}=0.3846$
3. Inverse tangent. $\alpha=\tan^{-1}(0.3846)\approx21.04^\circ$

\alpha\approx21.04^\circ

**Book answer.** 21°

**Note.** The key's $21^\circ$ is the answer correct to the nearest degree ($21.04^\circ$).

## FBISE 2026 questions

Questions from the FBISE SSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### FBISE SSC-II 2026 Annual I, Set B, MCQ 8 · 1 mark

The area of a triangle with sides $a$, $b$ and included angle $C$ is:

- A. $ab\cos C$
- **B. $\dfrac{1}{2}ab\sin C$** ← correct answer
- C. $\dfrac{1}{2}ab\cos C$
- D. $ab\sin C$

**Why**

The area of a triangle is half the product of two sides and the sine of the angle between them: $\Delta=\dfrac12 ab\sin\gamma$ (the angle $\gamma$ is the angle $C$ included between the sides $a$ and $b$).

Options A and C use cosine: the cosine form is not an area formula (cosine appears in the law of cosines, not here). Option D forgets the factor $\dfrac12$: $ab\sin C$ is the area of the parallelogram on the same two sides, which is twice the triangle.

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (vii) · 4 marks

A flagstaff is observed from a point $P$ on the ground. The angle of elevation of its top is $30^\circ$. If the distance between $P$ and foot of flagstaff is 10 m, find height of the flagstaff.

**Solution**


![Right triangle with a flagstaff of height h, ground distance 10 m and elevation 30 degrees](images/unit-8-application-of-trigonometry-fig161.svg)

*F is the foot of the flagstaff, T its top and P the observer on the ground. Figures are sketches and not drawn to scale.*


Given

- \text{distance } PF = 10\,\mathrm{m}
- \text{angle of elevation} = 30^\circ

To find

- \text{height of the flagstaff } h=FT

1. The flagstaff stands at right angles to the ground, so $\triangle PFT$ is right-angled at $F$. The height $FT$ is opposite to the angle of elevation $30^\circ$ and $PF=10$ m is adjacent to it, so use tangent. $\tan30^\circ=\dfrac{h}{10}$
2. Put $\tan30^\circ=\dfrac1{\sqrt3}$ and solve for $h$. $h=10\tan30^\circ=\dfrac{10}{\sqrt3}=\dfrac{10\sqrt3}{3}\approx5.77\ \mathrm{m}$

h=\dfrac{10}{\sqrt3}\approx5.77\,\mathrm{m}

### FBISE SSC-II 2026 Annual I, Set D, MCQ 8 · 1 mark

In $\triangle ABC$, if $\angle A = 30^\circ$, $a = 5$ cm and $b = 10$ cm, then $\sin B$ equals:

- **A. $1$** ← correct answer
- B. $\dfrac{1}{2}$
- C. $2$
- D. $\dfrac{\sqrt{3}}{2}$

**Why**

Use the law of sines, $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}$, so $\sin\beta=\dfrac{b\sin\alpha}{a}=\dfrac{10\sin30^\circ}{5}=\dfrac{10\times\frac12}{5}=1$. So $\beta=90^\circ$ and the triangle is right-angled at $B$.

Option B, $\dfrac12$, is just $\sin30^\circ=\sin A$; it would hold only if $b=a$. Option C, $2$, is the ratio $b/a$ with the sine forgotten, and no sine can exceed $1$.

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (vii) · 4 marks

From the top of a tower 20 m high, the angle of depression of a point $P$ on the ground is $60^\circ$. Find the horizontal distance of the point from the tower.

**Solution**


![Right triangle from a tower top with a 60 degree angle of depression to a point on the ground](images/unit-8-application-of-trigonometry-fig162.svg)

*T is the top of the tower, F its foot and P the point on the ground. The angle of depression is measured down from the horizontal at T. Figures are sketches and not drawn to scale.*


Given

- \text{height of the tower } TF = 20\,\mathrm{m}
- \text{angle of depression} = 60^\circ

To find

- \text{horizontal distance } d=FP

1. The angle of depression at $T$ is measured from the horizontal, so by alternate angles the angle of elevation of $T$ from $P$ is also $60^\circ$. That is the angle at $P$ in the right triangle $TFP$. $\angle TPF=60^\circ$
2. The tower $TF=20$ m is opposite to this angle and the required distance $FP=d$ is adjacent, so use tangent. $\tan60^\circ=\dfrac{20}{d}$
3. Put $\tan60^\circ=\sqrt3$ and solve for $d$. $d=\dfrac{20}{\sqrt3}=\dfrac{20\sqrt3}{3}\approx11.55\ \mathrm{m}$

d=\dfrac{20}{\sqrt3}\approx11.55\,\mathrm{m}

### FBISE SSC-II 2026 Annual I, Set M, MCQ 13 · 1 mark

What is the area of a triangle whose sides measure 10 cm, 12 cm with included angle $60^\circ$?

- A. $30\sqrt{2}\,\mathrm{cm}^2$
- B. $60\sqrt{3}\,\mathrm{cm}^2$
- C. $120\,\mathrm{cm}^2$
- **D. $30\sqrt{3}\,\mathrm{cm}^2$** ← correct answer

**Why**

Use $\Delta=\dfrac12 ab\sin\gamma$ with the included angle: $\Delta=\dfrac12(10)(12)\sin60^\circ=60\times\dfrac{\sqrt3}{2}=30\sqrt3\ \mathrm{cm}^2$.

Option B, $60\sqrt3$, forgets the $\dfrac12$ (or uses $\sin60^\circ=\sqrt3$ instead of $\dfrac{\sqrt3}{2}$). Option C, $120$, is the product $ab$ with no sine, and option A uses $\sin45^\circ$.

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (ii) · 4 marks

The angle of elevation of the top of a building from a point A on the ground is $60^\circ$. If the horizontal distance is 8 m, find the height of the building.

**Solution**


![Right triangle with a building of height h, ground distance 8 m and elevation 60 degrees](images/unit-8-application-of-trigonometry-fig163.svg)

*B is the foot of the building, T its top and A the point on the ground. Figures are sketches and not drawn to scale.*


Given

- \text{horizontal distance } AB = 8\,\mathrm{m}
- \text{angle of elevation} = 60^\circ

To find

- \text{height of the building } h=BT

1. The building is vertical, so $\triangle ABT$ is right-angled at $B$. The height $BT$ is opposite to the angle of elevation and $AB=8$ m is adjacent, so use tangent. $\tan60^\circ=\dfrac{h}{8}$
2. Put $\tan60^\circ=\sqrt3$ and solve for $h$. $h=8\tan60^\circ=8\sqrt3\approx13.86\ \mathrm{m}$

h=8\sqrt3\approx13.86\,\mathrm{m}

## Exam focus

1. Angle of elevation or depression: draw the right triangle, choose tangent (or sine or cosine) and find a height or a distance, for example a $30^\circ$ elevation at 10 m from a flagstaff. (short) Asked in all three 2026 sets as a 4-mark question: Set B Q.2 (vii), Set D Q.2 (vii) (angle of depression of $60^\circ$ from a 20 m tower) and Set M Q.2 (ii). Book practice is Exercise 8.2 Q.3 to Q.11. Go to answer
2. Remember that the angle of depression equals the angle of elevation from the lower point, then use $\tan\theta=\dfrac{\text{opposite}}{\text{adjacent}}$. (short) Set D Q.2 (vii) is the depression form. The usual error is placing the angle at the top of the tower on the wrong side. Practice: Exercise 8.2 Q.4, Q.7, Q.9 and Q.11. Go to answer
3. Area of a triangle from two sides and the included angle: $\Delta=\dfrac12ab\sin\gamma$. (mcq) One MCQ in each of Set B (MCQ 8, the formula itself), Set M (MCQ 13, $10$, $12$ and $60^\circ$, answer $30\sqrt3$). Book practice is Exercise 8.4 Q.1 and Q.2. Go to answer
4. Use the law of sines $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}$ to find a sine or a side, and decide when a triangle is right-angled. (mcq) Set D MCQ 8 ($\alpha=30^\circ$, $a=5$, $b=10$ gives $\sin\beta=1$). Book practice is Exercise 8.3 Q.3 and Miscellaneous Exercise 8 Q.1 (ii). Go to answer
5. Solve an oblique triangle: choose the law of cosines (SAS or SSS) or the law of sines (ASA, AAS or SSA) and find all sides and angles. (long) Not asked in the 2026 papers, which tested only the simplest applications of this unit. It is the core of the book's Exercise 8.3 and Miscellaneous Exercise 8 Q.2, so it is the most likely longer question. Go to answer
6. Use the extended law of sines and the area formulae to find the radii $r$, $R$, $r_1$, $r_2$ and $r_3$ of the circles connected with a triangle. (short) No question from this part of the unit in the 2026 papers. Learn $r=\dfrac{\Delta}{s}$, $R=\dfrac{abc}{4\Delta}$ and $r_1=\dfrac{\Delta}{s-a}$ with Heron's formula; practice is Exercise 8.5 Q.10 to Q.12. Go to answer
7. Solve a three-dimensional problem in a cuboid or pyramid by picking the right-angled triangle that contains the required length or angle. (long) No question in the 2026 papers. Exercise 8.6 and the end-of-unit questions use this idea (diagonal of a cuboid, angle between a line and a plane). Go to answer

