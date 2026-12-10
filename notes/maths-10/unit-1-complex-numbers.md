# Mathematics, Class 10 — Complex numbers

*Class 10 Mathematics, unit 1, book pages 6–26*


Part of **[Mathematics, Class 10](https://fbisefold.vercel.app/maths-10)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/maths-10/unit-1-complex-numbers>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

Square roots of negative numbers do not exist among the real numbers, so a new number i = √(−1) is introduced and the complex numbers a + bi are built from it. This unit shows how to add, subtract, multiply and divide complex numbers, how to use the conjugate and the modulus, and how to draw complex numbers and their sums and products on the complex plane. It ends with solving equations and systems of equations that have complex values, with an application to electrical circuits.

### Learning outcomes (8)

- Recognise complex numbers, the conjugate and the modulus of a complex number.
- Apply basic operations on complex numbers.
- Define the commutative laws, associative laws and distributive laws for complex numbers.
- Recognise the additive and multiplicative identity and find the additive and multiplicative inverse of complex numbers.
- Find the real and imaginary parts of ((x1 +iy1)/(x2 +iy2))^{n} for n = ±1, ±2, …
- Find the solution of equations having complex values.
- Apply the geometric interpretation of complex numbers.
- Solve daily life problems involving complex numbers.

## Imaginary numbers

Until the sixteenth century, mathematicians were puzzled by the square roots of negative numbers. The equation x^{2} − 2 = 0 has the solutions √(2) and −√(2), but what are the solutions of x^{2} + 2 = 0? Imaginary numbers were defined to answer this. René Descartes was the first to stress the imaginary nature of such numbers. In the 16th century Gerolamo Cardano showed that a negative term inside a square root can lead to the solution of an equation. In the 18th century Carl Friedrich Gauss built on Cardano's ideas and developed the treatment of complex numbers in a plane, which established the modern basis of the term.

> **Interesting information**
> Gerolamo Cardano began his career as a doctor and studied, taught and wrote mathematics as a side line. He held important positions at the Universities of Pavia and Bologna in Italy and wrote many works on arithmetic, astronomy, physics and medicine.
>

Negative numbers do not have square roots in the real number system. A larger number system that contains the real numbers is therefore designed so that negative numbers do have square roots. It is called the **complex number system**, and it uses a number that is a square root of −1. We call this new number i.

Let us find the solution of x^{2} + 1 = 0.

1. Move the 1 to the right side. x^{2} = −1
2. Take the square root of both sides, with both signs. x = ±√(−1) = ±i

- **Imaginary unit** — The number i is the solution of x^{2} + 1 = 0. It is defined as i = √(−1), so that i^{2} = −1.

The square of a real number is never negative, so i is **not** a real number. It is called the imaginary unit. Using i we can write the square root of any negative number.

To express the roots of negative numbers in terms of i we use, in the complex numbers, the fact that

> √(−x) = √(−1) √(x) = i√(x)
>

When x is a positive real number and i is the imaginary unit, the number i√(x) is called a **pure imaginary number**.

#### Example: express each number in terms of i

Express each number in terms of i: (a) √(−5), (b) √(−9), (c) −√(−17), (d) −√(−64), (e) 3i × 5i, (f) √(−5) × √(−20).

#### (a)

1. Split off the factor −1 and use √(−1) = i. √(−5) = √(−1×5) = √(−1) × √(5) = i√(5) = √(5) i

#### (b)

1. 9 is a perfect square, so the root is a whole number. √(−9) = √(−1×9) = √(−1) × √(9) = i × 3 = 3i

#### (c)

1. The minus sign in front stays outside. −√(−17) = −√(−1×17) = −√(−1) × √(17) = −i√(17) = −√(17) i

#### (d)

1. √(64) = 8. −√(−64) = −√(−1×64) = −√(−1) × √(64) = −i√(64) = −8i

#### (e)

1. Multiply the numbers and the two i's, then use i^{2} = −1. 3i × 5i = 15i^{2} = 15 × (−1) = −15

#### (f)

1. Write each root in terms of i **first**, then multiply. √(−5) × √(−20) = √(−1×5) × √(−1×20) = (√(−1) × √(5)) × (√(−1) × √(20))
2. Collect the i's: i × i = i^{2} = −1. = i√(5) × i√(20) = i^{2}√(5×20) = −1 × √(100) = −10

(a) √(5) i (b) 3i (c) − √(17) i (d) − 8i (e) − 15 (f) − 10

> **Note**
> We prefer to write
>
> ia
>
> as
>
> ai
>
> , where
>
> a
>
> is a rational number. For a root such as
>
> i√(5)
>
> the book writes either
>
> i√(5)
>
> or
>
> √(5) i
>
> . Both mean the same number.
>

- **Imaginary number** — A number that can be written a + bi, where a and b are real numbers and b = 0.

> **Common mistake**
> In part (f) the answer is
>
> −10
>
> , not
>
> +10
>
> . Writing
>
> √(−5) × √(−20) = √(100) = 10
>
> is wrong. Always take out the
>
> i
>
> from each root before multiplying (see the multiplication section).
>

## Complex numbers

When a and b are real numbers and b is allowed to be 0, the number a + bi is said to be complex.

- **Complex number** — Any number that can be written in the form a + bi, where a and b are any real numbers and both a and b can be zero. a is the **real part** and b is the **imaginary part** (the coefficient of i).

#### Key facts

- The numbers 2 + 5i , 7 − 11i and 18i are imaginary because b = 0 in them, but they are also complex numbers.
- A complex number such as 5i , in which a = 0 and b = 0 , is an imaginary number with no real part. Such numbers are called pure imaginary numbers .
- The number 6 can be written 6 + 0i . So every real number is a complex number with 0 as its imaginary part.
- The set of complex numbers is denoted by C , and R ⊆ C .


![Tree diagram. Complex number a+bi splits into imaginary number (b not zero) and real number (b zero). Imaginary splits into mixed (a and b not zero) and pure imaginary (a zero). Real splits into irrational and rational.](images/unit-1-complex-numbers-fig01.svg)

*Every complex number a + bi is either imaginary ( b  = 0 ) or real ( b = 0 ). The imaginary numbers split into mixed numbers and pure imaginary numbers; the real numbers split into irrational and rational numbers.*


**Reading a and b from a number**

| Number | Real part a | Imaginary part b | Kind |
| --- | --- | --- | --- |
| 7 + 3i | 7 | 3 | imaginary (mixed) |
| −7i | 0 | −7 | pure imaginary |
| −(1)/(2)i | 0 | −(1)/(2) | pure imaginary |
| 4 | 4 | 0 | real (rational) |
| √(7) | √(7) | 0 | real (irrational) |

> **Remember**
> Test
>
> b
>
> first. If
>
> b = 0
>
> the number is real. If
>
> b = 0
>
> it is imaginary, and it is pure imaginary only when
>
> a = 0
>
> as well. Every real number and every imaginary number is a complex number.
>

## Addition and subtraction of complex numbers

Complex numbers obey the commutative, associative and distributive laws. So we add and subtract them as we do binomials. The sum and the difference of two complex numbers is again a complex number. If z_{1} = a + bi and z_{2} = c + di, then:

- **Sum** — Add the real parts to each other and the imaginary parts to each other: z_{1} + z_{2} = (a + bi) + (c + di) = (a + c) + (b + d)i.
- **Difference** — Subtract real part from real part and imaginary part from imaginary part: z_{1} − z_{2} = (a + bi) − (c + di) = (a − c) + (b − d)i.

#### Example: add and subtract

Simplify (a) (7 + 5i) + (4 + 3i), (b) (5 + 6i) − (7 − 4i).

#### (a)

1. Remove the brackets. (7 + 5i) + (4 + 3i) = 7 + 5i + 4 + 3i
2. Group the real parts and the imaginary parts. = 7 + 4 + 5i + 3i
3. Combine. = 11 + 8i

#### (b)

1. Remove the brackets. The minus sign changes both signs inside the second bracket. (5 + 6i) − (7 − 4i) = 5 + 6i − 7 + 4i
2. Group the real parts and the imaginary parts. = 5 − 7 + 6i + 4i
3. Combine. = −2 + 10i

(a) 11 + 8i (b) − 2 + 10i

> **Common mistake**
> When subtracting, the minus sign applies to the
>
> whole
>
> bracket. In
>
> (5 + 6i) − (7 − 4i)
>
> the imaginary part is
>
> 6 − (−4) = 10
>
> , not
>
> 6 − 4 = 2
>
> .
>

## Multiplication of complex numbers · Often examined

If $a+bi$ and $c+di$ are two complex numbers, their product is found with the distributive law.

### Derivation Product of two complex numbers

**Aim.** Find $(a+bi)(c+di)$ in the form $x+yi$.

1. Multiply each term of the first bracket by the second bracket. $(a+bi)(c+di)=a(c+di)+bi(c+di)$
2. Expand both parts. $=ac+adi+bci+bdi^2$
3. Replace $i^2$ by $-1$. $=ac+adi+bci-bd$
4. Collect the real terms and the imaginary terms. $=(ac-bd)+(ad+bc)i$

Result

(a+bi)(c+di)=(ac-bd)+(ad+bc)i

The product of two complex numbers is also a complex number. In practice, do not memorise this: expand as for binomials and put $i^2=-1$.

For complex numbers the property $\sqrt a\,\sqrt b=\sqrt{ab}$ does not hold in general. It does hold when $a$ is negative and $b$ is a non-negative number (and also when both are non-negative). It fails when **both** are negative.

To multiply square roots of negative numbers, we first express them in terms of $i$. For example:

> \sqrt{-3}\times\sqrt{-7}=\sqrt{-1}\sqrt3\times\sqrt{-1}\sqrt7=i\sqrt3\times i\sqrt7=i^2\sqrt{21}=-\sqrt{21}\quad\text{(correct)}
>

But $\sqrt{-2}\times\sqrt{-5}=\sqrt{(-2)(-5)}=\sqrt{10}$ is **wrong**, because both numbers under the roots are negative.

#### Example: multiply and simplify

Multiply and simplify: (a) $\sqrt{-2}\sqrt{-11}$, (b) $-2i\cdot5i$, (c) $-3i(2-8i)$, (d) $\sqrt{-9}\sqrt{-36}$, (e) $(3-2i)(1+5i)$, (f) $(5-i)(9-3i)$.

#### (a)

1. Write each root with $i$, then multiply. $\sqrt{-2}\sqrt{-11}=\sqrt{-1}\sqrt2\times\sqrt{-1}\sqrt{11}=i\sqrt2\times i\sqrt{11}=i^2\sqrt{2\times11}=-\sqrt{22}$

#### (b)

1. Multiply the numbers, then the $i$'s. $-2i\cdot5i=-10i^2=-10(-1)=10$

#### (c)

1. Distribute $-3i$ over the bracket. $-3i(2-8i)=-6i+24i^2$
2. Replace $i^2$ by $-1$ and write the real part first. $=-6i+24(-1)=-6i-24=-24-6i$

#### (d)

1. $\sqrt9=3$ and $\sqrt{36}=6$. $\sqrt{-9}\sqrt{-36}=\sqrt{-1}\sqrt9\times\sqrt{-1}\sqrt{36}=i\cdot3\times i\cdot6=18i^2=-18$

#### (e)

1. Expand with the distributive law (first by first, outer, inner, last). $(3-2i)(1+5i)=3+15i-2i-10i^2$
2. Put $i^2=-1$ and combine. $=3+13i-10(-1)=3+13i+10=13+13i$

#### (f)

1. Expand. $(5-i)(9-3i)=45-15i-9i+3i^2$
2. Put $i^2=-1$ and combine. $=45-24i+3(-1)=42-24i$

\text{(a) } -\sqrt{22}\quad\text{(b) } 10\quad\text{(c) } -24-6i\quad\text{(d) } -18\quad\text{(e) } 13+13i\quad\text{(f) } 42-24i

#### Worked example: find the mistake

A student writes $\sqrt{-3}\times\sqrt{-12}=\sqrt{(-3)(-12)}=\sqrt{36}=6$. Find the mistake and give the correct value. Then simplify $(2+3i)(2-3i)$.

1. The rule $\sqrt a\sqrt b=\sqrt{ab}$ was used with two negative numbers. That is not allowed. First write each root in terms of $i$. $\sqrt{-3}=i\sqrt3,\qquad\sqrt{-12}=i\sqrt{12}=2i\sqrt3$
2. Multiply and use $i^2=-1$. $\sqrt{-3}\times\sqrt{-12}=i\sqrt3\times2i\sqrt3=2i^2\times3=-6$
3. Check: $\sqrt{-3}\times\sqrt{-12}$ and $\sqrt{36}$ have opposite signs, so $6$ cannot be right. The product of two pure imaginary numbers is always real and negative or zero.
4. Second part: expand $(2+3i)(2-3i)$. $(2+3i)(2-3i)=4-6i+6i-9i^2=4-9(-1)=13$

\sqrt{-3}\times\sqrt{-12}=-6\ (\text{not }6);\qquad(2+3i)(2-3i)=13

> **Tip**
> A product such as
>
> (a+bi)(a-bi)
>
> has no imaginary part: the middle terms cancel and the result is
>
> a^2+b^2
>
> . This is used in division and for the conjugate.
>

## Powers of i · Often examined

To simplify higher powers of $i$ we use $i^2=-1$ and write the given power in terms of $i^2$. Consider:

| i^3=i^2\cdot i=(-1)\cdot i=-i | i^4=(i^2)^2=(-1)^2=1 |
| --- | --- |
| $i^5=i^4\cdot i=(i^2)^2\cdot i=(-1)^2\cdot i=i$ | $i^6=(i^2)^3=(-1)^3=-1$ |
| $i^7=i^6\cdot i=(i^2)^3\cdot i=(-1)^3\cdot i=-i$ | $i^8=(i^2)^4=(-1)^4=1$ |

The powers of $i$ cycle through the four values $i,\,-1,\,-i,\,1$.

**The cycle of four repeats forever**

| Power | i^1 | i^2 | i^3 | i^4 | i^5 | i^6 | i^7 | i^8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Value | $i$ | $-1$ | $-i$ | $1$ | $i$ | $-1$ | $-i$ | $1$ |

> **Method**
> Write the power as
>
> i^{2k}
>
> or
>
> i^{2k}\cdot i
>
> and use
>
> i^2=-1
>
> : an even power is
>
> (-1)^k
>
> , an odd power is
>
> (-1)^k\,i
>
> . The cycle repeats every 4 steps, so
>
> i^4=1
>
> and
>
> i^{4k}=1
>
> .
>

> **Key fact**
> Imaginary numbers appear in the field of engineering and the physical sciences.
>

#### Example: simplify powers of $i$

Simplify (a) $i^{11}$, (b) $i^{22}$, (c) $i^{61}$, (d) $i^{100}$.

#### (a)

1. Split $i^{11}$ into an even power times $i$. $i^{11}=(i^2)^5\,i=(-1)^5\,i=(-1)\,i=-i$

#### (b)

1. $22=2\times11$. $i^{22}=(i^2)^{11}=(-1)^{11}=-1$

#### (c)

1. $61=2\times30+1$. $i^{61}=(i^2)^{30}\,i=(-1)^{30}\,i=(1)\,i=i$

#### (d)

1. $100=2\times50$. $i^{100}=(i^2)^{50}=(-1)^{50}=1$

\text{(a) } -i\quad\text{(b) } -1\quad\text{(c) } i\quad\text{(d) } 1

#### Example: write in the form $a+ib$

Write in the form $a+ib$: (a) $2+i^3$, (b) $19+7i^2$, (c) $i^{12}+i^{15}$, (d) $4i^3+8i^6$.

#### (a)

1. Replace $i^3$ by $i^2\cdot i=-i$. $2+i^3=2+i^2\cdot i=2+(-1)\,i=2-i$

#### (b)

1. Replace $i^2$ by $-1$. The imaginary part is $0$. $19+7i^2=19+7(-1)=19-7=12+0i$

#### (c)

1. Write both powers with $i^2$. $i^{12}+i^{15}=(i^2)^6+(i^2)^7\,i=(-1)^6+(-1)^7\,i$
2. Evaluate. $=1+(-1)\,i=1-i$

#### (d)

1. Write both powers with $i^2$. $4i^3+8i^6=4i^2\cdot i+8(i^2)^3=4(-1)\,i+8(-1)^3$
2. Evaluate and write the real part first. $=-4i+8(-1)=-4i-8=-8-4i$

\text{(a) } 2-i\quad\text{(b) } 12+0i\quad\text{(c) } 1-i\quad\text{(d) } -8-4i

> **Tip**
> For
>
> (ki)^n
>
> remember that
>
> k
>
> is also raised to the power
>
> n
>
> :
>
> (3i)^3=27i^3=-27i
>
> and
>
> (2i)^4=16i^4=16
>
> . For
>
> (-i)^n
>
> write
>
> (-1)^n i^n
>
> .
>

## Conjugates of complex numbers

- **Conjugate** — The conjugate of a complex number is the complex number obtained by changing the sign of the imaginary part. It has the same real part, and an imaginary part of the same size but opposite sign. The conjugate of $a+ib$ is $a-ib$.

For example, the conjugate of $5+6i$ is $5-6i$ and the conjugate of $3-11i$ is $3+11i$. Commonly the complex number is denoted by $z$ and its conjugate by $\bar z$. For example, if $z=11+7i$ then

> \bar z=\overline{11+7i}=11-7i
>

#### Example: find the conjugate

Find the conjugate of (a) $5+9i$, (b) $13-5i$, (c) $-5-7i$, (d) $11i$.

1. Change only the sign of the imaginary part. $\overline{5+9i}=5-9i,\qquad\overline{13-5i}=13+5i$
2. For (c) the real part $-5$ stays. For (d), $11i=0+11i$, so the real part is $0$. $\overline{-5-7i}=-5+7i,\qquad\overline{11i}=-11i$

\text{(a) } 5-9i\quad\text{(b) } 13+5i\quad\text{(c) } -5+7i\quad\text{(d) } -11i

> **Remember**
> The conjugate of
>
> \bar z
>
> is
>
> z
>
> again, and a real number is its own conjugate (its imaginary part is
>
> 0
>
> ).
>

## Division of complex numbers · Often examined

Dividing complex numbers is a little more complicated than adding, subtracting and multiplying, because it is difficult to divide by an imaginary number. We need a term that, multiplied into the numerator and the denominator, removes the imaginary part of the denominator, so that we end with a real number in the denominator.

If $z_1=x_1+iy_1$ and $z_2=x_2+iy_2$ are two complex numbers, the division of $z_1$ by $z_2$ is written

> \dfrac{z_1}{z_2}=\dfrac{x_1+iy_1}{x_2+iy_2}\qquad\ldots\ \text{(i)}
>

To remove the imaginary part of the denominator, multiply the numerator and the denominator of (i) by the conjugate of $x_2+iy_2$, that is by $x_2-iy_2$:

> \dfrac{z_1}{z_2}=\dfrac{x_1+iy_1}{x_2+iy_2}\times\dfrac{x_2-iy_2}{x_2-iy_2}\qquad\ldots\ \text{(ii)}
>

After that we simplify the expression (ii). The denominator becomes $(x_2+iy_2)(x_2-iy_2)=x_2^2-i^2y_2^2=x_2^2+y_2^2$, which is real and positive.

#### Steps for dividing complex numbers

1. Find the conjugate of the complex number in the denominator.
2. Multiply the numerator and the denominator by this conjugate.
3. In the denominator use (a+b)(a-b)=a^2-b^2 and substitute i^2=-1 .
4. In the numerator use the distributive property and simplify.
5. Separate the real part and the imaginary part of the result.

#### Example: divide and simplify

Divide and simplify to the form $a+ib$: (a) $\dfrac{-7+3i}{2-5i}$, (b) $\dfrac{11+5i}{10i}$, (c) $\dfrac{1-7i}{3+4i}$.

#### (a)

1. The denominator is $2-5i$, so multiply the top and bottom by its conjugate $2+5i$. $\dfrac{-7+3i}{2-5i}\times\dfrac{2+5i}{2+5i}=\dfrac{(-7+3i)(2+5i)}{(2)^2-(5i)^2}$
2. Expand the numerator. $(-7+3i)(2+5i)=-14-35i+6i+15i^2=-14-29i-15=-29-29i$
3. Find the denominator. $4-25i^2=4+25=29$
4. Divide each term by $29$. $\dfrac{-29-29i}{29}=-1-i$

#### (b)

1. Write $10i=0+10i$. Its conjugate is $-10i$. $\dfrac{11+5i}{10i}\times\dfrac{-10i}{-10i}=\dfrac{(11+5i)(-10i)}{(10i)(-10i)}$
2. Expand the numerator and the denominator. $=\dfrac{-110i-50i^2}{-100i^2}=\dfrac{-110i+50}{100}$
3. Split into real and imaginary parts and reduce. $=\dfrac{50}{100}-\dfrac{110}{100}i=\dfrac12-\dfrac{11}{10}i$

#### (c)

1. Multiply by the conjugate $3-4i$ of the denominator. $\dfrac{1-7i}{3+4i}\times\dfrac{3-4i}{3-4i}=\dfrac{(1-7i)(3-4i)}{(3)^2-(4i)^2}$
2. Expand the numerator. $(1-7i)(3-4i)=3-4i-21i+28i^2=3-25i-28=-25-25i$
3. Find the denominator. $9-16i^2=9+16=25$
4. Divide each term by $25$. $\dfrac{-25-25i}{25}=-1-i$

\text{(a) } -1-i\qquad\text{(b) } \dfrac12-\dfrac{11}{10}i\qquad\text{(c) } -1-i

#### Worked example: dividing and checking

Simplify $\dfrac{3+2i}{1-4i}$ to the form $a+bi$, and check the answer by multiplying back.

1. The conjugate of the denominator $1-4i$ is $1+4i$. Multiply the top and the bottom by it. $\dfrac{3+2i}{1-4i}\times\dfrac{1+4i}{1+4i}=\dfrac{(3+2i)(1+4i)}{(1)^2-(4i)^2}$
2. Expand the numerator. $(3+2i)(1+4i)=3+12i+2i+8i^2=3+14i-8=-5+14i$
3. Denominator: $1-16i^2=1+16=17$. $\dfrac{-5+14i}{17}=-\dfrac{5}{17}+\dfrac{14}{17}i$
4. Check: quotient times divisor must give back $3+2i$. $\left(-\dfrac{5}{17}+\dfrac{14}{17}i\right)(1-4i)=\dfrac{-5+20i+14i-56i^2}{17}=\dfrac{51+34i}{17}=3+2i\ \checkmark$

\dfrac{3+2i}{1-4i}=-\dfrac{5}{17}+\dfrac{14}{17}i

#### Check your understanding

- What is an imaginary number? A number a+bi with a,b real and b\neq0 .
- Is an imaginary number a real number? No. Its square can be negative, which is impossible for a real number.
- Examples of pure imaginary numbers: 5i , -7i , \tfrac13 i , 19i .
- **Pattern of the powers of i :** they repeat in the cycle i,-1,-i,1 .
- **Is (2-3i)(2-3i) imaginary?** (2-3i)^2=4-12i+9i^2=-5-12i . Its imaginary part is not zero, so it is not real.
- **If the conjugate of z is \bar z , is z\bar z a real number?** Yes: (a+bi)(a-bi)=a^2+b^2 , which is real.

## Properties of complex numbers

Let $z=a+bi$, $w=c+di$ and $v=e+fi$ be any three complex numbers. Then the following properties hold.

| Property | Law |
| --- | --- |
| $z+w=w+z$ | commutative law of addition |
| $z\times w=w\times z$ | commutative law of multiplication |
| $z+0=0+z=z$ | existence of the additive identity, where $0=0+0i$ |
| $z\times1=1\times z=z$ | existence of the multiplicative identity, where $1=1+0i$ |
| $(z+w)+v=z+(w+v)$ | associative law of addition |
| $(z\times w)\times v=z\times(w\times v)$ | associative law of multiplication |
| $z(w+v)=zw+zv$ | distributive law of multiplication over addition |
| $z(w-v)=zw-zv$ | distributive law of multiplication over subtraction |

The book states these laws for any three complex numbers and checks them with numbers in the Challenge below. They hold because the real part and the imaginary part of each number are real numbers, which already obey the same laws. The numbers $0=0+0i$ and $1=1+0i$ play the roles of the additive and multiplicative identities.

#### Challenge: verify the properties

Verify the properties above by taking $z=1+2i$, $w=3-i$ and $v=2+i$.

#### Commutative laws

1. Addition: add in both orders. $z+w=(1+2i)+(3-i)=4+i,\qquad w+z=(3-i)+(1+2i)=4+i$
2. Multiplication: expand both products. $zw=(1+2i)(3-i)=3-i+6i-2i^2=5+5i,\qquad wz=(3-i)(1+2i)=3+6i-i-2i^2=5+5i$

#### Identities

1. Add and multiply by $0=0+0i$ and $1=1+0i$. $z+0=1+2i=z,\qquad 0+z=z,\qquad z\times1=(1+2i)(1+0i)=1+2i=z$

#### Associative laws

1. Addition: group in two ways. $(z+w)+v=(4+i)+(2+i)=6+2i,\qquad z+(w+v)=(1+2i)+5=6+2i$
2. Multiplication: group in two ways. $(zw)v=(5+5i)(2+i)=10+5i+10i+5i^2=5+15i$
3. For the other grouping find $wv$ first. $wv=(3-i)(2+i)=6+3i-2i-i^2=7+i,\qquad z(wv)=(1+2i)(7+i)=7+i+14i+2i^2=5+15i$

#### Distributive laws

1. Left side: $w+v=5$. $z(w+v)=(1+2i)(5)=5+10i$
2. Right side: $zv=(1+2i)(2+i)=2+i+4i+2i^2=5i$. $zw+zv=(5+5i)+5i=5+10i$
3. Subtraction: $w-v=1-2i$. $z(w-v)=(1+2i)(1-2i)=1-4i^2=5,\qquad zw-zv=(5+5i)-5i=5$

\text{Both sides agree in every case, so all the properties hold for these numbers.}

> **Remember**
> These laws are why complex numbers can be handled with the ordinary rules of algebra, with the single extra rule
>
> i^2=-1
>
> .
>

## Additive inverse and equality

If $z=a+bi$ is a complex number, its **additive inverse** is $-z=-a-bi$. In the same way the additive inverse of $-z=-a-bi$ is $z=a+bi$. The sum of a complex number and its additive inverse is zero:

> z+(-z)=(a+bi)+(-a-bi)=a+bi-a-bi=0=0+0i
>

- **Equality of complex numbers** — Two complex numbers $a+bi$ and $c+di$ are equal if and only if $a=c$ and $b=d$: the real parts are equal and the imaginary parts are equal.

#### Example: additive inverse by comparing parts

Find the additive inverse of $3-2i$.

1. Let $a+bi$ be the additive inverse. Their sum must be zero. $(3-2i)+(a+bi)=0+0i$
2. Group the real parts and the imaginary parts. $(3+a)+(-2+b)i=0+0i$
3. Compare the real parts and the imaginary parts of both sides. $3+a=0\;\Rightarrow\;a=-3;\qquad -2+b=0\;\Rightarrow\;b=2$
4. So the additive inverse is $-3+2i$.

-3+2i

#### Direct method

Apply the rule that the additive inverse has the opposite sign for both parts. The additive inverse of $3-2i$ is $-3+2i$. Similarly the additive inverse of $-7+11i$ is $7-11i$.

> **Common mistake**
> Do not confuse the additive inverse
>
> -z
>
> with the conjugate
>
> \bar z
>
> . For
>
> z=3-2i
>
> :
>
> -z=-3+2i
>
> (both signs change) but
>
> \bar z=3+2i
>
> (only the sign of the imaginary part changes).
>

## Multiplicative inverse · Often examined

The multiplicative inverse of the complex number $a+bi$ (not zero) is $\dfrac{1}{a+bi}$.

> **Key fact**
> The product of a complex number and its multiplicative inverse is
>
> 1
>
> .
>

To write $\dfrac{1}{a+bi}$ with a real denominator, multiply the top and the bottom by the conjugate $a-bi$, exactly as in division. The example below shows the working.

#### Example: find the multiplicative inverse

Find the multiplicative inverse of $7-5i$ and verify it.

1. The inverse is $\dfrac1{7-5i}$. Multiply the top and the bottom by the conjugate $7+5i$. $\dfrac{1}{7-5i}\times\dfrac{7+5i}{7+5i}=\dfrac{7+5i}{(7)^2-(5i)^2}=\dfrac{7+5i}{49-25i^2}$
2. Replace $i^2$ by $-1$. $=\dfrac{7+5i}{49+25}=\dfrac{7+5i}{74}$
3. Split into the real and imaginary parts. $=\dfrac{7}{74}+\dfrac{5}{74}i$

#### Verification

1. Multiply the number by its inverse. $(7-5i)\left(\dfrac{7+5i}{74}\right)=\dfrac{(7)^2-(5i)^2}{74}=\dfrac{49-25i^2}{74}=\dfrac{49+25}{74}$
2. The product is $1$, as it should be. $=\dfrac{74}{74}=1$

\dfrac{1}{7-5i}=\dfrac{7}{74}+\dfrac{5}{74}i

> **Note**
> The book writes
>
> 49+25=84
>
> and gets
>
> \frac1{12}+\frac5{84}i
>
> . That is a slip:
>
> 49+25=74
>
> , so the inverse is
>
> \frac{7}{74}+\frac{5}{74}i
>
> , and the verification also gives
>
> \frac{74}{74}=1
>
> .
>

> **Tip**
> To show that two numbers are multiplicative inverses of each other (Exercise 1.2, Q2), multiply them. If the product is
>
> 1
>
> they are inverses, for example
>
> (2+3i)\cdot\dfrac{2-3i}{13}=\dfrac{4+9}{13}=1
>
> .
>

## Properties of the conjugate · Often examined

Three properties of conjugates are used again and again. The book checks each one with numbers; each check is shown below with a short note on why it works.

#### (a) $z\bar z$ is a real number

Multiplying a number by its conjugate removes the imaginary part: the two middle terms cancel and $i^2=-1$ makes the last term positive. So $z\bar z$ is always a real number. It equals $|z|^2$ (see the modulus section).

#### Example: $z\bar z$ for $z=7-6i$

For $z=7-6i$ find $\bar z$ and show that $z\bar z$ is real.

1. Change the sign of the imaginary part. $\bar z=\overline{7-6i}=7+6i$
2. Multiply. $z\bar z=(7-6i)(7+6i)=(7)^2-(6i)^2=49-36i^2$
3. Replace $i^2$ by $-1$. $=49+36=85$

z\bar z=85,\ \text{a real number}

#### (b) $\overline{z_1z_2}=\bar z_1\cdot\bar z_2$

Taking the conjugate of a product gives the same result as multiplying the two conjugates. The example below checks this by working out both sides.

#### Example: check with $z_1=1-2i$, $z_2=4+3i$

Verify $\overline{z_1z_2}=\bar z_1\cdot\bar z_2$ for $z_1=1-2i$ and $z_2=4+3i$.

1. Conjugates of the two numbers. $\bar z_1=1+2i,\qquad\bar z_2=4-3i$
2. Left side: first multiply, then take the conjugate. $z_1z_2=(1-2i)(4+3i)=4+3i-8i-6i^2=4-5i+6=10-5i,\qquad\overline{z_1z_2}=10+5i$
3. Right side: multiply the conjugates. $\bar z_1\bar z_2=(1+2i)(4-3i)=4-3i+8i-6i^2=4+5i+6=10+5i$
4. Both sides are $10+5i$. Hence $\overline{z_1z_2}=\bar z_1\cdot\bar z_2$.

\text{LHS}=\text{RHS}=10+5i

#### (c) $\overline{\left(\dfrac{z_1}{z_2}\right)}=\dfrac{\bar z_1}{\bar z_2}$

Taking the conjugate of a quotient gives the same result as dividing the two conjugates. The example below checks this by working out both sides.

#### Example: check with $z_1=-1+5i$, $z_2=2+i$

Verify $\overline{\left(\dfrac{z_1}{z_2}\right)}=\dfrac{\bar z_1}{\bar z_2}$ for $z_1=-1+5i$ and $z_2=2+i$.

1. Conjugates. $\bar z_1=-1-5i,\qquad\bar z_2=2-i$
2. Divide $z_1$ by $z_2$ using the conjugate of the denominator. $\dfrac{z_1}{z_2}=\dfrac{-1+5i}{2+i}\times\dfrac{2-i}{2-i}=\dfrac{-2+i+10i-5i^2}{(2)^2-(i)^2}=\dfrac{-2+11i+5}{4+1}=\dfrac{3+11i}{5}=\dfrac35+\dfrac{11}{5}i$
3. Left side: conjugate of the quotient. $\overline{\left(\dfrac{z_1}{z_2}\right)}=\dfrac35-\dfrac{11}{5}i$
4. Right side: divide the conjugates. $\dfrac{\bar z_1}{\bar z_2}=\dfrac{-1-5i}{2-i}\times\dfrac{2+i}{2+i}=\dfrac{-2-i-10i-5i^2}{(2)^2-(i)^2}=\dfrac{-2-11i+5}{5}=\dfrac35-\dfrac{11}{5}i$
5. Both sides are $\frac35-\frac{11}{5}i$.

\text{LHS}=\text{RHS}=\dfrac35-\dfrac{11}{5}i

> **In the exam**
> Exercise 1.2 Q5 asks you to show properties (b) and (c) for
>
> z_1=1-2i
>
> and
>
> z_2=2+i
>
> . Write the conjugates first, then work out both sides separately, and finish with the sentence 'Hence LHS = RHS'.
>

## Graphical representation of a complex number

In the complex number $z=a+ib$ there are two parts: $a$ is the real part and $b$ is the imaginary part associated with $i$. In the graphical representation, the real part of $z$ is taken along the $x$-axis and the imaginary part along the $y$-axis. They are called the **real axis** and the **imaginary axis**. The coordinate plane itself is called the **complex plane** or the **$z$-plane**.

> **Key fact**
> The complex number
>
> a+ib
>
> can be written as
>
> (a,b)
>
> :
>
> a
>
> is the real part and
>
> b
>
> is the imaginary part.
>

![The point $(a,b)$ on the complex plane stands for the number $a+bi$: go $a$ units along the real axis and $b$ units up the imaginary axis.](../../images-shared/chart/7a6cb85d50b8942b.png)

*The point $(a,b)$ on the complex plane stands for the number $a+bi$: go $a$ units along the real axis and $b$ units up the imaginary axis.*

#### Example: represent in the complex plane

Represent the numbers $2+3i$, $3-2i$, $-3+i$ and $-2-3i$ in the complex plane.

1. Write each number as a point $(a,b)$: the real part is the $x$-coordinate and the imaginary part is the $y$-coordinate. $2+3i=(2,3),\quad3-2i=(3,-2),\quad-3+i=(-3,1),\quad-2-3i=(-2,-3)$
2. Plot the four points. The first is in the first quadrant, the second in the fourth, the third in the second and the fourth in the third.

![The four numbers lie in the four different quadrants because of the signs of their real and imaginary parts.](../../images-shared/chart/85e11d3c72fd5ade.png)

*The four numbers lie in the four different quadrants because of the signs of their real and imaginary parts.*

(2,3),\ (3,-2),\ (-3,1),\ (-2,-3)

We observe that complex numbers appear in all four quadrants, because of the positive and negative signs of their real and imaginary parts.

> **Key fact**
> If
>
> x=0
>
> , then
>
> x+yi=yi
>
> is an imaginary number located on the vertical axis. If
>
> y=0
>
> , then
>
> x+yi=x
>
> is a real number located on the horizontal axis.
>

> **Key fact**
> The complex plane is also called the Argand diagram, after the French-Swiss mathematician Jean Robert Argand (1768 to 1822), who was the first to represent a complex number geometrically as a point in the plane.
>

## Absolute value (modulus) of a complex number · Often examined

Let $z=(a,b)=a+ib$ be a complex number. The absolute value or **modulus** of $z$, written $|z|$, is defined as

> |z|=\sqrt{a^2+b^2}
>

This is a real number. From the diagram it is clear that the modulus of a complex number is the distance $OP$ of the point $P(a,b)$ from the origin.

### Derivation Modulus as a distance

**Aim.** Show that the distance of $P(a,b)$ from the origin $O$ is $\sqrt{a^2+b^2}$.

![$|z|$ is the length $OP$, the hypotenuse of the right triangle with sides $a$ and $b$.](../../images-shared/chart/b0e6cc77b9a73849.png)

*$|z|$ is the length $OP$, the hypotenuse of the right triangle with sides $a$ and $b$.*

1. Drop a perpendicular from $P(a,b)$ to the real axis. It meets the axis at $(a,0)$ and makes a right-angled triangle with the origin.
2. The two sides at the right angle have lengths $a$ (along the real axis) and $b$ (the height). $OP$ is the hypotenuse.
3. Apply Pythagoras' theorem. $OP^2=a^2+b^2\;\Rightarrow\;OP=\sqrt{a^2+b^2}$

Result

|z|=OP=\sqrt{a^2+b^2}

The modulus is the length of the arrow from $O$ to $z$, so it is never negative, and it is $0$ only for $z=0$.

> **Key fact**
> If
>
> z=a+ib
>
> , then
>
> |z|=\sqrt{(\text{real part})^2+(\text{imaginary part})^2}
>
> , a real number. Do not include the
>
> i
>
> inside the square root: for
>
> z=4-7i
>
> the imaginary part is
>
> -7
>
> .
>

#### Example: find the absolute value

Find the absolute value of (a) $5i$, (b) $2$, (c) $4-7i$, (d) $-3+2i$.

1. (a) Write $5i=0+5i$. $|5i|=\sqrt{0^2+5^2}=\sqrt{25}=5$
2. (b) Write $2=2+0i$. $|2|=\sqrt{2^2+0^2}=\sqrt4=2$
3. (c) Real part $4$, imaginary part $-7$. $|4-7i|=\sqrt{(4)^2+(-7)^2}=\sqrt{16+49}=\sqrt{65}$
4. (d) Real part $-3$, imaginary part $2$. $|-3+2i|=\sqrt{(-3)^2+(2)^2}=\sqrt{9+4}=\sqrt{13}$

\text{(a) } 5\quad\text{(b) } 2\quad\text{(c) } \sqrt{65}\quad\text{(d) } \sqrt{13}

### Properties of modulus

If $z$ is a complex number, then the following properties hold:

> \text{(a) } |z|=|-z|=|\bar z|=|-\bar z|\qquad\text{(b) } \bar z\cdot z=|z|^2
>

The numbers $z$, $-z$, $\bar z$ and $-\bar z$ have the same real and imaginary parts apart from their signs. The modulus squares each part, so the signs do not matter and all four have the same modulus. Property (b) comes from multiplying $\bar z$ by $z$, as in the properties of the conjugate. The example below checks both properties for one number.

#### Example: check with $z=2-5i$

Verify (a) $|z|=|-z|=|\bar z|=|-\bar z|$ and (b) $\bar z\cdot z=|z|^2$ for $z=2-5i$.

#### (a)

1. Find the four numbers and their moduli. $|z|=\sqrt{(2)^2+(-5)^2}=\sqrt{29}$
2. Here $-z=-2+5i$ and $\bar z=2+5i$ and $-\bar z=-2-5i$. $|-z|=\sqrt{(-2)^2+(5)^2}=\sqrt{29},\quad|\bar z|=\sqrt{2^2+5^2}=\sqrt{29},\quad|-\bar z|=\sqrt{(-2)^2+(-5)^2}=\sqrt{29}$
3. All four are $\sqrt{29}$.

#### (b)

1. Multiply $\bar z=2+5i$ by $z=2-5i$. $\bar z\cdot z=(2+5i)(2-5i)=(2)^2-(5i)^2=4-25i^2=4+25=29$
2. Square the modulus. $|z|^2=\left(\sqrt{29}\right)^2=29$
3. The two are equal, so $\bar z\cdot z=|z|^2$.

\sqrt{29}\ \text{(all four)};\qquad\bar z\cdot z=|z|^2=29

#### Worked example: modulus, conjugate and negative on the plane

Plot $z=-3+4i$, its conjugate $\bar z$ and $-z$ on the complex plane. Find $|z|$ and show that the three points are the same distance from the origin.

1. Write $z$ as a point, then write $\bar z$ and $-z$. $z=(-3,4),\qquad\bar z=-3-4i=(-3,-4),\qquad-z=3-4i=(3,-4)$
2. The conjugate $\bar z$ is the mirror image of $z$ in the real axis. The number $-z$ has both signs changed.
3. Find the distance of $z$ from the origin. $|z|=\sqrt{(-3)^2+4^2}=\sqrt{9+16}=\sqrt{25}=5$
4. Find the moduli of the other two. $|\bar z|=\sqrt{(-3)^2+(-4)^2}=5,\qquad|-z|=\sqrt{3^2+(-4)^2}=5$
5. All three points lie at distance $5$ from $O$, as the property $|z|=|\bar z|=|-z|$ says.

![$z$, $\bar z$ and $-z$ all lie $5$ units from the origin. $\bar z$ mirrors $z$ in the real axis.](../../images-shared/chart/e42309e70f23bc0e.png)

*$z$, $\bar z$ and $-z$ all lie $5$ units from the origin. $\bar z$ mirrors $z$ in the real axis.*

|z|=|\bar z|=|-z|=5

## Real and imaginary parts of expressions · Often examined

To find the real and imaginary parts of an expression such as $(x+iy)^2$, $(x+iy)^{-1}$ or $\left(\dfrac{x_1+iy_1}{x_2+iy_2}\right)^n$, first reduce it to the single form $a+bi$. Then $a$ is the real part and $b$ is the imaginary part.

- For a positive power, expand the bracket with (p\pm q)^2=p^2\pm2pq+q^2 and put i^2=-1 .
- For a negative power, write the reciprocal: (1+2i)^{-2}=\dfrac{1}{(1+2i)^2} . Expand the denominator, then multiply the top and the bottom by the conjugate of the denominator.
- For a fraction, multiply the top and the bottom by the conjugate of the denominator, as in division.
- Read the real part a and the imaginary part b from a+bi . The imaginary part is the number multiplying i , without the i .

#### Example: real and imaginary parts

Find the real and imaginary parts of (a) $(2-3i)^2$, (b) $(1+2i)^{-2}$, (c) $\dfrac{(\sqrt2+i\sqrt3)^2}{1+i}$, (d) $\dfrac{(1-i)^2}{(1+i)^2}$.

#### (a)

1. Expand with $(p-q)^2=p^2-2pq+q^2$. $(2-3i)^2=(2)^2+(3i)^2-12i=4+9i^2-12i$
2. Replace $i^2$ by $-1$. $=4-9-12i=-5-12i$
3. Read off the parts. $\text{Real part}=-5,\qquad\text{Imaginary part}=-12$

#### (b)

1. A negative power is a reciprocal. $(1+2i)^{-2}=\dfrac{1}{(1+2i)^2}$
2. Expand the denominator. $(1+2i)^2=(1)^2+(2i)^2+4i=1+4i^2+4i=1-4+4i=-3+4i$
3. Multiply the top and the bottom by the conjugate $-3-4i$. $\dfrac{1}{-3+4i}\times\dfrac{-3-4i}{-3-4i}=\dfrac{-3-4i}{(-3)^2-(4i)^2}=\dfrac{-3-4i}{9+16}$
4. Split into the parts. $=-\dfrac{3}{25}-\dfrac{4}{25}i$
5. Read off the parts. $\text{Real part}=-\dfrac{3}{25},\qquad\text{Imaginary part}=-\dfrac{4}{25}$

#### (c)

1. Expand the numerator. $(\sqrt2+i\sqrt3)^2=2+3i^2+2i\sqrt2\sqrt3=2-3+2i\sqrt6=-1+2i\sqrt6$
2. Multiply the top and the bottom by the conjugate $1-i$ of the denominator. $\dfrac{-1+2i\sqrt6}{1+i}\times\dfrac{1-i}{1-i}=\dfrac{(-1+2i\sqrt6)(1-i)}{(1)^2-(i)^2}$
3. Expand the numerator and use $i^2=-1$. $(-1+2i\sqrt6)(1-i)=-1+i+2i\sqrt6-2i^2\sqrt6=(-1+2\sqrt6)+(1+2\sqrt6)i$
4. The denominator is $1-i^2=2$. $=\dfrac{-1+2\sqrt6}{2}+\dfrac{2\sqrt6+1}{2}\,i$
5. Read off the parts. $\text{Real part}=\dfrac{-1+2\sqrt6}{2},\qquad\text{Imaginary part}=\dfrac{2\sqrt6+1}{2}$

#### (d)

1. Expand both squares. $\dfrac{(1-i)^2}{(1+i)^2}=\dfrac{1+i^2-2i}{1+i^2+2i}=\dfrac{1-1-2i}{1-1+2i}$
2. Cancel $2i$ from the top and the bottom. $=\dfrac{-2i}{2i}=-1$
3. Read off the parts. $-1=-1+0i:\qquad\text{Real part}=-1,\qquad\text{Imaginary part}=0$

\text{(a) } -5,\,-12\quad\text{(b) } -\tfrac{3}{25},\,-\tfrac{4}{25}\quad\text{(c) } \tfrac{-1+2\sqrt6}{2},\,\tfrac{2\sqrt6+1}{2}\quad\text{(d) } -1,\,0

> **Tip**
> Sometimes the fraction simplifies without a conjugate. In (d), the top is
>
> -2i
>
> and the bottom is
>
> 2i
>
> , so they cancel at once. Look for this before multiplying by a conjugate.
>

> **Key fact**
> The imaginary part of
>
> a+bi
>
> is
>
> b
>
> , not
>
> bi
>
> . For
>
> -5-12i
>
> the imaginary part is
>
> -12
>
> .
>

## Geometrical representation of algebraic operations

Representing the algebraic operations on a graph makes the concepts easier to understand. Each complex number is drawn as an arrow (vector) from the origin to its point in the Argand plane.

### (i) Geometrical representation of addition

Geometrically, the addition of two complex numbers $z_1$ and $z_2$ can be visualised as the addition of vectors by the **parallelogram law**. The vector sum $z_1+z_2$ is represented by the diagonal of the parallelogram formed by the two original vectors. If two points $P$ and $Q$ represent the complex numbers $z_1$ and $z_2$ in the Argand plane, then the sum $z_1+z_2$ is represented by the point $R$ at the end of the diagonal $OR$ of the parallelogram $OPRQ$ having $OP$ and $OQ$ as two adjacent sides.


![Parallelogram OPRQ in the complex plane. Arrows from O to P (z1) and to Q (z2). The diagonal from O to R is z1 plus z2.](images/unit-1-complex-numbers-fig02.svg)

*Parallelogram law: OP and OQ are the adjacent sides and the diagonal OR is z_1+z_2 .*


### (ii) Geometrical representation of subtraction

The representation of the difference of two complex numbers is slightly more complicated than that of the sum. The easiest way is to think of the addition of a negative vector. To represent $z_1-z_2$, think of adding the negative vector: $z_1+(-z_2)$.

The negative vector is the same as the positive one, the only difference being that it points in the opposite direction. The difference vector $z_1-z_2$ is shown in the figure.


![Arrows from O for z1, z2 and minus z2. The diagonal of the parallelogram on z1 and minus z2 is z1 minus z2.](images/unit-1-complex-numbers-fig03.svg)

*z_1-z_2 is the diagonal of the parallelogram formed by z_1 and -z_2 . The vector -z_2 has the same length as z_2 but points the opposite way.*


> **Key fact**
> The vector representing the difference
>
> z_1-z_2
>
> may also be drawn joining the end point of
>
> z_2
>
> to the tip of
>
> z_1
>
> , instead of starting at the origin. This does not change the meaning of the difference.
>

> **Check point**
> To add three or more complex numbers, place the arrows head to tail: draw
>
> z_1
>
> , then
>
> z_2
>
> starting at the tip of
>
> z_1
>
> , then
>
> z_3
>
> starting at the tip of
>
> z_2
>
> . The arrow from
>
> O
>
> to the final tip is
>
> z_1+z_2+z_3
>
> . (Repeating the parallelogram law twice gives the same point.)
>

#### Example: sum and difference graphically

Represent the sum and difference of $z_1=4+2i$ and $z_2=2+3i$ graphically.

1. Write both numbers as points. $z_1=4+2i=(4,2),\qquad z_2=2+3i=(2,3)$
2. Add the real parts and the imaginary parts. $z_1+z_2=(4+2i)+(2+3i)=6+5i=(6,5)$
3. Subtract. $z_1-z_2=(4+2i)-(2+3i)=2-i=(2,-1)$
4. Draw the arrows $O\to z_1$, $O\to z_2$ and complete the parallelogram: its diagonal ends at $(6,5)$. For the difference, draw $-z_2=(-2,-3)$ and complete the parallelogram on $z_1$ and $-z_2$: its diagonal ends at $(2,-1)$.

![Sum: the diagonal of the parallelogram on $z_1$ and $z_2$ ends at $(6,5)$.](../../images-shared/chart/0274e8cec8bc20a2.png)

*Sum: the diagonal of the parallelogram on $z_1$ and $z_2$ ends at $(6,5)$.*

![Difference: add $-z_2$ to $z_1$. The diagonal ends at $(2,-1)$.](../../images-shared/chart/ae869ed3d3dce91f.png)

*Difference: add $-z_2$ to $z_1$. The diagonal ends at $(2,-1)$.*

z_1+z_2=6+5i,\qquad z_1-z_2=2-i

#### Worked example: sum and difference on the plane

Draw $z_1=3+i$ and $z_2=-1+3i$ on the complex plane. Find $z_1+z_2$ and $z_1-z_2$ and show them as diagonals of parallelograms.

1. Write the points. $z_1=(3,1),\qquad z_2=(-1,3)$
2. Add the real parts and the imaginary parts. $z_1+z_2=(3-1)+(1+3)i=2+4i=(2,4)$
3. Subtract. The negative of $z_2$ is $-z_2=1-3i=(1,-3)$. $z_1-z_2=(3+1)+(1-3)i=4-2i=(4,-2)$
4. Check: add the difference back to $z_2$. $(4-2i)+(-1+3i)=3+i=z_1\ \checkmark$
5. In the first figure the parallelogram on $z_1$ and $z_2$ has its fourth corner at $(2,4)$. In the second, the parallelogram on $z_1$ and $-z_2$ has its fourth corner at $(4,-2)$.

![$z_1+z_2=2+4i$ is the diagonal of the parallelogram on $z_1$ and $z_2$.](../../images-shared/chart/b4155e6fa8f681af.png)

*$z_1+z_2=2+4i$ is the diagonal of the parallelogram on $z_1$ and $z_2$.*

![$z_1-z_2=4-2i$ is the diagonal of the parallelogram on $z_1$ and $-z_2$.](../../images-shared/chart/fb4fc33c39b92eae.png)

*$z_1-z_2=4-2i$ is the diagonal of the parallelogram on $z_1$ and $-z_2$.*

z_1+z_2=2+4i,\qquad z_1-z_2=4-2i

### (iii) Geometrical representation of multiplication and division

Consider $z_1=4+3i$ and $z_2=2-2i$. Their product is

> z_1z_2=(4+3i)(2-2i)=8-8i+6i-6i^2=8-2i+6=14-2i=(14,-2)
>

The product $z_1z_2$ is shown in the figure.

![The product $z_1z_2=14-2i$ plotted with $z_1=4+3i$ and $z_2=2-2i$.](../../images-shared/chart/29c819d22842a3da.png)

*The product $z_1z_2=14-2i$ plotted with $z_1=4+3i$ and $z_2=2-2i$.*

Again, consider $z_1=4+6i$ and $z_2=-2i$. Then

> z_1\div z_2=(4+6i)\div(-2i)=-3+2i
>

The result is shown in the diagram.

![The quotient $z_1\div z_2=-3+2i$ plotted with $z_1=4+6i$ and $z_2=-2i$.](../../images-shared/chart/8eceacd6b70c4647.png)

*The quotient $z_1\div z_2=-3+2i$ plotted with $z_1=4+6i$ and $z_2=-2i$.*

**Working**

1. Check the quotient by dividing. Multiply the top and the bottom by the conjugate $2i$ of $-2i$. $\dfrac{4+6i}{-2i}\times\dfrac{2i}{2i}=\dfrac{8i+12i^2}{-4i^2}=\dfrac{8i-12}{4}=-3+2i$

## Applications; equations and factors with complex numbers · Often examined

### Applications of complex numbers

Complex numbers are used in many fields in real life. The major fields where complex numbers are used are:

- Electronics
- Electromagnetism
- Computer science engineering
- Civil engineering
- Mechanical engineering
- Control systems

In modelling and problem solving we find many equations whose roots are complex numbers. To deal with such problems we must have a conceptual understanding of complex numbers. In practice, negative numbers do not have square roots in the real number system. However, a larger number system that contains the real numbers is designed so that negative numbers do have square roots.

### Solving equations with complex roots

#### Example: solve $x^2+5=0$

Solve $x^2+5=0$.

1. Isolate $x^2$. $x^2=-5$
2. Take the square root of both sides, with both signs, and write the root of the negative number with $i$. $x=\pm\sqrt{-5}=\pm\sqrt{-1\times5}=\pm\sqrt{-1}\times\sqrt5=\pm\sqrt5\,i$
3. The solutions $+\sqrt5\,i$ and $-\sqrt5\,i$ are both pure imaginary numbers.

x=\pm\sqrt5\,i

> **Check point**
> Verify: put
>
> x=\sqrt5\,i
>
> in
>
> x^2+5
>
> . Then
>
> x^2=5i^2=-5
>
> , so
>
> x^2+5=-5+5=0
>
> . The solution
>
> x=-\sqrt5\,i
>
> gives
>
> (-\sqrt5\,i)^2=5i^2=-5
>
> in the same way.
>

Sometimes we need the factors of an expression, but in the real number system some expressions cannot be factorised. By using the properties of complex numbers, we can factorise them.

The same idea works for any sum of two squares. Because $i^2=-1$, write $a^2+b^2=a^2-(ib)^2$ and use $p^2-q^2=(p-q)(p+q)$ to get $a^2+b^2=(a+ib)(a-ib)$. In the real numbers a sum of two squares cannot be factorised, but in the complex numbers it is a product of two conjugate factors.

#### Example: factorise

Factorise (a) $z^2+9$, (b) $3z^2+5$.

#### (a)

1. Write $9=-9i^2$. $z^2+9=(z)^2-9i^2$
2. Write both terms as squares. $=(z)^2-(3i)^2$
3. Difference of two squares. $=(z-3i)(z+3i)$

#### (b)

1. Write $3z^2=(\sqrt3\,z)^2$ and $5=-i^2(\sqrt5)^2$. $3z^2+5=(\sqrt3)^2z^2-i^2(\sqrt5)^2$
2. Write both terms as squares. $=(\sqrt3\,z)^2-(i\sqrt5)^2$
3. Difference of two squares. $=(\sqrt3\,z-i\sqrt5)(\sqrt3\,z+i\sqrt5)$

\text{(a) } (z-3i)(z+3i)\qquad\text{(b) } (\sqrt3\,z-i\sqrt5)(\sqrt3\,z+i\sqrt5)

#### Worked example: factorise, then solve

Factorise $4x^2+49$ with complex numbers and use the factors to solve $4x^2+49=0$. Check one root.

1. Write $49=-49i^2$ and both terms as squares. $4x^2+49=(2x)^2-(7i)^2$
2. Difference of two squares. $=(2x-7i)(2x+7i)$
3. Set each factor equal to zero. $2x-7i=0\;\Rightarrow\;x=\dfrac{7}{2}i,\qquad2x+7i=0\;\Rightarrow\;x=-\dfrac{7}{2}i$
4. Check $x=\frac72 i$ in the original equation. $4\left(\dfrac72 i\right)^2+49=4\cdot\dfrac{49}{4}i^2+49=-49+49=0\ \checkmark$

4x^2+49=(2x-7i)(2x+7i);\qquad x=\pm\dfrac72\,i

> **Common mistake**
> A common error is
>
> x^2+25y^2=(x+5y)(x-5y)
>
> . That expands to
>
> x^2-25y^2
>
> . For a
>
> sum
>
> of squares the factors need
>
> i
>
> :
>
> x^2+25y^2=(x+5iy)(x-5iy)
>
> .
>

> **Tip**
> Do not forget that the solutions of
>
> x^2+k^2=0
>
> (with
>
> k>0
>
> ) come in pairs:
>
> x=ik
>
> and
>
> x=-ik
>
> .
>

## Electrical circuits and calculations with decimals

Engineers use complex numbers to describe electrical circuits. There are three basic quantities in a circuit: the flow of electric current $I$, the resistance to that flow $Z$, called **impedance**, and the electromotive force $E$, called **voltage**. They are related by the formula

> E=IZ
>

Electrical engineers use the letter $J$ (instead of $i$) for the imaginary unit, so $J^2=-1$.

#### Example: impedance of a circuit

Mr Waqas is an electrical engineer designing the circuits for a new office building. The current of the circuit is $(35-40J)$ amp and the voltage is $(430-330J)$ volts. Find the impedance $Z$ of the circuit.

Given

- I = (35-40J)\,\mathrm{A}
- E = (430-330J)\,\mathrm{V}

To find

- Z

1. Start from $E=IZ$ and solve for $Z$. $Z=\dfrac{E}{I}=\dfrac{430-330J}{35-40J}$
2. Multiply the top and the bottom by the conjugate $35+40J$ of the denominator. $Z=\dfrac{(430-330J)(35+40J)}{(35-40J)(35+40J)}$
3. Expand the numerator. $(430-330J)(35+40J)=15050+17200J-11550J-13200J^2=15050+5650J+13200=28250+5650J$
4. Expand the denominator. $(35)^2-(40J)^2=1225-1600J^2=1225+1600=2825$
5. Divide each term by $2825$. $Z=\dfrac{28250+5650J}{2825}=10+2J$
6. Check: $IZ=(35-40J)(10+2J)=350+70J-400J-80J^2=350-330J+80=430-330J=E\ \checkmark$

Z=(10+2J)\ \Omega

> **Note**
> The book's working has two slips: it writes
>
> 12200J
>
> instead of
>
> 17200J
>
> in the numerator, and it divides
>
> 2825+5650J
>
> by
>
> 2825
>
> to get
>
> 1+2J
>
> . The correct numerator is
>
> 28250+5650J
>
> , so
>
> Z=10+2J
>
> ohms, and the check above confirms it.
>

#### Example: sum, product and quotient

If $z_1=5.5+5i$ and $z_2=7.7+7i$, calculate (a) $z_1+z_2$, (b) $z_1z_2$, (c) $\dfrac{z_1}{z_2}$.

#### (a)

1. Add the real parts and the imaginary parts. $z_1+z_2=5.5+5i+7.7+7i=13.2+12i$

#### (b)

1. Expand. $z_1z_2=(5.5+5i)(7.7+7i)=42.35+38.5i+38.5i+35i^2$
2. Replace $i^2$ by $-1$. $=42.35+77i-35=7.35+77i$

#### (c)

1. Multiply the top and the bottom by the conjugate $7.7-7i$. $\dfrac{z_1}{z_2}=\dfrac{5.5+5i}{7.7+7i}\times\dfrac{7.7-7i}{7.7-7i}=\dfrac{(5.5+5i)(7.7-7i)}{(7.7)^2-(7i)^2}$
2. Numerator: the imaginary terms cancel. $42.35-38.5i+38.5i-35i^2=42.35+35=77.35$
3. Denominator. $59.29-49i^2=59.29+49=108.29$
4. Divide. $\dfrac{z_1}{z_2}=\dfrac{77.35}{108.29}=\dfrac57\approx0.714$

\text{(a) } 13.2+12i\quad\text{(b) } 7.35+77i\quad\text{(c) } \dfrac{77.35}{108.29}=\dfrac57

> **Note**
> The book writes the denominator as
>
> 53.9-49i^2=102.9
>
> . That is a slip:
>
> (7.7)^2=59.29
>
> , so the denominator is
>
> 108.29
>
> . Also
>
> z_1=\frac57z_2
>
> , so the quotient is exactly
>
> \frac57
>
> , which gives a quick check.
>

## Systems of equations with complex coefficients · Often examined

In this section we find the solution of equations in complex variables, with real or complex coefficients. Consider the equation

> pz+qw=r\qquad\ldots\ \text{(i)}
>

where $p$, $q$ and $r$ are complex numbers (every real number is a complex number). Equation (i) is called a **linear equation in two complex variables** $z$ and $w$. Two such equations

> p_1z+q_1w=r_1,\qquad p_2z+q_2w=r_2
>

together form a **system of linear equations** in the two variables $z$ and $w$. Linear equations in two variables are also called simultaneous linear equations.

#### Method

1. Multiply one or both equations by a number (real or complex) so that the coefficients of one variable become equal.
2. Subtract (or add) the equations to eliminate that variable and solve for the other.
3. Substitute back in one equation to find the first variable.
4. Check in both equations.

#### Example: solve a system

Solve $z+w=3i$ and $2z+3w=2$.

1. Number the equations. $z+w=3i\ \ldots\text{(i)},\qquad2z+3w=2\ \ldots\text{(ii)}$
2. Multiply equation (i) by $2$ to make the coefficient of $z$ equal to that in (ii). $2z+2w=6i\ \ldots\text{(iii)}$
3. Subtract (iii) from (ii). The $z$ terms cancel. $(2z+3w)-(2z+2w)=2-6i\;\Rightarrow\;w=2-6i$
4. Substitute $w=2-6i$ in (i) to find $z$. $z+2-6i=3i\;\Rightarrow\;z=3i-2+6i=9i-2$
5. Check in (ii). $2(9i-2)+3(2-6i)=18i-4+6-18i=2\ \checkmark$

z=-2+9i,\qquad w=2-6i

#### Worked example: a system with a complex coefficient

Solve $z+2w=4-i$ and $iz+w=i$.

1. Number the equations. $z+2w=4-i\ \ldots\text{(i)},\qquad iz+w=i\ \ldots\text{(ii)}$
2. From (ii), write $w$ in terms of $z$. $w=i-iz$
3. Substitute in (i). $z+2(i-iz)=4-i\;\Rightarrow\;z+2i-2iz=4-i$
4. Collect the $z$ terms on one side. $z(1-2i)=4-i-2i=4-3i$
5. Divide by $1-2i$ using its conjugate $1+2i$. $z=\dfrac{4-3i}{1-2i}\times\dfrac{1+2i}{1+2i}=\dfrac{4+8i-3i-6i^2}{1+4}=\dfrac{10+5i}{5}=2+i$
6. Find $w$ from $w=i-iz$. $w=i-i(2+i)=i-2i-i^2=i-2i+1=1-i$
7. Check in (i) and (ii). $z+2w=2+i+2-2i=4-i\ \checkmark,\qquad iz+w=2i+i^2+1-i=2i-1+1-i=i\ \checkmark$

z=2+i,\qquad w=1-i

> **Method**
> In a system with complex coefficients the working is the same as for real numbers. Only two extra habits are needed: replace
>
> i^2
>
> by
>
> -1
>
> , and clear a complex denominator with its conjugate.
>

## Formula sheet

**Imaginary unit**

$$ i=\sqrt{-1},\qquad i^2=-1 $$
$i$ is not a real number; it is the solution of $x^2+1=0$

**Root of a negative number**

$$ \sqrt{-x}=i\sqrt{x}\quad(x>0) $$
$x$ a positive real number; $i\sqrt x$ is a pure imaginary number

**Complex number**

$$ z=a+bi $$
$a$: real part, $b$: imaginary part; $b=0$ gives a real number, $a=0$ and $b\neq0$ a pure imaginary number

**Sum and difference**

$$ (a+bi)\pm(c+di)=(a\pm c)+(b\pm d)i $$
Add or subtract the real parts and the imaginary parts separately

**Product**

$$ (a+bi)(c+di)=(ac-bd)+(ad+bc)i $$
Found by the distributive law with $i^2=-1$

**Powers of $i$**

$$ i^2=-1,\quad i^3=-i,\quad i^4=1 $$
The values repeat in the cycle $i,-1,-i,1$; $i^{4k}=1$

**Conjugate**

$$ \overline{a+bi}=a-bi $$
Change the sign of the imaginary part only

**Division**

$$ \dfrac{x_1+iy_1}{x_2+iy_2}=\dfrac{x_1+iy_1}{x_2+iy_2}\times\dfrac{x_2-iy_2}{x_2-iy_2} $$
Multiply the top and the bottom by the conjugate of the denominator

**Equality**

$$ a+bi=c+di\iff a=c\ \text{and}\ b=d $$
Compare real parts and imaginary parts

**Additive inverse**

$$ -z=-a-bi,\qquad z+(-z)=0 $$
Both signs change

**Multiplicative inverse**

$$ \dfrac{1}{a+bi},\qquad z\cdot\dfrac1z=1 $$
$z\neq0$

**Product with the conjugate**

$$ z\bar z=a^2+b^2=|z|^2 $$
Always a real number, never negative

**Conjugate of a product and a quotient**

$$ \overline{z_1z_2}=\bar z_1\bar z_2,\qquad\overline{\left(\dfrac{z_1}{z_2}\right)}=\dfrac{\bar z_1}{\bar z_2} $$
$z_2\neq0$ in the quotient

**Modulus**

$$ |z|=\sqrt{a^2+b^2} $$
Distance of the point $(a,b)$ from the origin; $|z|=|-z|=|\bar z|=|-\bar z|$

**Parallelogram law**

$$ z_1+z_2\ \text{is the diagonal of the parallelogram on}\ z_1,z_2 $$
The difference $z_1-z_2$ is $z_1+(-z_2)$

**Sum of two squares**

$$ a^2+b^2=(a+ib)(a-ib) $$
Factorisation over the complex numbers

**Circuit law**

$$ E=IZ $$
$E$: voltage, $I$: current, $Z$: impedance; $J$ is used for the imaginary unit

## Key terms

- **Imaginary unit** — The number $i=\sqrt{-1}$, with $i^2=-1$.
- **Pure imaginary number** — A number $a+bi$ with $a=0$ and $b\neq0$, such as $5i$ or $i\sqrt{x}$ for $x>0$.
- **Imaginary number** — A number that can be written $a+bi$ with $a$ and $b$ real and $b\neq0$.
- **Complex number** — A number that can be written $a+bi$ with $a$ and $b$ real (either may be zero). The set of complex numbers is $\mathbb{C}$ and $\mathbb{R}\subseteq\mathbb{C}$.
- **Real part and imaginary part** — In $a+bi$, $a$ is the real part and $b$ is the imaginary part.
- **Equal complex numbers** — Numbers whose real parts are equal and whose imaginary parts are equal.
- **Conjugate** — The conjugate of $z=a+bi$ is $\bar z=a-bi$.
- **Modulus** — The absolute value $|z|=\sqrt{a^2+b^2}$ of $z=a+bi$: the distance of the point $(a,b)$ from the origin.
- **Additive identity** — The number $0=0+0i$, since $z+0=z$.
- **Multiplicative identity** — The number $1=1+0i$, since $z\times1=z$.
- **Additive inverse** — The number $-z$ with $z+(-z)=0$.
- **Multiplicative inverse** — The number $\dfrac1z$ with $z\cdot\dfrac1z=1$.
- **Complex plane (Argand diagram)** — The plane whose horizontal axis is the real axis and vertical axis the imaginary axis; $a+bi$ is the point $(a,b)$.
- **Parallelogram law** — The sum $z_1+z_2$ is the diagonal of the parallelogram whose adjacent sides are the vectors $z_1$ and $z_2$.
- **Linear equation in two complex variables** — An equation $pz+qw=r$ with $p,q,r$ complex numbers; two such equations form a system of simultaneous linear equations.
- **Impedance** — The resistance $Z$ to the flow of current in an electrical circuit, related by $E=IZ$.

## Exercise 1.1p. 12–13

Imaginary numbers and the four operations on complex numbers. Write square roots of negative numbers with $i$ first, replace $i^2$ by $-1$, and divide by multiplying the top and bottom by the conjugate of the denominator.

### Q1

Simplify and express in terms of $iy$.

**Solution**

**(i) $\sqrt{-3}$**

1. Split off $\sqrt{-1}=i$. $\sqrt{-3}=\sqrt{-1}\times\sqrt{3}=i\sqrt{3}$
2. Write in the form $iy$ with $y$ real. $\sqrt{-3}=\sqrt3\,i$

\sqrt3\,i

**(ii) $6\sqrt{-4}$**

1. Split off $\sqrt{-1}$ and take the square root of 4. $6\sqrt{-4}=6\sqrt{-1}\sqrt{4}=6\times i\times 2$
2. Multiply. $6\sqrt{-4}=12i$

12i

**(iii) $\sqrt{-\dfrac49}$**

1. Split off $\sqrt{-1}$. $\sqrt{-\dfrac49}=\sqrt{-1}\times\sqrt{\dfrac49}=i\times\dfrac23$
2. Write with $i$ at the end. $\sqrt{-\dfrac49}=\dfrac23\,i$

\dfrac23\,i

**(iv) $-\sqrt{-20}$**

1. Split off $\sqrt{-1}$ and simplify $\sqrt{20}=\sqrt{4\times5}=2\sqrt5$. $-\sqrt{-20}=-\sqrt{-1}\sqrt{20}=-i\times2\sqrt5$
2. Write in the form $iy$. $-\sqrt{-20}=-2\sqrt5\,i$

-2\sqrt5\,i

**(v) $4-\sqrt{-60}$**

1. Simplify the root: $\sqrt{60}=\sqrt{4\times15}=2\sqrt{15}$. $\sqrt{-60}=\sqrt{-1}\sqrt{60}=2\sqrt{15}\,i$
2. Substitute. $4-\sqrt{-60}=4-2\sqrt{15}\,i$

4-2\sqrt{15}\,i

**(vi) $\sqrt{-8}\sqrt{-2}$**

1. First write each root with $i$. Do not multiply under one root, because $\sqrt a\sqrt b=\sqrt{ab}$ fails when both numbers are negative. $\sqrt{-8}=2\sqrt2\,i,\qquad \sqrt{-2}=\sqrt2\,i$
2. Multiply and use $i^2=-1$. $\sqrt{-8}\sqrt{-2}=(2\sqrt2\,i)(\sqrt2\,i)=2\times2\,i^2=4(-1)=-4$

-4

**Book answer.** (i) $\sqrt3 i$ (ii) $12i$ (iii) $\frac23 i$ (iv) $-2\sqrt5 i$ (v) $4-2\sqrt{15}i$ (vi) $-4$ (agrees)

### Q2

Simplify.

**Solution**

**(i) $(4-i)+(5+5i)$**

1. Add real parts and imaginary parts separately. $(4+5)+(-1+5)i$
2. Simplify. $=9+4i$

9+4i

**(ii) $(7-6i)-(5-6i)$**

1. Remove the brackets; the sign of the second bracket changes. $7-6i-5+6i$
2. Combine real and imaginary parts. $=(7-5)+(-6+6)i=2$

2

**(iii) $(-2+8i)-(7+3i)$**

1. Subtract real parts and imaginary parts. $(-2-7)+(8-3)i$
2. Simplify. $=-9+5i$

-9+5i

**(iv) $(4-2i)-(5-2i)$**

1. Subtract real parts and imaginary parts. $(4-5)+(-2+2)i$
2. Simplify. $=-1$

-1

**(v) $(2+4i)(1+2i)$**

1. Multiply each term of the first bracket by each term of the second (distributive law). $2+4i+4i+8i^2$
2. Use $i^2=-1$ and collect terms. $=2+8i-8=-6+8i$

-6+8i

**(vi) $(1-4i)(2-3i)$**

1. Expand. $2-3i-8i+12i^2$
2. Use $i^2=-1$. $=2-11i-12=-10-11i$

-10-11i

**(vii) $-8i(2-2i)$**

1. Multiply $-8i$ by each term. $-16i+16i^2$
2. Use $i^2=-1$ and write the real part first. $=-16i-16=-16-16i$

-16-16i

**(viii) $(3+2i)^2$**

1. Use $(a+b)^2=a^2+2ab+b^2$. $9+12i+4i^2$
2. Use $i^2=-1$. $=9+12i-4=5+12i$

5+12i

**(ix) $(3-6i)(3+6i)$**

1. This is $(a-b)(a+b)=a^2-b^2$ with $a=3$, $b=6i$. $3^2-(6i)^2=9-36i^2$
2. Use $i^2=-1$. $=9+36=45$

45

**(x) $(-5-3i)^2$**

1. Take out the minus sign: $(-5-3i)^2=(5+3i)^2$. $(5+3i)^2=25+30i+9i^2$
2. Use $i^2=-1$. $=25+30i-9=16+30i$

16+30i

**(xi) $(1+\sqrt2\,i)(1-\sqrt3\,i)$**

1. Expand. $1-\sqrt3\,i+\sqrt2\,i-\sqrt6\,i^2$
2. Use $i^2=-1$ and collect real and imaginary parts. $=1+\sqrt6+(\sqrt2-\sqrt3)i$

1+\sqrt6+(\sqrt2-\sqrt3)i

**(xii) $(\sqrt2+i)(\sqrt2-i)$**

1. This is $(a+b)(a-b)=a^2-b^2$. $(\sqrt2)^2-i^2=2-(-1)$
2. Simplify. $=3$

3

**Book answer.** (i) $9+4i$ (ii) $2$ (iii) $-9+5i$ (iv) $-1$ (v) $-6+8i$ (vi) $-10-11i$ (vii) $-16-16i$ (viii) $5+12i$ (ix) $45$ (x) $16+30i$ (xi) $1+\sqrt6+(\sqrt2-\sqrt3)i$ (xii) $3$ (agrees)

### Q3

Simplify.

**Solution**

**(i) $i^9$**

1. Use $i^4=1$: write the power as a multiple of 4 plus a remainder. $i^9=(i^4)^2\cdot i=1\cdot i$
2. Result. $i^9=i$

i

**(ii) $i^{13}$**

1. $13=4\times3+1$. $i^{13}=(i^4)^3\cdot i=i$

i

**(iii) $i^{28}$**

1. $28=4\times7$, so there is no remainder. $i^{28}=(i^4)^7=1$

1

**(iv) $(-i)^{21}$**

1. An odd power of $-1$ is $-1$, so $(-i)^{21}=-i^{21}$. $(-i)^{21}=-i^{21}$
2. $21=4\times5+1$. $-i^{21}=-(i^4)^5\cdot i=-i$

-i

**(v) $(3i)^3$**

1. Cube the number and the $i$ separately. $(3i)^3=27\,i^3$
2. $i^3=i^2\cdot i=-i$. $27i^3=-27i$

-27i

**(vi) $(-2i)^4$**

1. An even power removes the minus sign. $(-2i)^4=(-2)^4\,i^4=16\,i^4$
2. $i^4=1$. $=16$

16

**Book answer.** (i) $i$ (ii) $i$ (iii) $1$ (iv) $-i$ (v) $-27i$ (vii) $16$

**Note.** The key labels the last answer "(vii)" but there are only six parts: its $16$ is the answer to part (vi). All answers agree.

### Q4

Simplify in the form of $a+bi$.

**Solution**

**(i) $9+i^6$**

1. $i^6=(i^2)^3=(-1)^3=-1$. $9+i^6=9-1$
2. Write in the form $a+bi$. $=8+0i$

8+0i

**(ii) $-17+i^5$**

1. $i^5=i^4\cdot i=i$. $-17+i^5=-17+i$

-17+i

**(iii) $i^4-13i$**

1. $i^4=1$. $i^4-13i=1-13i$

1-13i

**(iv) $i^5+21i$**

1. $i^5=i$. $i^5+21i=i+21i=22i$
2. In the form $a+bi$. $=0+22i$

0+22i

**(v) $i^5+i^7$**

1. $i^5=i$ and $i^7=i^4\cdot i^3=-i$. $i^5+i^7=i+(-i)$
2. They cancel. $=0+0i$

0

**(vi) $i^{74}-i^{100}$**

1. $74=4\times18+2$, so $i^{74}=i^2=-1$. Also $100=4\times25$, so $i^{100}=1$. $i^{74}-i^{100}=-1-1$
2. Simplify. $=-2+0i$

-2+0i

**Book answer.** (i) $8+0i$ (ii) $-17+i$ (iii) $1-13i$ (iv) $22i$ (v) $2i$ (vi) $-2$

**Note.** Part (v): as printed, $i^5+i^7=i+(-i)=0$, not $2i$. The key's $2i$ would be the answer to $i^5+i^9$ (or $i+i$), so it looks like a misprint in the question or the key. Checked by substitution: $i^5=i$, $i^7=-i$.

### Q5

Divide and simplify in the form of $a+bi$.

**Solution**

**(i) $\dfrac{3}{4-i}$**

1. Multiply the top and bottom by the conjugate of the denominator, $4+i$. $\dfrac{3}{4-i}\times\dfrac{4+i}{4+i}=\dfrac{3(4+i)}{4^2-i^2}$
2. Use $i^2=-1$ so the denominator becomes real. $=\dfrac{12+3i}{16+1}=\dfrac{12+3i}{17}$
3. Separate real and imaginary parts. $=\dfrac{12}{17}+\dfrac{3}{17}i$

\dfrac{12}{17}+\dfrac{3}{17}i

**(ii) $\dfrac{3i}{6+5i}$**

1. Multiply by the conjugate of $6+5i$, which is $6-5i$. $\dfrac{3i(6-5i)}{(6+5i)(6-5i)}=\dfrac{18i-15i^2}{36-25i^2}$
2. Use $i^2=-1$. $=\dfrac{18i+15}{36+25}=\dfrac{15+18i}{61}$
3. Separate the parts. $=\dfrac{15}{61}+\dfrac{18}{61}i$

\dfrac{15}{61}+\dfrac{18}{61}i

**(iii) $\dfrac{3-i\sqrt5}{3+i\sqrt5}$**

1. Multiply by the conjugate $3-i\sqrt5$ of the denominator. $\dfrac{(3-i\sqrt5)^2}{3^2-(i\sqrt5)^2}$
2. Expand the top: $(3-i\sqrt5)^2=9-6\sqrt5\,i+5i^2=4-6\sqrt5\,i$. The bottom is $9+5=14$. $=\dfrac{4-6\sqrt5\,i}{14}$
3. Divide both terms by 14 and reduce. $=\dfrac27-\dfrac{3\sqrt5}{7}i$

\dfrac27-\dfrac{3\sqrt5}{7}i

**(iv) $\dfrac{2+7i}{5i}$**

1. The conjugate of $5i=0+5i$ is $-5i$. $\dfrac{(2+7i)(-5i)}{(5i)(-5i)}=\dfrac{-10i-35i^2}{-25i^2}$
2. Use $i^2=-1$. $=\dfrac{35-10i}{25}$
3. Separate and reduce. $=\dfrac{35}{25}-\dfrac{10}{25}i=\dfrac75-\dfrac25i$

\dfrac75-\dfrac25i

**(v) $\dfrac{4+5i}{4-5i}$**

1. Multiply by the conjugate $4+5i$. $\dfrac{(4+5i)^2}{4^2-(5i)^2}=\dfrac{16+40i+25i^2}{16-25i^2}$
2. Use $i^2=-1$. $=\dfrac{16+40i-25}{16+25}=\dfrac{-9+40i}{41}$
3. Separate. $=-\dfrac{9}{41}+\dfrac{40}{41}i$

-\dfrac{9}{41}+\dfrac{40}{41}i

**(vi) $\dfrac{3+2i}{2+i}$**

1. Multiply by the conjugate $2-i$. $\dfrac{(3+2i)(2-i)}{(2+i)(2-i)}=\dfrac{6-3i+4i-2i^2}{4-i^2}$
2. Use $i^2=-1$. $=\dfrac{6+i+2}{4+1}=\dfrac{8+i}{5}$
3. Separate. $=\dfrac85+\dfrac15i$

\dfrac85+\dfrac15i

**(vii) $\dfrac{5+i}{1+2i}$**

1. Multiply by the conjugate $1-2i$. $\dfrac{(5+i)(1-2i)}{(1+2i)(1-2i)}=\dfrac{5-10i+i-2i^2}{1-4i^2}$
2. Use $i^2=-1$. $=\dfrac{5-9i+2}{1+4}=\dfrac{7-9i}{5}$
3. Separate. $=\dfrac75-\dfrac95i$

\dfrac75-\dfrac95i

**(viii) $\dfrac{a+ib}{a-ib}$**

1. Multiply by the conjugate $a+ib$. $\dfrac{(a+ib)^2}{a^2-(ib)^2}=\dfrac{a^2+2abi+b^2i^2}{a^2-b^2i^2}$
2. Use $i^2=-1$. $=\dfrac{a^2-b^2+2abi}{a^2+b^2}$
3. Separate. $=\dfrac{a^2-b^2}{a^2+b^2}+\dfrac{2ab}{a^2+b^2}i$

\dfrac{a^2-b^2}{a^2+b^2}+\dfrac{2ab}{a^2+b^2}i

**(ix) $\dfrac{1+i}{(1-i)^2}$**

1. First simplify the denominator. $(1-i)^2=1-2i+i^2=-2i$
2. The conjugate of $-2i$ is $2i$. $\dfrac{1+i}{-2i}=\dfrac{(1+i)(2i)}{(-2i)(2i)}=\dfrac{2i+2i^2}{-4i^2}$
3. Use $i^2=-1$. $=\dfrac{2i-2}{4}=-\dfrac12+\dfrac12i$

-\dfrac12+\dfrac12i

**(x) $\dfrac{(2+2i)^2}{(1+i)^2}$**

1. Write the fraction as a square: $2+2i=2(1+i)$. $\dfrac{(2+2i)^2}{(1+i)^2}=\left(\dfrac{2(1+i)}{1+i}\right)^2=2^2$
2. Result. $=4$
3. Check by the long method: numerator $(2+2i)^2=4+8i+4i^2=8i$, denominator $(1+i)^2=2i$. $\dfrac{8i}{2i}=4$

4

**Book answer.** (i) $\frac{12}{17}+\frac3{17}i$ (ii) $-\frac{15}{16}+\frac{18}{61}i$ (iii) $\frac27-\frac{3\sqrt5}7i$ (iv) $\frac75-\frac25i$ (v) $-\frac9{41}+\frac{40}{41}i$ (vi) $\frac85+\frac15i$ (vii) $\frac75-\frac95i$ (viii) $\frac{a^2-b^2}{a^2+b^2}+\frac{2ab}{a^2+b^2}i$ (ix) $-\frac12+\frac12i$ (x) $4$

**Note.** Part (ii): the key prints $-\frac{15}{16}$ for the real part. Working carefully, $3i(6-5i)=18i-15i^2=15+18i$ and the denominator is $36+25=61$, so the real part is $+\frac{15}{61}$. Check: $\left(\frac{15}{61}+\frac{18}{61}i\right)(6+5i)=\frac{90+75i+108i+90i^2}{61}=\frac{183i}{61}=3i$. The key has a misprint; all the other parts agree.

## Exercise 1.2p. 20–21

Additive and multiplicative inverses, conjugates and modulus, real and imaginary parts, and the Argand diagram. The product $z\bar z=|z|^2$ is real, and the inverse of $z$ is $\bar z/|z|^2$.

### Q1

Find the additive inverse of each complex number.

**Solution**

**(a) $-4+5i$**

1. The additive inverse of $z$ is $-z$: change the sign of both the real and the imaginary part. $-(-4+5i)=4-5i$
2. Check that the sum is zero. $(-4+5i)+(4-5i)=0+0i$

4-5i

**(b) $-3-3i$**

1. The additive inverse of $z$ is $-z$: change the sign of both the real and the imaginary part. $-(-3-3i)=3+3i$
2. Check that the sum is zero. $(-3-3i)+(3+3i)=0+0i$

3+3i

**(c) $5-5i$**

1. The additive inverse of $z$ is $-z$: change the sign of both the real and the imaginary part. $-(5-5i)=-5+5i$
2. Check that the sum is zero. $(5-5i)+(-5+5i)=0+0i$

-5+5i

**(d) $4i$**

1. The additive inverse of $z$ is $-z$: change the sign of both the real and the imaginary part. $-(4i)=-4i$
2. Check that the sum is zero. $(4i)+(-4i)=0+0i$

-4i

**Book answer.** (a) $4-5i$ (b) $3+3i$ (c) $-5+5i$ (d) $-4i$ (agrees)

### Q2

Show that each pair of complex numbers are multiplicative inverse of each other.

**Solution**

**(a) $2+3i,\ \dfrac{2-3i}{13}$**

1. Two numbers are multiplicative inverses when their product is 1. Multiply them. $(2+3i)\times\dfrac{2-3i}{13}=\dfrac{(2+3i)(2-3i)}{13}$
2. Use $(a+bi)(a-bi)=a^2+b^2$. $=\dfrac{4+9}{13}=\dfrac{13}{13}=1$
3. The product is 1, so they are multiplicative inverses of each other.

1

**(b) $5-4i,\ \dfrac{5+4i}{41}$**

1. Multiply the two numbers. $(5-4i)\times\dfrac{5+4i}{41}=\dfrac{(5-4i)(5+4i)}{41}$
2. Use $(a-bi)(a+bi)=a^2+b^2$. $=\dfrac{25+16}{41}=\dfrac{41}{41}=1$
3. The product is 1, so they are multiplicative inverses of each other.

1

**(c) $6+8i,\ \dfrac{3-4i}{50}$**

1. Multiply the two numbers. $(6+8i)\times\dfrac{3-4i}{50}=\dfrac{18-24i+24i-32i^2}{50}$
2. The imaginary terms cancel. Use $i^2=-1$. $=\dfrac{18+32}{50}=\dfrac{50}{50}=1$
3. The product is 1, so they are multiplicative inverses of each other.

1

### Q3

Find the multiplicative inverse of each complex number.

**Solution**

**(a) $1+i$**

1. The multiplicative inverse of $z$ is $\dfrac1z$. Write it and multiply the top and bottom by the conjugate of the denominator.
2. Conjugate of $1+i$ is $1-i$. $\dfrac{1}{1+i}\times\dfrac{1-i}{1-i}=\dfrac{1-i}{1-i^2}=\dfrac{1-i}{2}$
3. Separate the parts. $=\dfrac12-\dfrac12i$

\dfrac12-\dfrac12i

**(b) $7-3i$**

1. The multiplicative inverse of $z$ is $\dfrac1z$. Write it and multiply the top and bottom by the conjugate of the denominator.
2. Conjugate is $7+3i$. $\dfrac{1}{7-3i}\times\dfrac{7+3i}{7+3i}=\dfrac{7+3i}{49-9i^2}=\dfrac{7+3i}{58}$
3. Separate the parts. $=\dfrac{7}{58}+\dfrac{3}{58}i$

\dfrac{7}{58}+\dfrac{3}{58}i

**(c) $10-12i$**

1. The multiplicative inverse of $z$ is $\dfrac1z$. Write it and multiply the top and bottom by the conjugate of the denominator.
2. Conjugate is $10+12i$. $\dfrac{1}{10-12i}\times\dfrac{10+12i}{10+12i}=\dfrac{10+12i}{100-144i^2}=\dfrac{10+12i}{244}$
3. Separate the parts and reduce. $=\dfrac{10}{244}+\dfrac{12}{244}i=\dfrac{5}{122}+\dfrac{3}{61}i$

\dfrac{5}{122}+\dfrac{3}{61}i

**(d) $\dfrac{2}{5-i}$**

1. The multiplicative inverse of $z$ is $\dfrac1z$. Write it and multiply the top and bottom by the conjugate of the denominator.
2. The inverse of a fraction is its reciprocal, so no division by a complex number is needed. $\dfrac{1}{\;\dfrac{2}{5-i}\;}=\dfrac{5-i}{2}$
3. Separate the parts. $=\dfrac52-\dfrac12i$

\dfrac52-\dfrac12i

**(e) $\dfrac{-i}{2-3i}$**

1. The multiplicative inverse of $z$ is $\dfrac1z$. Write it and multiply the top and bottom by the conjugate of the denominator.
2. Take the reciprocal. $\dfrac{2-3i}{-i}$
3. Multiply the top and bottom by the conjugate of $-i$, which is $i$. $\dfrac{(2-3i)\,i}{(-i)(i)}=\dfrac{2i-3i^2}{-i^2}=\dfrac{2i+3}{1}$
4. Write in the form $a+bi$. $=3+2i$

3+2i

**(f) $a-bi$**

1. The multiplicative inverse of $z$ is $\dfrac1z$. Write it and multiply the top and bottom by the conjugate of the denominator.
2. Conjugate is $a+bi$. $\dfrac{1}{a-bi}\times\dfrac{a+bi}{a+bi}=\dfrac{a+bi}{a^2-b^2i^2}=\dfrac{a+bi}{a^2+b^2}$
3. Separate the parts. $=\dfrac{a}{a^2+b^2}+\dfrac{b}{a^2+b^2}i$

\dfrac{a}{a^2+b^2}+\dfrac{b}{a^2+b^2}i

**Book answer.** (a) $\frac12-\frac12i$ (b) $\frac7{58}+\frac3{58}i$ (c) $\frac5{122}+\frac3{61}i$ (d) $\frac52-\frac12i$ (e) $3+2i$ (f) $\frac{a}{a^2+b^2}+\frac{b}{a^2+b^2}i$ (agrees)

### Q4

Find the product of each complex number and its conjugate.

**Solution**

**(a) $4$**

1. The conjugate of $4$ is $4$. Multiply: $z\bar z=a^2+b^2$. $4\times4=16$
2. The product is a real number.

16

**(b) $1-i$**

1. The conjugate of $1-i$ is $1+i$. Multiply: $z\bar z=a^2+b^2$. $(1-i)(1+i)=1^2-i^2=1+1=2$
2. The product is a real number.

2

**(c) $7i$**

1. The conjugate of $7i$ is $-7i$. Multiply: $z\bar z=a^2+b^2$. $(7i)(-7i)=-49i^2=49$
2. The product is a real number.

49

**(d) $6-2i$**

1. The conjugate of $6-2i$ is $6+2i$. Multiply: $z\bar z=a^2+b^2$. $(6-2i)(6+2i)=36-4i^2=36+4=40$
2. The product is a real number.

40

**(e) $10+9i$**

1. The conjugate of $10+9i$ is $10-9i$. Multiply: $z\bar z=a^2+b^2$. $(10+9i)(10-9i)=100-81i^2=100+81=181$
2. The product is a real number.

181

**(f) $-4-11i$**

1. The conjugate of $-4-11i$ is $-4+11i$. Multiply: $z\bar z=a^2+b^2$. $(-4-11i)(-4+11i)=16-121i^2=16+121=137$
2. The product is a real number.

137

**Book answer.** (a) $16$ (b) $2$ (c) $49$ (d) $40$ (e) $181$ (f) $137$ (agrees)

**Note.** In each case the product $z\bar z=a^2+b^2$ is real and equals $|z|^2$.

### Q5

If $z_1=1-2i$ and $z_2=2+i$: (a) show that (i) $\overline{z_1z_2}=\bar z_1\cdot\bar z_2$, (ii) $\overline{\left(\dfrac{z_1}{z_2}\right)}=\dfrac{\bar z_1}{\bar z_2}$, (iii) $|z_1|=|-z_1|=|\bar z_1|=|-\bar z_1|$, (iv) $z_2\cdot\bar z_2=|z_2|^2$; (b) find (i) $|z_1+z_2|$, (ii) $|z_1z_2|$, (iii) $\left|\dfrac{z_1}{z_2}\right|$.

**Solution**

**a (i) Show that $\overline{z_1z_2}=\bar z_1\cdot\bar z_2$**

1. Given $z_1=1-2i$ and $z_2=2+i$. Find the product first. $z_1z_2=(1-2i)(2+i)=2+i-4i-2i^2=4-3i$
2. Conjugate of the product (LHS). $\overline{z_1z_2}=4+3i$
3. Now the conjugates: $\bar z_1=1+2i$, $\bar z_2=2-i$. Multiply them (RHS). $\bar z_1\bar z_2=(1+2i)(2-i)=2-i+4i-2i^2=4+3i$
4. LHS = RHS. $\overline{z_1z_2}=\bar z_1\cdot\bar z_2=4+3i$

**a (ii) Show that $\overline{\left(\dfrac{z_1}{z_2}\right)}=\dfrac{\bar z_1}{\bar z_2}$**

1. Divide first. $\dfrac{z_1}{z_2}=\dfrac{1-2i}{2+i}\times\dfrac{2-i}{2-i}=\dfrac{2-i-4i+2i^2}{4-i^2}=\dfrac{-5i}{5}=-i$
2. Conjugate of the quotient (LHS). $\overline{\left(\dfrac{z_1}{z_2}\right)}=\overline{-i}=i$
3. Now divide the conjugates (RHS). $\dfrac{\bar z_1}{\bar z_2}=\dfrac{1+2i}{2-i}\times\dfrac{2+i}{2+i}=\dfrac{2+i+4i+2i^2}{4-i^2}=\dfrac{5i}{5}=i$
4. LHS = RHS. $\overline{\left(\dfrac{z_1}{z_2}\right)}=\dfrac{\bar z_1}{\bar z_2}=i$

**a (iii) Show that $|z_1|=|-z_1|=|\bar z_1|=|-\bar z_1|$**

1. For $z_1=1-2i$ write the four numbers and use $|a+bi|=\sqrt{a^2+b^2}$. $z_1=1-2i,\quad -z_1=-1+2i,\quad \bar z_1=1+2i,\quad -\bar z_1=-1-2i$
2. Find each modulus. $|z_1|=\sqrt{1+4}=\sqrt5,\quad |-z_1|=\sqrt{1+4}=\sqrt5$
3. The other two. $|\bar z_1|=\sqrt{1+4}=\sqrt5,\quad |-\bar z_1|=\sqrt{1+4}=\sqrt5$
4. All four are equal. $|z_1|=|-z_1|=|\bar z_1|=|-\bar z_1|=\sqrt5$

**a (iv) Show that $z_2\cdot\bar z_2=|z_2|^2$**

1. For $z_2=2+i$, $\bar z_2=2-i$. $z_2\bar z_2=(2+i)(2-i)=4-i^2=5$
2. The modulus squared. $|z_2|^2=\left(\sqrt{2^2+1^2}\right)^2=5$
3. They are equal. $z_2\bar z_2=|z_2|^2=5$

**b (i) $|z_1+z_2|$**

1. Add the numbers. $z_1+z_2=(1-2i)+(2+i)=3-i$
2. Take the modulus. $|z_1+z_2|=\sqrt{3^2+(-1)^2}=\sqrt{10}$

\sqrt{10}

**b (ii) $|z_1z_2|$**

1. From part a (i), $z_1z_2=4-3i$. $z_1z_2=4-3i$
2. Take the modulus. $|z_1z_2|=\sqrt{4^2+(-3)^2}=\sqrt{25}=5$
3. Check: $|z_1||z_2|=\sqrt5\cdot\sqrt5=5$.

5

**b (iii) $\left|\dfrac{z_1}{z_2}\right|$**

1. From part a (ii), $\dfrac{z_1}{z_2}=-i$. $\left|\dfrac{z_1}{z_2}\right|=|0-i|=\sqrt{0+1}=1$
2. Check: $\dfrac{|z_1|}{|z_2|}=\dfrac{\sqrt5}{\sqrt5}=1$.

1

**Book answer.** b. (i) $\sqrt{10}$ (ii) $\sqrt{34}$ (iii) $1$

**Note.** Part b (ii): the key prints $\sqrt{34}$, but $z_1z_2=4-3i$ and $|4-3i|=\sqrt{16+9}=5$. Check by the product rule: $|z_1||z_2|=\sqrt5\cdot\sqrt5=5$. The key is misprinted ($\sqrt{34}$ would come from $3-5i$). Parts b (i) and b (iii) agree.

### Q6

Represent the numbers in the complex plane: (a) $-1-3i$ (b) $2+4i$ (c) $-3+2i$ (d) $2-3i$ (e) $2i$ (f) $-3i$ (g) $2$

**Solution**

1. A complex number $a+bi$ is the point $(a,b)$: the real part $a$ goes along the horizontal (real) axis and the imaginary part $b$ along the vertical (imaginary) axis.
2. $-1-3i$ is the point $(-1,-3)$.
3. $2+4i$ is the point $(2,4)$.
4. $-3+2i$ is the point $(-3,2)$.
5. $2-3i$ is the point $(2,-3)$.
6. $2i$ is the point $(0,2)$.
7. $-3i$ is the point $(0,-3)$.
8. $2$ is the point $(2,0)$.

![All seven numbers on the complex plane (Argand diagram). $2i$ and $-3i$ lie on the imaginary axis; $2$ lies on the real axis.](../../images-shared/chart/22ed3a31f112a6e5.png)

*All seven numbers on the complex plane (Argand diagram). $2i$ and $-3i$ lie on the imaginary axis; $2$ lies on the real axis.*

**Book answer.** Do yourself (no numerical answer given)

### Q7

Separate into real and imaginary parts of each complex number.

**Solution**

**(a) $(\sqrt2-\sqrt3\,i)^2$**

1. Use $(a-b)^2=a^2-2ab+b^2$. $2-2\sqrt6\,i+3i^2$
2. Use $i^2=-1$. $=2-3-2\sqrt6\,i=-1-2\sqrt6\,i$

\text{Re}=-1,\ \text{Im}=-2\sqrt6

**(b) $(\sqrt2+i)^2$**

1. Use $(a+b)^2=a^2+2ab+b^2$. $2+2\sqrt2\,i+i^2$
2. Use $i^2=-1$. $=1+2\sqrt2\,i$

\text{Re}=1,\ \text{Im}=2\sqrt2

**(c) $\dfrac{(2+3i)^2}{1-3i}$**

1. Square the numerator. $(2+3i)^2=4+12i+9i^2=-5+12i$
2. Multiply the top and bottom by the conjugate $1+3i$. $\dfrac{-5+12i}{1-3i}\times\dfrac{1+3i}{1+3i}=\dfrac{-5-15i+12i+36i^2}{1-9i^2}$
3. Use $i^2=-1$. $=\dfrac{-41-3i}{10}=-\dfrac{41}{10}-\dfrac{3}{10}i$
4. Check by multiplying back: $\left(-\dfrac{41}{10}-\dfrac{3}{10}i\right)(1-3i)=\dfrac{-41+123i-3i+9i^2}{10}=\dfrac{-50+120i}{10}=-5+12i$.

\text{Re}=-\dfrac{41}{10},\ \text{Im}=-\dfrac{3}{10}

**(d) $\left[\dfrac12+\dfrac{\sqrt3}{2}i\right]^2$**

1. Use $(a+b)^2=a^2+2ab+b^2$. $\dfrac14+2\cdot\dfrac12\cdot\dfrac{\sqrt3}{2}i+\dfrac34i^2=\dfrac14+\dfrac{\sqrt3}{2}i-\dfrac34$
2. Collect the terms. $=-\dfrac12+\dfrac{\sqrt3}{2}i$

\text{Re}=-\dfrac12,\ \text{Im}=\dfrac{\sqrt3}{2}

**(e) $\dfrac{1-i}{i^2}$**

1. $i^2=-1$. $\dfrac{1-i}{-1}=-1+i$

\text{Re}=-1,\ \text{Im}=1

**(f) $\dfrac{1}{i(1-i)^2}$**

1. Simplify the denominator: $(1-i)^2=1-2i+i^2=-2i$. $i(1-i)^2=i(-2i)=-2i^2=2$
2. So the fraction is real. $\dfrac{1}{2}=\dfrac12+0i$

\text{Re}=\dfrac12,\ \text{Im}=0

**(g) $\dfrac{(1+i)^2}{(1-2i)^2}$**

1. $(1+i)^2=1+2i+i^2=2i$ and $(1-2i)^2=1-4i+4i^2=-3-4i$. $\dfrac{2i}{-3-4i}$
2. Multiply by the conjugate of the denominator, $-3+4i$. $\dfrac{2i(-3+4i)}{(-3-4i)(-3+4i)}=\dfrac{-6i+8i^2}{9-16i^2}$
3. Use $i^2=-1$. $=\dfrac{-8-6i}{25}=-\dfrac{8}{25}-\dfrac{6}{25}i$

\text{Re}=-\dfrac{8}{25},\ \text{Im}=-\dfrac{6}{25}

**Book answer.** (a) Re $=-1$, Im $=-2\sqrt6$ (b) Re $=1$, Im $=2\sqrt2$ (c) Re $=\frac{41}{10}$, Im $=-\frac3{10}$ (d) Re $=-\frac12$, Im $=\frac{\sqrt3}2$ (e) Re $=-1$, Im $=1$ (f) Re $=\frac12$, Im $=0$ (g) Re $=\frac{-8}{25}$, Im $=-\frac6{25}$

**Note.** Part (c): the key prints Re $=\frac{41}{10}$, but the real part is $-\frac{41}{10}$ (the numerator is $-5-36=-41$). The substitution check above gives back $-5+12i$ only with $-\frac{41}{10}$. All other parts agree.

### Q8

Taking any complex number show that: (a) $z\cdot\bar z$ is a real number. (b) $z^2+(\bar z)^2$ is a real number. (c) $(z-\bar z)^2$ is a real number. (d) $|z|$ and $|\bar z|$ are real numbers. (e) $z^2-(\bar z)^2$ is an imaginary number.

**Solution**

**(a) $z\cdot\bar z$ is a real number**

1. Take any complex number $z=a+bi$ with $a,b$ real. Then $\bar z=a-bi$. $z\bar z=(a+bi)(a-bi)$
2. Use $(x+y)(x-y)=x^2-y^2$ and $i^2=-1$. $=a^2-b^2i^2=a^2+b^2$
3. $a^2+b^2$ is a real number, so $z\bar z$ is real. For example, $z=2+3i$ gives $13$.

**(b) $z^2+(\bar z)^2$ is a real number**

1. Let $z=a+bi$, $\bar z=a-bi$. Square both. $z^2=a^2+2abi-b^2,\qquad \bar z^2=a^2-2abi-b^2$
2. Add. The imaginary terms cancel. $z^2+\bar z^2=2a^2-2b^2=2(a^2-b^2)$
3. This is a real number.

**(c) $(z-\bar z)^2$ is a real number**

1. Subtract. The real parts cancel. $z-\bar z=(a+bi)-(a-bi)=2bi$
2. Square it and use $i^2=-1$. $(z-\bar z)^2=4b^2i^2=-4b^2$
3. $-4b^2$ is a real number.

**(d) $|z|$ and $|\bar z|$ are real numbers**

1. Use $|a+bi|=\sqrt{a^2+b^2}$. $|z|=\sqrt{a^2+b^2},\qquad |\bar z|=|a-bi|=\sqrt{a^2+(-b)^2}=\sqrt{a^2+b^2}$
2. Both equal the square root of a non-negative real number, so both are real (and equal to each other).

**(e) $z^2-(\bar z)^2$ is an imaginary number**

1. With $z=a+bi$ as before, subtract. The real parts cancel. $z^2-\bar z^2=(a^2-b^2+2abi)-(a^2-b^2-2abi)=4abi$
2. This has real part 0 and imaginary part $4ab$, so it is a purely imaginary number (when $ab\neq0$, for example $z=2+3i$ gives $24i$).

**Note.** If $a=0$ or $b=0$ then $z^2-\bar z^2=4abi=0$, which is zero rather than imaginary; the result is for $z$ with $a\neq0$ and $b\neq0$.

### Q9

Represent sum and difference of complex numbers graphically.

**Solution**

**(i) $z_1=5+3i$ and $z_2=2-3i$**

1. Write the numbers as points. $z_1=(5,3),\quad z_2=(2,-3)$
2. Sum: add real parts and imaginary parts. $z_1+z_2=(5+2)+(3+-3)i=7+0i$
3. Difference: subtract real parts and imaginary parts. $z_1-z_2=(5-2)+(3--3)i=3+6i$
4. Sum: draw $z_1$ and $z_2$ as vectors from $O$, complete the parallelogram, and draw the diagonal from $O$. The diagonal is $z_1+z_2$.
5. Difference: draw $-z_2$ (the vector $z_2$ turned through $180^\circ$) and add it to $z_1$ by the parallelogram law. The diagonal is $z_1-z_2$.

![Sum: the diagonal of the parallelogram with sides $z_1$ and $z_2$.](../../images-shared/chart/fbf2b5cc26cc2300.png)

*Sum: the diagonal of the parallelogram with sides $z_1$ and $z_2$.*

![Difference: $z_1-z_2=z_1+(-z_2)$, the diagonal of the parallelogram with sides $z_1$ and $-z_2$.](../../images-shared/chart/d6ee24ef714f2a35.png)

*Difference: $z_1-z_2=z_1+(-z_2)$, the diagonal of the parallelogram with sides $z_1$ and $-z_2$.*

z_1+z_2=7+0i,\quad z_1-z_2=3+6i

**(ii) $z_1=-3+2i$ and $z_2=4+3i$**

1. Write the numbers as points. $z_1=(-3,2),\quad z_2=(4,3)$
2. Sum: add real parts and imaginary parts. $z_1+z_2=(-3+4)+(2+3)i=1+5i$
3. Difference: subtract real parts and imaginary parts. $z_1-z_2=(-3-4)+(2-3)i=-7-1i$
4. Sum: draw $z_1$ and $z_2$ as vectors from $O$, complete the parallelogram, and draw the diagonal from $O$. The diagonal is $z_1+z_2$.
5. Difference: draw $-z_2$ (the vector $z_2$ turned through $180^\circ$) and add it to $z_1$ by the parallelogram law. The diagonal is $z_1-z_2$.

![Sum: the diagonal of the parallelogram with sides $z_1$ and $z_2$.](../../images-shared/chart/4d7a3ed01599e18b.png)

*Sum: the diagonal of the parallelogram with sides $z_1$ and $z_2$.*

![Difference: $z_1-z_2=z_1+(-z_2)$, the diagonal of the parallelogram with sides $z_1$ and $-z_2$.](../../images-shared/chart/56c1176d9bea9950.png)

*Difference: $z_1-z_2=z_1+(-z_2)$, the diagonal of the parallelogram with sides $z_1$ and $-z_2$.*

z_1+z_2=1+5i,\quad z_1-z_2=-7-1i

### Q10

Represent product of complex numbers graphically.

**Solution**

**(i) $z_1=4+2i$ and $z_2=-2+3i$**

1. Multiply using the distributive law. $z_1z_2=(4+2i)(-2+3i)$
2. Expand and use $i^2=-1$. $=-8+12i-4i+6i^2$
3. Collect real and imaginary parts. $=-14+8i=(-14,8)$
4. Plot $z_1$, $z_2$ and the point $(-14,8)$, and join each to the origin.

![The product $z_1z_2$ as a point of the plane.](../../images-shared/chart/8edef364682d622a.png)

*The product $z_1z_2$ as a point of the plane.*

z_1z_2=-14+8i

**(ii) $z_1=-2+4i$ and $z_2=3-1i$**

1. Multiply using the distributive law. $z_1z_2=(-2+4i)(3-1i)$
2. Expand and use $i^2=-1$. $=-6+2i+12i-4i^2$
3. Collect real and imaginary parts. $=-2+14i=(-2,14)$
4. Plot $z_1$, $z_2$ and the point $(-2,14)$, and join each to the origin.

![The product $z_1z_2$ as a point of the plane.](../../images-shared/chart/ff8cba4668bb777c.png)

*The product $z_1z_2$ as a point of the plane.*

z_1z_2=-2+14i

### Q11

Represent $z_1\div z_2$ graphically when: (i) $z_1=6-4i$ and $z_2=3$ (ii) $z_1=-4-6i$ and $z_2=1+i$

**Solution**

**(i) $z_1=6-4i$ and $z_2=3$**

1. Divide each part by the real number 3. $z_1\div z_2=\dfrac{6-4i}{3}=\dfrac63-\dfrac43i$
2. Simplify. $=2-\dfrac43i$
3. Plot $z_1=(6,-4)$, $z_2=(3,0)$ and $z_1\div z_2=\left(2,-\dfrac43\right)$.

![The quotient $z_1\div z_2$ as a point of the plane.](../../images-shared/chart/48f6bb8b7954bf72.png)

*The quotient $z_1\div z_2$ as a point of the plane.*

z_1\div z_2=2-\dfrac{4}{3}i

**(ii) $z_1=-4-6i$ and $z_2=1+i$**

1. Multiply the top and bottom by the conjugate of $1+i$, which is $1-i$. $\dfrac{-4-6i}{1+i}\times\dfrac{1-i}{1-i}=\dfrac{-4+4i-6i+6i^2}{1-i^2}$
2. Use $i^2=-1$. $=\dfrac{-10-2i}{2}=-5-i$
3. Plot $z_1=(-4,-6)$, $z_2=(1,1)$ and $z_1\div z_2=(-5,-1)$.

![The quotient $z_1\div z_2$ as a point of the plane.](../../images-shared/chart/a345241d33a382fb.png)

*The quotient $z_1\div z_2$ as a point of the plane.*

z_1\div z_2=-5-i

## Exercise 1.3p. 24

Solving equations with complex roots, factorising a sum of squares, solving simultaneous equations in complex variables and the electrical impedance formula $E=IZ$.

### Q1

Solve: $x^2+7=0$

**Solution**

1. Move the constant to the right side. $x^2=-7$
2. Take the square root of both sides, remembering $\pm$. Write $\sqrt{-1}=i$. $x=\pm\sqrt{-7}=\pm\sqrt{-1}\sqrt{7}$
3. Simplify. $x=\pm\sqrt7\,i$
4. Check by substituting $x={r}i$: $x^2+{c}=({r})^2i^2+{c}=-{c}+{c}=0$.

x=\pm\sqrt7i

**Book answer.** $\{\pm\sqrt7i\}$ (agrees)

### Q2

Solve: $x^2+9=0$

**Solution**

1. Move the constant to the right side. $x^2=-9$
2. Take the square root of both sides, remembering $\pm$. Write $\sqrt{-1}=i$. $x=\pm\sqrt{-9}=\pm\sqrt{-1}\sqrt{9}$
3. Simplify. $x=\pm3\,i$
4. Check by substituting $x={r}i$: $x^2+{c}=({r})^2i^2+{c}=-{c}+{c}=0$.

x=\pm3i

**Book answer.** $\{\pm3i\}$ (agrees)

### Q3

Solve: $x^2+100=0$

**Solution**

1. Move the constant to the right side. $x^2=-100$
2. Take the square root of both sides, remembering $\pm$. Write $\sqrt{-1}=i$. $x=\pm\sqrt{-100}=\pm\sqrt{-1}\sqrt{100}$
3. Simplify. $x=\pm10\,i$
4. Check by substituting $x={r}i$: $x^2+{c}=({r})^2i^2+{c}=-{c}+{c}=0$.

x=\pm10i

**Book answer.** $\{\pm10i\}$ (agrees)

### Q4

Determine whether $1+2i$ is a solution of $x^2-2x+5=0$.

**Solution**

1. A number is a solution if substituting it makes the left side equal to 0.
2. Substitute $x=1+2i$. First $(1+2i)^2=1+4i+4i^2=-3+4i$. $(1+2i)^2-2(1+2i)+5=(-3+4i)-2-4i+5$
3. Collect real and imaginary parts. $=(-3-2+5)+(4-4)i=0$
4. The left side is 0, so $1+2i$ is a solution.

\text{Yes, }1+2i\text{ is a solution}

**Book answer.** Yes

### Q5

Determine whether $1-2i$ is a solution of $x^2-2x+5=0$.

**Solution**

1. A number is a solution if substituting it makes the left side equal to 0.
2. Substitute $x=1-2i$. First $(1-2i)^2=1-4i+4i^2=-3-4i$. $(1-2i)^2-2(1-2i)+5=(-3-4i)-2+4i+5$
3. Collect real and imaginary parts. $=(-3-2+5)+(-4+4)i=0$
4. The left side is 0, so $1-2i$ is a solution.

\text{Yes, }1-2i\text{ is a solution}

**Book answer.** Yes

### Q6

Determine whether $1-i$ is a solution of $x^2+2x+2=0$.

**Solution**

1. A number is a solution if substituting it makes the left side equal to 0.
2. Substitute $x=1-i$. First $(1-i)^2=1-2i+i^2=-2i$. $(1-i)^2+2(1-i)+2=-2i+2-2i+2$
3. Collect real and imaginary parts. $=4-4i\neq0$
4. The left side is not 0, so $1-i$ is not a solution.
5. (The roots of $x^2+2x+2=0$ are $-1\pm i$.)

\text{No}

**Book answer.** No

### Q7

Determine whether $i$ is a solution of $x^2+1=0$.

**Solution**

1. A number is a solution if substituting it makes the left side equal to 0.
2. Substitute $x=i$ and use $i^2=-1$. $i^2+1=-1+1=0$
3. The left side is 0, so $i$ is a solution.

\text{Yes, }i\text{ is a solution}

**Book answer.** Yes

### Q8

Factorize the expression: $x^2+16$

**Solution**

1. Write 16 as $-16i^2$ (since $i^2=-1$), so the sum of squares becomes a difference of squares. $x^2+16=x^2-16i^2=x^2-(4i)^2$
2. Use $a^2-b^2=(a-b)(a+b)$. $=(x-4i)(x+4i)$

(x-4i)(x+4i)

**Book answer.** $(x-4i)(x+4i)$ (agrees)

### Q9

Factorize the expression: $a^2+b^2$

**Solution**

1. Write $b^2=-b^2i^2$. $a^2+b^2=a^2-b^2i^2=a^2-(bi)^2$
2. Use $a^2-b^2=(a-b)(a+b)$. $=(a-bi)(a+bi)$

(a-bi)(a+bi)

**Book answer.** $(a-bi)(a+bi)$ (agrees)

### Q10

Factorize the expression: $x^2+25y^2$

**Solution**

1. Write $25y^2=-25y^2i^2=-(5yi)^2$. $x^2+25y^2=x^2-(5yi)^2$
2. Use $a^2-b^2=(a-b)(a+b)$. $=(x-5yi)(x+5yi)$

(x-5yi)(x+5yi)

**Book answer.** $(x-5yi)(x+5yi)$ (agrees)

### Q11

Solve the following system of linear equations. $z-4w=3i$ and $2z+3w=11-5i$

> \begin{aligned} z-4w&=3i \\ 2z+3w&=11-5i \end{aligned}
>

**Solution**

1. Label the equations. $z-4w=3i\ \cdots(1),\qquad 2z+3w=11-5i\ \cdots(2)$
2. Multiply (1) by 2 so the coefficients of $z$ match. $2z-8w=6i\ \cdots(3)$
3. Subtract (3) from (2). $(2z+3w)-(2z-8w)=(11-5i)-6i\;\Rightarrow\;11w=11-11i$
4. Divide by 11. $w=1-i$
5. Put $w$ into (1) to find $z$. $z-4(1-i)=3i\;\Rightarrow\;z=3i+4-4i=4-i$
6. Check in (2). $2(4-i)+3(1-i)=8-2i+3-3i=11-5i\ \checkmark$

z=4-i,\quad w=1-i

**Book answer.** $W=1-i$, $Z=4-i$ (agrees)

### Q12

Solve the following system of linear equations. $3z+(2+i)w=11-i$ and $(2-i)z-w=-1+i$

> \begin{aligned} 3z+(2+i)w&=11-i \\ (2-i)z-w&=-1+i \end{aligned}
>

**Solution**

1. Label the equations. $3z+(2+i)w=11-i\ \cdots(1),\qquad (2-i)z-w=-1+i\ \cdots(2)$
2. Multiply (2) by $(2+i)$ so that the $w$ terms have the same size. $(2+i)(2-i)z-(2+i)w=(2+i)(-1+i)$
3. Simplify: $(2+i)(2-i)=4-i^2=5$ and $(2+i)(-1+i)=-2+2i-i+i^2=-3+i$. $5z-(2+i)w=-3+i\ \cdots(3)$
4. Add (1) and (3). The $w$ terms cancel. $8z=(11-i)+(-3+i)=8$
5. Divide by 8. $z=1$
6. Put $z=1$ into (2) to find $w$. $(2-i)(1)-w=-1+i\;\Rightarrow\;w=2-i+1-i=3-2i$
7. Check in (1). $3(1)+(2+i)(3-2i)=3+6-4i+3i-2i^2=3+6-i+2=11-i\ \checkmark$

z=1,\quad w=3-2i

**Book answer.** $W=3-2i$, $Z=1$ (agrees)

### Q13

In an electrical circuit, the flow of the electric current $I$, the impedance $Z$ and the voltage $E$ are related by the formula $E=IZ$. Electrical engineers write $J$ for the imaginary unit. (a) Find $I$ for (i) $E=(70+220J)$ volts, $Z=(16+8J)$ ohms; (ii) $E=(85+110J)$ volts, $Z=(3-4J)$ ohms. (b) Find $Z$ for (i) $E=(-50+100J)$ volts, $I=(-6-2J)$ amp; (ii) $E=(100+10J)$ volts, $I=(-8+3J)$ amp. (c) Evaluate $\dfrac{1}{z-z^2}$ when $z=\dfrac{1-i}{10}$.

**Solution**

**a(i) Find $I$ when $E=(70+220J)$ volts and $Z=(16+8J)$ ohms.**

Given

- E = (70+220J)\ \mathrm{V}
- Z = (16+8J)\ \Omega

To find

- I

1. From $E=IZ$, the current is $I=E/Z$. $I=\dfrac{70+220J}{16+8J}$
2. Multiply the top and bottom by the conjugate of the denominator, $16-8J$ ($J$ is the imaginary unit, $J^2=-1$). $I=\dfrac{(70+220J)(16-8J)}{(16+8J)(16-8J)}$
3. Expand the top and the bottom. $=\dfrac{1120-560J+3520J-1760J^2}{256-64J^2}$
4. Use $J^2=-1$. $=\dfrac{1120+1760+2960J}{256+64}=\dfrac{2880+2960J}{320}$
5. Divide each term by 320. $I=9+\dfrac{37}{4}J\ \text{amp}$

I=\left(9+\dfrac{37}{4}J\right)\ \text{amp}

**a(ii) Find $I$ when $E=(85+110J)$ volts and $Z=(3-4J)$ ohms.**

Given

- E = (85+110J)\ \mathrm{V}
- Z = (3-4J)\ \Omega

To find

- I

1. $I=E/Z$. $I=\dfrac{85+110J}{3-4J}$
2. Multiply by the conjugate $3+4J$ of the denominator. $I=\dfrac{(85+110J)(3+4J)}{(3-4J)(3+4J)}=\dfrac{255+340J+330J+440J^2}{9-16J^2}$
3. Use $J^2=-1$. $=\dfrac{255-440+670J}{9+16}=\dfrac{-185+670J}{25}$
4. Divide each term by 25 and reduce. $I=-\dfrac{37}{5}+\dfrac{134}{5}J$
5. Check: $IZ=\dfrac{(-37+134J)(3-4J)}{5}=\dfrac{-111+148J+402J-536J^2}{5}=\dfrac{425+550J}{5}=85+110J=E$.

I=\left(-\dfrac{37}{5}+\dfrac{134}{5}J\right)\ \text{amp}

**b(i) Find $Z$ when $E=(-50+100J)$ volts and $I=(-6-2J)$ amp.**

Given

- E = (-50+100J)\ \mathrm{V}
- I = (-6-2J)\ \mathrm{A}

To find

- Z

1. From $E=IZ$, $Z=E/I$. $Z=\dfrac{-50+100J}{-6-2J}$
2. Multiply by the conjugate $-6+2J$ of the denominator. $Z=\dfrac{(-50+100J)(-6+2J)}{(-6-2J)(-6+2J)}=\dfrac{300-100J-600J+200J^2}{36-4J^2}$
3. Use $J^2=-1$. $=\dfrac{300-200-700J}{36+4}=\dfrac{100-700J}{40}$
4. Divide each term by 40. $Z=\dfrac52-\dfrac{35}{2}J$
5. Check: $IZ=(-6-2J)\left(\dfrac52-\dfrac{35}{2}J\right)=-15+105J-5J+35J^2=-50+100J=E$.

Z=\left(\dfrac52-\dfrac{35}{2}J\right)\ \Omega

**b(ii) Find $Z$ when $E=(100+10J)$ volts and $I=(-8+3J)$ amp.**

Given

- E = (100+10J)\ \mathrm{V}
- I = (-8+3J)\ \mathrm{A}

To find

- Z

1. $Z=E/I$. $Z=\dfrac{100+10J}{-8+3J}$
2. Multiply by the conjugate $-8-3J$. $Z=\dfrac{(100+10J)(-8-3J)}{(-8+3J)(-8-3J)}=\dfrac{-800-300J-80J-30J^2}{64-9J^2}$
3. Use $J^2=-1$. $=\dfrac{-800+30-380J}{64+9}=\dfrac{-770-380J}{73}$
4. Separate the parts. $Z=-\dfrac{770}{73}-\dfrac{380}{73}J$

Z=\left(-\dfrac{770}{73}-\dfrac{380}{73}J\right)\ \Omega

**c Evaluate $\dfrac{1}{z-z^2}$ when $z=\dfrac{1-i}{10}$.**

1. Find $z^2$. $z^2=\dfrac{(1-i)^2}{100}=\dfrac{1-2i+i^2}{100}=\dfrac{-2i}{100}=-\dfrac{i}{50}$
2. Find $z-z^2$ with a common denominator 50. $z-z^2=\dfrac{1-i}{10}+\dfrac{i}{50}=\dfrac{5-5i+i}{50}=\dfrac{5-4i}{50}$
3. Take the reciprocal. $\dfrac{1}{z-z^2}=\dfrac{50}{5-4i}$
4. Multiply by the conjugate $5+4i$. $=\dfrac{50(5+4i)}{25-16i^2}=\dfrac{250+200i}{41}$
5. Separate the parts. $=\dfrac{250}{41}+\dfrac{200}{41}i$
6. Check: $(5-4i)(250+200i)=1250+1000i-1000i-800i^2=2050=41\times50$, so $\dfrac{5-4i}{50}\times\dfrac{250+200i}{41}=1$.

\dfrac{250}{41}+\dfrac{200}{41}i

**Book answer.** a(i) $I=9+\frac{37}{4}J$; a(ii) $I=-\frac{37}{5}+\frac25J$; b(i) $Z=-\frac52-10J$; b(ii) $Z=-\frac{770}{73}-\frac{380}{73}J$; c $\frac{225}{41}+\frac{200}{41}i$

**Note.** Three key answers do not match the data. a(ii): $I=-\frac{37}{5}+\frac{134}{5}J$ (the key shows $\frac25J$; $\frac{-185+670J}{25}$ reduces to $\frac{134}{5}J$ and $IZ$ gives back $85+110J$). b(i): $Z=\frac52-\frac{35}{2}J$; the key\'s $-\frac52-10J$ times $I=-6-2J$ gives $-5+65J$, not $-50+100J$. c: $\frac{250}{41}+\frac{200}{41}i$; the key\'s $\frac{225}{41}$ fails the check $(z-z^2)\times\text{answer}=1$. Parts a(i) and b(ii) agree. Each of my answers was verified by multiplying back.

## Miscellaneous Exercise-1p. 25–26

Mixed practice on every skill of the unit: powers of $i$, conjugates, modulus, division, factorising a sum of squares and solving $ax^2+b=0$.

### Q1 (i)

$\sqrt{-1}$ is equal to:

- A. $1$
- B. $-1$
- **C. $i$** ← correct answer
- D. $-i$

**Why**

$i$ is defined as the square root of $-1$: $i=\sqrt{-1}$ and $i^2=-1$.

Option B is $i^2$, not $\sqrt{-1}$. Option D is $-i$, the other square root of $-1$.

**Book answer.** (c)

### Q1 (ii)

If $x<0$, then $\sqrt{x}$ is:

- A. Real
- **B. Complex** ← correct answer
- C. Irrational
- D. Rational

**Why**

For $x<0$ write $x=-k$ with $k>0$. Then $\sqrt{x}=\sqrt{-1}\sqrt{k}=i\sqrt{k}$, an imaginary number.

Every imaginary number $a+bi$ with $b\neq0$ is a complex number, so the answer is complex. It is not real, and so it is not rational or irrational (both are kinds of real number).

**Book answer.** (b)

### Q1 (iii)

Conjugate of $\sqrt{x}-i\sqrt{y}$ is:

- **A. $\sqrt{x}+i\sqrt{y}$** ← correct answer
- B. $x-iy$
- C. $x-y$
- D. $x+iy$

**Why**

The conjugate changes only the sign of the imaginary part. The real part is $\sqrt x$ and the imaginary part is $-\sqrt y$, so the conjugate is $\sqrt{x}+i\sqrt{y}$.

Options B and D change the numbers themselves ($x$ for $\sqrt x$), which is wrong.

**Book answer.** (a)

### Q1 (iv)

If $z=x+iy$, then $z\bar z$ is:

- A. Imaginary
- B. Complex
- **C. Non-negative number** ← correct answer
- D. Negative number

**Why**

$z\bar z=(x+iy)(x-iy)=x^2-i^2y^2=x^2+y^2$.

This is a real number that is never negative ($x^2+y^2\ge0$), so it is a non-negative number. It is real, so it is not imaginary.

**Book answer.** (c)

### Q1 (v)

$\sqrt{-25}+\sqrt[3]{8}$ is equal to:

- A. $-5+\sqrt8$
- **B. $2+5i$** ← correct answer
- C. $-5+2i$
- D. $2\sqrt2+5i$

**Why**

$\sqrt{-25}=\sqrt{-1}\sqrt{25}=5i$ and $\sqrt[3]{8}=2$.

> \sqrt{-25}+\sqrt[3]{8}=5i+2=2+5i
>

**Book answer.** (b)

### Q1 (vi)

$1+(-i)^9=\ ?$

- A. $1+i$
- B. $1+\sqrt{-1}$
- **C. $1-i$** ← correct answer
- D. $-i$

**Why**

An odd power of $-i$ keeps the minus sign: $(-i)^9=-i^9$. Since $9=4\times2+1$, $i^9=i$.

> 1+(-i)^9=1-i
>

**Book answer.** (c)

### Q1 (vii)

$\dfrac{2}{1-i}=\ ?$

- A. $\dfrac{1+i}{2}$
- B. $\dfrac{(1+i)^2}{2}$
- C. $1-i$
- **D. $1+i$** ← correct answer

**Why**

Multiply the top and bottom by the conjugate of the denominator.

> \dfrac{2}{1-i}\times\dfrac{1+i}{1+i}=\dfrac{2(1+i)}{1-i^2}=\dfrac{2(1+i)}{2}=1+i
>

**Book answer.** (d)

### Q1 (viii)

$(-xi)^{19}=\ ?$

- A. $-x^{19}i$
- **B. $x^{19}i$** ← correct answer
- C. $-i^{19}$
- D. $-x^{19}$

**Why**

An odd power keeps the minus sign: $(-xi)^{19}=-x^{19}i^{19}$. Now $19=4\times4+3$, so $i^{19}=i^3=-i$.

> (-xi)^{19}=-x^{19}(-i)=x^{19}i
>

**Book answer.** (b)

### Q1 (ix)

If $z=3+4i$, then $|z|^2$ is:

- A. $5$
- B. $\sqrt5$
- **C. $25$** ← correct answer
- D. $16$

**Why**

$|z|=\sqrt{3^2+4^2}=\sqrt{25}=5$, so $|z|^2=25$. (Option A is $|z|$ itself, not its square.)

**Book answer.** (c)

### Q1 (x)

The solution of $x^2+4=0$ is:

- A. $2i$
- B. $-2i$
- C. $\pm2$
- **D. $\pm2i$** ← correct answer

**Why**

$x^2=-4$, so $x=\pm\sqrt{-4}=\pm2i$. Options A and B give only one of the two roots; option C is the roots of $x^2-4=0$.

**Book answer.** (d)

### Q2

Simplify:

**Solution**

**a $(-2+4i)-(8-5i)$**

1. Remove the brackets. The sign of every term in the second bracket changes. $-2+4i-8+5i$
2. Collect real and imaginary parts. $=(-2-8)+(4+5)i=-10+9i$

-10+9i

**b $(-3+4i)+(-7i+4)$**

1. Add real parts and imaginary parts. $(-3+4)+(4-7)i$
2. Simplify. $=1-3i$

1-3i

**Book answer.** (a) $-10+9i$ (b) $1-3i$ (agrees)

### Q3

Find the product:

**Solution**

**a $(x+iy)(2+3i)$**

1. Multiply each term of the first bracket by each term of the second. $2x+3xi+2yi+3yi^2$
2. Use $i^2=-1$. $=2x-3y+3xi+2yi$
3. Group the real part and the imaginary part. $=(2x-3y)+(3x+2y)i$

(2x-3y)+(3x+2y)i

**b $(-3+6i)(-6+3i)$**

1. Expand. $18-9i-36i+18i^2$
2. Use $i^2=-1$. $=18-45i-18$
3. Simplify. $=-45i$

-45i

**Book answer.** (a) $2x-3y+(3x+2y)i$ (b) $-45i$ (agrees)

### Q4

Write in the form of $a+bi$, then find its conjugate:

**Solution**

**a $3\sqrt2-\sqrt{-7}$**

1. Write the root with $i$. $\sqrt{-7}=\sqrt7\,i$
2. So the number in the form $a+bi$ is $3\sqrt2-\sqrt7\,i$
3. The conjugate changes the sign of the imaginary part. $\overline{3\sqrt2-\sqrt7\,i}=3\sqrt2+\sqrt7\,i$

3\sqrt2-\sqrt7\,i;\quad \text{conjugate }3\sqrt2+\sqrt7\,i

**b $\sqrt{-2}$**

1. Write the root with $i$. $\sqrt{-2}=\sqrt2\,i=0+\sqrt2\,i$
2. The conjugate changes the sign of the imaginary part. $\overline{0+\sqrt2\,i}=0-\sqrt2\,i=-\sqrt2\,i$

0+\sqrt2\,i;\quad \text{conjugate }-\sqrt2\,i

**Book answer.** (a) $3\sqrt2-\sqrt7 i$ (b) $\sqrt2 i$

**Note.** The key gives only the number in the form $a+bi$; the conjugates are $3\sqrt2+\sqrt7i$ and $-\sqrt2i$.

### Q5

Find $z\cdot\bar z$:

**Solution**

**a $z=-\dfrac12+i$**

1. The conjugate is $\bar z=-\dfrac12-i$. Use $z\bar z=a^2+b^2$ with $a=-\dfrac12$, $b=1$. $z\bar z=\left(-\dfrac12\right)^2+1^2$
2. Add. $=\dfrac14+1=\dfrac54$

\dfrac54

**b $z=14-7i$**

1. Use $z\bar z=a^2+b^2$ with $a=14$, $b=-7$. $z\bar z=14^2+(-7)^2=196+49$
2. Add. $=245$

245

**Book answer.** (a) $\frac54$ (b) $245$ (agrees)

### Q6

Simplify:

**Solution**

**a $\dfrac{-3-i}{-3+i}$**

1. Multiply the top and bottom by the conjugate of the denominator, $-3-i$. $\dfrac{(-3-i)^2}{(-3+i)(-3-i)}=\dfrac{9+6i+i^2}{9-i^2}$
2. Use $i^2=-1$. $=\dfrac{8+6i}{10}$
3. Separate and reduce. $=\dfrac45+\dfrac35i$
4. Check by multiplying back: $\left(\dfrac45+\dfrac35i\right)(-3+i)=\dfrac{-12+4i-9i+3i^2}{5}=\dfrac{-15-5i}{5}=-3-i$.

\dfrac45+\dfrac35i

**b $\dfrac{1+3i}{i\sqrt5}$**

1. The conjugate of $i\sqrt5=0+\sqrt5\,i$ is $-i\sqrt5$. $\dfrac{(1+3i)(-i\sqrt5)}{(i\sqrt5)(-i\sqrt5)}=\dfrac{-i\sqrt5-3i^2\sqrt5}{-i^2\cdot5}$
2. Use $i^2=-1$. $=\dfrac{3\sqrt5-\sqrt5\,i}{5}$
3. Separate the parts. $=\dfrac{3\sqrt5}{5}-\dfrac{\sqrt5}{5}i$

\dfrac{3\sqrt5}{5}-\dfrac{\sqrt5}{5}i

**Book answer.** (a) $-\frac45-\frac35i$ (b) $\frac{3\sqrt5}{5}-\frac{\sqrt5 i}{5}$

**Note.** Part (a): the key prints $-\frac45-\frac35i$, but $\dfrac{-3-i}{-3+i}=\dfrac{3+i}{3-i}$ (multiply top and bottom by $-1$), which has a positive real part. Multiplying back, $\left(-\frac45-\frac35i\right)(-3+i)=\frac{12-4i+9i-3i^2}{5}=3+i\neq-3-i$, while $\frac45+\frac35i$ gives exactly $-3-i$. So the key has a sign slip. Part (b) agrees.

### Q7

Factorize:

**Solution**

**a $2x^2+18$**

1. Take out the common factor 2. $2x^2+18=2(x^2+9)$
2. Write $9=-9i^2=-(3i)^2$ to get a difference of squares. $=2\left(x^2-(3i)^2\right)$
3. Use $a^2-b^2=(a-b)(a+b)$. $=2(x-3i)(x+3i)$

2(x-3i)(x+3i)

**b $-x^2-25y^4$**

1. Take out the common factor $-1$. $-x^2-25y^4=-(x^2+25y^4)$
2. Write $25y^4=-(5y^2i)^2$, since $(5y^2i)^2=25y^4i^2=-25y^4$. $=-\left(x^2-(5y^2i)^2\right)$
3. Use $a^2-b^2=(a-b)(a+b)$. $=-(x-5y^2i)(x+5y^2i)$

-(x-5y^2i)(x+5y^2i)

**Book answer.** a. $2(x-3i)(x+3i)$; b. $-(x-5i)(x+5i)$

**Note.** Part b: the key prints $-(x-5i)(x+5i)$, which expands to $-(x^2+25)$. The question has $25y^4$, so the factors must contain $y^2$ as shown here. Part a agrees.

### Q8

Solve:

**Solution**

**a $3x^2+15=0$**

1. Divide by 3 and move the constant across. $x^2+5=0\;\Rightarrow\;x^2=-5$
2. Take square roots, with $\pm$. $x=\pm\sqrt{-5}=\pm\sqrt5\,i$
3. Check: $3(\sqrt5\,i)^2+15=3(5)(-1)+15=0$.
4. (Equivalently the factors are $3(x-\sqrt5\,i)(x+\sqrt5\,i)$, which is the form the key prints.)

x=\pm\sqrt5\,i

**b $6y^2+36=0$**

1. Divide by 6 and move the constant across. $y^2+6=0\;\Rightarrow\;y^2=-6$
2. Take square roots, with $\pm$. $y=\pm\sqrt{-6}=\pm\sqrt6\,i$
3. Check: $6(\sqrt6\,i)^2+36=6(6)(-1)+36=0$.
4. (The factors are $6(y-\sqrt6\,i)(y+\sqrt6\,i)$, the form the key prints.)

y=\pm\sqrt6\,i

**Book answer.** a. $3(x-\sqrt5 i)(x+\sqrt5 i)$; b. $6(x-\sqrt6 i)(x+\sqrt6 i)$

**Note.** The key gives the factorised form of each expression, which agrees with the roots $\pm\sqrt5i$ and $\pm\sqrt6i$ found here (the key writes $x$ in part b where the question uses $y$).

## FBISE 2026 questions

Questions from the FBISE SSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### FBISE SSC-II 2026 Annual I, Set B, MCQ 1 · 1 mark

If $z = 3 + 2i$, then $z + \bar{z}$ equals:

- **A. $6$** ← correct answer
- B. $4i$
- C. $6 + 4i$
- D. $0$

**Why**

If $z=3+2i$ then $\bar z=3-2i$, so $z+\bar z=(3+2i)+(3-2i)=6$. The imaginary parts cancel and the sum is real.

Option C, $6+4i$, adds $z$ to itself instead of to its conjugate. Option B, $4i$, is $z-\bar z$.

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (i) · 4 marks

Express the complex number $(3 + 4i) \div (5 - 2i)$ in the form $a + bi$.

**Solution**

1. The denominator is $5-2i$, so multiply the top and the bottom by its conjugate $5+2i$. $\dfrac{3+4i}{5-2i}\times\dfrac{5+2i}{5+2i}=\dfrac{(3+4i)(5+2i)}{(5)^2-(2i)^2}$
2. Expand the numerator and use $i^2=-1$. $(3+4i)(5+2i)=15+6i+20i+8i^2=15+26i-8=7+26i$
3. Find the denominator. $25-4i^2=25+4=29$
4. Divide each term by $29$ and write in the form $a+bi$. $\dfrac{7+26i}{29}=\dfrac{7}{29}+\dfrac{26}{29}i$

\dfrac{7}{29}+\dfrac{26}{29}i

### FBISE SSC-II 2026 Annual I, Set B, Q.3 OR · 8 marks

Solve the following system of equations:

**Solution**

##### Plan

The coefficients are complex numbers, but the method is the same as for real numbers: make the coefficients of $y$ equal in size and opposite in sign, add the equations to eliminate $y$, solve for $x$, then find $y$.

##### Solution

1. Label the equations. $(2+i)x+(1-i)y=3\ \cdots(1),\qquad (1+i)x-iy=2\ \cdots(2)$
2. Multiply (1) by $i$. Here $i(2+i)=2i-1$ and $i(1-i)=i+1$. $(-1+2i)x+(1+i)y=3i\ \cdots(3)$
3. Multiply (2) by $1-i$. Here $(1-i)(1+i)=2$ and $-i(1-i)=-i-1$. $2x-(1+i)y=2-2i\ \cdots(4)$
4. Add (3) and (4). The $y$ terms cancel. $(-1+2i+2)x=3i+2-2i\;\Rightarrow\;(1+2i)x=2+i$
5. Divide by $1+2i$ using its conjugate $1-2i$. $x=\dfrac{2+i}{1+2i}\times\dfrac{1-2i}{1-2i}=\dfrac{2-4i+i-2i^2}{1+4}=\dfrac{4-3i}{5}$
6. Put $x$ in (2) to find $y$. First $(1+i)x=\dfrac{(1+i)(4-3i)}{5}=\dfrac{4-3i+4i+3}{5}=\dfrac{7+i}{5}$. $-iy=2-\dfrac{7+i}{5}=\dfrac{3-i}{5}$
7. Multiply both sides by $i$, because $-i\cdot i=1$. $y=\dfrac{i(3-i)}{5}=\dfrac{3i+1}{5}=\dfrac{1+3i}{5}$
8. Check in (1). $(2+i)\dfrac{4-3i}{5}+(1-i)\dfrac{1+3i}{5}=\dfrac{11-2i}{5}+\dfrac{4+2i}{5}=3\ \checkmark$
9. Check in (2). $(1+i)\dfrac{4-3i}{5}-i\dfrac{1+3i}{5}=\dfrac{7+i}{5}+\dfrac{3-i}{5}=2\ \checkmark$

> **Tip**
> Check the answer in both equations. A slip with a sign or with
>
> i^2
>
> shows up at once.
>

x=\dfrac{4-3i}{5},\quad y=\dfrac{1+3i}{5}

### FBISE SSC-II 2026 Annual I, Set D, MCQ 1 · 1 mark

The product $(1 + i)(1 - i)$ gives:

- A. $0$
- **B. $2$** ← correct answer
- C. $1 - i$
- D. $1 + i$

**Why**

$(1+i)(1-i)=1-i^2=1-(-1)=2$. This is the product of a number and its conjugate, which is always real.

Option A, $0$, comes from treating $i^2$ as $+1$.

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (i) · 4 marks

Simplify: $\dfrac{(1 + i)}{(2 + i)(3 - i)}$ and express the answer in the form $a + bi$

**Solution**

1. Simplify the denominator first. $(2+i)(3-i)=6-2i+3i-i^2=6+i+1=7+i$
2. The expression is now $\dfrac{1+i}{7+i}$. Multiply the top and the bottom by the conjugate $7-i$. $\dfrac{1+i}{7+i}\times\dfrac{7-i}{7-i}=\dfrac{(1+i)(7-i)}{(7)^2-(i)^2}$
3. Expand the numerator. $(1+i)(7-i)=7-i+7i-i^2=7+6i+1=8+6i$
4. Find the denominator. $49-i^2=49+1=50$
5. Divide each term by $50$ and reduce. $\dfrac{8+6i}{50}=\dfrac{4}{25}+\dfrac{3}{25}i$

\dfrac{4}{25}+\dfrac{3}{25}i

### FBISE SSC-II 2026 Annual I, Set D, Q.3 OR · 8 marks

Find the values of x and y from:

**Solution**

##### Plan

The second coefficient of $y$ in the first equation is $1$, so it is easiest to find $y$ from the first equation and substitute it in the second.

##### Solution

1. Label the equations. $(1-2i)x+y=4\ \cdots(1),\qquad x+(2+i)y=5\ \cdots(2)$
2. From (1) write $y$ in terms of $x$. $y=4-(1-2i)x$
3. Substitute in (2). $x+(2+i)\left[4-(1-2i)x\right]=5$
4. Expand. Here $(2+i)(1-2i)=2-4i+i-2i^2=4-3i$. $x+8+4i-(4-3i)x=5$
5. Collect the $x$ terms. $(1-4+3i)x=5-8-4i\;\Rightarrow\;(-3+3i)x=-3-4i$
6. Divide by $-3+3i$. Change both signs, then multiply by the conjugate of $3-3i$. $x=\dfrac{3+4i}{3-3i}\times\dfrac{3+3i}{3+3i}=\dfrac{9+9i+12i+12i^2}{9+9}=\dfrac{-3+21i}{18}=\dfrac{-1+7i}{6}$
7. Find $y$. First $(1-2i)(-1+7i)=-1+7i+2i-14i^2=13+9i$. $y=4-\dfrac{13+9i}{6}=\dfrac{24-13-9i}{6}=\dfrac{11-9i}{6}$
8. Check in (2). $(2+i)(11-9i)=22-18i+11i+9=31-7i$. $x+(2+i)y=\dfrac{-1+7i}{6}+\dfrac{31-7i}{6}=\dfrac{30}{6}=5\ \checkmark$
9. Check in (1). $(1-2i)(-1+7i)=13+9i$. $(1-2i)x+y=\dfrac{13+9i}{6}+\dfrac{11-9i}{6}=\dfrac{24}{6}=4\ \checkmark$

x=\dfrac{-1+7i}{6},\quad y=\dfrac{11-9i}{6}

### FBISE SSC-II 2026 Annual I, Set M, MCQ 6 · 1 mark

The difference $(5 + 2i) - (3 + 7i)$ gives:

- **A. $2 - 5i$** ← correct answer
- B. $8 - 5i$
- C. $2 + 5i$
- D. $-2 - 5i$

**Why**

Subtract the real parts and the imaginary parts separately: $(5-3)+(2-7)i=2-5i$.

Option D, $-2-5i$, is $(3+7i)-(5+2i)$, with the subtraction in the wrong order. Option B adds the real parts instead of subtracting.

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (v) · 4 marks

Evaluate: $\dfrac{(1 + i)^2}{6 - 2i}$ and express the result in the form $a + bi$

**Solution**

1. Square the numerator. $(1+i)^2=1+2i+i^2=1+2i-1=2i$
2. The expression becomes $\dfrac{2i}{6-2i}$. Multiply the top and the bottom by the conjugate $6+2i$. $\dfrac{2i}{6-2i}\times\dfrac{6+2i}{6+2i}=\dfrac{2i(6+2i)}{(6)^2-(2i)^2}$
3. Expand the numerator. $2i(6+2i)=12i+4i^2=-4+12i$
4. Find the denominator. $36-4i^2=36+4=40$
5. Divide each term by $40$ and reduce. $\dfrac{-4+12i}{40}=-\dfrac{1}{10}+\dfrac{3}{10}i$

-\dfrac{1}{10}+\dfrac{3}{10}i

### FBISE SSC-II 2026 Annual I, Set M, Q.4 OR · 8 marks

Solve the following system of linear equations:

**Solution**

##### Plan

The coefficient of $y$ in the first equation is $-1$, so find $y$ from it and substitute in the second.

##### Solution

1. Label the equations. $(2+i)x-y=1\ \cdots(1),\qquad x+(1-i)y=2\ \cdots(2)$
2. From (1) write $y$ in terms of $x$. $y=(2+i)x-1$
3. Substitute in (2). $x+(1-i)\left[(2+i)x-1\right]=2$
4. Expand. Here $(1-i)(2+i)=2+i-2i-i^2=3-i$. $x+(3-i)x-(1-i)=2$
5. Collect the $x$ terms. $(4-i)x=2+1-i=3-i$
6. Divide by $4-i$ using its conjugate $4+i$. $x=\dfrac{3-i}{4-i}\times\dfrac{4+i}{4+i}=\dfrac{12+3i-4i-i^2}{16+1}=\dfrac{13-i}{17}$
7. Find $y$. First $(2+i)(13-i)=26-2i+13i-i^2=27+11i$. $y=\dfrac{27+11i}{17}-1=\dfrac{10+11i}{17}$
8. Check in (2). $(1-i)(10+11i)=10+11i-10i-11i^2=21+i$. $x+(1-i)y=\dfrac{13-i}{17}+\dfrac{21+i}{17}=\dfrac{34}{17}=2\ \checkmark$
9. Check in (1). $(2+i)x-y=\dfrac{27+11i}{17}-\dfrac{10+11i}{17}=\dfrac{17}{17}=1\ \checkmark$

x=\dfrac{13-i}{17},\quad y=\dfrac{10+11i}{17}

## Exam focus

1. Solve a system of two linear equations with complex coefficients, such as $(2+i)x+(1-i)y=3$ and $(1+i)x-iy=2$. (long) The 8-mark long question in all three 2026 new-syllabus sets (Set B Q.3 OR, Set D Q.3 OR, Set M Q.4 OR). Practise elimination and substitution, then check in both equations. The book's practice is Exercise 1.3, questions 11 and 12. Go to answer
2. Divide one complex number by another and write the answer in the form $a+bi$, for example $\dfrac{3+4i}{5-2i}$. (short) A 4-mark short question in all three sets (Set B Q.2 (i), Set D Q.2 (i), Set M Q.2 (v)). Multiply the top and the bottom by the conjugate of the denominator. Practise Exercise 1.1, question 5. Go to answer
3. Simplify a quotient whose numerator or denominator is a product or a square, such as $\dfrac{1+i}{(2+i)(3-i)}$ or $\dfrac{(1+i)^2}{6-2i}$. (short) Set D Q.2 (i) and Set M Q.2 (v) first simplify the product or the square, then divide. Do the simplification before using the conjugate to keep the numbers small. Go to answer
4. Add, subtract and multiply complex numbers, for example $(5+2i)-(3+7i)$ and $(1+i)(1-i)$. (mcq) One-mark MCQs in each set (Set M MCQ 6, Set D MCQ 1). Subtract real and imaginary parts separately and replace $i^2$ by $-1$. Practise Exercise 1.1, question 4. Go to answer
5. Find the conjugate of $z$, and the product $z\bar z$ and sum $z+\bar z$. (mcq) Set B MCQ 1 asks for $z+\bar z$. The product $z\bar z=a^2+b^2$ is also the key to every division. The book's practice is Exercise 1.2, question 4, and Miscellaneous Exercise 1, question 1. Go to answer
6. Evaluate powers of $i$, for example $i^{19}$ or $(-i)^9$. (mcq) Not asked directly in the 2026 papers, but it is a standard one-mark question and appears in Miscellaneous Exercise 1, question 1 (vi) and (viii). Reduce the power using the cycle $i,-1,-i,1$. Go to answer
7. Find the modulus of a complex number and the additive and multiplicative inverses. (short) No 2026 question on these, so this is based on the exercise: Exercise 1.2 questions 1 to 3 (inverses) and Miscellaneous Exercise 1, question 1 (ix), $|z|^2$. Use $|z|=\sqrt{a^2+b^2}$. Go to answer
8. Represent complex numbers, their sum, product or quotient on the complex plane. (problem) Not asked in the 2026 papers, but Exercise 1.2 questions 6 to 11 are all graphical, and the unit's learning outcomes include the geometric interpretation. Plot the points on an Argand diagram carefully. Go to answer

