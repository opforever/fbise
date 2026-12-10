# Mathematics, Class 10 — Vectors in plane

*Class 10 Mathematics, unit 7, book pages 140–159*


Part of **[Mathematics, Class 10](https://fbisefold.vercel.app/maths-10)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/maths-10/unit-7-vectors-in-plane>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

A vector is a quantity with both magnitude and direction, drawn as an arrow in the plane. This unit writes vectors in component form [x, y] and as x^ + y^, finds magnitude and unit vectors, and adds, subtracts and scales them. It uses vectors for translations, for splitting forces and velocities into components, for dividing a line segment in a given ratio, and for proving facts about triangles and quadrilaterals. These ideas are the basis of the physics of forces, motion, flight and navigation.

### Learning outcomes (10)

- Introduce rectangular coordinate system in a plane.
- Represent a vector as a directed line segment.
- Express a vector in terms of two non-zero and non-parallel coplanar vectors.
- Express a vector in terms of position vector.
- Express translation by a vector.
- Find the magnitude of a vector.
- Add and subtract vectors.
- Multiply a vector by a scalar.
- Solve geometrical problems involving the use of a vector.
- Apply concepts of vectors in geometrical problems such as parallel and perpendicular lines in geometrical shapes, vector projectile motion, crosswinds aviation, military usage, designing roller coasters.

## Introduction of vectors

Physical quantities are of two kinds, called **scalars** and **vectors**. Telling them apart is the first idea of this unit, because a vector needs more information than a scalar.

- **Scalar** — A physical quantity that has **magnitude only** is called a scalar quantity. It is completely specified by a number along with a unit. Examples: mass, time, speed, density, work, distance, length, perimeter, area, volume.
- **Vector** — A physical quantity that has **both magnitude and direction** is called a vector quantity. Examples: weight, displacement, momentum, force, velocity, acceleration, electric field.

Think of a walker moving at 10 km/h. If we only say "10 km/h", that is a speed, a scalar. If we say "10 km/h up the hill", the direction is included, so it is a velocity, a vector.

> **Remember**
> A scalar needs only a number and a unit (for example
>
> 5 kg
>
> ). A vector needs a number, a unit
>
> and
>
> a direction (for example
>
> 5 km
>
> east).
>

#### Class activity: scalar or vector?

Each quantity of the table is sorted by asking one question: is a direction given or needed?

**Class activity of the book, completed**

| S. No | Quantity | Category | Reason |
| --- | --- | --- | --- |
| 1 | 7 m | Scalar | A length: magnitude only. |
| 2 | 40 m/s, West | Vector | A velocity: speed with a direction. |
| 3 | 144 square metre | Scalar | An area: magnitude only. |
| 4 | 32^{∘}C | Scalar | A temperature: a number with a unit. |
| 5 | 98 newtons | Vector | A force. Here only the magnitude is quoted, but force always has a direction. |
| 6 | 6540 calories | Scalar | An amount of energy: magnitude only. |
| 7 | 5 km, East | Vector | A displacement: length with a direction. |

> **Tip**
> A quick test: if the quantity can point somewhere (east, up, along a force line), it is a vector. If it only says "how much", it is a scalar. Words such as east, north, upwards or "at
>
> 30^{∘}
>
> to the horizontal" show a vector.
>

### Geometrical representation of a vector

Geometrically a vector is represented by a **line segment with an arrow head** at one end (a ray). The **length** of the line segment describes the **magnitude** and the **arrow head** shows the **direction** of the vector.


![A line segment from A at the lower left to B at the upper right with an arrow head at B, labelled tail at A and head at B.](images/unit-7-vectors-in-plane-fig01.svg)

*Figure 7.1: the vector A B . The end A is the tail (initial point) and the end B is the head (terminal point, with the arrow head).*


The end A of the ray AB is called the **tail** or the **initial point** of the vector and the end B is the **terminal point**, the one carrying the arrow head. The vector is denoted by AB.

Vectors are usually denoted by bold face letters a, b, c or by a, b, c or by underlined letters a, b, c. In handwriting we write a (or a). The magnitude of a is written ∣a∣.

> **Common mistake**
> AB
>
> and
>
> BA
>
> are
>
> not
>
> the same vector. They have the same length but opposite directions, because the tail and the head are swapped.
>

> **In the exam**
> In FBISE papers the short MCQs of this unit often ask which quantities are scalars or vectors and which symbol is not a vector symbol. Remember that
>
> ∣a∣
>
> is the magnitude, a scalar, so it is not a symbol for the vector itself.
>

## Position vector · Often examined

Before we can add or subtract vectors in a plane we need a way to say **where** a point is. We fix a point O, called the origin, and describe every other point by the vector that goes from O to it.

- **Position vector** — The vector used to specify the position of a point P with respect to the origin O is called the position vector of P. Its tail is at the origin and its head is at the point P. Thus OP is the position vector of the point P with respect to O.


![Axes with origin O; an arrow from O to the point P in the upper right.](images/unit-7-vectors-in-plane-fig02.svg)

*Figure 7.2: the position vector O P of the point P. The tail is at the origin O and the head is at P.*


> **Remember**
> A vector is a position vector only when its tail is at the origin. A vector such as
>
> AB
>
> with its tail at A is
>
> not
>
> a position vector unless A is the origin.
>

### Result: vector from A to B

If the position vectors of A and B are known, the vector from A to B follows by subtraction. The book proves it with the triangle law of addition (head to tail), which is met properly in the section on addition of vectors below.

### Derivation Result: AB = b − a

**Aim.** Show that if a and b are the position vectors of the points A and B, then AB = b − a.

Assumptions.

- O is the origin.
- OA = a and OB = b are the position vectors of A and B.


![Triangle OAB. Arrow from O to A, arrow from O to B and highlighted arrow from A to B.](images/unit-7-vectors-in-plane-fig03.svg)

*Figure 7.3: O is the origin, O A = a and O B = b . The highlighted vector A B closes the triangle OAB.*


1. Write down what the position vectors are. OA = a, OB = b
2. Go from O to B in two stages: first from O to A, then from A to B. By the triangle law of addition (head to tail) the two stages together give the direct path OB. OA + AB = OB
3. Make AB the subject by subtracting OA from both sides. AB = OB − OA
4. Replace OB by b and OA by a. AB = b − a

Result

AB = b − a

The vector from A to B is the position vector of the **head** minus the position vector of the **tail**. This single rule is used again and again in this unit: for components, for the ratio formula and for the geometry proofs.

> **Common mistake**
> Write "head minus tail", not "tail minus head". The vector
>
> a − b
>
> is
>
> BA
>
> , the opposite of
>
> AB
>
> .
>

> **In the exam**
> Miscellaneous Exercise 7, MCQ (iii): if
>
> a
>
> and
>
> b
>
> are the position vectors of A and B then
>
> AB = b − a
>
> . Also in MCQ (xiii) only a vector with its tail at the origin,
>
> OP
>
> , is a position vector.
>

## Rectangular or Cartesian coordinate system

A rectangular or Cartesian coordinate system consists of **two number lines which are mutually perpendicular**. Their point of intersection is called the **origin**, usually denoted by the letter O. The horizontal line is the **x-axis** (the line x^{′}Ox) and the vertical line is the **y-axis** (the line y^{′}Oy).

Ordered pairs of numbers can be represented on a Cartesian plane, which is sometimes called the **coordinate plane** or the **xy-plane**. Each point in the plane corresponds to an ordered pair (x, y) of real numbers x and y, called the **coordinates** of the point.


![Figure 7.4: the Cartesian plane. The point P(x, y) is reached by going x units along the x-axis to A and then y units parallel to the y-axis. B is the foot of the perpendicular from P on the y-axis.](images/unit-7-vectors-in-plane-fig04.svg)

*Figure 7.4: the Cartesian plane. The point P(x, y) is reached by going x units along the x-axis to A and then y units parallel to the y-axis. B is the foot of the perpendicular from P on the y-axis.*


**Plotting a point**

1. To plot P(x, y) start at the origin O.
2. Move x units along the x-axis (to the right if x > 0, to the left if x < 0). This reaches the point A on the x-axis.
3. From A move y units parallel to the y-axis (up if y > 0, down if y < 0). This reaches P.

> **Key fact**
> The Cartesian plane is named after the French mathematician Rene Descartes (1596 to 1650). He developed the idea of the coordinate plane and of the correspondence of ordered pairs of numbers to points in the plane. Each point in the plane corresponds to only one ordered pair and vice versa.
>

> **Remember**
> Because each point has exactly one ordered pair, the point
>
> (3, 2)
>
> and the point
>
> (2, 3)
>
> are different points. The order matters: the first number is the x-coordinate.
>

## Vector in a plane · Often examined

Let R be the set of real numbers. Then the Cartesian plane is the set

> R^{2} = {(x, y) : x, y ∈ R}
>

Any point P(x, y) is uniquely determined by its coordinates x and y. For a given vector u in the plane there exists a unique point P(x, y) in the plane such that u = OP. For the point P(x, y) a unique ordered pair [x, y] is used for the vector u, called the position vector of P(x, y). Thus

> u = OP = [x, y]
>


![Figure 7.5: a vector $\vec u$ in the plane is the position vector of a unique point P(x, y), so $\vec u=\overrightarrow{OP}=[x,y)$.](images/unit-7-vectors-in-plane-fig05.svg)

*Figure 7.5: a vector u in the plane is the position vector of a unique point P(x, y), so u = O P = [ x , y ] .*


> **Remember**
> A
>
> point
>
> is written with round brackets,
>
> P(3, −4)
>
> . A
>
> vector
>
> is written with square brackets,
>
> [3, −4]
>
> . The numbers
>
> x
>
> and
>
> y
>
> are the
>
> x
>
> -component and the
>
> y
>
> -component of the vector.
>

### Negative of a vector

- **Negative of a vector** — A vector having the same magnitude but opposite in direction to a given vector b is called the negative of b and is denoted by −b. If u = [x, y], then the negative vector of u is defined as −u = [−x, −y].


![Figure 7.6: $\vec b=[3,-2)$ drawn from $(0,3)$ and its negative $-\vec b=[-3,2)$ drawn from $(0,1)$. They have the same length and opposite directions.](images/unit-7-vectors-in-plane-fig06.svg)

*Figure 7.6: b = [ 3 , − 2 ] drawn from ( 0 , 3 ) and its negative − b = [ − 3 , 2 ] drawn from ( 0 , 1 ) . They have the same length and opposite directions.*


#### Position vector and its negative

P(3, −4) is a point in the plane. Find the position vector OP and then its negative vector.

1. The position vector of P is the vector from the origin to P, so its components are the coordinates of P. OP = [3, −4]
2. The negative vector changes the sign of each component. −OP = −[3, −4] = [−3, 4]

OP = [3, −4], −OP = [−3, 4]

### Zero or null vector

If the initial and terminal points of a vector coincide, the vector has zero length. This vector is called the **zero vector** (null vector) and is denoted by 0. The zero vector has no direction, so it can be assigned any convenient direction according to the situation.

> 0 = [0, 0]
>

### Magnitude (norm) of a vector

Given the vector u = AB, the magnitude, length or **norm** of u is denoted by ∣u∣ = ∣AB∣.

### Derivation Magnitude of u = [x, y]

**Aim.** Find ∣u∣ when u = [x, y].

Assumptions.

- u = OP is the position vector of P(x, y).


![Right triangle with O at the lower left, a horizontal side of length x, a vertical side of length y and the hypotenuse from O to P labelled the square root of x squared plus y squared.](images/unit-7-vectors-in-plane-fig07.svg)

*Figure 7.7: the vector from O to P(x, y) is the hypotenuse of a right-angled triangle with sides x and y .*


1. Draw the perpendicular from P to the x-axis. It meets the x-axis at the point A(x, 0). Triangle OAP has a right angle at A. OA = ∣x∣, AP = ∣y∣
2. The length of u is the length OP, the hypotenuse. Apply the theorem of Pythagoras. OP^{2} = OA^{2} + AP^{2} = x^{2} + y^{2}
3. Take the positive square root, because a length is never negative. ∣u∣ = OP = √(x2+y2)

Result

∣u∣ = √(x2+y2)

The magnitude is the square root of the sum of the squares of the two components. It is always a non-negative number.

> **Key fact**
> (i) If
>
> u
>
> is any vector, then
>
> ∣u∣ ≥ 0
>
> . (ii)
>
> ∣u∣ = 0
>
> if and only if
>
> u = 0
>
> . (iii)
>
> ∣cu∣ = ∣c∣ ∣u∣
>
> where
>
> c
>
> is a scalar. (iv)
>
> ∣ − u∣ = ∣u∣
>
> .
>

> **Intuition**
> Why (iii) and (iv) hold:
>
> ∣cu∣ = √((cx)2+(cy)2) = √(c2(x2+y2)) = ∣c∣√(x2+y2)
>
> . Putting
>
> c = −1
>
> gives
>
> ∣ − u∣ = ∣u∣
>
> : reversing a vector does not change its length.
>

### Unit vector

- **Unit vector** — A vector which is in the direction of a non-zero vector u and has magnitude 1 is called a unit vector of u and is denoted by u^.

If u is a non-zero vector of arbitrary length ∣u∣, then

> u^ = (u)/(∣u∣) ⟹ u = ∣u∣ u^
>

This means that any vector u can be constructed by multiplying its magnitude by its unit vector. The process of finding the unit vector of a vector u is called **normalizing** the vector u. If u = [x, y], its unit vector is

> u^ = ([x,y])/(x2+y2) = [(x)/(x2+y2), (y)/(x2+y2)]
>

#### Magnitude and unit vector of [−5, 12]

Find the magnitude of the vector u = [−5, 12]. Also find the unit vector of u.

1. Here x = −5 and y = 12. Use ∣u∣ = √(x2+y2). The square of −5 is +25. ∣u∣ = √((−5)2+(12)2) = √(25+144) = √(169) = 13 units
2. Divide each component by the magnitude. u^ = (u)/(∣u∣) = ([−5,12])/(13) = [−(5)/(13), (12)/(13)]
3. Check: the unit vector must have length 1. ((5)/(13))^{2} + ((12)/(13))^{2} = (25+144)/(169) = 1

∣u∣ = 13, u^ = [−(5)/(13), (12)/(13)]

#### Worked example: unit vector of a vector given by two points (find the mistake)

A student is asked for the unit vector of AB where A(−2, 1) and B(4, 9). She writes: AB = [6, 8], ∣AB∣ = 6 + 8 = 14, so u^ = [(6)/(14), (8)/(14)]. Find her mistake and give the correct unit vector.


![The vector $\overrightarrow{AB}=[6,8)$ has length 10. Its unit vector $\hat u=[0.6,0.8)$ points the same way but has length 1 (drawn at A in the accent colour).](images/unit-7-vectors-in-plane-fig08.svg)

*The vector A B = [ 6 , 8 ] has length 10. Its unit vector u ^ = [ 0.6 , 0.8 ] points the same way but has length 1 (drawn at A in the accent colour).*


1. The vector is head minus tail, which is correct: AB = [4 − (−2), 9 − 1] = [6, 8]. AB = [6, 8]
2. The mistake is in the magnitude. The magnitude is √(x2+y2), not x + y. Squares are added first and then the root is taken. ∣AB∣ = √(62+82) = √(36+64) = √(100) = 10
3. Divide the vector by its true magnitude. u^ = ([6,8])/(10) = [0.6, 0.8] = [(3)/(5), (4)/(5)]
4. Check: the length is 1. Her answer fails the check, because ((6)/(14))^{2} + ((8)/(14))^{2} = (100)/(196) = 1. (0.6)^{2} + (0.8)^{2} = 0.36 + 0.64 = 1

u^ = [(3)/(5), (4)/(5)]

> **Tip**
> Always check a unit vector by adding the squares of its components. The sum must be exactly 1.
>

## Scalar multiplication · Often examined

Multiplying a vector by a number (a scalar) stretches, shrinks or reverses it, but never turns it sideways.

- **Scalar multiple** — If $\lambda$ is a non-zero scalar and $\vec a$ is a non-zero vector, then the scalar multiple $\lambda\vec a$ is a vector whose magnitude is $|\lambda|$ times the magnitude of $\vec a$.

- \vec a and \lambda\vec a have the same direction if \lambda>0 .
- \vec a and \lambda\vec a have opposite directions if \lambda<0 .
- If \lambda\vec a=\vec 0 , then either \lambda=0 or \vec a=\vec 0 .
- If \lambda=0 , then \lambda\vec a is a zero vector.

**In components.** If $\vec u=[x,y]$, then the product of $\lambda$ with $\vec u$ is

> \lambda\vec u=\lambda[x,y]=[\lambda x,\ \lambda y]
>

For example, if $\vec u=[-6,4]$ and $\lambda=3$, then $3\vec u=3[-6,4]=[-18,12]$. So $-2\vec a$ is twice as long as $\vec a$ and reversed, while $0.5\vec a$ is half as long and has the same direction.

#### Drawing $-\vec u$, $3\vec u$ and $1.5\vec u$ on graph paper

Using graph paper draw the vectors (i) $-\vec u$ (ii) $3\vec u$ (iii) $1.5\vec u$, when $\vec u$ is given.

On the grid of the book $\vec u$ goes 5 squares to the right and 2 squares up, so $\vec u=[5,2]$.

1. (i) Multiply both components by $-1$. The vector points the opposite way with the same length. $-\vec u=[-5,-2]$
2. (ii) Multiply both components by 3. Draw 15 squares right and 6 up. $3\vec u=[15,6]$
3. (iii) Multiply both components by 1.5. Draw 7.5 squares right and 3 up. $1.5\vec u=[7.5,3]$

![Figure 7.8 (book example): $\vec u=[5,2)$ on the grid, with $-\vec u=[-5,-2)$, $3\vec u=[15,6)$ and $1.5\vec u=[7.5,3)$. All four lie along the same direction (or its opposite).](../../images-shared/chart/b432bb2e951273ce.png)

*Figure 7.8 (book example): $\vec u=[5,2]$ on the grid, with $-\vec u=[-5,-2]$, $3\vec u=[15,6]$ and $1.5\vec u=[7.5,3]$. All four lie along the same direction (or its opposite).*

-\vec u=[-5,-2],\quad 3\vec u=[15,6],\quad 1.5\vec u=[7.5,3]

#### Relating vectors on a grid to $\vec p$

In the figure the direction of $\vec p$ is 3 square units to the right and 4 square units up. Find the relation of the other vectors with $\vec p$.

Read each vector in squares, then compare with $\vec p=[3,4]$. A vector in the same direction that is $k$ times as long is $k\vec p$; one pointing the other way is $-k\vec p$.

![Figure 7.9 (book example): $\vec p=[3,4)$ (3 squares right, 4 up). The other vectors are scalar multiples of $\vec p$.](../../images-shared/chart/1f03917ca1e2ced2.png)

*Figure 7.9 (book example): $\vec p=[3,4]$ (3 squares right, 4 up). The other vectors are scalar multiples of $\vec p$.*

1. $\vec q$ goes 6 right and 8 up, twice $\vec p$. $\vec q=[6,8]=2\vec p$
2. $\vec r$ goes 4.5 left and 6 down: opposite to $\vec p$ and 1.5 times as long. $\vec r=[-4.5,-6]=-1.5\vec p$
3. $\vec s$ goes 1.5 left and 2 down: opposite to $\vec p$ and half as long. $\vec s=[-1.5,-2]=-0.5\vec p$
4. $\vec t$ goes 1.5 right and 2 up: the same way as $\vec p$ and half as long. $\vec t=[1.5,2]=0.5\vec p$
5. $\vec u$ goes 3 left and 4 down: opposite to $\vec p$ and equally long. $\vec u=[-3,-4]=-\vec p$

\vec q=2\vec p,\ \vec r=-1.5\vec p,\ \vec s=-0.5\vec p,\ \vec t=0.5\vec p,\ \vec u=-\vec p

> **Tip**
> To find the multiplier between two parallel vectors, divide one component of the first by the matching component of the second:
>
> \dfrac{6}{3}=2
>
> and
>
> \dfrac{8}{4}=2
>
> , so
>
> \vec q=2\vec p
>
> . The same number must come out from both components.
>

> **In the exam**
> Exercise 7.1 asks you to draw many such multiples (for example
>
> 2\vec p
>
> ,
>
> -\vec r
>
> ,
>
> 0.5\vec p
>
> ,
>
> -1.5\vec p
>
> ) on graph paper. Draw a very light grid, mark the tail, count squares for each component and put the arrow head at the end.
>

## Translation by vector · Often examined

**Translation by a vector** is a process that moves a point or a figure in the plane by a given vector. It is a type of transformation that **slides** a figure without rotating it, so the shape, size and orientation of the figure do not change.

#### Geometrically

Place the tail of the arrow at the point. The translated point is at the head of the arrow.

#### Algebraically

Represent the points and the vector by their coordinates. The coordinates of the translation vector tell how far to move the points along each coordinate axis. The vector $[a,b]$ moves points $a$ units horizontally and $b$ units vertically.

> (x,y)\ \xrightarrow{\ [a,b]\ }\ (x+a,\ y+b)
>

For example, a translation vector that moves a figure 4 units right and 2 units down is written $[4,-2]$ and drawn as in Figure 7.10. It does not matter where the vector is positioned in the plane. The initial point and the terminal point of the vector are irrelevant. What matters is the length of the vector and the direction in which it points, so all we need is how many units the vector moves in the $y$-direction and in the $x$-direction.

![Figure 7.10: the translation vector $[4,-2)$ (4 units right, 2 units down). It does not matter where the vector is drawn: here it starts at $(-2,2)$ and ends at $(2,0)$. Only its length and direction matter.](../../images-shared/chart/49b9d7e09d622d2e.png)

*Figure 7.10: the translation vector $[4,-2]$ (4 units right, 2 units down). It does not matter where the vector is drawn: here it starts at $(-2,2)$ and ends at $(2,0)$. Only its length and direction matter.*

#### Translating a triangle by $[2,-1]$

Use the translation vector $[2,-1]$ to find the new coordinates of the triangle ABC when A$=(-3,2)$, B$=(-1,0)$ and C$=(-2,-1)$.

The vector $[2,-1]$ is a translation of 2 units to the right and 1 unit down. So add 2 to all the $x$-values and subtract 1 from all the $y$-values to find the vertices of the image.

1. Write down the coordinates of the pre-image, triangle ABC. $A=(-3,2),\quad B=(-1,0),\quad C=(-2,-1)$
2. Translate A: add 2 to $x$ and add $-1$ to $y$. $A'=(-3+2,\ 2-1)=(-1,1)$
3. Translate B in the same way. $B'=(-1+2,\ 0-1)=(1,-1)$
4. Translate C in the same way. $C'=(-2+2,\ -1-1)=(0,-2)$
5. The image is the triangle A'B'C' shown in Figure 7.11.

![Figure 7.11: triangle ABC (ink) and its image A'B'C' (accent) after the translation $[2,-1)$. Each vertex moves 2 units right and 1 unit down; the dotted segments show the move.](../../images-shared/chart/f4e3d0fcd2601440.png)

*Figure 7.11: triangle ABC (ink) and its image A'B'C' (accent) after the translation $[2,-1]$. Each vertex moves 2 units right and 1 unit down; the dotted segments show the move.*

A'=(-1,1),\quad B'=(1,-1),\quad C'=(0,-2)

> **Remember**
> A translation moves
>
> every
>
> point of the figure by the same vector, so the image is a copy of the pre-image in a new place. Lengths, angles and orientation are unchanged.
>

#### Worked example: translate a triangle and undo the translation

Triangle PQR has vertices P$(1,1)$, Q$(4,1)$ and R$(2,3)$. (i) Find the image P'Q'R' under the translation $[-3,2]$. (ii) Which translation brings the image back to PQR? (iii) Show that the side lengths do not change.

![Triangle PQR (ink) and its image P'Q'R' (accent) under $[-3,2)$: every vertex moves 3 left and 2 up, and the triangle keeps its size and shape.](../../images-shared/chart/a731d1ad3b908a70.png)

*Triangle PQR (ink) and its image P'Q'R' (accent) under $[-3,2]$: every vertex moves 3 left and 2 up, and the triangle keeps its size and shape.*

1. (i) Add $-3$ to every $x$-value and $2$ to every $y$-value. $P'=(1-3,1+2)=(-2,3),\quad Q'=(4-3,1+2)=(1,3),\quad R'=(2-3,3+2)=(-1,5)$
2. (ii) To go back, use the negative vector. It moves 3 right and 2 down. $-[-3,2]=[3,-2],\qquad (-2+3,\,3-2)=(1,1)=P\ \checkmark$
3. (iii) Compare one side before and after. PQ is horizontal, with length 3. P'Q' is also horizontal. $PQ=4-1=3,\qquad P'Q'=1-(-2)=3$
4. Another side: use the magnitude of $\overrightarrow{PR}$ and $\overrightarrow{P'R'}$. Both have the same components, because the same vector was added to both ends. $\overrightarrow{PR}=[1,2],\quad \overrightarrow{P'R'}=[-1-(-2),\,5-3]=[1,2]\Rightarrow |PR|=|P'R'|=\sqrt5$

P'(-2,3),\ Q'(1,3),\ R'(-1,5);\ \text{back by }[3,-2]

> **In the exam**
> Exercise 7.1 asks for the image of a point, a vector or a triangle after a translation, and for the translation vector that takes a point to the origin (for E
>
> (-6,5)
>
> the vector is the negative of its position vector,
>
> [6,-5]
>
> ). Use "new point = old point + vector".
>

## Parallel vectors · Often examined

- **Parallel vectors** — Two non-zero vectors $\vec u$ and $\vec v$ are said to be parallel if $\vec u=\lambda\vec v$, where $\lambda$ is a scalar. If $\lambda>0$ then both vectors have the same direction, and if $\lambda<0$ then they are in opposite directions.
- **Anti-parallel vectors** — Vectors which are parallel but in the opposite direction are known as anti-parallel vectors.

![Figure 7.12: $\vec u=[3,1)$ and $\vec v=2\vec u=[6,2)$ are parallel with the same direction ($\lambda=2>0$). The vector $-\vec u=[-3,-1)$ is parallel to $\vec u$ but points the opposite way ($\lambda=-1<0$), so it is anti-parallel.](../../images-shared/chart/38241fdc89ff274c.png)

*Figure 7.12: $\vec u=[3,1]$ and $\vec v=2\vec u=[6,2]$ are parallel with the same direction ($\lambda=2>0$). The vector $-\vec u=[-3,-1]$ is parallel to $\vec u$ but points the opposite way ($\lambda=-1<0$), so it is anti-parallel.*

**Component form.** When $\vec u=[x_1,y_1]$ and $\vec v=[x_2,y_2]$ are parallel vectors, then

> \vec u=\lambda\vec v\ \Rightarrow\ [x_1,y_1]=\lambda[x_2,y_2]=[\lambda x_2,\lambda y_2]\ \Rightarrow\ x_1=\lambda x_2\ \text{ and }\ y_1=\lambda y_2
>

#### Proving that two vectors are parallel

Prove that $\vec a=[-12,-15]$ and $\vec b=[4,5]$ are parallel vectors.

1. Try to write $\vec a$ as a scalar multiple of $\vec b$. Divide the first components: $\dfrac{-12}{4}=-3$. Divide the second components: $\dfrac{-15}{5}=-3$. The same number comes out. $\vec a=[-12,-15]=-3[4,5]=-3\vec b$
2. $\vec a$ is a scalar multiple of $\vec b$, with $\lambda=-3<0$. Therefore $\vec a\parallel\vec b$ (and they point in opposite directions).

\vec a=-3\vec b\ \Rightarrow\ \vec a\parallel\vec b

> **Tip**
> Quick test for parallel vectors:
>
> \dfrac{x_1}{x_2}=\dfrac{y_1}{y_2}
>
> (both ratios equal
>
> \lambda
>
> ). If the ratios are different, the vectors are not parallel.
>

## Equal vectors

- **Equal vectors** — Two vectors $\vec u$ and $\vec v$ are said to be equal if both have the same magnitude and direction. We then write $\vec u=\vec v$.

![Figure 7.13: $\vec u$ and $\vec v$ are equal ($\vec u=\vec v=[4,1)$) although they are drawn in different places. One is a translation of the other.](../../images-shared/chart/dc8b7863a0744cd8.png)

*Figure 7.13: $\vec u$ and $\vec v$ are equal ($\vec u=\vec v=[4,1]$) although they are drawn in different places. One is a translation of the other.*

If $\vec u=[x_1,y_1]$ and $\vec v=[x_2,y_2]$, then $\vec u=\vec v$ implies that

> [x_1,y_1]=[x_2,y_2]\ \Rightarrow\ x_1=x_2\ \text{ and }\ y_1=y_2
>

> **Key fact**
> (a) It is not necessary for equal vectors to have the same position. (b) Geometrically two vectors are equal if they are a translation of one another. (c) If in the relation
>
> \vec a=\lambda\vec b
>
> we have
>
> \lambda=1
>
> , then
>
> \vec a=\vec b
>
> . (d) Equal vectors are also parallel.
>

#### Equal vectors: finding $c$ and $d$

If $\vec p=[-c+4,\,-2]$ and $\vec q=[4,\,2d]$ are equal vectors, find the values of $c$ and $d$.

1. Equal vectors have equal components. Write $\vec p=\vec q$. $[-c+4,\,-2]=[4,\,2d]$
2. Compare the first components. $-c+4=4\ \Rightarrow\ -c=0\ \Rightarrow\ c=0$
3. Compare the second components. $-2=2d\ \Rightarrow\ d=\dfrac{-2}{2}=-1$
4. Check: with $c=0$ and $d=-1$ we get $\vec p=[4,-2]$ and $\vec q=[4,-2]$.

c=0,\qquad d=-1

> **Note**
> The book writes the last step as
>
> d=1
>
> . Solving
>
> -2=2d
>
> gives
>
> d=-1
>
> , which also makes the second components
>
> -2
>
> and
>
> -2
>
> equal.
>

![Figure 7.14 (check point): $\vec a=[-5,0)$ and $\vec b=[5,0)$.](../../images-shared/chart/21f235ab7b1f651c.png)

*Figure 7.14 (check point): $\vec a=[-5,0]$ and $\vec b=[5,0]$.*

> **Check point**
> Are the two arrows of Figure 7.14 equal vectors? No. They have the same length but point in opposite directions, so they are not equal. Each is the negative of the other (
>
> \vec b=-\vec a
>
> ); they are anti-parallel.
>

## Addition of vectors · Often examined

### Head to tail rule (triangle law)

To add non-zero vectors $\vec p$ and $\vec q$, join the **tail of the second** vector $\vec q$ with the **head of the first** vector $\vec p$. The vector obtained by joining the tail of the first vector to the head of the second vector is the vector $\vec p+\vec q$, called the **resultant vector** of $\vec p$ and $\vec q$.


![Triangle XYZ with arrow p from X to Y, arrow q from Y to Z and the highlighted resultant arrow p plus q from X to Z.](images/unit-7-vectors-in-plane-fig09.svg)

*Figure 7.15: head to tail rule. \overrightarrow{XY}=\vec p , \overrightarrow{YZ}=\vec q and the resultant \overrightarrow{XZ}=\vec p+\vec q closes the triangle.*


This method for the addition of two vectors is called the **head to tail rule** of addition. Since $\vec p$, $\vec q$ and $\vec p+\vec q$ are along the sides of a triangle XYZ, the method is also known as the **triangle law of addition**.

> **Remember**
> The two vectors must be placed head to tail. If both start from the same point you first have to slide one of them (a translation does not change a vector) until its tail is at the head of the other.
>

### Parallelogram law of addition

Consider any parallelogram PQRS. Let $\overrightarrow{PQ}=\vec p$ and $\overrightarrow{QR}=\vec q$. The vector $\overrightarrow{QR}$ has the same magnitude and direction as $\overrightarrow{PS}$ (opposite sides of a parallelogram are equal and parallel). Similarly $\overrightarrow{SR}$ has the same magnitude and direction as $\overrightarrow{PQ}$. Therefore

> \overrightarrow{PQ}=\overrightarrow{SR}\quad\text{and}\quad\overrightarrow{QR}=\overrightarrow{PS}
>


![Parallelogram PQRS with sides labelled p and q and the diagonal from P to R highlighted as p plus q.](images/unit-7-vectors-in-plane-fig10.svg)

*Figure 7.16: parallelogram PQRS with \overrightarrow{PQ}=\overrightarrow{SR}=\vec p and \overrightarrow{QR}=\overrightarrow{PS}=\vec q . The diagonal \overrightarrow{PR} is the sum \vec p+\vec q .*


### Derivation Parallelogram law and commutativity of vector addition

**Aim.** Show that the diagonal vector $\overrightarrow{PR}$ of the parallelogram PQRS is the sum $\vec p+\vec q$, and that $\vec p+\vec q=\vec q+\vec p$.

Assumptions.

- PQRS is a parallelogram with \overrightarrow{PQ}=\vec p and \overrightarrow{QR}=\vec q .

1. Apply the triangle law of addition to the triangle PQR: go from P to Q and then from Q to R. $\overrightarrow{PQ}+\overrightarrow{QR}=\overrightarrow{PR}\ \Rightarrow\ \vec p+\vec q=\overrightarrow{PR}\qquad(\text{i})$
2. Opposite sides of the parallelogram are equal and parallel, so $\overrightarrow{PS}=\overrightarrow{QR}=\vec q$ and $\overrightarrow{SR}=\overrightarrow{PQ}=\vec p$. Apply the triangle law to the triangle PSR: go from P to S and then from S to R. $\overrightarrow{PS}+\overrightarrow{SR}=\overrightarrow{PR}\ \Rightarrow\ \vec q+\vec p=\overrightarrow{PR}\qquad(\text{ii})$
3. The right-hand sides of (i) and (ii) are the same vector $\overrightarrow{PR}$, so the left-hand sides are equal. $\vec p+\vec q=\vec q+\vec p$

Result

\overrightarrow{PR}=\vec p+\vec q=\vec q+\vec p

The diagonal of the parallelogram is the sum of the two adjacent sides (the parallelogram law of addition). It also shows that vector addition is **commutative**: the order in which two vectors are added does not matter.

> **Key fact**
> For any vector
>
> \vec a
>
> :
>
> \vec a+\vec 0=\vec 0+\vec a=\vec a
>
> and
>
> \vec a+(-\vec a)=(-\vec a)+\vec a=\vec 0
>
> .
>

> **Tip**
> Use the triangle law when the vectors follow one another (head meets tail). Use the parallelogram law when both vectors start at the same point: complete the parallelogram and the diagonal from the common point is the sum.
>

### Polygon law of vector addition

The process of addition can be extended to any number of vectors. For instance, take four vectors $\vec a,\vec b,\vec c,\vec d$ and find their sum.


![Open polygon O A B C D with arrows a, b, c, d head to tail and the highlighted vector OD from O to D.](images/unit-7-vectors-in-plane-fig11.svg)

*Figure 7.17: polygon law. \overrightarrow{OA}=\vec a , \overrightarrow{AB}=\vec b , \overrightarrow{BC}=\vec c , \overrightarrow{CD}=\vec d are placed head to tail. The sum is \overrightarrow{OD} , the vector that closes the polygon.*


### Derivation Polygon law of vector addition

**Aim.** Show that $\vec a+\vec b+\vec c+\vec d=\overrightarrow{OD}$.

Assumptions.

- \overrightarrow{OA}=\vec a , \overrightarrow{AB}=\vec b , \overrightarrow{BC}=\vec c , \overrightarrow{CD}=\vec d , placed head to tail as in Figure 7.17.

1. Replace each vector by the side of the polygon it stands for. $\vec a+\vec b+\vec c+\vec d=\overrightarrow{OA}+\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}$
2. Add the first two with the triangle law: $\overrightarrow{OA}+\overrightarrow{AB}=\overrightarrow{OB}$. $=\left(\overrightarrow{OA}+\overrightarrow{AB}\right)+\overrightarrow{BC}+\overrightarrow{CD}=\overrightarrow{OB}+\overrightarrow{BC}+\overrightarrow{CD}$
3. Add the next one: $\overrightarrow{OB}+\overrightarrow{BC}=\overrightarrow{OC}$. $=\left(\overrightarrow{OB}+\overrightarrow{BC}\right)+\overrightarrow{CD}=\overrightarrow{OC}+\overrightarrow{CD}$
4. Add the last one: $\overrightarrow{OC}+\overrightarrow{CD}=\overrightarrow{OD}$. $=\overrightarrow{OD}$

Result

\vec a+\vec b+\vec c+\vec d=\overrightarrow{OD}

The sum of any number of vectors placed head to tail is the single vector from the tail of the first to the head of the last. This is the polygon law of addition.

**Explanation in components.** If $\vec u=[x_1,y_1]$, $\vec v=[x_2,y_2]$ and $\vec w=[x_3,y_3]$, then

> \vec u+\vec v+\vec w=[x_1+x_2+x_3,\ y_1+y_2+y_3]
>

#### Sum of three vectors and its magnitude

If $\vec a=[4,6]$, $\vec b=[-3,1]$ and $\vec c=[2,-2]$, find $\vec a+2\vec b+\vec c$. Also find $|\vec a+2\vec b+\vec c|$.

1. First find the scalar multiple $2\vec b$ by doubling each component. $2\vec b=2[-3,1]=[-6,2]$
2. Add the vectors component by component. $\vec a+2\vec b+\vec c=[4,6]+[-6,2]+[2,-2]=[4-6+2,\ 6+2-2]=[0,6]$
3. Find the magnitude. $|\vec a+2\vec b+\vec c|=\sqrt{0^2+6^2}=\sqrt{36}=6\text{ units}$

\vec a+2\vec b+\vec c=[0,6],\qquad |\vec a+2\vec b+\vec c|=6

> **Check point**
> If
>
> \vec a=[3,4]
>
> and
>
> \vec b=[-3,4]
>
> then
>
> 5\vec a+\vec b=[15,20]+[-3,4]=[12,24]
>
> and
>
> 3\vec a-2\vec b=[9,12]-[-6,8]=[15,4]
>
> .
>

## Subtraction of two vectors · Often examined

To subtract one vector from another, we find the **negative** of the vector to be subtracted and then **add** it to the other vector.

Consider two non-zero vectors $\vec u$ and $\vec v$. Then

> \vec u-\vec v=\vec u+(-\vec v)
>


![Triangle ABC with u along AB, minus v along BC and the highlighted vector u minus v along AC.](images/unit-7-vectors-in-plane-fig12.svg)

*Figure 7.18: \overrightarrow{AB}=\vec u and \overrightarrow{BC}=-\vec v . By the head to tail rule \overrightarrow{AC}=\vec u+(-\vec v)=\vec u-\vec v .*


**Why $\vec u-\vec v=\overrightarrow{AC}$**

1. From the figure, $\overrightarrow{AB}=\vec u$ and $\overrightarrow{BC}=-\vec v$.
2. Add by the head to tail rule. $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$
3. Substitute the vectors. $\vec u+(-\vec v)=\vec u-\vec v=\overrightarrow{AC}$
4. Thus $\overrightarrow{AC}$ is the vector which represents $\vec u-\vec v$.

**In component form**, if $\vec u=[x_1,y_1]$ and $\vec v=[x_2,y_2]$, then

> \vec u-\vec v=[x_1,y_1]-[x_2,y_2]=[x_1-x_2,\ y_1-y_2]
>

#### Difference and unit vector

If $\vec a=[7,10]$ and $\vec b=[-3,10]$, then find $\vec a-\vec b$ and a unit vector along $\vec a-\vec b$.

1. Subtract component by component. Subtracting $-3$ is the same as adding 3. $\vec a-\vec b=[7,10]-[-3,10]=[7+3,\ 10-10]=[10,0]$
2. Find the magnitude. $|\vec a-\vec b|=\sqrt{10^2+0^2}=\sqrt{100}=10\text{ units}$
3. Divide the vector by its magnitude to get the unit vector. $\dfrac{\vec a-\vec b}{|\vec a-\vec b|}=\dfrac{[10,0]}{10}=\left[\dfrac{10}{10},\dfrac{0}{10}\right]=[1,0]$

\vec a-\vec b=[10,0],\quad \text{unit vector}=[1,0]

#### Drawing sums and differences on graph paper

Draw $\vec a=4$ units east and $\vec b=3$ units north on graph paper. Then draw the following vectors: (i) $\vec a+\vec b$ (ii) $2\vec a-\vec b$ (iii) $2\vec a+1.5\vec b$ (iv) $(\vec a+\vec b)+(2\vec a-\vec b)$.

Take one square as one unit, east as the $x$-direction and north as the $y$-direction. Then $\vec a=[4,0]$ and $\vec b=[0,3]$. In every part, draw the parts head to tail and join the first tail to the last head.

1. (i) $\vec a+\vec b=[4,0]+[0,3]$. $\vec a+\vec b=[4,3]$
2. (ii) $2\vec a-\vec b=[8,0]-[0,3]$. $2\vec a-\vec b=[8,-3]$
3. (iii) $2\vec a+1.5\vec b=[8,0]+[0,4.5]$. $2\vec a+1.5\vec b=[8,4.5]$
4. (iv) Add the vectors of (i) and (ii). $(\vec a+\vec b)+(2\vec a-\vec b)=[4,3]+[8,-3]=[12,0]$

![(i) $\vec a+\vec b=[4,3)$: draw $\vec a$, then $\vec b$ from its head.](../../images-shared/chart/be2cbabb01fd27e5.png)

*(i) $\vec a+\vec b=[4,3]$: draw $\vec a$, then $\vec b$ from its head.*

![(ii) $2\vec a-\vec b=[8,-3)$: draw $2\vec a$, then $-\vec b$ from its head.](../../images-shared/chart/100e25a43d703db6.png)

*(ii) $2\vec a-\vec b=[8,-3]$: draw $2\vec a$, then $-\vec b$ from its head.*

![(iii) $2\vec a+1.5\vec b=[8,4.5)$.](../../images-shared/chart/3d41661e14eacae4.png)

*(iii) $2\vec a+1.5\vec b=[8,4.5]$.*

![(iv) $(\vec a+\vec b)+(2\vec a-\vec b)=3\vec a=[12,0)$: the two $\vec b$ parts cancel.](../../images-shared/chart/48fe4b3d2dd775e1.png)

*(iv) $(\vec a+\vec b)+(2\vec a-\vec b)=3\vec a=[12,0]$: the two $\vec b$ parts cancel.*

[4,3],\quad [8,-3],\quad [8,4.5],\quad [12,0]

#### Worked example: subtracting vectors (find the mistake)

Given $\vec a=[2,3]$ and $\vec b=[5,-1]$. A student writes $\vec a-\vec b=[2+5,\,3-1]=[7,2]$. Find the mistake, find the correct $\vec a-\vec b$ and check it with $\vec b+(\vec a-\vec b)=\vec a$.

![$\vec a=[2,3)$, $\vec b=[5,-1)$. To form $\vec a-\vec b$, draw $\vec a$, then $-\vec b=[-5,1)$ from its head. The vector from the tail of $\vec a$ to the head of $-\vec b$ is $\vec a-\vec b=[-3,4)$.](../../images-shared/chart/6cfe67e46ea7cf5f.png)

*$\vec a=[2,3]$, $\vec b=[5,-1]$. To form $\vec a-\vec b$, draw $\vec a$, then $-\vec b=[-5,1]$ from its head. The vector from the tail of $\vec a$ to the head of $-\vec b$ is $\vec a-\vec b=[-3,4]$.*

1. The mistake: she changed the sign of the first component of $\vec b$ but not of the second. Subtracting $\vec b$ means subtracting **both** components, that is adding $-\vec b=[-5,1]$. $-\vec b=[-5,\,1]$
2. Subtract each component of $\vec b$ from the matching component of $\vec a$. $\vec a-\vec b=[2-5,\ 3-(-1)]=[-3,\ 4]$
3. Check by adding $\vec b$ back. The result must be $\vec a$. $\vec b+(\vec a-\vec b)=[5,-1]+[-3,4]=[2,3]=\vec a\ \checkmark$
4. Her answer fails the check. $\vec b+[7,2]=[12,1]\ne\vec a$

\vec a-\vec b=[-3,4]

> **Common mistake**
> Do not subtract only one component.
>
> [x_1,y_1]-[x_2,y_2]=[x_1-x_2,\,y_1-y_2]
>
> :
>
> both
>
> components are subtracted, and a negative component turns the subtraction into an addition.
>

> **In the exam**
> Exercise 7.1 (15) asks for combinations such as
>
> |\vec a+\vec b|
>
> ,
>
> |\vec a-\vec b|
>
> ,
>
> |\vec a|+2|\vec b|
>
> and
>
> |\vec a|-|\vec b|
>
> . Compute the vector first, then take its magnitude. Note
>
> |\vec a+\vec b|\ne|\vec a|+|\vec b|
>
> in general.
>

## Representation of a vector in the Cartesian plane · Often examined

Every position in the plane can also be written using two special unit vectors, one along each axis.

- **Unit vectors $\hat{\imath}$ and $\hat{\jmath}$** — We denote the unit vector along the $x$-axis by $\hat{\imath}$ and the unit vector along the $y$-axis by $\hat{\jmath}$. In components $\hat{\imath}=[1,0]$ and $\hat{\jmath}=[0,1]$.

Let P(x, y) be a point in the Cartesian plane. We want to write the position vector $\overrightarrow{OP}$ in terms of $\hat{\imath}$ and $\hat{\jmath}$.


![Right triangle with O at the lower left, A on the x-axis below P, the vector r from O to P highlighted, and the components x i-hat and y j-hat marked.](images/unit-7-vectors-in-plane-fig13.svg)

*Figure 7.19: the position vector \vec r=\overrightarrow{OP} is the sum of x\hat{\imath} along the x-axis and y\hat{\jmath} parallel to the y-axis.*


### Derivation Position vector in terms of $\hat{\imath}$ and $\hat{\jmath}$

**Aim.** Show that the position vector of P(x, y) is $\overrightarrow{OP}=x\hat{\imath}+y\hat{\jmath}$.

Assumptions.

- For any vector \vec u we have \hat u=\dfrac{\vec u}{|\vec u|} , that is \vec u=|\vec u|\hat u (every vector is its magnitude times its unit vector).

1. Draw the perpendicular from P to the x-axis. It meets the x-axis at A. Then OA has length $x$ and lies along the x-axis, whose unit vector is $\hat{\imath}$. $\overrightarrow{OA}=|\overrightarrow{OA}|\,\hat{\imath}=x\hat{\imath}$
2. The segment AP has length $y$ and is parallel to the y-axis, whose unit vector is $\hat{\jmath}$. $\overrightarrow{AP}=|\overrightarrow{AP}|\,\hat{\jmath}=y\hat{\jmath}$
3. By the triangle law (head to tail), going from O to A and then from A to P is the same as going from O to P. $\overrightarrow{OP}=\overrightarrow{OA}+\overrightarrow{AP}$
4. Substitute the two results. $\overrightarrow{OP}=x\hat{\imath}+y\hat{\jmath}\ \Rightarrow\ \vec r=x\hat{\imath}+y\hat{\jmath}$

Result

\vec r=\overrightarrow{OP}=x\hat{\imath}+y\hat{\jmath}

This is the position vector of the point P(x, y) in the Cartesian plane. It is the same vector as $[x,y]$: the two notations mean the same thing.

### Components of a vector when its tail is not at the origin

Consider a vector $\overrightarrow{PQ}$ with end points P$(x_1,y_1)$ and Q$(x_2,y_2)$. Draw perpendiculars from P and Q on the x-axis meeting it at S and T respectively. Draw PR parallel to the x-axis, meeting the perpendicular from Q at R.


![A vector from P to Q with a right angle at R; the horizontal side PR is x2 minus x1 and the vertical side RQ is y2 minus y1.](images/unit-7-vectors-in-plane-fig14.svg)

*Figure 7.20: \overrightarrow{PQ} with P (x_1,y_1) and Q (x_2,y_2) . The horizontal part PR has length x_2-x_1 and the vertical part RQ has length y_2-y_1 .*


### Derivation Components of $\overrightarrow{PQ}$

**Aim.** Show that $\overrightarrow{PQ}=(x_2-x_1)\hat{\imath}+(y_2-y_1)\hat{\jmath}$.

Assumptions.

- P (x_1,y_1) and Q (x_2,y_2) ; S and T are the feet of the perpendiculars from P and Q on the x-axis; PR is parallel to the x-axis and R lies on TQ.

1. The horizontal length PR equals ST. Both are the difference of the distances $OT$ and $OS$ from the origin. $|PR|=|ST|=|OT|-|OS|=x_2-x_1$
2. The vertical length RQ is the whole height TQ minus the part TR, and TR equals SP. $|RQ|=|TQ|-|TR|=|TQ|-|SP|=y_2-y_1$
3. PR is along the x-axis and RQ is along the y-axis. Multiply each length by the matching unit vector. $\overrightarrow{PR}=|PR|\,\hat{\imath}=(x_2-x_1)\hat{\imath},\qquad \overrightarrow{RQ}=|RQ|\,\hat{\jmath}=(y_2-y_1)\hat{\jmath}$
4. Add by the triangle law: $\overrightarrow{PQ}=\overrightarrow{PR}+\overrightarrow{RQ}$. $\overrightarrow{PQ}=(x_2-x_1)\hat{\imath}+(y_2-y_1)\hat{\jmath}$

Result

\overrightarrow{PQ}=(x_2-x_1)\hat{\imath}+(y_2-y_1)\hat{\jmath}=[x_2-x_1,\ y_2-y_1]

The components of a vector between two points are the coordinates of the head minus the coordinates of the tail. This agrees with $\overrightarrow{PQ}=\vec q-\vec p$.

> **Key fact**
> In the relation
>
> \vec r=x\hat{\imath}+y\hat{\jmath}
>
> ,
>
> x
>
> is called the
>
> x
>
> -component of
>
> \vec r
>
> and
>
> y
>
> is called the
>
> y
>
> -component of
>
> \vec r
>
> .
>
> x\hat{\imath}
>
> and
>
> y\hat{\jmath}
>
> are known as the parts of the vector
>
> \vec r
>
> in the direction of
>
> \hat{\imath}
>
> and
>
> \hat{\jmath}
>
> respectively. When the tail of a vector is not at the origin, it is not a position vector.
>

> **Tip**
> Always "head minus tail": for A
>
> (1,3)
>
> and B
>
> (4,6)
>
> ,
>
> \overrightarrow{AB}=[4-1,\,6-3]=[3,3]=3\hat{\imath}+3\hat{\jmath}
>
> . This is the skill used in Exercise 7.1 (11) and (14).
>

## Rectangular components of a vector · Often examined

Consider a vector $\overrightarrow{OP}=\vec F$ making an angle $\theta$ with the $x$-axis. We want to find its components that are perpendicular to each other.


![Right triangle OAP with the vector F from O to P at angle theta to the x-axis, its horizontal component Fx along OA and vertical component Fy along AP.](images/unit-7-vectors-in-plane-fig15.svg)

*Figure 7.23: the rectangular components of \vec F . \overrightarrow{F_x}=\overrightarrow{OA} is the horizontal component and \overrightarrow{F_y}=\overrightarrow{AP} the vertical component.*


### Derivation Rectangular components of a vector

**Aim.** Find the components $F_x$ and $F_y$ of a vector $\vec F$ of magnitude $|\vec F|$ making an angle $\theta$ with the $x$-axis, and then recover $|\vec F|$ and $\theta$ from them.

Assumptions.

- \overrightarrow{OP}=\vec F makes the angle \theta with the x -axis and AP is perpendicular to the x -axis.

1. By the triangle law, $\vec F$ is the sum of its horizontal and vertical parts. Here $\overrightarrow{F_x}$ and $\overrightarrow{F_y}$ are the rectangular components of $\vec F$, while $F_x$ and $F_y$ are the magnitudes (the numbers) of $\overrightarrow{F_x}$ and $\overrightarrow{F_y}$. $\vec F=\overrightarrow{F_x}+\overrightarrow{F_y}=F_x\hat{\imath}+F_y\hat{\jmath}\qquad(\text{i})$
2. In the right-angled triangle OAP the hypotenuse is $|\vec F|$, the side next to the angle $\theta$ is $F_x$ and the side opposite $\theta$ is $F_y$. Use the trigonometric ratios. $\dfrac{F_x}{|\vec F|}=\cos\theta\quad\text{and}\quad\dfrac{F_y}{|\vec F|}=\sin\theta$
3. Multiply both sides by $|\vec F|$. $F_x=|\vec F|\cos\theta\qquad(\text{ii}),\qquad F_y=|\vec F|\sin\theta\qquad(\text{iii})$
4. Conversely, if $F_x$ and $F_y$ are given, the magnitude comes from Pythagoras in triangle OAP and the angle from $\tan\theta=F_y/F_x$. $|\vec F|=\sqrt{(F_x)^2+(F_y)^2}\qquad(\text{iv}),\qquad \theta=\tan^{-1}\left(\dfrac{F_y}{F_x}\right)\qquad(\text{v})$

Result

F_x=|\vec F|\cos\theta,\quad F_y=|\vec F|\sin\theta,\quad |\vec F|=\sqrt{F_x^2+F_y^2},\quad \theta=\tan^{-1}\dfrac{F_y}{F_x}

Equations (ii) and (iii) give the rectangular components of a vector of known size and angle. Equations (iv) and (v) go the other way: from the components to the magnitude and the angle.

> **Key fact**
> \overrightarrow{F_x}
>
> and
>
> \overrightarrow{F_y}
>
> are called the horizontal and vertical components of
>
> \vec F
>
> respectively.
>

> **Remember**
> The angle
>
> \theta
>
> must be measured from the **positive
>
> x
>
> -axis**. Then the horizontal component uses
>
> \cos\theta
>
> and the vertical component uses
>
> \sin\theta
>
> . If
>
> \theta
>
> is measured from the vertical, the roles of cosine and sine swap.
>

#### Components of the velocity of a ball

A ball is thrown with an initial velocity of $25\,\mathrm{m/s}$ at an angle of $45^\circ$ with the horizontal. Find the horizontal and vertical components of the velocity.

Given

- V = 25\,\mathrm{m\,s^{-1}} magnitude of the velocity
- \theta = 45^\circ angle with the horizontal

To find

- V_x
- V_y

![Figure 7.21: the ball of the book example, thrown at $45^\circ$ with speed $25\,\mathrm{m\,s^{-1}}$. Its velocity splits into $V_x$ and $V_y$, both $17.68\,\mathrm{m\,s^{-1}}$.](../../images-shared/chart/e11956f530487122.png)

*Figure 7.21: the ball of the book example, thrown at $45^\circ$ with speed $25\,\mathrm{m\,s^{-1}}$. Its velocity splits into $V_x$ and $V_y$, both $17.68\,\mathrm{m\,s^{-1}}$.*

1. Let $V$ represent the velocity. The horizontal component is $V\cos\theta$. $V_x=V\cos45^\circ=25\times0.707=17.68\,\mathrm{m\,s^{-1}}$
2. The vertical component is $V\sin\theta$. $V_y=V\sin45^\circ=25\times0.707=17.68\,\mathrm{m\,s^{-1}}$
3. Check: the components should give back the magnitude. $\sqrt{17.68^2+17.68^2}=\sqrt{625.2}\approx25\,\mathrm{m\,s^{-1}}$

V_x=17.68\,\mathrm{m\,s^{-1}},\quad V_y=17.68\,\mathrm{m\,s^{-1}}

#### Resultant of two forces

Two forces $\mathbf F_1$ and $\mathbf F_2$ with magnitudes $30\,\mathrm N$ and $40\,\mathrm N$ respectively act on an object at a point A as shown in the figure. $\mathbf F_1$ makes $45^\circ$ and $\mathbf F_2$ makes $150^\circ$ with the positive $x$-axis. Find the resultant force $\mathbf F$ acting at A and its magnitude.

![Figure 7.22: $\mathbf F_1$ (30 N at $45^\circ$) and $\mathbf F_2$ (40 N at $150^\circ$) act at A, taken here as the origin. The resultant $\mathbf F$ is the diagonal of the parallelogram.](../../images-shared/chart/b2d405df5830b120.png)

*Figure 7.22: $\mathbf F_1$ (30 N at $45^\circ$) and $\mathbf F_2$ (40 N at $150^\circ$) act at A, taken here as the origin. The resultant $\mathbf F$ is the diagonal of the parallelogram.*

1. Write $\mathbf F_1$ in component form, with $\cos45^\circ=\sin45^\circ=0.707$. $\mathbf F_1=30\cos45^\circ\,\hat{\imath}+30\sin45^\circ\,\hat{\jmath}=21.21\,\hat{\imath}+21.21\,\hat{\jmath}$
2. Write $\mathbf F_2$ in component form. For $150^\circ$: $\cos150^\circ=-0.866$ and $\sin150^\circ=0.5$. $\mathbf F_2=40\cos150^\circ\,\hat{\imath}+40\sin150^\circ\,\hat{\jmath}=-34.64\,\hat{\imath}+20\,\hat{\jmath}$
3. Add the components of the two forces. $\mathbf F=\mathbf F_1+\mathbf F_2=(21.21-34.64)\hat{\imath}+(21.21+20)\hat{\jmath}=-13.43\,\hat{\imath}+41.21\,\hat{\jmath}$
4. Find the magnitude of the resultant. $|\mathbf F|=\sqrt{(-13.43)^2+(41.21)^2}=\sqrt{180.36+1698.26}=\sqrt{1878.62}=43.34\text{ N}$

\mathbf F=-13.43\,\hat{\imath}+41.21\,\hat{\jmath},\qquad |\mathbf F|=43.34\,\mathrm N

#### Worked example: components of a rope pull (and the common sine/cosine slip)

A child pulls a sled with a rope that makes $35^\circ$ with the level ground. The pull is $60\,\mathrm N$. (i) Find the horizontal and vertical components of the pull. (ii) A classmate writes the horizontal component as $60\sin35^\circ$. Explain why this is wrong. (iii) From your components recover the magnitude and the angle.


![A right triangle with the rope force of 60 newtons at 35 degrees above the horizontal, a horizontal component 49.15 newtons and a vertical component 34.41 newtons.](images/unit-7-vectors-in-plane-fig16.svg)

*The 60\,\mathrm N pull (accent) splits into a horizontal part along the ground and a vertical part.*


Given

- |\vec F| = 60\,\mathrm N pull in the rope
- \theta = 35^\circ angle with the ground

To find

- F_x,\ F_y
- \text{magnitude and angle from them}

1. (i) The angle is measured from the horizontal, so the horizontal component uses cosine. $F_x=60\cos35^\circ=60\times0.8192=49.15\,\mathrm N$
2. The vertical component uses sine. $F_y=60\sin35^\circ=60\times0.5736=34.41\,\mathrm N$
3. (ii) $\sin35^\circ=0.57$ is the small ratio. The horizontal side is the side next to the angle, and it is the longer side here, so it must have the larger value. The classmate's $60\times0.5736=34.41\,\mathrm N$ is really the vertical part.
4. (iii) Magnitude from equation (iv). $|\vec F|=\sqrt{49.15^2+34.41^2}=\sqrt{2415.7+1184.1}=\sqrt{3599.8}\approx60\,\mathrm N$
5. Angle from equation (v). $\theta=\tan^{-1}\dfrac{34.41}{49.15}=\tan^{-1}(0.7001)\approx35^\circ$

F_x=49.15\,\mathrm N,\quad F_y=34.41\,\mathrm N,\quad |\vec F|=60\,\mathrm N,\quad\theta=35^\circ

> **In the exam**
> Miscellaneous Exercise 7 (5) and (8) and Exercise 7.1 (19, 20) use these ideas: split each force or velocity into
>
> x
>
> and
>
> y
>
> components, add the components separately, then use
>
> |\vec F|=\sqrt{F_x^2+F_y^2}
>
> and
>
> \tan\theta=F_y/F_x
>
> for the size and direction of the resultant.
>

## Concepts related to vectors using analytical representation · Often examined

In the Cartesian plane every vector is $\vec u=x\hat{\imath}+y\hat{\jmath}$. This section restates the earlier ideas in this notation, so that every rule can be applied directly to the components.

#### Magnitude of a vector

If $\vec u=x\hat{\imath}+y\hat{\jmath}$, the magnitude of $\vec u$ is

> |\vec u|=\sqrt{x^2+y^2}=\sqrt{(x\text{-component})^2+(y\text{-component})^2}
>

#### Equal vectors

Two vectors are equal if and only if they have the same $x$ and $y$ components. If $\vec u=x_1\hat{\imath}+y_1\hat{\jmath}$ and $\vec v=x_2\hat{\imath}+y_2\hat{\jmath}$, then $\vec u=\vec v$ if $x_1=x_2$ and $y_1=y_2$.

#### Negative of a vector

If $\vec p=x\hat{\imath}+y\hat{\jmath}$, then the negative of $\vec p$ is

> -\vec p=(-1)\vec p=(-1)(x\hat{\imath}+y\hat{\jmath})=(-x)\hat{\imath}+(-y)\hat{\jmath}
>

#### Unit vector

If $\vec w=x\hat{\imath}+y\hat{\jmath}$, then $\vec w$ is called a unit vector if

> |\vec w|=1\ \Rightarrow\ \sqrt{x^2+y^2}=1\quad\text{or}\quad x^2+y^2=1
>

#### Parallel vectors

The vectors $\vec u=x_1\hat{\imath}+y_1\hat{\jmath}$ and $\vec v=x_2\hat{\imath}+y_2\hat{\jmath}$ are said to be parallel if for some scalar $\lambda$ we have $\vec u=\lambda\vec v$. Then

> x_1\hat{\imath}+y_1\hat{\jmath}=\lambda(x_2\hat{\imath}+y_2\hat{\jmath})=\lambda x_2\hat{\imath}+\lambda y_2\hat{\jmath}
>

Comparing the components, we have $x_1=\lambda x_2$ and $y_1=\lambda y_2$, so

> \dfrac{x_1}{x_2}=\dfrac{y_1}{y_2}=\lambda
>

This is the **condition for two vectors to be parallel**. If $\lambda$ is positive then $\vec u$ and $\vec v$ have the same direction, and if $\lambda$ is negative they are in opposite directions.

> **Key fact**
> A vector having both its
>
> x
>
> -component and its
>
> y
>
> -component zero is called a null vector, denoted by
>
> \vec 0
>
> .
>
> \vec 0=0\hat{\imath}+0\hat{\jmath}
>
> .
>

#### Addition and subtraction of vectors

If $\vec u=x_1\hat{\imath}+y_1\hat{\jmath}$ and $\vec v=x_2\hat{\imath}+y_2\hat{\jmath}$ are any two vectors, then

> \vec u+\vec v=(x_1+x_2)\hat{\imath}+(y_1+y_2)\hat{\jmath}
>

> \vec u-\vec v=(x_1-x_2)\hat{\imath}+(y_1-y_2)\hat{\jmath}
>

#### Unit vector in the direction of another vector

Let $\vec u=x\hat{\imath}+y\hat{\jmath}$ be a non-zero vector, so $|\vec u|=\sqrt{x^2+y^2}$. Then the unit vector in the direction of $\vec u$ is

> \hat u=\dfrac{\vec u}{|\vec u|}=\dfrac{x\hat{\imath}+y\hat{\jmath}}{\sqrt{x^2+y^2}}=\left(\dfrac{x}{\sqrt{x^2+y^2}}\right)\hat{\imath}+\left(\dfrac{y}{\sqrt{x^2+y^2}}\right)\hat{\jmath}
>

> **Key fact**
> If
>
> \lambda
>
> is a scalar and
>
> \vec a=x\hat{\imath}+y\hat{\jmath}
>
> then the product of
>
> \lambda
>
> with
>
> \vec a
>
> is
>
> \lambda\vec a=\lambda(x\hat{\imath}+y\hat{\jmath})=\lambda x\hat{\imath}+\lambda y\hat{\jmath}
>
> .
>

#### Unit vector along $2\hat{\imath}-\hat{\jmath}$

If $\vec a=2\hat{\imath}-\hat{\jmath}$ then find the unit vector along the vector $\vec a$.

1. Find the magnitude. The components are $2$ and $-1$. $|\vec a|=\sqrt{2^2+(-1)^2}=\sqrt{4+1}=\sqrt5$
2. Divide the vector by its magnitude. $\hat a=\dfrac{\vec a}{|\vec a|}=\dfrac{2\hat{\imath}-\hat{\jmath}}{\sqrt5}=\dfrac{2}{\sqrt5}\hat{\imath}-\dfrac{1}{\sqrt5}\hat{\jmath}$

\hat a=\dfrac{2}{\sqrt5}\hat{\imath}-\dfrac{1}{\sqrt5}\hat{\jmath}

**Note.** The book prints the answer as $\dfrac{2}{\sqrt5}\hat{\imath}+\dfrac{1}{\sqrt5}\hat{\jmath}$. Since $\vec a=2\hat{\imath}-\hat{\jmath}$ has a negative $\hat{\jmath}$ component, the unit vector must also have a negative $\hat{\jmath}$ component, as shown above.

#### Linear combinations of two vectors

If $\vec u=5\hat{\imath}+\hat{\jmath}$ and $\vec v=2\hat{\imath}-9\hat{\jmath}$, then find (i) $2\vec u+3\vec v$ (ii) $4\vec u-2\vec v$.

1. (i) Multiply each vector by its scalar, then add the $\hat{\imath}$ parts and the $\hat{\jmath}$ parts. $2\vec u+3\vec v=2(5\hat{\imath}+\hat{\jmath})+3(2\hat{\imath}-9\hat{\jmath})=10\hat{\imath}+2\hat{\jmath}+6\hat{\imath}-27\hat{\jmath}=16\hat{\imath}-25\hat{\jmath}$
2. (ii) The minus sign in front of $2\vec v$ changes the signs of both terms inside it. $4\vec u-2\vec v=4(5\hat{\imath}+\hat{\jmath})-2(2\hat{\imath}-9\hat{\jmath})=20\hat{\imath}+4\hat{\jmath}-4\hat{\imath}+18\hat{\jmath}=16\hat{\imath}+22\hat{\jmath}$

2\vec u+3\vec v=16\hat{\imath}-25\hat{\jmath},\quad 4\vec u-2\vec v=16\hat{\imath}+22\hat{\jmath}

#### Checking whether two vectors are parallel

Check whether the vectors $\vec u=3\hat{\imath}+2\hat{\jmath}$ and $\vec v=6\hat{\imath}-4\hat{\jmath}$ are parallel or not.

1. Compare the ratios of the matching components. They must be equal for parallel vectors. $\dfrac{x_1}{x_2}=\dfrac{3}{6}=\dfrac12,\qquad \dfrac{y_1}{y_2}=\dfrac{2}{-4}=-\dfrac12$
2. The ratios are different. In the book's form: $\vec v=6\hat{\imath}-4\hat{\jmath}=2(3\hat{\imath}-2\hat{\jmath})\ne2\vec u$, because $2\vec u=6\hat{\imath}+4\hat{\jmath}$.
3. So $\vec v$ is not a scalar multiple of $\vec u$. Therefore $\vec u$ and $\vec v$ are **not** parallel.

\vec u\nparallel\vec v

> **Check point**
> If
>
> \vec a=x\hat{\imath}+2\hat{\jmath}
>
> and
>
> \vec b=6\hat{\imath}-(x+y)\hat{\jmath}
>
> are equal vectors, compare components:
>
> x=6
>
> and
>
> 2=-(x+y)
>
> . Then
>
> x+y=-2
>
> , so
>
> y=-2-6=-8
>
> . Hence
>
> x=6
>
> and
>
> y=-8
>
> .
>

## Ratio formula for the position vector of a point on a vector · Often examined

Let $\overrightarrow{AB}$ be a line segment and P the point which divides it in the given ratio $m:n$ **internally**, that is $AP:PB=m:n$. Let $\vec a$ and $\vec b$ be the position vectors of A and B, and let $\vec r$ be the position vector of P. We find $\vec r$ in terms of $\vec a$, $\vec b$, $m$ and $n$.


![Triangle OAB with a on OA, b on OB, the point P on AB marked with m on the AP part and n on the PB part, and the highlighted vector r from O to P.](images/unit-7-vectors-in-plane-fig17.svg)

*Figure 7.24: P divides AB internally in the ratio m:n . \overrightarrow{OA}=\vec a , \overrightarrow{OB}=\vec b and \overrightarrow{OP}=\vec r .*


### Derivation Ratio formula for the position vector of a point on a vector

**Aim.** Show that if P divides AB internally in the ratio $m:n$, then $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$.

Assumptions.

- \overrightarrow{OA}=\vec a , \overrightarrow{OB}=\vec b , \overrightarrow{OP}=\vec r .
- |\overrightarrow{AP}|:|\overrightarrow{PB}|=m:n .

1. Write the ratio as a fraction and cross-multiply. $\dfrac{|\overrightarrow{AP}|}{|\overrightarrow{PB}|}=\dfrac mn\ \Rightarrow\ n|\overrightarrow{AP}|=m|\overrightarrow{PB}|$
2. $\overrightarrow{AP}$ and $\overrightarrow{PB}$ lie along the same line in the same direction (P is between A and B), so the equality of lengths becomes an equality of vectors. $n\overrightarrow{AP}=m\overrightarrow{PB}\qquad(\text{i})$
3. Express $\overrightarrow{AP}$ with the triangle law in OAP: $\overrightarrow{OA}+\overrightarrow{AP}=\overrightarrow{OP}$. $\vec a+\overrightarrow{AP}=\vec r\ \Rightarrow\ \overrightarrow{AP}=\vec r-\vec a$
4. Express $\overrightarrow{PB}$ in the same way in OPB: $\overrightarrow{OP}+\overrightarrow{PB}=\overrightarrow{OB}$. $\vec r+\overrightarrow{PB}=\vec b\ \Rightarrow\ \overrightarrow{PB}=\vec b-\vec r$
5. Substitute both into (i). $n(\vec r-\vec a)=m(\vec b-\vec r)\ \Rightarrow\ n\vec r-n\vec a=m\vec b-m\vec r$
6. Collect the terms containing $\vec r$ on the left and the others on the right. $n\vec r+m\vec r=m\vec b+n\vec a\ \Rightarrow\ (m+n)\vec r=m\vec b+n\vec a$
7. Divide by $m+n$. $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$

Result

\vec r=\dfrac{m\vec b+n\vec a}{m+n}

The position vector of P is a weighted average of $\vec a$ and $\vec b$. Note the crossing: $m$ multiplies $\vec b$ (the far end) and $n$ multiplies $\vec a$.

#### Particular case: the midpoint

If $m=n$, then P is the midpoint of $\overrightarrow{AB}$ and its position vector is

> \vec r=\dfrac{n\vec b+n\vec a}{n+n}=\dfrac{n(\vec b+\vec a)}{2n}=\dfrac{\vec a+\vec b}{2}
>

> **Key fact**
> When the point P divides the line segment
>
> \overrightarrow{AB}
>
> in the ratio
>
> m:n
>
> externally
>
> , then
>
> \vec r=\dfrac{n\vec a-m\vec b}{n-m}
>
> .
>

> **Remember**
> Internal division:
>
> \vec r=\dfrac{m\vec b+n\vec a}{m+n}
>
> . Midpoint:
>
> \vec r=\dfrac{\vec a+\vec b}{2}
>
> . External division:
>
> \vec r=\dfrac{n\vec a-m\vec b}{n-m}
>
> . In every formula the ratio number beside
>
> \vec b
>
> is the one belonging to the part AP.
>

#### Dividing a segment in the ratio 3 : 4

The position vectors of points A and B are $2\hat{\imath}-\hat{\jmath}$ and $3\hat{\imath}+2\hat{\jmath}$ respectively. Find the position vector of the point P dividing the line segment joining A and B in the ratio $3:4$ internally.

1. Let $\vec a=2\hat{\imath}-\hat{\jmath}$, $\vec b=3\hat{\imath}+2\hat{\jmath}$ and $m:n=3:4$.
2. Use the ratio formula $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$. $\vec r=\dfrac{3(3\hat{\imath}+2\hat{\jmath})+4(2\hat{\imath}-\hat{\jmath})}{3+4}$
3. Expand the brackets in the numerator. $=\dfrac{9\hat{\imath}+6\hat{\jmath}+8\hat{\imath}-4\hat{\jmath}}{7}$
4. Add like terms and divide by 7. $=\dfrac{17\hat{\imath}+2\hat{\jmath}}{7}=\dfrac{17}{7}\hat{\imath}+\dfrac27\hat{\jmath}$

\vec r=\dfrac{17}{7}\hat{\imath}+\dfrac27\hat{\jmath}

#### Worked example: a point dividing a segment in the ratio 2 : 1 (with a check)

The position vectors of A and B are $\vec a=[-2,5]$ and $\vec b=[7,-1]$. Find the position vector of the point P that divides AB internally in the ratio $2:1$. Check that $AP:PB=2:1$.

![A$(-2,5)$ and B$(7,-1)$ with position vectors $\vec a$, $\vec b$. P$(4,1)$ divides AB internally in the ratio $2:1$, so AP is twice as long as PB.](../../images-shared/chart/5ac17e3a1e52bbc2.png)

*A$(-2,5)$ and B$(7,-1)$ with position vectors $\vec a$, $\vec b$. P$(4,1)$ divides AB internally in the ratio $2:1$, so AP is twice as long as PB.*

1. Here $m=2$, $n=1$. Use $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$. Take care: $m$ goes with $\vec b$. $\vec r=\dfrac{2[7,-1]+1[-2,5]}{2+1}$
2. Multiply and add the numerator components. $=\dfrac{[14,-2]+[-2,5]}{3}=\dfrac{[12,3]}{3}=[4,1]$
3. Check with the vectors $\overrightarrow{AP}=\vec r-\vec a$ and $\overrightarrow{PB}=\vec b-\vec r$. $\overrightarrow{AP}=[4+2,\,1-5]=[6,-4],\qquad \overrightarrow{PB}=[7-4,\,-1-1]=[3,-2]$
4. $\overrightarrow{AP}$ is exactly twice $\overrightarrow{PB}$, so $AP:PB=2:1$. $[6,-4]=2[3,-2]\ \checkmark$

\vec r=[4,1]\ \text{(P(4, 1))}

> **In the exam**
> Exercise 7.2 (4), (5) and (6) use this formula: ratio
>
> 2:3
>
> for the position vectors
>
> 3\hat{\imath}+2\hat{\jmath}
>
> and
>
> \hat{\imath}-4\hat{\jmath}
>
> , the midpoint of XY, and the trisection point of a segment. For a trisection point use the ratios
>
> 1:2
>
> and
>
> 2:1
>
> to get both points.
>

## Application to geometry · Often examined

Many theorems and geometrical problems can be solved by vector methods. The book solves some examples. The idea is to turn a geometric fact (parallel sides, equal sides, midpoints) into a statement about vectors, and then prove it with the rules of this unit.

#### Which quadrilateral has $2\overrightarrow{AB}=\overrightarrow{DC}$?

What type of a quadrilateral ABCD is if $2\overrightarrow{AB}=\overrightarrow{DC}$?


![A trapezium ABCD with AB at the bottom, DC on top and twice as long as AB, and the legs AD and BC slanting.](images/unit-7-vectors-in-plane-fig18.svg)

*Figure 7.25: ABCD with \overrightarrow{DC}=2\overrightarrow{AB} : one pair of opposite sides is parallel and the other pair is not.*


1. Take the magnitude of both sides of $2\overrightarrow{AB}=\overrightarrow{DC}$. $2|\overrightarrow{AB}|=|\overrightarrow{DC}|$
2. A vector equation also says the two vectors lie in the same direction, so the sides AB and DC are parallel. $\overrightarrow{AB}\parallel\overrightarrow{DC}$
3. Exactly one pair of opposite sides is parallel (and their lengths are different). Hence ABCD is a **trapezium**.

\text{ABCD is a trapezium}

#### Fourth vertex of a parallelogram

A$(x,y)$, B$(-2,3)$, C$(-3,-4)$ and D$(4,-5)$ are the vertices of a parallelogram taken in order. Use the vector method to find the vertex A.

![The parallelogram ABCD of the book example. A is found from $\overrightarrow{AB}=\overrightarrow{DC}=[-7,1)$ and comes out as $(5,2)$.](../../images-shared/chart/c14fa4c5f2f91e75.png)

*The parallelogram ABCD of the book example. A is found from $\overrightarrow{AB}=\overrightarrow{DC}=[-7,1]$ and comes out as $(5,2)$.*

1. Write the position vectors of the vertices. $\overrightarrow{OA}=x\hat{\imath}+y\hat{\jmath},\quad \overrightarrow{OB}=-2\hat{\imath}+3\hat{\jmath},\quad \overrightarrow{OC}=-3\hat{\imath}-4\hat{\jmath},\quad \overrightarrow{OD}=4\hat{\imath}-5\hat{\jmath}$
2. Find $\overrightarrow{AB}$ as head minus tail. $\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}=(-2-x)\hat{\imath}+(3-y)\hat{\jmath}$
3. Find $\overrightarrow{DC}$ in the same way. $\overrightarrow{DC}=\overrightarrow{OC}-\overrightarrow{OD}=(-3-4)\hat{\imath}+(-4+5)\hat{\jmath}=-7\hat{\imath}+\hat{\jmath}$
4. In a parallelogram ABCD the opposite sides are equal and parallel, so $\overrightarrow{AB}=\overrightarrow{DC}$. $(-2-x)\hat{\imath}+(3-y)\hat{\jmath}=-7\hat{\imath}+\hat{\jmath}$
5. Compare the components. $-2-x=-7\Rightarrow x=5,\qquad 3-y=1\Rightarrow y=2$
6. Hence the fourth vertex is A$(5,2)$. Check: $\overrightarrow{AB}=[-2-5,3-2]=[-7,1]=\overrightarrow{DC}$.

A(5,\,2)

### Derivation The diagonals of a rhombus bisect each other

**Aim.** Use vectors to prove that the diagonals of a rhombus bisect each other.

Assumptions.

- PQRS is a rhombus. \vec p,\vec q,\vec r,\vec s are the position vectors of P, Q, R, S.
- M and N are the midpoints of the diagonals \overrightarrow{PR} and \overrightarrow{QS} .


![Rhombus PQRS with both diagonals drawn, crossing at the middle.](images/unit-7-vectors-in-plane-fig19.svg)

*Figure 7.26: rhombus PQRS with the diagonals PR and QS (accent). M and N are their midpoints.*


1. Use the midpoint formula $\dfrac{\vec a+\vec b}{2}$ for each diagonal. $\text{p.v. of M}=\dfrac{\vec p+\vec r}{2}\quad(\text{i}),\qquad \text{p.v. of N}=\dfrac{\vec q+\vec s}{2}\quad(\text{ii})$
2. In a rhombus (a parallelogram) the opposite sides PQ and SR are equal and parallel, so $\overrightarrow{PQ}=\overrightarrow{SR}$. $\overrightarrow{PQ}=\overrightarrow{SR}$
3. Write both sides as head minus tail. $\vec q-\vec p=\vec r-\vec s$
4. Rearrange to put $\vec q$ and $\vec s$ on one side and $\vec p$ and $\vec r$ on the other. $\vec q+\vec s=\vec p+\vec r\qquad(\text{iii})$
5. Use (iii) in (i) and (ii): the numerators are equal. $\text{p.v. of M}=\dfrac{\vec p+\vec r}{2}=\dfrac{\vec q+\vec s}{2}=\text{p.v. of N}$

Result

M = N

The midpoints of the two diagonals have the same position vector, so they are the same point. Therefore the diagonals of a rhombus bisect each other.

**Check point.** Prove that the diagonals of a parallelogram, a square and a rectangle bisect each other.

**Proof for any parallelogram**

1. A square and a rectangle are special parallelograms (opposite sides equal and parallel), so a proof for a general parallelogram PQRS covers all three.
2. Opposite sides are equal and parallel: $\overrightarrow{PQ}=\overrightarrow{SR}$, so $\vec q-\vec p=\vec r-\vec s$ and therefore $\vec q+\vec s=\vec p+\vec r$. $\vec q+\vec s=\vec p+\vec r$
3. The midpoint of PR is $\dfrac{\vec p+\vec r}{2}$ and the midpoint of QS is $\dfrac{\vec q+\vec s}{2}$. By the line above they are equal. $\dfrac{\vec p+\vec r}{2}=\dfrac{\vec q+\vec s}{2}$
4. The two diagonals share one midpoint, so they bisect each other. The proof used only that opposite sides are equal and parallel, so it holds for the parallelogram, the rectangle, the square and the rhombus.

#### Worked example: a parallelogram check and its diagonals

Show that A$(1,1)$, B$(4,2)$, C$(5,5)$ and D$(2,4)$ are the vertices of a parallelogram, and that its diagonals bisect each other.

![ABCD with A$(1,1)$, B$(4,2)$, C$(5,5)$, D$(2,4)$. The diagonals AC and BD (dashed) meet at their common midpoint M$(3,3)$.](../../images-shared/chart/ae32543be530252c.png)

*ABCD with A$(1,1)$, B$(4,2)$, C$(5,5)$, D$(2,4)$. The diagonals AC and BD (dashed) meet at their common midpoint M$(3,3)$.*

1. Find two opposite sides as vectors (head minus tail). $\overrightarrow{AB}=[4-1,\,2-1]=[3,1],\qquad \overrightarrow{DC}=[5-2,\,5-4]=[3,1]$
2. $\overrightarrow{AB}=\overrightarrow{DC}$, so AB and DC are equal and parallel. Check the other pair too. $\overrightarrow{AD}=[2-1,\,4-1]=[1,3],\qquad \overrightarrow{BC}=[5-4,\,5-2]=[1,3]$
3. Both pairs of opposite sides are equal and parallel, so ABCD is a parallelogram.
4. Midpoint of the diagonal AC, using $\dfrac{\vec a+\vec c}{2}$. $\dfrac{[1,1]+[5,5]}{2}=[3,3]$
5. Midpoint of the diagonal BD. $\dfrac{[4,2]+[2,4]}{2}=[3,3]$
6. The two midpoints are the same point M$(3,3)$, so the diagonals bisect each other.

\text{parallelogram, diagonals meet at }M(3,3)

> **In the exam**
> Exercise 7.2 contains these proof types: identify a quadrilateral from a vector condition (1), find a fourth vertex of a parallelogram (8, 9), show a right-angled or isosceles triangle (3), prove the midpoint theorems (11, 12, 13) and check collinearity (7). The method is always: write every side as head minus tail, compare components or use the midpoint formula
>
> \dfrac{\vec a+\vec b}{2}
>
> .
>

> **Tip**
> To show that three points are collinear, show that two of the vectors between them are parallel, for example
>
> \overrightarrow{PQ}=\lambda\overrightarrow{QR}
>
> . To show a triangle is right-angled or isosceles, find the three side lengths with
>
> |\overrightarrow{AB}|=\sqrt{x^2+y^2}
>
> .
>

## Formula sheet

**Vector from A to B**

$$ \overrightarrow{AB}=\vec b-\vec a $$
$\vec a,\vec b$: position vectors of A and B (head minus tail)

**Magnitude of a vector**

$$ |\vec u|=\sqrt{x^{2}+y^{2}},\qquad \vec u=[x,y]=x\hat{\imath}+y\hat{\jmath} $$
$x,y$: components of $\vec u$
same unit as the vector

**Unit vector**

$$ \hat u=\dfrac{\vec u}{|\vec u|},\qquad \vec u=|\vec u|\,\hat u $$
$\vec u\neq\vec 0$; $|\hat u|=1$

**Negative of a vector**

$$ -[x,y]=[-x,-y] $$

**Scalar multiple**

$$ \lambda[x,y]=[\lambda x,\lambda y],\qquad |\lambda\vec u|=|\lambda|\,|\vec u| $$
$\lambda$: scalar; same direction if $\lambda>0$, opposite if $\lambda<0$

**Translation**

$$ (x,y)\to(x+a,\ y+b)\ \text{ by the vector }[a,b] $$
$[a,b]$: units moved along the x-axis and the y-axis

**Parallel vectors**

$$ \vec u=\lambda\vec v\iff\dfrac{x_1}{x_2}=\dfrac{y_1}{y_2}=\lambda $$
$\vec u=[x_1,y_1]$, $\vec v=[x_2,y_2]$

**Equal vectors**

$$ [x_1,y_1]=[x_2,y_2]\iff x_1=x_2\text{ and }y_1=y_2 $$

**Addition and subtraction**

$$ [x_1,y_1]\pm[x_2,y_2]=[x_1\pm x_2,\ y_1\pm y_2] $$
$\vec u-\vec v=\vec u+(-\vec v)$

**Triangle and parallelogram laws**

$$ \overrightarrow{PQ}+\overrightarrow{QR}=\overrightarrow{PR},\qquad \vec p+\vec q=\vec q+\vec p $$
Head to tail; the diagonal of the parallelogram is the sum

**Polygon law**

$$ \overrightarrow{OA}+\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}=\overrightarrow{OD} $$

**Position vector of P(x, y)**

$$ \overrightarrow{OP}=x\hat{\imath}+y\hat{\jmath}=[x,y] $$
$\hat{\imath},\hat{\jmath}$: unit vectors along the x-axis and y-axis

**Vector between two points**

$$ \overrightarrow{PQ}=(x_2-x_1)\hat{\imath}+(y_2-y_1)\hat{\jmath} $$
P$(x_1,y_1)$, Q$(x_2,y_2)$

**Rectangular components**

$$ F_x=|\vec F|\cos\theta,\qquad F_y=|\vec F|\sin\theta $$
$\theta$: angle of $\vec F$ with the positive x-axis
same unit as $\vec F$

**Magnitude and angle from components**

$$ |\vec F|=\sqrt{F_x^{2}+F_y^{2}},\qquad \theta=\tan^{-1}\dfrac{F_y}{F_x} $$
Unit: degrees

**Ratio formula (internal)**

$$ \vec r=\dfrac{m\vec b+n\vec a}{m+n} $$
P divides AB internally in the ratio $m:n$; $\vec a,\vec b,\vec r$: position vectors of A, B, P

**Midpoint**

$$ \vec r=\dfrac{\vec a+\vec b}{2} $$
Special case $m=n$

**Ratio formula (external)**

$$ \vec r=\dfrac{n\vec a-m\vec b}{n-m} $$
P divides AB externally in the ratio $m:n$

## Key terms

- **Scalar** — A physical quantity with magnitude only, such as mass, time, speed, distance or area.
- **Vector** — A physical quantity with both magnitude and direction, such as displacement, velocity, force or acceleration.
- **Directed line segment** — The geometric picture of a vector: a segment whose length is the magnitude, with an arrow head giving the direction.
- **Tail and head** — The initial point and the terminal point (arrow head) of a vector $\overrightarrow{AB}$: A is the tail and B is the head.
- **Position vector** — The vector $\overrightarrow{OP}$ from the origin O to a point P. For P(x, y) it is $[x,y]=x\hat{\imath}+y\hat{\jmath}$.
- **Cartesian plane** — The plane with two perpendicular number lines (the x-axis and the y-axis) meeting at the origin; each point has exactly one ordered pair $(x,y)$.
- **Negative of a vector** — The vector $-\vec u=[-x,-y]$ with the same magnitude as $\vec u$ and the opposite direction.
- **Zero (null) vector** — The vector $\vec 0=[0,0]$ of zero length and no direction.
- **Magnitude (norm)** — The length of a vector: $|\vec u|=\sqrt{x^2+y^2}$ for $\vec u=[x,y]$.
- **Unit vector** — A vector of magnitude 1. The unit vector of $\vec u$ is $\hat u=\vec u/|\vec u|$. The vectors along the axes are $\hat{\imath}$ and $\hat{\jmath}$.
- **Normalizing** — Finding the unit vector of a given vector by dividing it by its magnitude.
- **Scalar multiplication** — Multiplying a vector by a number: $\lambda[x,y]=[\lambda x,\lambda y]$.
- **Translation by a vector** — A transformation that slides every point of a figure by the same vector, without changing its shape, size or orientation.
- **Parallel vectors** — Non-zero vectors with $\vec u=\lambda\vec v$. They are anti-parallel if $\lambda<0$.
- **Equal vectors** — Vectors with the same magnitude and direction, that is, the same components.
- **Resultant vector** — The single vector equal to the sum of two or more vectors.
- **Triangle law (head to tail rule)** — Placing the tail of the second vector at the head of the first; the sum runs from the first tail to the second head.
- **Parallelogram law** — The sum of two vectors drawn from one point is the diagonal of the parallelogram they form.
- **Polygon law** — The sum of any number of vectors placed head to tail is the vector that closes the polygon.
- **Rectangular components** — The perpendicular parts of a vector along the axes: $F_x=|\vec F|\cos\theta$ and $F_y=|\vec F|\sin\theta$.
- **Ratio formula** — The position vector of the point dividing AB internally in the ratio $m:n$ is $\dfrac{m\vec b+n\vec a}{m+n}$.

## Exercise 7.1p. 153–154

Drawing vectors to a scale, scalar multiples, translations and component form. Every vector is written as $[x,y]$ or $x\hat\imath+y\hat\jmath$; add and subtract component by component, multiply every component by a scalar, and find a unit vector by dividing by the magnitude $\sqrt{x^2+y^2}$.

### Q1

Draw the following vectors.

**Solution**

**(i) 10 N force along $x$-axis**

1. A force is a vector, so it needs a length and a direction. Choose the scale $1$ unit on the graph $=1\,\mathrm{N}$, so the arrow is $10$ units long.
2. "Along the $x$-axis" means the direction of the positive $x$-axis. Put the tail at the origin and draw the arrow to $(10,0)$, with the arrowhead at the end. $\vec F=[10,\,0]$

![The force of $10\,\mathrm{N}$ drawn along the positive $x$-axis (scale $1$ unit $=1\,\mathrm{N}$).](../../images-shared/chart/669447cbeac05aa8.png)

*The force of $10\,\mathrm{N}$ drawn along the positive $x$-axis (scale $1$ unit $=1\,\mathrm{N}$).*

\vec F=[10,0]\ \text{(10 units along the }x\text{-axis)}

**(ii) 50 m/s velocity at $150^\circ$ with $x$-axis**

1. Choose the scale $1$ unit $=10\,\mathrm{m/s}$, so the arrow is $5$ units long.
2. The angle $150^\circ$ is measured anticlockwise from the positive $x$-axis. Since $150^\circ>90^\circ$ the arrow points up and to the left, in the second quadrant.
3. Find the head of the arrow from the components $5\cos150^\circ$ and $5\sin150^\circ$. $5\cos150^\circ=-4.33,\qquad 5\sin150^\circ=2.5$
4. With a protractor on the origin, mark $150^\circ$ from the positive $x$-axis, measure $5$ units along it and draw the arrow.

![The velocity of $50\,\mathrm{m/s}$ drawn at $150^\circ$ with the positive $x$-axis (scale $1$ unit $=10\,\mathrm{m/s}$). The dashed line is the negative $x$-axis.](../../images-shared/chart/f0cbe36d6297523c.png)

*The velocity of $50\,\mathrm{m/s}$ drawn at $150^\circ$ with the positive $x$-axis (scale $1$ unit $=10\,\mathrm{m/s}$). The dashed line is the negative $x$-axis.*

\vec v=[-43.3,\ 25]\ \mathrm{m/s}\ \text{at }150^\circ

**(iii) 220 m displacement towards north**

1. Choose the scale $1$ unit $=50\,\mathrm{m}$, so the arrow is $220\div50=4.4$ units long.
2. North is the direction of the positive $y$-axis. Draw the arrow upwards from the origin. $\vec d=[0,\,4.4]\ \text{units}=[0,\,220]\ \mathrm{m}$

![A displacement of $220\,\mathrm{m}$ towards north (scale $1$ unit $=50\,\mathrm{m}$).](../../images-shared/chart/97f9488aef5804e4.png)

*A displacement of $220\,\mathrm{m}$ towards north (scale $1$ unit $=50\,\mathrm{m}$).*

\vec d=[0,220]\ \mathrm{m}\ \text{(upwards)}

**(iv) 24 m/s$^2$ acceleration at $45^\circ$ with $x$-axis**

1. Choose the scale $1$ unit $=4\,\mathrm{m/s^2}$, so the arrow is $24\div4=6$ units long.
2. Mark $45^\circ$ from the positive $x$-axis with a protractor. The head is found from the components. $6\cos45^\circ=6\sin45^\circ=4.24$

![An acceleration of $24\,\mathrm{m/s^2}$ at $45^\circ$ with the $x$-axis (scale $1$ unit $=4\,\mathrm{m/s^2}$).](../../images-shared/chart/053aabba689796e1.png)

*An acceleration of $24\,\mathrm{m/s^2}$ at $45^\circ$ with the $x$-axis (scale $1$ unit $=4\,\mathrm{m/s^2}$).*

\vec a=[16.97,\ 16.97]\ \mathrm{m/s^2}

**Book answer.** Sketches: (i) 10 N along the $x$-axis, (ii) 50 m/s at $150^\circ$, (iii) 220 m north, (iv) 50 m/s$^2$ at $45^\circ$ (as printed in the key).

**Note.** The book's key shows sketches only; any consistent scale is accepted, but the direction and the labelled length must be right. The key's sketch for (iv) is labelled 50 m/s$^2$, but the question says 24 m/s$^2$, so the question is followed here.

### Q2

Draw the vectors on the graph paper when $\vec p$ is 4 cm long making an angle of $45^\circ$ with $x$-axis.

**Solution**

First draw $\vec p$: from the origin, $4\,\mathrm{cm}$ at $45^\circ$ to the positive $x$-axis. Its head is at $(2.83,2.83)$ because $4\cos45^\circ=4\sin45^\circ=2.83$. Every other vector is a scalar multiple of $\vec p$, so it lies on the same line.

**(i) $2\vec p$**

1. A scalar multiple $\lambda\vec p$ has length $|\lambda|\,|\vec p|$. Here $|\vec p|=4\,\mathrm{cm}$. $|2\vec p|=2\times4=8\,\mathrm{cm}$
2. It is twice as long as $\vec p$ and points the same way. So draw it along the line at $45^\circ$ to the $x$-axis, starting from the origin.
3. Using $1$ square $=1\,\mathrm{cm}$, the head is at the point reached by moving the same number of squares right and up (or left and down). $\text{head}=(5.66,\,5.66)$

![$\vec p$ (ink) and $2\vec p$ (accent), each starting at the origin; $1$ square $=1\,\mathrm{cm}$.](../../images-shared/chart/251d6e8cbc1bb259.png)

*$\vec p$ (ink) and $2\vec p$ (accent), each starting at the origin; $1$ square $=1\,\mathrm{cm}$.*

2\vec p\text{ has length }8\,\mathrm{cm}

**(ii) $-\vec p$**

1. A scalar multiple $\lambda\vec p$ has length $|\lambda|\,|\vec p|$. Here $|\vec p|=4\,\mathrm{cm}$. $|-\vec p|=1\times4=4\,\mathrm{cm}$
2. It has the same length as $\vec p$ but points the opposite way. So draw it along the line at $45^\circ$ to the $x$-axis, starting from the origin.
3. Using $1$ square $=1\,\mathrm{cm}$, the head is at the point reached by moving the same number of squares right and up (or left and down). $\text{head}=(-2.83,\,-2.83)$

![$\vec p$ (ink) and $-\vec p$ (accent), each starting at the origin; $1$ square $=1\,\mathrm{cm}$.](../../images-shared/chart/78e9a7ae78972761.png)

*$\vec p$ (ink) and $-\vec p$ (accent), each starting at the origin; $1$ square $=1\,\mathrm{cm}$.*

-\vec p\text{ has length }4\,\mathrm{cm}

**(iii) $0.5\,\vec p$**

1. A scalar multiple $\lambda\vec p$ has length $|\lambda|\,|\vec p|$. Here $|\vec p|=4\,\mathrm{cm}$. $|0.5\vec p|=0.5\times4=2\,\mathrm{cm}$
2. It is half as long as $\vec p$ and points the same way. So draw it along the line at $45^\circ$ to the $x$-axis, starting from the origin.
3. Using $1$ square $=1\,\mathrm{cm}$, the head is at the point reached by moving the same number of squares right and up (or left and down). $\text{head}=(1.41,\,1.41)$

![$\vec p$ (ink) and $0.5\vec p$ (accent), each starting at the origin; $1$ square $=1\,\mathrm{cm}$.](../../images-shared/chart/917dc8d397ff8620.png)

*$\vec p$ (ink) and $0.5\vec p$ (accent), each starting at the origin; $1$ square $=1\,\mathrm{cm}$.*

0.5\vec p\text{ has length }2\,\mathrm{cm}

**(iv) $-1.5\,\vec p$**

1. A scalar multiple $\lambda\vec p$ has length $|\lambda|\,|\vec p|$. Here $|\vec p|=4\,\mathrm{cm}$. $|-1.5\vec p|=1.5\times4=6\,\mathrm{cm}$
2. It is $1.5$ times as long as $\vec p$ and points the opposite way. So draw it along the line at $45^\circ$ to the $x$-axis, starting from the origin.
3. Using $1$ square $=1\,\mathrm{cm}$, the head is at the point reached by moving the same number of squares right and up (or left and down). $\text{head}=(-4.24,\,-4.24)$

![$\vec p$ (ink) and $-1.5\vec p$ (accent), each starting at the origin; $1$ square $=1\,\mathrm{cm}$.](../../images-shared/chart/5897b49135b83fe2.png)

*$\vec p$ (ink) and $-1.5\vec p$ (accent), each starting at the origin; $1$ square $=1\,\mathrm{cm}$.*

-1.5\vec p\text{ has length }6\,\mathrm{cm}

**(v) $-0.5\,\vec p$**

1. A scalar multiple $\lambda\vec p$ has length $|\lambda|\,|\vec p|$. Here $|\vec p|=4\,\mathrm{cm}$. $|-0.5\vec p|=0.5\times4=2\,\mathrm{cm}$
2. It is half as long as $\vec p$ and points the opposite way. So draw it along the line at $45^\circ$ to the $x$-axis, starting from the origin.
3. Using $1$ square $=1\,\mathrm{cm}$, the head is at the point reached by moving the same number of squares right and up (or left and down). $\text{head}=(-1.41,\,-1.41)$

![$\vec p$ (ink) and $-0.5\vec p$ (accent), each starting at the origin; $1$ square $=1\,\mathrm{cm}$.](../../images-shared/chart/26580bfa30a31670.png)

*$\vec p$ (ink) and $-0.5\vec p$ (accent), each starting at the origin; $1$ square $=1\,\mathrm{cm}$.*

-0.5\vec p\text{ has length }2\,\mathrm{cm}

**Book answer.** Sketches of $2\vec p$, $-\vec p$, $0.5\vec p$, $-1.5\vec p$, $-0.5\vec p$ at $45^\circ$ (lengths 8, 4, 2, 6, 2 cm).

### Q3

Draw vectors $\vec a=3$ units west and $\vec b=3$ units north on graph paper. Draw the following vectors on the graph paper.

**Solution**

Take west as the negative $x$-direction and north as the positive $y$-direction, so $\vec a=[-3,0]$ and $\vec b=[0,3]$. Each part is drawn with the head to tail rule: draw the first vector from the origin, start the next vector at the head of the first, and the resultant goes from the origin to the last head.

**(i) $2\vec a+\vec b$**

1. Write the given vectors in components. $\vec a$ is $3$ units west and $\vec b$ is $3$ units north, so $\vec a=[-3,0]$ and $\vec b=[0,3]$.
2. Draw $2\vec a$ from the origin: twice as long as $\vec a$, pointing west. $2\vec a=[-6,0]$
3. Head to tail rule: start $\vec b$ where $2\vec a$ ends. The vector from the origin to the end of $\vec b$ is the sum. $2\vec a+\vec b=[-6,0]+[0,3]=[-6,3]$

![$2\vec a$ then $\vec b$ (ink), joined head to tail; the sum $2\vec a+\vec b$ is the accent arrow.](../../images-shared/chart/0b76d88302585dbd.png)

*$2\vec a$ then $\vec b$ (ink), joined head to tail; the sum $2\vec a+\vec b$ is the accent arrow.*

2\vec a+\vec b=[-6,\,3]

**(ii) $\vec a-2\vec b$**

1. Subtracting $2\vec b$ means adding $-2\vec b$. Since $2\vec b=[0,6]$, we get $-2\vec b=[0,-6]$, which points south and is $6$ units long. $-2\vec b=[0,-6]$
2. Draw $\vec a$ from the origin, then $-2\vec b$ from the head of $\vec a$. Join the origin to the final head. $\vec a-2\vec b=[-3,0]+[0,-6]=[-3,-6]$

![$\vec a$ then $-2\vec b$ (ink); the accent arrow is $\vec a-2\vec b$.](../../images-shared/chart/3ad4193d6979ab28.png)

*$\vec a$ then $-2\vec b$ (ink); the accent arrow is $\vec a-2\vec b$.*

\vec a-2\vec b=[-3,\,-6]

**(iii) $3\vec a+1.5\vec b$**

1. Scale the vectors: $3\vec a$ is $9$ units west and $1.5\vec b$ is $4.5$ units north. $3\vec a=[-9,0],\qquad 1.5\vec b=[0,4.5]$
2. Draw $3\vec a$, then $1.5\vec b$ from its head, and join the origin to the final head. $3\vec a+1.5\vec b=[-9,\,4.5]$

![$3\vec a$ then $1.5\vec b$ (ink); the accent arrow is the sum.](../../images-shared/chart/b8635030a939770b.png)

*$3\vec a$ then $1.5\vec b$ (ink); the accent arrow is the sum.*

3\vec a+1.5\vec b=[-9,\,4.5]

**(iv) $(2\vec a+\vec b)+(\vec a-2\vec b)$**

1. Use the two results already found in parts (i) and (ii). $2\vec a+\vec b=[-6,3],\qquad \vec a-2\vec b=[-3,-6]$
2. Draw $2\vec a+\vec b$ from the origin and then $\vec a-2\vec b$ from its head. The vector from the origin to the final head is the sum. $[-6,3]+[-3,-6]=[-9,-3]$
3. Check by simplifying first: the sum is $3\vec a-\vec b$. $3[-3,0]-[0,3]=[-9,-3]\ \checkmark$

![$2\vec a+\vec b$ then $\vec a-2\vec b$ (ink) give $3\vec a-\vec b$ (accent).](../../images-shared/chart/6c7b97eeb2d369ae.png)

*$2\vec a+\vec b$ then $\vec a-2\vec b$ (ink) give $3\vec a-\vec b$ (accent).*

[-9,\,-3]

**(v) $0.5(\vec a+\vec b)$**

1. First find $\vec a+\vec b$ by the head to tail rule. $\vec a+\vec b=[-3,0]+[0,3]=[-3,3]$
2. Halve it: the result has half the length and the same direction as $\vec a+\vec b$. $0.5(\vec a+\vec b)=[-1.5,\,1.5]$

![$\vec a$ and $\vec b$ head to tail (ink) give $\vec a+\vec b$; the accent arrow is half of it.](../../images-shared/chart/e678e547821dd6a5.png)

*$\vec a$ and $\vec b$ head to tail (ink) give $\vec a+\vec b$; the accent arrow is half of it.*

[-1.5,\,1.5]

**(vi) $3\vec a-2\vec b$**

1. Write $3\vec a-2\vec b=3\vec a+(-2\vec b)$ with $3\vec a=[-9,0]$ and $-2\vec b=[0,-6]$.
2. Draw $3\vec a$ and then $-2\vec b$ from its head. $3\vec a-2\vec b=[-9,-6]$

![$3\vec a$ then $-2\vec b$ (ink); the accent arrow is $3\vec a-2\vec b$.](../../images-shared/chart/3eb5a18730c3e199.png)

*$3\vec a$ then $-2\vec b$ (ink); the accent arrow is $3\vec a-2\vec b$.*

[-9,\,-6]

**(vii) $2\vec a-2.5\vec b$**

1. $2\vec a=[-6,0]$ and $-2.5\vec b=[0,-7.5]$ (south, $7.5$ units).
2. Draw $2\vec a$, then $-2.5\vec b$ from its head. $2\vec a-2.5\vec b=[-6,-7.5]$

![$2\vec a$ then $-2.5\vec b$ (ink); the accent arrow is the result.](../../images-shared/chart/fad1e94ffb65e844.png)

*$2\vec a$ then $-2.5\vec b$ (ink); the accent arrow is the result.*

[-6,\,-7.5]

**(viii) $(2\vec a+\vec b)-(\vec a-2\vec b)$**

1. Subtraction means adding the negative. Reverse $\vec a-2\vec b=[-3,-6]$ to get its negative. $-(\vec a-2\vec b)=[3,6]$
2. Draw $2\vec a+\vec b=[-6,3]$ from the origin and then $[3,6]$ from its head. $[-6,3]+[3,6]=[-3,9]$
3. Check by simplifying first: $(2\vec a+\vec b)-(\vec a-2\vec b)=\vec a+3\vec b$. $[-3,0]+3[0,3]=[-3,9]\ \checkmark$

![$2\vec a+\vec b$ then $-(\vec a-2\vec b)$ (ink) give $\vec a+3\vec b$ (accent).](../../images-shared/chart/9166224d63dc4f5b.png)

*$2\vec a+\vec b$ then $-(\vec a-2\vec b)$ (ink) give $\vec a+3\vec b$ (accent).*

[-3,\,9]

**Book answer.** Figures for (i) $2\vec a+\vec b$, (ii) $\vec a-2\vec b$, (iii) $3\vec a+1.5\vec b$, (iv) $(2\vec a+\vec b)+(\vec a-2\vec b)$; "draw remaining parts yourself".

### Q4

In the figure, direction of $\vec a$ is 4 square units to the right and 3 square units up. Find the relation of other vectors with $\vec a$.

**Solution**

**Method: compare length and direction with $\vec a$**

1. Read $\vec a$ from the grid: $4$ squares right and $3$ squares up. $\vec a=[4,3]$
2. All the other vectors lie along lines parallel to $\vec a$, so each is a scalar multiple $\vec x=\lambda\vec a$. Compare the length with the length of $\vec a$ to find $|\lambda|$.
3. Compare the direction. If the arrowhead points the same way as $\vec a$ (up and to the right), $\lambda>0$. If it points down and to the left, $\lambda<0$.

| Vector | Compared with \vec a | \lambda | Relation |
| --- | --- | --- | --- |
| $\vec b$ | half as long, opposite | $-0.5$ | $\vec b=-0.5\vec a=[-2,-1.5]$ |
| $\vec c$ | twice as long, same | $2$ | $\vec c=2\vec a=[8,6]$ |
| $\vec d$ | same length, opposite | $-1$ | $\vec d=-\vec a=[-4,-3]$ |
| $\vec e$ | three times as long, same | $3$ | $\vec e=3\vec a=[12,9]$ |
| $\vec f$ | half as long, same | $0.5$ | $\vec f=0.5\vec a=[2,1.5]$ |
| $\vec g$ | twice as long, opposite | $-2$ | $\vec g=-2\vec a=[-8,-6]$ |

> **Note**
> The printed grid is not drawn exactly to scale (for example
>
> \vec e
>
> looks a little shorter than
>
> 12
>
> squares across), so the multiples above are the ones given in the book's answer key.
>

\vec b=-0.5\vec a,\ \vec c=2\vec a,\ \vec d=-\vec a,\ \vec e=3\vec a,\ \vec f=0.5\vec a,\ \vec g=-2\vec a

**Book answer.** $\vec b=-0.5\vec a$; $\vec c=2\vec a$; $\vec d=-\vec a$; $\vec e=3\vec a$; $\vec f=0.5\vec a$; $\vec g=-2\vec a$

### Q5

A point with coordinates $(5,-7)$ has been translated by the vector $[0,-3]$. Find the new position of the point.

**Solution**

1. A translation by $[a,b]$ moves a point $a$ units horizontally and $b$ units vertically, so add $a$ to the $x$-coordinate and $b$ to the $y$-coordinate.
2. Here $a=0$ and $b=-3$: no horizontal move, and $3$ units down. $(5+0,\ -7+(-3))=(5,-10)$

![The point moves $3$ units straight down.](../../images-shared/chart/83b869ccb9d28a98.png)

*The point moves $3$ units straight down.*

(5,\,-10)

**Book answer.** $(5,-10)$

### Q6

A vector $[-5,4]$ has been translated by another vector $[4,-3]$. Find the new location of the given vector.

**Solution**

1. Translating a vector by $[4,-3]$ means adding the translation vector to it, component by component: $4$ to the $x$-part and $-3$ to the $y$-part.
2. Add. $[-5,4]+[4,-3]=[-5+4,\ 4-3]=[-1,1]$

[-1,\,1]

**Book answer.** $[-1,1]$

### Q7

Triangle $ABC$ is a pre-image with its vertices at $A=(-4,6)$, $B=(-1,4)$ and $C=(-6,1)$. Find the coordinates of the image if:

**Solution**

**(i) the triangle is translated by $[5,0]$**

1. The translation vector is $[5,0]$. Add its first component to every $x$-coordinate and its second component to every $y$-coordinate.
2. Translate $A=(-4,6)$. $A'=(-4+5,\ 6+0)=(1,6)$
3. Translate $B=(-1,4)$. $B'=(-1+5,\ 4+0)=(4,4)$
4. Translate $C=(-6,1)$. $C'=(-6+5,\ 1+0)=(-1,1)$

![Triangle $ABC$ (outline) and its image $A'B'C'$ (shaded) after the translation: the shape, size and direction are unchanged.](../../images-shared/chart/4b4813e19d77b1b9.png)

*Triangle $ABC$ (outline) and its image $A'B'C'$ (shaded) after the translation: the shape, size and direction are unchanged.*

A'(1,6),\ B'(4,4),\ C'(-1,1)

**(ii) the triangle is translated by $[-3,-4]$**

1. The translation vector is $[-3,-4]$. Add its first component to every $x$-coordinate and its second component to every $y$-coordinate.
2. Translate $A=(-4,6)$. $A'=(-4-3,\ 6-4)=(-7,2)$
3. Translate $B=(-1,4)$. $B'=(-1-3,\ 4-4)=(-4,0)$
4. Translate $C=(-6,1)$. $C'=(-6-3,\ 1-4)=(-9,-3)$

![Triangle $ABC$ (outline) and its image $A'B'C'$ (shaded) after the translation: the shape, size and direction are unchanged.](../../images-shared/chart/cf6fa43a3d058b8d.png)

*Triangle $ABC$ (outline) and its image $A'B'C'$ (shaded) after the translation: the shape, size and direction are unchanged.*

A'(-7,2),\ B'(-4,0),\ C'(-9,-3)

**Book answer.** (i) $A'(1,6)$, $B'(4,4)$, $C'(-1,1)$; (ii) $A'(-7,2)$, $B'(-4,0)$, $C'(-9,-3)$

### Q8

What translation by vector would be needed to bring the point $E(-6,5)$ to the origin?

**Solution**

1. Let the translation vector be $[a,b]$. Adding it to $E$ must give the origin $(0,0)$. $(-6+a,\ 5+b)=(0,0)$
2. Solve for $a$ and $b$. $a=6,\qquad b=-5$
3. The translation is the vector from $E$ to the origin, $\overrightarrow{EO}=O-E$. $[0-(-6),\ 0-5]=[6,-5]$

![The translation $[6,-5)$ moves $E$ to the origin.](../../images-shared/chart/7c296dde92d10458.png)

*The translation $[6,-5]$ moves $E$ to the origin.*

[6,\,-5]

**Book answer.** $[6,-5]$

### Q9

$ABCD$ is a rectangle as shown in the adjoining figure. Represent the following vectors in terms of $\vec a$ and $\vec b$.


![Rectangle ABCD with diagonals meeting at O. The vector a is drawn along AB and the vector b along BC.](images/unit-7-vectors-in-plane-fig20.svg)

*Rectangle ABCD with \overrightarrow{AB}=\vec a and \overrightarrow{BC}=\vec b .*


**Solution**

In the figure $\overrightarrow{AB}=\vec a$ and $\overrightarrow{BC}=\vec b$. In a rectangle opposite sides are equal and parallel, so $\overrightarrow{AD}=\overrightarrow{BC}=\vec b$ and $\overrightarrow{DC}=\overrightarrow{AB}=\vec a$.

**(i) $\overrightarrow{DC}$**

1. $DC$ is the opposite side to $AB$ in a rectangle: same length and same direction (from left to right).
2. So $\overrightarrow{DC}=\overrightarrow{AB}$. $\overrightarrow{DC}=\vec a$

\vec a

**(ii) $\overrightarrow{DA}$**

1. $AD$ is parallel and equal to $BC$ and points up, so $\overrightarrow{AD}=\vec b$.
2. $\overrightarrow{DA}$ is the opposite direction to $\overrightarrow{AD}$. $\overrightarrow{DA}=-\overrightarrow{AD}=-\vec b$

-\vec b

**(iii) $\overrightarrow{AC}$**

1. Go from $A$ to $B$ and then from $B$ to $C$ (triangle law). $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{BC}=\vec a+\vec b$

\vec a+\vec b

**(iv) $\overrightarrow{BD}$**

1. Go from $B$ to $A$ and then from $A$ to $D$. $\overrightarrow{BD}=\overrightarrow{BA}+\overrightarrow{AD}=-\vec a+\vec b$

-\vec a+\vec b

**(v) $\overrightarrow{AO}$**

1. The diagonals of a rectangle bisect each other, so $O$ is the midpoint of $AC$ and $\overrightarrow{AO}$ is half of $\overrightarrow{AC}$. $\overrightarrow{AO}=\tfrac12\overrightarrow{AC}=\tfrac12(\vec a+\vec b)$

\tfrac12(\vec a+\vec b)

**(vi) $\overrightarrow{BO}$**

1. $O$ is also the midpoint of $BD$, so $\overrightarrow{BO}$ is half of $\overrightarrow{BD}$. $\overrightarrow{BO}=\tfrac12\overrightarrow{BD}=\tfrac12(-\vec a+\vec b)$

\tfrac12(-\vec a+\vec b)

**(vii) $\overrightarrow{AB}+\overrightarrow{AC}$**

1. Use $\overrightarrow{AB}=\vec a$ and $\overrightarrow{AC}=\vec a+\vec b$ from part (iii). $\overrightarrow{AB}+\overrightarrow{AC}=\vec a+(\vec a+\vec b)=2\vec a+\vec b$

2\vec a+\vec b

**Book answer.** (i) $\vec a$ (ii) $-\vec b$ (iii) $\vec a+\vec b$ (iv) $-\vec a+\vec b$ (v) $\tfrac12(\vec a+\vec b)$ (vi) $\tfrac12(-\vec a+\vec b)$ (vii) $2\vec a+\vec b$

### Q10

Given that $\overrightarrow{OP}=\vec p+\vec q$, $\overrightarrow{OQ}=\vec p-\vec q$ and $M$ is the mid-point of $\overrightarrow{PQ}$. Find in terms of $\vec p$ and $\vec q$.

**Solution**

**(i) $\overrightarrow{PQ}$**

1. $\overrightarrow{PQ}=\overrightarrow{OQ}-\overrightarrow{OP}$ (position vector of the head minus that of the tail). $\overrightarrow{PQ}=(\vec p-\vec q)-(\vec p+\vec q)$
2. Remove the brackets and collect like terms. $=\vec p-\vec q-\vec p-\vec q=-2\vec q$

-2\vec q

**(ii) $\overrightarrow{PM}$**

1. $M$ is the midpoint of $PQ$, so $\overrightarrow{PM}$ is half of $\overrightarrow{PQ}$. $\overrightarrow{PM}=\tfrac12\overrightarrow{PQ}=\tfrac12(-2\vec q)=-\vec q$

-\vec q

**(iii) $\overrightarrow{QM}$**

1. $M$ is the midpoint, so $\overrightarrow{QM}$ is half of $\overrightarrow{QP}=-\overrightarrow{PQ}$. $\overrightarrow{QM}=\tfrac12\overrightarrow{QP}=\tfrac12(2\vec q)=\vec q$

\vec q

**(iv) $\overrightarrow{OM}$**

1. Go from $O$ to $P$ and then from $P$ to $M$. $\overrightarrow{OM}=\overrightarrow{OP}+\overrightarrow{PM}=(\vec p+\vec q)+(-\vec q)=\vec p$
2. Check with the midpoint formula: the position vector of the midpoint is the average of those of $P$ and $Q$. $\overrightarrow{OM}=\dfrac{(\vec p+\vec q)+(\vec p-\vec q)}{2}=\vec p\ \checkmark$

\vec p

**Book answer.** (i) $-2\vec q$ (ii) $-\vec q$ (iii) $\vec q$ (iv) $\vec p$

### Q11

Express $\overrightarrow{AB}$ in the form of $[x,y]$ and $x\hat\imath+y\hat\jmath$, when:

**Solution**

**(i) $A(1,3)$, $B(4,6)$**

1. For a vector whose tail is not at the origin, $\overrightarrow{AB}=[x_2-x_1,\ y_2-y_1]$ (coordinates of the head minus coordinates of the tail). $\overrightarrow{AB}=[4-(1),\ 6-(3)]=[3,3]$
2. Write it with $\hat\imath$ and $\hat\jmath$: the first component goes with $\hat\imath$ and the second with $\hat\jmath$. $\overrightarrow{AB}=3\hat\imath + 3\hat\jmath$

[3,3]=3\hat\imath + 3\hat\jmath

**(ii) $A(-2,5)$, $B(2,-5)$**

1. For a vector whose tail is not at the origin, $\overrightarrow{AB}=[x_2-x_1,\ y_2-y_1]$ (coordinates of the head minus coordinates of the tail). $\overrightarrow{AB}=[2-(-2),\ -5-(5)]=[4,-10]$
2. Write it with $\hat\imath$ and $\hat\jmath$: the first component goes with $\hat\imath$ and the second with $\hat\jmath$. $\overrightarrow{AB}=4\hat\imath - 10\hat\jmath$

[4,-10]=4\hat\imath - 10\hat\jmath

**(iii) $A(4,-7)$, $B(-1,-9)$**

1. For a vector whose tail is not at the origin, $\overrightarrow{AB}=[x_2-x_1,\ y_2-y_1]$ (coordinates of the head minus coordinates of the tail). $\overrightarrow{AB}=[-1-(4),\ -9-(-7)]=[-5,-2]$
2. Write it with $\hat\imath$ and $\hat\jmath$: the first component goes with $\hat\imath$ and the second with $\hat\jmath$. $\overrightarrow{AB}=-5\hat\imath - 2\hat\jmath$

[-5,-2]=-5\hat\imath - 2\hat\jmath

**Book answer.** (i) $[3,3]=3\hat\imath+3\hat\jmath$; (ii) $[4,-10]=4\hat\imath-10\hat\jmath$; (iii) $[-5,-2]=-5\hat\imath-2\hat\jmath$

### Q12

Find the unit vectors of the following vectors.

**Solution**

**(i) $\overrightarrow{PQ}$ when $P(1,4)$, $Q(4,8)$**

1. Find $\overrightarrow{PQ}$ first. $\overrightarrow{PQ}=[4-1,\ 8-4]=[3,4]$
2. Magnitude. $|\overrightarrow{PQ}|=\sqrt{3^2+4^2}=\sqrt{25}=5$
3. Unit vector $=$ vector divided by its magnitude. $\hat u=\dfrac{\overrightarrow{PQ}}{|\overrightarrow{PQ}|}=\dfrac{3\hat\imath+4\hat\jmath}{5}=\dfrac35\hat\imath+\dfrac45\hat\jmath$

\dfrac35\hat\imath+\dfrac45\hat\jmath

**(ii) $\vec u=5\hat\imath-12\hat\jmath$**

1. Magnitude. $|\vec u|=\sqrt{5^2+(-12)^2}=\sqrt{25+144}=\sqrt{169}=13$
2. Divide each component by $13$. $\hat u=\dfrac{5\hat\imath-12\hat\jmath}{13}=\dfrac5{13}\hat\imath-\dfrac{12}{13}\hat\jmath$

\dfrac5{13}\hat\imath-\dfrac{12}{13}\hat\jmath

**(iii) $\vec b=-6\hat\imath-8\hat\jmath$**

1. Magnitude. $|\vec b|=\sqrt{(-6)^2+(-8)^2}=\sqrt{36+64}=\sqrt{100}=10$
2. Divide each component by $10$. $\hat b=\dfrac{-6\hat\imath-8\hat\jmath}{10}=-\dfrac35\hat\imath-\dfrac45\hat\jmath$
3. Check: the length of the answer is $1$. $\sqrt{\left(\tfrac35\right)^2+\left(\tfrac45\right)^2}=\sqrt{\tfrac{9+16}{25}}=1\ \checkmark$

-\dfrac35\hat\imath-\dfrac45\hat\jmath

**Book answer.** (i) $\tfrac35\hat\imath+\tfrac45\hat\jmath$ (ii) $\tfrac5{13}\hat\imath-\tfrac{12}{13}\hat\jmath$ (iii) $\tfrac25\hat\imath-\hat\jmath$

**Note.** The key prints $\tfrac25\hat\imath-\hat\jmath$ for (iii). This is a misprint: its length is $\sqrt{\tfrac4{25}+1}\neq1$, so it is not a unit vector. The correct answer is $-\tfrac35\hat\imath-\tfrac45\hat\jmath$, which has length $1$ and points the same way as $\vec b$.

### Q13

If $\vec a=3\hat\imath-2\hat\jmath$ and $\vec b=\hat\imath+4\hat\jmath$, then find $x$ and $y$ such that $x\vec a+y\vec b=4\hat\imath-12\hat\jmath$.

**Solution**

1. Substitute $\vec a$ and $\vec b$ and collect the $\hat\imath$ and $\hat\jmath$ terms. $x(3\hat\imath-2\hat\jmath)+y(\hat\imath+4\hat\jmath)=(3x+y)\hat\imath+(-2x+4y)\hat\jmath$
2. Two vectors are equal when their $\hat\imath$ parts are equal and their $\hat\jmath$ parts are equal. This gives two equations. $3x+y=4\quad\text{(1)}\qquad -2x+4y=-12\quad\text{(2)}$
3. From (1), $y=4-3x$. Put this in (2). $-2x+4(4-3x)=-12\ \Rightarrow\ -2x+16-12x=-12\ \Rightarrow\ -14x=-28$
4. Solve. $x=2,\qquad y=4-3(2)=-2$
5. **Check:** $2\vec a-2\vec b=[6,-4]-[2,8]=[4,-12]$. $2(3\hat\imath-2\hat\jmath)-2(\hat\imath+4\hat\jmath)=4\hat\imath-12\hat\jmath\ \checkmark$

x=2,\ y=-2

**Book answer.** $x=2,\ y=-2$

### Q14

Given that $D=(3,-2)$, $E=(-3,-5)$, $F=(0,5)$ and $G=(3,6)$. Find the following vectors.

**Solution**

**Position vectors and displacement vectors**

1. Coordinates: $D=(3,-2)$, $E=(-3,-5)$, $F=(0,5)$, $G=(3,6)$.
2. Find each vector needed as (head $-$ tail). These are used in the parts below. $\overrightarrow{DE}=[-6,-3],\ \overrightarrow{FG}=[3,1],\ \overrightarrow{EF}=[3,10],\ \overrightarrow{EG}=[6,11],\ \overrightarrow{DF}=[-3,7]$

**(i) $\overrightarrow{DE}$**

1. Head $E$ minus tail $D$. $\overrightarrow{DE}=[-3-3,\ -5-(-2)]=[-6,-3]$

-6\hat\imath-3\hat\jmath

**(ii) $\overrightarrow{DE}+\overrightarrow{FG}$**

1. Find $\overrightarrow{FG}$. $\overrightarrow{FG}=[3-0,\ 6-5]=[3,1]$
2. Add the components. $\overrightarrow{DE}+\overrightarrow{FG}=[-6,-3]+[3,1]=[-3,-2]$

-3\hat\imath-2\hat\jmath

**(iii) $3\overrightarrow{EF}-2\overrightarrow{EG}$**

1. Find $\overrightarrow{EF}$ and $\overrightarrow{EG}$. $\overrightarrow{EF}=[0+3,\ 5+5]=[3,10],\qquad \overrightarrow{EG}=[3+3,\ 6+5]=[6,11]$
2. Multiply by the scalars. $3\overrightarrow{EF}=[9,30],\qquad 2\overrightarrow{EG}=[12,22]$
3. Subtract. $3\overrightarrow{EF}-2\overrightarrow{EG}=[9-12,\ 30-22]=[-3,8]$

-3\hat\imath+8\hat\jmath

**(iv) $\tfrac32\overrightarrow{DF}+\tfrac12\overrightarrow{EG}$**

1. Find $\overrightarrow{DF}$. $\overrightarrow{DF}=[0-3,\ 5+2]=[-3,7]$
2. Multiply by the scalars (using $\overrightarrow{EG}=[6,11]$). $\tfrac32\overrightarrow{DF}=\left[-\tfrac92,\ \tfrac{21}{2}\right],\qquad \tfrac12\overrightarrow{EG}=\left[3,\ \tfrac{11}{2}\right]$
3. Add. $\left[-\tfrac92+3,\ \tfrac{21}2+\tfrac{11}2\right]=\left[-\tfrac32,\ 16\right]$

-\dfrac32\hat\imath+16\hat\jmath

**(v) $\overrightarrow{DF}-\overrightarrow{EF}+2\overrightarrow{FG}$**

1. Use $\overrightarrow{DF}=[-3,7]$, $\overrightarrow{EF}=[3,10]$, $\overrightarrow{FG}=[3,1]$.
2. Substitute and combine each component. $[-3,7]-[3,10]+2[3,1]=[-3-3+6,\ 7-10+2]=[0,-1]$
3. **Check** using the points: $\overrightarrow{DF}-\overrightarrow{EF}=\overrightarrow{DF}+\overrightarrow{FE}=\overrightarrow{DE}$, so the expression is $\overrightarrow{DE}+2\overrightarrow{FG}$. $[-6,-3]+[6,2]=[0,-1]\ \checkmark$

-\hat\jmath

**Book answer.** (i) $-6\hat\imath-3\hat\jmath$ (ii) $-3\hat\imath-2\hat\jmath$ (iii) $12\hat\imath-7\hat\jmath$ (iv) $-\tfrac32\hat\imath+16\hat\jmath$ (v) $-5\hat\imath+4\hat\jmath$

**Note.** Parts (i), (ii) and (iv) agree with the key. For (iii) the key prints $12\hat\imath-7\hat\jmath$ and for (v) it prints $-5\hat\imath+4\hat\jmath$; substituting the coordinates gives $-3\hat\imath+8\hat\jmath$ and $-\hat\jmath$ (checked above two ways), so the key looks misprinted for these two parts.

### Q15

If $\vec a=3\hat\imath+5\hat\jmath$ and $\vec b=2\hat\imath-4\hat\jmath$, then find:

**Solution**

> **Common mistake**
> |\vec a+\vec b|
>
> is not
>
> |\vec a|+|\vec b|
>
> . Add the vectors first, then find the magnitude of the result.
>

**(i) $\vec a+2\vec b$**

1. Multiply first, then add component by component. $\vec a+2\vec b=(3\hat\imath+5\hat\jmath)+2(2\hat\imath-4\hat\jmath)=(3+4)\hat\imath+(5-8)\hat\jmath$

7\hat\imath-3\hat\jmath

**(ii) $2\vec a-3\vec b$**

1. Multiply, then subtract. $2\vec a-3\vec b=(6\hat\imath+10\hat\jmath)-(6\hat\imath-12\hat\jmath)=(6-6)\hat\imath+(10+12)\hat\jmath$

22\hat\jmath

**(iii) $5(2\vec a+\vec b)$**

1. Work out the bracket first. $2\vec a+\vec b=(6\hat\imath+10\hat\jmath)+(2\hat\imath-4\hat\jmath)=8\hat\imath+6\hat\jmath$
2. Multiply by $5$. $5(8\hat\imath+6\hat\jmath)=40\hat\imath+30\hat\jmath$

40\hat\imath+30\hat\jmath

**(iv) $0.5(\vec a-\vec b)$**

1. Work out the bracket first. $\vec a-\vec b=(3-2)\hat\imath+(5+4)\hat\jmath=\hat\imath+9\hat\jmath$
2. Multiply by $0.5$. $0.5(\hat\imath+9\hat\jmath)=\tfrac12\hat\imath+\tfrac92\hat\jmath$

\dfrac12\hat\imath+\dfrac92\hat\jmath

**(v) $|\vec a+\vec b|$**

1. Find the sum. $\vec a+\vec b=(3+2)\hat\imath+(5-4)\hat\jmath=5\hat\imath+\hat\jmath$
2. Find the magnitude. $|\vec a+\vec b|=\sqrt{5^2+1^2}=\sqrt{26}$

\sqrt{26}

**(vi) $|\vec a-\vec b|$**

1. Find the difference. $\vec a-\vec b=\hat\imath+9\hat\jmath$
2. Find the magnitude. $|\vec a-\vec b|=\sqrt{1^2+9^2}=\sqrt{82}\approx9.06$
3. **Check** that the key's $\sqrt{26}$ cannot be right: $\sqrt{26}\approx5.10$, but the vector $\hat\imath+9\hat\jmath$ has a $y$-component of $9$, so its length is at least $9$.

\sqrt{82}\approx9.06

**(vii) $|\vec a|+2|\vec b|$**

1. Find each magnitude separately. $|\vec a|=\sqrt{3^2+5^2}=\sqrt{34}\approx5.831,\qquad |\vec b|=\sqrt{2^2+(-4)^2}=\sqrt{20}\approx4.472$
2. Add. $|\vec a|+2|\vec b|=5.831+2(4.472)=5.831+8.944=14.775\approx14.8$

\sqrt{34}+2\sqrt{20}\approx14.8

**(viii) $|\vec a|-|\vec b|$**

1. Use the magnitudes from part (vii). $|\vec a|-|\vec b|=\sqrt{34}-\sqrt{20}=5.831-4.472=1.359\approx1.4$

\sqrt{34}-\sqrt{20}\approx1.4

**Book answer.** (i) $7\hat\imath-3\hat\jmath$ (ii) $22\hat\jmath$ (iii) $40\hat\imath+30\hat\jmath$ (iv) $\tfrac12\hat\imath+\tfrac92\hat\jmath$ (v) $\sqrt{26}$ (vi) $\sqrt{26}$ (vii) $14.8$ (viii) $1.4$

**Note.** Parts (i) to (v), (vii) and (viii) agree with the key. For (vi) the key prints $\sqrt{26}$, which is the answer of (v). Since $\vec a-\vec b=\hat\imath+9\hat\jmath$, the correct value is $\sqrt{82}$.

### Q16

Find the value of $p$ for which the vector $\vec u=3\hat\imath+6\hat\jmath$ is parallel to $\vec v=\hat\imath+p\hat\jmath$.

**Solution**

1. Two vectors are parallel if one is a scalar multiple of the other, $\vec u=\lambda\vec v$. Equivalently, their components are in the same ratio. $\dfrac{x_1}{x_2}=\dfrac{y_1}{y_2}=\lambda$
2. Substitute $x_1=3$, $y_1=6$, $x_2=1$, $y_2=p$. $\dfrac31=\dfrac6p$
3. Cross-multiply and solve. $3p=6\ \Rightarrow\ p=2$
4. **Check:** with $p=2$, $\vec v=\hat\imath+2\hat\jmath$ and $\vec u=3(\hat\imath+2\hat\jmath)=3\vec v$, so $\vec u\parallel\vec v$. $3\vec v=3\hat\imath+6\hat\jmath=\vec u\ \checkmark$

p=2

**Book answer.** $p=2$

### Q17

If $\vec a=2\hat\imath-4\hat\jmath$, $\vec b=\hat\imath-2\hat\jmath$ and $\vec c=[1,3]$, then find a unit vector in the direction of:

**Solution**

**(i) $\vec a+\vec b$**

1. Add the vectors. $\vec a+\vec b=(2+1)\hat\imath+(-4-2)\hat\jmath=3\hat\imath-6\hat\jmath$
2. Magnitude. $|\vec a+\vec b|=\sqrt{9+36}=\sqrt{45}=3\sqrt5$
3. Unit vector $=$ vector $\div$ magnitude. $\hat u=\dfrac{3\hat\imath-6\hat\jmath}{3\sqrt5}=\dfrac1{\sqrt5}\hat\imath-\dfrac2{\sqrt5}\hat\jmath$

\dfrac1{\sqrt5}\hat\imath-\dfrac2{\sqrt5}\hat\jmath

**(ii) $2\vec a-\vec c$**

1. Write $\vec c=[1,3]=\hat\imath+3\hat\jmath$ and find $2\vec a-\vec c$. $2\vec a-\vec c=(4\hat\imath-8\hat\jmath)-(\hat\imath+3\hat\jmath)=3\hat\imath-11\hat\jmath$
2. Magnitude. $\sqrt{9+121}=\sqrt{130}$
3. Divide. $\hat u=\dfrac3{\sqrt{130}}\hat\imath-\dfrac{11}{\sqrt{130}}\hat\jmath$

\dfrac3{\sqrt{130}}\hat\imath-\dfrac{11}{\sqrt{130}}\hat\jmath

**(iii) $2\vec a-\vec b$**

1. Find $2\vec a-\vec b$. $2\vec a-\vec b=(4\hat\imath-8\hat\jmath)-(\hat\imath-2\hat\jmath)=3\hat\imath-6\hat\jmath$
2. Magnitude. $\sqrt{9+36}=3\sqrt5$
3. Divide. $\hat u=\dfrac{3\hat\imath-6\hat\jmath}{3\sqrt5}=\dfrac1{\sqrt5}\hat\imath-\dfrac2{\sqrt5}\hat\jmath$

\dfrac1{\sqrt5}\hat\imath-\dfrac2{\sqrt5}\hat\jmath

**(iv) $3(\vec a+\vec c)$**

1. First $\vec a+\vec c$, with $\vec c=\hat\imath+3\hat\jmath$. $\vec a+\vec c=(2+1)\hat\imath+(-4+3)\hat\jmath=3\hat\imath-\hat\jmath$
2. Multiply by $3$. $3(\vec a+\vec c)=9\hat\imath-3\hat\jmath$
3. Magnitude. $\sqrt{81+9}=\sqrt{90}=3\sqrt{10}$
4. Divide. $\hat u=\dfrac{9\hat\imath-3\hat\jmath}{3\sqrt{10}}=\dfrac3{\sqrt{10}}\hat\imath-\dfrac1{\sqrt{10}}\hat\jmath$

\dfrac3{\sqrt{10}}\hat\imath-\dfrac1{\sqrt{10}}\hat\jmath

**(v) $\vec a+\vec b+2\vec c$**

1. Add the three terms, with $2\vec c=2\hat\imath+6\hat\jmath$. $(2\hat\imath-4\hat\jmath)+(\hat\imath-2\hat\jmath)+(2\hat\imath+6\hat\jmath)=5\hat\imath+0\hat\jmath$
2. Magnitude. $\sqrt{25+0}=5$
3. Divide. $\hat u=\dfrac{5\hat\imath}{5}=\hat\imath$

\hat\imath

**(vi) $4\vec a-2\vec b+\vec c$**

1. Find $4\vec a$, $2\vec b$ and combine with $\vec c=\hat\imath+3\hat\jmath$. $4\vec a-2\vec b+\vec c=(8\hat\imath-16\hat\jmath)-(2\hat\imath-4\hat\jmath)+(\hat\imath+3\hat\jmath)=7\hat\imath-9\hat\jmath$
2. Magnitude. $\sqrt{49+81}=\sqrt{130}$
3. Divide. $\hat u=\dfrac7{\sqrt{130}}\hat\imath-\dfrac9{\sqrt{130}}\hat\jmath$

\dfrac7{\sqrt{130}}\hat\imath-\dfrac9{\sqrt{130}}\hat\jmath

**Book answer.** (i) $\tfrac1{\sqrt5}\hat\imath-\tfrac2{\sqrt5}\hat\jmath$ (ii) $\tfrac3{\sqrt{130}}\hat\imath-\tfrac{11}{\sqrt{130}}\hat\jmath$ (iii) $\tfrac1{\sqrt5}\hat\imath-\tfrac2{\sqrt5}\hat\jmath$ (iv) $\tfrac3{\sqrt{10}}\hat\imath-\tfrac1{\sqrt{10}}\hat\jmath$ (v) $\hat\imath$ (vi) $\tfrac7{\sqrt{130}}\hat\imath-\tfrac9{\sqrt{130}}\hat\jmath$

### Q18

If $\vec a=\hat\imath-3\hat\jmath$ and $\vec b=2\hat\imath+4\hat\jmath$ then find:

**Solution**

To get a vector of a given magnitude $k$ in the direction of $\vec w$, take the unit vector $\hat w=\vec w/|\vec w|$ and multiply it by $k$.

**(i) A vector of magnitude 4 in the direction $2\vec a-\vec b$.**

1. Find $2\vec a-\vec b$. $2\vec a-\vec b=(2\hat\imath-6\hat\jmath)-(2\hat\imath+4\hat\jmath)=0\hat\imath-10\hat\jmath$
2. Its magnitude is $10$, so the unit vector in that direction is $\hat u=\dfrac{-10\hat\jmath}{10}=-\hat\jmath$
3. A vector of magnitude $4$ in this direction is $4\hat u$. $4(-\hat\jmath)=-4\hat\jmath$

-4\hat\jmath

**(ii) A vector of magnitude 6 in the opposite direction of $\vec a+2\vec b$.**

1. Find $\vec a+2\vec b$. $\vec a+2\vec b=(\hat\imath-3\hat\jmath)+(4\hat\imath+8\hat\jmath)=5\hat\imath+5\hat\jmath$
2. Magnitude and unit vector. $|\vec a+2\vec b|=\sqrt{25+25}=5\sqrt2,\qquad \hat u=\dfrac{5\hat\imath+5\hat\jmath}{5\sqrt2}=\dfrac{\hat\imath+\hat\jmath}{\sqrt2}$
3. The opposite direction is $-\hat u$. Multiply by $6$. $6(-\hat u)=-\dfrac6{\sqrt2}(\hat\imath+\hat\jmath)=-3\sqrt2\,(\hat\imath+\hat\jmath)$
4. Check the length: $3\sqrt2\cdot\sqrt2=6$.

-3\sqrt2\,(\hat\imath+\hat\jmath)

**Book answer.** (i) $-4\hat\jmath$ (ii) $-3\sqrt2(\hat\imath+\hat\jmath)$

### Q19

An airplane leaves the airport on the bearing of $45^\circ$ traveling at $380$ mph. The wind is blowing at a bearing of $135^\circ$ at a speed of $50$ mph. What is the actual velocity of the airplane?

**Solution**

**Method: add the components**

1. A **bearing** is measured clockwise from north. Take east as the $x$-direction and north as the $y$-direction. A velocity of speed $v$ on bearing $\theta$ has components $[v\sin\theta,\ v\cos\theta]$.
2. Velocity of the airplane (bearing $45^\circ$, $380$ mph). $\vec v_1=[380\sin45^\circ,\ 380\cos45^\circ]=[268.70,\ 268.70]$
3. Velocity of the wind (bearing $135^\circ$, $50$ mph). Since $\cos135^\circ=-\cos45^\circ$, the wind has a southward part. $\vec v_2=[50\sin135^\circ,\ 50\cos135^\circ]=[35.36,\ -35.36]$
4. The actual velocity is the resultant, the sum of the two vectors. $\vec R=\vec v_1+\vec v_2=[268.70+35.36,\ 268.70-35.36]=[304.06,\ 233.34]$
5. Magnitude (ground speed). $|\vec R|=\sqrt{304.06^2+233.34^2}=\sqrt{146\,900}\approx383.28\ \text{mph}$
6. Direction as a bearing: the angle from north towards east. $\theta=\tan^{-1}\!\left(\dfrac{304.06}{233.34}\right)\approx52.5^\circ$

![East is $x$, north is $y$. The wind $\vec v_2$ is added head to tail to the airplane velocity $\vec v_1$; the accent arrow is the actual velocity $\vec R$.](../../images-shared/chart/00fb24bdb171a99b.png)

*East is $x$, north is $y$. The wind $\vec v_2$ is added head to tail to the airplane velocity $\vec v_1$; the accent arrow is the actual velocity $\vec R$.*

383.28\ \text{mph on a bearing of about }52.5^\circ

**Book answer.** $383.28$ mph

### Q20

A truck leaves dry port on a bearing of $30^\circ$ and travels $15$ km. It then turns due west and travels $8$ km. How far is the truck from the dry port and what is its bearing?

**Solution**

**Method: components with bearings**

1. Take east as the $x$-direction and north as the $y$-direction. A bearing of $30^\circ$ is measured clockwise from north, so the first displacement has components $[15\sin30^\circ,\ 15\cos30^\circ]$. $\vec d_1=[7.5,\ 12.99]$
2. Due west is the negative $x$-direction, so the second displacement is $\vec d_2=[-8,\ 0]$
3. Add to get the displacement from the dry port. $\vec R=\vec d_1+\vec d_2=[7.5-8,\ 12.99+0]=[-0.5,\ 12.99]$
4. Distance from the port. $|\vec R|=\sqrt{0.5^2+12.99^2}=\sqrt{0.25+168.75}=\sqrt{169}=13\ \text{km}$
5. The truck is almost due north, slightly west. The angle west of north is $\alpha=\tan^{-1}\!\left(\dfrac{0.5}{12.99}\right)\approx2.2^\circ$
6. As a bearing (clockwise from north) this is $360^\circ-2.2^\circ$. $\theta\approx357.8^\circ$

![East is $x$, north is $y$ (km). The truck goes $15\,\mathrm{km}$ on bearing $30^\circ$, then $8\,\mathrm{km}$ west; the accent arrow is its displacement from the dry port.](../../images-shared/chart/9e440338ad30b3cc.png)

*East is $x$, north is $y$ (km). The truck goes $15\,\mathrm{km}$ on bearing $30^\circ$, then $8\,\mathrm{km}$ west; the accent arrow is its displacement from the dry port.*

13\ \text{km from the dry port, bearing about }357.8^\circ\ (2.2^\circ\text{ west of north})

**Book answer.** $9.01$ km away, $82.5^\circ$

**Note.** The key gives $9.01$ km and $82.5^\circ$. That value comes from measuring $30^\circ$ from the east ($x$) axis, giving $[12.99,7.5]+[-8,0]=[4.99,7.5]$ and a distance of $9.01$ km. A bearing is measured from north (as in Question 19), so the $13$ km answer above follows the question's wording. Substituting back confirms: $7.5^2+12.99^2=225$, and $(7.5-8)^2+12.99^2=169$.

## Exercise 7.2p. 157

Geometry with vectors. Name the vectors with position vectors or components, use the ratio formula $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$ and the midpoint formula $\dfrac{\vec a+\vec b}{2}$, and show equal, parallel or perpendicular sides by comparing components and lengths.

### Q1

What type of a quadrilateral $EFGH$ is if $\overrightarrow{EF}=\overrightarrow{HG}$ and $\overrightarrow{EH}=\overrightarrow{FG}$?

**Solution**

1. Two vectors are equal when they have the same length and the same direction. So $\overrightarrow{EF}=\overrightarrow{HG}$ says that the sides $EF$ and $HG$ are equal in length and parallel.
2. In the same way $\overrightarrow{EH}=\overrightarrow{FG}$ says that the sides $EH$ and $FG$ are equal in length and parallel.
3. So both pairs of opposite sides of $EFGH$ are equal and parallel.
4. **Vector check.** Let $\vec e,\vec f,\vec g,\vec h$ be the position vectors of the vertices. Then $\overrightarrow{EF}=\overrightarrow{HG}$ gives $\vec f-\vec e=\vec g-\vec h\ \Rightarrow\ \vec e+\vec g=\vec f+\vec h\ \Rightarrow\ \dfrac{\vec e+\vec g}{2}=\dfrac{\vec f+\vec h}{2}$
5. The midpoints of the diagonals $EG$ and $FH$ coincide, so the diagonals bisect each other. This is the property of a parallelogram.


![Quadrilateral EFGH drawn as a parallelogram with its diagonals.](images/unit-7-vectors-in-plane-fig21.svg)

*Both pairs of opposite sides are equal and parallel: EFGH is a parallelogram.*


> **Remember**
> Nothing is given about the angles or about the lengths of adjacent sides, so
>
> EFGH
>
> cannot be called a rectangle or a rhombus; it is a parallelogram in general.
>

EFGH\text{ is a parallelogram}

**Book answer.** Parallelogram

### Q2

Use vectors to find the length of diagonals of a parallelogram having adjacent sides $2\hat\imath+\hat\jmath$ and $\hat\imath-3\hat\jmath$.

**Solution**

1. Let the adjacent sides be $\vec a=2\hat\imath+\hat\jmath$ and $\vec b=\hat\imath-3\hat\jmath$, drawn from the same vertex.
2. By the parallelogram law the diagonal from that vertex is $\vec a+\vec b$. The other diagonal joins the heads of the sides and is $\vec a-\vec b$ (or $\vec b-\vec a$).
3. First diagonal. $\vec a+\vec b=(2+1)\hat\imath+(1-3)\hat\jmath=3\hat\imath-2\hat\jmath$
4. Its length. $|\vec a+\vec b|=\sqrt{3^2+(-2)^2}=\sqrt{13}$
5. Second diagonal. $\vec a-\vec b=(2-1)\hat\imath+(1+3)\hat\jmath=\hat\imath+4\hat\jmath$
6. Its length. $|\vec a-\vec b|=\sqrt{1^2+4^2}=\sqrt{17}$

\sqrt{13}\ \text{units and }\sqrt{17}\ \text{units}

**Book answer.** $\sqrt{13}$ units, $\sqrt{17}$ units

### Q3

Show the following.

**Solution**

**(i) Show that $A(0,2)$, $B(\sqrt3,-1)$, $C(0,-2)$ are the vertices of a right-angled triangle.**

1. Find the three side vectors (head minus tail). $\overrightarrow{AB}=[\sqrt3,\ -3],\quad \overrightarrow{BC}=[-\sqrt3,\ -1],\quad \overrightarrow{AC}=[0,\ -4]$
2. Find the square of each length. $|\overrightarrow{AB}|^2=3+9=12,\quad |\overrightarrow{BC}|^2=3+1=4,\quad |\overrightarrow{AC}|^2=0+16=16$
3. The longest side is $AC$. Test Pythagoras' theorem. $|\overrightarrow{AB}|^2+|\overrightarrow{BC}|^2=12+4=16=|\overrightarrow{AC}|^2$
4. The sum of the squares of the two shorter sides equals the square of the longest side, so the angle at $B$, opposite $AC$, is a right angle.

![Triangle $ABC$ with the right angle at $B$.](../../images-shared/chart/26fcc5c68ed7f0ac.png)

*Triangle $ABC$ with the right angle at $B$.*

AB^2+BC^2=AC^2\ \Rightarrow\ \angle B=90^\circ

**(ii) Show that $A(3,1)$, $B(-2,-3)$, $C(2,2)$ are the vertices of an isosceles triangle.**

1. Find the side vectors. $\overrightarrow{AB}=[-5,\ -4],\quad \overrightarrow{BC}=[4,\ 5],\quad \overrightarrow{CA}=[1,\ -1]$
2. Find the lengths. $|\overrightarrow{AB}|=\sqrt{25+16}=\sqrt{41},\quad |\overrightarrow{BC}|=\sqrt{16+25}=\sqrt{41},\quad |\overrightarrow{CA}|=\sqrt{1+1}=\sqrt2$
3. Two sides are equal: $|\overrightarrow{AB}|=|\overrightarrow{BC}|$, so the triangle is isosceles with the equal sides meeting at $B$.

![Triangle $ABC$ with $AB=BC=\sqrt{41}$.](../../images-shared/chart/7e5426e835bda51e.png)

*Triangle $ABC$ with $AB=BC=\sqrt{41}$.*

AB=BC=\sqrt{41}\ \Rightarrow\ \text{isosceles}

### Q4

The position vectors of points $C$ and $D$ are $3\hat\imath+2\hat\jmath$ and $\hat\imath-4\hat\jmath$ respectively. Find the position vector of point $O$ dividing the line segment joining $C$ and $D$ in the ratio $2:3$ internally.

**Solution**

1. The ratio formula: if $P$ divides $AB$ internally in the ratio $m:n$, then $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$, where $\vec a,\vec b$ are the position vectors of $A,B$.
2. Here $\vec a=3\hat\imath+2\hat\jmath$ (point $C$), $\vec b=\hat\imath-4\hat\jmath$ (point $D$), $m:n=2:3$.
3. Substitute. $\vec r=\dfrac{2(\hat\imath-4\hat\jmath)+3(3\hat\imath+2\hat\jmath)}{2+3}=\dfrac{2\hat\imath-8\hat\jmath+9\hat\imath+6\hat\jmath}{5}$
4. Simplify. $\vec r=\dfrac{11\hat\imath-2\hat\jmath}{5}=\dfrac{11}5\hat\imath-\dfrac25\hat\jmath$

![$O\left(\tfrac{11}5,-\tfrac25\right)$ lies on $CD$ with $CO:OD=2:3$.](../../images-shared/chart/84cd500d45e814a0.png)

*$O\left(\tfrac{11}5,-\tfrac25\right)$ lies on $CD$ with $CO:OD=2:3$.*

\dfrac{11}{5}\hat\imath-\dfrac25\hat\jmath

**Book answer.** $\tfrac{11}5\hat\imath-\tfrac25\hat\jmath$

### Q5

If $M(2,4)$ is mid-point of $\overline{XY}$ such that $X(-1,3)$ and $Y(x,y)$. Find the point $Y$.

**Solution**

1. The position vector of the midpoint is the average of the position vectors of the end points. $\vec m=\dfrac{\vec x+\vec y}{2}$
2. Substitute the coordinates and compare the components. $(2,4)=\left(\dfrac{-1+x}{2},\ \dfrac{3+y}{2}\right)$
3. $x$-coordinate. $\dfrac{-1+x}{2}=2\ \Rightarrow\ x-1=4\ \Rightarrow\ x=5$
4. $y$-coordinate. $\dfrac{3+y}{2}=4\ \Rightarrow\ 3+y=8\ \Rightarrow\ y=5$
5. **Check:** the midpoint of $X(-1,3)$ and $Y(5,5)$ is $\left(\dfrac{4}{2},\dfrac{8}{2}\right)=(2,4)$.

Y(5,\,5)

**Book answer.** $Y(5,5)$

### Q6

If $\overrightarrow{OA}=-\hat\imath+3\hat\jmath$, $\overrightarrow{OB}=6\hat\imath+2\hat\jmath$, find the point trisecting the join of $\overrightarrow{AB}$.

**Solution**

1. "Trisecting" means dividing $AB$ into three equal parts, so there are two trisection points, $P$ and $Q$. $P$ is nearer to $A$: $AP:PB=1:2$. $Q$ is nearer to $B$: $AQ:QB=2:1$.
2. Use the ratio formula $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$ with $\vec a=-\hat\imath+3\hat\jmath$ and $\vec b=6\hat\imath+2\hat\jmath$.
3. For $P$ ($m:n=1:2$). $\overrightarrow{OP}=\dfrac{1(6\hat\imath+2\hat\jmath)+2(-\hat\imath+3\hat\jmath)}{3}=\dfrac{4\hat\imath+8\hat\jmath}{3}$
4. For $Q$ ($m:n=2:1$). $\overrightarrow{OQ}=\dfrac{2(6\hat\imath+2\hat\jmath)+1(-\hat\imath+3\hat\jmath)}{3}=\dfrac{11\hat\imath+7\hat\jmath}{3}$
5. In coordinates the trisection points are $P\left(\tfrac43,\ \tfrac83\right),\qquad Q\left(\tfrac{11}3,\ \tfrac73\right)$

![$P$ and $Q$ divide $AB$ into three equal parts.](../../images-shared/chart/1753ddd865554257.png)

*$P$ and $Q$ divide $AB$ into three equal parts.*

P\left(\dfrac43,\dfrac83\right)\ \text{and}\ Q\left(\dfrac{11}3,\dfrac73\right)

**Book answer.** $\left(\tfrac{11}{3},\tfrac73\right)$

**Note.** The key lists only the trisection point $Q\left(\tfrac{11}3,\tfrac73\right)$ nearer to $B$. A line has two trisection points, so the other one, $P\left(\tfrac43,\tfrac83\right)$, is also given.

### Q7

Find $x$, such that the points $P(-1,x)$, $Q(3,2)$ and $R(7,3)$ are collinear.

**Solution**

1. Three points are collinear if $\overrightarrow{PQ}$ and $\overrightarrow{QR}$ are parallel, that is, if one is a scalar multiple of the other.
2. Find the two vectors. $\overrightarrow{PQ}=[3+1,\ 2-x]=[4,\ 2-x],\qquad \overrightarrow{QR}=[7-3,\ 3-2]=[4,\ 1]$
3. Parallel vectors have components in the same ratio. $\dfrac44=\dfrac{2-x}{1}$
4. Solve. $2-x=1\ \Rightarrow\ x=1$
5. **Check:** with $x=1$, $\overrightarrow{PQ}=[4,1]=\overrightarrow{QR}$. Both vectors are equal, so $P,Q,R$ lie on one line.

x=1

**Book answer.** $1$

### Q8

Find the coordinates of vertex $D$ of a parallelogram $ABCD$ if $A(-3,0)$, $B(1,-2)$ and $C(5,0)$ are its three vertices.

**Solution**

1. In a parallelogram $ABCD$ (vertices in order), opposite sides are equal vectors: $\overrightarrow{AB}=\overrightarrow{DC}$.
2. Let $D=(x,y)$ and find both vectors. $\overrightarrow{AB}=[1+3,\ -2-0]=[4,-2],\qquad \overrightarrow{DC}=[5-x,\ 0-y]$
3. Equate the components. $5-x=4\ \Rightarrow\ x=1,\qquad -y=-2\ \Rightarrow\ y=2$
4. **Check** with the diagonals: they bisect each other, so the midpoints of $AC$ and $BD$ must coincide. $\text{mid }AC=\left(\dfrac{-3+5}2,\dfrac{0+0}2\right)=(1,0),\qquad \text{mid }BD=\left(\dfrac{1+1}2,\dfrac{-2+2}2\right)=(1,0)\ \checkmark$

![Parallelogram $ABCD$ with $D(1,2)$.](../../images-shared/chart/20ade2f0d2261245.png)

*Parallelogram $ABCD$ with $D(1,2)$.*

D(1,\,2)

**Book answer.** $D(-4,7)$

**Note.** The key prints $D(-4,7)$, which does not make $ABCD$ a parallelogram: the midpoint of $BD$ would be $\left(-\tfrac32,\tfrac52\right)$, not the midpoint $(1,0)$ of $AC$. Substituting $D(1,2)$ gives $\overrightarrow{AB}=\overrightarrow{DC}=[4,-2]$ as required, so $D(1,2)$ is correct for the vertices taken in the order $A,B,C,D$.

### Q9

If $\overrightarrow{AB}=\overrightarrow{CD}$ and $A(0,2)$, $C(-2,4)$, $D(-1,5)$, then find vertex $B$.

**Solution**

1. Let $B=(x,y)$. Find both vectors. $\overrightarrow{AB}=[x-0,\ y-2]=[x,\ y-2],\qquad \overrightarrow{CD}=[-1+2,\ 5-4]=[1,\ 1]$
2. Equal vectors have equal components. $x=1,\qquad y-2=1\ \Rightarrow\ y=3$
3. **Check:** $\overrightarrow{AB}=[1-0,\ 3-2]=[1,1]=\overrightarrow{CD}$.

B(1,\,3)

**Book answer.** $B(1,3)$

### Q10

Vertices of a quadrilateral are $U(9,4)$, $V(-7,7)$, $W(-4,-7)$ and $X(5,-5)$. Find mid points of its sides and prove that the figure obtained by joining mid points consecutively is a parallelogram.

**Solution**

1. The midpoint of a side is the average of the coordinates of its end points.
2. Midpoint $P$ of $UV$. $P=\left(\dfrac{9-7}{2},\ \dfrac{4+7}{2}\right)=\left(1,\ \dfrac{11}2\right)$
3. Midpoint $Q$ of $VW$. $Q=\left(\dfrac{-7-4}{2},\ \dfrac{7-7}{2}\right)=\left(-\dfrac{11}2,\ 0\right)$
4. Midpoint $R$ of $WX$. $R=\left(\dfrac{-4+5}{2},\ \dfrac{-7-5}{2}\right)=\left(\dfrac12,\ -6\right)$
5. Midpoint $S$ of $XU$. $S=\left(\dfrac{5+9}{2},\ \dfrac{-5+4}{2}\right)=\left(7,\ -\dfrac12\right)$
6. Now show that $PQRS$ is a parallelogram: opposite sides must be equal vectors. Find $\overrightarrow{PQ}$ and $\overrightarrow{SR}$. $\overrightarrow{PQ}=\left[-\dfrac{11}2-1,\ 0-\dfrac{11}2\right]=\left[-\dfrac{13}2,\ -\dfrac{11}2\right]$
7. $\overrightarrow{SR}=\left[\dfrac12-7,\ -6+\dfrac12\right]=\left[-\dfrac{13}2,\ -\dfrac{11}2\right]$
8. Since $\overrightarrow{PQ}=\overrightarrow{SR}$, the sides $PQ$ and $SR$ are equal and parallel. A quadrilateral with one pair of opposite sides equal and parallel is a parallelogram.
9. As a second check, the other pair. $\overrightarrow{QR}=\left[\dfrac12+\dfrac{11}2,\ -6-0\right]=[6,-6],\qquad \overrightarrow{PS}=\left[7-1,\ -\dfrac12-\dfrac{11}2\right]=[6,-6]\ \checkmark$

![Quadrilateral $UVWX$ (outline) and the figure $PQRS$ (shaded) joining the midpoints of its sides.](../../images-shared/chart/6d7fe1c15a9c8fbd.png)

*Quadrilateral $UVWX$ (outline) and the figure $PQRS$ (shaded) joining the midpoints of its sides.*

\overrightarrow{PQ}=\overrightarrow{SR}\ \text{and}\ \overrightarrow{QR}=\overrightarrow{PS}\ \Rightarrow\ PQRS\text{ is a parallelogram}

**Note.** The key gives no answer for the proofs in Questions 10 to 13.

### Q11

Prove that the line segments joining the midpoints of two sides of a triangle are half in length of third side.

**Solution**

**To prove:** in triangle $ABC$, if $D$ and $E$ are the midpoints of $AB$ and $AC$, then $\overrightarrow{DE}=\tfrac12\overrightarrow{BC}$, so $DE\parallel BC$ and $DE=\tfrac12BC$.


![Triangle ABC with D the midpoint of AB and E the midpoint of AC, and the segment DE.](images/unit-7-vectors-in-plane-fig22.svg)

*Triangle ABC : D and E are the midpoints of AB and AC ; DE is half of BC .*


**Proof**

1. Let $\vec a,\vec b,\vec c$ be the position vectors of $A,B,C$ with respect to any origin $O$.
2. The position vector of the midpoint is the average of the end points. $\overrightarrow{OD}=\dfrac{\vec a+\vec b}{2},\qquad \overrightarrow{OE}=\dfrac{\vec a+\vec c}{2}$
3. $\overrightarrow{DE}=\overrightarrow{OE}-\overrightarrow{OD}$. $\overrightarrow{DE}=\dfrac{\vec a+\vec c}{2}-\dfrac{\vec a+\vec b}{2}=\dfrac{\vec c-\vec b}{2}$
4. But $\vec c-\vec b=\overrightarrow{BC}$. $\overrightarrow{DE}=\tfrac12\overrightarrow{BC}$
5. $\overrightarrow{DE}$ is a scalar multiple of $\overrightarrow{BC}$, so $DE\parallel BC$, and taking magnitudes $|\overrightarrow{DE}|=\tfrac12|\overrightarrow{BC}|$. $DE=\tfrac12BC$

\overrightarrow{DE}=\tfrac12\overrightarrow{BC}

### Q12

Prove that the joining the midpoints of the two non-parallel sides of a trapezium is parallel to its parallel sides.

**Solution**

**To prove:** in trapezium $ABCD$ with $AB\parallel DC$, if $M$ and $N$ are the midpoints of the non-parallel sides $AD$ and $BC$, then $MN\parallel AB$ and $MN\parallel DC$.


![Trapezium ABCD with AB parallel to DC. M is the midpoint of AD and N the midpoint of BC.](images/unit-7-vectors-in-plane-fig23.svg)

*Trapezium ABCD with AB\parallel DC ; M and N are the midpoints of the non-parallel sides.*


**Proof**

1. Let $\vec a,\vec b,\vec c,\vec d$ be the position vectors of $A,B,C,D$.
2. $AB\parallel DC$, so $\overrightarrow{DC}$ is a scalar multiple of $\overrightarrow{AB}$ for some scalar $k>0$ (same direction, as $ABCD$ is a trapezium). $\vec c-\vec d=k(\vec b-\vec a)$
3. Midpoints of the non-parallel sides. $\overrightarrow{OM}=\dfrac{\vec a+\vec d}{2},\qquad \overrightarrow{ON}=\dfrac{\vec b+\vec c}{2}$
4. $\overrightarrow{MN}=\overrightarrow{ON}-\overrightarrow{OM}$. $\overrightarrow{MN}=\dfrac{\vec b+\vec c-\vec a-\vec d}{2}=\dfrac{(\vec b-\vec a)+(\vec c-\vec d)}{2}$
5. Replace $\vec c-\vec d$ by $k(\vec b-\vec a)$. $\overrightarrow{MN}=\dfrac{(\vec b-\vec a)+k(\vec b-\vec a)}{2}=\dfrac{1+k}{2}\,\overrightarrow{AB}$
6. $\overrightarrow{MN}$ is a scalar multiple of $\overrightarrow{AB}$, so $MN\parallel AB$. Since $AB\parallel DC$, also $MN\parallel DC$.

> **Remember**
> The same working shows
>
> MN=\tfrac12(AB+DC)
>
> because
>
> |\overrightarrow{DC}|=k|\overrightarrow{AB}|
>
> .
>

\overrightarrow{MN}=\dfrac{1+k}{2}\overrightarrow{AB}\ \Rightarrow\ MN\parallel AB\parallel DC

### Q13

Prove that the line segment joining mid points of adjacent sides of a square or rectangle or parallelogram divides the corresponding diagonal in the ratio $1:3$.

**Solution**

A square and a rectangle are special parallelograms, so it is enough to prove the result for a parallelogram.

**To prove:** in parallelogram $ABCD$, let $P$ and $Q$ be the midpoints of the adjacent sides $AB$ and $AD$. Then $PQ$ meets the diagonal $AC$ at a point $N$ with $AN:NC=1:3$.


![Parallelogram ABCD with P the midpoint of AB, Q the midpoint of AD, the segment PQ and the diagonal AC meeting at N.](images/unit-7-vectors-in-plane-fig24.svg)

*Parallelogram ABCD : PQ cuts the diagonal AC at N , with AN:NC=1:3 .*


**Proof**

1. Take $A$ as the origin. Let $\overrightarrow{AB}=\vec b$ and $\overrightarrow{AD}=\vec d$.
2. The diagonal is the sum of the two sides (parallelogram law). $\overrightarrow{AC}=\vec b+\vec d$
3. The midpoints of the sides. $\overrightarrow{AP}=\tfrac12\vec b,\qquad \overrightarrow{AQ}=\tfrac12\vec d$
4. Let $N$ be the midpoint of $PQ$. Its position vector is the average of those of $P$ and $Q$. $\overrightarrow{AN}=\dfrac{\tfrac12\vec b+\tfrac12\vec d}{2}=\tfrac14(\vec b+\vec d)$
5. So $\overrightarrow{AN}=\tfrac14\overrightarrow{AC}$. Hence $N$ lies on the diagonal $AC$, and it also lies on $PQ$ because it is the midpoint of $PQ$. So $N$ is the point where $PQ$ meets $AC$. $\overrightarrow{AN}=\tfrac14\overrightarrow{AC}$
6. Then $\overrightarrow{NC}=\overrightarrow{AC}-\overrightarrow{AN}=\tfrac34\overrightarrow{AC}$, so the ratio of the lengths is $AN:NC=\tfrac14:\tfrac34=1:3$

AN:NC=1:3

## Miscellaneous Exercise 7p. 158–159

Question 1 is multiple choice on the basic ideas of the unit: scalar and vector, position vector, magnitude, unit vector, equal and parallel vectors. Questions 2 to 4 use components; Questions 5 to 8 are applications in which forces or velocities are resolved into components, added, and the magnitude $\sqrt{x^2+y^2}$ and direction $\tan^{-1}(y/x)$ of the resultant are found.

### Q1 (i)

Which of the following is a scalar quantity?

- A. velocity
- **B. speed** ← correct answer
- C. torque
- D. force

**Why**

A scalar has magnitude only. Speed is just "how fast" (a number with a unit), with no direction. Velocity, torque and force all need a direction as well, so they are vectors.

### Q1 (ii)

Which of the following is a vector quantity?

- **A. velocity** ← correct answer
- B. speed
- C. distance
- D. work

**Why**

Velocity is speed in a stated direction, so it has both magnitude and direction. Speed, distance and work are completely described by a number and a unit, so they are scalars.

### Q1 (iii)

If $\vec a$ and $\vec b$ are position vectors of points $A$ and $B$ respectively, then $\overrightarrow{AB}$ is:

- A. $\vec b+\vec a$
- B. $\vec a-\vec b$
- **C. $\vec b-\vec a$** ← correct answer
- D. $-\vec b-\vec a$

**Why**

By the triangle law $\overrightarrow{OA}+\overrightarrow{AB}=\overrightarrow{OB}$, so $\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}=\vec b-\vec a$: position vector of the head minus that of the tail. Option (b) is $\overrightarrow{BA}$, the vector in the opposite direction.

### Q1 (iv)

Which of the following is not a symbol of vector $a$?

- A. $\vec a$
- B. $\underline{a}$
- C. $\mathbf{a}$
- **D. $|\vec a|$** ← correct answer

**Why**

A vector is written with an arrow ($\vec a$), an underline ($\underline a$) or in bold ($\mathbf a$). The bars in $|\vec a|$ mean the magnitude of the vector, which is a number, not a vector.

### Q1 (v)

If $\overrightarrow{OP}=[-6,7]$, then $-\overrightarrow{OP}$ is equal to:

- A. $[-6,7]$
- B. $[6,7]$
- **C. $[6,-7]$** ← correct answer
- D. $[-6,-7]$

**Why**

The negative of a vector changes the sign of both components: $-[x,y]=[-x,-y]$, so $-[-6,7]=[6,-7]$. Changing only one sign (options b and d) gives a vector of the same length in a different direction, not the opposite one.

### Q1 (vi)

If $\vec u=-5\hat\imath+12\hat\jmath$, then $|\vec u|$ is equal to:

- A. $17$
- B. $7$
- C. $169$
- **D. $13$** ← correct answer

**Why**

Use $|\vec u|=\sqrt{x^2+y^2}$.

> |\vec u|=\sqrt{(-5)^2+12^2}=\sqrt{25+144}=\sqrt{169}=13
>

Option (c) forgets the square root; option (a) adds the components $5+12$.

### Q1 (vii)

Given that $\vec u$ is any vector. Which of the following is true?

- **A. $|-\vec u|=|\vec u|$** ← correct answer
- B. $-|\vec u|=|\vec u|$
- C. $|\vec u|+|-\vec u|=0$
- D. $|\vec u|=0$

**Why**

A vector and its negative have the same length, $|-\vec u|=|\vec u|$ (a Key Fact of the unit). The other options are false: $|\vec u|\ge0$, so $-|\vec u|=|\vec u|$ and $|\vec u|+|-\vec u|=0$ hold only for the zero vector, and $|\vec u|=0$ only if $\vec u=\vec 0$.

### Q1 (viii)

The unit vector of the vector $\vec u=6\hat\imath+10\hat\jmath-2\hat\jmath$ is:

- A. $\dfrac{3\hat\imath}5-\dfrac{4\hat\jmath}5$
- **B. $\dfrac{3\hat\imath}5+\dfrac{4\hat\jmath}5$** ← correct answer
- C. $-\dfrac{3\hat\imath}5-\dfrac{4\hat\jmath}5$
- D. $-\dfrac{3\hat\imath}5+\dfrac{4\hat\jmath}5$

**Why**

1. Collect the $\hat\jmath$ terms first. $\vec u=6\hat\imath+(10-2)\hat\jmath=6\hat\imath+8\hat\jmath$
2. Magnitude. $|\vec u|=\sqrt{36+64}=10$
3. Divide by the magnitude. $\hat u=\dfrac{6\hat\imath+8\hat\jmath}{10}=\dfrac{3\hat\imath}5+\dfrac{4\hat\jmath}5$

The unit vector points the same way as $\vec u$, so both components are positive.

### Q1 (ix)

If $\vec a=\lambda\vec b$, $\vec a=12\hat\imath-18\hat\jmath$ and $\vec b=-2\hat\imath+3\hat\jmath$, then $\lambda$ is equal to:

- A. $3$
- B. $-3$
- C. $6$
- **D. $-6$** ← correct answer

**Why**

1. Compare the components of $\vec a=\lambda\vec b$. $12=\lambda(-2)\ \Rightarrow\ \lambda=-6,\qquad -18=\lambda(3)\ \Rightarrow\ \lambda=-6$

Both components give $\lambda=-6$: the vectors point in opposite directions, so $\lambda$ must be negative.

### Q1 (x)

If $\vec u=[-5x,8]$ and $\vec v=[10,4y]$ are equal vectors, then:

- A. $x=2,\ y=2$
- B. $x=-2,\ y=-2$
- **C. $x=-2,\ y=2$** ← correct answer
- D. $x=2,\ y=-2$

**Why**

1. Equal vectors have equal components. $-5x=10\ \Rightarrow\ x=-2,\qquad 8=4y\ \Rightarrow\ y=2$

### Q1 (xi)

If $\vec p=[5,-6]$ and $\vec q=[2,6]$, then $\vec p-2\vec q$ is:

- **A. $[1,-18]$** ← correct answer
- B. $[9,18]$
- C. $[1,18]$
- D. $[-9,-18]$

**Why**

1. Multiply first, then subtract component by component. $\vec p-2\vec q=[5,-6]-[4,12]=[5-4,\ -6-12]=[1,-18]$

### Q1 (xii)

If $\vec u=5\hat\imath+10\hat\jmath$ and $\vec v=4\hat\jmath$, then $|\vec u-\vec v|$ is:

- A. $\sqrt{123}$
- **B. $\sqrt{61}$** ← correct answer
- C. $\sqrt{11}$
- D. $-\sqrt{61}$

**Why**

1. Subtract. $\vec u-\vec v=5\hat\imath+(10-4)\hat\jmath=5\hat\imath+6\hat\jmath$
2. Magnitude. $|\vec u-\vec v|=\sqrt{25+36}=\sqrt{61}$

A magnitude can never be negative, so option (d) is impossible.

### Q1 (xiii)

Which of the following vectors represents a position vector?

- **A. $\overrightarrow{OP}$** ← correct answer
- B. $-\overrightarrow{OP}$
- C. $\overrightarrow{PO}$
- D. $\overrightarrow{PQ}$

**Why**

A position vector has its tail at the origin $O$ and its head at the point. $\overrightarrow{OP}$ is the position vector of $P$. $\overrightarrow{PO}$ and $-\overrightarrow{OP}$ point towards $O$ (tail not at the origin), and $\overrightarrow{PQ}$ does not start at $O$.

### Q1 (xiv)

What type of a quadrilateral $ABCD$ is, if $\overrightarrow{AB}=\dfrac23\overrightarrow{DC}$?

- A. kite
- B. rectangle
- **C. trapezium** ← correct answer
- D. rhombus

**Why**

$\overrightarrow{AB}=\tfrac23\overrightarrow{DC}$ says $AB\parallel DC$ and $|AB|=\tfrac23|DC|$. One pair of opposite sides is parallel but they are unequal in length, which is exactly a trapezium. If $AB$ and $DC$ were equal it would be a parallelogram, and nothing is said about angles or the other two sides, so it cannot be a kite, rectangle or rhombus.

### Q2

Given $\vec p=3\hat\imath-4\hat\jmath$ and $\vec q=-3\hat\imath-4\hat\jmath$. Prove that $|\vec p|=|\vec q|$. Is $\vec p=\vec q$?

**Solution**

1. Magnitude of $\vec p$. $|\vec p|=\sqrt{3^2+(-4)^2}=\sqrt{9+16}=\sqrt{25}=5$
2. Magnitude of $\vec q$. $|\vec q|=\sqrt{(-3)^2+(-4)^2}=\sqrt{9+16}=\sqrt{25}=5$
3. Both have the same magnitude. $|\vec p|=|\vec q|=5$
4. Two vectors are equal only if they have the same magnitude **and** the same direction, that is, equal components. The $x$-components are $3$ and $-3$, which are different. $3\neq-3\ \Rightarrow\ \vec p\neq\vec q$

![$\vec p$ and $\vec q$ have the same length $5$ but point in different directions.](../../images-shared/chart/2b7da403e04f17a4.png)

*$\vec p$ and $\vec q$ have the same length $5$ but point in different directions.*

|\vec p|=|\vec q|=5,\ \text{but }\vec p\neq\vec q

**Book answer.** $\vec p\neq\vec q$

### Q3

If $\vec a=2\hat\imath-4\hat\jmath$ and $\vec b=-2\hat\imath+x\hat\jmath$, then find the value of $x$ if $|\vec a+2\vec b|=6$.

**Solution**

1. Find $\vec a+2\vec b$. $\vec a+2\vec b=(2\hat\imath-4\hat\jmath)+(-4\hat\imath+2x\hat\jmath)=-2\hat\imath+(2x-4)\hat\jmath$
2. Use $|\vec a+2\vec b|=6$ and square both sides. $\sqrt{(-2)^2+(2x-4)^2}=6\ \Rightarrow\ 4+(2x-4)^2=36$
3. Simplify. $(2x-4)^2=32\ \Rightarrow\ 2x-4=\pm\sqrt{32}=\pm4\sqrt2$
4. Solve for $x$. $x=2\pm2\sqrt2$
5. **Check** with $x=2+2\sqrt2$: $2x-4=4\sqrt2$, so $|\vec a+2\vec b|=\sqrt{4+32}=6$. The other value works in the same way. $\sqrt{4+(\pm4\sqrt2)^2}=\sqrt{36}=6\ \checkmark$
6. Approximate values. $x\approx4.83\ \text{or}\ x\approx-0.83$

x=2\pm2\sqrt2

**Book answer.** $x=2$

**Note.** The key gives $x=2$, but then $\vec a+2\vec b=-2\hat\imath+0\hat\jmath$ and its magnitude is $2$, not $6$. Substituting back shows only $x=2\pm2\sqrt2$ satisfy the condition, so the key looks misprinted.

### Q4

In $\triangle OAB$, $\overrightarrow{OA}=\vec a$, $\overrightarrow{OB}=\vec b$ and $M$ is mid-point of $\overrightarrow{OA}$. Write the following vectors in terms of $\vec a$ and $\vec b$.


![Triangle OAB with M the midpoint of OA, OA equal to a and OB equal to b.](images/unit-7-vectors-in-plane-fig25.svg)

*Triangle OAB with \overrightarrow{OA}=\vec a , \overrightarrow{OB}=\vec b and M the midpoint of OA .*


**Solution**

**(i) $\overrightarrow{OM}$**

1. $M$ is the midpoint of $OA$, so $\overrightarrow{OM}$ is half of $\overrightarrow{OA}$. $\overrightarrow{OM}=\tfrac12\overrightarrow{OA}=\tfrac12\vec a$

\tfrac12\vec a

**(ii) $\overrightarrow{AM}$**

1. $\overrightarrow{AM}$ points from $A$ towards $O$, half of the way, so it is half of $\overrightarrow{AO}=-\vec a$. $\overrightarrow{AM}=\tfrac12\overrightarrow{AO}=-\tfrac12\vec a$
2. Check with the triangle law. $\overrightarrow{AM}=\overrightarrow{OM}-\overrightarrow{OA}=\tfrac12\vec a-\vec a=-\tfrac12\vec a\ \checkmark$

-\tfrac12\vec a

**(iii) $\overrightarrow{BM}$**

1. Go from $B$ to $O$ and then from $O$ to $M$ (head to tail), or use head minus tail. $\overrightarrow{BM}=\overrightarrow{OM}-\overrightarrow{OB}=\tfrac12\vec a-\vec b$
2. Written the other way round, $\overrightarrow{MB}=\vec b-\tfrac12\vec a$, which is the opposite vector.

\tfrac12\vec a-\vec b

**(iv) $\overrightarrow{OB}+\overrightarrow{BA}$**

1. Head to tail rule: going from $O$ to $B$ and then from $B$ to $A$ is the same as going from $O$ to $A$. $\overrightarrow{OB}+\overrightarrow{BA}=\overrightarrow{OA}=\vec a$
2. Check by components of the vectors: $\overrightarrow{BA}=\vec a-\vec b$, so $\vec b+(\vec a-\vec b)=\vec a\ \checkmark$.

\vec a

**Book answer.** (i) $\tfrac12\vec a$ (ii) $-\tfrac12\vec a$ (iii) $\vec b-\tfrac12\vec a$ (iv) $\vec a$

**Note.** For (iii) the key prints $\vec b-\tfrac12\vec a$, which is $\overrightarrow{MB}$. The vector $\overrightarrow{BM}$ (from $B$ to $M$) is $\tfrac12\vec a-\vec b$, the opposite of the key. Parts (i), (ii) and (iv) agree with the key.

### Q5

Two tractors are pulling a truck stuck in the mud. First tractor is pulling with a force of $250\,\mathrm{N}$ at an angle of $50^\circ$ with the horizontal while the second tractor is pulling with a force of $300\,\mathrm{N}$ at an angle of $40^\circ$ with the horizontal. What is the magnitude and direction of the resultant force?

**Solution**

Given

- F_1 = 250\,\mathrm{N} at $50^\circ$ with the horizontal
- F_2 = 300\,\mathrm{N} at $40^\circ$ with the horizontal

To find

- magnitude and direction of the resultant force \vec F

**Method: add the components**

1. Split each force into horizontal and vertical components with $F_x=F\cos\theta$ and $F_y=F\sin\theta$.
2. First tractor. $\vec F_1=[250\cos50^\circ,\ 250\sin50^\circ]=[160.70,\ 191.51]$
3. Second tractor. $\vec F_2=[300\cos40^\circ,\ 300\sin40^\circ]=[229.81,\ 192.84]$
4. The resultant is the sum of the two vectors. $\vec F=\vec F_1+\vec F_2=[160.70+229.81,\ 191.51+192.84]=[390.51,\ 384.35]$
5. Magnitude, $|\vec F|=\sqrt{F_x^2+F_y^2}$. $|\vec F|=\sqrt{390.51^2+384.35^2}=\sqrt{300\,223}\approx547.9\,\mathrm{N}$
6. Direction, $\theta=\tan^{-1}(F_y/F_x)$. $\theta=\tan^{-1}\!\left(\dfrac{384.35}{390.51}\right)\approx44.5^\circ$
7. **Check** with the parallelogram law. The angle between the forces is $50^\circ-40^\circ=10^\circ$. $|\vec F|^2=250^2+300^2+2(250)(300)\cos10^\circ=62500+90000+147\,721=300\,221\ \Rightarrow\ |\vec F|\approx547.9\ \checkmark$

![The two pulling forces $\vec F_1$ and $\vec F_2$ (ink) and the resultant $\vec F$ (accent), in newtons.](../../images-shared/chart/c27910463a25363b.png)

*The two pulling forces $\vec F_1$ and $\vec F_2$ (ink) and the resultant $\vec F$ (accent), in newtons.*

|\vec F|\approx547.9\,\mathrm{N}\ \text{at about }44.5^\circ\text{ with the horizontal}

**Book answer.** $533.82$ N, $44.05^\circ$ with horizontal

**Note.** The key gives $533.82\,\mathrm{N}$ at $44.05^\circ$. Substituting the data back (components above, and independently the parallelogram law) gives $547.9\,\mathrm{N}$ at $44.5^\circ$, so the key's values appear slightly off; the method is the same.

### Q6

Ammar and Javed are playing with a ball. Ammar throws two balls for Javed to catch. The path of the two balls is described by the vectors $\mathbf V_1=120\hat\imath+12\hat\jmath$ and $\mathbf V_2=90\hat\imath-30\hat\jmath$ where the distances are expressed in meters.

**Solution**

**(i) How much farther did the first ball travel as compared with the second ball?**

1. The distance travelled by a ball is the magnitude of its vector. $|\mathbf V_1|=\sqrt{120^2+12^2}=\sqrt{14\,544}\approx120.60\,\mathrm{m}$
2. Second ball. $|\mathbf V_2|=\sqrt{90^2+(-30)^2}=\sqrt{9000}\approx94.87\,\mathrm{m}$
3. The difference of the distances. $|\mathbf V_1|-|\mathbf V_2|=120.60-94.87=25.73\,\mathrm{m}$

25.73\,\mathrm{m}\ \text{farther}

**(ii) What is the distance between the two balls thrown?**

1. Each vector gives the position of a ball relative to Ammar. The vector from the second ball to the first ball is the difference of the two vectors. $\mathbf V_1-\mathbf V_2=(120-90)\hat\imath+(12+30)\hat\jmath=30\hat\imath+42\hat\jmath$
2. The distance between the balls is its magnitude. $|\mathbf V_1-\mathbf V_2|=\sqrt{30^2+42^2}=\sqrt{2664}\approx51.61\,\mathrm{m}$

![The two paths from Ammar (ink) and the vector joining the two balls (accent).](../../images-shared/chart/a69665050a018910.png)

*The two paths from Ammar (ink) and the vector joining the two balls (accent).*

51.61\,\mathrm{m}

**Book answer.** (i) $25.73$ m farther; (ii) $43.68$ m

**Note.** Part (i) agrees with the key. For (ii) the key prints $43.68$ m, but the difference vector is $[30,42]$ and its length is $\sqrt{2664}\approx51.61$ m (the key's value would need a different vector).

### Q7

Ahmad can swim in still water with a speed of $6\,\mathrm{m/s}$. He goes swimming in a river Chenab which has a current flowing towards west with a speed of $1.5\,\mathrm{m/s}$. Assuming his speed is the same, what is his resultant velocity if:

**Solution**

Take east as the positive $x$-direction and north as the positive $y$-direction. The current is $\vec c=[-1.5,\ 0]\,\mathrm{m/s}$. The resultant velocity is the sum of his swimming velocity and the current.

**(i) He tries to swim due west along the current?**

1. His swimming velocity is $6$ m/s towards west. $\vec s=[-6,0]$
2. Add the current. $\vec v=\vec s+\vec c=[-6-1.5,\ 0]=[-7.5,\ 0]$
3. The speeds add because both are in the same direction. $|\vec v|=7.5\,\mathrm{m/s}\ \text{towards west}$

7.5\,\mathrm{m/s}\ \text{west}

**(ii) He tries to swim due east against the current?**

1. His swimming velocity is $6$ m/s towards east. $\vec s=[6,0]$
2. Add the current. $\vec v=[6-1.5,\ 0]=[4.5,\ 0]$
3. The current opposes him, so the speeds subtract. $6>1.5$, so he still moves east. $|\vec v|=4.5\,\mathrm{m/s}\ \text{towards east}$

4.5\,\mathrm{m/s}\ \text{east}

**(iii) He tries to swim north across the river?**

1. His swimming velocity is $6$ m/s towards north. $\vec s=[0,6]$
2. Add the current. $\vec v=[0-1.5,\ 6]=[-1.5,\ 6]$
3. The two parts are at right angles, so use Pythagoras for the speed. $|\vec v|=\sqrt{1.5^2+6^2}=\sqrt{38.25}\approx6.18\,\mathrm{m/s}$
4. The current pushes him towards the west, so the direction is west of north. The angle from north is $\theta=\tan^{-1}\!\left(\dfrac{1.5}{6}\right)=\tan^{-1}(0.25)\approx14.04^\circ$

![East is $x$, north is $y$ (m/s). The swimming velocity $\vec s$ and the current $\vec c$ (ink) give the resultant $\vec v$ (accent).](../../images-shared/chart/9d31605c5ae3e14c.png)

*East is $x$, north is $y$ (m/s). The swimming velocity $\vec s$ and the current $\vec c$ (ink) give the resultant $\vec v$ (accent).*

6.18\,\mathrm{m/s}\ \text{at }14.04^\circ\ \text{west of north}

**Book answer.** (i) $7.5$ m/s west; (ii) $4.5$ m/s east; (iii) $6.18$ m/s at an angle of $14.04^\circ$ north of east

**Note.** In (iii) the key says "$14.04^\circ$ north of east". The resultant $[-1.5,6]$ points mostly north and a little west, so the correct description is $14.04^\circ$ west of north (equivalently $75.96^\circ$ north of west, or $104.04^\circ$ from the east direction). The speed $6.18$ m/s agrees with the key.

### Q8

A plane is travelling north with a speed of $150\,\mathrm{km/h}$. A steady wind is blowing due east with a speed of $50\,\mathrm{km/h}$.

**Solution**

**(i) What is the resultant speed of the plane?**

1. Take east as $x$ and north as $y$. The plane has velocity $[0,150]$ and the wind has velocity $[50,0]$.
2. Add. $\vec v=[0+50,\ 150+0]=[50,\ 150]$
3. The speed is the magnitude. $|\vec v|=\sqrt{50^2+150^2}=\sqrt{25\,000}\approx158.11\,\mathrm{km/h}$
4. Its direction is east of north by $\tan^{-1}\!\left(\dfrac{50}{150}\right)\approx18.4^\circ$

![Velocities in km/h (east $x$, north $y$): the plane and the wind (ink) give the resultant $\vec v$ (accent).](../../images-shared/chart/cc515edd2b3fe3eb.png)

*Velocities in km/h (east $x$, north $y$): the plane and the wind (ink) give the resultant $\vec v$ (accent).*

158.11\,\mathrm{km/h}

**(ii) How far is the plane from its starting point after 10 hours?**

1. The plane moves with constant velocity, so distance $=$ speed $\times$ time. $d=158.11\times10=1581.1\,\mathrm{km}$
2. Same result from the displacement vector $10\vec v=[500,1500]$. $\sqrt{500^2+1500^2}=\sqrt{2\,500\,000}\approx1581.1\,\mathrm{km}$

1581.1\,\mathrm{km}

**Book answer.** (i) $158.11$ km/h; (ii) $1581.1$ km

## FBISE 2026 questions

Questions from the FBISE SSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### FBISE SSC-II 2026 Annual I, Set B, MCQ 7 · 1 mark

If $\underline{a}=\hat{\imath}+\hat{\jmath}$ and $\underline{b}=\hat{\imath}-\hat{\jmath}$, then $\hat{\imath}$ can be expressed as:

- A. $\underline{a}+\underline{b}$
- B. $\dfrac12(\underline{a}-\underline{b})$
- **C. $\dfrac12(\underline{a}+\underline{b})$** ← correct answer
- D. $\underline{a}-\underline{b}$

**Why**

1. Add the two vectors. The $\hat{\jmath}$ parts cancel. $\underline{a}+\underline{b}=(\hat{\imath}+\hat{\jmath})+(\hat{\imath}-\hat{\jmath})=2\hat{\imath}$
2. Divide by 2 to leave $\hat{\imath}$. $\hat{\imath}=\dfrac12(\underline{a}+\underline{b})$

Option A is $2\hat{\imath}$ (the factor $\tfrac12$ is missing). Options B and D use $\underline{a}-\underline{b}=2\hat{\jmath}$, so they give $\hat{\jmath}$ and $2\hat{\jmath}$, not $\hat{\imath}$.

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (v) OR · 4 marks

A point $P(-1,4)$ is translated by a vector $\vec v=[3,-2]$ to a point $Q$. (a) Determine the coordinates of point $Q$. (b) If another point $R(5,7)$ is translated by $\vec v=[3,-2]$ to a point $S$, verify whether $S(8,5)$ is correct.

**Solution**

**(a) Coordinates of $Q$.**

1. A translation by $[a,b]$ adds $a$ to the $x$-coordinate and $b$ to the $y$-coordinate. $(x,y)\to(x+a,\ y+b)$
2. Here $[a,b]=[3,-2]$: 3 units right and 2 units down. $Q=(-1+3,\ 4+(-2))=(2,2)$

![Both arrows are the same vector $[3,-2)$: 3 units right and 2 units down. $P\to Q$ is part (a); $R\to S$ is part (b).](../../images-shared/chart/99e5dfb0411d1d38.png)

*Both arrows are the same vector $[3,-2]$: 3 units right and 2 units down. $P\to Q$ is part (a); $R\to S$ is part (b).*

Q(2,\,2)

**(b) Verify $S(8,5)$.**

1. Translate $R(5,7)$ by $[3,-2]$. $S=(5+3,\ 7+(-2))=(8,5)$
2. This equals the given point, so the statement is correct.

S=(8,5)\ \text{is correct}

Q(2,2);\ S(8,5)\ \text{is correct}

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (vi) · 4 marks

Two points $A(1,2)$ and $B(5,6)$ are given. Find the vector $\overrightarrow{AB}$. Find a unit vector in the direction of $\overrightarrow{AB}$.

**Solution**

1. Head minus tail gives the vector from $A$ to $B$. $\overrightarrow{AB}=[5-1,\ 6-2]=[4,4]=4\hat{\imath}+4\hat{\jmath}$
2. Magnitude. $|\overrightarrow{AB}|=\sqrt{4^{2}+4^{2}}=\sqrt{32}=4\sqrt2$
3. Divide the vector by its magnitude to get the unit vector. $\hat u=\dfrac{[4,4]}{4\sqrt2}=\left[\dfrac{1}{\sqrt2},\dfrac{1}{\sqrt2}\right]=\dfrac{1}{\sqrt2}\hat{\imath}+\dfrac{1}{\sqrt2}\hat{\jmath}$
4. Check: the squares of the components add to 1. $\dfrac12+\dfrac12=1$

\overrightarrow{AB}=[4,4],\quad \hat u=\dfrac{1}{\sqrt2}\hat{\imath}+\dfrac{1}{\sqrt2}\hat{\jmath}

### FBISE SSC-II 2026 Annual I, Set B, Q.4 · 8 marks

Given four points $A(1,2)$, $B(5,2)$, $C(7,6)$ and $D(3,6)$. (a) If $O(0,0)$ is the reference point, find the position vectors of points $A$, $B$, $C$ and $D$. (b) Find the vectors $\overrightarrow{AB}$, $\overrightarrow{DC}$, $\overrightarrow{AD}$ and $\overrightarrow{BC}$. (c) Using the vector method show that $ABCD$ is a parallelogram.

**Solution**

**(a) Position vectors.**

The position vector of a point has its tail at $O$ and its head at the point, so its components are the coordinates of the point.

1. Write each as $[x,y]$. $\overrightarrow{OA}=[1,2],\quad \overrightarrow{OB}=[5,2],\quad \overrightarrow{OC}=[7,6],\quad \overrightarrow{OD}=[3,6]$

\overrightarrow{OA}=[1,2],\ \overrightarrow{OB}=[5,2],\ \overrightarrow{OC}=[7,6],\ \overrightarrow{OD}=[3,6]

**(b) The four vectors.**

Use head minus tail: $\overrightarrow{PQ}=\overrightarrow{OQ}-\overrightarrow{OP}$.

1. $\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}$. $\overrightarrow{AB}=[5-1,\ 2-2]=[4,0]$
2. $\overrightarrow{DC}=\overrightarrow{OC}-\overrightarrow{OD}$. $\overrightarrow{DC}=[7-3,\ 6-6]=[4,0]$
3. $\overrightarrow{AD}=\overrightarrow{OD}-\overrightarrow{OA}$. $\overrightarrow{AD}=[3-1,\ 6-2]=[2,4]$
4. $\overrightarrow{BC}=\overrightarrow{OC}-\overrightarrow{OB}$. $\overrightarrow{BC}=[7-5,\ 6-2]=[2,4]$

\overrightarrow{AB}=[4,0],\ \overrightarrow{DC}=[4,0],\ \overrightarrow{AD}=[2,4],\ \overrightarrow{BC}=[2,4]

**(c) Show that $ABCD$ is a parallelogram.**

A quadrilateral is a parallelogram when one pair of opposite sides is equal and parallel as vectors, that is, $\overrightarrow{AB}=\overrightarrow{DC}$.

1. From part (b) the two vectors have the same components, so they are equal. $\overrightarrow{AB}=[4,0]=\overrightarrow{DC}$
2. Equal vectors have the same length and the same direction, so $AB\parallel DC$ and $AB=DC$.
3. The other pair agrees too. $\overrightarrow{AD}=[2,4]=\overrightarrow{BC}$
4. $\overrightarrow{AB}$ is not a multiple of $\overrightarrow{AD}$ ($[4,0]\neq\lambda[2,4]$), so $A$, $B$, $D$ are not in one line and the figure is a real quadrilateral. Hence $ABCD$ is a parallelogram.

![$ABCD$: opposite sides $AB$ and $DC$ are both $[4,0)$, and $AD$ and $BC$ are both $[2,4)$.](../../images-shared/chart/a3718308c86e9e13.png)

*$ABCD$: opposite sides $AB$ and $DC$ are both $[4,0]$, and $AD$ and $BC$ are both $[2,4]$.*

\overrightarrow{AB}=\overrightarrow{DC}\ \Rightarrow\ ABCD\ \text{is a parallelogram}

### FBISE SSC-II 2026 Annual I, Set D, MCQ 7 · 1 mark

If $\underline{a}=2\hat{\imath}+\hat{\jmath}$ and $\underline{b}=\hat{\imath}+\hat{\jmath}$, then vector $\hat{\imath}$ is equal to:

- **A. $\underline{a}-\underline{b}$** ← correct answer
- B. $2\underline{a}-\underline{b}$
- C. $\underline{b}-\underline{a}$
- D. $\dfrac12(\underline{a}-\underline{b})$

**Why**

1. Subtract. The $\hat{\jmath}$ parts cancel. $\underline{a}-\underline{b}=(2\hat{\imath}+\hat{\jmath})-(\hat{\imath}+\hat{\jmath})=\hat{\imath}$

Option C is $-\hat{\imath}$ (order reversed). Option D gives $\tfrac12\hat{\imath}$: the factor $\tfrac12$ is only needed when $\underline{a}-\underline{b}$ comes out as $2\hat{\imath}$, which is not the case here. Option B is $2\underline{a}-\underline{b}=3\hat{\imath}+\hat{\jmath}$.

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (v) OR · 4 marks

A point $A(4,-3)$ is translated to a point $B(9,1)$. (a) Find the translation vector that maps $A$ to $B$. (b) Using the same vector, determine the image of point $C(-2,5)$.

**Solution**

**(a) Translation vector.**

1. The translation vector is the vector from the pre-image to the image: head minus tail. $\overrightarrow{AB}=[9-4,\ 1-(-3)]=[5,4]$
2. Check: $A$ plus this vector gives $B$. $(4+5,\ -3+4)=(9,1)$

[5,\,4]

**(b) Image of $C(-2,5)$.**

1. Add the components of the vector to the coordinates of $C$. $C'=(-2+5,\ 5+4)=(3,9)$

![The same vector $[5,4)$ takes $A$ to $B$ and $C$ to $C'$.](../../images-shared/chart/8113ba5b954f419e.png)

*The same vector $[5,4]$ takes $A$ to $B$ and $C$ to $C'$.*

C'(3,\,9)

[5,4];\ C'(3,9)

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (vi) · 4 marks

Given $\underline{a}=\hat{\imath}+2\hat{\jmath}$ and $\underline{b}=3\hat{\imath}-\hat{\jmath}$. (i) Find the vector $2\underline{a}-\underline{b}$. (ii) Find a unit vector in the direction of $2\underline{a}-\underline{b}$.

**Solution**

**(i) $2\underline{a}-\underline{b}$.**

1. Multiply $\underline{a}$ by 2. $2\underline{a}=2\hat{\imath}+4\hat{\jmath}$
2. Subtract $\underline{b}$ component by component. $2\underline{a}-\underline{b}=(2-3)\hat{\imath}+(4-(-1))\hat{\jmath}=-\hat{\imath}+5\hat{\jmath}$

-\hat{\imath}+5\hat{\jmath}

**(ii) Unit vector.**

1. Magnitude of $\vec w=-\hat{\imath}+5\hat{\jmath}$. $|\vec w|=\sqrt{(-1)^{2}+5^{2}}=\sqrt{26}$
2. Divide by the magnitude. $\hat w=\dfrac{-\hat{\imath}+5\hat{\jmath}}{\sqrt{26}}=-\dfrac{1}{\sqrt{26}}\hat{\imath}+\dfrac{5}{\sqrt{26}}\hat{\jmath}$
3. Check: $\dfrac{1}{26}+\dfrac{25}{26}=1$.

-\dfrac{1}{\sqrt{26}}\hat{\imath}+\dfrac{5}{\sqrt{26}}\hat{\jmath}

### FBISE SSC-II 2026 Annual I, Set D, Q.4 · 2+6 = 8 marks

An engineer designing a roller coaster in a city models three track sections as vectors $\overline{A}=3\hat{\imath}+4\hat{\jmath}$, $\overline{B}=6\hat{\imath}+8\hat{\jmath}$ and $\overline{C}=4\hat{\imath}-3\hat{\jmath}$. (a) Show whether $\overline{A}$ and $\overline{B}$ are parallel. (b) Find numbers $p$ and $q$ when $p\overline{A}+q\overline{C}=\overline{B}$. (c) Translating $\overline{A}$ 5 units left and 4 units up, find the new position of the terminal point, taking the origin as reference point.

**Solution**

**(a) Are $\overline{A}$ and $\overline{B}$ parallel?**

1. Two vectors are parallel when their matching components have the same ratio. $\dfrac{6}{3}=2,\qquad \dfrac{8}{4}=2$
2. Both ratios are equal, so $\overline{B}=2\overline{A}$. $\overline{B}=2(3\hat{\imath}+4\hat{\jmath})=6\hat{\imath}+8\hat{\jmath}$
3. $\lambda=2>0$, so they are parallel and point the same way.

\overline{B}=2\overline{A}\ \Rightarrow\ \text{parallel}

**(b) Find $p$ and $q$.**

1. Write the condition in components. $p(3\hat{\imath}+4\hat{\jmath})+q(4\hat{\imath}-3\hat{\jmath})=6\hat{\imath}+8\hat{\jmath}$
2. Compare the $\hat{\imath}$ and $\hat{\jmath}$ components (equal vectors have equal components). $3p+4q=6\quad\text{(1)},\qquad 4p-3q=8\quad\text{(2)}$
3. Multiply (1) by 3 and (2) by 4 so that the $q$ terms cancel. $9p+12q=18,\qquad 16p-12q=32$
4. Add. $25p=50\ \Rightarrow\ p=2$
5. Put $p=2$ in (1). $6+4q=6\ \Rightarrow\ q=0$
6. Check in (2): $4(2)-3(0)=8$. This agrees with part (a), since $\overline{B}=2\overline{A}$ needs no $\overline{C}$.

p=2,\quad q=0

**(c) New terminal point.**

With the origin as reference point, $\overline{A}$ is the position vector of the point $(3,4)$, so its tail is $O(0,0)$ and its terminal point (head) is $(3,4)$. 5 units left and 4 units up is the translation vector $[-5,4]$.

1. Add the translation to the terminal point. $(3+(-5),\ 4+4)=(-2,8)$
2. The tail moves from $(0,0)$ to $(-5,4)$ and the head to $(-2,8)$. The vector itself is unchanged: $[-2-(-5),\ 8-4]=[3,4]$.

![The terminal point $(3,4)$ of $\overline{A}$ is translated by $[-5,4)$ to $(-2,8)$. The translated vector $\overline{A}'$ is a copy of $\overline{A}$.](../../images-shared/chart/fe8169865864a0ef.png)

*The terminal point $(3,4)$ of $\overline{A}$ is translated by $[-5,4]$ to $(-2,8)$. The translated vector $\overline{A}'$ is a copy of $\overline{A}$.*

(-2,\,8)

**Note.** The paper prints the marks as 2+6 without saying which parts carry them; the total is 8.

### FBISE SSC-II 2026 Annual I, Set M, MCQ 12 · 1 mark

If $\underline{a}=\hat{\imath}+2\hat{\jmath}$ and $\underline{b}=\hat{\imath}-\hat{\jmath}$, then $\hat{\jmath}$ can be expressed as:

- A. $\dfrac12(\underline{a}-\underline{b})$
- B. $\dfrac13(\underline{a}+\underline{b})$
- C. $\dfrac12(\underline{b}-\underline{a})$
- **D. $\dfrac13(\underline{a}-\underline{b})$** ← correct answer

**Why**

1. Subtract. The $\hat{\imath}$ parts cancel. $\underline{a}-\underline{b}=(\hat{\imath}+2\hat{\jmath})-(\hat{\imath}-\hat{\jmath})=3\hat{\jmath}$
2. Divide by 3. $\hat{\jmath}=\dfrac13(\underline{a}-\underline{b})$

Option A divides by 2, but the coefficient of $\hat{\jmath}$ is $2-(-1)=3$. Option C has the wrong order and the wrong divisor. Option B uses $\underline{a}+\underline{b}=2\hat{\imath}+\hat{\jmath}$, which does not remove $\hat{\imath}$.

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (i) · 4 marks

Find the distance between points $P(-1,3)$ and $Q(2,7)$ using the vector method. Find a unit vector in the direction of $\overrightarrow{PQ}$.

**Solution**

1. The distance $PQ$ is the magnitude of $\overrightarrow{PQ}$. First the vector, head minus tail. $\overrightarrow{PQ}=[2-(-1),\ 7-3]=[3,4]$
2. Magnitude. $|\overrightarrow{PQ}|=\sqrt{3^{2}+4^{2}}=\sqrt{25}=5$
3. Unit vector: divide by the magnitude. $\hat u=\dfrac{[3,4]}{5}=\left[\dfrac35,\dfrac45\right]=\dfrac35\hat{\imath}+\dfrac45\hat{\jmath}$
4. Check: $\dfrac{9}{25}+\dfrac{16}{25}=1$.

![$\overrightarrow{PQ}=[3,4)$: 3 across and 4 up, so its length is 5.](../../images-shared/chart/0d784006e87a1ea3.png)

*$\overrightarrow{PQ}=[3,4]$: 3 across and 4 up, so its length is 5.*

PQ=5,\quad \hat u=\dfrac35\hat{\imath}+\dfrac45\hat{\jmath}

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (ix) OR · 4 marks

A translation moves every point 6 units to the left and 3 units upward. (a) Express this translation as a vector. (b) Find the image of $Q(7,-2)$.

**Solution**

**(a) The translation vector.**

1. Left is the negative $x$ direction and up is the positive $y$ direction. $\text{6 left}\to -6,\qquad \text{3 up}\to +3$
2. So the vector is $[-6,\ 3]=-6\hat{\imath}+3\hat{\jmath}$

[-6,\,3]

**(b) Image of $Q(7,-2)$.**

1. Add the components of the vector. $Q'=(7+(-6),\ -2+3)=(1,1)$

![$Q$ moves 6 units left and 3 units up to $Q'(1,1)$.](../../images-shared/chart/961a2914bdcf1756.png)

*$Q$ moves 6 units left and 3 units up to $Q'(1,1)$.*

Q'(1,\,1)

[-6,3];\ Q'(1,1)

### FBISE SSC-II 2026 Annual I, Set M, Q.5 · 8 marks

Points $A(2,3)$, $B(6,7)$, $C(1,5)$ and $D(x,y)$ are given. (a) Find $\overrightarrow{AB}$, $\overrightarrow{CD}$, $\overrightarrow{AC}$ and $\overrightarrow{BD}$. (b) Find the coordinates of point $D$ if $\overrightarrow{AB}=\overrightarrow{CD}$. (c) Find the coordinates of point $D$ if $\overrightarrow{AC}=2\overrightarrow{BD}$.

**Solution**

**(a) The four vectors.**

Head minus tail each time. $D$ is unknown, so $\overrightarrow{CD}$ and $\overrightarrow{BD}$ contain $x$ and $y$.

1. $\overrightarrow{AB}$. $\overrightarrow{AB}=[6-2,\ 7-3]=[4,4]$
2. $\overrightarrow{CD}$ with $D(x,y)$. $\overrightarrow{CD}=[x-1,\ y-5]$
3. $\overrightarrow{AC}$. $\overrightarrow{AC}=[1-2,\ 5-3]=[-1,2]$
4. $\overrightarrow{BD}$ with $D(x,y)$. $\overrightarrow{BD}=[x-6,\ y-7]$

\overrightarrow{AB}=[4,4],\ \overrightarrow{CD}=[x-1,y-5],\ \overrightarrow{AC}=[-1,2],\ \overrightarrow{BD}=[x-6,y-7]

**(b) $\overrightarrow{AB}=\overrightarrow{CD}$.**

1. Equal vectors have equal components. $[4,4]=[x-1,\ y-5]$
2. Compare the first components, then the second. $x-1=4\Rightarrow x=5,\qquad y-5=4\Rightarrow y=9$

![$\overrightarrow{CD}$ is a copy of $\overrightarrow{AB}$ ($[4,4)$) starting at $C$, so it ends at $D(5,9)$.](../../images-shared/chart/0bb22988f7d478f9.png)

*$\overrightarrow{CD}$ is a copy of $\overrightarrow{AB}$ ($[4,4]$) starting at $C$, so it ends at $D(5,9)$.*

D(5,\,9)

**(c) $\overrightarrow{AC}=2\overrightarrow{BD}$.**

1. Substitute the components. $[-1,2]=2[x-6,\ y-7]=[2x-12,\ 2y-14]$
2. First components. $2x-12=-1\Rightarrow x=\dfrac{11}{2}$
3. Second components. $2y-14=2\Rightarrow y=8$
4. Check: $\overrightarrow{BD}=[\tfrac{11}{2}-6,\ 8-7]=[-\tfrac12,1]$ and $2\overrightarrow{BD}=[-1,2]=\overrightarrow{AC}$.

D\left(\dfrac{11}{2},\,8\right)

## Exam focus

1. Find the vector between two points (head minus tail), its magnitude (distance) and a unit vector in its direction. (short) Asked in all three sets for 4 marks: Set B Q.2 (vi) with $A(1,2)$, $B(5,6)$, Set M Q.2 (i) with $P(-1,3)$, $Q(2,7)$ (distance by vector method), and Set D Q.2 (vi) (unit vector of $2\underline a-\underline b$). Subtract the tail from the head, use $\sqrt{x^2+y^2}$, divide by it and check that the squares add to 1. Go to answer
2. Translate a point by a vector, find the translation vector from a point and its image, or describe a move in words. (short) Set B Q.2 (v) OR, Set D Q.2 (v) OR and Set M Q.2 (ix) OR are all 4-mark translation questions (images of $P(-1,4)$, $C(-2,5)$ and $Q(7,-2)$; vector $[5,4]$, $[-6,3]$). Left and down are negative; add the vector to the coordinates. Go to answer
3. Position vectors of points, vectors between them, and showing that $ABCD$ is a parallelogram by $\overrightarrow{AB}=\overrightarrow{DC}$. (long) Set B Q.4 (8 marks) with $A(1,2)$, $B(5,2)$, $C(7,6)$, $D(3,6)$. Set M Q.5 also finds vectors between four points. Exercise 7.2 has the same type of quadrilateral and fourth-vertex questions. Go to answer
4. Find an unknown point $D$ from a vector condition such as $\overrightarrow{AB}=\overrightarrow{CD}$ or $\overrightarrow{AC}=2\overrightarrow{BD}$. (long) Set M Q.5 (8 marks), parts (b) and (c). Write the vector with $x$ and $y$, equate components, solve; check by substituting back. The same method gives the fourth vertex in Exercise 7.2. Go to answer
5. Express $\hat\imath$ or $\hat\jmath$ in terms of two given vectors $\underline a$ and $\underline b$. (mcq) One MCQ in every set: Set B MCQ 7, Set D MCQ 7 and Set M MCQ 12. Add or subtract the two vectors so that one of $\hat\imath$, $\hat\jmath$ cancels, then divide by the remaining coefficient. The wrong options differ by a missing factor. Go to answer
6. Show two vectors are parallel, and find $p$, $q$ with $p\overline A+q\overline C=\overline B$. (long) Set D Q.4 (8 marks, printed as 2+6): parallel test by equal ratios, a pair of simultaneous equations from components, then the translation of a terminal point. Exercise 7.1 (16) and (17) practise the same skills. Go to answer
7. Linear combinations of vectors such as $2\vec a-\vec b$ in component form. (short) Set D Q.2 (vi) asks for $2\underline a-\underline b$ and its unit vector. Multiply each vector by its scalar first, then add or subtract component by component. Exercise 7.1 (15) and (17) are of the same type. Go to answer
8. Ratio formula and midpoint of a segment; proofs on triangles and quadrilaterals by vectors. (long) Not asked in 2026 (all twelve unit 7 items were on components, translation, unit vectors and parallel or equal vectors), but the book gives it a full exercise: Exercise 7.2 (4) to (6) and (11) to (13). Learn $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$ and the midpoint $\dfrac{\vec a+\vec b}{2}$. Go to answer
9. Resolve a force or velocity into rectangular components, or add two of them. (long) Not asked in 2026, but Exercise 7.1 (19), (20) and Miscellaneous Exercise 7 (5) to (8) are word problems on this, and the unit's SLOs name applications such as crosswinds in aviation. Use $F_x=F\cos\theta$, $F_y=F\sin\theta$. Go to answer

