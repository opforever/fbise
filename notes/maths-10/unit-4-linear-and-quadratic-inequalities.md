# Mathematics, Class 10 — Linear and quadratic inequalities

*Class 10 Mathematics, unit 4, book pages 78–96*


Part of **[Mathematics, Class 10](https://fbisefold.vercel.app/maths-10)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/maths-10/unit-4-linear-and-quadratic-inequalities>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

An inequality compares quantities that are not equal, and it describes limits such as a weight limit, a budget or a safe speed. This unit shows how to solve and graph linear inequalities in one variable, how to solve quadratic inequalities by factoring and testing points, and how to handle equations and inequalities with absolute value. It then moves to the plane: graphing a linear inequality in two variables as a half plane, and graphing a system of inequalities as the region where the half planes overlap.

### Learning outcomes (4)

- Solve linear inequalities in one variable.
- Solve quadratic inequalities in one variable.
- Solve two linear inequalities with two unknowns simultaneously.
- Interpret and identify the region in plane bounded by two linear inequalities in two unknowns.

## Inequalities and the trichotomy property

An **inequality** compares two quantities that are not necessarily equal. It uses one of the symbols < (less than), > (greater than), ≤ (less than or equal to) or ≥ (greater than or equal to). Inequalities model situations with a limit, such as a weight limit, a budget or a speed limit.

The book opens with a baggage example. A bag may weigh no more than 60 pounds. Yours weighs 26.5 pounds, and w is the weight (in pounds) that you can still add. Write a model in words first, and then turn it into an inequality.

> weight of bag + weight you can add ≤ weight limit
>

#### Example: the airport bag

A bag may weigh no more than 60 pounds. Your bag weighs 26.5 pounds. Find the possible weights w (in pounds) that you can add.

1. Write the model in words and then in symbols. 'No more than' means less than or equal to. 26.5 + w ≤ 60
2. Subtract 26.5 from both sides. Subtracting the same number from both sides keeps the inequality true. 26.5 + w − 26.5 ≤ 60 − 26.5
3. Simplify. w ≤ 33.5

You can add at most 33.5 pounds (the book says 'less than 33.5 pounds'; because the symbol is ≤, exactly 33.5 pounds is also allowed).

w ≤ 33.5

### The trichotomy property

Furqan and Qasim are hockey players. When their scores for the season are compared, exactly one statement is true: Furqan scored fewer goals than Qasim, or the same number, or more. Let a be the goals of Furqan and b the goals of Qasim. The three possibilities are a < b, a = b and a > b.

- **Trichotomy property** — For any two real numbers a and b, exactly one of the following statements is true: a < b, a > b or a = b.

**The four inequality symbols. The symbol always points to the smaller quantity.**

| Symbol | Read as | Example |
| --- | --- | --- |
| a < b | a is less than b | −3 < 2 |
| a > b | a is greater than b | 5 > 1 |
| a ≤ b | a is less than or equal to b | x ≤ 4 includes x = 4 |
| a ≥ b | a is greater than or equal to b | x ≥ 4 includes x = 4 |

> **Remember**
> Of the three possibilities
>
> a < b
>
> ,
>
> a = b
>
> ,
>
> a > b
>
> , exactly one is true, never two and never none. This is why an inequality such as
>
> x ≤ 4
>
> is the same as 'either
>
> x < 4
>
> or
>
> x = 4
>
> '.
>

## Graph of an inequality in one variable

On a number line, the **graph of an inequality in one variable** is the set of points that represents all the solutions of the inequality. To draw it, use:

- an open circle for the symbols < or > (the end point is not a solution);
- a closed (filled) circle for the symbols ≤ or ≥ (the end point is a solution);
- a ray (arrow) from the circle in the direction of the solutions.

The book draws the graphs of x < 1, x = 1 and x ≥ 1 in turn.


![Number line with an open circle at 1 and a ray pointing left, for x less than 1.](images/unit-4-linear-and-quadratic-inequalities-fig01.svg)

*Figure 4.1(a): the graph of x < 1 . The open circle at 1 shows that 1 is not included; all numbers to the left of 1 are solutions.*

  

![Number line with a single closed circle at 1.](images/unit-4-linear-and-quadratic-inequalities-fig02.svg)

*Figure 4.1(b): the graph of x = 1 is the single point 1 , drawn as a closed circle.*

  

![Number line with a closed circle at 1 and a ray pointing right, for x greater than or equal to 1.](images/unit-4-linear-and-quadratic-inequalities-fig03.svg)

*Figure 4.1(c): the graph of x ≥ 1 . The closed circle at 1 shows that 1 is included; all numbers to the right of 1 are solutions.*


**Summary of how to graph an inequality in one variable.**

| Inequality | Circle at the end point | Ray direction |
| --- | --- | --- |
| x < a | open | left |
| x ≤ a | closed | left |
| x > a | open | right |
| x ≥ a | closed | right |

> **Tip**
> To decide the direction of the ray, read the inequality with
>
> x
>
> on the left:
>
> x < 1
>
> means 'numbers smaller than
>
> 1
>
> ', and smaller numbers lie to the left on the number line.
>

## Solving linear inequalities in one variable · Often examined

To **solve** an inequality means to find every value of the variable that makes it true. The method is the same as for an equation: do the same operation to both sides to get x alone. The only new rule concerns multiplying or dividing by a negative number.

> **Remember**
> Key fact: properties of inequalities.
>
> (i) Addition and subtraction: for any real numbers
>
> a
>
> ,
>
> b
>
> and
>
> c
>
> , if
>
> a > b
>
> then
>
> a + c > b + c
>
> and
>
> a − c > b − c
>
> ; if
>
> a < b
>
> then
>
> a + c < b + c
>
> and
>
> a − c < b − c
>
> . (ii) Multiplication and division: see the table below.
>

**Multiplication and division properties. Multiplying or dividing by a negative number reverses the inequality symbol.**

| Condition | Given | Result |
| --- | --- | --- |
| c is positive | a < b | ac < bc and (a)/(c) < (b)/(c) |
| c is positive | a > b | ac > bc and (a)/(c) > (b)/(c) |
| c is negative | a < b | ac > bc and (a)/(c) > (b)/(c) |
| c is negative | a > b | ac < bc and (a)/(c) < (b)/(c) |

Why the symbol reverses: 2 < 5 is true. Multiply both sides by −1 the numbers become −2 and −5; on the number line −2 is to the right of −5, so −2 > −5. The order of the numbers is flipped.

#### Example: solve and graph 9x + 6 < 8x − 2

Solve 9x + 6 < 8x − 2. Graph the solution set.

1. Add −8x to both sides, so that the x terms are on one side. 9x + 6 + (−8x) < 8x + (−8x) − 2 ⟹ x + 6 < −2
2. Add −6 to both sides to leave x alone. x + 6 + (−6) < −2 + (−6) ⟹ x < −8
3. Graph it: an open circle at −8 (because the symbol is <) and a ray to the left.


![Number line from minus 13 to minus 7 with an open circle at minus 8 and a ray to the left.](images/unit-4-linear-and-quadratic-inequalities-fig04.svg)

*Figure 4.2: the solution set of x < − 8 . The circle shows that − 8 is not included.*


Any real number less than −8 is a solution.

**Check**

1. Check by substitution. Put x = −8 (the end point) in the original inequality: both sides equal −66, so the inequality is not true (the symbol is <, so equality is not allowed). Then put a number less than −8, say x = −9. 9(−9) + 6 = −75, 8(−9) − 2 = −74, −75 < −74 (true)

x < −8

> **Note**
> On the book's page 80 the check line reads
>
> 9x + 16 < 8x − 2
>
> ; it should be
>
> 9x + 6 < 8x − 2
>
> , the inequality being solved.
>

#### Example: solve and graph 6x − 7 ≥ 2x + 17

Solve 6x − 7 ≥ 2x + 17. Graph the solution.

1. Add 7 to both sides. 6x − 7 + 7 ≥ 2x + 17 + 7 ⟹ 6x ≥ 2x + 24
2. Subtract 2x from both sides. 6x − 2x ≥ 2x − 2x + 24 ⟹ 4x ≥ 24
3. Divide both sides by 4. A positive number does not change the symbol. x ≥ 6
4. Graph it: a closed circle at 6 (the symbol is ≥) and a ray to the right.


![Number line from 5 to 11 with a closed circle at 6 and a ray to the right.](images/unit-4-linear-and-quadratic-inequalities-fig05.svg)

*Figure 4.3: the solution set of x ≥ 6 .*


x ≥ 6

#### Example: decimal coefficients

Solve and graph the solution: 10.7x − 6 + 5.5x ≥ 3(5x − 3).

1. Collect the like terms on the left and remove the bracket on the right. 16.2x − 6 ≥ 15x − 9
2. Subtract 15x from both sides and add 6 to both sides. 16.2x − 15x ≥ −9 + 6
3. Simplify. 1.2x ≥ −3
4. Divide both sides by 1.2 (positive, so the symbol stays). x ≥ −2.5
5. Graph it: a closed circle at −2.5 and a ray to the right.


![Number line from minus 3 to 0 with a closed circle at minus 2.5 and a ray to the right.](images/unit-4-linear-and-quadratic-inequalities-fig06.svg)

*Figure 4.4: the solution set of x ≥ − 2.5 .*


x ≥ −2.5

### Check point: describe and correct the error

The book gives two solutions that contain a mistake. Find the error, then solve correctly.

#### Check point (a)

17 − 3x ≥ 56. The given working is −3x ≥ 39 ⇒ x ≥ −13.

1. The first step is right: subtract 17 from both sides. −3x ≥ 39
2. The error is in the last step. Dividing both sides by the **negative** number −3 must reverse the symbol, but the given working keeps ≥. x ≤ (39)/(−3) = −13
3. Check with x = −14 (which is ≤ −13): 17 − 3(−14) = 59 ≥ 56 is true. With x = 0 (which is not): 17 ≥ 56 is false.

x ≤ −13

#### Check point (b)

−4(2x − 3) < 28. The given working is −8x − 12 < 28, then −8x < −40, so x > 5.

1. The error is in the first line. Multiplying the bracket by −4 gives −4 ⋅ 2x = −8x and −4 ⋅ (−3) = +12, not −12. −4(2x − 3) = −8x + 12
2. Subtract 12 from both sides. −8x + 12 < 28 ⟹ −8x < 16
3. Divide by −8 and reverse the symbol. x > (16)/(−8) = −2
4. Check with x = 0: −4(−3) = 12 < 28 is true; with x = −3 (not in the answer): −4(−9) = 36 < 28 is false.

x > −2

#### Worked example: a taxi budget

A taxi charges Rs 50 plus Rs 20 for every kilometre. Ali can spend at most Rs 400. Write an inequality for the distance x km he can travel, solve it and graph the solution.

1. Cost = fixed charge + charge per km × distance. 'At most' means ≤. 50 + 20x ≤ 400
2. Subtract 50 from both sides. 20x ≤ 350
3. Divide by 20 (positive, so the symbol stays). x ≤ 17.5
4. A distance cannot be negative, so also x ≥ 0. Both conditions together give an interval. 0 ≤ x ≤ 17.5
5. Check: at x = 17.5 the cost is 50 + 350 = 400 (allowed); at x = 18 it is 50 + 360 = 410 > 400 (not allowed).


![Number line from 0 to 20 with closed circles at 0 and 17.5 and the segment between them marked.](images/unit-4-linear-and-quadratic-inequalities-fig07.svg)

*Figure 4.5: Ali can travel any distance from 0 to 17.5 km . Both end points are included.*


0 ≤ x ≤ 17.5

> **Common mistake**
> Forgetting to reverse the symbol when multiplying or dividing by a negative number is the commonest error:
>
> −3x ≥ 39
>
> gives
>
> x ≤ −13
>
> ,
>
> not
>
> x ≥ −13
>
> . A quick test: put one value from your answer back into the original inequality.
>

> **Remember**
> You have learnt: dividing or multiplying each side of an inequality by a positive number produces an equivalent inequality. Dividing or multiplying each side by a negative number and reversing the direction of the symbol also produces an equivalent inequality.
>

## Quadratic inequalities

Quadratic inequalities in one variable come from quadratic equations. The word 'quadratic' comes from the Latin *quadratum*, meaning square, and refers to the second degree. The general quadratic equation is ax^{2} + bx + c = 0. If the quadratic polynomial ax^{2} + bx + c is not equal to zero, it is either greater than zero or less than zero. These are **quadratic inequalities**:

> ax^{2} + bx + c > 0 or ax^{2} + bx + c < 0 (a = 0)
>

The symbols ≥ and ≤ are also used. The book explains them with a daily life example.

### A ball thrown upward

A ball is thrown upward with an initial velocity of 64 feet per second. The function h(t) = 64t − 16t^{2} gives its height after t seconds. During what time span is the ball in flight? It is in flight while its height is positive, so solve 64t − 16t^{2} > 0.

#### Example: the ball in flight

Solve 64t − 16t^{2} > 0 and state when the ball is in flight.

1. Write the left side in standard order. −16t^{2} + 64t > 0
2. Factor out −16t. −16t(t − 4) > 0
3. This says that the product of the two numbers −16t and t − 4 is positive. A product is positive if **both** numbers are positive or **both** are negative. Take the two cases.

| Case I: both positive | Case II: both negative |
| --- | --- |
| −16t > 0 and t − 4 > 0 | −16t < 0 and t − 4 < 0 |
| t < 0 and t > 4 | t > 0 and t < 4 |
| t < 0 and t > 4 at the same time is never true, so Case I gives no solution. | This means 0 < t and t < 4, that is 0 < t < 4. |

The solution set is {t : 0 < t < 4}. The ball is in flight between 0 and 4 seconds after it is thrown.


![Figure 4.6: the height $h(t)$ is positive (the curve is above the $t$-axis) exactly for $0<t<4$.](images/unit-4-linear-and-quadratic-inequalities-fig08.svg)

*Figure 4.6: the height h ( t ) is positive (the curve is above the t -axis) exactly for 0 < t < 4 .*


0 < t < 4

> **Tip**
> Product rules used here:
>
> ab > 0
>
> when
>
> a
>
> and
>
> b
>
> have the
>
> same
>
> sign (both positive or both negative);
>
> ab < 0
>
> when they have
>
> opposite
>
> signs. This is the idea behind every quadratic inequality.
>

## Solving quadratic inequalities by test points · Often examined

A second method uses **three test points**. First solve the related equation, then test one value from each region of the number line. The book's example is x^{2} − 4x − 12 > 0.

#### Example: x^{2} − 4x − 12 > 0

Solve x^{2} − 4x − 12 > 0.

1. Factor the quadratic: split −4x as −6x + 2x (product −12x^{2}, sum −4x). x^{2} − 6x + 2x − 12 > 0 ⟹ x(x − 6) + 2(x − 6) > 0 ⟹ (x − 6)(x + 2) > 0
2. Solve the related equation (x − 6)(x + 2) = 0. x − 6 = 0 or x + 2 = 0 ⟹ x = 6, x = −2
3. These solutions are called **critical points**. The points −2 and 6 separate the number line into three regions: x < −2, −2 < x < 6 and x > 6.


![Number line from minus 4 to 7 with the critical points minus 2 and 6 marked.](images/unit-4-linear-and-quadratic-inequalities-fig09.svg)

*Figure 4.7: the critical points − 2 and 6 split the number line into three regions.*


1. Choose one value from each region and substitute it in (x − 6)(x + 2). Record the results in a table.

| Part of the x-axis | Test point x | ( x − 6 ) ( x + 2 ) | Is ( x − 6 ) ( x + 2 ) > 0 ? |
| --- | --- | --- | --- |
| x < −2 | −3 | (−3 − 6)(−3 + 2) = 9 | Yes |
| −2 < x < 6 | 0 | (0 − 6)(0 + 2) = −12 | No |
| x > 6 | 8 | (8 − 6)(8 + 2) = 20 | Yes |

The regions where the inequality is true belong to the solution set. The end points −2 and 6 are not included because the symbol is > (at these points the product is exactly 0). The solution set is {x : x < −2 or x > 6}.


![Number line with open circles at minus 2 and 6, rays to the left of minus 2 and to the right of 6.](images/unit-4-linear-and-quadratic-inequalities-fig10.svg)

*Figure 4.8: the solution set of ( x − 6 ) ( x + 2 ) > 0 is x < − 2 or x > 6 .*


x < −2 or x > 6

> **Note**
> In the table on the book's page 82 the middle region is printed '
>
> 2 < x < 6
>
> '; it should be
>
> −2 < x < 6
>
> .
>

#### Example: x^{2} + 6x − 27 ≤ 0

Find the solution set of x^{2} + 6x − 27 ≤ 0.

1. Factor: split 6x as 9x − 3x (product −27x^{2}, sum 6x). x^{2} + 9x − 3x − 27 ≤ 0 ⟹ x(x + 9) − 3(x + 9) ≤ 0 ⟹ (x + 9)(x − 3) ≤ 0
2. Solve the equation (x − 3)(x + 9) = 0 to get the critical points. x − 3 = 0 or x + 9 = 0 ⟹ x = 3, x = −9
3. The points 3 and −9 separate the number line into three parts. Test one point in each.

| Part of the x-axis | Test point x | ( x − 3 ) ( x + 9 ) | Is ( x − 3 ) ( x + 9 ) ≤ 0 ? |
| --- | --- | --- | --- |
| x > 3 | 4 | (4 − 3)(4 + 9) = 13 | No |
| −9 < x < 3 | 0 | (0 − 3)(0 + 9) = −27 | Yes |
| x < −9 | −10 | (−10 − 3) (−10 + 9) = 13 | No |

> **Note**
> In the book's table the outer parts are printed '
>
> x ≥ 3
>
> ' and '
>
> x ≤ 9
>
> ' (they should be
>
> x > 3
>
> and
>
> x < −9
>
> ) and the last product is printed as
>
> 12
>
> (it is
>
> (−13)(−1) = 13
>
> ). The corrected rows are shown above.
>

Only the middle region makes the inequality true. The symbol is ≤, so the critical points themselves (where the product is 0) are included. The solution set is {x : −9 ≤ x ≤ 3}.


![Number line with closed circles at minus 9 and 3 and the segment between them marked.](images/unit-4-linear-and-quadratic-inequalities-fig11.svg)

*Figure 4.9: the solution set of ( x − 3 ) ( x + 9 ) ≤ 0 is − 9 ≤ x ≤ 3 , with both end points included.*


−9 ≤ x ≤ 3

### The method in short

1. Move everything to one side so that the other side is 0 , and factor the quadratic.
2. Solve the related equation. Its roots are the critical points.
3. The critical points divide the number line into three regions. Test one point from each region.
4. Keep the regions where the inequality is true. Include the critical points only when the symbol is ≤ or ≥ .
5. Write the solution set and graph it.

> **Tip**
> The shape of the answer depends on the symbol and the sign of the middle region: for a quadratic with positive
>
> x^{2}
>
> coefficient, '
>
> > 0
>
> ' gives the two outer regions ('or') and '
>
> < 0
>
> ' gives the middle region ('between'). A quick check is to picture the upward parabola crossing the
>
> x
>
> -axis at the critical points.
>

#### Worked example: a negative coefficient of x^{2}

Solve −x^{2} + 2x + 8 > 0 and show the solution on the graph of y = −x^{2} + 2x + 8.

1. Factor −x^{2} + 2x + 8 by taking out −1 first. −x^{2} + 2x + 8 = −(x^{2} − 2x − 8) = −(x − 4)(x + 2)
2. Critical points: where the quadratic is 0. (x − 4)(x + 2) = 0 ⟹ x = 4, x = −2
3. Test one point in each region, using the original expression −x^{2} + 2x + 8 so that the sign of the coefficient is included.

| Part of the x-axis | Test point x | − x 2 + 2 x + 8 | Is it > 0 ? |
| --- | --- | --- | --- |
| x < −2 | −3 | −9 − 6 + 8 = −7 | No |
| −2 < x < 4 | 0 | 8 | Yes |
| x > 4 | 5 | −25 + 10 + 8 = −7 | No |

The symbol is >, so −2 and 4 are not included. The solution set is {x : −2 < x < 4}. This parabola opens downwards, so it is above the x-axis between its roots.


![Figure 4.10: the curve is above the $x$-axis for $-2<x<4$, which is the solution of $-x^{2}+2x+8>0$.](images/unit-4-linear-and-quadratic-inequalities-fig12.svg)

*Figure 4.10: the curve is above the x -axis for − 2 < x < 4 , which is the solution of − x 2 + 2 x + 8 > 0 .*


1. Check: x = 1 gives −1 + 2 + 8 = 9 > 0 (true); x = −2 gives −4 − 4 + 8 = 0, not greater than 0 (so excluded).

−2 < x < 4

#### Worked example: find the mistake

A student solves (x − 2)(x + 5) > 0 like this: 'a product is positive when both factors are positive, so x − 2 > 0 and x + 5 > 0, which gives x > 2.' Find the mistake and give the correct solution.

1. The mistake: a product is positive when both factors are positive **or both are negative**. The student used only Case I, so the second part of the answer is lost.
2. Case I (both positive): x − 2 > 0 and x + 5 > 0 give x > 2 and x > −5, so x > 2. x > 2
3. Case II (both negative): x − 2 < 0 and x + 5 < 0 give x < 2 and x < −5, so x < −5. x < −5
4. Combine the two cases with 'or'. Check with test points: x = −6 gives (−8)(−1) = 8 > 0; x = 0 gives −10 (not > 0); x = 3 gives (1)(8) = 8 > 0. x < −5 or x > 2


![Number line with open circles at minus 5 and 2, rays to the left of minus 5 and to the right of 2.](images/unit-4-linear-and-quadratic-inequalities-fig13.svg)

*Figure 4.11: the correct solution has two parts. The student's answer x > 2 is only the right-hand ray.*


x < −5 or x > 2

> **Common mistake**
> Do not say 'the product is positive, so both factors are positive'. Also do not solve
>
> x^{2} > 9
>
> as
>
> x > 3
>
> only: it is
>
> x < −3
>
> or
>
> x > 3
>
> (the product
>
> (x − 3)(x + 3)
>
> is positive in both outer regions).
>

> **In the exam**
> Exercise 4.1 questions 11 to 16 are all of this kind. In question 15,
>
> x^{2} + 8x + 16 = (x + 4)^{2} ≥ 0
>
> is true for every real
>
> x
>
> (the repeated critical point is
>
> −4
>
> ). In question 16,
>
> 9x^{2} − 6x + 1 = (3x − 1)^{2} ≤ 0
>
> is true only at
>
> x = (1)/(3)
>
> , because a square is never negative.
>

## Linear inequalities in two variables · Often examined

Mr. Waleed wants to rent a car for a business trip. A rental company advertises a rate of Rs $9000$ plus Rs $60$ per km. To compare it with other companies, he first finds the equation that relates the distance $x$ (in km) to the total cost $y$ (in rupees).

- The initial cost is Rs 9000 . This is the cost at 0 km, so it is the ** y -intercept** of the graph.
- The slope is the rate of change of the total cost, Rs 60 per km.
- So the equation of the line is y=60x+9000 .

> y=60x+9000
>

**Four points of the line y=60x+9000 , for example 60(20)+9000=10200 .**

| km (x) | Cost (y) |
| --- | --- |
| $0$ | $9000$ |
| $20$ | $10200$ |
| $40$ | $11400$ |
| $100$ | $15000$ |

![Figure 4.12: the graph of $y=60x+9000$ through $(0,9000)$, $(20,10200)$, $(40,11400)$ and $(100,15000)$.](../../images-shared/chart/689b2edca9af15ee.png)

*Figure 4.12: the graph of $y=60x+9000$ through $(0,9000)$, $(20,10200)$, $(40,11400)$ and $(100,15000)$.*

The line $y=60x+9000$ separates the coordinate plane into two regions. It is called the **boundary** of the regions. To graph an inequality, first graph the boundary and then decide which region to shade.

#### The region above the boundary: y > 60x + 9000

The graph of $y>60x+9000$ contains the points located **above** the boundary. In that region the value of the dependent variable $y$ is greater than the value of $60x+9000$, so the graph shows rental costs that are greater than those of company A. For example, company B charges Rs $14000$ for $50$ km. The point $(50,14000)$ lies above the boundary, because $60(50)+9000=12000<14000$.

![Figure 4.13: the region $y>60x+9000$ (shaded). The point $B(50,14000)$ lies in it.](../../images-shared/chart/c08ba37d90b15a8d.png)

*Figure 4.13: the region $y>60x+9000$ (shaded). The point $B(50,14000)$ lies in it.*

#### The region below the boundary: y < 60x + 9000

The points located **below** the boundary satisfy $y<60x+9000$. Here the value of $y$ is less than the value of $60x+9000$, so the graph shows rental costs that are less than those of company A. For example, company C charges Rs $14000$ for $100$ km. The point $(100,14000)$ lies below the boundary, because $60(100)+9000=15000>14000$.

![Figure 4.14: the region $y<60x+9000$ (shaded). The point $C(100,14000)$ lies in it.](../../images-shared/chart/8f393ef686b6fc9e.png)

*Figure 4.14: the region $y<60x+9000$ (shaded). The point $C(100,14000)$ lies in it.*

> **Note**
> The book's text on page 85 says that the graph of '
>
> y>60x+9000
>
> ' contains the points below the boundary. The points below the boundary satisfy
>
> y<60x+9000
>
> ; the book's meaning is the one shown above.
>

### Drawing the boundary and choosing the region

- When graphing an inequality, the boundary you draw may be solid or dashed .
- If the inequality uses \leq or \geq , which include equality, the boundary is solid . Otherwise ( < or > ) it is dashed .
- After graphing the boundary, you must decide which region to shade. Test a point on one side of the line. If the ordered pair satisfies the inequality, that region contains the solutions. If it does not, the other region is the solution.

> **Remember**
> Key fact.
>
> A linear inequality in two variables, such as
>
> x-3y<6
>
> , is the result of replacing the '
>
> =
>
> ' sign in a linear equation with
>
> <
>
> ,
>
> \leq
>
> ,
>
> >
>
> or
>
> \geq
>
> . A solution of an inequality in two variables
>
> x
>
> and
>
> y
>
> is an ordered pair
>
> (x,y)
>
> that produces a true statement when the values of
>
> x
>
> and
>
> y
>
> are substituted into the inequality.
>

#### Example: which ordered pair is not a solution?

Which ordered pair is not a solution of $x-3y\leq6$? (a) $(0,0)$ (b) $(6,-1)$ (c) $(10,3)$ (d) $(-1,2)$.

1. Substitute each pair for $x$ and $y$. Test $(0,0)$. $0-3(0)=0\leq6\ \text{(true)}$
2. Test $(6,-1)$. $6-3(-1)=9\leq6\ \text{(false)}$
3. Test $(10,3)$. $10-3(3)=1\leq6\ \text{(true)}$
4. Test $(-1,2)$. $-1-3(2)=-7\leq6\ \text{(true)}$
5. Only $(6,-1)$ makes the inequality false.

(6,-1)\ \text{is not a solution}

### Feasible region: rules for drawing

**Inequalities represent regions graphically. These are the rules for drawing the feasible region.**

| Symbol | Boundary line | Region (for y in terms of x ) |
| --- | --- | --- |
| $>$ or $<$ | dashed line (points on the line are not solutions) | $y>mx+c$: above the line; $y<mx+c$: below the line |
| $\geq$ or $\leq$ | solid line (points on the line are solutions) | $y\geq mx+c$: on and above; $y\leq mx+c$: on and below |

## Graphing linear inequalities in two variables · Often examined

To graph a linear inequality in two variables, follow three steps.

1. Step I. Graph the boundary line (replace the inequality symbol by ' = '). Use a dashed line for < or > and a solid line for \leq or \geq .
2. Step II. Test a point not on the line, preferably (0,0) , in the inequality.
3. Step III. Shade the half plane that contains the test point if the statement is true; otherwise shade the other half plane.

#### Example: graph $y>5x-4$

Graph the inequality $y>5x-4$.

1. Step I: graph $y=5x-4$. The inequality is $>$, so use a dashed line. Two points: $(0,-4)$ and $(1,1)$. $y=5x-4$
2. Step II: test $(0,0)$ in $y>5x-4$. $0>5(0)-4\;\Longrightarrow\;0>-4\ \text{(true)}$
3. Step III: shade the half plane that contains $(0,0)$, because $(0,0)$ is a solution.

![Figure 4.15: the region $y>5x-4$ lies above the dashed line and contains the test point $(0,0)$.](../../images-shared/chart/22e4f62b60fbb074.png)

*Figure 4.15: the region $y>5x-4$ lies above the dashed line and contains the test point $(0,0)$.*

#### Example: graph $x+2y\leq0$

Graph the inequality $x+2y\leq0$.

1. Step I: graph $x+2y=0$, that is $y=-\tfrac12x$. The inequality is $\leq$, so use a solid line. Two points: $(0,0)$ and $(2,-1)$. $x+2y=0$
2. Step II: the line passes through $(0,0)$, so $(0,0)$ cannot be used as a test point. Test $(1,0)$. $1+2(0)\leq0\;\Longrightarrow\;1\leq0\ \text{(false)}$
3. Step III: shade the half plane that does **not** contain $(1,0)$, because $(1,0)$ is not a solution.

![Figure 4.16: the region $x+2y\leq0$ lies on and below the solid line. The test point $(1,0)$ is outside it.](../../images-shared/chart/f86c7c017483634b.png)

*Figure 4.16: the region $x+2y\leq0$ lies on and below the solid line. The test point $(1,0)$ is outside it.*

#### Example: graph $y\geq-2$

Graph the inequality $y\geq-2$.

1. Step I: graph $y=-2$, a horizontal line. The inequality is $\geq$, so use a solid line. $y=-2$
2. Step II: test $(0,0)$ in $y\geq-2$. $0\geq-2\ \text{(true)}$
3. Step III: shade the half plane that contains $(0,0)$, that is the region above the line.

![Figure 4.17: the region $y\geq-2$ is the half plane on and above the horizontal line $y=-2$.](../../images-shared/chart/83262a305ca3102c.png)

*Figure 4.17: the region $y\geq-2$ is the half plane on and above the horizontal line $y=-2$.*

#### Example: graph $x<-1$

Graph the inequality $x<-1$.

1. Step I: graph $x=-1$, a vertical line. The inequality is $<$, so use a **dashed** line (the book's text says 'solid'; for $<$ the line is dashed, as its figure shows). $x=-1$
2. Step II: test $(0,0)$ in $x<-1$. $0<-1\ \text{(false)}$
3. Step III: shade the half plane that does **not** contain $(0,0)$, that is the region to the left of the line.

![Figure 4.18: the region $x<-1$ lies to the left of the dashed vertical line $x=-1$.](../../images-shared/chart/9d70f0b5d051cead.png)

*Figure 4.18: the region $x<-1$ lies to the left of the dashed vertical line $x=-1$.*

> **Remember**
> For an inequality with only
>
> x
>
> (such as
>
> x<-1
>
> ) the boundary line is vertical; for an inequality with only
>
> y
>
> (such as
>
> y\geq-2
>
> ) it is horizontal. If the inequality has only the variable
>
> x
>
> , substitute the
>
> x
>
> -coordinate of the test point into it; if it has only
>
> y
>
> , substitute the
>
> y
>
> -coordinate.
>

> **Tip**
> Never use a point that lies
>
> on
>
> the boundary as the test point. For
>
> x+y>0
>
> the origin lies on the line
>
> x+y=0
>
> , so
>
> (0,0)
>
> cannot be used: it gives
>
> 0>0
>
> , which is false whichever side is correct. Choose any point off the line, such as
>
> (1,0)
>
> .
>

#### Worked example: graph $3x-2y>6$

Graph the inequality $3x-2y>6$ and check one point of the shaded region.

1. Step I: the boundary is $3x-2y=6$. Find the intercepts: put $y=0$ to get $x=2$, and put $x=0$ to get $y=-3$. The symbol is $>$, so draw a dashed line through $(2,0)$ and $(0,-3)$. $3x-2y=6$
2. Step II: test $(0,0)$. $3(0)-2(0)=0>6\ \text{(false)}$
3. Step III: $(0,0)$ is not a solution, so shade the half plane that does **not** contain the origin: the region below and to the right of the line.
4. Check a point in the shaded region, say $(4,0)$: $3(4)-0=12>6$ is true. The point $(0,0)$ in the other region gave false.

![Figure 4.19: the region $3x-2y>6$ lies below the dashed line. The origin is not in it; $(4,0)$ is.](../../images-shared/chart/75e3e23bc50093dc.png)

*Figure 4.19: the region $3x-2y>6$ lies below the dashed line. The origin is not in it; $(4,0)$ is.*

## Absolute value

Suppose you and your friend live on the same street as your school, but on opposite sides of it, each $6$ km away. Do you travel the same distance each day? Place the school at the origin of a number line. Your home is at $6$ and your friend's home is at $-6$. The numbers $-6$ and $6$ are different, but they have the same distance from $0$. You and your friend travel the same distance in different directions.


![Number line from minus 6 to 6 with brackets showing 6 units on each side of zero.](images/unit-4-linear-and-quadratic-inequalities-fig14.svg)

*Figure 4.20: -6 and 6 are both 6 units from 0 , so they have the same absolute value.*


Then $-6$ and $6$ have the same absolute value. The **absolute value** of a number is the number of units it is from $0$ on the number line. The symbol $|x|$ stands for the absolute value of $x$. So $|6|=6$ and $|-6|=6$.

- **Absolute value** — For any real number $x$: if $x\geq0$ then $|x|=x$; if $x<0$ then $|x|=-x$.

> |x|=\begin{cases}x & \text{when } x\geq0\\ -x & \text{when } x<0\end{cases}
>

In words: the absolute value of a non-negative number is the number itself, and the absolute value of a negative number is the opposite of the number. Since distance is never negative, the absolute value of a number is its distance from zero on the number line.

> **Note**
> The book prints the second condition as '
>
> x>0
>
> '. The rule
>
> |x|=-x
>
> is for negative numbers,
>
> x<0
>
> .
>

> **Remember**
> Key fact.
>
> The absolute value of a number is always positive or zero:
>
> |x|\geq0
>
> .
>

#### Example: absolute value of 7 and $-11$

Find the absolute value of $7$ and of $-11$.

1. $7$ is positive, so it is its own absolute value. $|7|=7$
2. $-11$ is negative, so its absolute value is its opposite. $|-11|=-(-11)=11$

|7|=7,\quad|-11|=11

#### Example: absolute value of an expression

Find the absolute value of $x-5$.

The value of $x-5$ may be positive, zero or negative, so list the possible cases.

1. If $x$ is $5$ or greater, then $x-5\geq0$, so the absolute value is the expression itself. $|x-5|=x-5$
2. If $x$ is less than $5$, then $x-5<0$, so the absolute value is the opposite of the expression. $|x-5|=-(x-5)=5-x$

|x-5|=\begin{cases}x-5 & x\geq5\\ 5-x & x<5\end{cases}

## Equations with absolute value · Often examined

An **absolute value equation** contains the variable inside the absolute value sign. Because $|A|$ is the distance of $A$ from $0$, the equation $|A|=k$ (with $k>0$) says that $A$ is $k$ units from $0$: either $A=k$ or $A=-k$. If $k<0$ there is no solution, since an absolute value is never negative.

> |A|=k\ (k>0)\;\Longleftrightarrow\;A=k\ \text{or}\ A=-k
>

#### Example: solve the absolute value equations

Find the solution set: (a) $|2x+5|=11$, (b) $|3-2x|=-5$, (c) $|2x-3|=|x+6|$, (d) $2|x+3|+2=16$.

#### (a)

1. Split into the two cases $2x+5=11$ and $2x+5=-11$. $2x+5=11\ \text{or}\ 2x+5=-11$
2. Solve each. $2x=6\Rightarrow x=3\qquad 2x=-16\Rightarrow x=-8$
3. Check: $|2(3)+5|=11$ and $|2(-8)+5|=|-11|=11$. $\text{S.S}=\{3,-8\}$

#### (b)

1. An absolute value is always non-negative, but the right side is $-5$. $|3-2x|=-5$
2. So the equation has no solution. $\text{S.S}=\phi$

#### (c)

1. Two numbers have equal absolute values when they are equal or opposite. $2x-3=x+6\ \text{or}\ 2x-3=-(x+6)$
2. First case. $2x-x=6+3\Rightarrow x=9$
3. Second case: $2x-3=-x-6$. $2x+x=-6+3\Rightarrow 3x=-3\Rightarrow x=-1$
4. Check: $x=9$ gives $|15|=|15|$; $x=-1$ gives $|-5|=|5|$. $\text{S.S}=\{-1,9\}$

#### (d)

1. Isolate the absolute value: subtract $2$, then divide by $2$. $2|x+3|=14\Rightarrow|x+3|=7$
2. Split into two cases. $x+3=7\ \text{or}\ x+3=-7$
3. Solve each. $x=4\qquad x=-10$
4. Check: $2|7|+2=16$ and $2|-7|+2=16$. $\text{S.S}=\{4,-10\}$

#### Example: the sugar machine

A machine fills boxes with $14\,\mathrm{kg}$ of sugar. Another machine weighs the boxes. A box more than $0.3\,\mathrm{kg}$ above or below the desired weight is rejected. What are the weights of the heaviest and the lightest box that will pass?

1. Let $w$ be the weight of a box. The limit is a difference of $0.3$ from $14$ in either direction. $|w-14|=0.3$
2. Split into two cases. $w-14=0.3\ \text{or}\ w-14=-0.3$
3. Solve. $w=14.3\qquad w=13.7$

The heaviest box that will pass is $14.3\,\mathrm{kg}$ and the lightest is $13.7\,\mathrm{kg}$.

14.3\,\mathrm{kg}\ \text{and}\ 13.7\,\mathrm{kg}

> **Tip**
> When the right side of the equation contains
>
> x
>
> (for example
>
> |x-3|=2x
>
> ), always substitute each answer back into the original equation. A value that makes the right side negative cannot be a solution.
>

## Inequalities with absolute value · Often examined

The absolute value of a number is its distance from $0$ on the number line. This idea solves inequalities with absolute value.

#### Example: solve $|x|<5$

Solve $|x|<5$.

$|x|<5$ means that the distance between $x$ and $0$ is less than $5$ units. The solutions are the values of $x$ that are less than $5$ units from $0$: all numbers between $-5$ and $5$.


![Number line with open circles at minus 5 and 5 and the segment between them marked.](images/unit-4-linear-and-quadratic-inequalities-fig15.svg)

*Figure 4.21: |x|<5 means -5<x<5 .*


The solution set is $\{x:-5<x<5\}$.

-5<x<5

#### Example: solve $|x|\geq3$

Solve $|x|\geq3$. Graph the solution.

The solutions of $|x|\geq3$ are the numbers whose distance from $0$ is greater than or equal to $3$. These are the numbers with $x\leq-3$ or $x\geq3$.


![Number line with closed circles at minus 3 and 3, rays pointing outwards.](images/unit-4-linear-and-quadratic-inequalities-fig16.svg)

*Figure 4.22: |x|\geq3 means x\leq-3 or x\geq3 .*


The solution set is $\{x:x\leq-3\ \text{or}\ x\geq3\}$.

x\leq-3\ \text{or}\ x\geq3

> **Remember**
> Key fact.
>
> |x|\leq a
>
> implies
>
> -a\leq x\leq a
>
> (one connected piece, 'and').
>
> |x|\geq a
>
> implies
>
> x\leq-a
>
> or
>
> x\geq a
>
> (two pieces, 'or'). The same holds with
>
> <
>
> and
>
> >
>
> , using open circles. The rules are used with
>
> x
>
> replaced by any expression, such as
>
> 2x-7
>
> .
>

**The four forms (with a>0 ).**

| Inequality | Equivalent form | Graph |
| --- | --- | --- |
| $\|x\|<a$ | $-a<x<a$ | segment between $-a$ and $a$ |
| $\|x\|\leq a$ | $-a\leq x\leq a$ | segment with closed ends |
| $\|x\|>a$ | $x<-a$ or $x>a$ | two rays pointing away from $0$ |
| $\|x\|\geq a$ | $x\leq-a$ or $x\geq a$ | two rays with closed ends |

#### Example: solve and graph (a) $|2x-7|\geq11$ and (b) $|3x-2|<4$

Solve and graph the solution: (a) $|2x-7|\geq11$, (b) $|3x-2|<4$.

#### (a)

1. Apply $|x|\geq a:\ x\geq a$ or $x\leq-a$ with the expression $2x-7$. $2x-7\geq11\ \text{or}\ 2x-7\leq-11$
2. Add $7$ to both sides of each. $2x\geq18\ \text{or}\ 2x\leq-4$
3. Divide by $2$. $x\geq9\ \text{or}\ x\leq-2$


![Number line with closed circles at minus 2 and 9, rays pointing outwards.](images/unit-4-linear-and-quadratic-inequalities-fig17.svg)

*Figure 4.23: the solution set of |2x-7|\geq11 .*


Solution set $=\{x:x\geq9\ \text{or}\ x\leq-2\}$.

#### (b)

1. Apply $|x|<a:\ -a<x<a$ with the expression $3x-2$. $-4<3x-2<4$
2. Add $2$ to every part. $-2<3x<6$
3. Divide every part by $3$. $-\dfrac23<x<2$


![Number line with open circles at minus two thirds and 2 and the segment between them marked.](images/unit-4-linear-and-quadratic-inequalities-fig18.svg)

*Figure 4.24: the solution set of |3x-2|<4 is -\tfrac23<x<2 .*


Solution set $=\left\{x:-\dfrac23<x<2\right\}$.

\text{(a) } x\leq-2\ \text{or}\ x\geq9;\quad\text{(b) } -\dfrac23<x<2

#### Example: $|-4x-5|+3<9$

Solve $|-4x-5|+3<9$. Graph the solution.

1. Isolate the absolute value by subtracting $3$. $|-4x-5|<6$
2. Apply $|x|<a:\ -a<x<a$. $-6<-4x-5<6$
3. Add $5$ to every part. $-1<-4x<11$
4. Divide every part by $-4$. The symbols reverse and the order of the parts reverses with them. $\dfrac14>x>-\dfrac{11}{4}$
5. Write it in the usual order. $-\dfrac{11}{4}<x<\dfrac14$
6. Check: $x=0$ gives $|-5|+3=8<9$ (true); $x=-3$ gives $|7|+3=10<9$ (false, and $-3<-\tfrac{11}{4}$ is outside).


![Number line with open circles at minus 11 over 4 and 1 over 4 and the segment between them marked.](images/unit-4-linear-and-quadratic-inequalities-fig19.svg)

*Figure 4.25: the solution set of |-4x-5|+3<9 is -\tfrac{11}{4}<x<\tfrac14 .*


-\dfrac{11}{4}<x<\dfrac14

#### Example: calculator prices

You are buying a calculator and find $10$ models. The prices (in Rs) are $980,\ 570,\ 470,\ 820,\ 560,\ 770,\ 580,\ 390,\ 690,\ 550$. (a) Find the mean price. (b) You will pay the mean price with an absolute deviation of at most Rs $100$. How many prices meet this condition?

#### (a)

1. Add the prices and divide by the number of prices. $\text{mean}=\dfrac{980+570+470+820+560+770+580+390+690+550}{10}=\dfrac{6380}{10}=638$

#### (b)

1. An absolute deviation of at most Rs $100$ from the mean $638$ is given by this inequality. $|x-638|\leq100$
2. Apply $|x|\leq a:\ -a\leq x\leq a$. $-100\leq x-638\leq100$
3. Add $638$ to every part. $538\leq x\leq738$
4. Which prices lie from $538$ to $738$? They are $570$, $560$, $580$, $690$ and $550$.

The price must be at least Rs $538$ and at most Rs $738$. Five prices meet the condition.

\text{(a) Rs }638;\quad\text{(b) five prices}

> **Note**
> The book's list of prices shows Rs
>
> 680
>
> for the ninth model, but its working (and its answer: Rs
>
> 638
>
> and Rs
>
> 690
>
> ) uses Rs
>
> 690
>
> . These notes use Rs
>
> 690
>
> throughout.
>

#### Worked example: the freezer

A freezer is set to $-18^\circ\mathrm{C}$. It passes the inspection if its temperature $t$ differs from $-18^\circ\mathrm{C}$ by at most $2^\circ\mathrm{C}$. Write an absolute value inequality, solve it and graph the solution. Does a reading of $-15.5^\circ\mathrm{C}$ pass? Does $-19^\circ\mathrm{C}$?

1. The difference between $t$ and $-18$ is $t-(-18)=t+18$. 'At most $2$' means $\leq2$. $|t+18|\leq2$
2. Apply $|x|\leq a:\ -a\leq x\leq a$. $-2\leq t+18\leq2$
3. Subtract $18$ from every part. $-20\leq t\leq-16$
4. Check the readings. $-15.5$ is greater than $-16$, so it fails: $|-15.5+18|=2.5>2$. $-19$ lies between $-20$ and $-16$, so it passes: $|-19+18|=1\leq2$.


![Number line from minus 22 to minus 14 with closed circles at minus 20 and minus 16 and the segment between them marked.](images/unit-4-linear-and-quadratic-inequalities-fig20.svg)

*Figure 4.26: the passing temperatures are -20\leq t\leq-16 (in ^\circ\mathrm{C} ).*


-20\leq t\leq-16;\ -15.5\ \text{fails},\ -19\ \text{passes}

> **Common mistake**
> Do not solve
>
> |x-2|>3
>
> as
>
> -3<x-2<3
>
> . The 'between' form belongs to
>
> <
>
> and
>
> \leq
>
> . For
>
> >
>
> and
>
> \geq
>
> the answer is two pieces:
>
> x-2>3
>
> or
>
> x-2<-3
>
> , that is
>
> x>5
>
> or
>
> x<-1
>
> .
>

## Systems of linear inequalities · Often examined

A **system of linear inequalities** in two variables (or simply a system of inequalities) consists of two or more linear inequalities in the same variables. For example, system A:

> \left.\begin{aligned}x-y&>9&&\text{(Inequality I)}\\ 2x+y&<9&&\text{(Inequality II)}\end{aligned}\right\}\ \text{A}
>

A **solution of a system** of linear inequalities is an ordered pair that is a solution of **each** inequality in the system. For example, $(7,-6)$ is a solution of system A:

> 7-(-6)=13>9\ \text{(true)},\qquad 2(7)+(-6)=8<9\ \text{(true)}
>

The **graph of a system** of linear inequalities is the graph of all solutions of the system.

> **Remember**
> Key fact.
>
> To graph a system: (1) graph each inequality in the Cartesian plane; (2) find the intersection of the half planes; (3) the graph of the system is that intersection.
>

#### Example: graph $x+y>-2$ and $3x-y\geq-6$

Graph the system of inequalities $x+y>-2$, $\ 3x-y\geq-6$.

1. Step I: graph both inequalities in the same coordinate plane. The boundary $x+y=-2$ is dashed (symbol $>$) through $(-2,0)$ and $(0,-2)$. The boundary $3x-y=-6$ is solid (symbol $\geq$) through $(-2,0)$ and $(0,6)$.
2. Step II: find the solution of each inequality, preferably using $(0,0)$ as the test point. For $x+y>-2$: $0>-2$ is true, so shade the side containing the origin. For $3x-y\geq-6$: $0\geq-6$ is true, so again the side containing the origin.
3. Step III: the graph of the system is the intersection of the two half planes (the doubly shaded part).
4. Check a point of the region, such as $(0,1)$. Put $x=0$, $y=1$ in each inequality. $\text{I: }0+1=1>-2\ \text{(true)}\qquad\text{II: }3(0)-1=-1\geq-6\ \text{(true)}$

![Figure 4.27: the shaded region is the intersection of $x+y>-2$ (above the dashed line) and $3x-y\geq-6$ (on and below the solid line, to the right of it). The point $(0,1)$ lies in it.](../../images-shared/chart/cc30df44915774e4.png)

*Figure 4.27: the shaded region is the intersection of $x+y>-2$ (above the dashed line) and $3x-y\geq-6$ (on and below the solid line, to the right of it). The point $(0,1)$ lies in it.*

#### Example: graph $x+y\leq4$ and $x-y<4$

Graph the system $x+y\leq4$, $\ x-y<4$.

1. Graph $x+y\leq4$: draw $x+y=4$ with a solid line through $(4,0)$ and $(0,4)$. Test $(0,0)$: $0\leq4$ is true, so shade the side containing the origin.
2. Graph $x-y<4$: draw $x-y=4$ with a dashed line through $(4,0)$ and $(0,-4)$. Test $(0,0)$: $0<4$ is true, so again shade the side containing the origin.
3. The solution of the system is the region shaded in both inequalities. Both boundary lines meet at $(4,0)$; the solution region is to the left of that point.

![Figure 4.28: the solution region of $x+y\leq4$ and $x-y<4$ lies to the left of the two lines. $(0,0)$ is in it.](../../images-shared/chart/409e104aca734346.png)

*Figure 4.28: the solution region of $x+y\leq4$ and $x-y<4$ lies to the left of the two lines. $(0,0)$ is in it.*

#### Example: graph $x\geq-2$ and $x\leq2$

Graph the system $x\geq-2$, $\ x\leq2$.

1. Graph both inequalities in the same coordinate system. $x=-2$ is a vertical solid line and the region of $x\geq-2$ is to the **right** of it. $x=2$ is a vertical solid line and the region of $x\leq2$ is to the **left** of it.
2. The intersection is the vertical strip between the two lines, including the lines. $-2\leq x\leq2$

![Figure 4.29: the solution of $-2\leq x\leq2$ is the strip between the two vertical lines.](../../images-shared/chart/3ac65466a2276074.png)

*Figure 4.29: the solution of $-2\leq x\leq2$ is the strip between the two vertical lines.*

> **Note**
> In the book's working for this example the first line is written '
>
> y=-2
>
> (the region is above the line)'. The first inequality is
>
> x\geq-2
>
> , so its boundary is
>
> x=-2
>
> and its region is to the right of the line.
>

#### Worked example: a triangular region

Graph the system $x+y\leq5$, $\ x-y\geq-1$, $\ y\geq0$. Find the corner points of the region and check one point inside it.

1. Boundaries (all solid, because every symbol is $\leq$ or $\geq$): $x+y=5$ through $(5,0)$ and $(0,5)$; $x-y=-1$ through $(-1,0)$ and $(0,1)$; $y=0$ is the $x$-axis.
2. The origin lies on the line $y=0$, so it cannot be the test point. Use $(2,1)$ as the test point (it is on none of the three lines). $x+y=3\leq5$ true; $x-y=1\geq-1$ true; $y=1\geq0$ true. So the solution region contains $(2,1)$.
3. The corner points are where two boundaries meet. $x+y=5$ with $y=0$ gives $(5,0)$. $x-y=-1$ with $y=0$ gives $(-1,0)$. For the third, add $x+y=5$ and $x-y=-1$. $2x=4\Rightarrow x=2,\quad y=3$
4. So the region is the triangle with corners $(-1,0)$, $(5,0)$ and $(2,3)$. Check a point outside, $(0,4)$: $0-4=-4\geq-1$ is false, so it is not in the region.

![Figure 4.30: the solution region is the triangle with corners $(-1,0)$, $(5,0)$ and $(2,3)$.](../../images-shared/chart/141e0d531b4fb760.png)

*Figure 4.30: the solution region is the triangle with corners $(-1,0)$, $(5,0)$ and $(2,3)$.*

\text{triangle with corners }(-1,0),\ (5,0),\ (2,3)

> **Remember**
> You have learnt: a solution of a system of linear inequalities is an ordered pair that is a solution of each inequality in the system. The graph of the system is the graph of all solutions of the system.
>

> **In the exam**
> Exercise 4.4 question 4 asks whether
>
> x-y>5
>
> and
>
> x-y<1
>
> have a common solution: the two half planes are on opposite sides of parallel lines and do not overlap, so the system has no solution.
>

## Formula sheet

**Trichotomy property**

$$ a<b,\quad a=b\quad\text{or}\quad a>b $$
Exactly one of the three is true for real numbers $a$ and $b$.

**Addition and subtraction property**

$$ a<b\Rightarrow a\pm c<b\pm c $$
$a$, $b$, $c$ real numbers; the symbol is unchanged. The same holds for $>$.

**Multiplication and division by a positive number**

$$ c>0,\ a<b\Rightarrow ac<bc,\ \dfrac ac<\dfrac bc $$
The symbol is unchanged. The same holds for $>$.

**Multiplication and division by a negative number**

$$ c<0,\ a<b\Rightarrow ac>bc,\ \dfrac ac>\dfrac bc $$
The symbol is reversed. If $a>b$ and $c<0$ then $ac<bc$.

**Quadratic inequality**

$$ ax^{2}+bx+c>0\ \text{or}\ ax^{2}+bx+c<0 $$
$a\neq0$; solved by finding the critical points (roots) and testing a point in each of the three regions.

**Boundary of a linear inequality in two variables**

$$ y>mx+c:\ \text{above};\quad y<mx+c:\ \text{below} $$
Dashed boundary for $<$ and $>$; solid boundary for $\leq$ and $\geq$. Test a point not on the line.

**Absolute value**

$$ |x|=\begin{cases}x,&x\geq0\\-x,&x<0\end{cases} $$
$|x|\geq0$ always; $|x|$ is the distance of $x$ from $0$.

**Absolute value equation**

$$ |A|=k\ (k>0)\Rightarrow A=k\ \text{or}\ A=-k $$
If $k<0$ there is no solution.

**Absolute value less than a number**

$$ |x|<a\iff -a<x<a\qquad(|x|\leq a\iff-a\leq x\leq a) $$
$a>0$; $x$ may be replaced by any expression.

**Absolute value greater than a number**

$$ |x|>a\iff x<-a\ \text{or}\ x>a\qquad(|x|\geq a\iff x\leq-a\ \text{or}\ x\geq a) $$
$a>0$; $x$ may be replaced by any expression.

## Key terms

- **Inequality** — A statement that compares two quantities with $<$, $>$, $\leq$ or $\geq$.
- **Trichotomy property** — For real numbers $a$ and $b$, exactly one of $a<b$, $a>b$, $a=b$ is true.
- **Graph of an inequality in one variable** — On a number line, the set of points representing all solutions. An open circle is used for $<$ and $>$, a closed circle for $\leq$ and $\geq$.
- **Equivalent inequalities** — Inequalities with the same solutions. Adding the same number, or multiplying or dividing by a positive number, gives one; multiplying or dividing by a negative number gives one only if the symbol is reversed.
- **Quadratic inequality** — An inequality such as $ax^{2}+bx+c>0$ or $ax^{2}+bx+c<0$ (also with $\geq$ or $\leq$), with $a\neq0$.
- **Critical points** — The roots of the related equation. They separate the number line into regions in which the inequality is either always true or always false.
- **Test point** — A value chosen from a region (or half plane) and substituted in the inequality to decide whether that region is part of the solution.
- **Linear inequality in two variables** — The result of replacing '$=$' in a linear equation such as $ax+by=c$ with $<$, $\leq$, $>$ or $\geq$.
- **Solution of an inequality in two variables** — An ordered pair $(x,y)$ that gives a true statement when its values are substituted into the inequality.
- **Boundary line** — The line obtained by replacing the inequality symbol with '$=$'. It divides the plane into two half planes; it is dashed for $<$ and $>$ and solid for $\leq$ and $\geq$.
- **Absolute value** — The distance of a number from $0$ on the number line: $|x|=x$ if $x\geq0$ and $|x|=-x$ if $x<0$.
- **System of linear inequalities** — Two or more linear inequalities in the same variables.
- **Solution of a system** — An ordered pair that is a solution of every inequality in the system.
- **Graph of a system** — The intersection of the half planes of the inequalities: the graph of all solutions of the system.

## Exercise 4.1p. 83

Solving linear inequalities in one variable by adding, subtracting, multiplying and dividing both sides (reverse the sign when multiplying or dividing by a negative number), translating phrases into inequalities, and solving quadratic inequalities by finding the critical points and testing one value in each region.

### Q1

Solve the inequality and graph the solution. $5x-12\le 3x-4$

**Solution**

1. Collect the $x$ terms on one side. Subtract $3x$ from both sides (adding or subtracting the same number keeps the inequality sign). $5x-3x-12\le 3x-3x-4\;\Rightarrow\;2x-12\le-4$
2. Add $12$ to both sides to get the $x$ term alone. $2x-12+12\le-4+12\;\Rightarrow\;2x\le8$
3. Divide both sides by $2$. It is positive, so the sign $\le$ stays the same. $x\le4$
4. **Check.** $x=4$ gives $5(4)-12=8$ and $3(4)-4=8$, so $8\le8$ is true. $x=0$ gives $-12\le-4$, true. $x=5$ gives $13\le11$, false.


![Number line with a closed circle at 4 and a thick ray going left.](images/unit-4-linear-and-quadratic-inequalities-fig21.svg)

*The solution set \{x:x\le4\} . The closed circle at 4 shows that 4 is included.*


x\le4

**Book answer.** $x\le4$

### Q2

Solve the inequality and graph the solution. $1-8x\le-4(2x-1)$

**Solution**

1. Remove the bracket on the right side by multiplying by $-4$. $-4(2x-1)=-8x+4\;\Rightarrow\;1-8x\le-8x+4$
2. Add $8x$ to both sides. The $x$ terms cancel completely. $1-8x+8x\le-8x+4+8x\;\Rightarrow\;1\le4$
3. The statement $1\le4$ is true whatever $x$ is. So every real number satisfies the inequality, and the solution set is $\mathbb{R}$. $\text{solution set}=\mathbb{R}$
4. **Check.** Try $x=0$: $1\le-4(-1)=4$, true. Try $x=10$: $1-80=-79\le-4(19)=-76$, true.


![Number line with the whole line marked.](images/unit-4-linear-and-quadratic-inequalities-fig22.svg)

*Every point of the number line is a solution, so the whole line is marked.*


\text{All real numbers, } x\in\mathbb{R}

**Book answer.** No solution

**Note.** The key prints "No solution", but the inequality reduces to the true statement $1\le4$, so every real $x$ satisfies it. Substituting $x=0$ and $x=10$ confirms this. ("No solution" would be right only if the reduced statement were false, such as $4\le1$.)

### Q3

Solve the inequality and graph the solution. $\dfrac{-2}{3}x-2<\dfrac13x+8$

**Solution**

1. Add $\tfrac23x$ to both sides so that the $x$ terms meet on the right. $-2<\tfrac13x+\tfrac23x+8\;\Rightarrow\;-2<x+8$
2. Subtract $8$ from both sides. $-2-8<x\;\Rightarrow\;-10<x$
3. Read it from the $x$ side: $x$ is greater than $-10$. $x>-10$
4. **Check.** $x=0$: $-2<8$, true. $x=-10$: $\tfrac{20}{3}-2=\tfrac{14}{3}$ and $-\tfrac{10}{3}+8=\tfrac{14}{3}$, equal, so $-10$ is not a solution (the sign is strict).


![Number line with an open circle at minus 10 and a thick ray going right.](images/unit-4-linear-and-quadratic-inequalities-fig23.svg)

*The open circle at -10 shows that -10 is not included.*


x>-10

**Book answer.** $x>-10$

### Q4

Solve the inequality and graph the solution. $8-\dfrac45x>-14+2x$

**Solution**

1. Multiply both sides by $5$ (positive, so the sign stays) to clear the fraction. $40-4x>-70+10x$
2. Add $4x$ to both sides and add $70$ to both sides to collect the $x$ terms on the right and the numbers on the left. $40+70>10x+4x\;\Rightarrow\;110>14x$
3. Divide both sides by $14$. $\dfrac{110}{14}>x\;\Rightarrow\;x<\dfrac{55}{7}$
4. $\dfrac{55}{7}=7\dfrac{6}{7}\approx7.86$, so the circle is placed a little to the left of $8$.


![Number line with an open circle at 55 over 7 and a thick ray going left.](images/unit-4-linear-and-quadratic-inequalities-fig24.svg)

*The open circle is at \tfrac{55}{7}\approx7.86 , between 7 and 8 .*


x<\dfrac{55}{7}

**Book answer.** $x<\dfrac{55}{7}$

### Q5

Solve the inequality and graph the solution. $-0.6(x-5)\le15$

**Solution**

1. Divide both sides by $-0.6$. It is negative, so the sign $\le$ must be reversed to $\ge$. $x-5\ge\dfrac{15}{-0.6}=-25$
2. Add $5$ to both sides. $x\ge-25+5=-20$
3. **Check.** $x=-20$: $-0.6(-25)=15\le15$, true. $x=0$: $-0.6(-5)=3\le15$, true. $x=-30$: $-0.6(-35)=21\le15$, false.


![Number line with a closed circle at minus 20 and a thick ray going right.](images/unit-4-linear-and-quadratic-inequalities-fig25.svg)

*Closed circle at -20 , ray to the right.*


x\ge-20

**Book answer.** $x\ge-20$

### Q6

Solve the inequality and graph the solution. $\dfrac{-1}{4}(x-12)>-2$

**Solution**

1. Multiply both sides by $-4$. It is negative, so the sign $>$ must be reversed to $<$. $x-12<(-2)(-4)=8$
2. Add $12$ to both sides. $x<8+12=20$
3. **Check.** $x=0$: $-\tfrac14(-12)=3>-2$, true. $x=20$: $-\tfrac14(8)=-2$, not greater than $-2$, so $20$ is excluded.


![Number line with an open circle at 20 and a thick ray going left.](images/unit-4-linear-and-quadratic-inequalities-fig26.svg)

*Open circle at 20 , ray to the left.*


x<20

**Book answer.** $x<20$

### Q7

Translate the phrase into an inequality. Then solve the inequality and graph the solution. Four more than the product of $3$ and $x$ is less than $40$.

**Solution**

1. "The product of $3$ and $x$" is $3x$. "Four more than" it means add $4$. "Is less than $40$" gives the sign $<$. $3x+4<40$
2. Subtract $4$ from both sides. $3x<36$
3. Divide both sides by $3$. $x<12$


![Number line with an open circle at 12 and a thick ray going left.](images/unit-4-linear-and-quadratic-inequalities-fig27.svg)

*Open circle at 12 , ray to the left.*


3x+4<40,\quad x<12

**Book answer.** $3x+4<40$, $x<12$

### Q8

Translate the phrase into an inequality. Then solve the inequality and graph the solution. Twice the sum of $x$ and $8$ appears less than or equal to $-2$.

**Solution**

1. "The sum of $x$ and $8$" is $x+8$. "Twice" it means multiply by $2$. "Less than or equal to $-2$" gives $\le$. $2(x+8)\le-2$
2. Divide both sides by $2$ (positive, the sign stays). $x+8\le-1$
3. Subtract $8$ from both sides. $x\le-9$


![Number line with a closed circle at minus 9 and a thick ray going left.](images/unit-4-linear-and-quadratic-inequalities-fig28.svg)

*Closed circle at -9 , ray to the left.*


2(x+8)\le-2,\quad x\le-9

**Book answer.** $2(x+8)\le-2$, $x\le-9$

### Q9

Write and solve an inequality to find the possible values of $x$: Area $>81$ square feet. (The rectangle has sides $9$ ft and $(x+2)$ ft.)

**Solution**


![Rectangle with width x plus 2 feet and height 9 feet.](images/unit-4-linear-and-quadratic-inequalities-fig29.svg)

*A rectangle 9 ft by (x+2) ft.*


1. The area of a rectangle is length times width. $\text{Area}=9(x+2)$
2. The area must be more than $81$ square feet. $9(x+2)>81$
3. Divide both sides by $9$ (positive, the sign stays). $x+2>9$
4. Subtract $2$ from both sides. $x>7$
5. A side length must be positive, and $x+2>0$ holds for every $x>7$, so no extra condition is needed.


![Number line with an open circle at 7 and a thick ray going right.](images/unit-4-linear-and-quadratic-inequalities-fig30.svg)

*x>7 .*


9(x+2)>81,\quad x>7

**Book answer.** $x>7$

### Q10

Write and solve an inequality to find the possible values of $x$: Area $\le44$ square centimetres. (The right triangle has perpendicular sides $8$ cm and $(x+1)$ cm.)

**Solution**


![Right triangle with vertical side 8 cm and horizontal side x plus 1 cm.](images/unit-4-linear-and-quadratic-inequalities-fig31.svg)

*A right triangle with perpendicular sides 8 cm and (x+1) cm.*


1. The area of a triangle is $\tfrac12\times\text{base}\times\text{height}$. Here the two perpendicular sides are the base and the height. $\text{Area}=\tfrac12(8)(x+1)=4(x+1)$
2. The area must be at most $44$ square centimetres. $4(x+1)\le44$
3. Divide both sides by $4$. $x+1\le11$
4. Subtract $1$ from both sides. $x\le10$
5. A side length must be positive, so $x+1>0$, that is $x>-1$. Together: $-1<x\le10$. $-1<x\le10$


![Number line with an open circle at minus 1, a closed circle at 10 and a thick segment between them.](images/unit-4-linear-and-quadratic-inequalities-fig32.svg)

*-1<x\le10 : open circle at -1 , closed circle at 10 .*


4(x+1)\le44,\quad -1<x\le10

**Book answer.** $x\le\dfrac92$

**Note.** The key prints $x\le\tfrac92$. That comes from forgetting the factor $\tfrac12$ in the area of a triangle ($8(x+1)\le44$ gives $x\le4.5$). With the correct area $\tfrac12(8)(x+1)=4(x+1)$ the bound is $x\le10$. Check: $x=10$ gives $4(11)=44$, exactly the limit; $x=5$ gives $24\le44$ but $x=5>4.5$ would be wrongly rejected by the key.

### Q11

Solve each inequality. $(x+1)(x-3)>0$

**Solution**

1. The inequality is already in factor form. $(x+1)(x-3)>0$
2. Put each factor equal to zero to find the critical points. They split the $x$-axis into three regions. $x+1=0\ \text{or}\ x-3=0\;\Rightarrow\;x=-1,\ x=3$
3. Choose one test value in each region, substitute it into the product and note whether the inequality is true.

| Part of the x -axis | Test x | Value of the product | True? |
| --- | --- | --- | --- |
| $x<-1$ | $-2$ | $(-2+1)(-2-3)=(-1)(-5)=5$ | Yes |
| $-1<x<3$ | $0$ | $(0+1)(0-3)=-3$ | No |
| $x>3$ | $4$ | $(4+1)(4-3)=5$ | Yes |

1. The inequality is true in the first and third regions. The critical points themselves give $0$, which is not greater than $0$, so $-1$ and $3$ are excluded. $x<-1\ \text{or}\ x>3$


![Number line with open circles at minus 1 and 3, rays going left from minus 1 and right from 3.](images/unit-4-linear-and-quadratic-inequalities-fig33.svg)

*Two open circles, at -1 and 3 ; the solution is the two outer rays.*


x<-1\ \text{or}\ x>3

**Book answer.** $x<-1$ or $x>3$

### Q12

Solve each inequality. $(x-9)(x+1)<0$

**Solution**

1. The inequality is already in factor form. $(x-9)(x+1)<0$
2. Put each factor equal to zero to find the critical points. They split the $x$-axis into three regions. $x-9=0\ \text{or}\ x+1=0\;\Rightarrow\;x=9,\ x=-1$
3. Choose one test value in each region, substitute it into the product and note whether the inequality is true.

| Part of the x -axis | Test x | Value of the product | True? |
| --- | --- | --- | --- |
| $x<-1$ | $-2$ | $(-2-9)(-2+1)=(-11)(-1)=11$ | No |
| $-1<x<9$ | $0$ | $(0-9)(0+1)=-9$ | Yes |
| $x>9$ | $10$ | $(10-9)(10+1)=11$ | No |

1. Only the middle region makes the product negative. The end points are excluded because the sign is strict. $-1<x<9$


![Number line with open circles at minus 1 and 9 and a thick segment between them.](images/unit-4-linear-and-quadratic-inequalities-fig34.svg)

*The solution is the stretch between the open circles at -1 and 9 .*


-1<x<9

**Book answer.** $-1<x<9$

### Q13

Solve each inequality. $x^2-x-90>0$

**Solution**

1. Split the middle term: find two numbers with product $-90$ and sum $-1$. They are $-10$ and $9$. Then factorise by grouping. $x^2-10x+9x-90=x(x-10)+9(x-10)=(x-10)(x+9)$
2. Put each factor equal to zero to find the critical points. They split the $x$-axis into three regions. $x-10=0\ \text{or}\ x+9=0\;\Rightarrow\;x=10,\ x=-9$
3. Choose one test value in each region, substitute it into the product and note whether the inequality is true.

| Part of the x -axis | Test x | Value of the product | True? |
| --- | --- | --- | --- |
| $x<-9$ | $-10$ | $(-10-10)(-10+9)=(-20)(-1)=20$ | Yes |
| $-9<x<10$ | $0$ | $(0-10)(0+9)=-90$ | No |
| $x>10$ | $11$ | $(11-10)(11+9)=20$ | Yes |

1. The product is positive in the outer regions only. $x<-9\ \text{or}\ x>10$


![Number line with open circles at minus 9 and 10, rays going outwards.](images/unit-4-linear-and-quadratic-inequalities-fig35.svg)

*Open circles at -9 and 10 ; the solution is the two outer rays.*


x<-9\ \text{or}\ x>10

**Book answer.** $x<-9$ or $x>10$

### Q14

Solve each inequality. $x^2+4x-21<0$

**Solution**

1. Find two numbers with product $-21$ and sum $4$. They are $7$ and $-3$. Factorise by grouping. $x^2+7x-3x-21=x(x+7)-3(x+7)=(x+7)(x-3)$
2. Put each factor equal to zero to find the critical points. They split the $x$-axis into three regions. $x+7=0\ \text{or}\ x-3=0\;\Rightarrow\;x=-7,\ x=3$
3. Choose one test value in each region, substitute it into the product and note whether the inequality is true.

| Part of the x -axis | Test x | Value of the product | True? |
| --- | --- | --- | --- |
| $x<-7$ | $-8$ | $(-8+7)(-8-3)=(-1)(-11)=11$ | No |
| $-7<x<3$ | $0$ | $(0+7)(0-3)=-21$ | Yes |
| $x>3$ | $4$ | $(4+7)(4-3)=11$ | No |

1. Only the middle region gives a negative product. $-7<x<3$


![Number line with open circles at minus 7 and 3 and a thick segment between them.](images/unit-4-linear-and-quadratic-inequalities-fig36.svg)

*The solution is the stretch between the open circles at -7 and 3 .*


-7<x<3

**Book answer.** $-7<x<3$

### Q15

Solve each inequality. $x^2+8x+16\ge0$

**Solution**

1. The left side is a perfect square: $16=4^2$ and $8x=2(x)(4)$. $x^2+8x+16=(x+4)^2$
2. So the inequality is $(x+4)^2\ge0$. The only critical point is $x=-4$, where $(x+4)^2=0$. $(x+4)^2\ge0$
3. Test one value on each side of $-4$.

| Part of the x -axis | Test x | Value of (x+4)^2 | \ge0 true? |
| --- | --- | --- | --- |
| $x<-4$ | $-5$ | $(-1)^2=1$ | Yes |
| $x=-4$ | $-4$ | $0$ | Yes ($0\ge0$) |
| $x>-4$ | $0$ | $16$ | Yes |

1. A square of a real number is never negative, so $(x+4)^2\ge0$ is true for every real $x$. $\text{solution set}=\mathbb{R}$


![Number line with the whole line marked.](images/unit-4-linear-and-quadratic-inequalities-fig37.svg)

*Every real number is a solution.*


x\in\mathbb{R}

**Book answer.** $x\ne4$

**Note.** The key prints $x\ne4$. That does not fit: $x=4$ gives $(4+4)^2=64\ge0$, which is true, so $4$ is a solution; and $x=-4$ gives $0\ge0$, also true. The correct solution set is all real numbers. ($x\ne-4$ would be the answer to the strict inequality $(x+4)^2>0$.)

### Q16

Solve each inequality. $9x^2-6x+1\le0$

**Solution**

1. Recognise a perfect square: $9x^2=(3x)^2$, $1=1^2$ and $6x=2(3x)(1)$. $9x^2-6x+1=(3x-1)^2$
2. The inequality becomes $(3x-1)^2\le0$. A square is never negative, so it can only be $0$. $(3x-1)^2\le0\;\Rightarrow\;(3x-1)^2=0$
3. Solve $3x-1=0$. $x=\dfrac13$
4. **Check** with test values. $x=0$: $(0-1)^2=1\le0$ is false. $x=1$: $(3-1)^2=4\le0$ is false. $x=\tfrac13$: $0\le0$ is true.


![Number line with a single closed circle at one third.](images/unit-4-linear-and-quadratic-inequalities-fig38.svg)

*The solution is the single point x=\tfrac13 .*


x=\dfrac13

**Book answer.** $4-15<x<15+4$

**Note.** The key prints "$4-15<x<15+4$", that is $-11<x<19$. This cannot be right: $x=0$ lies in that interval but $9(0)-6(0)+1=1\le0$ is false. The only solution is $x=\tfrac13$.

### Q17

Mr. Khalid has a field and wants to make a rectangular garden with perimeter of $68$ ft. He would like the area of the garden to be at least $240$ square feet. What would the width of the garden be?

**Solution**

1. Let the width be $w$ ft. The perimeter is $2(\text{length}+\text{width})=68$, so length plus width is $34$. $\text{length}=34-w$
2. The area (length times width) must be at least $240$ square feet. $w(34-w)\ge240$
3. Expand and bring everything to one side, so that the $w^2$ term is positive. $34w-w^2\ge240\;\Rightarrow\;0\ge w^2-34w+240\;\Rightarrow\;w^2-34w+240\le0$
4. Factorise. Find two numbers with product $240$ and sum $-34$: they are $-10$ and $-24$. $(w-10)(w-24)\le0$
5. The critical points are $w=10$ and $w=24$. Test one value in each region. $w=10,\ w=24$

| Part of the w -axis | Test w | (w-10)(w-24) | \le0 true? |
| --- | --- | --- | --- |
| $w<10$ | $0$ | $(-10)(-24)=240$ | No |
| $10\le w\le24$ | $20$ | $(10)(-4)=-40$ | Yes |
| $w>24$ | $30$ | $(20)(6)=120$ | No |

1. The product is non-positive between the critical points, and the end points are included because of the sign $\le$. $10\le w\le24$
2. **Check.** $w=10$: length $=24$, area $=240$. $w=20$: length $=14$, area $=280\ge240$. $w=24$: length $=10$, area $=240$.


![Rectangle with width w feet and length 34 minus w feet.](images/unit-4-linear-and-quadratic-inequalities-fig39.svg)

*The garden: width w ft and length (34-w) ft.*

  

![Number line with closed circles at 10 and 24 and a thick segment between them.](images/unit-4-linear-and-quadratic-inequalities-fig40.svg)

*The width lies from 10 ft to 24 ft, end points included.*


10\le w\le24\ \text{ft}

**Book answer.** $10\le W\le24$

### Q18

Are $-2,-1,0,1,2$ solutions of the inequality $2x^2+3x+1\le0$?

**Solution**

1. Substitute each value into $2x^2+3x+1$ and compare with $0$.

| x | 2x^2+3x+1 | \le0 ? |
| --- | --- | --- |
| $-2$ | $2(4)-6+1=3$ | No |
| $-1$ | $2(1)-3+1=0$ | Yes |
| $0$ | $0+0+1=1$ | No |
| $1$ | $2+3+1=6$ | No |
| $2$ | $8+6+1=15$ | No |

1. **Cross-check by solving.** Factorise: $2x^2+3x+1=2x^2+2x+x+1=2x(x+1)+1(x+1)=(2x+1)(x+1)$. The critical points are $x=-1$ and $x=-\tfrac12$. The product is $\le0$ between them, so the solution set is $-1\le x\le-\tfrac12$. Of the five given numbers, only $-1$ lies in that range. $-1\le x\le-\dfrac12$

\text{Only }x=-1\text{ is a solution}

**Book answer.** There are no solutions except $-1$.

### Q19

The stopping distance $d(x)$ (in metres) of a car travelling at $x$ km/h is modelled by $d(x)=0.05x^2+0.2x$. If the maximum stopping distance allowed in a school zone is $35$ metres, find the speed range that ensures the stopping distance does not exceed this limit.

**Solution**

1. The stopping distance must not exceed $35$ m. $0.05x^2+0.2x\le35$
2. Multiply both sides by $20$ to remove the decimals, then bring all terms to the left. $x^2+4x\le700\;\Rightarrow\;x^2+4x-700\le0$
3. This does not factorise easily with whole numbers, so find the critical points with the quadratic formula, $a=1$, $b=4$, $c=-700$. $x=\dfrac{-4\pm\sqrt{16+2800}}{2}=\dfrac{-4\pm\sqrt{2816}}{2}=-2\pm\sqrt{704}$
4. Evaluate $\sqrt{704}\approx26.533$. $x\approx24.53\quad\text{or}\quad x\approx-28.53$
5. The product $(x-24.53)(x+28.53)$ is $\le0$ between the critical points. $-28.53\le x\le24.53$
6. A speed cannot be negative, so keep only $x\ge0$. $0\le x\le24.53$
7. **Check.** At $x=24.53$: $0.05(601.72)+0.2(24.53)=30.09+4.91\approx35.0$. At $x=24.54$: $0.05(602.21)+4.91=35.02>35$, so $24.54$ is slightly over the limit.


![Number line with a thick segment from 0 to about 24.53 and closed circles at both ends.](images/unit-4-linear-and-quadratic-inequalities-fig41.svg)

*Allowed speeds: 0\le x\le24.53 km/h.*


0\le x\le24.53\ \text{km/h}

**Book answer.** $0\le x\le24.54$

**Note.** The key rounds the upper limit up to $24.54$. The exact value is $-2+8\sqrt{11}\approx24.533$, so $24.53$ (rounded down) is the speed that really keeps $d(x)\le35$; at $24.54$ the stopping distance is about $35.02$ m.

### Q20

A rectangular garden is to be enclosed with a fence. The total length of the fence is at most $60$ metres and the width $x$ of the garden is twice its length. Find the possible dimensions of the garden.

**Solution**

1. Let the length be $L$ metres. The width is twice the length, so the width is $2L$ (this is the $x$ of the question). $\text{width}=x=2L$
2. The fence goes round the garden, so its length is the perimeter. $2(L+2L)=6L$
3. The fence is at most $60$ m long. $6L\le60$
4. Divide by $6$. $L\le10$
5. The width is $2L$, so it satisfies $2L\le20$, that is $x\le20$. Lengths are positive, so $L>0$. $0<L\le10,\qquad 0<\text{width}\le20$


![Rectangle whose width is twice its length.](images/unit-4-linear-and-quadratic-inequalities-fig42.svg)

*Length L , width 2L ; the fence has length 6L\le60 m.*


1. **Check** with the largest garden: $L=10$ m, width $20$ m, perimeter $2(10+20)=60$ m, exactly the fence available.

0<L\le10\ \text{m},\quad 0<W\le20\ \text{m}

**Book answer.** $L:x\le10$ m, $W:2x\le20$ m

## Exercise 4.2p. 87

Linear inequalities in two variables. Test an ordered pair by substituting it; to graph an inequality, draw the boundary line (dashed for $<$ and $>$, solid for $\le$ and $\ge$), test the point $(0,0)$ (or another point off the line) and shade the half-plane that gives a true statement.

### Q1

Tell whether the ordered pair is a solution of the inequality. $(0,0);\ x+y<-4$

**Solution**

1. Substitute $x=0$ and $y=0$ into the inequality. $0+0<-4$
2. Simplify the left side and compare. $0<-4\ \text{(False)}$
3. The statement is false, so $(0,0)$ is not a solution.

\text{No}

**Book answer.** No

### Q2

Tell whether the ordered pair is a solution of the inequality. $(-2,-3);\ y-x>-2$

**Solution**

1. Substitute $x=-2$ and $y=-3$. $-3-(-2)>-2$
2. Simplify: $-3+2=-1$. $-1>-2\ \text{(True)}$
3. The statement is true, so $(-2,-3)$ is a solution.

\text{Yes}

**Book answer.** Yes

### Q3

Tell whether the ordered pair is a solution of the inequality. $(5,2);\ 2x+3y\ge14$

**Solution**

1. Substitute $x=5$ and $y=2$. $2(5)+3(2)\ge14$
2. Simplify the left side. $10+6=16\ge14\ \text{(True)}$
3. The statement is true, so $(5,2)$ is a solution.

\text{Yes}

**Book answer.** Yes

### Q4

Tell whether the ordered pair is a solution of the inequality. $(-1,5);\ 4x-7y>28$

**Solution**

1. Substitute $x=-1$ and $y=5$. $4(-1)-7(5)>28$
2. Simplify the left side. $-4-35=-39>28\ \text{(False)}$
3. The statement is false, so $(-1,5)$ is not a solution.

\text{No}

**Book answer.** No

### Q5

Tell whether the ordered pair is a solution of the inequality. $(-9,-7);\ y\le8$

**Solution**

1. The inequality has only $y$, so use only the $y$-coordinate of the pair: $y=-7$. $-7\le8\ \text{(True)}$
2. The statement is true, so $(-9,-7)$ is a solution. The $x$-coordinate does not matter.

\text{Yes}

**Book answer.** Yes

### Q6

Tell whether the ordered pair is a solution of the inequality. $(-4,0);\ x\ge-3$

**Solution**

1. The inequality has only $x$, so use only the $x$-coordinate of the pair: $x=-4$. $-4\ge-3\ \text{(False)}$
2. $-4$ lies to the left of $-3$ on the number line, so it is smaller. The statement is false and $(-4,0)$ is not a solution.

\text{No}

**Book answer.** No

### Q7

Graph the inequality. $x-y<-3$

**Solution**

1. **Step I: graph the boundary line.** Replace the inequality sign by $=$ to get the boundary. $x-y=-3\;\Rightarrow\;y=x+3$
2. Two points are enough to draw a straight line. Take these points. $(0,3)\ \text{and}\ (-3,0)$
3. The inequality sign is strict ($<$ or $>$), which does not include equality, so the boundary is drawn as a **dashed line**.
4. **Step II: test a point.** Substitute the test point into the inequality. $(0,0):\ 0-0<-3\;\Rightarrow\;0<-3\ \text{(False)}$
5. **Step III: shade.** The test point $(0,0)$ is not a solution, so shade the half-plane that does **not** contain the origin: the region above the line.

![The shaded half-plane is the solution of $x-y<-3$; the dashed boundary line excludes the line itself.](../../images-shared/chart/cfa4b3f0bcf3a4b8.png)

*The shaded half-plane is the solution of $x-y<-3$; the dashed boundary line excludes the line itself.*

\text{Shaded half-plane of }x-y<-3

**Book answer.** Graph shown in the key (agrees).

### Q8

Graph the inequality. $-3y-2x<12$

**Solution**

1. **Step I: graph the boundary line.** Replace the inequality sign by $=$ to get the boundary. $-3y-2x=12\;\Rightarrow\;y=-\tfrac23x-4$
2. Two points are enough to draw a straight line. Take these points. $(0,-4)\ \text{and}\ (-6,0)$
3. The inequality sign is strict ($<$ or $>$), which does not include equality, so the boundary is drawn as a **dashed line**.
4. **Step II: test a point.** Substitute the test point into the inequality. $(0,0):\ -3(0)-2(0)<12\;\Rightarrow\;0<12\ \text{(True)}$
5. **Step III: shade.** The test point $(0,0)$ is a solution, so shade the half-plane that contains the origin: the region above the line.

![The shaded half-plane is the solution of $-3y-2x<12$; the dashed boundary line excludes the line itself.](../../images-shared/chart/7131e6e5dca218f5.png)

*The shaded half-plane is the solution of $-3y-2x<12$; the dashed boundary line excludes the line itself.*

\text{Shaded half-plane of }-3y-2x<12

**Book answer.** Graph shown in the key (agrees).

### Q9

Graph the inequality. $x-y\ge2$

**Solution**

1. **Step I: graph the boundary line.** Replace the inequality sign by $=$ to get the boundary. $x-y=2\;\Rightarrow\;y=x-2$
2. Two points are enough to draw a straight line. Take these points. $(0,-2)\ \text{and}\ (2,0)$
3. The inequality sign is $\le$ or $\ge$, which includes equality, so the boundary is drawn as a **solid line**.
4. **Step II: test a point.** Substitute the test point into the inequality. $(0,0):\ 0-0\ge2\;\Rightarrow\;0\ge2\ \text{(False)}$
5. **Step III: shade.** The test point $(0,0)$ is not a solution, so shade the half-plane that does **not** contain the origin: the region below the line.

![The shaded half-plane is the solution of $x-y\ge2$; the solid boundary line includes the line itself.](../../images-shared/chart/844493a3665b8b87.png)

*The shaded half-plane is the solution of $x-y\ge2$; the solid boundary line includes the line itself.*

\text{Shaded half-plane of }x-y\ge2

**Book answer.** Graph shown in the key (agrees).

### Q10

Graph the inequality. $2x+y\ge8$

**Solution**

1. **Step I: graph the boundary line.** Replace the inequality sign by $=$ to get the boundary. $2x+y=8\;\Rightarrow\;y=8-2x$
2. Two points are enough to draw a straight line. Take these points. $(0,8)\ \text{and}\ (4,0)$
3. The inequality sign is $\le$ or $\ge$, which includes equality, so the boundary is drawn as a **solid line**.
4. **Step II: test a point.** Substitute the test point into the inequality. $(0,0):\ 2(0)+0\ge8\;\Rightarrow\;0\ge8\ \text{(False)}$
5. **Step III: shade.** The test point $(0,0)$ is not a solution, so shade the half-plane that does **not** contain the origin: the region above and to the right of the line.

![The shaded half-plane is the solution of $2x+y\ge8$; the solid boundary line includes the line itself.](../../images-shared/chart/7358bc2086cbdc16.png)

*The shaded half-plane is the solution of $2x+y\ge8$; the solid boundary line includes the line itself.*

\text{Shaded half-plane of }2x+y\ge8

**Book answer.** Graph shown in the key (agrees).

### Q11

Graph the inequality. $x-y\le-11$

**Solution**

1. **Step I: graph the boundary line.** Replace the inequality sign by $=$ to get the boundary. $x-y=-11\;\Rightarrow\;y=x+11$
2. Two points are enough to draw a straight line. Take these points. $(0,11)\ \text{and}\ (-11,0)$
3. The inequality sign is $\le$ or $\ge$, which includes equality, so the boundary is drawn as a **solid line**.
4. **Step II: test a point.** Substitute the test point into the inequality. $(0,0):\ 0-0\le-11\;\Rightarrow\;0\le-11\ \text{(False)}$
5. **Step III: shade.** The test point $(0,0)$ is not a solution, so shade the half-plane that does **not** contain the origin: the region above and to the left of the line.

![The shaded half-plane is the solution of $x-y\le-11$; the solid boundary line includes the line itself.](../../images-shared/chart/5d4dbd67f952580c.png)

*The shaded half-plane is the solution of $x-y\le-11$; the solid boundary line includes the line itself.*

\text{Shaded half-plane of }x-y\le-11

**Book answer.** Graph shown in the key (agrees).

### Q12

Graph the inequality. $y<-5$

**Solution**

1. **Step I: graph the boundary line.** Replace the inequality sign by $=$ to get the boundary. $y=-5$
2. Two points are enough to draw a straight line. Take these points. $\text{a horizontal line through }(0,-5)$
3. The inequality sign is strict ($<$ or $>$), which does not include equality, so the boundary is drawn as a **dashed line**.
4. **Step II: test a point.** Substitute the test point into the inequality. $(0,0):\ 0<-5\ \text{(False)}$
5. **Step III: shade.** The test point $(0,0)$ is not a solution, so shade the half-plane that does **not** contain the origin: everything below the line $y=-5$.

![The shaded half-plane is the solution of $y<-5$; the dashed boundary line excludes the line itself.](../../images-shared/chart/07b83d5fbf32e99f.png)

*The shaded half-plane is the solution of $y<-5$; the dashed boundary line excludes the line itself.*

\text{Shaded half-plane of }y<-5

**Book answer.** Graph shown in the key (agrees).

### Q13

Graph the inequality. $x\ge4$

**Solution**

1. **Step I: graph the boundary line.** Replace the inequality sign by $=$ to get the boundary. $x=4$
2. Two points are enough to draw a straight line. Take these points. $\text{a vertical line through }(4,0)$
3. The inequality sign is $\le$ or $\ge$, which includes equality, so the boundary is drawn as a **solid line**.
4. **Step II: test a point.** Substitute the test point into the inequality. $(0,0):\ 0\ge4\ \text{(False)}$
5. **Step III: shade.** The test point $(0,0)$ is not a solution, so shade the half-plane that does **not** contain the origin: everything to the right of the line $x=4$.

![The shaded half-plane is the solution of $x\ge4$; the solid boundary line includes the line itself.](../../images-shared/chart/6babee129d4a8f0c.png)

*The shaded half-plane is the solution of $x\ge4$; the solid boundary line includes the line itself.*

\text{Shaded half-plane of }x\ge4

**Book answer.** Graph shown in the key (agrees).

### Q14

Graph the inequality. $\dfrac12(x+2)+3y<8$

**Solution**

1. First simplify the inequality. Multiply every term by $2$ to clear the fraction. $\tfrac12(x+2)+3y<8\;\Rightarrow\;(x+2)+6y<16$
2. Collect the numbers on the right. $x+6y<14$
3. **Step I: graph the boundary line.** Replace $<$ by $=$. $x+6y=14\;\Rightarrow\;y=\dfrac{14-x}{6}$
4. Find three points (choose $x$ so that $14-x$ is a multiple of $6$). $(-4,3),\ (2,2),\ (8,1)$
5. The sign is $<$, so draw a **dashed line**.
6. **Step II: test a point.** Substitute $(0,0)$ into the original inequality. $\tfrac12(0+2)+3(0)=1<8\ \text{(True)}$
7. **Step III: shade.** $(0,0)$ is a solution, so shade the half-plane that contains the origin: the region below the line.

![The shaded half-plane below the dashed line $x+6y=14$ is the solution.](../../images-shared/chart/5f19eed86f706ca3.png)

*The shaded half-plane below the dashed line $x+6y=14$ is the solution.*

\text{Shaded half-plane of }x+6y<14

**Book answer.** Graph shown in the key (agrees).

### Q15

Can we use $(0,0)$ as a test point when graphing $x+y>0$? Explain with reason.

**Solution**

1. The boundary line of $x+y>0$ is $x+y=0$, that is $y=-x$. It passes through the origin $(0,0)$. $x+y=0\;\Rightarrow\;y=-x$
2. A test point must be a point that is **not on the boundary line**, so that it lies clearly on one side. Put $(0,0)$ in the inequality and see what happens. $0+0>0\;\Rightarrow\;0>0\ \text{(False)}$
3. This "False" does not mean that the side containing $(0,0)$ is not a solution. The origin lies on the line itself, so it belongs to neither side, and it cannot show which side to shade. So $(0,0)$ cannot be used.
4. Choose another point that is off the line, for example $(1,0)$. $1+0>0\;\Rightarrow\;1>0\ \text{(True)}$
5. $(1,0)$ is a solution, so shade the half-plane that contains $(1,0)$: the region above and to the right of the dashed line $y=-x$.

![The origin lies on the boundary line, so a point such as $(1,0)$ must be used as the test point.](../../images-shared/chart/744978bde838bd2d.png)

*The origin lies on the boundary line, so a point such as $(1,0)$ must be used as the test point.*

\text{No: }(0,0)\text{ lies on the boundary line }x+y=0

**Book answer.** Do yourself.

### Q16

Write the verbal sentence as an inequality. Then graph the inequality: Three less than $x$ is greater than or equal to $y$.

**Solution**

1. Translate the sentence into symbols. $\text{three less than }x=x-3;\quad\text{"is greater than or equal to }y\text{"}\Rightarrow\ \ge y$
2. Simplify to a form that is easy to graph. $x-3\ge y$
3. **Step I: boundary.** Replace the sign by $=$. $x-3=y\;\Rightarrow\;y=x-3$
4. Two points on the line. $(0,-3)\ \text{and}\ (3,0)$
5. The sign is $\le$ or $\ge$, so draw a **solid line**.
6. **Step II: test.** Substitute $(0,0)$. $0-3\ge0\;\Rightarrow\;-3\ge0\ \text{(False)}$
7. **Step III: shade.** $(0,0)$ is not a solution, so shade the half-plane that does **not** contain the origin: the region below and to the right of the line.

![The shaded half-plane is the graph of the inequality.](../../images-shared/chart/38fbfdc485409f77.png)

*The shaded half-plane is the graph of the inequality.*

x-3\ge y

**Book answer.** $x-3\ge y$

### Q17

Write the verbal sentence as an inequality. Then graph the inequality: The product of $-2$ and $y$ is less than or equal to the sum of $x$ and $6$.

**Solution**

1. Translate the sentence into symbols. $\text{product of }-2\text{ and }y=-2y;\quad\text{sum of }x\text{ and }6=x+6$
2. Simplify to a form that is easy to graph. $-2y\le x+6$
3. **Step I: boundary.** Replace the sign by $=$. $-2y=x+6\;\Rightarrow\;y=-\tfrac12x-3$
4. Two points on the line. $(0,-3)\ \text{and}\ (-6,0)$
5. The sign is $\le$ or $\ge$, so draw a **solid line**.
6. **Step II: test.** Substitute $(0,0)$. $-2(0)\le0+6\;\Rightarrow\;0\le6\ \text{(True)}$
7. **Step III: shade.** $(0,0)$ is a solution, so shade the half-plane that contains the origin: the region above the line.

![The shaded half-plane is the graph of the inequality.](../../images-shared/chart/22a86ba7a60fb2f2.png)

*The shaded half-plane is the graph of the inequality.*

-2y\le x+6

**Book answer.** $-2y\le x+6$

### Q18

Write the verbal sentence as an inequality. Then graph the inequality: The sum of $x$ and the product of $4$ and $y$ is less than $-2$.

**Solution**

1. Translate the sentence into symbols. $\text{product of }4\text{ and }y=4y;\quad\text{sum of }x\text{ and }4y=x+4y;\quad\text{"less than }-2\text{"}$
2. Simplify to a form that is easy to graph. $x+4y<-2$
3. **Step I: boundary.** Replace the sign by $=$. $x+4y=-2\;\Rightarrow\;y=\dfrac{-2-x}{4}$
4. Two points on the line. $(-2,0)\ \text{and}\ (2,-1)$
5. The sign is $<$ or $>$, so draw a **dashed line**.
6. **Step II: test.** Substitute $(0,0)$. $0+4(0)<-2\;\Rightarrow\;0<-2\ \text{(False)}$
7. **Step III: shade.** $(0,0)$ is not a solution, so shade the half-plane that does **not** contain the origin: the region below the line.

![The shaded half-plane is the graph of the inequality.](../../images-shared/chart/bcb5a06d77a02d18.png)

*The shaded half-plane is the graph of the inequality.*

x+4y<-2

**Book answer.** $x+4y<-2$

## Exercise 4.3p. 92

Absolute value equations and inequalities. For $|A|=a$ ($a\ge0$) write $A=a$ or $A=-a$; for $|A|<a$ write $-a<A<a$ (one stretch); for $|A|>a$ write $A<-a$ or $A>a$ (two outer rays). If an absolute value equals a negative number there is no solution. Always check the answers.

### Q1

Solve the absolute valued equation. $8|x-3|=88$

**Solution**

1. Divide both sides by $8$ to get the absolute value alone. $|x-3|=11$
2. If $|A|=11$ then $A=11$ or $A=-11$ (a number at distance $11$ from $0$ is $11$ or $-11$). $x-3=11\quad\text{or}\quad x-3=-11$
3. Solve each equation by adding $3$. $x=14\quad\text{or}\quad x=-8$
4. **Check.** $x=14$: $8|11|=88$. $x=-8$: $8|-11|=8(11)=88$. Both work.

\text{S.S}=\{-8,\,14\}

**Book answer.** $\{-8,14\}$

### Q2

Solve the absolute valued equation. $|2x+9|=30$

**Solution**

1. The absolute value is already alone. Split into two cases. $2x+9=30\quad\text{or}\quad 2x+9=-30$
2. Subtract $9$ from both sides in each case. $2x=21\quad\text{or}\quad 2x=-39$
3. Divide by $2$. $x=\dfrac{21}{2}\quad\text{or}\quad x=-\dfrac{39}{2}$
4. **Check.** $x=\tfrac{21}{2}$: $|21+9|=30$. $x=-\tfrac{39}{2}$: $|-39+9|=|-30|=30$.

\text{S.S}=\left\{-\dfrac{39}{2},\,\dfrac{21}{2}\right\}

**Book answer.** $\left\{-\tfrac{39}{2},\tfrac{21}{2}\right\}$

### Q3

Solve the absolute valued equation. $|x-3|=-26$

**Solution**

1. The absolute value of a number is its distance from $0$, so it is never negative. $|x-3|\ge0$
2. The right side is $-26$, which is negative. No value of $x$ can make a non-negative number equal to $-26$.
3. So the equation has no solution. $\text{S.S}=\phi$

\text{No solution, S.S}=\phi

**Book answer.** No solution

### Q4

Solve the absolute valued equation. $3|x+6|=9x-6$

**Solution**

1. Divide both sides by $3$ to get the absolute value alone. $|x+6|=3x-2$
2. An absolute value is never negative, so the right side must satisfy $3x-2\ge0$, that is $x\ge\tfrac23$. Keep this condition for the check.
3. Case 1: the inside equals the right side. $x+6=3x-2\;\Rightarrow\;8=2x\;\Rightarrow\;x=4$
4. Case 2: the inside equals the opposite of the right side. $x+6=-(3x-2)=-3x+2\;\Rightarrow\;4x=-4\;\Rightarrow\;x=-1$
5. **Check $x=4$.** Left: $3|4+6|=30$. Right: $9(4)-6=30$. True.
6. **Check $x=-1$.** Left: $3|-1+6|=15$. Right: $9(-1)-6=-15$. False ($x=-1$ is below $\tfrac23$), so $-1$ is rejected.

\text{S.S}=\{4\}

**Book answer.** $\{4\}$

### Q5

Solve the absolute valued equation. $|x-3|=2x$

**Solution**

1. The right side $2x$ must be non-negative, so $x\ge0$. Keep this condition for the check.
2. Case 1: $x-3=2x$. $x-3=2x\;\Rightarrow\;-3=x\;\Rightarrow\;x=-3$
3. Case 2: $x-3=-2x$. $x-3=-2x\;\Rightarrow\;3x=3\;\Rightarrow\;x=1$
4. **Check $x=-3$.** Left: $|-6|=6$. Right: $2(-3)=-6$. False, so $-3$ is rejected.
5. **Check $x=1$.** Left: $|1-3|=2$. Right: $2(1)=2$. True.

\text{S.S}=\{1\}

**Book answer.** $\{1\}$

### Q6

Solve the absolute valued equation. $\left|\dfrac{4-5x}{6}\right|=7$

**Solution**

1. Split into two cases: the fraction equals $7$ or $-7$. $\dfrac{4-5x}{6}=7\quad\text{or}\quad\dfrac{4-5x}{6}=-7$
2. Multiply both sides by $6$. $4-5x=42\quad\text{or}\quad 4-5x=-42$
3. Subtract $4$ from both sides. $-5x=38\quad\text{or}\quad -5x=-46$
4. Divide by $-5$. $x=-\dfrac{38}{5}\quad\text{or}\quad x=\dfrac{46}{5}$
5. **Check.** $x=\tfrac{46}{5}$: $4-46=-42$, $\left|\tfrac{-42}{6}\right|=7$. $x=-\tfrac{38}{5}$: $4+38=42$, $\left|\tfrac{42}{6}\right|=7$.

\text{S.S}=\left\{-\dfrac{38}{5},\,\dfrac{46}{5}\right\}

**Book answer.** $\left\{-\tfrac{38}{5},\tfrac{46}{5}\right\}$

### Q7

Explain, why the equation $|3x-6|+7=4$ has no solution.

**Solution**

1. Get the absolute value alone: subtract $7$ from both sides. $|3x-6|=4-7=-3$
2. The absolute value of any number is its distance from $0$, so it is always positive or zero.
3. But the equation says that $|3x-6|$ equals $-3$, a negative number. This is impossible for every real $x$, so there is no solution. $\text{S.S}=\phi$

> **Remember**
> Always isolate the absolute value first. If it equals a negative number, there is no solution.
>

\text{No solution: }|3x-6|=-3\text{ is impossible}

**Book answer.** Absolute must be positive

### Q8

Before the start of a professional basketball game, a basketball must be inflated to an air pressure of $8$ pounds per square inch (psi) (Absolute error is the absolute deviation). Find the minimum and maximum air pressure acceptable for the basketball.

**Solution**

1. The question does not print the allowed error. The key uses an absolute error of $0.5$ psi, so take $0.5$ psi as the tolerance.
2. Let $p$ be the air pressure. Its absolute deviation from $8$ psi is at most $0.5$. $|p-8|\le0.5$
3. Use $|A|\le a\iff -a\le A\le a$. $-0.5\le p-8\le0.5$
4. Add $8$ to every part. $7.5\le p\le8.5$
5. The minimum pressure is $8-0.5=7.5$ psi and the maximum is $8+0.5=8.5$ psi.


![Number line with closed circles at 7.5 and 8.5 and a thick segment between them.](images/unit-4-linear-and-quadratic-inequalities-fig43.svg)

*Acceptable pressures: 7.5\le p\le8.5 psi.*


7.5\ \text{psi}\le p\le8.5\ \text{psi}

**Book answer.** Absolute deviation $=\pm0.5$ psi; minimum $=8-0.5=7.5$ psi; maximum $=8+0.5=8.5$ psi

**Note.** The tolerance of $0.5$ psi is missing from the printed question; the answer key supplies it, so it is used here.

### Q9

Solve the inequality and graph the solution. $|9x-1|\le10$

**Solution**

1. This has the form $|A|\le a$, which means $-a\le A\le a$. $-10\le9x-1\le10$
2. Add $1$ to every part. $-9\le9x\le11$
3. Divide every part by $9$ (positive, so the signs stay). $-1\le x\le\dfrac{11}{9}$
4. **Check.** $x=0$: $|-1|=1\le10$ true. $x=\tfrac{11}{9}$: $|11-1|=10\le10$ true. $x=2$: $|17|=17\le10$ false.


![Number line with closed circles at minus 1 and 11 over 9 and a thick segment between them.](images/unit-4-linear-and-quadratic-inequalities-fig44.svg)

*Solution set \{x:-1\le x\le\tfrac{11}{9}\} with closed circles at both ends.*


-1\le x\le\dfrac{11}{9}

**Book answer.** $\left\{-1\le x\le\tfrac{11}{9}\right\}$

### Q10

Solve the inequality and graph the solution. $|2x-7|<1$

**Solution**

1. This has the form $|A|<a$, which means $-a<A<a$. $-1<2x-7<1$
2. Add $7$ to every part. $6<2x<8$
3. Divide every part by $2$. $3<x<4$
4. **Check.** $x=3.5$: $|0|=0<1$ true. $x=3$: $|-1|=1<1$ false, so $3$ is excluded; likewise $4$.


![Number line with open circles at 3 and 4 and a thick segment between them.](images/unit-4-linear-and-quadratic-inequalities-fig45.svg)

*Solution set \{x:3<x<4\} with open circles at 3 and 4 .*


3<x<4

**Book answer.** $\{3\le x\le4\}$

**Note.** The key prints $3\le x\le4$ with closed dots. The inequality is strict ($<1$), so $x=3$ and $x=4$ give $|2x-7|=1$, which is not less than $1$. The end points are excluded.

### Q11

Solve the inequality and graph the solution. $5\left|\dfrac12x+3\right|>5$

**Solution**

1. Divide both sides by $5$ to isolate the absolute value. $\left|\dfrac12x+3\right|>1$
2. This has the form $|A|>a$, which means $A>a$ or $A<-a$. $\dfrac12x+3>1\quad\text{or}\quad\dfrac12x+3<-1$
3. Subtract $3$ from both sides. $\dfrac12x>-2\quad\text{or}\quad\dfrac12x<-4$
4. Multiply both sides by $2$ (positive). $x>-4\quad\text{or}\quad x<-8$
5. **Check.** $x=0$: $5|3|=15>5$ true. $x=-6$ (between $-8$ and $-4$): $5|0|=0>5$ false.


![Number line with open circles at minus 8 and minus 4 and rays going outwards.](images/unit-4-linear-and-quadratic-inequalities-fig46.svg)

*Solution set \{x:x<-8\ \text{or}\ x>-4\} .*


x<-8\ \text{or}\ x>-4

**Book answer.** $\{x<-8\text{ or }x>-4\}$

### Q12

Solve the inequality and graph the solution. $3|14-x|>6$

**Solution**

1. Divide both sides by $3$. $|14-x|>2$
2. Use $|A|>a$: $A>a$ or $A<-a$. $14-x>2\quad\text{or}\quad 14-x<-2$
3. Subtract $14$ from both sides. $-x>-12\quad\text{or}\quad -x<-16$
4. Multiply (or divide) both sides by $-1$. This reverses each sign. $x<12\quad\text{or}\quad x>16$
5. **Check.** $x=0$: $3(14)=42>6$ true. $x=14$: $0>6$ false.


![Number line with open circles at 12 and 16 and rays going outwards.](images/unit-4-linear-and-quadratic-inequalities-fig47.svg)

*Solution set \{x:x<12\ \text{or}\ x>16\} .*


x<12\ \text{or}\ x>16

**Book answer.** $\{x<12\text{ or }x>16\}$

### Q13

Solve the inequality and graph the solution. $\left|\dfrac{3x-2}{5}\right|\le2$

**Solution**

1. Use $|A|\le a$: $-a\le A\le a$. $-2\le\dfrac{3x-2}{5}\le2$
2. Multiply every part by $5$. $-10\le3x-2\le10$
3. Add $2$ to every part. $-8\le3x\le12$
4. Divide every part by $3$. $-\dfrac83\le x\le4$
5. $-\dfrac83\approx-2.67$, between $-3$ and $-2$.


![Number line with closed circles at minus 8 over 3 and at 4 and a thick segment between them.](images/unit-4-linear-and-quadratic-inequalities-fig48.svg)

*Solution set \{x:-\tfrac83\le x\le4\} .*


-\dfrac83\le x\le4

**Book answer.** $\left\{-\tfrac83\le x\le4\right\}$

### Q14

Solve the inequality and graph the solution. $\left|\dfrac{2-5x}{4}\right|\ge\dfrac23$

**Solution**

1. Multiply both sides by $4$ (positive). $|2-5x|\ge\dfrac83$
2. Use $|A|\ge a$: $A\ge a$ or $A\le-a$. $2-5x\ge\dfrac83\quad\text{or}\quad 2-5x\le-\dfrac83$
3. Subtract $2$ from both sides. $-5x\ge\dfrac23\quad\text{or}\quad -5x\le-\dfrac{14}{3}$
4. Divide both sides by $-5$. This reverses each sign. $x\le-\dfrac{2}{15}\quad\text{or}\quad x\ge\dfrac{14}{15}$
5. **Check.** $x=0$: $\left|\tfrac24\right|=\tfrac12\ge\tfrac23$ false (it lies between the two values). $x=2$: $\left|\tfrac{-8}{4}\right|=2\ge\tfrac23$ true.


![Number line with closed circles at minus 2 over 15 and 14 over 15 and rays going outwards.](images/unit-4-linear-and-quadratic-inequalities-fig49.svg)

*Solution set \{x:x\le-\tfrac{2}{15}\ \text{or}\ x\ge\tfrac{14}{15}\} .*


x\le-\dfrac{2}{15}\ \text{or}\ x\ge\dfrac{14}{15}

**Book answer.** $\left\{x\le-\tfrac{2}{15}\text{ or }x\ge\tfrac{14}{15}\right\}$

### Q15

An essay contest requires that essay entries consists of $500$ words with an absolute deviation of at most $30$ words. What are the possible number of words that the essay can have?

**Solution**

1. Let $w$ be the number of words. Its absolute deviation from $500$ is at most $30$. $|w-500|\le30$
2. Use $|A|\le a\iff-a\le A\le a$. $-30\le w-500\le30$
3. Add $500$ to every part. $470\le w\le530$
4. The essay can have any number of words from $470$ to $530$, both included.


![Number line with closed circles at 470 and 530 and a thick segment between them.](images/unit-4-linear-and-quadratic-inequalities-fig50.svg)

*470\le w\le530 .*


470\le w\le530

**Book answer.** $\{470\le W\le530\}$

## Exercise 4.4p. 94–95

Systems of linear inequalities in two variables. Graph each inequality (dashed boundary for $<$ and $>$, solid for $\le$ and $\ge$; test a point to decide the shading); the graph of the system is the intersection of the half-planes. An ordered pair is a solution of the system only if it satisfies every inequality.

### Q1

Describe the steps you would take to graph the system of inequalities shown. $x-y<6$ (Inequality I) and $y\ge3$ (Inequality II).

**Solution**

1. **Step 1: boundary of Inequality I.** Replace $<$ by $=$ to get the line $x-y=6$, that is $y=x-6$. Two points: $(6,0)$ and $(0,-6)$. The sign $<$ does not include equality, so draw a **dashed** line. $x-y=6\;\Rightarrow\;y=x-6$
2. **Step 2: shading for Inequality I.** Test $(0,0)$: it gives a true statement, so shade the side of the line that contains the origin (above the line). $0-0<6\ \text{(True)}$
3. **Step 3: boundary of Inequality II.** Replace $\ge$ by $=$ to get the horizontal line $y=3$. The sign $\ge$ includes equality, so draw a **solid** line. $y=3$
4. **Step 4: shading for Inequality II.** Test $(0,0)$: it gives a false statement, so shade the side that does not contain the origin (above the line $y=3$). $0\ge3\ \text{(False)}$
5. **Step 5: the solution of the system.** The graph of the system is the **intersection** of the two shaded half-planes, that is, the part shaded for both inequalities. The two lines meet at $(9,3)$, because $y=3$ gives $x-3=6$. $x-3=6\;\Rightarrow\;x=9$
6. **Step 6: check.** Take a point inside the common region such as $(0,4)$. $0-4=-4<6\ \text{(True)};\quad 4\ge3\ \text{(True)}$

![The solution of the system is the region above both lines (the part shaded for both inequalities).](../../images-shared/chart/cef95928208a0cac.png)

*The solution of the system is the region above both lines (the part shaded for both inequalities).*

\text{Region above the dashed line }y=x-6\text{ and on or above the solid line }y=3

**Book answer.** Describe the steps (no numerical answer in the key).

### Q2

Tell whether the ordered pair is a solution of the system of inequalities.

**Solution**

**Method.** An ordered pair is a solution of a system only if it satisfies **every** inequality of the system. Substitute the pair into each inequality in turn; stop as soon as one is false.

**a. $(3,1),(0,0),(-3,1),(4,1)$; $\ x+y<1,\ x-y<2$**

| Pair | x+y<1 | x-y<2 | Solution? |
| --- | --- | --- | --- |
| $(3,1)$ | $3+1=4<1$ (False) |  | No |
| $(0,0)$ | $0<1$ (True) | $0<2$ (True) | Yes |
| $(-3,1)$ | $-3+1=-2<1$ (True) | $-3-1=-4<2$ (True) | Yes |
| $(4,1)$ | $4+1=5<1$ (False) |  | No |

1. $(3,1)$ and $(4,1)$ fail $x+y<1$. $(0,0)$ and $(-3,1)$ satisfy both inequalities. Check the second inequality for $(-3,1)$: $x-y=-3-1=-4<2$.

(0,0)\ \text{and}\ (-3,1)

**b. $(1,-1),(4,1),(2,0),(3,2)$; $\ 2x-y\le5,\ x+2y>2$**

| Pair | 2x-y\le5 | x+2y>2 | Solution? |
| --- | --- | --- | --- |
| $(1,-1)$ | $2(1)-(-1)=3\le5$ (True) | $1+2(-1)=-1>2$ (False) | No |
| $(4,1)$ | $8-1=7\le5$ (False) |  | No |
| $(2,0)$ | $4-0=4\le5$ (True) | $2+0=2>2$ (False) | No |
| $(3,2)$ | $6-2=4\le5$ (True) | $3+4=7>2$ (True) | Yes |

1. Only $(3,2)$ satisfies both inequalities. Note that $(2,0)$ gives $2>2$, which is false because the sign is strict.

(3,2)

**Book answer.** a. $(0,0)$ and $(-3,1)$ are solutions; b. $(3,2)$ is a solution

### Q3

Graph the system of inequalities.

**Solution**

**Method.** Graph each inequality on the same axes: draw its boundary (dashed for $<$ or $>$, solid for $\le$ or $\ge$), test a point and shade. The graph of the system is the region where all the shading overlaps. In the graphs below only this common region is shaded.

**a. $-x+y<0$ and $x+y>3$**

1. **Inequality I.** Boundary: $-x+y=0$, that is $y=x$ (dashed, because of $<$). The origin lies on this line, so test $(1,0)$ instead. $-1+0<0\ \text{(True)}\ \Rightarrow\ \text{shade below the line}$
2. **Inequality II.** Boundary: $x+y=3$, that is $y=3-x$ (dashed). Points $(3,0)$ and $(0,3)$. Test $(0,0)$. $0+0>3\ \text{(False)}\ \Rightarrow\ \text{shade above the line}$
3. The lines meet where $y=x$ and $x+y=3$, so $2x=3$. $\left(\tfrac32,\tfrac32\right)$
4. The solution is the region common to both: below $y=x$ and above $y=3-x$ (the wedge on the right). **Check** $(3,1)$: $-3+1=-2<0$ and $3+1=4>3$, both true.

![The shaded region is the solution of the system.](../../images-shared/chart/c457adde1fe4793a.png)

*The shaded region is the solution of the system.*

\text{wedge: }y<x\ \text{and}\ y>3-x

**b. $x-y<0$ and $x+y<1$**

1. **Inequality I.** Boundary: $x-y=0$, that is $y=x$ (dashed). The origin is on the line, so test $(0,1)$ instead. $0-1<0\ \text{(True)}\ \Rightarrow\ \text{shade above the line}$
2. **Inequality II.** Boundary: $x+y=1$, that is $y=1-x$ (dashed). Points $(1,0)$ and $(0,1)$. Test $(0,0)$. $0+0<1\ \text{(True)}\ \Rightarrow\ \text{shade below the line (origin side)}$
3. The lines meet where $y=x$ and $x+y=1$, so $x=\tfrac12$. $\left(\tfrac12,\tfrac12\right)$
4. The solution is the region above $y=x$ and below $y=1-x$ (the wedge on the left). **Check** $(-2,0)$: $-2-0=-2<0$ and $-2+0=-2<1$, both true.

![The shaded region is the solution of the system.](../../images-shared/chart/b7d6ab8f03950d2e.png)

*The shaded region is the solution of the system.*

\text{wedge: }y>x\ \text{and}\ y<1-x

**c. $y-2x\ge3$ and $y-2x\le3$**

1. **Inequality I.** Boundary: $y-2x=3$, that is $y=2x+3$ (solid, because of $\ge$). Test $(0,0)$. $0\ge3\ \text{(False)}\ \Rightarrow\ \text{shade above the line}$
2. **Inequality II.** Boundary: $y-2x=3$, the same line (solid, because of $\le$). Test $(0,0)$. $0\le3\ \text{(True)}\ \Rightarrow\ \text{shade below the line}$
3. The two shaded half-planes lie on opposite sides of the same line. They have only the line in common (the line is solid in both).
4. **Check.** A point on the line, such as $(1,5)$: $5-2=3\ge3$ and $5-2=3\le3$, both true. A point off the line, such as $(0,0)$ or $(0,5)$, fails one of them.

![Both inequalities describe the same line, so the solution of the system is only the points of the line $y-2x=3$.](../../images-shared/chart/704f229cc2aa3116.png)

*Both inequalities describe the same line, so the solution of the system is only the points of the line $y-2x=3$.*

\text{the line }y-2x=3\text{ only}

**d. $y\le-2$ and $x\ge2$**

1. **Inequality I.** Boundary: the horizontal line $y=-2$ (solid, because of $\le$). Test $(0,0)$. $0\le-2\ \text{(False)}\ \Rightarrow\ \text{shade below the line}$
2. **Inequality II.** Boundary: the vertical line $x=2$ (solid, because of $\ge$). Test $(0,0)$. $0\ge2\ \text{(False)}\ \Rightarrow\ \text{shade to the right of the line}$
3. The lines meet at $(2,-2)$. The solution is the region below $y=-2$ and to the right of $x=2$, including both boundary lines. **Check** $(4,-5)$: $-5\le-2$ and $4\ge2$, both true.

![The shaded region is the solution of the system.](../../images-shared/chart/8a3a7207597a12ac.png)

*The shaded region is the solution of the system.*

y\le-2\ \text{and}\ x\ge2

**e. $x>-2$ and $2x+y<3$**

1. **Inequality I.** Boundary: the vertical line $x=-2$ (dashed, because of $>$). Test $(0,0)$. $0>-2\ \text{(True)}\ \Rightarrow\ \text{shade to the right of the line}$
2. **Inequality II.** Boundary: $2x+y=3$, that is $y=3-2x$ (dashed). Points $(0,3)$ and $\left(\tfrac32,0\right)$. Test $(0,0)$. $0+0<3\ \text{(True)}\ \Rightarrow\ \text{shade below the line (origin side)}$
3. The lines meet where $x=-2$: $y=3-2(-2)=7$. $(-2,7)$
4. The solution is the region to the right of $x=-2$ and below $y=3-2x$. **Check** $(0,0)$: $0>-2$ and $0<3$, both true.

![The shaded region is the solution of the system.](../../images-shared/chart/4863998b94f0dc88.png)

*The shaded region is the solution of the system.*

x>-2\ \text{and}\ 2x+y<3

**f. $x+y\le3$ and $x-y\le4$**

1. **Inequality I.** Boundary: $x+y=3$, that is $y=3-x$ (solid). Points $(3,0)$ and $(0,3)$. Test $(0,0)$. $0\le3\ \text{(True)}\ \Rightarrow\ \text{shade the origin side (below the line)}$
2. **Inequality II.** Boundary: $x-y=4$, that is $y=x-4$ (solid). Points $(4,0)$ and $(0,-4)$. Test $(0,0)$. $0\le4\ \text{(True)}\ \Rightarrow\ \text{shade the origin side (above the line)}$
3. Add the two equations $x+y=3$ and $x-y=4$ to find where the lines meet. $2x=7\;\Rightarrow\;x=\tfrac72,\ y=-\tfrac12$
4. The solution is the wedge on the left, below $y=3-x$ and above $y=x-4$, including the boundary lines. **Check** $(0,0)$: $0\le3$ and $0\le4$, true.

![The shaded region is the solution of the system.](../../images-shared/chart/a69f43b006d97090.png)

*The shaded region is the solution of the system.*

y\le3-x\ \text{and}\ y\ge x-4

**g. $y\ge2x+1$ and $y<-x+4$**

1. **Inequality I.** Boundary: $y=2x+1$ (solid, because of $\ge$). Points $(0,1)$ and $(1,3)$. Test $(0,0)$. $0\ge1\ \text{(False)}\ \Rightarrow\ \text{shade above the line (away from the origin)}$
2. **Inequality II.** Boundary: $y=-x+4$ (dashed, because of $<$). Points $(0,4)$ and $(4,0)$. Test $(0,0)$. $0<4\ \text{(True)}\ \Rightarrow\ \text{shade below the line (origin side)}$
3. The lines meet where $2x+1=-x+4$. $3x=3\;\Rightarrow\;x=1,\ y=3,\ \text{point }(1,3)$
4. The solution is the wedge on the left, above the solid line $y=2x+1$ and below the dashed line $y=-x+4$. **Check** $(-3,0)$: $0\ge-5$ and $0<7$, both true.

![The shaded region is the solution of the system.](../../images-shared/chart/eba376ebb4fb0aa0.png)

*The shaded region is the solution of the system.*

y\ge2x+1\ \text{and}\ y<-x+4

**h. $x<8$ and $x-4y\le-8$**

1. **Inequality I.** Boundary: the vertical line $x=8$ (dashed, because of $<$). Test $(0,0)$. $0<8\ \text{(True)}\ \Rightarrow\ \text{shade to the left of the line}$
2. **Inequality II.** Boundary: $x-4y=-8$, that is $y=\dfrac{x+8}{4}$ (solid). Points $(0,2)$ and $(-8,0)$. Test $(0,0)$. $0\le-8\ \text{(False)}\ \Rightarrow\ \text{shade above the line (away from the origin)}$
3. The lines meet at $x=8$: $y=\tfrac{8+8}{4}=4$. $(8,4)$
4. The solution is the region to the left of $x=8$ and above $y=\tfrac{x+8}{4}$. **Check** $(0,5)$: $0<8$ and $0-20=-20\le-8$, both true.

![The shaded region is the solution of the system.](../../images-shared/chart/df0b7f810045bb04.png)

*The shaded region is the solution of the system.*

x<8\ \text{and}\ y\ge\dfrac{x+8}{4}

### Q4

Does the system of inequalities have any solution? $x-y>5$ and $x-y<1$

**Solution**

1. Write each inequality with $y$ on the left. Multiply by $-1$ and reverse the sign, then rearrange. $x-y>5\;\Rightarrow\;y<x-5;\qquad x-y<1\;\Rightarrow\;y>x-1$
2. The boundary lines $y=x-5$ and $y=x-1$ both have slope $1$, so they are **parallel**. The first inequality shades the half-plane below $y=x-5$; the second shades the half-plane above $y=x-1$ (both lines dashed).
3. For any $x$, the line $y=x-5$ is $4$ units below the line $y=x-1$. A point cannot be below the lower line and above the upper line at the same time. $y<x-5<x-1<y$
4. Algebraic check: a solution would need $x-y$ to be greater than $5$ and less than $1$ together, that is $5<x-y<1$, which is impossible.
5. The two shaded regions have no point in common, so the system has no solution. $\text{S.S}=\phi$

![The half-plane $x-y>5$ (below the lower line) and the half-plane $x-y<1$ (above the upper line) do not overlap.](../../images-shared/chart/37763a16791734aa.png)

*The half-plane $x-y>5$ (below the lower line) and the half-plane $x-y<1$ (above the upper line) do not overlap.*

\text{No solution}

**Book answer.** No solution

### Q5

Open-ended question: Describe a real-world situation that can be modelled by a system of linear inequalities. Then write and graph the system of inequalities.

**Solution**

##### Situation

A student has at most Rs. 500 to spend at a bookshop. A pen costs Rs. 20 and a notebook costs Rs. 50. The student wants to buy at least $5$ pens and at least $1$ notebook. How many of each can be bought?

##### The system

1. Let $x$ be the number of pens and $y$ the number of notebooks. $x=\text{pens},\quad y=\text{notebooks}$
2. Money: the cost of $x$ pens and $y$ notebooks is at most Rs. 500. Divide by $10$ to keep the numbers small. $20x+50y\le500\;\Rightarrow\;2x+5y\le50$
3. At least $5$ pens, and at least $1$ notebook. $x\ge5,\qquad y\ge1$
4. The system of linear inequalities is: $\begin{cases}2x+5y\le50\\x\ge5\\y\ge1\end{cases}$

##### Graph

1. Boundary $2x+5y=50$ (solid): points $(25,0)$ and $(0,10)$. Test $(0,0)$: $0\le50$ is true, so shade the origin side (below the line).
2. Boundary $x=5$ (solid), test $(0,0)$: $0\ge5$ is false, so shade to the right of it.
3. Boundary $y=1$ (solid), test $(0,0)$: $0\ge1$ is false, so shade above it.
4. The common region is a triangle. Its corners come from pairs of boundaries: $x=5,\ y=1$ gives $(5,1)$; $x=5$ and $2x+5y=50$ give $(5,8)$; $y=1$ and $2x+5y=50$ give $(22.5,1)$. $(5,1),\ (5,8),\ (22.5,1)$
5. **Check** a point: $(10,5)$, that is $10$ pens and $5$ notebooks: $2(10)+5(5)=45\le50$, $10\ge5$, $5\ge1$. It costs $200+250=$ Rs. $450$, which is allowed.

![The shaded triangle is the set of all possible purchases (feasible region). The point $(10,5)$ is one allowed purchase.](../../images-shared/chart/295308fa88c96a56.png)

*The shaded triangle is the set of all possible purchases (feasible region). The point $(10,5)$ is one allowed purchase.*

2x+5y\le50,\ x\ge5,\ y\ge1

**Book answer.** Open-ended (any correct model).

**Note.** Open-ended: any real-life situation with a correct system and graph earns the marks. Because pens and notebooks are counted in whole numbers, only the points of the triangle with whole-number coordinates are actual purchases.

## Miscellaneous Exercise 4p. 96

Mixed practice: multiple choice on solving linear inequalities, test points and systems; solving and graphing linear inequalities in one variable; graphing inequalities and systems in two variables; and writing the system of inequalities for a given shaded region.

### Q1 (i)

Tick the correct option. The solution of the inequality $6x-7\ge2x+17$ is:

- A. $x<6$
- B. $x\le6$
- C. $x>6$
- **D. $x\ge6$** ← correct answer

**Why**

1. Subtract $2x$ and add $7$ on both sides. $6x-2x\ge17+7\;\Rightarrow\;4x\ge24$
2. Divide by $4$ (positive, so the sign stays). $x\ge6$

The sign $\ge$ includes equality, so $6$ itself is a solution ($36-7=29\ge12+17=29$). That rules out $x>6$ (option C).

**Book answer.** (d)

### Q1 (ii)

The solution of the inequality $x<3$ for $x\in N$ is:

- A. $\{0,1,2\}$
- B. $\{-2,-2,0,1,2\}$
- **C. $\{1,2\}$** ← correct answer
- D. $\{1\}$

**Why**

$N$ is the set of natural numbers $1,2,3,\dots$ (it does not contain $0$ or negative numbers). The natural numbers less than $3$ are $1$ and $2$, so the solution set is $\{1,2\}$. Option A wrongly includes $0$, which is not a natural number; option B contains negative numbers.

**Book answer.** (c)

### Q1 (iii)

In general, we use a test point when graphing the inequality:

- A. $(-1,-1)$
- **B. $(0,0)$** ← correct answer
- C. $(2,2)$
- D. $(-3,-3)$

**Why**

The origin $(0,0)$ is the easiest point to substitute, because every term with $x$ or $y$ becomes $0$. Use it whenever it is not on the boundary line (if the line passes through the origin, choose another point such as $(1,0)$).

**Book answer.** (b)

### Q1 (iv)

The solution of $\dfrac{x}{-2}<3-x$ is:

- A. $x<2$
- **B. $x<6$** ← correct answer
- C. $x>2$
- D. $x<-2$

**Why**

1. Multiply both sides by $-2$. It is negative, so reverse the sign. $x>-2(3-x)=-6+2x$
2. Subtract $2x$ from both sides. $-x>-6$
3. Multiply by $-1$ and reverse the sign again. $x<6$

**Check.** $x=0$: $\tfrac{0}{-2}=0<3$ is true. $x=8$: $-4<-5$ is false. So the solution is $x<6$.

**Book answer.** (b)

### Q1 (v)

Which ordered pair is a solution of the inequality $4x-y\ge3$?

- A. $(0,0)$
- B. $(-1,2)$
- **C. $(1,1)$** ← correct answer
- D. $(0,-2)$

**Why**

| Pair | 4x-y | \ge3 ? |
| --- | --- | --- |
| $(0,0)$ | $0-0=0$ | No |
| $(-1,2)$ | $-4-2=-6$ | No |
| $(1,1)$ | $4-1=3$ | Yes ($3\ge3$) |
| $(0,-2)$ | $0+2=2$ | No |

**Book answer.** (c)

### Q1 (vi)

Which ordered pair is a solution of the system $2x-y\le5$ and $x+2y>2$?

- A. $(1,-1)$
- B. $(4,1)$
- C. $(2,0)$
- **D. $(3,2)$** ← correct answer

**Why**

| Pair | 2x-y\le5 | x+2y>2 | Both? |
| --- | --- | --- | --- |
| $(1,-1)$ | $3\le5$ true | $-1>2$ false | No |
| $(4,1)$ | $7\le5$ false |  | No |
| $(2,0)$ | $4\le5$ true | $2>2$ false | No |
| $(3,2)$ | $4\le5$ true | $7>2$ true | Yes |

**Book answer.** (d)

### Q1 (vii)

The solution for $-5x\ge-80$ is:

- A. $\{x\mid x<16\}$
- **B. $\{x\mid x\le16\}$** ← correct answer
- C. $\{x\mid x>16\}$
- D. $\{x\mid x\ge16\}$

**Why**

1. Divide both sides by $-5$. It is negative, so reverse the sign $\ge$ to $\le$. $x\le\dfrac{-80}{-5}=16$

Dividing by a negative number without reversing the sign would give option D, the common mistake. **Check.** $x=16$: $-80\ge-80$ true; $x=0$: $0\ge-80$ true.

**Book answer.** (b)

### Q1 (viii)

$(7,-2)$ is a solution of the inequality:

- A. $x-y<-4$
- B. $2x+y<10$
- **C. $x+10y<1$** ← correct answer
- D. $-x-y>-3$

**Why**

| Inequality | Substitute x=7,\ y=-2 | True? |
| --- | --- | --- |
| $x-y<-4$ | $7+2=9<-4$ | No |
| $2x+y<10$ | $14-2=12<10$ | No |
| $x+10y<1$ | $7-20=-13<1$ | Yes |
| $-x-y>-3$ | $-7+2=-5>-3$ | No |

**Book answer.** (c)

### Q2

Solve the inequality and graph the solution. $\dfrac23x-4\ge1$

**Solution**

1. Add $4$ to both sides. $\dfrac23x\ge5$
2. Multiply both sides by $\tfrac32$ (positive, the sign stays). $x\ge5\times\dfrac32=\dfrac{15}{2}$
3. $\dfrac{15}{2}=7.5$. **Check.** $x=7.5$: $\tfrac23(7.5)-4=1\ge1$ true; $x=9$: $6-4=2\ge1$ true; $x=6$: $0\ge1$ false.


![Number line with a closed circle at 15 over 2 and a thick ray going right.](images/unit-4-linear-and-quadratic-inequalities-fig51.svg)

*Closed circle at \tfrac{15}{2}=7.5 , ray to the right.*


x\ge\dfrac{15}{2}

**Book answer.** $x\ge\dfrac{15}{2}$

### Q3

Solve the inequality and graph the solution. $1-3x\le-14+2x$

**Solution**

1. Subtract $2x$ from both sides. $1-5x\le-14$
2. Subtract $1$ from both sides. $-5x\le-15$
3. Divide both sides by $-5$. It is negative, so reverse the sign. $x\ge3$
4. **Check.** $x=3$: $1-9=-8\le-14+6=-8$ true; $x=0$: $1\le-14$ false.


![Number line with a closed circle at 3 and a thick ray going right.](images/unit-4-linear-and-quadratic-inequalities-fig52.svg)

*Closed circle at 3 , ray to the right.*


x\ge3

**Book answer.** $x\ge3$

### Q4

Solve the inequality and graph the solution. $7(x-1)>-8+7x$

**Solution**

1. Remove the bracket on the left. $7x-7>-8+7x$
2. Subtract $7x$ from both sides. The $x$ terms cancel. $-7>-8$
3. The statement $-7>-8$ is true (since $-7$ is to the right of $-8$) whatever $x$ is. So every real number is a solution. $\text{solution set}=\mathbb{R}$
4. **Check.** $x=0$: $-7>-8$ true. $x=5$: $28>27$ true.


![Number line with the whole line marked.](images/unit-4-linear-and-quadratic-inequalities-fig53.svg)

*Every real number is a solution.*


x\in\mathbb{R}\ \text{(all real numbers)}

**Book answer.** No solution

**Note.** The key prints "No solution", but $7x-7>7x-8$ reduces to $-7>-8$, which is always true, so every real number is a solution (checked with $x=0$ and $x=5$). "No solution" would be correct only if the reduced statement were false, such as $-8>-7$.

### Q5

Solve the inequality and graph the solution. $-3(2x-1)\ge1-8x$

**Solution**

1. Remove the bracket on the left. $-6x+3\ge1-8x$
2. Add $8x$ to both sides and subtract $3$ from both sides. $-6x+8x\ge1-3\;\Rightarrow\;2x\ge-2$
3. Divide both sides by $2$. $x\ge-1$
4. **Check.** $x=-1$: $-3(-3)=9\ge1+8=9$ true; $x=-3$: $-3(-7)=21\ge25$ false.


![Number line with a closed circle at minus 1 and a thick ray going right.](images/unit-4-linear-and-quadratic-inequalities-fig54.svg)

*Closed circle at -1 , ray to the right.*


x\ge-1

**Book answer.** $x\ge-1$

### Q6

Graph on a plane. $y>2x$

**Solution**

1. **Step I: boundary.** Replace the sign by $=$. $y=2x$
2. Two points on the line. $(0,0)\ \text{and}\ (1,2)$
3. The sign is $<$ or $>$, so draw a **dashed line**.
4. **Step II: test a point.** $(0,1):\ 1>2(0)=0\ \text{(True)}$
5. **Step III: shade.** The origin is on the boundary line, so it cannot be the test point. $(0,1)$ gives a true statement, so shade the side that contains $(0,1)$: the region above the line.

![The shaded half-plane is the graph of $y>2x$.](../../images-shared/chart/98b582833a6f129f.png)

*The shaded half-plane is the graph of $y>2x$.*

\text{Shaded half-plane of }y>2x

**Book answer.** Graph shown in the key (agrees).

### Q7

Graph on a plane. $y<3x$

**Solution**

1. **Step I: boundary.** Replace the sign by $=$. $y=3x$
2. Two points on the line. $(0,0)\ \text{and}\ (1,3)$
3. The sign is $<$ or $>$, so draw a **dashed line**.
4. **Step II: test a point.** $(1,0):\ 0<3(1)=3\ \text{(True)}$
5. **Step III: shade.** The origin is on the boundary line, so test $(1,0)$ instead. It gives a true statement, so shade the side that contains $(1,0)$: the region below the line.

![The shaded half-plane is the graph of $y<3x$.](../../images-shared/chart/a6e5381ac01ea3ca.png)

*The shaded half-plane is the graph of $y<3x$.*

\text{Shaded half-plane of }y<3x

**Book answer.** Graph shown in the key (agrees).

### Q8

Graph on a plane. $y\ge-5$

**Solution**

1. **Step I: boundary.** Replace the sign by $=$. $y=-5$
2. Two points on the line. $\text{a horizontal line through }(0,-5)$
3. The sign is $\le$ or $\ge$, so draw a **solid line**.
4. **Step II: test a point.** $(0,0):\ 0\ge-5\ \text{(True)}$
5. **Step III: shade.** The test point $(0,0)$ is a solution, so shade the side that contains the origin: everything on or above the line $y=-5$.

![The shaded half-plane is the graph of $y\ge-5$.](../../images-shared/chart/74b3f371cc075309.png)

*The shaded half-plane is the graph of $y\ge-5$.*

\text{Shaded half-plane of }y\ge-5

**Book answer.** Graph shown in the key (agrees).

### Q9

Graph on a plane. $x\le6$

**Solution**

1. **Step I: boundary.** Replace the sign by $=$. $x=6$
2. Two points on the line. $\text{a vertical line through }(6,0)$
3. The sign is $\le$ or $\ge$, so draw a **solid line**.
4. **Step II: test a point.** $(0,0):\ 0\le6\ \text{(True)}$
5. **Step III: shade.** The test point $(0,0)$ is a solution, so shade the side that contains the origin: everything on or to the left of the line $x=6$.

![The shaded half-plane is the graph of $x\le6$.](../../images-shared/chart/ff319481ec8f77f3.png)

*The shaded half-plane is the graph of $x\le6$.*

\text{Shaded half-plane of }x\le6

**Book answer.** Graph shown in the key (agrees).

### Q10

Graph the system of inequalities. $3x+4y\ge12$ and $5x+6y\le30$

**Solution**

1. **Inequality I.** Boundary $3x+4y=12$ (solid, $\ge$): intercepts $(4,0)$ and $(0,3)$. Test $(0,0)$. $0\ge12\ \text{(False)}\ \Rightarrow\ \text{shade away from the origin (above the line)}$
2. **Inequality II.** Boundary $5x+6y=30$ (solid, $\le$): intercepts $(6,0)$ and $(0,5)$. Test $(0,0)$. $0\le30\ \text{(True)}\ \Rightarrow\ \text{shade the origin side (below the line)}$
3. The solution is the band between the two lines: above the first and below the second. (The lines are not parallel; they meet far away at $(24,-15)$, so in the window the band widens to the left.)
4. **Check** $(0,4)$: $0+16=16\ge12$ and $0+24=24\le30$, both true.

![The shaded region is the solution of the system.](../../images-shared/chart/98da3be447c95d12.png)

*The shaded region is the solution of the system.*

3x+4y\ge12\ \text{and}\ 5x+6y\le30

**Book answer.** Graph shown in the key (agrees).

### Q11

Graph the system of inequalities. $y-x\ge1$ and $y-4\le4$

**Solution**

1. **Inequality I.** Boundary $y-x=1$, that is $y=x+1$ (solid, $\ge$). Points $(0,1)$ and $(-1,0)$. Test $(0,0)$. $0\ge1\ \text{(False)}\ \Rightarrow\ \text{shade above the line}$
2. **Inequality II.** Add $4$ to both sides to see the line clearly: $y\le8$. Boundary: the horizontal line $y=8$ (solid). Test $(0,0)$. $0-4\le4\ \text{(True)}\ \Rightarrow\ \text{shade below the line}$
3. The lines meet where $x+1=8$. $(7,8)$
4. The solution is the region above $y=x+1$ and below $y=8$ (a wedge opening to the left). **Check** $(0,5)$: $5-0=5\ge1$ and $5-4=1\le4$, both true.

![The shaded region is the solution of the system.](../../images-shared/chart/30d78b56a5f08530.png)

*The shaded region is the solution of the system.*

y\ge x+1\ \text{and}\ y\le8

**Book answer.** Graph shown in the key (agrees).

### Q12

Graph the system of inequalities. $8x+5y\le40$ and $x\ge0$

**Solution**

1. **Inequality I.** Boundary $8x+5y=40$ (solid, $\le$): intercepts $(5,0)$ and $(0,8)$. Test $(0,0)$. $0\le40\ \text{(True)}\ \Rightarrow\ \text{shade the origin side (below the line)}$
2. **Inequality II.** Boundary $x=0$, the $y$-axis (solid, $\ge$). Test $(1,0)$ (the origin is on the line). $1\ge0\ \text{(True)}\ \Rightarrow\ \text{shade to the right of the }y\text{-axis}$
3. The solution is the region to the right of (and on) the $y$-axis and below (and on) the line $8x+5y=40$. The two lines meet at $(0,8)$.
4. **Check** $(1,1)$: $8+5=13\le40$ and $1\ge0$, both true.

![The shaded region is the solution of the system.](../../images-shared/chart/98cdf374bf4c0d03.png)

*The shaded region is the solution of the system.*

8x+5y\le40\ \text{and}\ x\ge0

**Book answer.** Graph shown in the key (agrees).

### Q13

Graph the system of inequalities. $2x+y\le12$ and $y\ge0$

**Solution**

1. **Inequality I.** Boundary $2x+y=12$ (solid, $\le$): intercepts $(6,0)$ and $(0,12)$. Test $(0,0)$. $0\le12\ \text{(True)}\ \Rightarrow\ \text{shade the origin side (below the line)}$
2. **Inequality II.** Boundary $y=0$, the $x$-axis (solid, $\ge$). Test $(0,1)$ (the origin is on the line). $1\ge0\ \text{(True)}\ \Rightarrow\ \text{shade above the }x\text{-axis}$
3. The solution is the region on or above the $x$-axis and on or below the line $2x+y=12$. The lines meet at $(6,0)$.
4. **Check** $(1,1)$: $2+1=3\le12$ and $1\ge0$, both true.

![The shaded region is the solution of the system.](../../images-shared/chart/02d7bd9664eec2c9.png)

*The shaded region is the solution of the system.*

2x+y\le12\ \text{and}\ y\ge0

**Book answer.** Graph shown in the key (agrees).

### Q14

Write a system of inequalities for the shaded region described. The shaded region is a rectangle with vertices $(2,1)$, $(2,4)$, $(6,4)$ and $(6,1)$.

**Solution**

1. The two vertical sides lie on the lines through $(2,1),(2,4)$ and $(6,1),(6,4)$, so their equations are $x=2$ and $x=6$. $x=2,\quad x=6$
2. The two horizontal sides lie on the lines through $(2,1),(6,1)$ and $(2,4),(6,4)$, so their equations are $y=1$ and $y=4$. $y=1,\quad y=4$
3. The rectangle is on or to the right of $x=2$ and on or to the left of $x=6$ (the sides belong to the region, so use $\le$ and $\ge$). $2\le x\le6$
4. It is on or above $y=1$ and on or below $y=4$. $1\le y\le4$
5. **Check** the centre $(4,2.5)$: $2\le4\le6$ and $1\le2.5\le4$, true. A point outside, such as $(7,2)$, fails $x\le6$.

![The rectangle with vertices $(2,1)$, $(2,4)$, $(6,4)$, $(6,1)$ is the region $2\le x\le6$, $1\le y\le4$.](../../images-shared/chart/0280599c00922fc6.png)

*The rectangle with vertices $(2,1)$, $(2,4)$, $(6,4)$, $(6,1)$ is the region $2\le x\le6$, $1\le y\le4$.*

x\ge2,\ x\le6,\ y\ge1,\ y\le4

**Book answer.** $2\le x\le4$, $1\le y\le4$

**Note.** The key prints $2\le x\le4$, but the vertices have $x=2$ and $x=6$, so the correct bound is $2\le x\le6$ (the key has a slip in the upper limit of $x$).

### Q15

Write a system of inequalities for the shaded region described. The shaded region is a triangle with vertices at $(3,0)$, $(3,2)$ and $(0,-2)$.

**Solution**

1. A triangle has three sides, so the system has three inequalities, one for each side. Find the equation of each side.
2. Side through $(3,0)$ and $(3,2)$: both points have $x=3$, so it is a vertical line. $x=3$
3. Side through $(0,-2)$ and $(3,0)$: slope $=\dfrac{0-(-2)}{3-0}=\dfrac23$ and the $y$-intercept is $-2$. $y=\dfrac23x-2$
4. Side through $(0,-2)$ and $(3,2)$: slope $=\dfrac{2-(-2)}{3-0}=\dfrac43$ and the $y$-intercept is $-2$. $y=\dfrac43x-2$
5. Decide the inequality sign for each side using a point inside the triangle, for example $(2,0)$ (it lies inside: it is between the two slanting sides, to the left of $x=3$).
6. Side $x=3$: the interior point has $x=2$, which is less than $3$. $x\le3$
7. Side $y=\tfrac23x-2$: at $x=2$ this gives $-\tfrac23$, and the point has $y=0$, which is above it. $y\ge\dfrac23x-2$
8. Side $y=\tfrac43x-2$: at $x=2$ this gives $\tfrac23$, and the point has $y=0$, which is below it. $y\le\dfrac43x-2$
9. The sides belong to the region, so all signs include equality. **Check** $(3,1)$ on the boundary: $3\le3$, $1\ge0$ and $1\le2$, all true.

![The triangle with vertices $(3,0)$, $(3,2)$, $(0,-2)$.](../../images-shared/chart/44d83824c9f8173e.png)

*The triangle with vertices $(3,0)$, $(3,2)$, $(0,-2)$.*

x\le3,\ \ y\ge\dfrac23x-2,\ \ y\le\dfrac43x-2

**Book answer.** $x\ge3$, $y\ge\tfrac23x-2$, $y\le\tfrac43x-2$

**Note.** The key prints $x\ge3$ for the first inequality. The triangle lies to the left of the line $x=3$ (its vertex $(0,-2)$ has $x=0<3$), so the correct inequality is $x\le3$. The other two inequalities agree with the key.

## FBISE 2026 questions

Questions from the FBISE SSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### FBISE SSC-II 2026 Annual I, Set B, MCQ 5 · 1 mark

The solution of $|x| < 3$ is:

- A. $x \geq 3$
- B. $x > 3$
- C. $x \leq -3$
- **D. $-3 < x < 3$** ← correct answer

**Why**

$|x|$ is the distance of $x$ from $0$. Distance less than $3$ means $x$ lies within $3$ units of $0$ on both sides, so $-3<x<3$ (an 'and' statement, one connected piece).

Options A, B and C each describe numbers far from $0$ (the $\geq$ form), or only one side; they belong to $|x|\geq3$, not to $|x|<3$.

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (iv) · 4 marks

a. Solve the given equation. b. Express the solution on a number line. $\left|\dfrac{2x-4}{6}\right|=\dfrac43\ ;\ x\in R$

**Solution**

**a. Solve $\left|\dfrac{2x-4}{6}\right|=\dfrac43$, $x\in R$.**

1. $|A|=a$ (with $a>0$) means $A=a$ or $A=-a$. Here $A=\dfrac{2x-4}{6}$ and $a=\dfrac43$, so there are two equations. $\dfrac{2x-4}{6}=\dfrac43\quad\text{or}\quad\dfrac{2x-4}{6}=-\dfrac43$
2. Multiply both sides of each equation by $6$. $2x-4=8\quad\text{or}\quad2x-4=-8$
3. Add $4$ to both sides. $2x=12\quad\text{or}\quad2x=-4$
4. Divide by $2$. $x=6\quad\text{or}\quad x=-2$
5. **Check.** For $x=6$: $\left|\dfrac{12-4}{6}\right|=\dfrac86=\dfrac43$. For $x=-2$: $\left|\dfrac{-4-4}{6}\right|=\dfrac86=\dfrac43$. Both satisfy the equation.

x=-2\ \text{or}\ x=6

**b. Express the solution on a number line.**

The solution set is $\{-2,6\}$: just two points, so each is shown by a closed (filled) circle and nothing in between is shaded.


![Number line with closed circles at minus 2 and at 6 only.](images/unit-4-linear-and-quadratic-inequalities-fig55.svg)

*Solution set \{-2,\ 6\} : two separate points.*


\{-2,\,6\}

x=-2\ \text{or}\ x=6

**Note.** Marking: the two equations $A=\pm a$ (1), the two values of $x$ (1), and the number line with two closed circles (2).

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (ix) · 4 marks

Shade the region bounded by the linear inequalities $x+y\le6$, $x-y\ge-7$; $x,y\in R$.

**Solution**

1. **Inequality I,** $x+y\le6$. Boundary: $x+y=6$, that is $y=6-x$ (solid, because of $\le$). Points $(0,6)$ and $(6,0)$. Test $(0,0)$. $0+0\le6\ \text{(True)}\ \Rightarrow\ \text{shade the origin side (below the line)}$
2. **Inequality II,** $x-y\ge-7$. Boundary: $x-y=-7$, that is $y=x+7$ (solid, because of $\ge$). Points $(0,7)$ and $(-7,0)$. Test $(0,0)$. $0-0\ge-7\ \text{(True)}\ \Rightarrow\ \text{shade the origin side (below the line)}$
3. Add the equations $x+y=6$ and $x-y=-7$ to find where the boundary lines meet. $2x=-1\;\Rightarrow\;x=-\tfrac12,\ y=\tfrac{13}{2},\ \text{point }\left(-\tfrac12,\tfrac{13}{2}\right)$
4. The solution region is the part of the plane below both lines: a downward-opening wedge with its corner at $\left(-\tfrac12,\tfrac{13}{2}\right)$, including both boundary lines. **Check** $(0,0)$: $0\le6$ and $0\ge-7$, both true; a point outside, $(0,8)$, fails $x+y\le6$.

![The shaded region is the solution of $x+y\le6$ and $x-y\ge-7$. Both boundary lines are solid.](../../images-shared/chart/6db7f6502a28b844.png)

*The shaded region is the solution of $x+y\le6$ and $x-y\ge-7$. Both boundary lines are solid.*

y\le6-x\ \text{and}\ y\le x+7

**Note.** Marking: each boundary line with the correct solid or dashed style (1 each) and the correct shading of the common region (2). Graph paper is not necessary; a neat grid of your own is accepted.

### FBISE SSC-II 2026 Annual I, Set D, MCQ 5 · 1 mark

The solution of $|x - 2| = 4$ is:

- A. $x = 6$ or $x = 2$
- B. $x = 6$
- **C. $x = 6$ or $x = -2$** ← correct answer
- D. $x = 2$

**Why**

$|x-2|=4$ means $x-2=4$ or $x-2=-4$. So $x=6$ or $x=-2$. Check: $|6-2|=4$ and $|-2-2|=|-4|=4$.

Option B keeps only the positive case. Option A mixes up the centre $2$ with a solution: $|2-2|=0\neq4$.

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (iv) · 4 marks

a. Solve the inequality and b. express the solution in interval notation. $\dfrac{|x+2|}{3}\le6;\ x\in R$

**Solution**

**a. Solve $\dfrac{|x+2|}{3}\le6$, $x\in R$.**

1. Multiply both sides by $3$ (a positive number, so the symbol stays) to get the absolute value alone. $|x+2|\le18$
2. Use $|A|\le a\iff-a\le A\le a$. $-18\le x+2\le18$
3. Subtract $2$ from every part. $-20\le x\le16$
4. **Check.** $x=0$: $\dfrac{|2|}{3}=\dfrac23\le6$, true. $x=17$: $\dfrac{19}{3}\approx6.33>6$, so numbers beyond $16$ are rightly excluded.

-20\le x\le16

**b. Express the solution in interval notation.**

In interval notation a square bracket means the end point is included and a round bracket means it is not. The inequality has $\le$ at both ends, so both end points belong to the solution and both brackets are square.

> [-20,\ 16]
>


![Number line with closed circles at minus 20 and 16 and a thick segment between them.](images/unit-4-linear-and-quadratic-inequalities-fig56.svg)

*Solution set \{x:-20\le x\le16\} , which is the interval [-20,16] .*


[-20,\ 16]

[-20,\ 16]

**Note.** Interval notation is not used in the book's exercise, which writes the answer as $-20\le x\le16$. Both forms mean the same and either is accepted, but the paper asks for the interval form in part b.

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (ix) · 4 marks

Determine the solution region for the inequalities $x+y\ge-5$, $x-y\ge5$; $x,y\in R$.

**Solution**

1. **Inequality I,** $x+y\ge-5$. Boundary: $x+y=-5$, that is $y=-x-5$ (solid, because of $\ge$). Points $(-5,0)$ and $(0,-5)$. Test $(0,0)$. $0+0\ge-5\ \text{(True)}\ \Rightarrow\ \text{shade the origin side (above the line)}$
2. **Inequality II,** $x-y\ge5$. Boundary: $x-y=5$, that is $y=x-5$ (solid). Points $(5,0)$ and $(0,-5)$. Test $(0,0)$. $0-0\ge5\ \text{(False)}\ \Rightarrow\ \text{shade the side away from the origin (below the line)}$
3. Add the equations $x+y=-5$ and $x-y=5$ to find where the boundary lines meet. $2x=0\;\Rightarrow\;x=0,\ y=-5,\ \text{point }(0,-5)$
4. The solution region is above $y=-x-5$ and below $y=x-5$: a wedge opening to the right with its corner at $(0,-5)$, including both boundary lines. **Check** $(5,-5)$: $5-5=0\ge-5$ and $5+5=10\ge5$, both true. The origin fails the second inequality, so it is outside the region.

![The shaded region is the solution of $x+y\ge-5$ and $x-y\ge5$. Both boundary lines are solid.](../../images-shared/chart/28a9cb2bbef1aeb1.png)

*The shaded region is the solution of $x+y\ge-5$ and $x-y\ge5$. Both boundary lines are solid.*

y\ge-x-5\ \text{and}\ y\le x-5

**Note.** Marking: each boundary line with the correct style (1 each) and the correct shading of the common region (2).

### FBISE SSC-II 2026 Annual I, Set M, MCQ 10 · 1 mark

The solution of $|x| \geq 4$ is:

- A. $-4 \leq x \leq 4$
- B. $x > 4$
- C. $x < -4$
- **D. $x \leq -4$ or $x \geq 4$** ← correct answer

**Why**

$|x|\geq4$ means $x$ is at least $4$ units from $0$: either $x\geq4$ or $x\leq-4$ (an 'or' statement, two separate pieces).

Option A is the answer to $|x|\leq4$. Options B and C each give only one of the two pieces and also leave out the end points $4$ and $-4$, which satisfy $\geq$.

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (iv) · 4 marks

Shade the solution region bounded by the linear inequalities $2x-3y\le-12$, $2x+3y\ge12$.

**Solution**

1. **Inequality I,** $2x-3y\le-12$. Boundary: $2x-3y=-12$, that is $y=\tfrac23x+4$ (solid, because of $\le$). Points $(0,4)$ and $(-6,0)$. Test $(0,0)$. $0\le-12\ \text{(False)}\ \Rightarrow\ \text{shade the side away from the origin (above the line)}$
2. **Inequality II,** $2x+3y\ge12$. Boundary: $2x+3y=12$, that is $y=4-\tfrac23x$ (solid). Points $(0,4)$ and $(6,0)$. Test $(0,0)$. $0\ge12\ \text{(False)}\ \Rightarrow\ \text{shade the side away from the origin (above the line)}$
3. Add the equations $2x-3y=-12$ and $2x+3y=12$ to find where the boundary lines meet. $4x=0\;\Rightarrow\;x=0,\ y=4,\ \text{point }(0,4)$
4. The solution region lies above both lines: an upward-opening wedge with its corner at $(0,4)$, including both boundary lines. **Check** $(0,8)$: $0-24=-24\le-12$ and $0+24=24\ge12$, both true. The origin fails both inequalities.

![The shaded region is the solution of $2x-3y\le-12$ and $2x+3y\ge12$. Both boundary lines are solid.](../../images-shared/chart/7b166355bde8f1e2.png)

*The shaded region is the solution of $2x-3y\le-12$ and $2x+3y\ge12$. Both boundary lines are solid.*

y\ge\tfrac23x+4\ \text{and}\ y\ge4-\tfrac23x

**Note.** Marking: each boundary line with the correct style (1 each) and the correct shading of the common region (2).

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (viii) · 4 marks

Solve the given inequality and represent the solution set on a number line. $|2x-1|\le|x+4|;\ x\in R$

**Solution**

1. Both sides are absolute values, hence both are $\ge0$. For non-negative numbers, $|A|\le|B|$ holds exactly when $|A|^2\le|B|^2$. Since $|A|^2=A^2$, squaring both sides is allowed, and the absolute value signs disappear. $|2x-1|\le|x+4|\iff(2x-1)^2\le(x+4)^2$
2. Expand both squares. $4x^2-4x+1\le x^2+8x+16$
3. Bring every term to the left side to get a quadratic inequality. $3x^2-12x-15\le0$
4. Divide by $3$ (positive, so the symbol stays) and factorise. $x^2-4x-5\le0\quad\Rightarrow\quad(x-5)(x+1)\le0$
5. The critical points are $x=-1$ and $x=5$. They split the number line into three regions. Test one point in each, as in the test points method. $x=-2:\ (-7)(-1)=7>0;\quad x=0:\ (-5)(1)=-5\le0;\quad x=6:\ (1)(7)=7>0$
6. Only the middle region satisfies $\le0$. The symbol includes equality, so the critical points belong to the solution. $-1\le x\le5$
7. **Check.** $x=0$: $|-1|=1\le|4|=4$, true. $x=5$: $|9|=9\le|9|=9$, true. $x=-1$: $|-3|=3\le|3|=3$, true. $x=-2$: $|-5|=5\le|2|=2$, false, as expected.

Representing the solution on a number line: closed circles at $-1$ and $5$ (the end points are included) and the segment between them shaded.


![Number line with closed circles at minus 1 and 5 and a thick segment between them.](images/unit-4-linear-and-quadratic-inequalities-fig57.svg)

*Solution set \{x:-1\le x\le5\} .*


-1\le x\le5

**Note.** Marking: removing the absolute value signs correctly (1), reducing to $(x-5)(x+1)\le0$ (1), the solution $-1\le x\le5$ (1) and the number line (1). The book's absolute value inequalities have one absolute value sign; here both sides have one, so the squaring step $|A|^2=A^2$ is used to reach a quadratic inequality.

## Exam focus

1. Shade the region of a system of two linear inequalities, for example $x+y\le6$ and $x-y\ge-7$. (short) Asked in all three 2026 sets as a 4-mark question (Set B Q.2 (ix), Set D Q.2 (ix), Set M Q.2 (iv)). Find each boundary, test the origin, find the corner by adding the equations, shade the common part. Exercise 4.4 question 3 practises exactly this. Go to answer
2. Solve an absolute value inequality of the form $|A|\le a$ or $|A|\ge a$ (also with a fraction such as $\dfrac{|x+2|}{3}\le6$) and write or draw the solution. (short) Set D Q.2 (iv) (4 marks, with interval notation) and the MCQs Set B MCQ 5 ($|x|<3$) and Set M MCQ 10 ($|x|\ge4$). Remember: $\le$ and $<$ give 'between', $\ge$ and $>$ give 'outside'. Go to answer
3. Solve an absolute value equation $|A|=a$ and show the solution points on a number line. (short) Set B Q.2 (iv) (4 marks: solve $\left|\dfrac{2x-4}{6}\right|=\dfrac43$, then the number line) and Set D MCQ 5 ($|x-2|=4$). Two cases, $A=a$ and $A=-a$, then check. Go to answer
4. Solve an inequality with an absolute value on both sides, such as $|2x-1|\le|x+4|$. (short) Set M Q.2 (viii), 4 marks. Square both sides, reduce to a quadratic inequality and use the test points method. Go to answer
5. Solve a quadratic inequality such as $x^2-4x-12>0$ by finding the critical points and testing a point in each region. (problem) Not asked as a separate question in the 2026 papers, but it is the base of the squared absolute value method used in Set M Q.2 (viii) and fills Exercise 4.1 questions 11 to 16. Go to answer
6. Solve and graph a linear inequality in one variable, reversing the symbol when multiplying or dividing by a negative number. (problem) The first skill of the unit (Exercise 4.1 questions 1 to 6, Review exercise 4 questions 2 to 5). No direct question in the 2026 papers, but every other answer uses it. Go to answer
7. Graph a linear inequality in two variables: boundary line (solid or dashed), test point, shading. (problem) Exercise 4.2 questions 7 to 14. Each 2026 region question needs it twice, and the solid or dashed line earns marks. Go to answer
8. Decide whether an ordered pair is a solution of an inequality or of a system, and whether a system has any solution. (short) Exercise 4.2 questions 1 to 6, Exercise 4.4 questions 2 and 4. A quick check also catches shading mistakes in the 2026-style region questions. Go to answer

