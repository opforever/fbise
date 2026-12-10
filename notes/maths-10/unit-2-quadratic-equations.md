# Mathematics, Class 10 — Quadratic equations

*Class 10 Mathematics, unit 2, book pages 27–54*


Part of **[Mathematics, Class 10](https://fbisefold.vercel.app/maths-10)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/maths-10/unit-2-quadratic-equations>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

A quadratic equation is an equation of degree two, ax^{2} + bx + c = 0 with a = 0. This unit solves it by graphing, factorisation, completing the square and the quadratic formula, then extends the same ideas to equations that can be reduced to quadratic form. It then uses the discriminant to read the nature of the roots, links the roots to the coefficients, forms an equation from given roots, solves simultaneous equations when one or both are quadratic, and finishes with real problems that lead to quadratic equations.

### Learning outcomes (9)

- Define quadratic equations.
- Solve quadratic equations by graphical method, factorisation and completing squares.
- Derive the quadratic formula and use it to solve quadratic equations.
- Solve different types of equations which are reducible to quadratic form.
- Solve simultaneous equations when one is homogeneous and one is linear.
- Know the nature of roots of a quadratic equation.
- Find the relation between roots and coefficients of a quadratic equation.
- Define and evaluate symmetric functions of roots of a quadratic equation.
- Form a quadratic equation when its roots are given.

## Quadratic equation

Quadratic equations come from everyday measuring problems. Suppose a pool is to be surrounded by a sidewalk of uniform width. The pool and sidewalk together must measure 20 m by 16 m, and the pool itself must have an area of 192 m^{2}. How wide should the sidewalk be?

Let x metres be the width of the sidewalk. It runs along both ends and both sides, so it takes 2x from the length and 2x from the width.


![A rectangle 20 m by 16 m. Inside it a smaller rectangle, the pool, is drawn with an accent outline. Each of the four strips between the two rectangles is labelled x.](images/unit-2-quadratic-equations-fig01.svg)

*Figure 2.1: a pool inside a sidewalk of uniform width x . The accent rectangle is the pool.*


- Length of the pool = 20 − 2x metres.
- Width of the pool = 16 − 2x metres.
- Area of the pool = length × width.

> Area = (20 − 2x)(16 − 2x) = 320 − 40x − 32x + 4x^{2} = 4x^{2} − 72x + 320
>

The area is also given as 192 m^{2}, so

> 192 = 4x^{2} − 72x + 320
>

This is a quadratic equation. Saleem would not usually write an area like this in daily life, but formulas of this kind turn up everywhere in science and business, and this unit shows how to solve them.

### Quadratic equation

- **Quadratic equation** — An equation that can be written in the form ax^{2} + bx + c = 0, where a = 0. Its greatest exponent is 2, so it has degree 2.
- **Standard form** — ax^{2} + bx + c = 0 is the standard form of a quadratic equation in one variable x. For example x^{2} + 6x + 5 = 0 is in standard form.

Notice three things about a quadratic equation: it has only one variable, every exponent of that variable is a positive whole number, and the greatest exponent is 2.

The equations (x + 1)^{2} = 4 and x^{2} + 3x = 18 are also quadratic equations in one variable x, but they are not in standard form. To write an equation in standard form, bring every term to the left side, simplify, and leave 0 on the right.

> **Common mistake**
> The condition
>
> a = 0
>
> matters. If
>
> a = 0
>
> the term
>
> ax^{2}
>
> disappears and what is left,
>
> bx + c = 0
>
> , is a linear equation, not a quadratic one.
>

#### Example: write in standard form

Write the following quadratic equations in standard form. (i) ax^{2} + bx = c (ii) (3x − 1)^{2} = 4 (iii) (x + 1)^{2} − (2x − 1)^{2} = 2

1. **(i)** Subtract c from both sides. ax^{2} + bx = c ⇒ ax^{2} + bx − c = 0
2. **(ii)** Expand the square (3x − 1)^{2} = 9x^{2} − 6x + 1. 9x^{2} − 6x + 1 = 4
3. Subtract 4 from both sides. 9x^{2} − 6x − 3 = 0
4. All coefficients have the common factor 3, and 3 = 0, so divide by 3. 3x^{2} − 2x − 1 = 0
5. **(iii)** Expand both squares: (x + 1)^{2} = x^{2} + 2x + 1 and (2x − 1)^{2} = 4x^{2} − 4x + 1. (x^{2} + 2x + 1) − (4x^{2} − 4x + 1) = 2
6. Remove the brackets (the minus sign changes every sign inside) and move 2 to the left. x^{2} + 2x + 1 − 4x^{2} + 4x − 1 − 2 = 0 ⇒ −3x^{2} + 6x − 2 = 0
7. Multiply by −1 so that the first coefficient is positive, which is allowed because −1 = 0. 3x^{2} − 6x + 2 = 0

(i) ax^{2} + bx − c = 0; (ii) 3x^{2} − 2x − 1 = 0; (iii) 3x^{2} − 6x + 2 = 0

> **Tip**
> Dividing or multiplying a whole equation by a non-zero number does not change its roots. Use it to remove a common factor or a negative first coefficient, as the book does in parts (ii) and (iii). Exercise 2.1, question 1 asks for standard forms in exactly this way.
>

## Solution of quadratic equations and the graphical method · Often examined

The values of the variable for which an equation becomes a true statement are called the **solutions** or **roots** of the equation. In other words, if P(a) = c, then x = a is a root of the equation P(x) = c. The set of all roots is called the **solution set** (S.S.). A quadratic equation in one variable has two roots.

There are four ways to find them. This unit studies each in turn:

1. the graphing method
2. the factorisation method
3. the completing square method
4. the quadratic formula

### Graphical method

To find the roots by graphing, write the equation in general form and draw the graph of the related quadratic function. Take the pool equation from the last section and bring everything to one side:

> 19200 = 4x^{2} − 72x + 320 = 4x^{2} − 72x + 128 = x^{2} − 18x + 32(subtract 192 from each side)(divide each side by 4)
>

The related function is f(x) = y = x^{2} − 18x + 32. Make a table of values and plot the points.

**Table of values for y = x 2 − 18 x + 32**

| x | 2 | 4 | 16 | 20 |
| --- | --- | --- | --- | --- |
| y | 0 | -24 | 0 | 72 |


![Figure 2.2: the graph of $y=x^2-18x+32$ crosses the $x$-axis at $x=2$ and $x=16$, the roots of the pool equation.](images/unit-2-quadratic-equations-fig02.svg)

*Figure 2.2: the graph of y = x 2 − 18 x + 32 crosses the x -axis at x = 2 and x = 16 , the roots of the pool equation.*


The graph crosses the x-axis twice, because the function has degree 2. These intercept points are called the **zeros of the function**. The x-values 2 and 16 are the roots of x^{2} − 18x + 32 = 0.

- **Zero of a function** — A value of x at which f(x) = 0. It is the x-coordinate of a point where the graph meets the x-axis (an x-intercept).
- **Root of an equation** — A value of the variable that makes the equation true. The roots of f(x) = 0 are the zeros of f.

> **Note**
> The book's table for this graph prints
>
> y = 32
>
> for
>
> x = 2
>
> . That is a misprint. Substituting,
>
> 2^{2} − 18(2) + 32 = 4 − 36 + 32 = 0
>
> , which agrees with the book's own graph where the curve passes through
>
> (2, 0)
>
> .
>

Back to the pool. The roots are x = 2 and x = 16. A sidewalk of width 16 m is impossible because the pool length would be 20 − 2(16) = −12 m, so the sidewalk is 2 m wide.

#### Example: graph y = x^{2} − 2x − 15

Graph the related quadratic function y = x^{2} − 2x − 15 by finding and graphing the ordered pairs that satisfy the function. Use the graph to solve x^{2} − 2x − 15 = 0.

1. Choose some values of x and find y for each. For example, for x = −1: y = (−1)^{2} − 2(−1) − 15 = 1 + 2 − 15 = −12
2. Doing the same for the other values gives this table. xy−30−1−121−1650
3. Plot the points (−3, 0), (−1, −12), (1, −16), (5, 0) and join them with a smooth curve. The curve opens upward and its lowest point is the vertex (1, −16).
4. The curve meets the x-axis at x = −3 and x = 5.


![Figure 2.3: the graph of $y=x^2-2x-15$ cuts the $x$-axis at $-3$ and $5$.](images/unit-2-quadratic-equations-fig03.svg)

*Figure 2.3: the graph of y = x 2 − 2 x − 15 cuts the x -axis at − 3 and 5 .*


x = −3 or x = 5

> **Tip**
> A graph gives the roots only as accurately as you can read it. If the curve crosses the
>
> x
>
> -axis between two grid lines the root is not a whole number, and an algebraic method (the next sections) gives its exact value. A sign change in the table of
>
> y
>
> -values tells you a root lies between those two
>
> x
>
> -values.
>

#### Worked example: solve 2x^{2} − 3x − 5 = 0 by graphing

Solve 2x^{2} − 3x − 5 = 0 graphically. Take x from −2 to 3.

1. The related function is y = 2x^{2} − 3x − 5. Make a table of values, for example y(−2) = 2(4) + 6 − 5 = 9. xy−29−100−51−62−334
2. The first coefficient 2 > 0, so the curve opens upward. The table shows the lowest values near x = 1.
3. The y-value changes sign between x = 2 (y = −3) and x = 3 (y = 4), so there is a root between 2 and 3. Test the half-way value x = 2.5. y(2.5) = 2(6.25) − 3(2.5) − 5 = 12.5 − 7.5 − 5 = 0
4. Plot the points and draw a smooth curve. It cuts the x-axis at x = −1 and x = 2.5.
5. Check by substitution: for x = −1, 2(1) + 3 − 5 = 0, and for x = 2.5 the value is 0 as found above.


![Graph for the worked example: the curve cuts the $x$-axis at $-1$ and $2.5$.](images/unit-2-quadratic-equations-fig04.svg)

*Graph for the worked example: the curve cuts the x -axis at − 1 and 2.5 .*


A table with only whole numbers misses the root 2.5. It is the sign change in y that tells you to look between 2 and 3.

S.S. = {−1, 2.5}

## Factoring method · Often examined

Another way of solving a quadratic equation is by factorising. This method depends on the zero product property.

- **Zero product property** — For any real numbers $a$ and $b$, if $ab=0$, then either $a=0$ or $b=0$ (or both).

To solve a quadratic equation by factorising:

1. Write the equation in standard form, then factorise the polynomial on the left-hand side.
2. Use the zero product property: set each factor equal to zero.
3. Solve the linear equations that result and write the solution set.

For example, to solve $x^2=4$ by factorising:

1. Write in standard form. $x^2-4=0$
2. Write $4=2^2$ and factorise the difference of two squares. $(x)^2-(2)^2=0\;\Rightarrow\;(x-2)(x+2)=0$
3. Zero product property: one of the factors is zero. $x-2=0\quad\text{or}\quad x+2=0$
4. Solve the linear equations. $x=2\quad\text{or}\quad x=-2$
5. Write the solution set. $\text{S.S.}=\{-2,\,2\}$

> **Intuition**
> The key is that the right-hand side must be
>
> 0
>
> . A product that equals
>
> 0
>
> forces a factor to be
>
> 0
>
> , but a product that equals
>
> 10
>
> , say, forces nothing about the factors. This is why the equation is first moved into standard form.
>

> **Tip**
> To factorise
>
> x^2+bx+c
>
> by splitting the middle term, find two numbers whose product is
>
> c
>
> and whose sum is
>
> b
>
> . Then split the middle term using them and take out common factors, as the examples below do. For
>
> ax^2+bx+c
>
> look for two numbers whose product is
>
> ac
>
> and whose sum is
>
> b
>
> .
>

#### Example: factorise to solve

Factorise to solve the equations. (i) $x^2-18x+32=0$ (ii) $x^2-2x-15=0$

1. **(i)** The product of the numbers must be $32$ and the sum $-18$: they are $-16$ and $-2$. Split the middle term. $x^2-16x-2x+32=0$
2. Take out the common factor from each pair of terms. $x(x-16)-2(x-16)=0$
3. Take out the common bracket. $(x-2)(x-16)=0$
4. Zero product property. $x-2=0\ \text{or}\ x-16=0\;\Rightarrow\;x=2\ \text{or}\ x=16$
5. **(ii)** The product must be $-15$ and the sum $-2$: the numbers are $-5$ and $3$. $x^2-5x+3x-15=0$
6. Factorise by grouping. $x(x-5)+3(x-5)=0\;\Rightarrow\;(x-5)(x+3)=0$
7. Zero product property. $x=5\ \text{or}\ x=-3$

\text{(i) S.S.}=\{2,16\};\quad \text{(ii) S.S.}=\{-3,5\}

> **Note**
> These are the same two equations that were solved by graphing in the last section. The graph and the factorisation give the same roots,
>
> 2
>
> ,
>
> 16
>
> and
>
> -3
>
> ,
>
> 5
>
> .
>

#### Worked example: find the mistake

Two students solve equations. Find the mistake in each and give the correct solution set. (a) Student A solves $x^2=5x$: "divide both sides by $x$, so $x=5$". (b) Student B solves $x(x-3)=10$: "$x=10$ or $x-3=10$, so $x=10$ or $x=13$".

1. **(a)** The mistake: dividing by $x$ throws away the root $x=0$, because division by $0$ is not allowed. Never divide by a variable. Instead move every term to one side and factorise. $x^2-5x=0\;\Rightarrow\;x(x-5)=0$
2. Zero product property. $x=0\ \text{or}\ x-5=0\;\Rightarrow\;x=0\ \text{or}\ x=5$
3. Check: $0^2=5(0)$ is true, and $5^2=25=5(5)$ is true. Both are roots.
4. **(b)** The mistake: the zero product property needs the product to equal $0$. Here the product is $10$, so neither factor has to equal $10$. Check the student's answer: $10(10-3)=70\neq10$. Expand and bring to standard form first. $x^2-3x=10\;\Rightarrow\;x^2-3x-10=0$
5. The numbers with product $-10$ and sum $-3$ are $-5$ and $2$. $(x-5)(x+2)=0\;\Rightarrow\;x=5\ \text{or}\ x=-2$
6. Check: $5(5-3)=10$ is true, and $(-2)(-2-3)=(-2)(-5)=10$ is true.

\text{(a) S.S.}=\{0,5\};\quad \text{(b) S.S.}=\{-2,5\}

## Completing the square method · Often examined

A square field has sides of $110\,\mathrm{m}$. The management decides to extend two of its sides equally for parking spaces, so that the whole region (still a square) has an area of $14000\,\mathrm{m^2}$. What is the width of the parking strip?

Let $x$ be the width of the strip in metres. After the extension each side is $110+x$ metres long, and the new region is still a square.


![A square field 110 m by 110 m with a shaded L-shaped strip of width x added along its right side and its bottom side, making a larger square.](images/unit-2-quadratic-equations-fig05.svg)

*Figure 2.4: the square field with a parking strip of width x (shaded) added on two sides.*


1. The area of the new square is the square of its side. $(x+110)^2=14000$
2. Take the square root of both sides. Remember the two signs. $x+110=\pm\sqrt{14000}$
3. Subtract $110$. $x=-110\pm\sqrt{14000}$
4. $\sqrt{14000}\approx118.32$, so $x\approx8.32$ or $x\approx-228.32$. The negative value is neglected because a width cannot be negative. $x\approx8.32\,\mathrm{m}$

A quadratic equation can be solved in this way as long as one side contains a perfect square. When it does not, a process called **completing the square** is used to create one.

- **Completing the square** — For an expression $x^2+bx$, add a constant $c$ so that $x^2+bx+c$ is a perfect square trinomial. The constant to add is $c=\left(\dfrac b2\right)^2$, the square of half the coefficient of $x$.

> **Intuition**
> Why add
>
> \left(\dfrac b2\right)^2
>
> ? Because
>
> \left(x+\dfrac b2\right)^2=x^2+bx+\dfrac{b^2}{4}
>
> . The middle term
>
> bx
>
> is twice the product of
>
> x
>
> and
>
> \dfrac b2
>
> , so the last term must be
>
> \left(\dfrac b2\right)^2
>
> .
>

### Procedure

- Step I: Write the equation in standard form.
- Step II: Shift the constant term to the right-hand side.
- Step III: To make the left-hand side a complete square, add a suitable term to both sides. If the coefficient of x^2 is 1 , just add the square of half the coefficient of x . If it is not 1 , divide the whole equation by it first.
- Step IV: Take the square root of both sides and form two linear equations.
- Step V: Solve the linear equations and find the roots.

#### Example: solve $3x^2-11x-4=0$ by completing the square

Solve $3x^2-11x-4=0$ by completing the square.

1. Shift the constant $-4$ to the right side. $3x^2-11x=4$
2. Divide both sides by $3$ so that the coefficient of $x^2$ is $1$. $x^2-\dfrac{11}{3}x=\dfrac43$
3. Half the coefficient of $x$ is $\dfrac{11}{6}$. Add its square $\dfrac{121}{36}$ to both sides. $x^2-\dfrac{11}{3}x+\dfrac{121}{36}=\dfrac43+\dfrac{121}{36}$
4. The left side is a perfect square. On the right, $\dfrac43=\dfrac{48}{36}$. $\left(x-\dfrac{11}{6}\right)^2=\dfrac{169}{36}$
5. Take the square root of both sides. $x-\dfrac{11}{6}=\pm\dfrac{13}{6}$
6. Solve the two linear equations. $x-\dfrac{11}{6}=\dfrac{13}{6}\ \text{or}\ x-\dfrac{11}{6}=-\dfrac{13}{6}\;\Rightarrow\;x=4\ \text{or}\ x=-\dfrac13$

\text{S.S.}=\left\{-\dfrac13,\ 4\right\}

#### Example: solve $3x^2+6x-9=0$ by completing the square

Solve $3x^2+6x-9=0$ by the completing square method.

1. Shift the constant. $3x^2+6x=9$
2. Divide by $3$. $x^2+2x=3$
3. Half of $2$ is $1$, and $1^2=1$. Add $1$ to both sides. $x^2+2x+1=3+1$
4. Write the left side as a square. $(x+1)^2=4$
5. Take the square root. $x+1=\pm\sqrt4=\pm2$
6. Subtract $1$. $x=\pm2-1\;\Rightarrow\;x=1\ \text{or}\ x=-3$

\text{S.S.}=\{1,\,-3\}

> **Check point**
> Check point from the book: find the error in
>
> x^2-14x=11\Rightarrow x^2-14x+49=11\Rightarrow(x-7)^2=11
>
> . The mistake is that
>
> 49
>
> was added to the left side only. Whatever is added to one side must be added to both:
>
> x^2-14x+49=11+49=60
>
> , so
>
> (x-7)^2=60
>
> and
>
> x=7\pm\sqrt{60}=7\pm2\sqrt{15}
>
> .
>

## Quadratic formula · Often examined

Each of the methods so far has its limits: a graph is only approximate and a quadratic may not factorise nicely. Is there a formula that works for every quadratic equation? Yes, and it is called the **quadratic formula**. It is found by solving the general quadratic equation for $x$ by completing the square.

### Derivation Derivation of the quadratic formula

**Aim.** Solve $ax^2+bx+c=0$, $a\neq0$, for $x$.

Assumptions.

- a\neq0 , and a,b,c are real numbers.

1. Write the standard form and move the constant to the right. $ax^2+bx=-c$
2. Divide both sides by $a$ (allowed since $a\neq0$) so that the coefficient of $x^2$ is $1$. $x^2+\dfrac bax=-\dfrac ca$
3. Half the coefficient of $x$ is $\dfrac{b}{2a}$. Add $\left(\dfrac{b}{2a}\right)^2$ to both sides. $x^2+\dfrac bax+\left(\dfrac b{2a}\right)^2=\left(\dfrac b{2a}\right)^2-\dfrac ca$
4. The left side is a perfect square: $x^2+2x\dfrac b{2a}+\left(\dfrac b{2a}\right)^2$. On the right, write both terms over $4a^2$. $\left(x+\dfrac b{2a}\right)^2=\dfrac{b^2}{4a^2}-\dfrac{4ac}{4a^2}=\dfrac{b^2-4ac}{4a^2}$
5. Take the square root of both sides, keeping both signs. $x+\dfrac b{2a}=\pm\sqrt{\dfrac{b^2-4ac}{4a^2}}=\pm\dfrac{\sqrt{b^2-4ac}}{2a}$
6. Subtract $\dfrac b{2a}$ and combine the fractions, which have the same denominator. $x=-\dfrac b{2a}\pm\dfrac{\sqrt{b^2-4ac}}{2a}=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$

Result

x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}

This equation is known as the quadratic formula. It gives both roots of any quadratic equation $ax^2+bx+c=0$ with $a\neq0$: one with the plus sign and one with the minus sign.

> **Remember**
> Key fact: the solution of a quadratic equation
>
> ax^2+bx+c=0
>
> with
>
> a\neq0
>
> is
>
> x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}
>
> .
>

### Procedure

- Step I: Write the equation in standard form.
- Step II: Compare it with ax^2+bx+c=0 to get the values of a , b and c .
- Step III: Write the quadratic formula for x .
- Step IV: Put in the values of a , b and c , then simplify.
- Step V: Write the solution set.

#### Example: solve $2x^2+7x=4$ using the quadratic formula

Solve $2x^2+7x=4$ using the quadratic formula.

1. Standard form: move $4$ to the left. $2x^2+7x-4=0$
2. Compare with $ax^2+bx+c=0$. $a=2,\quad b=7,\quad c=-4$
3. Write the formula and substitute. $x=\dfrac{-7\pm\sqrt{(7)^2-4(2)(-4)}}{2(2)}$
4. Simplify under the root: $49+32=81$ and $\sqrt{81}=9$. $x=\dfrac{-7\pm\sqrt{81}}{4}=\dfrac{-7\pm9}{4}$
5. Take the plus sign and then the minus sign. $x=\dfrac{-7+9}{4}=\dfrac24=\dfrac12,\qquad x=\dfrac{-7-9}{4}=\dfrac{-16}{4}=-4$

\text{S.S.}=\left\{-4,\ \dfrac12\right\}

> **Tip**
> Take care with signs. If
>
> b=-5
>
> then
>
> -b=+5
>
> and
>
> b^2=25
>
> . Write
>
> b
>
> in brackets,
>
> (-5)^2
>
> , so that the square is positive. If the number under the root is not a perfect square, leave the answer in surd form, for example
>
> \dfrac{3\pm\sqrt3}{3}
>
> .
>

> **In the exam**
> In an exam, the method asked for is stated in the question (graph, factors, completing the square or formula). Use that method. The formula is always safe when the question says only "solve". Exercise 2.1 practises every method.
>

## Equations reducible to quadratic form · Often examined

Some equations are not quadratic, but they can be reduced to quadratic form and then solved. The box example below is not itself a quadratic equation, but it contains a factor that is quadratic. The method used for the quadratic part solves the whole equation.


![A cuboid drawn in perspective with a length x along the bottom front edge, height x plus 3 on the left, and width x minus 2 along the depth edge.](images/unit-2-quadratic-equations-fig06.svg)

*Figure 2.5: the box has length x , width x-2 and height x+3 (in cm).*


#### Example: dimensions of a box

A cuboid box has a base that is $x$ cm long. The width of the base is $2$ cm less than its length. The height is $3$ cm greater than the length of the base. The volume is $6$ times the length of the base. Find the dimensions of the box.

1. Write the dimensions in terms of $x$. $\text{length}=x,\quad \text{width}=x-2,\quad \text{height}=x+3$
2. Volume $=$ length $\times$ width $\times$ height. $V=x(x-2)(x+3)$
3. The volume is also $6$ times the length of the base. $V=6x$
4. Equate the two expressions for $V$ and expand the product. $6x=x(x-2)(x+3)=x^3+x^2-6x$
5. Move everything to the left side. $x^3+x^2-12x=0$
6. Take out the common factor $x$ and factorise the quadratic: $x^2+x-12=(x-3)(x+4)$. $x(x^2+x-12)=0\;\Rightarrow\;x(x-3)(x+4)=0$
7. Zero product property. $x=0,\quad x=3,\quad x=-4$
8. These are the dimensions of a box, so $0$ and $-4$ are ignored. Hence $x=3$.
9. Length $=3$, width $=3-2=1$, height $=3+3=6$. Check: $V=3\times1\times6=18=6(3)$.

3\,\mathrm{cm}\times1\,\mathrm{cm}\times6\,\mathrm{cm}

There are many equations that are not quadratic, but that can be written in a form that looks like a quadratic equation. For example, $9x^4-8x^2-1=0$ can be written as $9(x^2)^2-8x^2-1=0$. Equations that can be written in this way are said to be **equations reducible to quadratic form**.

This unit looks at five types of such equations:

1. equations of the form ax^4+bx^2+c=0
2. equations of the form aP(x)+\dfrac{b}{P(x)}=c
3. reciprocal equations
4. exponential equations
5. equations of the form (x+a)(x+b)(x+c)(x+d)=k with a+b=c+d

> **Intuition**
> In every type the plan is the same: choose a substitution (a new letter
>
> y
>
> for a repeated expression), solve the resulting quadratic equation in
>
> y
>
> , then put the expression back in place of
>
> y
>
> and solve for
>
> x
>
> . The step of putting back is called back substitution.
>

> **Challenge**
> Challenge from the book: a rectangle has area
>
> 42\,\mathrm{cm^2}
>
> and sides
>
> x+2
>
> and
>
> x+3
>
> . Then
>
> (x+2)(x+3)=42
>
> , so
>
> x^2+5x-36=0
>
> , that is
>
> (x+9)(x-4)=0
>
> . Only
>
> x=4
>
> is possible, so the sides are
>
> 6\,\mathrm{cm}
>
> and
>
> 7\,\mathrm{cm}
>
> .
>

## Equations of the form ax^4+bx^2+c=0 · Often examined

This is an equation of degree $4$. It reduces to a quadratic equation by the substitution $x^2=y$, which gives $x^4=y^2$. The equation becomes $ay^2+by+c=0$. Solve it by any of the three methods already learnt, replace $y$ by $x^2$, then find $x$ by taking square roots, and write the solution set.

#### Example: solve $9x^4-8x^2-1=0$

Solve $9x^4-8x^2-1=0$.

1. Put $x^2=y$, which gives $x^4=y^2$. $9y^2-8y-1=0$
2. Factorise by splitting the middle term: $-8y=-9y+y$. $9y^2-9y+y-1=0\;\Rightarrow\;9y(y-1)+1(y-1)=0\;\Rightarrow\;(y-1)(9y+1)=0$
3. Zero product property. $y-1=0\ \text{or}\ 9y+1=0$
4. Back substitution: replace $y$ by $x^2$. $x^2-1=0\ \text{or}\ 9x^2+1=0$
5. Solve each. In the first, $x^2=1$. In the second, $x^2=-\dfrac19$, which has no real square root, so the roots are imaginary (with $i=\sqrt{-1}$). $x=\pm\sqrt1=\pm1\quad\text{or}\quad x=\pm\sqrt{\dfrac{-1}{9}}=\pm\dfrac i3$

x=\pm1\ \text{or}\ x=\pm\dfrac i3

> **Note**
> The book gives the roots
>
> \pm\dfrac i3
>
> , where
>
> i=\sqrt{-1}
>
> is the imaginary unit. They come from a factor with no real root. If a question asks only for real roots, they are left out, so the real roots here are
>
> \pm1
>
> . The same applies in every example of this section that ends with
>
> \pm\sqrt{\text{negative}}
>
> .
>

> **Tip**
> Exercise 2.2 uses the same idea on other powers: for
>
> 9x^6-3x^3+7=0
>
> put
>
> x^3=y
>
> , and for
>
> x^{2/5}+5x^{1/5}+6=0
>
> put
>
> x^{1/5}=y
>
> . In each case the substitution is the lower power, and the higher power must be its square.
>

## Equations of the form aP(x) + b/P(x) = c · Often examined

To solve this type of equation, use the substitution $P(x)=y$. Multiply the equation by $y$ to form a quadratic equation in $y$. Solve it for $y$, replace $y$ by $P(x)$, and solve the two simple equations that result for $x$. Write the solution set.

#### Example: solve $3x+\dfrac4x=7$

Solve $3x+\dfrac4x=7$.

1. Here $P(x)=x$. Multiply every term by $x$ (note $x\neq0$). $3x^2+4=7x$
2. Standard form. $3x^2-7x+4=0$
3. Split the middle term: $-7x=-3x-4x$. $3x^2-3x-4x+4=0\;\Rightarrow\;3x(x-1)-4(x-1)=0\;\Rightarrow\;(x-1)(3x-4)=0$
4. Zero product property. $x-1=0\ \text{or}\ 3x-4=0\;\Rightarrow\;x=1\ \text{or}\ x=\dfrac43$
5. Check $x=\dfrac43$: $3\left(\dfrac43\right)+4\div\dfrac43=4+3=7$. Check $x=1$: $3+4=7$.

\text{S.S.}=\left\{1,\ \dfrac43\right\}

#### Example: solve $2(x^2+1)-\dfrac{2}{x^2+1}=3$

Solve $2(x^2+1)-\dfrac{2}{x^2+1}=3$.

1. Here $P(x)=x^2+1$. Put $x^2+1=y$. $2y-\dfrac2y=3$
2. Multiply by $y$ and move all terms to one side. $2y^2-2=3y\;\Rightarrow\;2y^2-3y-2=0$
3. Split the middle term: $-3y=-4y+y$. $2y^2-4y+y-2=0\;\Rightarrow\;2y(y-2)+1(y-2)=0\;\Rightarrow\;(y-2)(2y+1)=0$
4. Zero product property. $y=2\quad\text{or}\quad y=-\dfrac12$
5. Back substitution, when $y=2$: $x^2+1=2\;\Rightarrow\;x^2-1=0\;\Rightarrow\;x=\pm1$
6. Back substitution, when $y=-\dfrac12$: $x^2+1=-\dfrac12\;\Rightarrow\;2x^2=-3\;\Rightarrow\;x^2=-\dfrac32\;\Rightarrow\;x=\pm\sqrt{\dfrac32}\,i$

x=\pm1\ \text{or}\ x=\pm\sqrt{\dfrac32}\,i

> **Challenge**
> Challenge from the book. (i) Solve
>
> y^3-27=0
>
> for real roots:
>
> (y-3)(y^2+3y+9)=0
>
> . The quadratic factor has discriminant
>
> 9-36<0
>
> , so the only real root is
>
> y=3
>
> . (ii) Solve
>
> x^2+3x+7=\dfrac{6}{x^2+3x+2}
>
> : put
>
> u=x^2+3x+2
>
> , so
>
> u+5=\dfrac6u
>
> , that is
>
> u^2+5u-6=0
>
> ,
>
> (u+6)(u-1)=0
>
> . For
>
> u=1
>
> :
>
> x^2+3x+1=0
>
> , so
>
> x=\dfrac{-3\pm\sqrt5}{2}
>
> . For
>
> u=-6
>
> :
>
> x^2+3x+8=0
>
> , so
>
> x=\dfrac{-3\pm\sqrt{23}\,i}{2}
>
> .
>

> **Tip**
> Always make sure a root you find does not make a denominator zero. Roots of this type of equation must be checked against the restrictions, such as
>
> x\neq0
>
> .
>

## Reciprocal equations · Often examined

If an equation is not affected when a variable is replaced by its reciprocal, it is called a **reciprocal equation**. The reciprocal of a root of such an equation is also a root. Consider the equation

> ax^4+bx^3+cx^2+bx+a=0\qquad\text{(i)}
>

### Derivation A reciprocal equation is unchanged when $x$ is replaced by $\dfrac1x$

**Aim.** Show that replacing $x$ by $\dfrac1x$ in equation (i) gives the same equation.

1. Replace $x$ by $\dfrac1x$ in (i). $a\left(\dfrac1x\right)^4+b\left(\dfrac1x\right)^3+c\left(\dfrac1x\right)^2+b\left(\dfrac1x\right)+a=0$
2. Simplify each power. $\dfrac a{x^4}+\dfrac b{x^3}+\dfrac c{x^2}+\dfrac bx+a=0$
3. Multiply the whole equation by $x^4$ (which is not $0$). $a+bx+cx^2+bx^3+ax^4=0$
4. Write in descending powers of $x$. $ax^4+bx^3+cx^2+bx+a=0\qquad\text{(ii)}$

Result

\text{(i) and (ii) are the same equation}

The coefficients read the same from the front and from the back, so if $x$ is a root then $\dfrac1x$ is also a root. (Here $a\neq0$, so $x=0$ is not a root and dividing by powers of $x$ is allowed.)

### Method of solution

1. Divide the equation by x^2 and arrange it as a\left(x^2+\dfrac1{x^2}\right)+b\left(x+\dfrac1x\right)+c=0 .
2. Put y=x+\dfrac1x . Squaring gives y^2=x^2+2+\dfrac1{x^2} , so x^2+\dfrac1{x^2}=y^2-2 .
3. Equation (i) is now a quadratic in y . Solve it for y .
4. Replace y by x+\dfrac1x and solve the resulting equations for x . Write the solution set.

#### Example: solve $6x^4-35x^3+62x^2-35x+6=0$

Solve $6x^4-35x^3+62x^2-35x+6=0$.

1. Divide by $x^2$. $6x^2-35x+62-\dfrac{35}x+\dfrac6{x^2}=0$
2. Group the terms. $6\left(x^2+\dfrac1{x^2}\right)-35\left(x+\dfrac1x\right)+62=0\qquad\text{(i)}$
3. Let $x+\dfrac1x=y$. Squaring both sides: $x^2+\dfrac1{x^2}+2=y^2\;\Rightarrow\;x^2+\dfrac1{x^2}=y^2-2$
4. Put these into (i) and simplify. $6(y^2-2)-35y+62=0\;\Rightarrow\;6y^2-35y+50=0$
5. Split the middle term: $-35y=-15y-20y$. $6y^2-15y-20y+50=0\;\Rightarrow\;3y(2y-5)-10(2y-5)=0\;\Rightarrow\;(2y-5)(3y-10)=0$
6. So $y=\dfrac52$ or $y=\dfrac{10}3$. Substitute $y=x+\dfrac1x$ back in, first $2y-5=0$. $2\left(x+\dfrac1x\right)-5=0\;\Rightarrow\;2x^2-5x+2=0\;\Rightarrow\;(x-2)(2x-1)=0\;\Rightarrow\;x=2\ \text{or}\ x=\dfrac12$
7. Now $3y-10=0$. $3\left(x+\dfrac1x\right)-10=0\;\Rightarrow\;3x^2-10x+3=0\;\Rightarrow\;(x-3)(3x-1)=0\;\Rightarrow\;x=3\ \text{or}\ x=\dfrac13$

\text{S.S.}=\left\{2,\ \dfrac12,\ 3,\ \dfrac13\right\}

> **Remember**
> The roots come in reciprocal pairs:
>
> 2
>
> and
>
> \dfrac12
>
> ,
>
> 3
>
> and
>
> \dfrac13
>
> . This is a quick check that a solution of a reciprocal equation is plausible.
>

#### Critical thinking: solve $y-7\sqrt y-8=0$, $y\in\mathbb{R}$

Solve $y-7\sqrt y-8=0$, $y\in\mathbb R$.

1. Let $\sqrt y=z$. Then $y=z^2$ and the equation becomes a quadratic in $z$. $z^2-7z-8=0$
2. Use the quadratic formula with $a=1$, $b=-7$, $c=-8$. $z=\dfrac{7\pm\sqrt{49+32}}{2}=\dfrac{7\pm9}2$
3. So $z=8$ or $z=-1$. Back substitution gives $\sqrt y=8$ or $\sqrt y=-1$.
4. $\sqrt y=-1$ has no real solution, because a square root is never negative. From $\sqrt y=8$ we get $y=64$.
5. Check: $64-7(8)-8=64-56-8=0$.

y=64

## Exponential equations · Often examined

An equation that has expressions of the form $k^x$, where $k$ is a constant and the exponent is the variable, is called an **exponential equation**. This section deals only with exponential equations that reduce to quadratic form. They have the form

> a\,k^{2x}+b\,k^{x}+c=0,\qquad a\neq0
>

Use the substitution $k^x=y$, so that $k^{2x}=(k^x)^2=y^2$. Solve the quadratic equation for $y$, then replace $y$ by $k^x$ to find $x$.

> **Tip**
> Two exponent laws are used constantly:
>
> k^{2x}=(k^x)^2
>
> and
>
> k^{x+1}=k^x\cdot k
>
> . Also
>
> 9^x=(3^2)^x=3^{2x}
>
> , so bases such as
>
> 9
>
> and
>
> 3
>
> must be written with a common base before substituting.
>

#### Example: solve the exponential equations

Solve (i) $2^{2x}-2\times2^x+1=0$ (ii) $9^x-3^{x+1}-4=0$.

1. **(i)** Put $2^x=y$, so $2^{2x}=y^2$. $y^2-2y+1=0\;\Rightarrow\;(y-1)^2=0\;\Rightarrow\;y=1$
2. Replace $y$ by $2^x$ and write $1=2^0$. $2^x=1=2^0\;\Rightarrow\;x=0$
3. **(ii)** Write $9^x=3^{2x}$ and $3^{x+1}=3^x\times3$. $3^{2x}-3\times3^x-4=0$
4. Put $3^x=y$, so $3^{2x}=y^2$. $y^2-3y-4=0$
5. Split the middle term: $-3y=-4y+y$. $y^2-4y+y-4=0\;\Rightarrow\;y(y-4)+1(y-4)=0\;\Rightarrow\;(y-4)(y+1)=0$
6. So $y=4$ or $y=-1$, that is $3^x=4$ or $3^x=-1$.
7. $3^x$ is always positive, so $3^x=-1$ is not possible. Convert $3^x=4$ to logarithmic form. $x=\log_3 4$

\text{(i) S.S.}=\{0\};\quad \text{(ii) S.S.}=\{\log_3 4\}

> **Note**
> Check (ii): with
>
> 3^x=4
>
> we have
>
> 9^x=16
>
> and
>
> 3^{x+1}=12
>
> , so
>
> 16-12-4=0
>
> .
>

## Equations of the form (x+a)(x+b)(x+c)(x+d) = k

For equations of the type $(x+a)(x+b)(x+c)(x+d)=k$ with $a+b=c+d$, multiply the pairs of factors after rearranging them so that the variable terms of both products are the same (or one is a multiple of the other). Choose a substitute for the common expression and form a quadratic equation. Solve it, replace the substitute, find the values of the original variable and write the solution set.

> **Intuition**
> The condition
>
> a+b=c+d
>
> is what makes the pairing work. Multiplying
>
> (x+a)(x+b)
>
> gives
>
> x^2+(a+b)x+ab
>
> and
>
> (x+c)(x+d)
>
> gives
>
> x^2+(c+d)x+cd
>
> . When
>
> a+b=c+d
>
> both products contain the same
>
> x^2+(a+b)x
>
> , which is the common expression to replace by
>
> y
>
> .
>

#### Example: solve $(x+1)(x+2)(x+3)(x+4)=24$

Solve $(x+1)(x+2)(x+3)(x+4)=24$ by using a suitable substitution.

1. The numbers $1,2,3,4$ satisfy $1+4=2+3$. Pair the first and last factors, and the middle two. $(x+1)(x+4)(x+2)(x+3)=24$
2. Multiply each pair. $(x^2+5x+4)(x^2+5x+6)=24$
3. Put $x^2+5x=y$. $(y+4)(y+6)=24$
4. Expand and simplify. $y^2+10y+24=24\;\Rightarrow\;y^2+10y=0\;\Rightarrow\;y(y+10)=0$
5. So $y=0$ or $y+10=0$. For $y=0$: $x^2+5x=0\;\Rightarrow\;x(x+5)=0\;\Rightarrow\;x=0\ \text{or}\ x=-5$
6. For $y+10=0$ we get $x^2+5x+10=0$, with $a=1$, $b=5$, $c=10$. Use the quadratic formula. $x=\dfrac{-5\pm\sqrt{5^2-4(1)(10)}}{2(1)}=\dfrac{-5\pm\sqrt{-15}}{2}=\dfrac{-5\pm\sqrt{15}\,i}{2}$
7. Check $x=0$: $(1)(2)(3)(4)=24$. Check $x=-5$: $(-4)(-3)(-2)(-1)=24$.

\text{S.S.}=\left\{0,\ -5,\ \dfrac{-5\pm\sqrt{15}\,i}{2}\right\}

> **Tip**
> Before multiplying, find the pairs of constants with equal sums. In
>
> (x-1)(x-2)(x+3)(x-6)
>
> the constants satisfy
>
> (-1)+(-2)=-3=3+(-6)
>
> , so multiply
>
> (x-1)(x-2)
>
> and
>
> (x+3)(x-6)
>
> : both give
>
> x^2-3x+{}
>
> a constant. The book also allows one product to be a multiple of the other in its variable terms: in
>
> (2x-1)(2x-7)(x-3)(x-1)
>
> the pair
>
> (2x-1)(2x-7)=4x^2-16x+7
>
> and the pair
>
> (x-3)(x-1)=x^2-4x+3
>
> have
>
> 4x^2-16x=4(x^2-4x)
>
> , so
>
> y=x^2-4x
>
> again works.
>

## Nature of roots of a quadratic equation · Often examined

The quadratic formula gives the roots of $ax^2+bx+c=0$ ($a\neq0$) as $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$. To see how the expression under the root decides what kind of roots there are, first solve four examples with the formula.

### Four examples

**Example A.** Solve $x^2-3x-28=0$. Here $a=1$, $b=-3$, $c=-28$.

> x=\dfrac{-(-3)\pm\sqrt{(-3)^2-4(1)(-28)}}{2(1)}=\dfrac{3\pm\sqrt{121}}2=\dfrac{3\pm11}2=7,\ -4
>

The roots are rational and unequal.

![Example A: two $x$-intercepts, $-4$ and $7$. The roots are real, rational and unequal.](../../images-shared/chart/5d8205277947b311.png)

*Example A: two $x$-intercepts, $-4$ and $7$. The roots are real, rational and unequal.*

**Example B.** Solve $x^2-8x+16=0$. Here $a=1$, $b=-8$, $c=16$.

> x=\dfrac{-(-8)\pm\sqrt{(-8)^2-4(1)(16)}}{2(1)}=\dfrac{8\pm0}2\;\Rightarrow\;x=\dfrac{8+0}2=4,\quad x=\dfrac{8-0}2=4
>

The roots are rational and equal.

![Example B: the curve only touches the $x$-axis at $(4,0)$. The roots are real, rational and equal.](../../images-shared/chart/f8263cad1f061de5.png)

*Example B: the curve only touches the $x$-axis at $(4,0)$. The roots are real, rational and equal.*

**Example C.** Solve $3y^2-5y+9=0$. Here $a=3$, $b=-5$, $c=9$.

> y=\dfrac{-(-5)\pm\sqrt{(-5)^2-4(3)(9)}}{2(3)}=\dfrac{5\pm\sqrt{-83}}6=\dfrac{5\pm\sqrt{83}\,i}6
>

The radical contains a negative value, so the roots are imaginary (complex).

![Example C: the curve stays above the horizontal axis (it never meets it). The roots are imaginary.](../../images-shared/chart/1c5777a9020af67e.png)

*Example C: the curve stays above the horizontal axis (it never meets it). The roots are imaginary.*

**Example D.** Solve $3t^2-6t+2=0$. Here $a=3$, $b=-6$, $c=2$.

> t=\dfrac{-(-6)\pm\sqrt{(-6)^2-4(3)(2)}}{2(3)}=\dfrac{6\pm\sqrt{12}}6=\dfrac{3\pm\sqrt3}3
>

The roots are irrational and unequal.

![Example D: two $x$-intercepts, at $\dfrac{3\pm\sqrt3}{3}\approx0.42$ and $1.58$. The roots are irrational and unequal.](../../images-shared/chart/c3a467f1599f2f8b.png)

*Example D: two $x$-intercepts, at $\dfrac{3\pm\sqrt3}{3}\approx0.42$ and $1.58$. The roots are irrational and unequal.*

### The discriminant

These four examples show a pattern. In the quadratic formula the expression under the square root sign, $b^2-4ac$, is called the **discriminant**. The discriminant tells the nature of the roots of a quadratic equation.

- **Discriminant** — For $ax^2+bx+c=0$ the discriminant is $b^2-4ac$ (written Disc $=b^2-4ac$). Its value decides the nature of the roots.

**The four examples side by side**

| Equation | Value of the discriminant | Roots | Nature of roots |
| --- | --- | --- | --- |
| $x^2-3x-28=0$ (Example A) | $b^2-4ac=121$ | $7,\ -4$ | Rational and unequal |
| $x^2-8x+16=0$ (Example B) | $b^2-4ac=0$ | $4,\ 4$ | Rational and equal |
| $3y^2-5y+9=0$ (Example C) | $b^2-4ac=-83$ | $\dfrac{5\pm\sqrt{83}\,i}{6}$ | Imaginary (complex) |
| $3t^2-6t+2=0$ (Example D) | $b^2-4ac=12$ | $\dfrac{3\pm\sqrt3}{3}$ | Irrational and unequal |

> **Note**
> The book prints the discriminant of Example D as
>
> 24
>
> . The correct value is
>
> (-6)^2-4(3)(2)=36-24=12
>
> , which is what the working above,
>
> \sqrt{12}
>
> , uses.
>

The table shows that if the discriminant is a perfect square or $0$, the roots are real and rational. Any other positive discriminant gives irrational roots. A negative discriminant means the roots are imaginary (complex).

**Summary (the graph column follows from the four graphs above)**

| Discriminant b^2-4ac | Nature of the roots | Graph of y=ax^2+bx+c |
| --- | --- | --- |
| Positive and a perfect square | Real, rational and unequal | Cuts the $x$-axis at two points |
| Positive, not a perfect square | Real, irrational and unequal | Cuts the $x$-axis at two points |
| Zero | Real, rational and equal | Touches the $x$-axis at one point (the vertex) |
| Negative | Imaginary (complex), unequal | Does not meet the $x$-axis |

> **Remember**
> b^2-4ac
>
> is the discriminant. It is positive for two different real roots, zero for two equal real roots, and negative for imaginary roots. It is a perfect square exactly when the real roots are rational (for rational
>
> a,b,c
>
> ).
>

#### Example: value of the discriminant and nature of roots

Find the value of the discriminant and describe the nature of the roots. (a) $2x^2+x-3=0$ (b) $x^2+8=0$

1. **(a)** $a=2$, $b=1$, $c=-3$. Disc $=b^2-4ac$. $(1)^2-4(2)(-3)=1+24=25$
2. The discriminant is positive and a perfect square ($25=5^2$), so the equation has two real roots, and they are rational and unequal.
3. **(b)** $a=1$, $b=0$, $c=8$. $\text{Disc}=(0)^2-4(1)(8)=-32$
4. The discriminant is negative, so the equation has two imaginary roots.

\text{(a) }25:\text{ rational, unequal};\quad \text{(b) }-32:\text{ imaginary}

> **Check point**
> Check point from the book: verify the nature of the roots of
>
> 9x^2-12x+4=0
>
> by solving it. Here Disc
>
> =(-12)^2-4(9)(4)=144-144=0
>
> , so the roots are real, rational and equal. Solving:
>
> (3x-2)^2=0
>
> , so
>
> x=\dfrac23
>
> (twice). The discriminant and the solution agree.
>

#### Example: equal roots

Find the value of $m$ when $x^2-3x+m=0$ has equal roots.

1. Here $a=1$, $b=-3$, $c=m$.
2. Equal roots (the same root twice) means the discriminant is zero. $b^2-4ac=0$
3. Substitute. $(-3)^2-4(1)(m)=0\;\Rightarrow\;9-4m=0$
4. Solve for $m$. $4m=9\;\Rightarrow\;m=\dfrac94$
5. Check: $x^2-3x+\dfrac94=\left(x-\dfrac32\right)^2$, which has the repeated root $\dfrac32$.

m=\dfrac94

> **In the exam**
> Questions in Exercise 2.3 ask for the value of a letter so that the roots are equal or the expression is a perfect square: in both cases put
>
> b^2-4ac=0
>
> and solve. Questions that say "show that the roots are real" need
>
> b^2-4ac\ge0
>
> proved by simplifying the discriminant.
>

#### Worked example: how $k$ decides the roots of $x^2-4x+k=0$

For which values of $k$ does $x^2-4x+k=0$ have (a) two different real roots, (b) equal roots, (c) no real roots? Illustrate with $k=3$, $4$ and $5$.

1. Here $a=1$, $b=-4$, $c=k$. Find the discriminant. $b^2-4ac=(-4)^2-4(1)(k)=16-4k$
2. **(a)** Two different real roots need the discriminant positive. $16-4k>0\;\Rightarrow\;k<4$
3. **(b)** Equal roots need the discriminant to be zero. $16-4k=0\;\Rightarrow\;k=4$
4. **(c)** No real roots (imaginary roots) need the discriminant negative. $16-4k<0\;\Rightarrow\;k>4$
5. Check with $k=3$: $x^2-4x+3=(x-1)(x-3)$, roots $1$ and $3$. With $k=4$: $(x-2)^2$, the repeated root $2$. With $k=5$: Disc $=16-20=-4<0$, no real roots.
6. On the graph of $y=x^2-4x+k$, the roots are the $x$-intercepts. Increasing $k$ shifts the whole curve up by the same amount: for $k=3$ it cuts the axis at $(1,0)$ and $(3,0)$, for $k=4$ the vertex $(2,0)$ just touches the axis, and for $k=5$ the vertex $(2,1)$ is above the axis.

![Worked example: the curves $y=x^2-4x+k$ for $k=3$, $4$ and $5$. Raising $k$ lifts the curve, so it cuts the axis twice, touches it once, then misses it.](../../images-shared/chart/9476c1274d82b273.png)

*Worked example: the curves $y=x^2-4x+k$ for $k=3$, $4$ and $5$. Raising $k$ lifts the curve, so it cuts the axis twice, touches it once, then misses it.*

\text{(a) }k<4;\quad \text{(b) }k=4;\quad \text{(c) }k>4

## Roots and coefficients of the quadratic equation · Often examined

The two roots of a quadratic equation are connected to its coefficients in a simple way. Let $S_1$ and $S_2$ be the roots of $ax^2+bx+c=0$. By the quadratic formula,

> S_1=\dfrac{-b+\sqrt{b^2-4ac}}{2a},\qquad S_2=\dfrac{-b-\sqrt{b^2-4ac}}{2a}
>

### Derivation Sum and product of the roots

**Aim.** Find $S_1+S_2$ and $S_1S_2$ in terms of $a$, $b$ and $c$.

Assumptions.

- S_1 and S_2 are the roots given by the quadratic formula, a\neq0 .

1. Add the two roots. They have the same denominator $2a$. $S_1+S_2=\dfrac{-b+\sqrt{b^2-4ac}}{2a}+\dfrac{-b-\sqrt{b^2-4ac}}{2a}=\dfrac{-b+\sqrt{b^2-4ac}-b-\sqrt{b^2-4ac}}{2a}$
2. The square roots cancel. $S_1+S_2=\dfrac{-2b}{2a}=-\dfrac ba$
3. Multiply the two roots. The numerators form $(p+q)(p-q)=p^2-q^2$ with $p=-b$ and $q=\sqrt{b^2-4ac}$. $S_1S_2=\dfrac{(-b)^2-\left(\sqrt{b^2-4ac}\right)^2}{4a^2}$
4. Simplify the numerator. $S_1S_2=\dfrac{b^2-(b^2-4ac)}{4a^2}=\dfrac{4ac}{4a^2}=\dfrac ca$

Result

S_1+S_2=-\dfrac ba=-\dfrac{\text{coefficient of }x}{\text{coefficient of }x^2},\qquad S_1S_2=\dfrac ca=\dfrac{\text{constant term}}{\text{coefficient of }x^2}

So the sum and product of the roots can be written down from the coefficients without solving the equation. Instead of $S_1,S_2$ the letters $\alpha$ and $\beta$ can be used.

> **Remember**
> Sum of roots
>
> S=-\dfrac ba
>
> . Product of roots
>
> P=\dfrac ca
>
> . Always write the equation in standard form first, and keep the sign of
>
> b
>
> : in
>
> x^2-x+2=0
>
> we have
>
> b=-1
>
> , so the sum is
>
> -\dfrac{-1}{1}=1
>
> .
>

#### Example: sum and product of the roots

Write down the sum and product of the roots of (i) $x^2-x+2=0$ (ii) $x^2-7x+5=0$ (iii) $3x^2-11x-4=0$ (iv) $6s^2+2s+3=0$.

1. **(i)** $a=1$, $b=-1$, $c=2$. $S_1+S_2=-\dfrac ba=-\dfrac{-1}1=1,\qquad S_1S_2=\dfrac ca=\dfrac21=2$
2. **(ii)** $a=1$, $b=-7$, $c=5$. $S_1+S_2=-\dfrac{-7}1=7,\qquad S_1S_2=\dfrac51=5$
3. **(iii)** $a=3$, $b=-11$, $c=-4$. $S_1+S_2=-\dfrac{-11}3=\dfrac{11}3,\qquad S_1S_2=\dfrac{-4}3=-\dfrac43$
4. **(iv)** $a=6$, $b=2$, $c=3$. $S_1+S_2=-\dfrac26=-\dfrac13,\qquad S_1S_2=\dfrac36=\dfrac12$

\text{(i) }1,\,2;\ \text{(ii) }7,\,5;\ \text{(iii) }\dfrac{11}3,\,-\dfrac43;\ \text{(iv) }-\dfrac13,\,\dfrac12

> **Note**
> In the book's solution table, the working for
>
> x^2-7x+5=0
>
> and
>
> 3x^2-11x-4=0
>
> appears in the opposite order to the question. The answers above are matched to the right equations.
>

### Symmetric functions of the roots

An expression in $S_1$ and $S_2$ that stays the same when $S_1$ and $S_2$ are interchanged is called a **symmetric function** of the roots. Examples are $S_1^2+S_2^2$, $\dfrac1{S_1}+\dfrac1{S_2}$ and $S_1S_2^2+S_1^2S_2$. Every such expression can be written in terms of $S_1+S_2$ and $S_1S_2$, and so its value can be found without solving the equation. Two identities do most of the work:

> S_1^2+S_2^2=(S_1+S_2)^2-2S_1S_2,\qquad (S_1-S_2)^2=(S_1+S_2)^2-4S_1S_2
>

#### Example: values of symmetric functions

If $S_1,S_2$ are the roots of $x^2-8x+20=0$, find the values of (i) $S_1^2+S_2^2$ (ii) $(S_1-S_2)^2$ (iii) $\dfrac1{S_1+1}+\dfrac1{S_2+1}$.

1. Here $a=1$, $b=-8$, $c=20$. Find the sum and product. $S_1+S_2=\dfrac{-b}a=\dfrac{-(-8)}1=8,\qquad S_1S_2=\dfrac ca=\dfrac{20}1=20$
2. **(i)** Add and subtract $2S_1S_2$ to complete the square. $S_1^2+S_2^2=S_1^2+S_2^2+2S_1S_2-2S_1S_2=(S_1+S_2)^2-2S_1S_2$
3. Substitute. $=(8)^2-2(20)=64-40=24$
4. **(ii)** Expand $(S_1-S_2)^2=S_1^2+S_2^2-2S_1S_2$, then write $S_1^2+S_2^2=(S_1+S_2)^2-2S_1S_2$. $(S_1-S_2)^2=(S_1+S_2)^2-4S_1S_2=(8)^2-4(20)=64-80=-16$
5. **(iii)** Add the fractions over a common denominator. $\dfrac1{S_1+1}+\dfrac1{S_2+1}=\dfrac{(S_2+1)+(S_1+1)}{(S_1+1)(S_2+1)}=\dfrac{S_1+S_2+2}{S_1S_2+(S_1+S_2)+1}$
6. Substitute $S_1+S_2=8$ and $S_1S_2=20$. $=\dfrac{8+2}{20+8+1}=\dfrac{10}{29}$

\text{(i) }24;\quad \text{(ii) }-16;\quad \text{(iii) }\dfrac{10}{29}

> **Tip**
> A negative value such as
>
> (S_1-S_2)^2=-16
>
> is not an error. The discriminant of
>
> x^2-8x+20
>
> is
>
> 64-80=-16<0
>
> , so the roots are imaginary,
>
> S_1-S_2=\pm4i
>
> , and
>
> (\pm4i)^2=-16
>
> .
>

#### Worked example: find the mistake in the sum and product

A student says that for $2x^2+8x-10=0$ the sum of the roots is $8$ and the product is $-10$. Find the mistakes, give the correct sum and product, check them by solving the equation, and find $S_1^2+S_2^2$.

1. The mistake: the student used $b$ and $c$ directly. The formulas divide by the coefficient of $x^2$ and the sum has a minus sign. Here $a=2$, $b=8$, $c=-10$. $S_1+S_2=-\dfrac ba=-\dfrac82=-4,\qquad S_1S_2=\dfrac ca=\dfrac{-10}2=-5$
2. Check by solving: divide by $2$ and factorise. $x^2+4x-5=0\;\Rightarrow\;(x+5)(x-1)=0\;\Rightarrow\;x=-5\ \text{or}\ x=1$
3. The roots $-5$ and $1$ have sum $-4$ and product $-5$, which agrees.
4. Now find $S_1^2+S_2^2$ with the identity. $S_1^2+S_2^2=(S_1+S_2)^2-2S_1S_2=(-4)^2-2(-5)=16+10=26$
5. Check with the roots: $(-5)^2+1^2=25+1=26$.

S_1+S_2=-4,\quad S_1S_2=-5,\quad S_1^2+S_2^2=26

## Formation of an equation whose roots are given · Often examined

So far the roots of given equations have been found. Here the roots are known and the equation is wanted. Suppose the roots of a quadratic equation are $4$ and $-\dfrac13$. Then $x=4$ and $x=-\dfrac13$ give the factors $x-4=0$ and $x+\dfrac13=0$ of the required equation:

> (x-4)(3x+1)=0\;\Rightarrow\;3x^2+x-12x-4=0\;\Rightarrow\;3x^2-11x-4=0
>

(The factor $x+\dfrac13$ was multiplied by $3$ to remove the fraction.) That is the required equation. The same idea works in general.

### Derivation Equation with given roots

**Aim.** Form the quadratic equation whose roots are $S_1$ and $S_2$.

1. Let $x=S_1$ and $x=S_2$. Then $x-S_1=0$ and $x-S_2=0$. $x-S_1=0,\qquad x-S_2=0$
2. The product of the two factors is zero. $(x-S_1)(x-S_2)=0$
3. Expand. $x^2-(S_1+S_2)x+S_1S_2=0$
4. Write $S=S_1+S_2$ for the sum of the roots and $P=S_1S_2$ for their product. $x^2-Sx+P=0\qquad\text{(i)}$

Result

x^2-Sx+P=0

Formula (i) forms a quadratic equation when its roots are given: subtract the sum times $x$, then add the product. Multiply by a common denominator if the coefficients are fractions.

> **Common mistake**
> The middle term is
>
> -Sx
>
> , with a minus sign. For roots
>
> 2
>
> and
>
> 3
>
> the equation is
>
> x^2-5x+6=0
>
> , not
>
> x^2+5x+6=0
>
> .
>

#### Example: roots $\dfrac14$ and $-1$

Form a quadratic equation whose roots are $\dfrac14$ and $-1$.

1. Let $x=\dfrac14$ and $x=-1$. Then $x-\dfrac14=0$ and $x+1=0$.
2. Clear the fraction in the first factor: $x-\dfrac14=0$ is the same as $4x-1=0$. $4x-1=0,\qquad x+1=0$
3. The factors of the equation are $(4x-1)$ and $(x+1)$. $(4x-1)(x+1)=0$
4. Expand. $4x^2+4x-x-1=0\;\Rightarrow\;4x^2+3x-1=0$

4x^2+3x-1=0

#### Example: form an equation with given roots

Form a quadratic equation with roots (i) $5$ and $6$ (ii) $-\dfrac54$ and $\dfrac{16}5$ (iii) $3+2i$ and $3-2i$.

1. **(i)** Sum and product. $S=5+6=11,\qquad P=5(6)=30$
2. Use $x^2-Sx+P=0$. $x^2-11x+30=0$
3. **(ii)** Sum, with common denominator $20$. $S=-\dfrac54+\dfrac{16}5=\dfrac{-25+64}{20}=\dfrac{39}{20}$
4. Product. $P=-\dfrac54\times\dfrac{16}5=-4$
5. Use the formula and multiply by $20$. $x^2-\dfrac{39}{20}x-4=0\;\Rightarrow\;20x^2-39x-80=0$
6. Check: the roots give factors $(4x+5)$ and $(5x-16)$ and $(4x+5)(5x-16)=20x^2-64x+25x-80=20x^2-39x-80$.
7. **(iii)** Sum, using the fact that $+2i$ and $-2i$ cancel. $S=(3+2i)+(3-2i)=6$
8. Product, using $(p+q)(p-q)=p^2-q^2$ and $i^2=-1$. $P=(3+2i)(3-2i)=9-4i^2=9+4=13$
9. Use the formula. $x^2-6x+13=0$

\text{(i) }x^2-11x+30=0;\ \text{(ii) }20x^2-39x-80=0;\ \text{(iii) }x^2-6x+13=0

> **Note**
> The book's working for part (ii) prints the sum as
>
> \dfrac{13}3
>
> and the equation as
>
> x^2-\dfrac{13}3x+4=0
>
> , that is
>
> 3x^2-13x+12=0
>
> . That does not match the roots
>
> -\dfrac54
>
> and
>
> \dfrac{16}5
>
> : the sum is
>
> \dfrac{39}{20}
>
> and the product is
>
> -4
>
> , as shown above. The working above is the correct one.
>

#### Example: roots twice the roots of a given equation

If $S_1,S_2$ are the roots of $ax^2+bx+c=0$, form the equation whose roots are twice the roots of the given equation.

1. For the given equation. $S_1+S_2=-\dfrac ba,\qquad S_1S_2=\dfrac ca$
2. The new roots are $2S_1$ and $2S_2$. Their sum is $S=2S_1+2S_2=2(S_1+S_2)=2\left(-\dfrac ba\right)=-\dfrac{2b}a$
3. Their product is $P=(2S_1)(2S_2)=4S_1S_2=4\left(\dfrac ca\right)=\dfrac{4c}a$
4. Substitute $S$ and $P$ in $x^2-Sx+P=0$. $x^2-\left(-\dfrac{2b}a\right)x+\dfrac{4c}a=0\;\Rightarrow\;x^2+\dfrac{2b}ax+\dfrac{4c}a=0$
5. Multiply by $a$. $ax^2+2bx+4c=0$

ax^2+2bx+4c=0

> **In the exam**
> Exercise 2.4 asks for equations whose roots are expressions in
>
> S_1,S_2
>
> of a given equation, such as
>
> S_1^2,S_2^2
>
> or
>
> \dfrac1{S_1},\dfrac1{S_2}
>
> . The method is always the same: find
>
> S_1+S_2
>
> and
>
> S_1S_2
>
> of the given equation, work out the new sum
>
> S
>
> and new product
>
> P
>
> , then write
>
> x^2-Sx+P=0
>
> .
>

## Simultaneous equations: one linear and one quadratic · Often examined

A system of equations having a common solution is called a system of **simultaneous equations**. The set of all ordered pairs $(x,y)$ that satisfy the system is called the **solution** of the system. This section deals with a system of two equations in two variables.

- **Simultaneous equations** — A system of equations that have a common solution.
- **Solution of the system** — The set of all ordered pairs $(x,y)$ that satisfy every equation of the system.

### Case I: one equation is linear and one is quadratic

If one equation is linear, find the value of one variable in terms of the other from the linear equation. Substitute it in the quadratic equation. This gives a quadratic equation in one variable, which can be solved. The procedure is shown by the example.

#### Example: $x+y=7$ and $x^2-xy+y^2=13$

Solve the system $x+y=7$ and $x^2-xy+y^2=13$.

1. Label the equations (i) $x+y=7$ and (ii) $x^2-xy+y^2=13$. From (i) find $x$ in terms of $y$. $x=7-y$
2. Substitute in (ii). $(7-y)^2-(7-y)y+y^2=13$
3. Expand: $(7-y)^2=49-14y+y^2$ and $(7-y)y=7y-y^2$. $49-14y+y^2-7y+y^2+y^2=13$
4. Collect like terms. $3y^2-21y+36=0$
5. Divide by $3$. $y^2-7y+12=0$
6. Factorise by splitting the middle term: $-7y=-4y-3y$. $y^2-4y-3y+12=0\;\Rightarrow\;y(y-4)-3(y-4)=0\;\Rightarrow\;(y-4)(y-3)=0$
7. So $y=4$ or $y=3$. Put each value in (i) to find $x$. $y=3\Rightarrow x=7-3=4,\qquad y=4\Rightarrow x=7-4=3$
8. Check $(4,3)$ in (ii): $16-12+9=13$. Check $(3,4)$: $9-12+16=13$.

\text{S.S.}=\{(4,3),\ (3,4)\}

> **Remember**
> Always find the other variable from the linear equation (the simple one), not from the quadratic one. Write each solution as an ordered pair
>
> (x,y)
>
> with its two values matched.
>

#### Worked example: $x-y=2$ and $x^2+y^2=20$

Solve $x-y=2$ and $x^2+y^2=20$.

1. Label the equations (i) $x-y=2$ and (ii) $x^2+y^2=20$. From (i), $x=y+2$.
2. Substitute in (ii). $(y+2)^2+y^2=20\;\Rightarrow\;y^2+4y+4+y^2=20$
3. Collect terms and divide by $2$. $2y^2+4y-16=0\;\Rightarrow\;y^2+2y-8=0$
4. Factorise: the numbers with product $-8$ and sum $2$ are $4$ and $-2$. $(y+4)(y-2)=0\;\Rightarrow\;y=-4\ \text{or}\ y=2$
5. Find $x=y+2$ for each. $y=2\Rightarrow x=4,\qquad y=-4\Rightarrow x=-2$
6. Check $(4,2)$: $4-2=2$ and $16+4=20$. Check $(-2,-4)$: $-2+4=2$ and $4+16=20$.

\text{S.S.}=\{(4,2),\ (-2,-4)\}

## Simultaneous equations: both equations quadratic · Often examined

### Case II: both equations are quadratic

The equations in this case are classified as:

1. both equations contain only x^2 and y^2 terms (and a constant);
2. one of the equations is homogeneous in x and y ;
3. both equations are non-homogeneous.

The methods of solving the first two types are explained through the following examples.

> **Intuition**
> An equation is homogeneous in
>
> x
>
> and
>
> y
>
> when every term containing the variables has the same total degree. In
>
> 6x^2+xy-y^2=0
>
> each term has degree
>
> 2
>
> (
>
> x^2
>
> ,
>
> xy
>
> and
>
> y^2
>
> ) and the right side is
>
> 0
>
> , so it is homogeneous. Such an equation can always be factorised into two linear factors.
>

#### Example: $x^2+y^2=25$ and $2x^2+3y^2=66$

Solve the system $x^2+y^2=25$ and $2x^2+3y^2=66$.

1. Label the equations (i) $x^2+y^2=25$ and (ii) $2x^2+3y^2=66$. Multiply (i) by $2$ so that the $x^2$ terms match. $2x^2+2y^2=50$
2. Subtract this from (ii). $\begin{aligned}2x^2+3y^2&=66\\2x^2+2y^2&=50\\\hline y^2&=16\end{aligned}$
3. Put $y^2=16$ in (i). $x^2+16=25\;\Rightarrow\;x^2=9$
4. Take the square roots. $x=\pm3,\qquad y=\pm4$
5. Every combination of signs satisfies both equations because only squares appear. Check $(3,-4)$: $9+16=25$ and $18+48=66$.

\text{S.S.}=\{(\pm3,\pm4)\}=\{(3,4),(3,-4),(-3,4),(-3,-4)\}

#### Example: $x^2+y^2=20$ and $6x^2+xy-y^2=0$

Solve the system $x^2+y^2=20$ and $6x^2+xy-y^2=0$.

1. Label the equations (i) $x^2+y^2=20$ and (ii) $6x^2+xy-y^2=0$. Equation (ii) is homogeneous. Write it with $y^2$ first and positive. $y^2-xy-6x^2=0$
2. Factorise by splitting the middle term: $-xy=-3xy+2xy$. $y^2-3xy+2xy-6x^2=0\;\Rightarrow\;y(y-3x)+2x(y-3x)=0\;\Rightarrow\;(y-3x)(y+2x)=0$
3. Zero product property. $y=3x\quad\text{(iii)}\qquad\text{or}\qquad y=-2x\quad\text{(iv)}$
4. Put $y=3x$ in (i). $x^2+9x^2=20\;\Rightarrow\;10x^2=20\;\Rightarrow\;x^2=2\;\Rightarrow\;x=\pm\sqrt2$
5. From (iii): when $x=\sqrt2$, $y=3\sqrt2$; when $x=-\sqrt2$, $y=-3\sqrt2$.
6. Put $y=-2x$ in (i). $x^2+4x^2=20\;\Rightarrow\;5x^2=20\;\Rightarrow\;x^2=4\;\Rightarrow\;x=\pm2$
7. From (iv): when $x=2$, $y=-4$; when $x=-2$, $y=4$.
8. Check $(2,-4)$ in (ii): $6(4)+(2)(-4)-16=24-8-16=0$. Check $(\sqrt2,3\sqrt2)$: $12+6-18=0$.

\text{S.S.}=\{(\sqrt2,3\sqrt2),\ (-\sqrt2,-3\sqrt2),\ (2,-4),\ (-2,4)\}

> **Common mistake**
> When a homogeneous equation gives
>
> y=3x
>
> and
>
> y=-2x
>
> , the values of
>
> y
>
> must be taken from the same line as
>
> x
>
> .
>
> (\sqrt2,-3\sqrt2)
>
> is not a solution: it does not satisfy
>
> y=3x
>
> or
>
> y=-2x
>
> . Do not combine every
>
> x
>
> with every
>
> y
>
> .
>

> **Note**
> The book lists a third type, where both equations are non-homogeneous, but gives no worked example for it. The questions of Exercise 2.5 fall under the types worked above.
>

> **Test taking tip**
> Test taking tip from the book: most standardised tests have a time limit, so budget your time carefully. Some questions are much easier than others. If you cannot answer one within a few minutes, go on to the next. If time is left at the end, go back to the ones you skipped.
>

## Real problems involving quadratic equations · Often examined

Many problems lead to quadratic equations. To form the equation, use symbols for the unknown quantities. To solve a problem:

1. suppose the unknown quantities to be x (or y );
2. translate the problem into symbols and form the equation that satisfies the conditions.

The book also gives a problem solving plan with four stages: **explore** the problem, **plan** the solution, **solve** the problem and **examine** the solution. The last stage matters in quadratic problems: a quadratic equation has two roots, and a root that does not fit the situation (a negative length, for instance) must be rejected.

#### Example: length and breadth of a room

The length of a room is $3$ m greater than its breadth. If the area of the room is $180\,\mathrm{m^2}$, find the length and breadth of the room.

1. Let the breadth be $x$ metres. The length is $x+3$ metres.
2. Area $=$ length $\times$ breadth, so by the condition $x(x+3)=180$
3. Standard form. $x^2+3x-180=0$
4. Factorise: the numbers with product $-180$ and sum $3$ are $15$ and $-12$. $(x+15)(x-12)=0\;\Rightarrow\;x=-15\ \text{or}\ x=12$
5. The breadth cannot be negative, so take $x=12$. Then the length is $x+3=15$.
6. Check: $12\times15=180$.

\text{breadth }12\,\mathrm{m},\ \text{length }15\,\mathrm{m}

#### Example: coordinates of a point

The sum of the Cartesian coordinates of a point is $6$ and the sum of their squares is $20$. Find the coordinates of the point.

1. Let $(x,y)$ be the point. By the conditions: $x+y=6\ \text{(i)},\qquad x^2+y^2=20\ \text{(ii)}$
2. From (i), $y=6-x$. Put it in (ii). $x^2+(6-x)^2=20\;\Rightarrow\;x^2+36-12x+x^2=20$
3. Collect terms and divide by $2$. $2x^2-12x+16=0\;\Rightarrow\;x^2-6x+8=0$
4. Factorise by splitting the middle term: $-6x=-4x-2x$. $x^2-4x-2x+8=0\;\Rightarrow\;x(x-4)-2(x-4)=0\;\Rightarrow\;(x-4)(x-2)=0$
5. So $x=4$ or $x=2$. Find $y=6-x$. $x=4\Rightarrow y=2,\qquad x=2\Rightarrow y=4$

\text{the point is }(4,2)\ \text{or}\ (2,4)

#### Worked example: a ladder against a wall

A $13$ m ladder leans against a vertical wall. The height it reaches on the wall is $7$ m more than the distance of its foot from the wall. Find both distances.

1. Let the foot of the ladder be $x$ metres from the wall. The height reached is $x+7$ metres. The wall, the ground and the ladder form a right-angled triangle with hypotenuse $13$.
2. Pythagoras' theorem. $x^2+(x+7)^2=13^2$
3. Expand and move all terms to the left. $x^2+x^2+14x+49-169=0\;\Rightarrow\;2x^2+14x-120=0$
4. Divide by $2$. $x^2+7x-60=0$
5. Factorise: the numbers with product $-60$ and sum $7$ are $12$ and $-5$. $(x+12)(x-5)=0\;\Rightarrow\;x=-12\ \text{or}\ x=5$
6. A distance cannot be negative, so $x=5$ and the height is $x+7=12$.
7. Check: $5^2+12^2=25+144=169=13^2$.


![A right-angled triangle formed by a vertical wall, the ground and a ladder drawn in accent from the top of the wall to the ground. The wall is labelled height x plus 7, the ground foot x, and the ladder 13 m.](images/unit-2-quadratic-equations-fig07.svg)

*Figure: the ladder, wall and ground form a right-angled triangle with sides x , x+7 and 13 (metres).*


\text{foot }5\,\mathrm{m}\ \text{from the wall},\ \text{height }12\,\mathrm{m}

> **I have learnt**
> What the unit covers (the book's summary). (1)
>
> ax^2+bx+c=0
>
> ,
>
> a\neq0
>
> , is the standard form of a quadratic equation in one variable
>
> x
>
> . (2) It can be solved by factorisation, completing the square or the quadratic formula (and by graphing). (3) Some equations are not quadratic but can be reduced to quadratic form. (4) The expression
>
> b^2-4ac
>
> under the radical in the quadratic formula is the discriminant, which tells the nature of the roots. (5) Sum of roots
>
> S=-\dfrac ba
>
> and product of roots
>
> P=\dfrac ca
>
> . (6) The equation with roots of sum
>
> S
>
> and product
>
> P
>
> is
>
> x^2-Sx+P=0
>
> . (7) A system of equations with a common solution is a system of simultaneous equations, and the set of all ordered pairs
>
> (x,y)
>
> that satisfy it is its solution.
>

## Formula sheet

**Standard form of a quadratic equation**

$$ ax^2+bx+c=0,\qquad a\neq0 $$
$a$, $b$, $c$: real coefficients; $a$ is the coefficient of $x^2$ and cannot be $0$

**Zero product property**

$$ ab=0\;\Rightarrow\;a=0\ \text{or}\ b=0 $$
$a$, $b$: real numbers or expressions; the product must equal $0$

**Completing the square**

$$ x^2+bx+\left(\dfrac b2\right)^2=\left(x+\dfrac b2\right)^2 $$
$b$: coefficient of $x$; add the square of half of it to both sides

**Quadratic formula**

$$ x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a} $$
The two roots of $ax^2+bx+c=0$, $a\neq0$

**Reciprocal equation substitution**

$$ y=x+\dfrac1x,\qquad x^2+\dfrac1{x^2}=y^2-2 $$
Used to reduce $ax^4+bx^3+cx^2+bx+a=0$ to a quadratic in $y$

**Discriminant**

$$ \text{Disc}=b^2-4ac $$
Positive: two real unequal roots (rational if a perfect square, otherwise irrational); zero: two equal real roots; negative: imaginary roots

**Sum of roots**

$$ S_1+S_2=-\dfrac ba $$
$S_1$, $S_2$: the roots of $ax^2+bx+c=0$

**Product of roots**

$$ S_1S_2=\dfrac ca $$
$S_1$, $S_2$: the roots of $ax^2+bx+c=0$

**Symmetric functions of the roots**

$$ S_1^2+S_2^2=(S_1+S_2)^2-2S_1S_2,\qquad (S_1-S_2)^2=(S_1+S_2)^2-4S_1S_2 $$
Express a symmetric function through the sum and product

**Equation from its roots**

$$ x^2-Sx+P=0 $$
$S$: sum of the roots; $P$: product of the roots

## Key terms

- **Quadratic equation** — An equation that can be written as $ax^2+bx+c=0$ with $a\neq0$; its degree is $2$.
- **Standard form** — The form $ax^2+bx+c=0$, with every term on the left and $0$ on the right.
- **Root** — A value of the variable that makes an equation true; also called a solution.
- **Solution set** — The set of all roots of an equation, written S.S.
- **Zero of a function** — A value of $x$ for which $f(x)=0$; the $x$-coordinate of an $x$-intercept of the graph.
- **$x$-intercept** — A point where the graph of a function meets the $x$-axis.
- **Zero product property** — If $ab=0$ then $a=0$ or $b=0$.
- **Completing the square** — Adding the square of half the coefficient of $x$ to $x^2+bx$ to make a perfect square trinomial.
- **Quadratic formula** — $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$, which gives the roots of $ax^2+bx+c=0$.
- **Equation reducible to quadratic form** — An equation that is not quadratic but becomes quadratic after a suitable substitution.
- **Reciprocal equation** — An equation that is unchanged when the variable is replaced by its reciprocal, such as $ax^4+bx^3+cx^2+bx+a=0$.
- **Exponential equation** — An equation in which the variable appears in an exponent, such as $a\,k^{2x}+b\,k^x+c=0$.
- **Discriminant** — The expression $b^2-4ac$ under the radical in the quadratic formula; it tells the nature of the roots.
- **Imaginary (complex) roots** — Roots containing $\sqrt{-1}=i$; they occur when the discriminant is negative.
- **Sum and product of roots** — For $ax^2+bx+c=0$: sum $=-\dfrac ba$ and product $=\dfrac ca$.
- **Symmetric function of the roots** — An expression in $S_1$ and $S_2$ that does not change when the roots are interchanged, such as $S_1^2+S_2^2$.
- **Simultaneous equations** — A system of equations having a common solution.
- **Solution of a system** — The set of all ordered pairs $(x,y)$ that satisfy every equation of the system.
- **Homogeneous equation** — An equation in $x$ and $y$ in which every variable term has the same total degree, such as $6x^2+xy-y^2=0$.

## Exercise 2.1p. 33–34

Writing a quadratic equation in standard form $ax^2+bx+c=0$, and solving it by factoring, completing the square and the quadratic formula.

### Q1

Write the following quadratic equation in standard form.

**Solution**

**(i) $(x+2)(x-3)=5$**

1. Multiply out the brackets on the left. $(x+2)(x-3)=x^2-3x+2x-6=x^2-x-6$
2. Put the right-hand side in the equation and move 5 to the left (subtract 5 from both sides) so that the right side is 0. $x^2-x-6-5=0$
3. Collect like terms. $x^2-x-11=0$

x^2-x-11=0

**(ii) $(x-5)^2-(2x+4)^2=7$**

1. Expand each square using $(a\pm b)^2=a^2\pm2ab+b^2$. $(x-5)^2=x^2-10x+25,\qquad(2x+4)^2=4x^2+16x+16$
2. Subtract the second square from the first. Take care of the minus sign in front of the bracket. $x^2-10x+25-4x^2-16x-16=7$
3. Collect like terms on the left and subtract 7 from both sides. $-3x^2-26x+9-7=0\;\Rightarrow\;-3x^2-26x+2=0$
4. Multiply by $-1$ so that the coefficient of $x^2$ is positive (allowed, as $-1\neq0$). $3x^2+26x-2=0$

3x^2+26x-2=0

**(iii) $x=x(x-1)$**

1. Expand the right-hand side. $x=x^2-x$
2. Move every term to one side. $0=x^2-x-x$
3. Collect like terms. $x^2-2x=0$

x^2-2x=0

**Book answer.** (i) $x^2-x-11=0$; (ii) $3x^2+26x-2=0$; (iii) $x^2-2x=0$

### Q2

Solve the following equations by factoring method.

**Solution**

**(i) $(x-1)(x-4)=0$**

1. The equation is already factorised. Use the zero-product property: if $ab=0$ then $a=0$ or $b=0$. $x-1=0\quad\text{or}\quad x-4=0$
2. Solve each linear equation. $x=1\quad\text{or}\quad x=4$

\text{S.S.}=\{1,4\}

**(ii) $x^2-2x+1=0$**

1. The left side is a perfect square, $a^2-2ab+b^2=(a-b)^2$ with $a=x$, $b=1$. $(x-1)^2=0$
2. Write it as two equal factors and apply the zero-product property. $(x-1)(x-1)=0\;\Rightarrow\;x-1=0\ \text{or}\ x-1=0$
3. Both factors give the same root (a repeated root). $x=1,\ x=1$

\text{S.S.}=\{1\}

**(iii) $x^2-7x-8=0$**

1. Find two numbers whose product is $-8$ and whose sum is $-7$: they are $-8$ and $+1$. Split the middle term. $x^2-8x+x-8=0$
2. Group in pairs and take out the common factor of each pair. $x(x-8)+1(x-8)=0$
3. Take out the common bracket. $(x-8)(x+1)=0$
4. Zero-product property. $x-8=0\ \text{or}\ x+1=0\;\Rightarrow\;x=8\ \text{or}\ x=-1$

\text{S.S.}=\{-1,8\}

**(iv) $x^2-4x+4=(2x-7)^2$**

1. Expand the right-hand side: $(2x-7)^2=4x^2-28x+49$. $x^2-4x+4=4x^2-28x+49$
2. Bring all terms to the right side so that the coefficient of $x^2$ stays positive. $0=4x^2-x^2-28x+4x+49-4=3x^2-24x+45$
3. Divide by the common factor 3. $x^2-8x+15=0$
4. Split the middle term: two numbers with product 15 and sum $-8$ are $-3$ and $-5$. $x^2-3x-5x+15=0\;\Rightarrow\;x(x-3)-5(x-3)=0$
5. Factorise and use the zero-product property. $(x-3)(x-5)=0\;\Rightarrow\;x=3\ \text{or}\ x=5$

\text{S.S.}=\{3,5\}

**(v) $\left(2x+\dfrac74\right)^2=\dfrac{48x^2+529}{16}$**

1. Expand the left side: $(2x)^2+2(2x)\left(\tfrac74\right)+\left(\tfrac74\right)^2$. $4x^2+7x+\dfrac{49}{16}=\dfrac{48x^2+529}{16}$
2. Multiply every term by 16 to clear the fractions. $64x^2+112x+49=48x^2+529$
3. Move everything to the left side. $16x^2+112x-480=0$
4. Divide by 16. $x^2+7x-30=0$
5. Two numbers with product $-30$ and sum $7$ are $10$ and $-3$. Split the middle term. $x^2+10x-3x-30=0\;\Rightarrow\;x(x+10)-3(x+10)=0$
6. Factorise and apply the zero-product property. $(x+10)(x-3)=0\;\Rightarrow\;x=-10\ \text{or}\ x=3$

\text{S.S.}=\{3,-10\}

**Book answer.** (i) $\{1,4\}$; (ii) $\{1\}$; (iii) $\{-1,8\}$; (iv) $\{3,5\}$; (v) $\{3,-10\}$

### Q3

Solve the following equations by completing the square method.

**Solution**

**(i) $x^2+4x-32=0$**

1. Shift the constant term to the right side. $x^2+4x=32$
2. The coefficient of $x^2$ is 1. Add the square of half the coefficient of $x$, $\left(\tfrac42\right)^2=4$, to both sides. $x^2+4x+4=32+4$
3. The left side is now a perfect square. $(x+2)^2=36$
4. Take the square root of both sides (both signs). $x+2=\pm6$
5. Form the two linear equations and solve. $x=-2+6=4\quad\text{or}\quad x=-2-6=-8$

\text{S.S.}=\{4,-8\}

**(ii) $x^2+8x=0$**

1. The constant term is already on the right side (it is 0). Add $\left(\tfrac82\right)^2=16$ to both sides. $x^2+8x+16=16$
2. Write the left side as a square. $(x+4)^2=16$
3. Take the square root of both sides. $x+4=\pm4$
4. Solve the two linear equations. $x=-4+4=0\quad\text{or}\quad x=-4-4=-8$

\text{S.S.}=\{0,-8\}

**(iii) $x^2+6x-9=0$**

1. Shift $-9$ to the right side. $x^2+6x=9$
2. Add $\left(\tfrac62\right)^2=9$ to both sides. $x^2+6x+9=9+9$
3. Perfect square on the left. $(x+3)^2=18$
4. Take the square root; $\sqrt{18}=\sqrt{9\times2}=3\sqrt2$. $x+3=\pm3\sqrt2$
5. Solve for $x$. $x=-3\pm3\sqrt2$

\text{S.S.}=\{-3+3\sqrt2,\,-3-3\sqrt2\}

**(iv) $3x^2+12x+8=0$**

1. Shift the constant term to the right side. $3x^2+12x=-8$
2. The coefficient of $x^2$ is 3, not 1, so divide every term by 3. $x^2+4x=-\dfrac83$
3. Add $\left(\tfrac42\right)^2=4$ to both sides. $x^2+4x+4=4-\dfrac83=\dfrac43$
4. Perfect square on the left. $(x+2)^2=\dfrac43$
5. Take the square root; $\sqrt{4/3}=2/\sqrt3$. $x+2=\pm\dfrac{2}{\sqrt3}$
6. Solve for $x$ and put over the common denominator $\sqrt3$. $x=-2\pm\dfrac2{\sqrt3}=\dfrac{-2\sqrt3\pm2}{\sqrt3}$

\text{S.S.}=\left\{\dfrac{-2\sqrt3\pm2}{\sqrt3}\right\}

**(v) $x^2+x+1=0$**

1. Shift the constant term to the right side. $x^2+x=-1$
2. Add $\left(\tfrac12\right)^2=\tfrac14$ to both sides. $x^2+x+\dfrac14=-1+\dfrac14=-\dfrac34$
3. Perfect square on the left. $\left(x+\dfrac12\right)^2=-\dfrac34$
4. A square cannot be negative for a real $x$, so the roots are complex. Take the square root using $\sqrt{-1}=i$. $x+\dfrac12=\pm\dfrac{\sqrt3}{2}\,i$
5. Solve for $x$. $x=\dfrac{-1\pm\sqrt3\,i}{2}$

\text{S.S.}=\left\{\dfrac{-1+\sqrt3\,i}{2},\dfrac{-1-\sqrt3\,i}{2}\right\}

**(vi) $4x^2-8x-5=0$**

1. Shift the constant term to the right side. $4x^2-8x=5$
2. Divide every term by 4. $x^2-2x=\dfrac54$
3. Add $\left(\tfrac22\right)^2=1$ to both sides. $x^2-2x+1=\dfrac54+1=\dfrac94$
4. Perfect square on the left. $(x-1)^2=\dfrac94$
5. Take the square root. $x-1=\pm\dfrac32$
6. Solve the two linear equations. $x=1+\dfrac32=\dfrac52\quad\text{or}\quad x=1-\dfrac32=-\dfrac12$

\text{S.S.}=\left\{\dfrac52,-\dfrac12\right\}

**Book answer.** (i) $\{4,-8\}$; (ii) $\{0,-8\}$; (iii) $\{-3\pm3\sqrt2\}$; (iv) $\left\{\frac{-2\sqrt3\pm2}{\sqrt3}\right\}$; (v) $\left\{\frac{-1\pm\sqrt{-3}}{2}\right\}$; (vi) $\left\{\frac52,-\frac12\right\}$

### Q4

Solve the following equations by quadratic formula.

**Solution**

**(i) $x^2-9=0$**

1. Compare with $ax^2+bx+c=0$. $a=1,\ b=0,\ c=-9$
2. Find the discriminant $b^2-4ac$. $b^2-4ac=0-4(1)(-9)=36$
3. Put the values in the quadratic formula $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ and simplify. $x=\dfrac{0\pm\sqrt{36}}{2}=\dfrac{\pm6}{2}=\pm3$

\text{S.S.}=\{3,-3\}

**(ii) $2x^2+5x+1=0$**

1. Compare with $ax^2+bx+c=0$. $a=2,\ b=5,\ c=1$
2. Find the discriminant $b^2-4ac$. $b^2-4ac=25-4(2)(1)=17$
3. Put the values in the quadratic formula $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ and simplify. $x=\dfrac{-5\pm\sqrt{17}}{4}$

\text{S.S.}=\left\{\dfrac{-5+\sqrt{17}}{4},\dfrac{-5-\sqrt{17}}{4}\right\}

**(iii) $x^2-23x-24=0$**

1. Compare with $ax^2+bx+c=0$. $a=1,\ b=-23,\ c=-24$
2. Find the discriminant $b^2-4ac$. $b^2-4ac=529+96=625$
3. Put the values in the quadratic formula $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ and simplify. $x=\dfrac{23\pm\sqrt{625}}{2}=\dfrac{23\pm25}{2}\;\Rightarrow\;x=24\ \text{or}\ x=-1$

\text{S.S.}=\{-1,24\}

**(iv) $(x+1)^2=(2x-1)^2$**

1. First write in standard form. Expand both squares. $x^2+2x+1=4x^2-4x+1$
2. Move all terms to the right side and collect. $0=3x^2-6x$
3. Compare with $ax^2+bx+c=0$. $3x^2-6x=0:\ a=3,\ b=-6,\ c=0$
4. Find the discriminant $b^2-4ac$. $b^2-4ac=36-0=36$
5. Put the values in the quadratic formula $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ and simplify. $x=\dfrac{6\pm\sqrt{36}}{6}=\dfrac{6\pm6}{6}\;\Rightarrow\;x=2\ \text{or}\ x=0$

\text{S.S.}=\{0,2\}

**(v) $\dfrac{x+1}{2}-\dfrac{x(x+2)}{3}=0$**

1. Clear the fractions by multiplying by the LCM 6. $3(x+1)-2x(x+2)=0$
2. Expand and collect, then multiply by $-1$. $3x+3-2x^2-4x=0\;\Rightarrow\;-2x^2-x+3=0\;\Rightarrow\;2x^2+x-3=0$
3. Compare with $ax^2+bx+c=0$. $a=2,\ b=1,\ c=-3$
4. Find the discriminant $b^2-4ac$. $b^2-4ac=1+24=25$
5. Put the values in the quadratic formula $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ and simplify. $x=\dfrac{-1\pm5}{4}\;\Rightarrow\;x=1\ \text{or}\ x=-\dfrac32$

\text{S.S.}=\left\{1,-\dfrac32\right\}

**(vi) $(x-2)(x-6)=(2x+1)(x+1)$**

1. Multiply out both sides. $x^2-8x+12=2x^2+3x+1$
2. Move everything to the right side and collect. $0=x^2+11x-11\;\Rightarrow\;x^2+11x-11=0$
3. Compare with $ax^2+bx+c=0$. $a=1,\ b=11,\ c=-11$
4. Find the discriminant $b^2-4ac$. $b^2-4ac=121+44=165$
5. Put the values in the quadratic formula $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ and simplify. $x=\dfrac{-11\pm\sqrt{165}}{2}$

\text{S.S.}=\left\{\dfrac{-11\pm\sqrt{165}}{2}\right\}

**Book answer.** (i) $\{3,-3\}$; (ii) $\left\{\frac{-5\pm\sqrt{17}}{4}\right\}$; (iii) $\{-1,24\}$; (iv) $\{0,2\}$; (v) $\left\{1,-\frac32\right\}$; (vi) $\left\{\frac{-11\pm\sqrt{165}}{2}\right\}$

### Q5

Solve $x^2+6x=-9$ by graphing and factoring method.

**Solution**

##### Factoring method

1. Write in standard form by adding 9 to both sides. $x^2+6x+9=0$
2. The left side is a perfect square: two numbers with product 9 and sum 6 are 3 and 3. $(x+3)(x+3)=0\;\Rightarrow\;(x+3)^2=0$
3. Zero-product property: both factors give the same root. $x+3=0\;\Rightarrow\;x=-3,\ x=-3$

##### Graphing method

The related function is $y=x^2+6x+9$. The roots of the equation are the $x$-values where the graph meets the $x$-axis ($y=0$). Make a table of ordered pairs.

| x | -6 | -5 | -4 | -3 | -2 | -1 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $y=x^2+6x+9$ | 9 | 4 | 1 | 0 | 1 | 4 | 9 |

![The curve touches the $x$-axis at one point only, $x=-3$, so the equation has one repeated root.](../../images-shared/chart/b12b07a4d28d3d5c.png)

*The curve touches the $x$-axis at one point only, $x=-3$, so the equation has one repeated root.*

The graph touches the $x$-axis at $(-3,0)$ and does not cross it, so the two roots coincide. Both methods agree.

\text{S.S.}=\{-3,-3\}

**Book answer.** $\{-3,-3\}$

### Q6

Graph the function $y=x^2+2x+4$ and verifying solution by completing square method.

**Solution**

##### Graph of the function

Choose several values of $x$ and find $y=x^2+2x+4$ for each.

| x | -4 | -3 | -2 | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | 12 | 7 | 4 | 3 | 4 | 7 | 12 |

![The lowest point is $(-1,3)$, which is above the $x$-axis. The curve never meets the $x$-axis.](../../images-shared/chart/102890babf0a01f0.png)

*The lowest point is $(-1,3)$, which is above the $x$-axis. The curve never meets the $x$-axis.*

The lowest point of the curve (the vertex) is $(-1,3)$ and it lies above the $x$-axis. A curve that never meets the $x$-axis means that $x^2+2x+4=0$ has no real roots.

##### Verifying by completing the square

1. Put $y=0$ to find the roots and shift the constant to the right side. $x^2+2x+4=0\;\Rightarrow\;x^2+2x=-4$
2. Add $\left(\tfrac22\right)^2=1$ to both sides. $x^2+2x+1=-4+1$
3. Perfect square on the left. $(x+1)^2=-3$
4. A real number squared is never negative, so there is no real solution. Using $\sqrt{-1}=i$ gives complex roots. $x+1=\pm\sqrt3\,i\;\Rightarrow\;x=-1\pm\sqrt3\,i$
5. This agrees with the graph: no real roots, and the vertex $x=-1$ is the real part of both roots.

x=-1\pm\sqrt3\,i\ \text{(no real roots)}

**Book answer.** $-1\pm\sqrt3\,i$

### Q7

Explain each term:

**Solution**

**(i) Solution**

A value of the variable which makes an equation a true statement is called a **solution** of the equation. For example $x=2$ is a solution of $x^2-4=0$ because $2^2-4=0$. The set of all solutions is the solution set.

**(ii) root**

A **root** of an equation $P(x)=0$ is a number $a$ such that $P(a)=0$. For a quadratic equation, roots and solutions mean the same thing. A quadratic equation has two roots (they may be equal). For example, $x=1$ and $x=4$ are the roots of $(x-1)(x-4)=0$.

**(iii) Zero of a function**

A **zero of a function** $f$ is a value of $x$ for which $f(x)=0$. It is the $x$-coordinate of a point where the graph meets the $x$-axis. The zeros of $f(x)=x^2-18x+32$ are 2 and 16, which are the roots of $x^2-18x+32=0$.

**(iv) x-intercept**

An **$x$-intercept** is the point where a graph crosses or touches the $x$-axis. Its $y$-coordinate is 0. The $x$-intercepts of the graph of $y=x^2-2x-15$ are $(-3,0)$ and $(5,0)$; their $x$-values are the zeros of the function.

### Q8

Can a quadratic equation have more than two solutions? Why or why not?

**Solution**

No. A quadratic equation has degree 2 (the greatest power of $x$ is 2), so it has exactly two roots (equal or different) and never more than two solutions.

1. Reason 1: the factors. Any quadratic can be written as a product of two linear factors. $ax^2+bx+c=a(x-\alpha)(x-\beta)$
2. By the zero-product property the product is zero only when one of the two factors is zero, so only $x=\alpha$ or $x=\beta$ can be solutions.
3. Reason 2: the formula. The quadratic formula gives one value for the sign $+$ and one for the sign $-$. $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$
4. Reason 3: the graph. A parabola can cut a straight line (the $x$-axis) in at most two points.

**Book answer.** Only two solutions, degree is 2

### Q9

Plans for rectangular ice-skating rink that is 30 m by 60 m have to be revised to double the area of the playground by adding strips of the same width to a side and an end of the area to form a rectangle. Find the width of the strips. What are the dimensions of the playground now?

**Solution**


![A rectangle 60 metres by 30 metres with a strip of width x added along its right side and its bottom edge, making a larger rectangle 60 plus x by 30 plus x.](images/unit-2-quadratic-equations-fig08.svg)

*The rink (60 m by 30 m) with a strip of width x added along one side and one end.*


1. Let the width of each strip be $x$ metres. The old area is $30\times60=1800\ \mathrm{m^2}$, so the new area must be $2\times1800=3600\ \mathrm{m^2}$. $\text{new area}=3600$
2. Adding a strip along the end makes the length $60+x$ and along the side makes the width $30+x$. New area = length $\times$ width. $(60+x)(30+x)=3600$
3. Multiply out the left side. $1800+60x+30x+x^2=3600$
4. Write in standard form. $x^2+90x-1800=0$
5. Use the quadratic formula with $a=1$, $b=90$, $c=-1800$. $x=\dfrac{-90\pm\sqrt{90^2-4(1)(-1800)}}{2}=\dfrac{-90\pm\sqrt{8100+7200}}{2}=\dfrac{-90\pm\sqrt{15300}}{2}$
6. $\sqrt{15300}\approx123.69$. The negative value $x\approx-106.85$ is rejected, because a width cannot be negative. $x=\dfrac{-90+123.69}{2}\approx16.85$
7. Add the width to each side of the rink. $60+16.85=76.85,\qquad30+16.85=46.85$
8. Check: $76.85\times46.85\approx3600$.

x\approx16.85\ \mathrm{m};\quad\text{playground }76.85\ \mathrm{m}\times46.85\ \mathrm{m}

**Book answer.** Width of strips approximately 16.85 m; new dimensions approximately 76.85 m by 46.85 m

### Q10

If a car has an initial speed of $20\ \mathrm{m/s}$ and a constant acceleration of $2\ \mathrm{m/s^2}$, determine the amount of time it takes to travel $145\ \mathrm m$. (Use: $S=v_it+\tfrac12at^2$)

**Solution**

Given

- v_i = 20\,\mathrm{m\,s^{-1}}
- a = 2\,\mathrm{m\,s^{-2}}
- S = 145\,\mathrm{m}

To find

- t

1. Write the given formula and substitute the data. $S=v_it+\tfrac12at^2\;\Rightarrow\;145=20t+\tfrac12(2)t^2=20t+t^2$
2. Write in standard form. $t^2+20t-145=0$
3. Use the quadratic formula with $a=1$, $b=20$, $c=-145$. $t=\dfrac{-20\pm\sqrt{400+580}}{2}=\dfrac{-20\pm\sqrt{980}}{2}=-10\pm\sqrt{245}$
4. $\sqrt{245}\approx15.65$. Time cannot be negative, so reject $t=-10-15.65$. $t=-10+15.65\approx5.65\,\mathrm{s}$
5. Check: $20(5.65)+(5.65)^2=113+31.9\approx145$ m.

t\approx5.65\,\mathrm{s}

**Book answer.** Approximately 5.65 seconds

## Exercise 2.2p. 40–41

Equations that are not quadratic but reduce to quadratic form by a substitution: $x^2=y$, $P(x)=y$, $x+\frac1x=y$, $k^x=y$, or $x^2+5x=y$ for four linear factors.

### Q1

Reduce the following equations to quadratic form using suitable substitution.

**Solution**

**(i) $ax^4+bx^2+c=0$**

1. Notice that $x^4=(x^2)^2$. Put $x^2=y$. $x^2=y\;\Rightarrow\;x^4=y^2$
2. Replace in the equation. $ay^2+by+c=0$

ay^2+by+c=0

**(ii) $9x^6-3x^3+7=0$**

1. Notice that $x^6=(x^3)^2$. Put $x^3=y$. $x^3=y\;\Rightarrow\;x^6=y^2$
2. Replace in the equation. $9y^2-3y+7=0$

9y^2-3y+7=0

**(iii) $3x+\dfrac{4}{6x-2}=-1$**

1. The denominator is $6x-2$. Put $y=6x-2$, so $x=\dfrac{y+2}{6}$ and $3x=\dfrac{y+2}{2}$. $\dfrac{y+2}{2}+\dfrac4y=-1$
2. Multiply every term by $2y$ to clear the fractions. $y(y+2)+8=-2y$
3. Move everything to the left side and collect. $y^2+4y+8=0$

y^2+4y+8=0

**(iv) $(x+1)^2+\dfrac{3}{(x+1)^2}=4$**

1. Put $(x+1)^2=y$. $y+\dfrac3y=4$
2. Multiply by $y$. $y^2+3=4y$
3. Standard form. $y^2-4y+3=0$

y^2-4y+3=0

**(v) $3\left(x^2+\dfrac1{x^2}\right)+8\left(x+\dfrac1x\right)+11=0$**

1. Put $y=x+\dfrac1x$. Square both sides. $y^2=x^2+2+\dfrac1{x^2}\;\Rightarrow\;x^2+\dfrac1{x^2}=y^2-2$
2. Replace in the equation. $3(y^2-2)+8y+11=0$
3. Expand and collect. $3y^2-6+8y+11=0\;\Rightarrow\;3y^2+8y+5=0$

3y^2+8y+5=0

**(vi) $3x^4+7x^3+5x^2-7x+3=0$**

1. Divide by $x^2$ ($x\neq0$). The outer terms $3x^4$ and $3$ have the same coefficient, and $7x^3$, $-7x$ have opposite signs, so group them. $3\left(x^2+\dfrac1{x^2}\right)+7\left(x-\dfrac1x\right)+5=0$
2. Put $y=x-\dfrac1x$. Square both sides. $y^2=x^2-2+\dfrac1{x^2}\;\Rightarrow\;x^2+\dfrac1{x^2}=y^2+2$
3. Replace in the equation. $3(y^2+2)+7y+5=0$
4. Expand and collect. $3y^2+6+7y+5=0\;\Rightarrow\;3y^2+7y+11=0$

3y^2+7y+11=0

**(vii) $ak^{2x}+bk^x+c=0$**

1. Notice that $k^{2x}=(k^x)^2$. Put $k^x=y$. $k^{2x}=y^2$
2. Replace in the equation. $ay^2+by+c=0$

ay^2+by+c=0

**(viii) $8\times4^x-7\times2^x-1=0$**

1. Write $4^x=(2^2)^x=(2^x)^2$. Put $2^x=y$. $4^x=y^2$
2. Replace in the equation. $8y^2-7y-1=0$

8y^2-7y-1=0

**(ix) $(x-1)(x-2)(x+3)(x-6)=6$**

1. Rearrange the factors in pairs so that the constants have the same sum: $-1-2=-3$ and $3-6=-3$. $[(x-1)(x-2)]\,[(x+3)(x-6)]=6$
2. Multiply each pair. $(x^2-3x+2)(x^2-3x-18)=6$
3. Put $y=x^2-3x$. $(y+2)(y-18)=6$
4. Expand and collect. $y^2-16y-36=6\;\Rightarrow\;y^2-16y-42=0$

y^2-16y-42=0

**(x) $(2x-1)(2x-7)(x-3)(x-1)=8$**

1. Pair the factors so that the $x$-terms become the same or multiples: $(2x-1)(2x-7)$ and $(x-3)(x-1)$. $(4x^2-16x+7)(x^2-4x+3)=8$
2. Write the first bracket as $4(x^2-4x)+7$ and the second as $(x^2-4x)+3$. Put $y=x^2-4x$. $(4y+7)(y+3)=8$
3. Expand and collect. $4y^2+19y+21=8\;\Rightarrow\;4y^2+19y+13=0$

4y^2+19y+13=0

**Book answer.** (i) $ay^2+by+c=0$; (ii) $9y^2-3y+7=0$; (iii) $y^2+1=0$; (iv) $z^2-4z+3=0$; (v) $3y^2+8y+5=0$; (vi) $3z^2+7z+11=0$; (vii) $az^2+bz+c=0$; (viii) $8y^2-7y-1=0$; (ix) $y^2-16y-42=0$; (x) $4z^2+19z+13=0$

**Note.** Part (iii): the key prints $y^2+1=0$, which does not follow from the equation as printed. With $y=6x-2$ (or $y=3x-1$, giving $y^2+2y+2=0$) the equation reduces to a different quadratic, as shown above. Check: $y=-2\pm2i$ from $y^2+4y+8=0$ gives $x=\frac{y+2}{6}=\pm\frac{i}{3}$, and $3x+\frac{4}{6x-2}$ at $x=\frac i3$ is $i+\frac{4}{2i-2}=i+\frac{4(-2i-2)}{8}=i-i-1=-1$, as required. The other parts agree with the key (letters $y$ and $z$ are interchangeable).

### Q2

Solve the following equations by reducing them to quadratic form.

**Solution**

**(i) $x^4-20x^2+64=0$**

1. Put $x^2=y$, so $x^4=y^2$. $y^2-20y+64=0$
2. Factorise: two numbers with product 64 and sum $-20$ are $-4$ and $-16$. $(y-4)(y-16)=0\;\Rightarrow\;y=4\ \text{or}\ y=16$
3. Back substitution: replace $y$ by $x^2$ and take square roots. $x^2=4\Rightarrow x=\pm2;\qquad x^2=16\Rightarrow x=\pm4$

\text{S.S.}=\{\pm2,\pm4\}

**(ii) $x^4+16x^2-225=0$**

1. Put $x^2=y$. $y^2+16y-225=0$
2. Factorise: two numbers with product $-225$ and sum $16$ are $25$ and $-9$. $(y+25)(y-9)=0\;\Rightarrow\;y=-25\ \text{or}\ y=9$
3. Back substitution. $x^2=9\Rightarrow x=\pm3;\qquad x^2=-25\Rightarrow x=\pm5i$

\text{S.S.}=\{\pm3,\pm5i\}

**(iii) $x^{2/5}+5x^{1/5}+6=0$**

1. Put $x^{1/5}=y$, so $x^{2/5}=\left(x^{1/5}\right)^2=y^2$. $y^2+5y+6=0$
2. Factorise. $(y+2)(y+3)=0\;\Rightarrow\;y=-2\ \text{or}\ y=-3$
3. Back substitution: $x=y^5$ (raise both sides of $x^{1/5}=y$ to the power 5). $x=(-2)^5=-32;\qquad x=(-3)^5=-243$

\text{S.S.}=\{-32,-243\}

**(iv) $3x^2+\dfrac4{x^2}=7$**

1. Put $x^2=y$. $3y+\dfrac4y=7$
2. Multiply by $y$ and write in standard form. $3y^2+4=7y\;\Rightarrow\;3y^2-7y+4=0$
3. Factorise. $(3y-4)(y-1)=0\;\Rightarrow\;y=\dfrac43\ \text{or}\ y=1$
4. Back substitution. $x^2=\dfrac43\Rightarrow x=\pm\dfrac2{\sqrt3};\qquad x^2=1\Rightarrow x=\pm1$

\text{S.S.}=\left\{\pm1,\pm\dfrac2{\sqrt3}\right\}

**(v) $5(x+1)+\dfrac3{x+1}=8$**

1. Put $x+1=y$. $5y+\dfrac3y=8$
2. Multiply by $y$ and write in standard form. $5y^2+3=8y\;\Rightarrow\;5y^2-8y+3=0$
3. Factorise. $(5y-3)(y-1)=0\;\Rightarrow\;y=\dfrac35\ \text{or}\ y=1$
4. Back substitution: $x=y-1$. $x=\dfrac35-1=-\dfrac25;\qquad x=1-1=0$

\text{S.S.}=\left\{0,-\dfrac25\right\}

**(vi) $5x^2+\dfrac{36}{5x^2+4}=16$**

1. Put $5x^2+4=y$, so $5x^2=y-4$. $y-4+\dfrac{36}{y}=16$
2. Multiply by $y$ and write in standard form. $y^2-4y+36=16y\;\Rightarrow\;y^2-20y+36=0$
3. Factorise: two numbers with product 36 and sum $-20$ are $-2$ and $-18$. $(y-2)(y-18)=0\;\Rightarrow\;y=2\ \text{or}\ y=18$
4. Back substitution. $5x^2+4=18\Rightarrow x^2=\dfrac{14}5\Rightarrow x=\pm\sqrt{\dfrac{14}5}$
5. For $y=2$: $5x^2=-2$, so $x^2$ is negative and the roots are imaginary. $5x^2+4=2\Rightarrow x^2=-\dfrac25\Rightarrow x=\pm\sqrt{-\dfrac25}=\pm i\sqrt{\dfrac25}$

\text{S.S.}=\left\{\pm\sqrt{\dfrac{14}5},\ \pm\sqrt{-\dfrac25}\right\}

**(vii) $2x^4-x^3-6x^2-x+2=0$**

1. The coefficients read $2,-1,-6,-1,2$ the same from both ends, so this is a reciprocal equation. Divide by $x^2$ ($x\neq0$) and group. $2\left(x^2+\dfrac1{x^2}\right)-\left(x+\dfrac1x\right)-6=0$
2. Put $y=x+\dfrac1x$, so $x^2+\dfrac1{x^2}=y^2-2$. $2(y^2-2)-y-6=0\;\Rightarrow\;2y^2-y-10=0$
3. Factorise. $(2y-5)(y+2)=0\;\Rightarrow\;y=\dfrac52\ \text{or}\ y=-2$
4. For $y=\dfrac52$: $x+\dfrac1x=\dfrac52$. Multiply by $2x$ and factorise. $2x^2-5x+2=0\;\Rightarrow\;(2x-1)(x-2)=0\;\Rightarrow\;x=\dfrac12\ \text{or}\ x=2$
5. For $y=-2$: $x+\dfrac1x=-2$. Multiply by $x$. $x^2+2x+1=0\;\Rightarrow\;(x+1)^2=0\;\Rightarrow\;x=-1\ (\text{twice})$

\text{S.S.}=\left\{-1,2,\dfrac12\right\}

**(viii) $12x^4+11x^3-146x^2+11x+12=0$**

1. Reciprocal equation (coefficients $12,11,-146,11,12$). Divide by $x^2$ and group. $12\left(x^2+\dfrac1{x^2}\right)+11\left(x+\dfrac1x\right)-146=0$
2. Put $y=x+\dfrac1x$, so $x^2+\dfrac1{x^2}=y^2-2$. $12(y^2-2)+11y-146=0\;\Rightarrow\;12y^2+11y-170=0$
3. Factorise (split $11y$ as $-40y+51y$). $(3y-10)(4y+17)=0\;\Rightarrow\;y=\dfrac{10}3\ \text{or}\ y=-\dfrac{17}4$
4. For $y=\dfrac{10}3$: multiply $x+\dfrac1x=\dfrac{10}3$ by $3x$. $3x^2-10x+3=0\;\Rightarrow\;(3x-1)(x-3)=0\;\Rightarrow\;x=\dfrac13\ \text{or}\ x=3$
5. For $y=-\dfrac{17}4$: multiply $x+\dfrac1x=-\dfrac{17}4$ by $4x$. $4x^2+17x+4=0\;\Rightarrow\;(4x+1)(x+4)=0\;\Rightarrow\;x=-\dfrac14\ \text{or}\ x=-4$

\text{S.S.}=\left\{3,-4,\dfrac13,-\dfrac14\right\}

**(ix) $4\left(x^2+\dfrac1{x^2}\right)-\left(x-\dfrac1x\right)-11=0$**

1. Put $y=x-\dfrac1x$. Then $y^2=x^2-2+\dfrac1{x^2}$, so $x^2+\dfrac1{x^2}=y^2+2$. $4(y^2+2)-y-11=0$
2. Expand and collect. $4y^2+8-y-11=0\;\Rightarrow\;4y^2-y-3=0$
3. Factorise. $(4y+3)(y-1)=0\;\Rightarrow\;y=-\dfrac34\ \text{or}\ y=1$
4. For $y=1$: $x-\dfrac1x=1$. Multiply by $x$ and use the formula ($a=1,b=-1,c=-1$). $x^2-x-1=0\;\Rightarrow\;x=\dfrac{1\pm\sqrt5}2$
5. For $y=-\dfrac34$: $x-\dfrac1x=-\dfrac34$. Multiply by $4x$ and use the formula ($a=4,b=3,c=-4$). $4x^2+3x-4=0\;\Rightarrow\;x=\dfrac{-3\pm\sqrt{9+64}}8=\dfrac{-3\pm\sqrt{73}}8$

\text{S.S.}=\left\{\dfrac{1\pm\sqrt5}2,\ \dfrac{-3\pm\sqrt{73}}8\right\}

**(x) $2^{2x}-34\times2^x+64=0$**

1. Put $2^x=y$, so $2^{2x}=y^2$. $y^2-34y+64=0$
2. Factorise: two numbers with product 64 and sum $-34$ are $-2$ and $-32$. $(y-2)(y-32)=0\;\Rightarrow\;y=2\ \text{or}\ y=32$
3. Back substitution: write each value as a power of 2 and compare exponents. $2^x=2^1\Rightarrow x=1;\qquad2^x=2^5\Rightarrow x=5$

\text{S.S.}=\{1,5\}

**(xi) $3^{2x}-12\times3^x+27=0$**

1. Put $3^x=y$, so $3^{2x}=y^2$. $y^2-12y+27=0$
2. Factorise: two numbers with product 27 and sum $-12$ are $-3$ and $-9$. $(y-3)(y-9)=0\;\Rightarrow\;y=3\ \text{or}\ y=9$
3. Back substitution. $3^x=3^1\Rightarrow x=1;\qquad3^x=3^2\Rightarrow x=2$

\text{S.S.}=\{1,2\}

**(xii) $5^{2x}-150\times5^x+3125=0$**

1. Put $5^x=y$, so $5^{2x}=y^2$. $y^2-150y+3125=0$
2. Factorise: $25\times125=3125$ and $25+125=150$. $(y-25)(y-125)=0\;\Rightarrow\;y=25\ \text{or}\ y=125$
3. Back substitution. $5^x=5^2\Rightarrow x=2;\qquad5^x=5^3\Rightarrow x=3$

\text{S.S.}=\{2,3\}

**(xiii) $(x+2)(x-3)(x+10)(x+5)=-396$**

1. Pair the factors whose constants have the same sum: $2+5=7$ and $-3+10=7$. $[(x+2)(x+5)]\,[(x-3)(x+10)]=-396$
2. Multiply each pair. $(x^2+7x+10)(x^2+7x-30)=-396$
3. Put $y=x^2+7x$. $(y+10)(y-30)=-396\;\Rightarrow\;y^2-20y-300+396=0\;\Rightarrow\;y^2-20y+96=0$
4. Factorise: two numbers with product 96 and sum $-20$ are $-8$ and $-12$. $(y-8)(y-12)=0\;\Rightarrow\;y=8\ \text{or}\ y=12$
5. For $y=8$: $x^2+7x-8=0$. $(x+8)(x-1)=0\;\Rightarrow\;x=-8\ \text{or}\ x=1$
6. For $y=12$: $x^2+7x-12=0$; use the formula ($a=1,b=7,c=-12$). $x=\dfrac{-7\pm\sqrt{49+48}}2=\dfrac{-7\pm\sqrt{97}}2$

\text{S.S.}=\left\{1,-8,\dfrac{-7\pm\sqrt{97}}2\right\}

**(xiv) $x(x-1)(x+2)(x+3)=40$**

1. Pair the factors whose constants have the same sum: $0+2=2$ and $-1+3=2$. $[x(x+2)]\,[(x-1)(x+3)]=40$
2. Multiply each pair. $(x^2+2x)(x^2+2x-3)=40$
3. Put $y=x^2+2x$. $y(y-3)=40\;\Rightarrow\;y^2-3y-40=0$
4. Factorise. $(y-8)(y+5)=0\;\Rightarrow\;y=8\ \text{or}\ y=-5$
5. For $y=8$: $x^2+2x-8=0$. $(x+4)(x-2)=0\;\Rightarrow\;x=-4\ \text{or}\ x=2$
6. For $y=-5$: $x^2+2x+5=0$; use the formula. $x=\dfrac{-2\pm\sqrt{4-20}}2=\dfrac{-2\pm4i}2=-1\pm2i$

\text{S.S.}=\{2,-4,-1\pm2i\}

**(xv) $(x-2)(x-6)(x+4)(x+8)+256=0$**

1. Pair the factors whose constants have the same sum: $-2+4=2$ and $-6+8=2$. $[(x-2)(x+4)]\,[(x-6)(x+8)]+256=0$
2. Multiply each pair. $(x^2+2x-8)(x^2+2x-48)+256=0$
3. Put $y=x^2+2x$. $(y-8)(y-48)+256=0\;\Rightarrow\;y^2-56y+384+256=0\;\Rightarrow\;y^2-56y+640=0$
4. Factorise: two numbers with product 640 and sum $-56$ are $-16$ and $-40$. $(y-16)(y-40)=0\;\Rightarrow\;y=16\ \text{or}\ y=40$
5. For $y=16$: $x^2+2x-16=0$. $x=\dfrac{-2\pm\sqrt{4+64}}2=-1\pm\sqrt{17}$
6. For $y=40$: $x^2+2x-40=0$. $x=\dfrac{-2\pm\sqrt{4+160}}2=-1\pm\sqrt{41}$

\text{S.S.}=\{-1\pm\sqrt{17},\,-1\pm\sqrt{41}\}

**Book answer.** (i) $\{\pm2,\pm4\}$; (ii) $\{\pm3,\pm5i\}$; (iii) $\{-32,-243\}$; (iv) $\{\pm1,\pm\frac2{\sqrt3}\}$; (v) $\{0,-\frac25\}$; (vi) $\{\pm\sqrt{14/5},\pm\sqrt{-2/5}\}$; (vii) $\{-1,2,\frac12\}$; (viii) $\{3,-4,\frac13,-\frac14\}$; (ix) $\{\frac{1\pm\sqrt5}2,\frac{-3\pm\sqrt{73}}8\}$; (x) $\{1,5\}$; (xi) $\{1,2\}$; (xii) $\{2,3\}$; (xiii) $\{1,-8,\frac{-7\pm\sqrt{97}}2\}$; (xiv) $\{2,-4,-1\pm2i\}$; (xv) $\{-1\pm\sqrt{17},-1\pm\sqrt{41}\}$

### Q3

Solve the following equations by factoring without using substitution.

**Solution**

**(i) $2x^4-3x^2+1=0$**

1. Treat $x^2$ as one quantity and split the middle term: product $2\times1=2$, sum $-3$, so use $-2$ and $-1$. $2x^4-2x^2-x^2+1=0$
2. Group and take out common factors. $2x^2(x^2-1)-1(x^2-1)=0$
3. Take out the common bracket. $(x^2-1)(2x^2-1)=0$
4. Zero-product property, then square roots. $x^2=1\Rightarrow x=\pm1;\qquad x^2=\dfrac12\Rightarrow x=\pm\dfrac1{\sqrt2}$

\text{S.S.}=\left\{\pm1,\pm\dfrac1{\sqrt2}\right\}

**(ii) $8x^6-7x^3-1=0$ (find only real roots)**

1. Split the middle term: product $8\times(-1)=-8$, sum $-7$, so use $-8$ and $+1$. $8x^6-8x^3+x^3-1=0$
2. Group and take out common factors. $8x^3(x^3-1)+1(x^3-1)=0$
3. Take out the common bracket. $(x^3-1)(8x^3+1)=0$
4. Zero-product property. A real number has only one real cube root, so each cubic gives one real root (the other roots are complex). $x^3=1\Rightarrow x=1;\qquad x^3=-\dfrac18\Rightarrow x=-\dfrac12$

\text{Real roots: }x=1,\ -\dfrac12

**(iii) $x^2+\dfrac1{x^2}=2$**

1. Multiply by $x^2$ ($x\neq0$) to clear the fraction. $x^4+1=2x^2$
2. Write in standard form. The left side is a perfect square, $a^2-2ab+b^2$ with $a=x^2$, $b=1$. $x^4-2x^2+1=0\;\Rightarrow\;(x^2-1)^2=0$
3. So $x^2-1=0$, which is $(x-1)(x+1)=0$, and each root is repeated. $x=1\ \text{or}\ x=-1$

\text{S.S.}=\{1,-1\}

**(iv) $4\times2^{2x}-4\times2^x+1=0$**

1. Write $2^{2x}=(2^x)^2$. The left side is a perfect square: $(2\cdot2^x)^2-2(2\cdot2^x)(1)+1^2$. $(2\cdot2^x-1)^2=0$
2. So $2\cdot2^x=1$, that is $2^{x+1}=1=2^0$. $2^{x+1}=2^0$
3. Equal bases, so equate the exponents. $x+1=0\;\Rightarrow\;x=-1$

\text{S.S.}=\{-1\}

**Book answer.** (i) $\{\pm1,\pm\frac1{\sqrt2}\}$; (ii) $\{1,-\frac12\}$; (iii) $\{\pm1\}$; (iv) $\{-1\}$

### Q4

Write two examples of equations that are not quadratic, but can be written in quadratic form.

**Solution**

An equation is in quadratic form when a substitution turns it into $ay^2+by+c=0$. Two examples:

1. Example 1: a degree 4 equation. Put $x^2=y$, so $x^4=y^2$. $x^4-5x^2+4=0\;\Rightarrow\;y^2-5y+4=0$
2. Check by solving: $(y-1)(y-4)=0$ gives $x^2=1$ or $x^2=4$, so $x=\pm1,\pm2$.
3. Example 2: an exponential equation. Put $2^x=y$, so $2^{2x}=y^2$. $2^{2x}-6\cdot2^x+8=0\;\Rightarrow\;y^2-6y+8=0$
4. Check by solving: $(y-2)(y-4)=0$ gives $2^x=2$ or $2^x=4$, so $x=1$ or $x=2$.

Neither equation is quadratic in $x$ itself (the first has degree 4 and the second has $x$ in the exponent), but both become quadratic after the substitution.

**Book answer.** Do yourself

### Q5

How would you solve the equation $(y-4)^2-7(y-4)=-6$? Write explanation and then solve the equation.

**Solution**

**Explanation.** The expression $y-4$ appears twice, once squared and once to the first power. This is the pattern $z^2-7z+6=0$ with $z=y-4$. So put $z=y-4$, solve the quadratic in $z$, and then replace $z$ by $y-4$ to find $y$ (back substitution). There is no need to expand the brackets.

1. Put $z=y-4$. $z^2-7z=-6$
2. Write in standard form. $z^2-7z+6=0$
3. Factorise: two numbers with product 6 and sum $-7$ are $-1$ and $-6$. $(z-1)(z-6)=0\;\Rightarrow\;z=1\ \text{or}\ z=6$
4. Back substitution: $y=z+4$. $y=1+4=5\quad\text{or}\quad y=6+4=10$
5. Check $y=5$: $(1)^2-7(1)=-6$. Check $y=10$: $(6)^2-7(6)=36-42=-6$.

y=5\ \text{or}\ y=10

**Book answer.** Take $z=y-4$; the solution $y=10,\ y=5$

### Q6

Solve $y^3=125$.

**Solution**

1. Move 125 to the left side. $y^3-125=0$
2. Factorise the difference of cubes, $a^3-b^3=(a-b)(a^2+ab+b^2)$, with $a=y$, $b=5$. $(y-5)(y^2+5y+25)=0$
3. Zero-product property: the linear factor gives one real root. $y-5=0\;\Rightarrow\;y=5$
4. The quadratic factor: use the formula with $a=1$, $b=5$, $c=25$. The discriminant is $25-100=-75$. $y=\dfrac{-5\pm\sqrt{-75}}2=\dfrac{-5\pm5\sqrt3\,i}2$

So the equation has one real root, $y=5$, and two complex roots.

y=5,\ \dfrac{-5\pm5\sqrt3\,i}2

**Book answer.** $\left\{5,\frac{-5+5\sqrt3 i}2,\frac{-5-5\sqrt3 i}2\right\}$

## Exercise 2.3p. 43–44

The discriminant $D=b^2-4ac$ decides the nature of the roots: $D>0$ perfect square (real, rational, unequal), $D>0$ not a perfect square (real, irrational, unequal), $D=0$ (real and equal), $D<0$ (imaginary).

### Q1

Find the discriminant of the following quadratic equations.

**Solution**

**(i) $x^2+6x-27=0$**

1. Compare with $ax^2+bx+c=0$. $a=1,\ b=6,\ c=-27$
2. Substitute in the discriminant $D=b^2-4ac$. $D=6^2-4(1)(-27)=36+108=144$

D=144

**(ii) $x^2-x-12=0$**

1. Compare with $ax^2+bx+c=0$. $a=1,\ b=-1,\ c=-12$
2. Substitute in the discriminant $D=b^2-4ac$. $D=(-1)^2-4(1)(-12)=1+48=49$

D=49

**(iii) $8x^2+2x+1=0$**

1. Compare with $ax^2+bx+c=0$. $a=8,\ b=2,\ c=1$
2. Substitute in the discriminant $D=b^2-4ac$. $D=2^2-4(8)(1)=4-32=-28$

D=-28

**(iv) $12x^2-11x-15=0$**

1. Compare with $ax^2+bx+c=0$. $a=12,\ b=-11,\ c=-15$
2. Substitute in the discriminant $D=b^2-4ac$. $D=(-11)^2-4(12)(-15)=121+720=841$

D=841

**Book answer.** (i) 144; (ii) 49; (iii) $-28$; (iv) 841

### Q2

Discuss the nature of roots of the following quadratic equations.

**Solution**

**(i) $x^2-2x-15=0$**

1. Compare with $ax^2+bx+c=0$. $a=1,\ b=-2,\ c=-15$
2. Find the discriminant. $D=4+60=64=8^2$
3. $D$ is positive and a perfect square, so the two roots are real, rational and unequal. (Check: $(x-5)(x+3)=0$ gives $5$ and $-3$.)

\text{Rational and unequal}

**(ii) $x^2+3x-4=0$**

1. Compare with $ax^2+bx+c=0$. $a=1,\ b=3,\ c=-4$
2. Find the discriminant. $D=9+16=25=5^2$
3. $D$ is positive and a perfect square, so the roots are real, rational and unequal. (Check: $(x+4)(x-1)=0$.)

\text{Rational and unequal}

**(iii) $12x^2+x-20=0$**

1. Compare with $ax^2+bx+c=0$. $a=12,\ b=1,\ c=-20$
2. Find the discriminant. $D=1+960=961=31^2$
3. $D$ is positive and a perfect square, so the roots are real, rational and unequal.

\text{Rational and unequal}

**(iv) $x^2+2x+8=0$**

1. Compare with $ax^2+bx+c=0$. $a=1,\ b=2,\ c=8$
2. Find the discriminant. $D=4-32=-28$
3. $D$ is negative, so $\sqrt D$ is not real: the roots are imaginary (complex) and unequal.

\text{Imaginary}

**(v) $x^2+3x-9=0$**

1. Compare with $ax^2+bx+c=0$. $a=1,\ b=3,\ c=-9$
2. Find the discriminant. $D=9+36=45$
3. $D$ is positive but not a perfect square ($\sqrt{45}=3\sqrt5$), so the roots are real, irrational and unequal.

\text{Irrational and unequal}

**Book answer.** (i) Rational and unequal; (ii) Rational and unequal; (iii) Rational and unequal; (iv) Imaginary; (v) Irrational and unequal

### Q3

For what value of $k$, $9x^2-kx+16=0$ is a perfect square?

**Solution**

1. The left side is a perfect square trinomial exactly when the equation has equal roots, that is, when the discriminant is zero. $D=b^2-4ac=0$
2. Here $a=9$, $b=-k$, $c=16$. $(-k)^2-4(9)(16)=0$
3. Simplify and solve for $k$. $k^2-576=0\;\Rightarrow\;k^2=576\;\Rightarrow\;k=\pm24$
4. Check: for $k=24$, $9x^2-24x+16=(3x-4)^2$; for $k=-24$, $9x^2+24x+16=(3x+4)^2$.

k=\pm24

**Book answer.** $k=\pm24$

### Q4

If roots of $x^2+kx+9=0$ are equal, find $k$?

**Solution**

1. Equal roots means the discriminant is zero. Here $a=1$, $b=k$, $c=9$. $D=k^2-4(1)(9)=0$
2. Solve for $k$. $k^2=36\;\Rightarrow\;k=\pm6$
3. Check: $k=6$ gives $x^2+6x+9=(x+3)^2$, and $k=-6$ gives $(x-3)^2$. Both have equal roots.

k=\pm6

**Book answer.** $k=\pm6$

### Q5

Show that the roots of $2x^2+(mx-1)^2=3$, are equal if $3m^2+4=0$.

**Solution**

1. Expand $(mx-1)^2=m^2x^2-2mx+1$ and write the equation in standard form. $2x^2+m^2x^2-2mx+1-3=0\;\Rightarrow\;(m^2+2)x^2-2mx-2=0$
2. Read $a=m^2+2$, $b=-2m$, $c=-2$ and find the discriminant. $D=(-2m)^2-4(m^2+2)(-2)=4m^2+8m^2+16=12m^2+16$
3. Take out the common factor 4. $D=4(3m^2+4)$
4. The roots are equal when $D=0$. If $3m^2+4=0$ then $D=4\times0=0$, so the roots are equal. $3m^2+4=0\;\Rightarrow\;D=0$
5. Hence proved.

**Note.** The condition $3m^2+4=0$ has no real solution (it needs $m^2=-\frac43$), so the equal roots occur only for imaginary $m$. The proof above is still correct as an algebraic statement.

### Q6

Find the value of "$m$" when roots of the following quadratic equations are equal.

**Solution**

**(i) $x^2-6x+m=0$**

1. Here $a=1$, $b=-6$, $c=m$. Equal roots need $D=0$. $(-6)^2-4(1)(m)=0$
2. Solve for $m$. $36-4m=0\;\Rightarrow\;m=9$
3. Check: $x^2-6x+9=(x-3)^2$.

m=9

**(ii) $m^2x^2+(2m+1)x+1=0$**

1. Here $a=m^2$, $b=2m+1$, $c=1$. Equal roots need $D=0$. $(2m+1)^2-4m^2(1)=0$
2. Expand $(2m+1)^2=4m^2+4m+1$. $4m^2+4m+1-4m^2=0$
3. The $m^2$ terms cancel. $4m+1=0\;\Rightarrow\;m=-\dfrac14$

m=-\dfrac14

**(iii) $(m+3)x^2+(m+1)x+m+1=0$**

1. Here $a=m+3$, $b=m+1$, $c=m+1$. Equal roots need $D=0$. $(m+1)^2-4(m+3)(m+1)=0$
2. Take out the common factor $(m+1)$. $(m+1)\left[(m+1)-4(m+3)\right]=0$
3. Simplify the bracket. $(m+1)(-3m-11)=0$
4. Zero-product property. $m+1=0\ \text{or}\ 3m+11=0\;\Rightarrow\;m=-1\ \text{or}\ m=-\dfrac{11}3$
5. For $m=-1$ the equation becomes $2x^2=0$, which has the equal roots $0,0$.

m=-1\ \text{or}\ m=-\dfrac{11}3

**Book answer.** (i) $m=9$; (ii) $m=-\frac14$; (iii) $m=-1,-\frac{11}3$

### Q7

Show that the roots of the equation $(a^2+b^2)x^2+2(ac+bd)x+c^2+d^2=0$ are imaginary. Moreover, it shows repeated roots if $ad=bc$.

**Solution**

1. Read the coefficients. $A=a^2+b^2,\quad B=2(ac+bd),\quad C=c^2+d^2$
2. Write the discriminant and expand each part. $D=4(ac+bd)^2-4(a^2+b^2)(c^2+d^2)$
3. Take out 4 and multiply out the brackets. $D=4\left[a^2c^2+2abcd+b^2d^2-a^2c^2-a^2d^2-b^2c^2-b^2d^2\right]$
4. Cancel $a^2c^2$ and $b^2d^2$. $D=4\left[2abcd-a^2d^2-b^2c^2\right]$
5. Recognise a perfect square: $a^2d^2-2abcd+b^2c^2=(ad-bc)^2$. $D=-4(ad-bc)^2$
6. A real square is never negative, so $(ad-bc)^2>0$ unless $ad=bc$. Hence $D<0$ and the roots are imaginary.
7. If $ad=bc$ then $ad-bc=0$, so $D=0$ and the roots are real and repeated (equal). $ad=bc\;\Rightarrow\;D=0$

### Q8

Show that the roots of the equation $(ax+c)^2=4bx$ will be equal, if $b=ac$.

**Solution**

1. Expand the square and move $4bx$ to the left. $a^2x^2+2acx+c^2-4bx=0\;\Rightarrow\;a^2x^2+(2ac-4b)x+c^2=0$
2. Read $A=a^2$, $B=2ac-4b$, $C=c^2$ and write the discriminant. $D=(2ac-4b)^2-4a^2c^2$
3. Expand $(2ac-4b)^2=4a^2c^2-16abc+16b^2$. $D=4a^2c^2-16abc+16b^2-4a^2c^2=16b^2-16abc$
4. Take out the common factor $16b$. $D=16b(b-ac)$
5. If $b=ac$ then $b-ac=0$, so $D=0$ and the roots are equal. Hence proved. $b=ac\;\Rightarrow\;D=0$

### Q9

Show that the roots of the following equations are real.

**Solution**

**(i) $mx^2-2mx+m-1=0$**

1. Read $a=m$, $b=-2m$, $c=m-1$ and find the discriminant. $D=(-2m)^2-4m(m-1)=4m^2-4m^2+4m=4m$
2. So $D=4m$. For $m>0$ we get $D>0$, so the roots are real and unequal. (The equation is quadratic only when $m\neq0$.) $m>0\;\Rightarrow\;D=4m>0$

D=4m>0\ \text{for}\ m>0

**(ii) $bx^2+ax+a-b=0$**

1. Read $A=b$, $B=a$, $C=a-b$ and find the discriminant. $D=a^2-4b(a-b)$
2. Expand. $D=a^2-4ab+4b^2$
3. Recognise a perfect square. $D=(a-2b)^2$
4. A square of a real number is never negative, so $D\ge0$ and the roots are real (equal when $a=2b$). $D=(a-2b)^2\ge0$

D=(a-2b)^2\ge0

**Note.** In (i), $D=4m$ is positive only for $m>0$. For $m<0$ the discriminant is negative and the roots are imaginary, so the statement of the question is true only when $m>0$.

### Q10

Show that the roots of the following equation are real. $(a+b)x^2-ax-b=0$

**Solution**

1. Read $A=a+b$, $B=-a$, $C=-b$ and find the discriminant. $D=(-a)^2-4(a+b)(-b)$
2. Simplify. $D=a^2+4ab+4b^2$
3. Recognise a perfect square. $D=(a+2b)^2$
4. A real square is never negative, so $D\ge0$ and the roots are real (equal when $a=-2b$). $D=(a+2b)^2\ge0$

## Exercise 2.4p. 48

For $ax^2+bx+c=0$ with roots $S_1,S_2$: $S_1+S_2=-\frac ba$ and $S_1S_2=\frac ca$. Symmetric expressions are written with these two, and a new equation is formed with $x^2-Sx+P=0$.

### Q1

Find the sum and product of the roots of the quadratic equation.

**Solution**

**(i) $x^2-5x+2=0$**

1. Compare with $ax^2+bx+c=0$. $a=1,\ b=-5,\ c=2$
2. Sum of roots $=-\dfrac ba$. $S=-\dfrac{-5}{1}=5$
3. Product of roots $=\dfrac ca$. $P=\dfrac21=2$

S=5,\ P=2

**(ii) $-4x^2-6x-2=0$**

1. Compare with $ax^2+bx+c=0$. $a=-4,\ b=-6,\ c=-2$
2. Sum of roots $=-\dfrac ba$. $S=-\dfrac{-6}{-4}=-\dfrac32$
3. Product of roots $=\dfrac ca$. $P=\dfrac{-2}{-4}=\dfrac12$

S=-\dfrac32,\ P=\dfrac12

**(iii) $5x^2-2x+2=0$**

1. Compare with $ax^2+bx+c=0$. $a=5,\ b=-2,\ c=2$
2. Sum of roots $=-\dfrac ba$. $S=-\dfrac{-2}{5}=\dfrac25$
3. Product of roots $=\dfrac ca$. $P=\dfrac25$

S=\dfrac25,\ P=\dfrac25

**(iv) $-4x^2-8x-9=0$**

1. Compare with $ax^2+bx+c=0$. $a=-4,\ b=-8,\ c=-9$
2. Sum of roots $=-\dfrac ba$. $S=-\dfrac{-8}{-4}=-2$
3. Product of roots $=\dfrac ca$. $P=\dfrac{-9}{-4}=\dfrac94$

S=-2,\ P=\dfrac94

**(v) $16y^2-17y-12=0$**

1. Compare with $ax^2+bx+c=0$. $a=16,\ b=-17,\ c=-12$
2. Sum of roots $=-\dfrac ba$. $S=-\dfrac{-17}{16}=\dfrac{17}{16}$
3. Product of roots $=\dfrac ca$. $P=\dfrac{-12}{16}=-\dfrac34$

S=\dfrac{17}{16},\ P=-\dfrac34

**(vi) $0.3x^2-7.7x+1.8=0$**

1. Compare with $ax^2+bx+c=0$. $a=0.3,\ b=-7.7,\ c=1.8$
2. Sum of roots $=-\dfrac ba$. $S=-\dfrac{-7.7}{0.3}=\dfrac{77}{3}\approx25.67$
3. Product of roots $=\dfrac ca$. $P=\dfrac{1.8}{0.3}=6$

S=\dfrac{77}3\approx25.67,\ P=6

**Book answer.** (i) $S=5,P=2$; (ii) $S=-\frac32,P=\frac12$; (iii) $S=\frac25,P=\frac25$; (iv) $S=-2,P=\frac94$; (v) $S=\frac{17}{16},P=-\frac34$; (vi) $S=25.67,P=6.0$

### Q2

Form a quadratic equation with roots:

**Solution**

**(i) $1,\ -\dfrac83$**

1. Sum of the roots. $S=1+\left(-\dfrac83\right)=-\dfrac53$
2. Product of the roots. $P=1\times\left(-\dfrac83\right)=-\dfrac83$
3. Use $x^2-Sx+P=0$. $x^2+\dfrac53x-\dfrac83=0\;\Rightarrow\;3x^2+5x-8=0\ \ (\text{multiplying by }3)$

3x^2+5x-8=0

**(ii) $\sqrt3,\ 2\sqrt3$**

1. Sum of the roots. $S=\sqrt3+2\sqrt3=3\sqrt3$
2. Product of the roots. $P=\sqrt3\times2\sqrt3=2\times3=6$
3. Use $x^2-Sx+P=0$. $x^2-3\sqrt3\,x+6=0$

x^2-3\sqrt3\,x+6=0

**(iii) $2+\sqrt3,\ 2-\sqrt3$**

1. Sum of the roots. $S=(2+\sqrt3)+(2-\sqrt3)=4$
2. Product of the roots. $P=(2+\sqrt3)(2-\sqrt3)=4-3=1$
3. Use $x^2-Sx+P=0$. $x^2-4x+1=0$

x^2-4x+1=0

**(iv) $5i,\ -5i$**

1. Sum of the roots. $S=5i+(-5i)=0$
2. Product of the roots. $P=(5i)(-5i)=-25i^2=25\quad(i^2=-1)$
3. Use $x^2-Sx+P=0$. $x^2-0\cdot x+25=0\;\Rightarrow\;x^2+25=0$

x^2+25=0

**(v) $7+2i,\ 7-2i$**

1. Sum of the roots. $S=(7+2i)+(7-2i)=14$
2. Product of the roots. $P=(7+2i)(7-2i)=49-4i^2=49+4=53$
3. Use $x^2-Sx+P=0$. $x^2-14x+53=0$

x^2-14x+53=0

**Book answer.** (i) $3x^2+5x-8=0$; (ii) $x^2-3\sqrt3x+6=0$; (iii) $x^2-4x+1=0$; (iv) $x^2+25=0$; (v) $x^2-14x+53=0$

### Q3

If $S_1,S_2$ are the roots of $3x^2-2x+4=0$, find the value of:

**Solution**

**Common working**

1. Read the coefficients. $a=3,\ b=-2,\ c=4$
2. Sum and product of the roots (used in every part). $S_1+S_2=-\dfrac ba=\dfrac23,\qquad S_1S_2=\dfrac ca=\dfrac43$
3. Square of the sum: $S_1^2+S_2^2=(S_1+S_2)^2-2S_1S_2$ (used in several parts). $S_1^2+S_2^2=\left(\dfrac23\right)^2-2\left(\dfrac43\right)=\dfrac49-\dfrac{24}9=-\dfrac{20}9$

**(i) $\dfrac1{S_1^2}+\dfrac1{S_2^2}$**

1. Add the fractions over the common denominator $S_1^2S_2^2=(S_1S_2)^2$. $\dfrac1{S_1^2}+\dfrac1{S_2^2}=\dfrac{S_1^2+S_2^2}{(S_1S_2)^2}$
2. Substitute the values. $=\dfrac{-20/9}{16/9}=-\dfrac{20}{16}=-\dfrac54$

-\dfrac54

**(ii) $S_1^2+S_2^2$**

1. Use the common result. $S_1^2+S_2^2=(S_1+S_2)^2-2S_1S_2=\dfrac49-\dfrac83=-\dfrac{20}9$

-\dfrac{20}9

**(iii) $2S_1+2S_2+4$**

1. Take out the common factor 2 from the first two terms. $2(S_1+S_2)+4$
2. Substitute $S_1+S_2=\dfrac23$. $2\left(\dfrac23\right)+4=\dfrac43+4=\dfrac{16}3$

\dfrac{16}3

**(iv) $\dfrac1{S_1}+\dfrac1{S_2}$**

1. Add the fractions. $\dfrac1{S_1}+\dfrac1{S_2}=\dfrac{S_1+S_2}{S_1S_2}$
2. Substitute. $=\dfrac{2/3}{4/3}=\dfrac12$

\dfrac12

**(v) $\dfrac{S_1}{S_2}+\dfrac{S_2}{S_1}$**

1. Add the fractions over the common denominator $S_1S_2$. $\dfrac{S_1}{S_2}+\dfrac{S_2}{S_1}=\dfrac{S_1^2+S_2^2}{S_1S_2}$
2. Substitute. $=\dfrac{-20/9}{4/3}=-\dfrac{20}9\times\dfrac34=-\dfrac53$

-\dfrac53

**(vi) $S_1S_2^2+S_1^2S_2$**

1. Take out the common factor $S_1S_2$. $S_1S_2(S_2+S_1)$
2. Substitute. $=\dfrac43\times\dfrac23=\dfrac89$

\dfrac89

**(vii) $S_1^3S_2+S_1S_2^3$**

1. Take out the common factor $S_1S_2$. $S_1S_2(S_1^2+S_2^2)$
2. Substitute. $=\dfrac43\times\left(-\dfrac{20}9\right)=-\dfrac{80}{27}$

-\dfrac{80}{27}

**(viii) $(S_1-3)(S_2-3)$**

1. Multiply out. $(S_1-3)(S_2-3)=S_1S_2-3(S_1+S_2)+9$
2. Substitute. $=\dfrac43-3\left(\dfrac23\right)+9=\dfrac43-2+9=\dfrac{25}3$

\dfrac{25}3

**Book answer.** (i) $-\frac54$; (ii) $-\frac{20}9$; (iii) $\frac{16}3$; (iv) $\frac12$; (v) $-\frac53$; (vi) $\frac89$; (vii) $-\frac{80}{27}$; (viii) $\frac{25}3$

### Q4

If $S_1,S_2$ are the roots of $7x^2+10x+7=0$, form the equations whose roots are:

**Solution**

**Common working**

1. Read the coefficients. $a=7,\ b=10,\ c=7$
2. Sum and product of the given roots. $S_1+S_2=-\dfrac{10}7,\qquad S_1S_2=\dfrac77=1$
3. Useful result. $S_1^2+S_2^2=\left(-\dfrac{10}7\right)^2-2(1)=\dfrac{100}{49}-2=\dfrac2{49}$
4. For each part find the sum $S$ and product $P$ of the new roots and write $x^2-Sx+P=0$.

**(i) $S_1^2,\ S_2^2$**

1. Sum of new roots. $S=S_1^2+S_2^2=\dfrac2{49}$
2. Product of new roots. $P=S_1^2S_2^2=(S_1S_2)^2=1$
3. Equation $x^2-Sx+P=0$, multiplied by 49. $x^2-\dfrac2{49}x+1=0\;\Rightarrow\;49x^2-2x+49=0$

49x^2-2x+49=0

**(ii) $\dfrac1{S_1},\ \dfrac1{S_2}$**

1. Sum of new roots. $S=\dfrac1{S_1}+\dfrac1{S_2}=\dfrac{S_1+S_2}{S_1S_2}=-\dfrac{10}7$
2. Product of new roots. $P=\dfrac1{S_1S_2}=1$
3. Equation, multiplied by 7. $x^2+\dfrac{10}7x+1=0\;\Rightarrow\;7x^2+10x+7=0$

7x^2+10x+7=0

**(iii) $S_1^3S_2,\ S_1S_2^3$**

1. Sum of new roots: take out $S_1S_2$. $S=S_1S_2(S_1^2+S_2^2)=1\times\dfrac2{49}=\dfrac2{49}$
2. Product of new roots. $P=S_1^4S_2^4=(S_1S_2)^4=1$
3. Equation, multiplied by 49. $x^2-\dfrac2{49}x+1=0\;\Rightarrow\;49x^2-2x+49=0$

49x^2-2x+49=0

**(iv) $S_1-\dfrac1{S_1},\ S_2-\dfrac1{S_2}$**

1. Sum of new roots. Note $\dfrac1{S_1}+\dfrac1{S_2}=\dfrac{S_1+S_2}{S_1S_2}=-\dfrac{10}7$. $S=(S_1+S_2)-\left(\dfrac1{S_1}+\dfrac1{S_2}\right)=-\dfrac{10}7+\dfrac{10}7=0$
2. Product of new roots: multiply out. $P=S_1S_2-\dfrac{S_1}{S_2}-\dfrac{S_2}{S_1}+\dfrac1{S_1S_2}=S_1S_2-\dfrac{S_1^2+S_2^2}{S_1S_2}+\dfrac1{S_1S_2}$
3. Substitute. $P=1-\dfrac2{49}+1=\dfrac{96}{49}$
4. Equation $x^2-0\cdot x+\dfrac{96}{49}=0$, multiplied by 49. $49x^2+96=0$

49x^2+96=0

**(v) $2S_1+1,\ 2S_2+1$**

1. Sum of new roots. $S=2(S_1+S_2)+2=-\dfrac{20}7+2=-\dfrac67$
2. Product of new roots. $P=(2S_1+1)(2S_2+1)=4S_1S_2+2(S_1+S_2)+1=4-\dfrac{20}7+1=\dfrac{15}7$
3. Equation, multiplied by 7. $x^2+\dfrac67x+\dfrac{15}7=0\;\Rightarrow\;7x^2+6x+15=0$

7x^2+6x+15=0

**(vi) $\dfrac{S_1}{S_2},\ \dfrac{S_2}{S_1}$**

1. Sum of new roots. $S=\dfrac{S_1^2+S_2^2}{S_1S_2}=\dfrac{2/49}{1}=\dfrac2{49}$
2. Product of new roots. $P=\dfrac{S_1}{S_2}\times\dfrac{S_2}{S_1}=1$
3. Equation, multiplied by 49. $x^2-\dfrac2{49}x+1=0\;\Rightarrow\;49x^2-2x+49=0$

49x^2-2x+49=0

**(vii) $S_1+S_2,\ \dfrac1{S_1}+\dfrac1{S_2}$**

1. Both roots are equal to $-\dfrac{10}7$, since $S_1+S_2=-\dfrac{10}7$ and $\dfrac1{S_1}+\dfrac1{S_2}=\dfrac{S_1+S_2}{S_1S_2}=-\dfrac{10}7$.
2. Sum of new roots. $S=-\dfrac{10}7-\dfrac{10}7=-\dfrac{20}7$
3. Product of new roots. $P=\left(-\dfrac{10}7\right)\left(-\dfrac{10}7\right)=\dfrac{100}{49}$
4. Equation, multiplied by 49. $x^2+\dfrac{20}7x+\dfrac{100}{49}=0\;\Rightarrow\;49x^2+140x+100=0$

49x^2+140x+100=0

**(viii) $S_1^2+1,\ S_2^2+1$**

1. Sum of new roots. $S=(S_1^2+S_2^2)+2=\dfrac2{49}+2=\dfrac{100}{49}$
2. Product of new roots. $P=S_1^2S_2^2+S_1^2+S_2^2+1=1+\dfrac2{49}+1=\dfrac{100}{49}$
3. Equation, multiplied by 49. $x^2-\dfrac{100}{49}x+\dfrac{100}{49}=0\;\Rightarrow\;49x^2-100x+100=0$

49x^2-100x+100=0

**(ix) $S_1^2+S_2,\ S_1+S_2^2$**

1. Sum of new roots. $S=(S_1^2+S_2^2)+(S_1+S_2)=\dfrac2{49}-\dfrac{10}7=-\dfrac{68}{49}$
2. Product of new roots: multiply out. $P=(S_1^2+S_2)(S_1+S_2^2)=S_1^3+S_1^2S_2^2+S_1S_2+S_2^3=(S_1^3+S_2^3)+(S_1S_2)^2+S_1S_2$
3. Use $S_1^3+S_2^3=(S_1+S_2)^3-3S_1S_2(S_1+S_2)$. $S_1^3+S_2^3=-\dfrac{1000}{343}+\dfrac{30}7=\dfrac{470}{343}$
4. Substitute. $P=\dfrac{470}{343}+1+1=\dfrac{1156}{343}$
5. Equation $x^2-Sx+P=0$. $x^2+\dfrac{68}{49}x+\dfrac{1156}{343}=0\;\Rightarrow\;343x^2+476x+1156=0$

343x^2+476x+1156=0

**Book answer.** (i) $49x^2-2x+49=0$; (ii) $7x^2+10x+7=0$; (iii) $49x^2-2x+49=0$; (iv) $49x^2+96=0$; (v) $7x^2+6x+15=0$; (vi) $49x^2-2x+49=0$; (vii) $49x^2+143x+100=2$; (viii) $49x^2+100x+100=0$; (ix) $x^2+\frac{68}{49}x+\frac{359}{343}=0$

**Note.** Parts (i) to (vi) agree with the key. In (vii) the key prints $49x^2+143x+100=2$, a misprint; the working gives $49x^2+140x+100=0$. In (viii) the key has $+100x$, but the sum of the roots is $+\frac{100}{49}$, so the middle term is $-100x$ (check: $S_1=\frac{-5+2\sqrt6\,i}7$ gives $S_1^2+1=\frac{50-20\sqrt6\,i}{49}$, whose real part is positive). In (ix) the key has constant term $\frac{359}{343}$; the product of the roots is $\frac{1156}{343}$ (numerical check with the complex roots gives $3.370$, and $\frac{1156}{343}=3.370$).

### Q5

If $S_1,S_2$ are the roots of $x^2+6x+3=0$, form the equation whose roots are $(S_1+S_2)^2,\ (S_1-S_2)^2$.

**Solution**

1. Read $a=1$, $b=6$, $c=3$. Sum and product of the given roots. $S_1+S_2=-6,\qquad S_1S_2=3$
2. First new root. $(S_1+S_2)^2=36$
3. Second new root: $(S_1-S_2)^2=(S_1+S_2)^2-4S_1S_2$. $(S_1-S_2)^2=36-12=24$
4. Sum and product of the new roots. $S=36+24=60,\qquad P=36\times24=864$
5. Use $x^2-Sx+P=0$. $x^2-60x+864=0$

x^2-60x+864=0

**Book answer.** $x^2-60x+864=0$

### Q6

If $S_1,S_2$ are the roots of $2x^2+6x-3=0$, form the equation whose roots are $S_1-\dfrac3{S_2^2},\ S_2-\dfrac3{S_1^2}$.

**Solution**

1. Read $a=2$, $b=6$, $c=-3$. Sum and product of the given roots. $S_1+S_2=-3,\qquad S_1S_2=-\dfrac32$
2. Find $S_1^2+S_2^2$. $S_1^2+S_2^2=(-3)^2-2\left(-\dfrac32\right)=9+3=12$
3. Sum of the new roots: $\dfrac3{S_1^2}+\dfrac3{S_2^2}=\dfrac{3(S_1^2+S_2^2)}{(S_1S_2)^2}$. $S=(S_1+S_2)-\dfrac{3(S_1^2+S_2^2)}{(S_1S_2)^2}=-3-\dfrac{3(12)}{9/4}=-3-16=-19$
4. Product of the new roots: multiply out. $P=\left(S_1-\dfrac3{S_2^2}\right)\left(S_2-\dfrac3{S_1^2}\right)=S_1S_2-\dfrac3{S_1}-\dfrac3{S_2}+\dfrac9{(S_1S_2)^2}$
5. Write $\dfrac3{S_1}+\dfrac3{S_2}=\dfrac{3(S_1+S_2)}{S_1S_2}=\dfrac{3(-3)}{-3/2}=6$ and substitute. $P=-\dfrac32-6+\dfrac9{9/4}=-\dfrac32-6+4=-\dfrac72$
6. Use $x^2-Sx+P=0$ and multiply by 2. $x^2+19x-\dfrac72=0\;\Rightarrow\;2x^2+38x-7=0$

2x^2+38x-7=0

**Book answer.** $2x^2+38x-7=0$

### Q7

Find $k$ if $S_1$ and $S_1-5$ are the roots of $x^2-3kx+5=0$.

**Solution**

1. Here $a=1$, $b=-3k$, $c=5$. The two roots are $S_1$ and $S_1-5$.
2. Sum of roots $=-\dfrac ba$. $S_1+(S_1-5)=3k\;\Rightarrow\;2S_1-5=3k\;\Rightarrow\;S_1=\dfrac{3k+5}2$
3. Product of roots $=\dfrac ca$. $S_1(S_1-5)=5$
4. Substitute $S_1=\dfrac{3k+5}2$ into the product. $\dfrac{3k+5}2\cdot\dfrac{3k+5-10}2=5\;\Rightarrow\;(3k+5)(3k-5)=20$
5. Use $(a+b)(a-b)=a^2-b^2$. $9k^2-25=20\;\Rightarrow\;9k^2=45\;\Rightarrow\;k^2=5$
6. Take the square root. $k=\pm\sqrt5$

k=\pm\sqrt5

**Book answer.** $k=\pm\sqrt5$

### Q8

Find $k$ such that $3$ is a root of $x^2+kx-21=0$.

**Solution**

1. If 3 is a root, it satisfies the equation. Substitute $x=3$. $(3)^2+k(3)-21=0$
2. Simplify and solve for $k$. $9+3k-21=0\;\Rightarrow\;3k=12\;\Rightarrow\;k=4$
3. Check: the equation is $x^2+4x-21=(x+7)(x-3)=0$, with roots $3$ and $-7$. The product of roots is $-21$, which matches $c/a$.

k=4

**Book answer.** $k=4$

## Exercise 2.5p. 51

Simultaneous equations when one is linear (substitute) and when both are quadratic: only $x^2,y^2$ terms (eliminate), or one homogeneous (factorise into two linear equations).

### Q1

Solve the simultaneous equations: $2x+y=1;\ x^2+y^2=10$

**Solution**

1. One equation is linear, one is quadratic. Solve the linear equation for $y$ in terms of $x$. $y=1-2x\qquad\text{(i)}$
2. Substitute in $x^2+y^2=10$. $x^2+(1-2x)^2=10$
3. Expand $(1-2x)^2=1-4x+4x^2$ and collect. $x^2+1-4x+4x^2=10\;\Rightarrow\;5x^2-4x-9=0$
4. Factorise: split $-4x$ as $-9x+5x$. $5x^2-9x+5x-9=0\;\Rightarrow\;x(5x-9)+1(5x-9)=0\;\Rightarrow\;(5x-9)(x+1)=0$
5. Zero-product property. $x=\dfrac95\quad\text{or}\quad x=-1$
6. Put each $x$ in (i) to find $y$. $x=-1:\ y=1+2=3;\qquad x=\dfrac95:\ y=1-\dfrac{18}5=-\dfrac{13}5$
7. Check $\left(\dfrac95,-\dfrac{13}5\right)$ in $x^2+y^2=10$: $\dfrac{81}{25}+\dfrac{169}{25}=\dfrac{250}{25}=10$.

![The line meets the circle at the two points found by solving the equations together.](../../images-shared/chart/fc6e00a03bfc8e95.png)

*The line meets the circle at the two points found by solving the equations together.*

\text{S.S.}=\left\{(-1,3),\left(\dfrac95,-\dfrac{13}5\right)\right\}

**Book answer.** $\{(-1,3),(\frac95,-\frac{13}5)\}$

### Q2

Solve the simultaneous equations: $3x-2y=1;\ x^2+xy-y^2=1$

**Solution**

1. Solve the linear equation for $x$ (this avoids a double fraction). $x=\dfrac{1+2y}3\qquad\text{(i)}$
2. Substitute in the quadratic equation. $\left(\dfrac{1+2y}3\right)^2+y\left(\dfrac{1+2y}3\right)-y^2=1$
3. Multiply every term by 9 to clear the fractions. $(1+2y)^2+3y(1+2y)-9y^2=9$
4. Expand and collect. $1+4y+4y^2+3y+6y^2-9y^2=9\;\Rightarrow\;y^2+7y-8=0$
5. Factorise. $(y+8)(y-1)=0\;\Rightarrow\;y=-8\ \text{or}\ y=1$
6. Put each $y$ in (i). $y=1:\ x=\dfrac{1+2}3=1;\qquad y=-8:\ x=\dfrac{1-16}3=-5$

\text{S.S.}=\{(1,1),(-5,-8)\}

**Book answer.** $\{(1,1),(-5,-8)\}$

### Q3

Solve the simultaneous equations: $3x+y+3=0;\ (x+1)^2-4(x+1)-6=y$

**Solution**

1. From the linear equation, $y=-3x-3=-3(x+1)$. Because $x+1$ appears in the second equation, put $u=x+1$. $y=-3u$
2. Substitute $y=-3u$ in the second equation. $u^2-4u-6=-3u$
3. Write in standard form. $u^2-u-6=0$
4. Factorise. $(u-3)(u+2)=0\;\Rightarrow\;u=3\ \text{or}\ u=-2$
5. Back substitution: $x=u-1$ and $y=-3u$. $u=3:\ x=2,\ y=-9;\qquad u=-2:\ x=-3,\ y=6$
6. Check $(2,-9)$ in the second equation: $(3)^2-4(3)-6=-9$, which equals $y$.

\text{S.S.}=\{(2,-9),(-3,6)\}

**Book answer.** $\{(2,-9),(-3,6)\}$

### Q4

Solve the simultaneous equations: $(x+3)^2-(y-2)^2=10;\ x+y=4$

**Solution**

1. From the linear equation, $y=4-x$, so $y-2=2-x$. $y-2=2-x$
2. Substitute in the first equation. $(x+3)^2-(2-x)^2=10$
3. Use the difference of squares $A^2-B^2=(A-B)(A+B)$ with $A=x+3$ and $B=2-x$. $\big[(x+3)-(2-x)\big]\big[(x+3)+(2-x)\big]=10$
4. Simplify each bracket: $2x+1$ and $5$. The $x^2$ terms cancel, so the equation is linear. $(2x+1)(5)=10\;\Rightarrow\;2x+1=2\;\Rightarrow\;x=\dfrac12$
5. Find $y$. $y=4-\dfrac12=\dfrac72$

\text{S.S.}=\left\{\left(\dfrac12,\dfrac72\right)\right\}

**Book answer.** $\{(\frac12,\frac72)\}$

### Q5

Solve the simultaneous equations: $2x^2-8xy+6y^2=0;\ x^2+y^2=45$

**Solution**

1. The first equation has every term of degree 2 (homogeneous). Divide by 2 and factorise. $x^2-4xy+3y^2=0\;\Rightarrow\;x^2-3xy-xy+3y^2=0\;\Rightarrow\;(x-3y)(x-y)=0$
2. So $x=3y$ or $x=y$. Treat each case separately.
3. Case 1: $x=y$. Put in $x^2+y^2=45$. $2y^2=45\;\Rightarrow\;y^2=\dfrac{45}2\;\Rightarrow\;y=\pm\dfrac{3\sqrt5}{\sqrt2}$
4. Since $x=y$, the solutions are $\left(\dfrac{3\sqrt5}{\sqrt2},\dfrac{3\sqrt5}{\sqrt2}\right),\ \left(-\dfrac{3\sqrt5}{\sqrt2},-\dfrac{3\sqrt5}{\sqrt2}\right)$
5. Case 2: $x=3y$. Put in $x^2+y^2=45$. $9y^2+y^2=45\;\Rightarrow\;y^2=\dfrac92\;\Rightarrow\;y=\pm\dfrac3{\sqrt2}$
6. Then $x=3y=\pm\dfrac9{\sqrt2}$, so the solutions are $\left(\dfrac9{\sqrt2},\dfrac3{\sqrt2}\right),\ \left(-\dfrac9{\sqrt2},-\dfrac3{\sqrt2}\right)$

\text{S.S.}=\left\{\left(\pm\dfrac9{\sqrt2},\pm\dfrac3{\sqrt2}\right),\left(\pm\dfrac{3\sqrt5}{\sqrt2},\pm\dfrac{3\sqrt5}{\sqrt2}\right)\right\}\ (\text{same signs in each pair})

**Book answer.** $\left\{\left(\frac9{\sqrt2},\frac3{\sqrt2}\right),\left(-\frac9{\sqrt2},-\frac3{\sqrt2}\right),\left(\frac{3\sqrt5}{\sqrt2},\frac{3\sqrt5}{\sqrt2}\right),\left(-\frac{3\sqrt5}{\sqrt2},-\frac{3\sqrt5}{\sqrt2}\right)\right\}$

### Q6

Solve the simultaneous equations: $6x^2-5xy-y^2=0;\ y^2+4xy=30$

**Solution**

1. The first equation is homogeneous (every term has degree 2). Factorise it: split $-5xy$ as $-6xy+xy$. $6x^2-6xy+xy-y^2=0\;\Rightarrow\;6x(x-y)+y(x-y)=0\;\Rightarrow\;(x-y)(6x+y)=0$
2. So $y=x$ or $y=-6x$.
3. Case 1: $y=x$. Put in $y^2+4xy=30$. $x^2+4x^2=30\;\Rightarrow\;x^2=6\;\Rightarrow\;x=\pm\sqrt6$
4. With $y=x$ the solutions are $(\sqrt6,\sqrt6)$ and $(-\sqrt6,-\sqrt6)$.
5. Case 2: $y=-6x$. Put in $y^2+4xy=30$. $36x^2-24x^2=30\;\Rightarrow\;12x^2=30\;\Rightarrow\;x^2=\dfrac52\;\Rightarrow\;x=\pm\sqrt{\dfrac52}$
6. Then $y=-6x=\mp6\sqrt{\dfrac52}$, so the solutions are $\left(\sqrt{\tfrac52},-6\sqrt{\tfrac52}\right)$ and $\left(-\sqrt{\tfrac52},6\sqrt{\tfrac52}\right)$.

\text{S.S.}=\left\{(\pm\sqrt6,\pm\sqrt6),\left(\sqrt{\tfrac52},-6\sqrt{\tfrac52}\right),\left(-\sqrt{\tfrac52},6\sqrt{\tfrac52}\right)\right\}

**Book answer.** $\left\{(\pm\sqrt6,\pm\sqrt6),\left(\sqrt{5/2},-6\sqrt{5/2}\right),\left(-\sqrt{5/2},6\sqrt{5/2}\right)\right\}$

### Q7

Solve the simultaneous equations: $4x^2+4y^2=65;\ 6x-2y=5$

**Solution**

1. Solve the linear equation for $y$. $2y=6x-5\;\Rightarrow\;y=3x-\dfrac52$
2. Substitute in $4x^2+4y^2=65$. $4x^2+4\left(3x-\dfrac52\right)^2=65$
3. Expand $\left(3x-\tfrac52\right)^2=9x^2-15x+\tfrac{25}4$. $4x^2+36x^2-60x+25=65$
4. Collect and divide by 20. $40x^2-60x-40=0\;\Rightarrow\;2x^2-3x-2=0$
5. Factorise: split $-3x$ as $-4x+x$. $2x^2-4x+x-2=0\;\Rightarrow\;(2x+1)(x-2)=0\;\Rightarrow\;x=-\dfrac12\ \text{or}\ x=2$
6. Find $y=3x-\dfrac52$ for each $x$. $x=-\dfrac12:\ y=-\dfrac32-\dfrac52=-4;\qquad x=2:\ y=6-\dfrac52=\dfrac72$

\text{S.S.}=\left\{\left(-\dfrac12,-4\right),\left(2,\dfrac72\right)\right\}

**Book answer.** $\{(-\frac12,-4),(2,\frac72)\}$

### Q8

Solve the simultaneous equations: $x^2+y=0;\ x+y=-2$

**Solution**

1. From the second equation, $y=-2-x$. (The first equation gives $y=-x^2$.)
2. Substitute in $x^2+y=0$. $x^2+(-2-x)=0\;\Rightarrow\;x^2-x-2=0$
3. Factorise. $(x-2)(x+1)=0\;\Rightarrow\;x=2\ \text{or}\ x=-1$
4. Find $y=-2-x$. $x=2:\ y=-4;\qquad x=-1:\ y=-1$
5. Check $(2,-4)$: $x^2+y=4-4=0$ and $x+y=-2$.

\text{S.S.}=\{(-1,-1),(2,-4)\}

**Book answer.** $\{(-1,-1),(2,-4)\}$

### Q9

Solve the simultaneous equations: $x^2+3y^2=14;\ 3x^2+y^2=6$

**Solution**

1. Both equations contain only $x^2$ and $y^2$. Put $u=x^2$ and $v=y^2$ to get two linear equations. $u+3v=14\quad\text{(i)},\qquad3u+v=6\quad\text{(ii)}$
2. Multiply (i) by 3 and subtract (ii) to remove $u$. $3u+9v=42,\quad 3u+v=6\;\Rightarrow\;8v=36\;\Rightarrow\;v=\dfrac92$
3. Put $v$ in (ii). $3u=6-\dfrac92=\dfrac32\;\Rightarrow\;u=\dfrac12$
4. Back substitution: take square roots. $x^2=\dfrac12\Rightarrow x=\pm\dfrac1{\sqrt2};\qquad y^2=\dfrac92\Rightarrow y=\pm\dfrac3{\sqrt2}$
5. Each value of $x$ can go with each value of $y$ (the equations hold for every sign), so there are four solutions.

\text{S.S.}=\left\{\left(\pm\dfrac1{\sqrt2},\pm\dfrac3{\sqrt2}\right)\right\}

**Book answer.** $\left\{\left(\pm\frac1{\sqrt2},\pm\frac3{\sqrt2}\right)\right\}$

### Q10

Solve the simultaneous equations: $2x^2-5y^2=8;\ x^2+2y^2=13$

**Solution**

1. Both equations contain only $x^2$ and $y^2$. Multiply the second equation by 2 to make the $x^2$ terms equal. $2x^2+4y^2=26$
2. Subtract the first equation. $(2x^2+4y^2)-(2x^2-5y^2)=26-8\;\Rightarrow\;9y^2=18\;\Rightarrow\;y^2=2$
3. Put $y^2=2$ in $x^2+2y^2=13$. $x^2=13-4=9$
4. Take square roots. $y=\pm\sqrt2,\qquad x=\pm3$
5. All sign combinations satisfy both equations, so there are four solutions.

\text{S.S.}=\left\{(\pm3,\pm\sqrt2)\right\}

**Book answer.** $\{(\pm3,\pm\sqrt2)\}$

## Exercise 2.6p. 52–53

Word problems: let a letter stand for the unknown, translate each condition into an equation, solve, reject answers that do not fit the situation, and check.

### Q1

Product of two consecutive positive even numbers is 120. Find the numbers.

**Solution**

1. Let the smaller even number be $x$. The next even number is $x+2$.
2. Form the equation from the product. $x(x+2)=120$
3. Write in standard form. $x^2+2x-120=0$
4. Factorise: two numbers with product $-120$ and sum $2$ are $12$ and $-10$. $(x+12)(x-10)=0\;\Rightarrow\;x=-12\ \text{or}\ x=10$
5. The numbers are positive, so reject $x=-12$. Take $x=10$. $x=10,\qquad x+2=12$
6. Check: $10\times12=120$.

10\ \text{and}\ 12

**Book answer.** 10, 12

### Q2

The difference of a positive number and its square is 380. Find the number.

**Solution**

1. Let the number be $x$. Its square $x^2$ is bigger than $x$ (the difference is positive), so the difference is $x^2-x$. $x^2-x=380$
2. Write in standard form. $x^2-x-380=0$
3. Factorise: two numbers with product $-380$ and sum $-1$ are $-20$ and $19$. $(x-20)(x+19)=0\;\Rightarrow\;x=20\ \text{or}\ x=-19$
4. The number is positive, so reject $x=-19$. $x=20$
5. Check: $20^2-20=400-20=380$.

20

**Book answer.** 20

**Note.** Taken literally, "number minus its square" would give $x-x^2=380$, which has discriminant $1-1520<0$ and no real solution. The book means the square minus the number, and the key answer 20 agrees.

### Q3

The difference of cubes of two consecutive positive numbers is 91. Find them.

**Solution**

1. Let the numbers be $x$ and $x+1$.
2. Form the equation, using $(a+b)^3=a^3+3a^2b+3ab^2+b^3$. $(x+1)^3-x^3=91\;\Rightarrow\;3x^2+3x+1=91$
3. Write in standard form and divide by 3. $3x^2+3x-90=0\;\Rightarrow\;x^2+x-30=0$
4. Factorise. $(x+6)(x-5)=0\;\Rightarrow\;x=-6\ \text{or}\ x=5$
5. Reject the negative value. The numbers are 5 and 6.
6. Check: $6^3-5^3=216-125=91$.

5\ \text{and}\ 6

**Book answer.** 6, 5

### Q4

The sum of the Cartesian coordinates of a point is 9 and the sum of their squares is 45. Find the coordinates of the point.

**Solution**

1. Let the point be $(x,y)$. The conditions give two equations. $x+y=9\quad\text{(i)},\qquad x^2+y^2=45\quad\text{(ii)}$
2. From (i), $y=9-x$. Put in (ii). $x^2+(9-x)^2=45$
3. Expand and collect. $x^2+81-18x+x^2=45\;\Rightarrow\;2x^2-18x+36=0\;\Rightarrow\;x^2-9x+18=0$
4. Factorise. $(x-3)(x-6)=0\;\Rightarrow\;x=3\ \text{or}\ x=6$
5. Find $y=9-x$. $x=3:\ y=6;\qquad x=6:\ y=3$

(3,6)\ \text{or}\ (6,3)

**Book answer.** (3,6), (6,3)

### Q5

The sum of two numbers is 11 and the product is 30. Find the numbers.

**Solution**

1. Let the numbers be $x$ and $y$. $x+y=11,\qquad xy=30$
2. Put $y=11-x$ in the product. $x(11-x)=30\;\Rightarrow\;11x-x^2=30$
3. Write in standard form. $x^2-11x+30=0$
4. Factorise. $(x-5)(x-6)=0\;\Rightarrow\;x=5\ \text{or}\ x=6$
5. If $x=5$ then $y=6$, and if $x=6$ then $y=5$: the same pair.

5\ \text{and}\ 6

**Book answer.** 5, 6

### Q6

The sum of the squares of two consecutive positive odd integers is 34. Find the integers.

**Solution**

1. Consecutive odd integers differ by 2. Let them be $x$ and $x+2$.
2. Form the equation. $x^2+(x+2)^2=34$
3. Expand and collect. $2x^2+4x+4=34\;\Rightarrow\;2x^2+4x-30=0\;\Rightarrow\;x^2+2x-15=0$
4. Factorise. $(x+5)(x-3)=0\;\Rightarrow\;x=-5\ \text{or}\ x=3$
5. Positive integers, so $x=3$ and the next odd integer is 5.
6. Check: $9+25=34$.

3\ \text{and}\ 5

**Book answer.** 3, 5

### Q7

The sum of ages of a father and his son is 50 years. Ten years ago, the father was 9 times as old as the son. Find the present age of father and son.

**Solution**

1. Let the son be $x$ years old now. The father is $50-x$.
2. Ten years ago the son was $x-10$ and the father was $(50-x)-10=40-x$. The father was 9 times as old. $40-x=9(x-10)$
3. Expand and solve. (The $x^2$ terms do not appear, so this equation is linear.) $40-x=9x-90\;\Rightarrow\;130=10x\;\Rightarrow\;x=13$
4. Father: $50-13=37$. $\text{son}=13,\qquad\text{father}=37$
5. Check: ten years ago they were 3 and 27, and $27=9\times3$.

\text{Son }13\text{ years, father }37\text{ years}

**Book answer.** Son 13, father 37

### Q8

A two-digit number is decreased by 45 when the digits are reversed. If the sum of the digits is 11, find the number.

**Solution**

1. Let the tens digit be $x$ and the units digit be $y$. The number is $10x+y$ and with the digits reversed it is $10y+x$.
2. The sum of the digits is 11. $x+y=11\quad\text{(i)}$
3. Reversing decreases the number by 45. $(10x+y)-(10y+x)=45\;\Rightarrow\;9x-9y=45\;\Rightarrow\;x-y=5\quad\text{(ii)}$
4. Add (i) and (ii) to remove $y$. $2x=16\;\Rightarrow\;x=8,\qquad y=11-8=3$
5. The number is $10(8)+3=83$.
6. Check: reversed number is 38 and $83-38=45$.

83

**Book answer.** 83

### Q9

Sum of two numbers is 20. Find the numbers if the sum of first number and square of other is 40.

**Solution**

1. Let the numbers be $x$ and $y$. $x+y=20\quad\text{(i)},\qquad x+y^2=40\quad\text{(ii)}$
2. From (i), $x=20-y$. Put in (ii). $20-y+y^2=40$
3. Write in standard form. $y^2-y-20=0$
4. Factorise. $(y-5)(y+4)=0\;\Rightarrow\;y=5\ \text{or}\ y=-4$
5. Find $x=20-y$. $y=5:\ x=15;\qquad y=-4:\ x=24$
6. Check: $15+5^2=40$ and $24+(-4)^2=40$.

(15,5)\ \text{or}\ (24,-4)

**Book answer.** (24, -4), (15, 5)

### Q10

The reciprocal of the sum of reciprocals of two numbers is $\dfrac{12}5$. Find the numbers if their sum is 10.

**Solution**

1. Let the numbers be $x$ and $y$ with $x+y=10$. The sum of their reciprocals is $\dfrac1x+\dfrac1y=\dfrac{x+y}{xy}$
2. The reciprocal of this sum is $\dfrac{xy}{x+y}$. It equals $\dfrac{12}5$. $\dfrac{xy}{x+y}=\dfrac{12}5$
3. Put $x+y=10$ and solve for the product. $\dfrac{xy}{10}=\dfrac{12}5\;\Rightarrow\;xy=24$
4. Put $y=10-x$ in the product. $x(10-x)=24\;\Rightarrow\;x^2-10x+24=0$
5. Factorise. $(x-4)(x-6)=0\;\Rightarrow\;x=4\ \text{or}\ x=6$
6. The numbers are 4 and 6. Check: $\dfrac14+\dfrac16=\dfrac5{12}$, and its reciprocal is $\dfrac{12}5$.

4\ \text{and}\ 6

**Book answer.** 4, 6

### Q11

A group of 1025 students form two square patterns during morning assembly. One square pattern contains 5 more students than the other. Find the number of students in each pattern.

**Solution**

1. A square pattern with $n$ students in each row has $n^2$ students. Let the smaller pattern have $x$ students in each row; the larger has $x+5$ in each row.
2. The two patterns together have 1025 students. $x^2+(x+5)^2=1025$
3. Expand and collect. $2x^2+10x+25=1025\;\Rightarrow\;2x^2+10x-1000=0\;\Rightarrow\;x^2+5x-500=0$
4. Factorise: two numbers with product $-500$ and sum $5$ are $25$ and $-20$. $(x+25)(x-20)=0\;\Rightarrow\;x=-25\ \text{or}\ x=20$
5. A length cannot be negative, so $x=20$. The patterns have 20 and 25 students in a row. $20^2=400,\qquad25^2=625$
6. Check: $400+625=1025$.

400\ \text{and}\ 625\ \text{students}

**Book answer.** 625, 400

**Note.** The key (625 and 400) shows that "5 more" refers to the side of the square (5 more students in each row), because 625 and 400 differ by 225, not by 5. The notes follow this reading. If the numbers of students themselves differed by 5, there would be no square patterns.

### Q12

Sum of squares of two positive consecutive numbers is 145. The difference of their squares is 17. Find the numbers.

**Solution**

1. Let the numbers be $x$ and $x+1$.
2. Use the sum of squares. $x^2+(x+1)^2=145\;\Rightarrow\;2x^2+2x-144=0\;\Rightarrow\;x^2+x-72=0$
3. Factorise: two numbers with product $-72$ and sum $1$ are $9$ and $-8$. $(x+9)(x-8)=0\;\Rightarrow\;x=-9\ \text{or}\ x=8$
4. The numbers are positive, so $x=8$ and the other number is 9.
5. Check both conditions: $64+81=145$ and $81-64=17$. (The second condition alone gives $(x+1)^2-x^2=2x+1=17$, so $x=8$ as well.)

8\ \text{and}\ 9

**Book answer.** 8, 9

### Q13

A ball is thrown upwards its height $h(t)$ (in meters) after $t$ seconds is modeled by $d(t)=-5t^2+20t+2$. Find the time when the ball hit the ground.

**Solution**

1. The ball hits the ground when its height is zero. $-5t^2+20t+2=0$
2. Multiply by $-1$ so that the coefficient of $t^2$ is positive. $5t^2-20t-2=0$
3. Use the quadratic formula with $a=5$, $b=-20$, $c=-2$. $t=\dfrac{20\pm\sqrt{(-20)^2-4(5)(-2)}}{2(5)}=\dfrac{20\pm\sqrt{440}}{10}$
4. $\sqrt{440}\approx20.98$. $t=\dfrac{20+20.98}{10}\approx4.10\quad\text{or}\quad t=\dfrac{20-20.98}{10}\approx-0.10$
5. Time cannot be negative, so reject the second value. $t\approx4.1\,\mathrm{s}$

![The ball rises to 22 m at $t=2$ s and returns to the ground, $d=0$, at about $t=4.1$ s.](../../images-shared/chart/823e0828b668e261.png)

*The ball rises to 22 m at $t=2$ s and returns to the ground, $d=0$, at about $t=4.1$ s.*

t\approx4.1\,\mathrm{s}

**Book answer.** Approximately 4.1 seconds

**Note.** The question names the height $h(t)$ but gives the model as $d(t)$; they mean the same function.

### Q14

The stopping distance $d(x)$ (in meters) of a car traveling at $x$ km/h is modeled by $d(x)=0.05x^2+0.4x$. If the stopping distance is 30 meters, find the speed of the car.

**Solution**

1. Put $d(x)=30$. $0.05x^2+0.4x=30$
2. Multiply by 20 to remove the decimals and write in standard form. $x^2+8x=600\;\Rightarrow\;x^2+8x-600=0$
3. Use the quadratic formula with $a=1$, $b=8$, $c=-600$. $x=\dfrac{-8\pm\sqrt{64+2400}}{2}=\dfrac{-8\pm\sqrt{2464}}2$
4. $\sqrt{2464}\approx49.64$. $x=\dfrac{-8+49.64}2\approx20.82\quad\text{or}\quad x=\dfrac{-8-49.64}2\approx-28.82$
5. A speed cannot be negative, so reject the second value. $x\approx20.82\,\mathrm{km\,h^{-1}}$

![The curve reaches a stopping distance of 30 m at a speed of about 20.8 km/h.](../../images-shared/chart/f2b1b40cf5b1db44.png)

*The curve reaches a stopping distance of 30 m at a speed of about 20.8 km/h.*

x\approx20.82\,\mathrm{km/h}

**Book answer.** 20.82 km/h

### Q15

A valuable stamp 4 cm wide and 5 cm long. The stamp is to be mounted on a sheet of paper that is $5\frac12$ times the area of the stamp. Determine the dimensions of the paper that will ensure a uniform border around the stamp.

**Solution**


![A rectangle for the stamp inside a larger rectangular sheet. The border between them has the same width x on all four sides. The sheet is 4 plus 2x wide and 5 plus 2x long.](images/unit-2-quadratic-equations-fig09.svg)

*A stamp 4 cm by 5 cm on paper with a uniform border of width x on every side.*


1. Let the uniform border be $x$ cm wide. It is added on all four sides.
2. The paper is longer by $2x$ in each direction: its width is $4+2x$ and its length is $5+2x$.
3. The area of the stamp is $4\times5=20\ \mathrm{cm^2}$, so the area of the paper is $5\tfrac12\times20=110\ \mathrm{cm^2}$. $(4+2x)(5+2x)=110$
4. Expand and collect. $20+8x+10x+4x^2=110\;\Rightarrow\;4x^2+18x-90=0\;\Rightarrow\;2x^2+9x-45=0$
5. Factorise: split $9x$ as $15x-6x$. $2x^2+15x-6x-45=0\;\Rightarrow\;x(2x+15)-3(2x+15)=0\;\Rightarrow\;(x-3)(2x+15)=0$
6. So $x=3$ or $x=-\dfrac{15}2$. A border cannot be negative, so $x=3$ cm.
7. Dimensions of the paper. $4+2(3)=10\,\mathrm{cm},\qquad5+2(3)=11\,\mathrm{cm}$
8. Check: $10\times11=110=5\tfrac12\times20$.

\text{Paper }11\,\mathrm{cm}\text{ long and }10\,\mathrm{cm}\text{ wide (border }3\,\mathrm{cm})

**Book answer.** 11 cm long and 10 cm wide

## Miscellaneous Exercise 2p. 53–54

### Q1 (i)

Which of the following is a quadratic equation?

- A. $ax+b=c$
- B. $ax^2+bx+c$
- **C. $ax^2+bx+c=0,\ a\neq0$** ← correct answer
- D. $ax^2+bx+c=0,\ a=0$

**Why**

A quadratic equation is an **equation** (it has an equals sign) of degree 2 in one variable, so it must be written $ax^2+bx+c=0$ with $a\neq0$.

(a) is linear. (b) is only an expression, with no equals sign. (d) has $a=0$, which removes the $x^2$ term and leaves a linear equation.

**Book answer.** (c)

### Q1 (ii)

How many roots of $(x-3)(x-2)=6$ exist?

- A. no
- B. 0
- C. 1
- **D. 2** ← correct answer

**Why**

1. Multiply out the left side and move 6 across. $x^2-5x+6=6\;\Rightarrow\;x^2-5x=0$
2. Factorise and use the zero-product property. $x(x-5)=0\;\Rightarrow\;x=0\ \text{or}\ x=5$

It is a quadratic equation, so it has two roots: 0 and 5. The tempting mistake is to say $x-3=6$ or $x-2=6$; the zero-product property works only when the product is 0, not 6.

**Book answer.** (d)

### Q1 (iii)

What should be added to $x^2+x$ to make it a complete square?

- A. $1$
- **B. $\dfrac14$** ← correct answer
- C. $\dfrac12$
- D. $4$

**Why**

Add the square of half the coefficient of $x$. The coefficient of $x$ is 1, half of it is $\tfrac12$, and its square is $\tfrac14$.

> x^2+x+\dfrac14=\left(x+\dfrac12\right)^2
>

Option (c) is half the coefficient but not its square.

**Book answer.** (b)

### Q1 (iv)

Solution set of $x^2-4=0$ is:

- A. $\{0,4\}$
- **B. $\{2,-2\}$** ← correct answer
- C. $\{4,-4\}$
- D. $\{\ \}$

**Why**

1. Factorise the difference of squares. $x^2-4=(x-2)(x+2)=0$
2. Zero-product property. $x=2\ \text{or}\ x=-2$

(c) would be the solution set of $x^2-16=0$.

**Book answer.** (b)

### Q1 (v)

Roots of the equation $(x-1)^2=9$ are:

- **A. $-2,\ 4$** ← correct answer
- B. $2,\ 4$
- C. $-4,\ 2$
- D. $-2,\ -4$

**Why**

1. Take the square root of both sides (both signs). $x-1=\pm3$
2. Solve the two linear equations. $x=1+3=4\ \text{or}\ x=1-3=-2$

Check: $(4-1)^2=9$ and $(-2-1)^2=9$.

**Book answer.** (a)

### Q1 (vi)

Solution set of $2^{2x}-2^{x+1}+1=0$?

- **A. $\{0\}$** ← correct answer
- B. $\{1\}$
- C. $\{0,1\}$
- D. $\{0,-1\}$

**Why**

1. Write $2^{x+1}=2\cdot2^x$ and put $2^x=y$. $y^2-2y+1=0$
2. The left side is a perfect square. $(y-1)^2=0\;\Rightarrow\;y=1$
3. Back substitution. $2^x=1=2^0\;\Rightarrow\;x=0$

The root is repeated, so the solution set has the single element 0.

**Book answer.** (a)

### Q1 (vii)

Solution set of $x+\dfrac1x=2$ is:

- A. $\{0\}$
- B. $\{-1\}$
- C. $\{-1,1\}$
- **D. $\{1\}$** ← correct answer

**Why**

1. Multiply by $x$ ($x\neq0$) and write in standard form. $x^2+1=2x\;\Rightarrow\;x^2-2x+1=0$
2. The left side is a perfect square. $(x-1)^2=0\;\Rightarrow\;x=1$

Check: $1+\dfrac11=2$. For $x=-1$ the left side is $-2$, so $-1$ is not a solution.

**Book answer.** (d)

### Q1 (viii)

Which of the following is a reciprocal equation?

- A. $x^2+2x+2=0$
- **B. $x^4+x^3+x^2+x+1=0$** ← correct answer
- C. $\sqrt{2x+3}=0$
- D. $x^4+2x^3+x^2+4x=0$

**Why**

A reciprocal equation is not changed when $x$ is replaced by $\dfrac1x$ (and the equation is multiplied by the highest power of $x$). Its coefficients read the same from both ends.

In (b) the coefficients are $1,1,1,1,1$, the same from both ends, so it is reciprocal. (a) has coefficients $1,2,2$; (d) has $1,2,1,4,0$; (c) is not a polynomial equation.

**Book answer.** (b)

### Q1 (ix)

$2$ and $-3$ are roots of:

- A. $(x-2)(x-3)=0$
- B. $(x+2)(x+3)=0$
- **C. $(x-2)(x+3)=0$** ← correct answer
- D. $(x+2)(x-3)=0$

**Why**

If $x=2$ is a root then $x-2$ is a factor; if $x=-3$ is a root then $x+3$ is a factor. So the equation is $(x-2)(x+3)=0$.

The mistake to avoid is putting the root itself in the bracket with the same sign, which gives $(x+2)$ for the root $-2$ and not $2$.

**Book answer.** (c)

### Q1 (x)

The discriminant of $ax^2+bx+c=0$ is:

- A. $b^2+4ac$
- **B. $b^2-4ac$** ← correct answer
- C. $4ac-b^2$
- D. $-b^2-4ac$

**Why**

The discriminant is the expression under the square root in the quadratic formula $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$, that is $b^2-4ac$.

**Book answer.** (b)

### Q1 (xi)

If $S_1,S_2$ are the roots of $ax^2+bx+c=0$, then sum of roots is:

- A. $\dfrac ca$
- B. $\dfrac ac$
- **C. $\dfrac{-b}a$** ← correct answer
- D. $\dfrac ab$

**Why**

Adding the two roots from the quadratic formula, the square roots cancel:

> S_1+S_2=\dfrac{-b+\sqrt{D}}{2a}+\dfrac{-b-\sqrt{D}}{2a}=\dfrac{-2b}{2a}=-\dfrac ba
>

$\dfrac ca$ is the product of the roots.

**Book answer.** (c)

### Q1 (xii)

Roots of the equations $x^2-5x+5=0$ are:

- A. Imaginary
- B. rational
- C. equal
- **D. irrational** ← correct answer

**Why**

1. Find the discriminant with $a=1$, $b=-5$, $c=5$. $D=25-20=5$

$D$ is positive but not a perfect square, so the roots are real, unequal and irrational: $x=\dfrac{5\pm\sqrt5}2$. It is not (a), because $D>0$; not (b), because $5$ is not a perfect square; not (c), because $D\neq0$.

**Book answer.** (d)

### Q1 (xiii)

Sum and product of roots of a quadratic equation are respectively $2$ and $5$. The equation is:

- **A. $x^2-2x+5=0$** ← correct answer
- B. $x^2+2x+5=0$
- C. $x^2-2x-5=0$
- D. $x^2+2x-5=0$

**Why**

Use $x^2-Sx+P=0$ with $S=2$ and $P=5$.

> x^2-2x+5=0
>

In (b) and (d) the middle term has the wrong sign, and in (c) and (d) the constant term has the wrong sign.

**Book answer.** (a)

### Q2

Find all roots of $8x^6-7x^3-1=0$.

**Solution**

1. Put $x^3=y$, so $x^6=y^2$. $8y^2-7y-1=0$
2. Factorise: split $-7y$ as $-8y+y$. $8y^2-8y+y-1=0\;\Rightarrow\;(y-1)(8y+1)=0\;\Rightarrow\;y=1\ \text{or}\ y=-\dfrac18$
3. Back substitution: $x^3=1$ or $x^3=-\dfrac18$. A cubic has three roots each, so there are six roots in all. Factorise each cubic. $x^3-1=0\;\Rightarrow\;(x-1)(x^2+x+1)=0;\qquad 8x^3+1=0\;\Rightarrow\;(2x+1)(4x^2-2x+1)=0$
4. From $x-1=0$ and $2x+1=0$ we get the real roots. $x=1,\qquad x=-\dfrac12$
5. From $x^2+x+1=0$ (formula, $D=1-4=-3$). $x=\dfrac{-1\pm\sqrt{-3}}2=\dfrac{-1\pm\sqrt3\,i}2$
6. From $4x^2-2x+1=0$ (formula, $D=4-16=-12$). $x=\dfrac{2\pm\sqrt{-12}}8=\dfrac{2\pm2\sqrt3\,i}8=\dfrac{1\pm\sqrt3\,i}4$
7. Check one complex root: for $x=\dfrac{1+\sqrt3\,i}4$, $4x^2=\dfrac{-1+\sqrt3\,i}2$ and $-2x=-\dfrac{1+\sqrt3\,i}2$, so $4x^2-2x+1=-1+1=0$.

\left\{1,\,-\dfrac12,\,\dfrac{-1\pm\sqrt3\,i}2,\,\dfrac{1\pm\sqrt3\,i}4\right\}

**Book answer.** $\left\{1,-\frac12,\frac{-1\pm\sqrt{-3}}2,\frac{-1\pm\sqrt{-3}}4\right\}$

**Note.** The key prints the last pair as $\frac{-1\pm\sqrt{-3}}4$. Substituting shows that these do not satisfy $4x^2-2x+1=0$; the correct pair is $\frac{1\pm\sqrt{-3}}4$ (the sign of the real part is a misprint).

### Q3

For what values of $m$ the roots of the equation $(m-1)x^2+2mx+m+3=0$ are equal? Also solve the equation.

**Solution**

1. Read $a=m-1$, $b=2m$, $c=m+3$. Equal roots need $D=0$. $(2m)^2-4(m-1)(m+3)=0$
2. Expand: $(m-1)(m+3)=m^2+2m-3$. $4m^2-4(m^2+2m-3)=0\;\Rightarrow\;4m^2-4m^2-8m+12=0$
3. Solve for $m$. $-8m+12=0\;\Rightarrow\;m=\dfrac32$
4. Put $m=\dfrac32$ in the equation: $m-1=\dfrac12$, $2m=3$, $m+3=\dfrac92$. $\dfrac12x^2+3x+\dfrac92=0$
5. Multiply by 2. $x^2+6x+9=0\;\Rightarrow\;(x+3)^2=0$
6. Both roots are equal. $x=-3,\ x=-3$

m=\dfrac32;\quad x=-3\ (\text{twice})

**Book answer.** $m=\frac32,\ x=-3$

### Q4

If $S_1,S_2$ are the roots of $ax^2+bx+c=0$, find the value of $(S_1-3)(S_2-3)$.

**Solution**

1. Multiply out the brackets. $(S_1-3)(S_2-3)=S_1S_2-3S_1-3S_2+9=S_1S_2-3(S_1+S_2)+9$
2. Use sum $S_1+S_2=-\dfrac ba$ and product $S_1S_2=\dfrac ca$. $=\dfrac ca-3\left(-\dfrac ba\right)+9=\dfrac ca+\dfrac{3b}a+9$
3. Put over the common denominator $a$. $=\dfrac{c+3b+9a}a=\dfrac{c+3(b+3a)}a$

\dfrac{c+3(b+3a)}{a}

**Book answer.** $\frac{c+3(b+3a)}a$

### Q5

If roots of $25x^2-5ax-b=0$ are equal then find the values of $a$ and $b$ if $a^2+b=6$.

**Solution**

1. Here the coefficients are $25$, $-5a$ and $-b$. Equal roots need $D=0$. $(-5a)^2-4(25)(-b)=0$
2. Simplify. $25a^2+100b=0\;\Rightarrow\;a^2+4b=0\quad\text{(i)}$
3. The second condition. $a^2+b=6\quad\text{(ii)}$
4. Subtract (ii) from (i) to remove $a^2$. $3b=-6\;\Rightarrow\;b=-2$
5. Put $b=-2$ in (ii). $a^2=6-(-2)=8\;\Rightarrow\;a=\pm2\sqrt2$
6. Check: $25x^2\mp10\sqrt2\,x+2=(5x\mp\sqrt2)^2$, a perfect square.

a=\pm2\sqrt2,\quad b=-2

**Book answer.** $a=\pm2\sqrt2,\ b=-2$

### Q6

A rectangular chocolate box has volume as $x^3+2x^2-5x-6$. Find the length and width of the box if its height is $x-2$.

**Solution**

1. Volume = length $\times$ width $\times$ height, so length $\times$ width $=\dfrac{\text{volume}}{\text{height}}$. Divide $x^3+2x^2-5x-6$ by $x-2$.
2. Check that $x-2$ is a factor: put $x=2$ in the volume. $2^3+2(2)^2-5(2)-6=8+8-10-6=0$
3. Long division, first term: $x^3\div x=x^2$. Subtract $x^2(x-2)=x^3-2x^2$. $(x^3+2x^2)-(x^3-2x^2)=4x^2,\ \text{leaving }4x^2-5x-6$
4. Next term: $4x^2\div x=4x$. Subtract $4x(x-2)=4x^2-8x$. $(4x^2-5x)-(4x^2-8x)=3x,\ \text{leaving }3x-6$
5. Next term: $3x\div x=3$. Subtract $3(x-2)=3x-6$, leaving remainder 0. $x^3+2x^2-5x-6=(x-2)(x^2+4x+3)$
6. Factorise the quotient. $x^2+4x+3=(x+1)(x+3)$
7. So the volume is the product of three factors. $x^3+2x^2-5x-6=(x-2)(x+1)(x+3)$
8. The height is $x-2$, so the other two factors are the length and the width. The longer side is the length. $\text{length}=x+3,\qquad\text{width}=x+1$

\text{Length}=x+3,\ \text{width}=x+1

**Book answer.** Length $=x+1$, then width $=x+3$

**Note.** The key gives the same two factors, $x+1$ and $x+3$, but names the shorter one the length. Either order describes the same box; here the longer side is called the length.

## FBISE 2026 questions

Questions from the FBISE SSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### QMCQ 2 · FBISE SSC-II 2026 Annual I, Set B, MCQ 2 · 1 mark

If $\alpha, \beta$ are the roots of $x^2 - 5x + 6 = 0$, then $\alpha + \beta$ is:

- **A. $5$** ← correct answer
- B. $6$
- C. $-5$
- D. $-6$

**Why**

Compare with $ax^2+bx+c=0$: $a=1$, $b=-5$, $c=6$. The sum of the roots is $\alpha+\beta=-\dfrac ba=-\dfrac{-5}{1}=5$.

Option B, $6$, is the product $\dfrac ca$. Option C forgets the minus sign in $-\dfrac ba$. (Check: $(x-2)(x-3)=0$ gives roots $2$ and $3$, and $2+3=5$.)

### QMCQ 6 · FBISE SSC-II 2026 Annual I, Set B, MCQ 6 · 1 mark

The discriminant of $x^2 - 5x + 6 = 0$ is:

- A. $25$
- **B. $1$** ← correct answer
- C. $-1$
- D. $49$

**Why**

Here $a=1$, $b=-5$, $c=6$, so $D=b^2-4ac=(-5)^2-4(1)(6)=25-24=1$.

Option A, $25$, is only $b^2$; the term $-4ac=-24$ must be subtracted. (Check: $D=1=1^2$ is a perfect square, matching the rational roots $2$ and $3$.)

### QQ.2 (i) OR · FBISE SSC-II 2026 Annual I, Set B, Q.2 (i) OR · 4 marks

The product of two consecutive positive integers is 132. Form a quadratic equation and find the integers.

**Solution**

1. Let the smaller integer be $x$. The next consecutive integer is $x+1$.
2. Form the equation from the product. $x(x+1)=132$
3. Write it in standard form: this is the quadratic equation. $x^2+x-132=0$
4. Factorise: two numbers with product $-132$ and sum $1$ are $12$ and $-11$. $(x+12)(x-11)=0\;\Rightarrow\;x=-12\ \text{or}\ x=11$
5. The integers are positive, so reject $x=-12$. Take $x=11$. $x=11,\qquad x+1=12$
6. Check: $11\times12=132$.

11\ \text{and}\ 12

### QQ.3 · FBISE SSC-II 2026 Annual I, Set B, Q.3 · 8 marks

A rectangular garden has a length 4 m more than its width. A 2 m wide path is constructed all-round the garden. If area of the path is $64\,\mathrm{m}^2$. Find dimensions of the garden.

**Solution**


![A rectangular garden inside a larger rectangle. The path between them is 2 metres wide on every side. The garden is x wide and x plus 4 long, so the outer rectangle is x plus 4 wide and x plus 8 long.](images/unit-2-quadratic-equations-fig10.svg)

*A garden of width x and length x+4 with a path 2 m wide all round.*


1. Let the width of the garden be $x$ metres. Its length is $x+4$ metres.
2. The path is 2 m wide on both sides, so each outer dimension is $2\times2=4$ m more than the garden's. $\text{outer width}=x+4,\qquad \text{outer length}=(x+4)+4=x+8$
3. Area of the path $=$ area of the outer rectangle $-$ area of the garden. $(x+4)(x+8)-x(x+4)=64$
4. Expand both products. $x^2+12x+32-x^2-4x=64$
5. The $x^2$ terms cancel, leaving an equation in $x$ only. Collect terms. $8x+32=64\;\Rightarrow\;8x=32\;\Rightarrow\;x=4$
6. So the width is $4$ m and the length is $x+4=8$ m.
7. Check: the outer rectangle is $8\times12=96\,\mathrm{m^2}$ and the garden is $4\times8=32\,\mathrm{m^2}$, so the path is $96-32=64\,\mathrm{m^2}$.

> **Why no quadratic roots appear**
> The equation is set up as a quadratic, but the
>
> x^2
>
> terms of the outer and inner areas cancel, so it reduces to a linear equation with one answer. Factoring
>
> x+4
>
> from the left side gives the same result:
>
> (x+4)\cdot8=64
>
> .
>

\text{width }4\,\mathrm{m},\ \text{length }8\,\mathrm{m}

### QMCQ 2 · FBISE SSC-II 2026 Annual I, Set D, MCQ 2 · 1 mark

If $\alpha, \beta$ are the roots of $2x^2 - 4x + 1 = 0$, then $\alpha + \beta$ equals:

- **A. $2$** ← correct answer
- B. $\dfrac{1}{2}$
- C. $-2$
- D. $4$

**Why**

Here $a=2$, $b=-4$, $c=1$. The sum of the roots is $\alpha+\beta=-\dfrac ba=-\dfrac{-4}{2}=2$.

Option B, $\dfrac12$, is the product $\dfrac ca$. Option D, $4$, forgets to divide by $a=2$, and option C forgets the minus sign.

### QMCQ 6 · FBISE SSC-II 2026 Annual I, Set D, MCQ 6 · 1 mark

The discriminant of $2x^2 - 3x - 2 = 0$ is:

- A. $1$
- B. $-7$
- **C. $25$** ← correct answer
- D. $5$

**Why**

Here $a=2$, $b=-3$, $c=-2$, so $D=b^2-4ac=(-3)^2-4(2)(-2)=9+16=25$.

Option B, $-7$, comes from forgetting that $c$ is negative: $9-4(2)(2)=9-16=-7$. With $c=-2$ the term $-4ac$ is $+16$. (Check: $D=25=5^2$, and $(2x+1)(x-2)=0$ has rational roots.)

### QQ.2 (i) OR · FBISE SSC-II 2026 Annual I, Set D, Q.2 (i) OR · 4 marks

The sum of the squares of two consecutive integers is 85. Find the integers.

**Solution**

1. Let the two consecutive integers be $x$ and $x+1$.
2. Form the equation from the sum of squares. $x^2+(x+1)^2=85$
3. Expand and collect terms. $2x^2+2x+1=85\;\Rightarrow\;2x^2+2x-84=0$
4. Divide by $2$ to reach standard form. $x^2+x-42=0$
5. Factorise: two numbers with product $-42$ and sum $1$ are $7$ and $-6$. $(x+7)(x-6)=0\;\Rightarrow\;x=-7\ \text{or}\ x=6$
6. Both roots fit, because the question says integers, not positive integers. If $x=6$ the integers are $6$ and $7$. If $x=-7$ they are $-7$ and $-6$. $6,\ 7\quad\text{or}\quad -7,\ -6$
7. Check: $6^2+7^2=36+49=85$ and $(-7)^2+(-6)^2=49+36=85$.

> **Note**
> The Urdu wording of this part mentions a product of 85, but no two consecutive integers have product 85, and the English text asks for the sum of squares, so the sum of squares is solved here.
>

6\ \text{and}\ 7,\ \text{or}\ -7\ \text{and}\ -6

### QQ.3 · FBISE SSC-II 2026 Annual I, Set D, Q.3 · 8 marks

A rectangular painting has length 5 cm more than its width. A wooden frame of uniform width 3 cm is fixed around it. If total area of the framed picture is $234\,\mathrm{cm}^2$, find the dimensions of the painting.

**Solution**


![A rectangular painting inside a larger rectangle. The frame between them is 3 centimetres wide on every side. The painting is x wide and x plus 5 long, so the framed picture is x plus 6 wide and x plus 11 long.](images/unit-2-quadratic-equations-fig11.svg)

*A painting of width x and length x+5 with a frame 3 cm wide all round.*


1. Let the width of the painting be $x$ cm. Its length is $x+5$ cm.
2. The frame is 3 cm wide on both sides, so each dimension of the framed picture is $2\times3=6$ cm more. $\text{width}=x+6,\qquad \text{length}=(x+5)+6=x+11$
3. The total area of the framed picture is $234\,\mathrm{cm^2}$. $(x+6)(x+11)=234$
4. Expand. $x^2+17x+66=234$
5. Write in standard form. $x^2+17x-168=0$
6. Factorise: two numbers with product $-168$ and sum $17$ are $24$ and $-7$. $(x+24)(x-7)=0\;\Rightarrow\;x=-24\ \text{or}\ x=7$
7. A width cannot be negative, so reject $x=-24$. Take $x=7$. The length is $x+5=12$. $x=7,\qquad x+5=12$
8. Check: the framed picture is $(7+6)(12+6)=13\times18=234\,\mathrm{cm^2}$.

\text{width }7\,\mathrm{cm},\ \text{length }12\,\mathrm{cm}

### QMCQ 7 · FBISE SSC-II 2026 Annual I, Set M, MCQ 7 · 1 mark

If $\alpha, \beta$ are the roots, $\alpha + \beta = 9$, $\alpha\beta = 20$, then quadratic equation is:

- **A. $x^2 - 9x + 20 = 0$** ← correct answer
- B. $x^2 + 9x + 20 = 0$
- C. $x^2 - 20x + 9 = 0$
- D. $x^2 + 20x + 9 = 0$

**Why**

A quadratic equation with roots $\alpha$ and $\beta$ is $x^2-(\alpha+\beta)x+\alpha\beta=0$, that is $x^2-Sx+P=0$. With $S=9$ and $P=20$:

> x^2-9x+20=0
>

Option B has the wrong sign on the middle term. Options C and D swap the sum and the product. (Check: $(x-4)(x-5)=0$ has roots $4$ and $5$, with sum $9$ and product $20$.)

### QMCQ 11 · FBISE SSC-II 2026 Annual I, Set M, MCQ 11 · 1 mark

If discriminant of a quadratic equation is zero, then roots are:

- A. Unequal
- B. Complex
- **C. Equal** ← correct answer
- D. Imaginary

**Why**

The roots are $x=\dfrac{-b\pm\sqrt D}{2a}$. If $D=0$ then $\sqrt D=0$, so both roots equal $-\dfrac{b}{2a}$: the roots are real and equal.

Unequal roots need $D\neq0$, and complex (imaginary) roots need $D<0$.

### QQ.2 (v) OR · FBISE SSC-II 2026 Annual I, Set M, Q.2 (v) OR · 4 marks

The product of two numbers is 55 and their difference is 6. Find the numbers by forming a quadratic equation.

**Solution**

1. Let the smaller number be $x$. The larger number is $x+6$, since the difference is $6$.
2. Form the equation from the product. $x(x+6)=55$
3. Write it in standard form: this is the quadratic equation. $x^2+6x-55=0$
4. Factorise: two numbers with product $-55$ and sum $6$ are $11$ and $-5$. $x^2+11x-5x-55=0\;\Rightarrow\;(x+11)(x-5)=0\;\Rightarrow\;x=-11\ \text{or}\ x=5$
5. If $x=5$ the numbers are $5$ and $11$. If $x=-11$ the numbers are $-11$ and $-5$. The question does not say positive, so both pairs fit. $5,\ 11\quad\text{or}\quad -11,\ -5$
6. Check: $5\times11=55$ and $11-5=6$; also $(-11)(-5)=55$ and $-5-(-11)=6$.

5\ \text{and}\ 11,\ \text{or}\ -11\ \text{and}\ -5

### QQ.4 · FBISE SSC-II 2026 Annual I, Set M, Q.4 · 8 marks

A farmer wants to fence a rectangular field having perimeter 120 m and area $800\,\mathrm{m}^2$. Using quadratic equations, find the dimensions of the field.

**Solution**

1. Let the length be $x$ metres and the width be $y$ metres.
2. The perimeter is $2(x+y)=120$, so half the perimeter gives the first condition. $x+y=60\;\Rightarrow\;y=60-x$
3. The area gives the second condition. $xy=800$
4. Put $y=60-x$ in the area equation. $x(60-x)=800\;\Rightarrow\;60x-x^2=800$
5. Write in standard form. $x^2-60x+800=0$
6. Factorise: two numbers with product $800$ and sum $-60$ are $-20$ and $-40$. $x^2-20x-40x+800=0\;\Rightarrow\;(x-20)(x-40)=0\;\Rightarrow\;x=20\ \text{or}\ x=40$
7. If $x=40$ then $y=60-40=20$. If $x=20$ then $y=40$. Both give the same rectangle: the longer side is $40$ m and the shorter side is $20$ m.
8. Check: perimeter $2(40+20)=120$ m and area $40\times20=800\,\mathrm{m^2}$.

\text{length }40\,\mathrm{m},\ \text{width }20\,\mathrm{m}

## Exam focus

1. Form and solve a quadratic from a rectangle with a path or frame, or from a given perimeter and area. (long) The 8-mark long question in all three 2026 sets: Set B Q.3 (garden with path), Set D Q.3 (framed painting) and Set M Q.4 (perimeter 120 m, area 800 m²). Draw the figure, take outer dimensions, form the equation, reject impossible roots. Go to answer
2. Form a quadratic from a word problem about two numbers (consecutive integers, product and difference) and solve it. (short) Q.2 OR part (4 marks) in every set: Set B Q.2 (i) OR (product 132), Set D Q.2 (i) OR (sum of squares 85) and Set M Q.2 (v) OR (product 55, difference 6). Book Exercise 2.6 practises the same types. Go to answer
3. Find the discriminant $b^2-4ac$ of a given equation. (mcq) Set B MCQ 6 and Set D MCQ 6. Watch the sign of $-4ac$ when $c$ is negative. Go to answer
4. State the nature of the roots from the discriminant (zero, positive, negative, perfect square), and find $k$ for equal roots. (mcq) Set M MCQ 11 asked what $D=0$ means. The book's Exercise 2.3 has many find-$k$ and show-that questions on this idea. Go to answer
5. Write the sum and product of the roots of a quadratic equation. (mcq) Set B MCQ 2 and Set D MCQ 2 both ask for $\alpha+\beta=-\dfrac ba$. Exercise 2.4 question 1 is the same skill. Go to answer
6. Form a quadratic equation from the sum and product of its roots, using $x^2-Sx+P=0$. (mcq) Set M MCQ 7. Book Exercise 2.4 question 2 and Miscellaneous Exercise 2 question 1 (xiii) practise it. Go to answer
7. Solve a quadratic equation by factoring, completing the square or the quadratic formula. (problem) Not asked on its own in the 2026 sets, but every word problem there ends with solving a quadratic. Exercise 2.1 is the base skill. Go to answer
8. Solve simultaneous equations when one is linear and one is quadratic. (problem) No question from Exercise 2.5 appeared in the 2026 sets, so this is lower priority, but substitution of $y$ from the linear equation is a standard long question. Go to answer

