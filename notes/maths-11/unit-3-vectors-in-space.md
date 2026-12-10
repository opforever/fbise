# Mathematics, Class 11 — Vectors in space

*Class 11 Mathematics, unit 3, book pages 73–115*


Part of **[Mathematics, Class 11](https://fbisefold.vercel.app/maths-11)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/maths-11/unit-3-vectors-in-space>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

A vector is a quantity with both magnitude and direction, and this unit builds its algebra first in the plane and then in three-dimensional space with the unit vectors i^, j^, k^. You learn to add, subtract and scale vectors, to divide a segment in a given ratio, and to prove geometry results by vector methods. The dot product gives angles, projections and work done, the cross product gives areas and moments, and the scalar triple product gives volumes and the test for coplanar vectors. These tools are used in physics and engineering for forces, torque, motion and navigation.

### Learning outcomes (22)

- Recognise the rectangular coordinate system in space.
- Recognise the unit vectors and the x , y and z components of a vector.
- Find the magnitude of a vector.
- Repeat all fundamental mathematical operations for vectors in space which, in the plane, have already been discussed.
- Demonstrate and prove the properties of vector addition: the commutative law, the associative law, 0 as the identity for vector addition, −r as the inverse for r , and the dot or scalar product.
- Explain the dot or scalar product of two vectors and give the mathematical interpretation.
- Express the dot or scalar product of two vectors and give its geometrical interpretation.
- Express the dot product in terms of components.
- Find the condition for the orthogonality of two vectors.
- Find the projection of a vector along the other vector.
- Find the work done by a constant force in moving an object along a given vector.
- Solve daily life problems based on vectors, cross or vector product.
- Explain the cross or vector product of two vectors and give its geometrical interpretation.
- Apply the cross product to find the angle between two vectors.
- Solve situations in daily life based on the cross or dot vector product.
- Describe the scalar triple product of vectors.
- Express the scalar triple product of vectors in terms of components (determinant form).
- Prove that i^ ⋅ j^ × k^ = j^ ⋅ k^ × i^ = k^ ⋅ i^ × j^ = 1 and i^ ⋅ k^ × j^ = j^ ⋅ i^ × k^ = k^ ⋅ j^ × i^ = −1 .
- Prove that dot and cross are interchangeable in the scalar triple product.
- Find the volume of a parallelepiped and a tetrahedron determined by three given vectors.
- Define coplanar vectors and find the condition for the coplanarity of three vectors.
- Apply the concept of vectors in space to real-world problems such as designing and executing optimal navigation paths in transportation and logistics, graphing complex 3D motion, vector operations in engineering and computer graphics, and practical proficiency for work, flux and circulation.

## 3.1 Vectors

Vectors describe quantities that have a size and also a direction. Newton's three laws are relations between vectors, which is why vectors are used to describe anything from a ball in free fall to a rocket on its way to the moon. This unit builds the algebra of vectors in the plane and in space.

### Scalar and vector

- **Scalar** — A physical quantity which can be completely specified by its magnitude only. Examples: mass, time, distance and volume.
- **Vector** — A physical quantity which is completely specified by its magnitude as well as its direction. Examples: weight, displacement, velocity and acceleration.

### Geometrical representation of a vector (3.1.1)

Geometrically a vector is represented by a line segment with an arrow head at one end. The **length** of the segment describes the magnitude and the **arrow head** shows the direction. The end A is called the **tail** or initial point and the end B is called the **terminal point** (the head). The vector in the figure is written AB.


![Arrow from point A (tail) to point B (head).](images/unit-3-vectors-in-space-fig01.svg)

*Figure 3.1: the vector A B is a line segment from the tail A to the head B ; the arrow shows the direction.*


Vectors are usually written in bold face letters a, b, c, or as a, b, c. Other notations such as a, b, c are also used. This book mostly writes a.

### Some fundamental definitions and terms related to vectors (3.1.2)

#### Magnitude of a vector

The **magnitude** (length or norm) of the vector OA = a is written ∣OA∣ or ∣a∣. It is a non-negative number: the length of the arrow.

#### Equal vectors

Two vectors a and b are **equal**, a = b, if they have the same magnitude and the same direction. Equal vectors need not have the same position: geometrically, two vectors are equal if one is a translation of the other.


![Two parallel arrows of equal length labelled a and b.](images/unit-3-vectors-in-space-fig02.svg)

*Figure 3.2: a = b . The two arrows are parallel and equally long, although they sit in different places.*


#### Negative of a vector

A vector with the same magnitude as a but the opposite direction is called the **negative** of a and is written −a.


![Two arrows of equal length pointing in opposite directions, labelled a and minus a.](images/unit-3-vectors-in-space-fig03.svg)

*Figure 3.3: a and its negative − a have the same length and opposite directions.*


#### Zero or null vector

If the initial and terminal points of a vector coincide, the vector has zero length. It is called the **zero vector** and is written 0. The zero vector has no direction; a convenient direction may be assigned to it as the situation needs.

#### Unit vector

A vector which has the direction of a non-zero vector a and magnitude 1 is called the **unit vector** of a and is written a^. For a non-zero vector a of arbitrary length ∣a∣,

> a^ = (a)/(∣a∣) ⟹ a = ∣a∣ a^
>

So any vector is obtained by multiplying its magnitude by its unit vector. Finding the unit vector of a is called **normalising** the vector a.

#### Parallel vectors

Two non-zero vectors a and b are **parallel** if a = λb, where λ is a scalar. If λ > 0 both vectors have the same direction; if λ < 0 they have opposite directions. Vectors in opposite directions are called **antiparallel** vectors.


![Three parallel arrows, two pointing up-right and one pointing down-left.](images/unit-3-vectors-in-space-fig04.svg)

*Figure 3.4: a and c point the same way ( λ > 0 ); b points the opposite way ( λ < 0 ), so b is antiparallel to a .*


#### Position vector

The vector used to specify the position of a point P with respect to the origin O is the **position vector** of P. Its tail is at the origin and its tip is at P, so OP is the position vector of P with respect to O.


![Arrow from the origin O to a point P in the plane.](images/unit-3-vectors-in-space-fig05.svg)

*Figure 3.5: O P is the position vector of the point P ; its tail is at the origin O .*


> **Remember**
> Parallel, equal and negative vectors all come from one idea:
>
> b = λa
>
> . Equal vectors have
>
> λ = 1
>
> , the negative has
>
> λ = −1
>
> , and the unit vector has
>
> λ = (1)/(∣a∣)
>
> .
>

## 3.1.3 Addition of vectors · Often examined

### Head to tail rule or triangle law of addition

To add two non-zero vectors a and b, join the tail of the second vector to the head of the first. The vector from the tail of the first to the head of the second is the **resultant** a + b. This is called the **head to tail rule**. Since a, b and a + b are the sides of a triangle ABC, it is also called the **triangle law of addition**.


![Triangle ABC with AB = a, BC = b and the resultant AC = a + b.](images/unit-3-vectors-in-space-fig06.svg)

*Figure 3.6: triangle law, A B = a , B C = b , so A B + B C = A C = a + b .*


### Parallelogram law of addition

Consider a parallelogram ABCD with AB = a and AD = b. The side BC has the same magnitude and direction as AD, so BC = AD = b. Likewise DC = AB = a. By the triangle law,

> AB + BC = AC i.e. a + b = AC
>

So the diagonal AC of the parallelogram is the sum of the vectors a and b drawn from the same vertex. This is the **parallelogram law of addition**.


![Parallelogram ABCD with AB = a, AD = b and the diagonal AC = a + b.](images/unit-3-vectors-in-space-fig07.svg)

*Figure 3.7: parallelogram law, the diagonal A C is a + b .*


#### Adding two vectors in space (Example 1)

Let a = 2i^ + 3j^ − 5k^ and b = i^ − 5j^ + 2k^. Add them by the head to tail rule, in both orders.

1. Add a + b by adding the components of i^, j^ and k^ separately. a + b = (2i^ + 3j^ − 5k^) + (i^ − 5j^ + 2k^) = (2 + 1)i^ + (3 − 5)j^ + (−5 + 2)k^ = 3i^ − 2j^ − 3k^
2. Now add in the other order, b + a. b + a = (i^ − 5j^ + 2k^) + (2i^ + 3j^ − 5k^) = 3i^ − 2j^ − 3k^
3. Both orders give the same vector. a + b = b + a

a + b = b + a = 3i^ − 2j^ − 3k^

### Polygon law of addition of vectors

The method extends to any number of vectors. Take five vectors a, b, c, d, e and draw them head to tail: IA = a, AB = b, BC = c, CD = d, DE = e. Then

1. Write the sum as a chain of displacements. a + b + c + d + e = IA + AB + BC + CD + DE
2. Join the first two by the triangle law, IA + AB = IB. = IB + BC + CD + DE
3. Again, IB + BC = IC. = IC + CD + DE
4. Again, IC + CD = ID. = ID + DE
5. Finally, ID + DE = IE. = IE

So IE, the vector from the tail of the first to the head of the last, is the sum of all five vectors. The same method adds any number of vectors and is called the **polygon law of addition**.


![Five vectors drawn head to tail from I to E, with the resultant IE drawn from I to E.](images/unit-3-vectors-in-space-fig08.svg)

*Figure 3.8: polygon law, the closing vector I E is a + b + c + d + e .*


### Subtraction of two vectors

For non-zero vectors a and b, a − b = a + (−b). To find a − b, draw AB = a and BC = −b. Then

> AB + BC = AC ⟹ a + (−b) = AC
>

Thus AC represents a − b.


![Triangle ABC with AB = a, BC = minus b and AC = a minus b.](images/unit-3-vectors-in-space-fig09.svg)

*Figure 3.9: subtraction, A B = a , B C = − b and A C = a − b .*


#### Subtracting two vectors in space (Example 2)

Let a = 2i^ + 7j^ + 4k^ and b = 6i^ − 4j^ − 3k^. Find a − b.

1. Write the difference with brackets so the signs of b are all reversed. a − b = 2i^ + 7j^ + 4k^ − (6i^ − 4j^ − 3k^) = 2i^ + 7j^ + 4k^ − 6i^ + 4j^ + 3k^
2. Collect the coefficients of i^, j^ and k^. = (2 − 6)i^ + (7 + 4)j^ + (4 + 3)k^

a − b = −4i^ + 11j^ + 7k^

> **Note**
> The book prints the last line of Example 2 as
>
> 8i^ − j^ + k^
>
> , which does not follow from the line above it:
>
> 2 − 6 = −4
>
> ,
>
> 7 + 4 = 11
>
> and
>
> 4 + 3 = 7
>
> . The correct difference is
>
> −4i^ + 11j^ + 7k^
>
> .
>

### Scalar multiplication

If λ is a non-zero scalar and a a non-zero vector, the scalar multiple λa is a vector whose magnitude is ∣λ∣ times the magnitude of a. It has the same direction as a if λ > 0 and the opposite direction if λ < 0. If λa = 0 then either λ = 0 or a = 0.


![Four parallel arrows: a, half of a, 2a in the same direction and minus 2a in the opposite direction.](images/unit-3-vectors-in-space-fig10.svg)

*Figure 3.10: 2 1 a is half as long as a , 2 a twice as long, and − 2 a is twice as long and reversed.*


#### A scalar multiple (Example 3)

Let λ = 5 and a = 10i^ + 9j^ + 17k^. Find λa.

1. Multiply every component by 5. λa = 5(10i^ + 9j^ + 17k^) = 50i^ + 45j^ + 85k^

λa = 50i^ + 45j^ + 85k^

## 3.1.4 Position vector of a point dividing the line segment in a given ratio · Often examined

Let $\overrightarrow{AB}$ be a line segment and $P$ a point on it dividing it in the ratio $m:n$, that is $|\overrightarrow{AP}|:|\overrightarrow{PB}|=m:n$. Let the position vectors of $A$, $B$ and $P$ be $\vec a$, $\vec b$ and $\vec r$. We want $\vec r$ in terms of $\vec a$, $\vec b$, $m$ and $n$.


![Triangle OAB with P on AB, and vectors a, b and r drawn from O.](images/unit-3-vectors-in-space-fig11.svg)

*Figure 3.11: P divides AB internally in the ratio m:n ; \overrightarrow{OP}=\vec r is the position vector of P .*


### Derivation Position vector of a point dividing a line segment internally

**Aim.** Show that if $P$ divides $AB$ internally in the ratio $m:n$, then $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$.

Assumptions.

- P lies on the segment AB between A and B (internal division)
- |\overrightarrow{AP}|:|\overrightarrow{PB}|=m:n

1. Write the ratio as a fraction of lengths. $\frac{|\overrightarrow{AP}|}{|\overrightarrow{PB}|}=\frac mn\;\Longrightarrow\;n|\overrightarrow{AP}|=m|\overrightarrow{PB}|$
2. $\overrightarrow{AP}$ and $\overrightarrow{PB}$ point the same way (P lies between A and B), so the equality of lengths becomes an equality of vectors. $n\overrightarrow{AP}=m\overrightarrow{PB}\qquad(1)$
3. Express $\overrightarrow{AP}$ by the triangle law $\overrightarrow{OA}+\overrightarrow{AP}=\overrightarrow{OP}$. $\vec a+\overrightarrow{AP}=\vec r\;\Longrightarrow\;\overrightarrow{AP}=\vec r-\vec a$
4. Express $\overrightarrow{PB}$ by $\overrightarrow{OP}+\overrightarrow{PB}=\overrightarrow{OB}$. $\vec r+\overrightarrow{PB}=\vec b\;\Longrightarrow\;\overrightarrow{PB}=\vec b-\vec r$
5. Substitute both into equation (1). $n(\vec r-\vec a)=m(\vec b-\vec r)$
6. Expand and collect the terms in $\vec r$ on the left. $n\vec r-n\vec a=m\vec b-m\vec r\;\Longrightarrow\;n\vec r+m\vec r=m\vec b+n\vec a$
7. Factorise and divide by $m+n$. $(m+n)\vec r=m\vec b+n\vec a\;\Longrightarrow\;\vec r=\frac{m\vec b+n\vec a}{m+n}\qquad(2)$

Result

\vec r=\dfrac{m\vec b+n\vec a}{m+n}

The point $P$ is a weighted average of $A$ and $B$. The larger $m$ is, the closer $P$ lies to $B$ (since $\vec b$ gets the weight $m$).

#### Case I: the midpoint

If $m:n=1:1$, then $m=n$ and $P$ is the midpoint of $\overrightarrow{AB}$. Equation (2) becomes

> \vec r=\frac{n\vec b+n\vec a}{n+n}=\frac{n(\vec a+\vec b)}{2n}=\frac{\vec a+\vec b}{2}
>

#### Case II: external division

When $P$ divides $AB$ externally in the ratio $m:n$, the point $P$ lies on the line $AB$ outside the segment (beyond $B$ in the figure), and $|\overrightarrow{AP}|:|\overrightarrow{BP}|=m:n$.


![Lines from O to A, B and P, with P on line AB extended beyond B.](images/unit-3-vectors-in-space-fig12.svg)

*Figure 3.12: P divides AB externally in the ratio m:n , so P lies on the line AB beyond B .*


**External division**

1. Write the ratio as a fraction of lengths. $\frac{|\overrightarrow{AP}|}{|\overrightarrow{BP}|}=\frac mn\;\Longrightarrow\;n|\overrightarrow{AP}|=m|\overrightarrow{BP}|$
2. $\overrightarrow{AP}$ and $\overrightarrow{BP}$ point the same way, so $n\overrightarrow{AP}=m\overrightarrow{BP}$
3. Replace $\overrightarrow{AP}=\vec r-\vec a$ and $\overrightarrow{BP}=\vec r-\vec b$. $n(\vec r-\vec a)=m(\vec r-\vec b)$
4. Expand, then collect the terms in $\vec r$ on the left. $n\vec r-n\vec a=m\vec r-m\vec b\;\Longrightarrow\;n\vec r-m\vec r=n\vec a-m\vec b$
5. Factorise and divide by $n-m$. $(n-m)\vec r=n\vec a-m\vec b\;\Longrightarrow\;\vec r=\frac{n\vec a-m\vec b}{n-m}$

| Division of AB in the ratio m:n | Position vector \vec r of P |
| --- | --- |
| Internally | $\dfrac{m\vec b+n\vec a}{m+n}$ |
| Midpoint ($m=n$) | $\dfrac{\vec a+\vec b}{2}$ |
| Externally | $\dfrac{n\vec a-m\vec b}{n-m}$ |

> **Tip**
> In both formulas
>
> \vec a
>
> goes with
>
> n
>
> and
>
> \vec b
>
> goes with
>
> m
>
> : the point is nearer to the end that carries the larger number. Check your answer by testing the ratio
>
> 1:1
>
> for internal division, which must give the midpoint.
>

#### Internal division (Example 4)

Find the vector which divides $\overrightarrow{OA}=\vec a=3\hat i+\hat j+10\hat k$ and $\overrightarrow{OB}=\vec b=3\hat i+7\hat j+\hat k$ in the ratio $3:2$ (internally).

1. Take $m=3$, $n=2$ in the internal division formula. $\vec r=\frac{m\vec b+n\vec a}{m+n}=\frac{3\vec b+2\vec a}{5}$
2. Compute $3\vec b$ and $2\vec a$. $3\vec b=9\hat i+21\hat j+3\hat k,\qquad 2\vec a=6\hat i+2\hat j+20\hat k$
3. Add them and divide by $5$. $\vec r=\frac{15\hat i+23\hat j+23\hat k}{5}=3\hat i+\frac{23}{5}\hat j+\frac{23}{5}\hat k$

\vec r=3\hat i+\dfrac{23}{5}\hat j+\dfrac{23}{5}\hat k

> **Note**
> The book works Example 4 with the weights the other way round,
>
> \vec r=\dfrac{2\vec b+3\vec a}{5}
>
> , which divides
>
> AB
>
> in the ratio
>
> 2:3
>
> , and then prints
>
> 5\hat i+\dfrac{17}{5}\hat j+\dfrac{32}{5}\hat k
>
> although
>
> \dfrac{15}{5}=3
>
> . Its corrected value is
>
> 3\hat i+\dfrac{17}{5}\hat j+\dfrac{32}{5}\hat k
>
> for the ratio
>
> 2:3
>
> . Above, the formula derived in the book is applied exactly as stated,
>
> m:n=3:2
>
> .
>

#### External division (Example 5)

Find the vector which divides $\overrightarrow{OA}=\vec a=3\hat i+\hat j+10\hat k$ and $\overrightarrow{OB}=\vec b=3\hat i+7\hat j+\hat k$ in the ratio $3:2$ (externally).

1. Take $m=3$, $n=2$ in the external division formula. $\vec r=\frac{n\vec a-m\vec b}{n-m}=\frac{2\vec a-3\vec b}{2-3}=3\vec b-2\vec a$
2. Substitute the components. $\vec r=3(3\hat i+7\hat j+\hat k)-2(3\hat i+\hat j+10\hat k)=(9\hat i+21\hat j+3\hat k)-(6\hat i+2\hat j+20\hat k)$
3. Subtract component by component. $\vec r=3\hat i+19\hat j-17\hat k$

\vec r=3\hat i+19\hat j-17\hat k

> **Note**
> As in Example 4, the book uses the weights the other way round,
>
> \dfrac{2\vec b-3\vec a}{2-3}
>
> , and prints
>
> 3\hat i-11\hat j+28\hat k
>
> . That is the point dividing
>
> AB
>
> externally in the ratio
>
> 2:3
>
> . Above, the book's own formula is applied with
>
> m:n=3:2
>
> .
>

## 3.1.5 Application to geometry

Vector methods give short proofs of simple geometrical results. The book proves three theorems.

### Theorem 1: the diagonals of a parallelogram bisect each other


![Parallelogram ABCD with both diagonals drawn.](images/unit-3-vectors-in-space-fig13.svg)

*Figure 3.13: parallelogram ABCD with the position vectors of its vertices; the diagonals AC and BD meet at one point M .*


**Proof.** Let $\vec a,\vec b,\vec c,\vec d$ be the position vectors of the vertices $A,B,C,D$ of the parallelogram $ABCD$. The midpoint of a segment has the average of the end position vectors (Case I above).

1. The midpoint $M_1$ of the diagonal $AC$. $\text{p.v. of }M_1=\frac{\vec a+\vec c}{2}\qquad(1)$
2. The midpoint $M_2$ of the diagonal $BD$. $\text{p.v. of }M_2=\frac{\vec b+\vec d}{2}\qquad(2)$
3. In a parallelogram the opposite sides are equal vectors, $\overrightarrow{AB}=\overrightarrow{DC}$. $\vec b-\vec a=\vec c-\vec d$
4. Rearrange so that the vertices $A,C$ and $B,D$ are paired. $\vec b+\vec d=\vec a+\vec c$
5. Divide by $2$, and compare with (1) and (2). $\text{p.v. of }M_2=\frac{\vec b+\vec d}{2}=\frac{\vec a+\vec c}{2}=\text{p.v. of }M_1$

The two midpoints have the same position vector, so they are the same point. Hence the diagonals bisect each other.

### Theorem 2: the line joining the midpoints of two sides of a triangle

**Statement.** The line joining the midpoints of any two sides of a triangle is parallel to the third side and half its length.


![Triangle ABC with the segment joining the midpoints of CA and BC.](images/unit-3-vectors-in-space-fig14.svg)

*Figure 3.14: M_1 and M_2 are the midpoints of CA and BC ; M_1M_2 is parallel to AB .*


**Proof.** Let $\vec a,\vec b,\vec c$ be the position vectors of $A,B,C$ and let $M_1,M_2$ be the midpoints of $CA$ and $BC$.

1. Write the position vectors of the midpoints. $\text{p.v. of }M_1=\frac{\vec a+\vec c}{2},\qquad \text{p.v. of }M_2=\frac{\vec b+\vec c}{2}$
2. Subtract, tail position vector from head position vector, to get $\overrightarrow{M_1M_2}$. $\overrightarrow{M_1M_2}=\frac{\vec b+\vec c}{2}-\frac{\vec a+\vec c}{2}$
3. The $\vec c$ terms cancel. $=\frac12(\vec b+\vec c-\vec a-\vec c)=\frac12(\vec b-\vec a)=\frac12\overrightarrow{AB}\qquad(\because\overrightarrow{AB}=\vec b-\vec a)$
4. So $\overrightarrow{M_1M_2}$ is a scalar multiple of $\overrightarrow{AB}$, hence parallel to it. Take magnitudes for the length. $|\overrightarrow{M_1M_2}|=\left|\frac12\overrightarrow{AB}\right|=\frac12|\overrightarrow{AB}|$

So $M_1M_2$ is parallel to $AB$ and its length is half the length of $AB$.

### Theorem 3: the line joining the midpoints of the non-parallel sides of a trapezium

**Statement.** The line joining the midpoints of the two non-parallel sides of a trapezium is parallel to its parallel sides, and its length is half the sum of the lengths of the parallel sides.


![Trapezium ABCD with the segment joining the midpoints of the two slanting sides.](images/unit-3-vectors-in-space-fig15.svg)

*Figure 3.15: trapezium ABCD with AB\parallel DC ; M_1 and M_2 are the midpoints of the non-parallel sides DA and BC .*


**Proof.** Let $\vec a,\vec b,\vec c,\vec d$ be the position vectors of $A,B,C,D$, with $AB\parallel DC$. Let $M_1$ and $M_2$ be the midpoints of the non-parallel sides $DA$ and $BC$ (the labels follow the figure).

1. Write the position vectors of the midpoints. $\text{p.v. of }M_1=\frac{\vec d+\vec a}{2},\qquad \text{p.v. of }M_2=\frac{\vec b+\vec c}{2}$
2. Form $\overrightarrow{M_1M_2}$ and group the terms into $\vec b-\vec a$ and $\vec c-\vec d$. $\overrightarrow{M_1M_2}=\frac{\vec b+\vec c}{2}-\frac{\vec d+\vec a}{2}=\frac12\left[(\vec b-\vec a)+(\vec c-\vec d)\right]=\frac12\left(\overrightarrow{AB}+\overrightarrow{DC}\right)\qquad(1)$
3. $\overrightarrow{AB}$ is parallel to $\overrightarrow{DC}$, so $\overrightarrow{AB}=\lambda\overrightarrow{DC}$ for some scalar $\lambda$. Substitute in (1). $\overrightarrow{M_1M_2}=\frac12(\lambda\overrightarrow{DC}+\overrightarrow{DC})=\frac12(\lambda+1)\overrightarrow{DC}=\mu\overrightarrow{DC},\quad\mu=\frac12(\lambda+1)$

Hence $\overrightarrow{M_1M_2}$ is parallel to $\overrightarrow{DC}$ and therefore also to $\overrightarrow{AB}$. For the length, note that $\overrightarrow{AB}$ and $\overrightarrow{DC}$ point the same way in the trapezium, so in (1) the lengths simply add:

> |\overrightarrow{M_1M_2}|=\frac12\left(|\overrightarrow{AB}|+|\overrightarrow{DC}|\right)
>

> **Note**
> The book names
>
> M_1
>
> as the midpoint of
>
> BC
>
> and
>
> M_2
>
> as the midpoint of
>
> DA
>
> in the text, but its figure and its working (
>
> M_1=\frac{\vec d+\vec a}{2}
>
> and
>
> M_2=\frac{\vec b+\vec c}{2}
>
> ) put
>
> M_1
>
> on
>
> DA
>
> . The names above follow the figure and the working.
>

#### Worked example: the fourth vertex of a parallelogram

Three vertices of a parallelogram $ABCD$ are $A(1,0,2)$, $B(3,4,1)$ and $C(6,5,5)$. Find the fourth vertex $D$.


![A parallelogram ABCD with dashed diagonals meeting at the midpoint M; vertex D is unknown.](images/unit-3-vectors-in-space-fig16.svg)

*The diagonals AC and BD of the parallelogram meet at their common midpoint M . Knowing A , B , C and M gives D .*


1. By Theorem 1 the diagonals $AC$ and $BD$ bisect each other, so they have the same midpoint $M$. Find $M$ from the diagonal whose end points are both known. $\vec m=\frac{\vec a+\vec c}{2}=\frac{(1+6)\hat i+(0+5)\hat j+(2+5)\hat k}{2}=\tfrac72\hat i+\tfrac52\hat j+\tfrac72\hat k$
2. $M$ is also the midpoint of $BD$, so $\vec m=\dfrac{\vec b+\vec d}{2}$. Solve for $\vec d$. $\vec d=2\vec m-\vec b=(7\hat i+5\hat j+7\hat k)-(3\hat i+4\hat j+\hat k)=4\hat i+\hat j+6\hat k$
3. Check that opposite sides are equal vectors: $\overrightarrow{AB}=\overrightarrow{DC}$ and $\overrightarrow{AD}=\overrightarrow{BC}$. $\overrightarrow{AB}=2\hat i+4\hat j-\hat k=\overrightarrow{DC},\qquad \overrightarrow{AD}=3\hat i+\hat j+4\hat k=\overrightarrow{BC}$
4. Common mistake: using the midpoint of $AB$ or $BC$ instead of the diagonals. The vertex $D$ is opposite $B$, so the diagonals are $AC$ and $BD$, not the sides.

D(4,\,1,\,6)

## 3.2 Vectors in space (three-dimensional space) · Often examined

### Rectangular coordinate system (3.2.1)

To represent a vector in space we need a three-dimensional coordinate system. Take three mutually perpendicular lines meeting at a common point $O$, the **origin**. They are the coordinate axes, called the $x$-axis, $y$-axis and $z$-axis. The distance of a point along the $x$-axis is its $x$-coordinate, along the $y$-axis its $y$-coordinate, and along the $z$-axis its $z$-coordinate. A general point of space has coordinates $(x,y,z)$.

This system of locating points is called the **rectangular** or **Cartesian coordinate system** and is denoted $\mathbb R\times\mathbb R\times\mathbb R$ or $\mathbb R^3$. The set of all points of space is

> \mathbb R^3=\{(x,y,z):x,y,z\in\mathbb R\}
>


![Three axes x, y and z meeting at the origin, drawn in perspective, with the negative halves dotted.](images/unit-3-vectors-in-space-fig17.svg)

*Figure 3.16: the three mutually perpendicular coordinate axes meet at the origin O (dotted: the negative halves).*


### Unit vectors $\hat i$, $\hat j$ and $\hat k$ (3.2.2)

To represent a vector in space we need unit vectors along the coordinate axes. There are three fundamental unit vectors: $\hat i$ along the $x$-axis, $\hat j$ along the $y$-axis and $\hat k$ along the $z$-axis.

### Components of a vector (3.2.3)

Let $\overrightarrow{OP}$ be the position vector of the point $P(x,y,z)$. Drop the perpendicular $PQ$ to the $xy$-plane, so that $Q=(x,y,0)$, and let $A$, $B$, $C$ be the feet of the coordinates on the three axes. Then $\overrightarrow{OA}=x\hat i$, $\overrightarrow{OB}=y\hat j$ and $\overrightarrow{OC}=z\hat k$.

### Derivation Components of a position vector

**Aim.** Express $\overrightarrow{OP}$ in terms of $\hat i$, $\hat j$, $\hat k$.


![Box in space with vertex O at the origin and opposite vertex P(x, y, z), showing OA, OB, OC, OQ and OP.](images/unit-3-vectors-in-space-fig18.svg)

*Figure 3.17: \overrightarrow{OA}=x\hat i , \overrightarrow{OB}=y\hat j , \overrightarrow{OC}=z\hat k ; \overrightarrow{OQ}=x\hat i+y\hat j and \overrightarrow{OP} is the position vector of P(x,y,z) .*


1. Go from $O$ to $P$ by first going to $Q$ in the $xy$-plane and then straight up to $P$. $\overrightarrow{OP}=\overrightarrow{OQ}+\overrightarrow{QP}\qquad(1)$
2. In the rectangle $OAQB$ the opposite sides are equal, $\overrightarrow{AQ}=\overrightarrow{OB}$, so by the triangle law $\overrightarrow{OA}+\overrightarrow{AQ}=\overrightarrow{OQ}$ gives $\overrightarrow{OA}+\overrightarrow{OB}=\overrightarrow{OQ}\;\Longrightarrow\;\overrightarrow{OQ}=x\hat i+y\hat j$
3. $\overrightarrow{QP}$ is equal to $\overrightarrow{OC}$, which runs along the $z$-axis. $\overrightarrow{QP}=z\hat k$
4. Put both into equation (1). $\overrightarrow{OP}=x\hat i+y\hat j+z\hat k$

Result

\overrightarrow{OP}=x\hat i+y\hat j+z\hat k

In $\vec r=x\hat i+y\hat j+z\hat k$ the numbers $x$, $y$, $z$ are called the **components** of the vector along the $x$-axis, $y$-axis and $z$-axis respectively.

### Analytical representation of a vector (3.2.4)

Writing a vector in space in component form $\vec r=x\hat i+y\hat j+z\hat k$ is called the **analytic representation** of the vector $\vec r$.

### Magnitude of a vector (3.2.5)

### Derivation Magnitude of a vector in space

**Aim.** Find $|\vec r|$ for $\vec r=\overrightarrow{OP}=x\hat i+y\hat j+z\hat k$.


![Box in space with vertex O at the origin and opposite vertex P(x, y, z), showing OA, OB, OC, OQ and OP.](images/unit-3-vectors-in-space-fig19.svg)

*Figure 3.18: |\overrightarrow{OP}|^2=|\overrightarrow{OQ}|^2+|\overrightarrow{QP}|^2 , with |\overrightarrow{OQ}|^2=x^2+y^2 and |\overrightarrow{QP}|=z .*


1. $OQP$ is a right-angled triangle (the right angle is at $Q$, since $QP$ is parallel to the $z$-axis and so perpendicular to the $xy$-plane). Use Pythagoras. $|\overrightarrow{OP}|^2=|\overrightarrow{OQ}|^2+|\overrightarrow{QP}|^2\qquad(1)$
2. $\overrightarrow{OQ}=x\hat i+y\hat j$ is the diagonal of the rectangle $OAQB$ with sides $|x|$ and $|y|$, and $QP=OC$ has length $|z|$. $|\overrightarrow{OQ}|=\sqrt{x^2+y^2},\qquad|\overrightarrow{QP}|=|z|$
3. Substitute in (1). $|\vec r|^2=\left(\sqrt{x^2+y^2}\right)^2+z^2=x^2+y^2+z^2$
4. Take the positive square root, as a length is not negative. $|\vec r|=\sqrt{x^2+y^2+z^2}$

Result

|\vec r|=\sqrt{x^2+y^2+z^2}

This is the Pythagoras theorem applied twice, first in the $xy$-plane and then upwards.

#### Magnitude of vectors (Example 6)

Find the magnitude of the following vectors: (i) $\vec a=2\hat i+3\hat j-5\hat k$, (ii) $\vec b=2\hat i-3\hat j+7\hat k$, (iii) $\vec c=7\hat i+4\hat j-\hat k$.

1. **(i)** Use $|\vec r|=\sqrt{x^2+y^2+z^2}$ with $x=2$, $y=3$, $z=-5$. $|\vec a|=\sqrt{(2)^2+(3)^2+(-5)^2}=\sqrt{4+9+25}=\sqrt{38}$
2. **(ii)** Here $x=2$, $y=-3$, $z=7$. $|\vec b|=\sqrt{(2)^2+(-3)^2+(7)^2}=\sqrt{4+9+49}=\sqrt{62}$
3. **(iii)** Here $x=7$, $y=4$, $z=-1$. $|\vec c|=\sqrt{(7)^2+(4)^2+(-1)^2}=\sqrt{49+16+1}=\sqrt{66}$

|\vec a|=\sqrt{38},\quad|\vec b|=\sqrt{62},\quad|\vec c|=\sqrt{66}

> **Note**
> The book prints (iii) as
>
> \vec c=\hat i+4\hat j-9\hat k
>
> in its working and gets
>
> \sqrt{98}=7\sqrt2
>
> , which does not match the vector
>
> \vec c=7\hat i+4\hat j-\hat k
>
> stated in the question. The working above uses the vector as the question states it. (For the vector in the book's working,
>
> \sqrt{1+16+81}=\sqrt{98}=7\sqrt2
>
> is correct.)
>

### Fundamental definitions for vectors in space (3.2.6)

Throughout, $\vec r_1=x_1\hat i+y_1\hat j+z_1\hat k$ and $\vec r_2=x_2\hat i+y_2\hat j+z_2\hat k$.

#### Unit vector

A unit vector $\hat r$ in the direction of $\vec r=x\hat i+y\hat j+z\hat k$ is $\hat r=\dfrac{\vec r}{|\vec r|}$, that is

> \hat r=\frac{x\hat i+y\hat j+z\hat k}{\sqrt{x^2+y^2+z^2}}=\frac{x}{\sqrt{x^2+y^2+z^2}}\hat i+\frac{y}{\sqrt{x^2+y^2+z^2}}\hat j+\frac{z}{\sqrt{x^2+y^2+z^2}}\hat k
>

#### Equal vectors

Two vectors in space are equal if they have the same corresponding components:

> \vec r_1=\vec r_2\;\Longrightarrow\;x_1=x_2,\quad y_1=y_2,\quad z_1=z_2
>

#### Zero vector

A vector in space whose three components are all zero is the **zero vector**: $\vec 0=0\hat i+0\hat j+0\hat k$.

#### Negative of a vector

The negative of $\vec r=x\hat i+y\hat j+z\hat k$ is $-\vec r=(-x)\hat i+(-y)\hat j+(-z)\hat k$.

#### Scalar multiplication

The product of a scalar $\lambda$ and $\vec r=x\hat i+y\hat j+z\hat k$ is $\lambda\vec r=(\lambda x)\hat i+(\lambda y)\hat j+(\lambda z)\hat k$.

#### Parallel vectors

Two non-zero vectors $\vec r_1$ and $\vec r_2$ are parallel if $\vec r_1=\lambda\vec r_2$ for some non-zero scalar $\lambda$. Then

1. Write both sides in components. $x_1\hat i+y_1\hat j+z_1\hat k=(\lambda x_2)\hat i+(\lambda y_2)\hat j+(\lambda z_2)\hat k$
2. Equal vectors have equal components. $x_1=\lambda x_2,\qquad y_1=\lambda y_2,\qquad z_1=\lambda z_2$
3. Divide each by the corresponding component of $\vec r_2$. $\frac{x_1}{x_2}=\frac{y_1}{y_2}=\frac{z_1}{z_2}=\lambda$

This is the condition for two vectors to be parallel: the corresponding components are in the same ratio. For positive $\lambda$ the vectors have the same direction, for negative $\lambda$ opposite directions.

#### Addition of vectors

The sum of $\vec r_1$ and $\vec r_2$ is found by adding the corresponding components:

> \vec r_1+\vec r_2=(x_1+x_2)\hat i+(y_1+y_2)\hat j+(z_1+z_2)\hat k
>

#### Subtraction of two vectors

> \vec r_1-\vec r_2=(x_1-x_2)\hat i+(y_1-y_2)\hat j+(z_1-z_2)\hat k
>

## 3.3 Properties of vector addition

In each proof the vectors are written in components. The vector law then follows from the same law for real numbers, which is applied to each component.

### Commutative law for vector addition (3.3.1)

**Statement.** For any two vectors $\vec r_1$ and $\vec r_2$ in space, $\vec r_1+\vec r_2=\vec r_2+\vec r_1$.

**Proof.** Let $\vec r_1=x_1\hat i+y_1\hat j+z_1\hat k$ and $\vec r_2=x_2\hat i+y_2\hat j+z_2\hat k$.

1. Add component by component. $\vec r_1+\vec r_2=(x_1+x_2)\hat i+(y_1+y_2)\hat j+(z_1+z_2)\hat k$
2. The components are real numbers, and addition of real numbers is commutative, so each sum can be turned round. $=(x_2+x_1)\hat i+(y_2+y_1)\hat j+(z_2+z_1)\hat k$
3. Split into the two vectors again, in the new order. $=(x_2\hat i+y_2\hat j+z_2\hat k)+(x_1\hat i+y_1\hat j+z_1\hat k)=\vec r_2+\vec r_1$

### Associative law for vector addition (3.3.2)

**Statement.** For any three vectors $\vec r_1,\vec r_2,\vec r_3$ in space, $\vec r_1+(\vec r_2+\vec r_3)=(\vec r_1+\vec r_2)+\vec r_3$.

**Proof.** Let $\vec r_1=x_1\hat i+y_1\hat j+z_1\hat k$, $\vec r_2=x_2\hat i+y_2\hat j+z_2\hat k$ and $\vec r_3=x_3\hat i+y_3\hat j+z_3\hat k$.

1. First add $\vec r_2+\vec r_3$. $\vec r_2+\vec r_3=(x_2+x_3)\hat i+(y_2+y_3)\hat j+(z_2+z_3)\hat k$
2. Add $\vec r_1$ to it. $\vec r_1+(\vec r_2+\vec r_3)=[x_1+(x_2+x_3)]\hat i+[y_1+(y_2+y_3)]\hat j+[z_1+(z_2+z_3)]\hat k$
3. Addition of real numbers is associative, so the brackets in each component can be moved. $=[(x_1+x_2)+x_3]\hat i+[(y_1+y_2)+y_3]\hat j+[(z_1+z_2)+z_3]\hat k$
4. Split this vector into the sum of $(x_1+x_2)\hat i+\dots$ and $x_3\hat i+\dots$. $=[(x_1+x_2)\hat i+(y_1+y_2)\hat j+(z_1+z_2)\hat k]+(x_3\hat i+y_3\hat j+z_3\hat k)$
5. The first bracket is $\vec r_1+\vec r_2$. $=(\vec r_1+\vec r_2)+\vec r_3$

### Identity vector for addition (3.3.3)

> **Note**
> The book numbers this property 3.4.2, but it belongs to section 3.3 (it follows 3.3.2 and precedes 3.3.4). It is listed here as 3.3.3.
>

**Statement.** For any vector $\vec r$ and the null vector $\vec 0$, $\vec r+\vec 0=\vec 0+\vec r=\vec r$. So $\vec 0$ is the **identity** for vector addition.

**Proof.** Let $\vec 0=0\hat i+0\hat j+0\hat k$ and $\vec r=x\hat i+y\hat j+z\hat k$.

1. Add $\vec 0$ on the left. $\vec 0+\vec r=(0+x)\hat i+(0+y)\hat j+(0+z)\hat k$
2. $0$ is the additive identity of the real numbers, so $0+x=x$ and so on. $=x\hat i+y\hat j+z\hat k=\vec r$
3. Add $\vec 0$ on the right. $\vec r+\vec 0=(x+0)\hat i+(y+0)\hat j+(z+0)\hat k=x\hat i+y\hat j+z\hat k=\vec r$

Therefore $\vec 0+\vec r=\vec r+\vec 0=\vec r$.

### Additive inverse in vectors (3.3.4)

**Statement.** For any vector $\vec r$, the vector $-\vec r$ is the **additive inverse** of $\vec r$: $\vec r+(-\vec r)=(-\vec r)+\vec r=\vec 0$.

**Proof.** Let $\vec r=x\hat i+y\hat j+z\hat k$, so $-\vec r=(-x)\hat i+(-y)\hat j+(-z)\hat k$.

1. Add the two vectors component by component. $\vec r+(-\vec r)=(x+(-x))\hat i+(y+(-y))\hat j+(z+(-z))\hat k$
2. Each component is zero. $=0\hat i+0\hat j+0\hat k=\vec 0$
3. In the other order, in the same way. $(-\vec r)+\vec r=((-x)+x)\hat i+((-y)+y)\hat j+((-z)+z)\hat k=0\hat i+0\hat j+0\hat k=\vec 0$

Therefore $\vec r+(-\vec r)=(-\vec r)+\vec r=\vec 0$, which shows that $-\vec r$ is the additive inverse of $\vec r$.

> **Remember**
> Vector addition has four properties: commutative, associative, an identity (
>
> \vec 0
>
> ) and an inverse (
>
> -\vec r
>
> ). They are inherited component by component from the real numbers.
>

## 3.4 Properties of scalar multiplication

### Commutative law for scalar multiplication (3.4.1)

**Statement.** For any scalar $\lambda$ and any vector $\vec r$ in space, $\lambda\vec r=\vec r\lambda$.

**Proof.** Let $\vec r=x\hat i+y\hat j+z\hat k$.

1. Multiply every component by $\lambda$. $\lambda\vec r=\lambda(x\hat i+y\hat j+z\hat k)=(\lambda x)\hat i+(\lambda y)\hat j+(\lambda z)\hat k$
2. Multiplication of real numbers is commutative, so $\lambda x=x\lambda$ and so on. $=(x\lambda)\hat i+(y\lambda)\hat j+(z\lambda)\hat k$
3. Factor $\lambda$ out on the right. $=(x\hat i+y\hat j+z\hat k)\lambda=\vec r\lambda$

## 3.4 Distance between two points in R³ (distance formula) · Often examined

Take two points $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$ in $\mathbb R^3$. The distance between $P$ and $Q$ is the magnitude of the vector $\overrightarrow{PQ}$. Let $\overrightarrow{OP}=x_1\hat i+y_1\hat j+z_1\hat k$ and $\overrightarrow{OQ}=x_2\hat i+y_2\hat j+z_2\hat k$ be the position vectors.


![Two points P and Q in space with position vectors from the origin, and the segment PQ.](images/unit-3-vectors-in-space-fig20.svg)

*Figure 3.19: the distance PQ is the length of \overrightarrow{PQ}=\overrightarrow{OQ}-\overrightarrow{OP} .*


### Derivation Distance formula in space

**Aim.** Find the distance between $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$.

1. Go from $O$ to $Q$ either directly or through $P$. $\overrightarrow{OP}+\overrightarrow{PQ}=\overrightarrow{OQ}$
2. Solve for $\overrightarrow{PQ}$ and write both position vectors in components. $\overrightarrow{PQ}=\overrightarrow{OQ}-\overrightarrow{OP}=(x_2\hat i+y_2\hat j+z_2\hat k)-(x_1\hat i+y_1\hat j+z_1\hat k)$
3. Subtract component by component. $\overrightarrow{PQ}=(x_2-x_1)\hat i+(y_2-y_1)\hat j+(z_2-z_1)\hat k$
4. The distance is the magnitude, using $|\vec r|=\sqrt{x^2+y^2+z^2}$. $|\overrightarrow{PQ}|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$

Result

|\overrightarrow{PQ}|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}

For two points in the $xy$-plane ($z_1=z_2=0$) this reduces to the usual distance formula of coordinate geometry.

## 3.5 Dot or scalar product · Often examined

### Dot or scalar product of two vectors and its geometrical interpretation (3.5.1)

If $\theta$ is the angle between two non-zero vectors $\vec a$ and $\vec b$, their **dot product** is written $\vec a\cdot\vec b$ and is defined by

> \vec a\cdot\vec b=|\vec a||\vec b|\cos\theta,\qquad 0^\circ\le\theta\le180^\circ
>

Here $\theta$ is measured from $\vec a$ to $\vec b$. The value of the dot product is a scalar (a number, not a vector), which is why it is also called the **scalar product**.


![Two vectors a and b from the origin with the angle theta between them.](images/unit-3-vectors-in-space-fig21.svg)

*Figure 3.20: \theta is the angle between \vec a and \vec b , measured where the tails (or heads) of the two vectors meet.*


> **Remember**
> The angle between two vectors is the angle where the tails (or the heads) of both vectors meet. This is the book's Key Fact: slide one vector, without turning it, until both tails (or both heads) are at one point, then measure.
>

**The dot product is commutative.** For $\vec b\cdot\vec a$ the angle is measured from $\vec b$ to $\vec a$, that is clockwise, so it is $-\theta$. Since $\cos(-\theta)=\cos\theta$,

> \vec b\cdot\vec a=|\vec b||\vec a|\cos(-\theta)=|\vec a||\vec b|\cos\theta=\vec a\cdot\vec b
>

#### Particular cases

| Case | Angle | Dot product |
| --- | --- | --- |
| I: perpendicular (orthogonal) vectors | $\theta=90^\circ$ | $\vec a\cdot\vec b=\|\vec a\|\|\vec b\|\cos90^\circ=\|\vec a\|\|\vec b\|(0)=0$ |
| II: parallel vectors, same direction | $\theta=0^\circ$ | $\vec a\cdot\vec b=\|\vec a\|\|\vec b\|\cos0^\circ=\|\vec a\|\|\vec b\|$ |
| III: $\vec a=\vec b$ | $\theta=0^\circ$ | $\vec a\cdot\vec a=\|\vec a\|\|\vec a\|\cos0^\circ=\|\vec a\|^2$ |

Case III gives $|\vec a|^2=\vec a\cdot\vec a$, so $|\vec a|=\sqrt{\vec a\cdot\vec a}$.

### Dot product of the fundamental unit vectors $\hat i,\hat j,\hat k$ (3.5.2)

In $\mathbb R^3$, $\hat i$ lies along the $x$-axis, $\hat j$ along the $y$-axis and $\hat k$ along the $z$-axis, and $|\hat i|=|\hat j|=|\hat k|=1$. A unit vector with itself makes the angle $0^\circ$; two different ones are at $90^\circ$. So

> \begin{aligned}\hat i\cdot\hat i&=|\hat i||\hat i|\cos0^\circ=1\cdot1\cdot1=1\\ \hat j\cdot\hat j&=1\\ \hat k\cdot\hat k&=1\\ \hat i\cdot\hat j&=|\hat i||\hat j|\cos90^\circ=1\cdot1\cdot0=0\\ \hat j\cdot\hat k&=0\\ \hat k\cdot\hat i&=0\end{aligned}
>

Also, by the commutative property, $\hat j\cdot\hat i=\hat k\cdot\hat j=\hat i\cdot\hat k=0$.

**Dot products of the fundamental unit vectors.**

| \cdot | \hat i | \hat j | \hat k |
| --- | --- | --- | --- |
| $\hat i$ | 1 | 0 | 0 |
| $\hat j$ | 0 | 1 | 0 |
| $\hat k$ | 0 | 0 | 1 |

### Dot product in terms of components (3.5.3)

### Derivation Dot product in components

**Aim.** Show that $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$ for $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$ and $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$.

1. Write the two vectors in components and multiply them out term by term (the dot product is distributive over addition). $\vec a\cdot\vec b=(a_1\hat i+a_2\hat j+a_3\hat k)\cdot(b_1\hat i+b_2\hat j+b_3\hat k)$
2. There are nine terms. Scalars come out of each dot product. $\begin{aligned}\vec a\cdot\vec b={}&a_1b_1(\hat i\cdot\hat i)+a_1b_2(\hat i\cdot\hat j)+a_1b_3(\hat i\cdot\hat k)\\&+a_2b_1(\hat j\cdot\hat i)+a_2b_2(\hat j\cdot\hat j)+a_2b_3(\hat j\cdot\hat k)\\&+a_3b_1(\hat k\cdot\hat i)+a_3b_2(\hat k\cdot\hat j)+a_3b_3(\hat k\cdot\hat k)\end{aligned}$
3. Use $\hat i\cdot\hat i=\hat j\cdot\hat j=\hat k\cdot\hat k=1$ and all the mixed products $=0$. $\vec a\cdot\vec b=a_1b_1(1)+a_1b_2(0)+a_1b_3(0)+a_2b_1(0)+a_2b_2(1)+a_2b_3(0)+a_3b_1(0)+a_3b_2(0)+a_3b_3(1)$
4. Only the three matching terms survive. $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$

Result

\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3

This is known as the analytical expression for the dot product: multiply matching components and add.

### Condition for orthogonality of two vectors (3.5.4)

Two non-zero vectors $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$ and $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$ are orthogonal (perpendicular) if and only if $\vec a\cdot\vec b=0$ (because $\cos\theta=0$ only when $\theta=90^\circ$). In components:

> (a_1\hat i+a_2\hat j+a_3\hat k)\cdot(b_1\hat i+b_2\hat j+b_3\hat k)=0\;\Longrightarrow\;a_1b_1+a_2b_2+a_3b_3=0
>

### Commutative property of the dot product (3.5.5)

**Statement.** For any two vectors, $\vec a\cdot\vec b=\vec b\cdot\vec a$.

1. Write both vectors in components, $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$ and $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$, and use the component form of the dot product. $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$
2. Multiplication of real numbers is commutative, so each product can be turned round. $=b_1a_1+b_2a_2+b_3a_3$
3. This is the component form of $\vec b\cdot\vec a$. $=(b_1\hat i+b_2\hat j+b_3\hat k)\cdot(a_1\hat i+a_2\hat j+a_3\hat k)=\vec b\cdot\vec a$

### Distributive property of the dot product (3.5.6)

**Statement.** For any three vectors, $\vec a\cdot(\vec b+\vec c)=\vec a\cdot\vec b+\vec a\cdot\vec c$.

**Proof.** Let $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$, $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$ and $\vec c=c_1\hat i+c_2\hat j+c_3\hat k$.

1. Add $\vec b$ and $\vec c$ component by component. $\vec b+\vec c=(b_1+c_1)\hat i+(b_2+c_2)\hat j+(b_3+c_3)\hat k$
2. Take the dot product with $\vec a$. $\vec a\cdot(\vec b+\vec c)=a_1(b_1+c_1)+a_2(b_2+c_2)+a_3(b_3+c_3)$
3. Multiply out each bracket. $=(a_1b_1+a_1c_1)+(a_2b_2+a_2c_2)+(a_3b_3+a_3c_3)$
4. Regroup into the terms with $b$ and the terms with $c$. $=(a_1b_1+a_2b_2+a_3b_3)+(a_1c_1+a_2c_2+a_3c_3)=\vec a\cdot\vec b+\vec a\cdot\vec c$

### Direction angles (3.5.7)

The angles which a non-zero vector $\vec r$ makes with the positive directions of the coordinate axes are the **direction angles** of $\vec r$. Call them $\alpha$, $\beta$ and $\gamma$ (with the $x$-, $y$- and $z$-axis). Then

> 0\le\alpha\le\pi,\qquad0\le\beta\le\pi,\qquad0\le\gamma\le\pi
>

### Direction cosines (3.5.8)

The numbers $\cos\alpha$, $\cos\beta$ and $\cos\gamma$ are the **direction cosines** of $\vec r$. Let $\vec r=\overrightarrow{OP}=x\hat i+y\hat j+z\hat k$, so $|\vec r|=\sqrt{x^2+y^2+z^2}$. Let $A$, $B$, $C$ be the feet of the perpendiculars from $P$ on the axes, so $|\overrightarrow{OA}|=x$, $|\overrightarrow{OB}|=y$, $|\overrightarrow{OC}|=z$.


![Box in space with the vector OP from the origin making angles alpha, beta and gamma with the axes.](images/unit-3-vectors-in-space-fig22.svg)

*Figure 3.21: the direction angles \alpha , \beta , \gamma of \overrightarrow{OP} are the angles it makes with the x -, y - and z -axes.*


**The three direction cosines**

1. In the right-angled triangle $AOP$ (right angle at $A$), cosine is adjacent over hypotenuse. $\frac{|\overrightarrow{OA}|}{|\overrightarrow{OP}|}=\cos\alpha\;\Longrightarrow\;\cos\alpha=\frac{x}{|\vec r|}$
2. In the right-angled triangle $BOP$. $\frac{|\overrightarrow{OB}|}{|\overrightarrow{OP}|}=\cos\beta\;\Longrightarrow\;\cos\beta=\frac{y}{|\vec r|}$
3. In the right-angled triangle $COP$. $\frac{|\overrightarrow{OC}|}{|\overrightarrow{OP}|}=\cos\gamma\;\Longrightarrow\;\cos\gamma=\frac{z}{|\vec r|}$

In general $\cos\alpha$, $\cos\beta$, $\cos\gamma$ are denoted by $l$, $m$, $n$:

> l=\cos\alpha=\frac{x}{|\vec r|},\qquad m=\cos\beta=\frac{y}{|\vec r|},\qquad n=\cos\gamma=\frac{z}{|\vec r|}
>

> **Remember**
> Key fact.
>
> If
>
> \overrightarrow{OP}=x\hat i+y\hat j+z\hat k
>
> is the position vector of
>
> P(x,y,z)
>
> with direction cosines
>
> \cos\alpha,\cos\beta,\cos\gamma
>
> , then
>
> x=|\vec r|\cos\alpha
>
> ,
>
> y=|\vec r|\cos\beta
>
> ,
>
> z=|\vec r|\cos\gamma
>
> . The coordinates of
>
> P
>
> in the form of direction cosines are
>
> (x,y,z)=(|\vec r|\cos\alpha,\ |\vec r|\cos\beta,\ |\vec r|\cos\gamma)
>
> .
>

### Sum of squares of direction cosines is unity (3.5.9)

### Derivation Sum of squares of direction cosines

**Aim.** Show that $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$.

1. For $\vec r=x\hat i+y\hat j+z\hat k$ the magnitude satisfies $|\vec r|^2=x^2+y^2+z^2$
2. The direction cosines of $\vec r$ are $\cos\alpha=\frac{x}{|\vec r|},\quad\cos\beta=\frac{y}{|\vec r|},\quad\cos\gamma=\frac{z}{|\vec r|}$
3. Square each one and add. $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=\frac{x^2}{|\vec r|^2}+\frac{y^2}{|\vec r|^2}+\frac{z^2}{|\vec r|^2}=\frac{x^2+y^2+z^2}{|\vec r|^2}$
4. The numerator is $|\vec r|^2$. $=\frac{|\vec r|^2}{|\vec r|^2}=1$

Result

\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1

**Deduction.** Replace each $\cos^2$ by $1-\sin^2$ in the result:

1. Start from the result. $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$
2. Use $\cos^2\theta=1-\sin^2\theta$. $(1-\sin^2\alpha)+(1-\sin^2\beta)+(1-\sin^2\gamma)=1$
3. Simplify. $3-\sin^2\alpha-\sin^2\beta-\sin^2\gamma=1\;\Longrightarrow\;\sin^2\alpha+\sin^2\beta+\sin^2\gamma=2$

### Direction ratios (3.5.10)

The numbers which are proportional to the direction cosines of a non-zero vector $\vec r$ are called **direction ratios**. Let $a,b,c$ be proportional to $\cos\alpha,\cos\beta,\cos\gamma$. Then, with a constant of proportionality $k\ne0$,

1. Write the proportionality as equations. $a=k\cos\alpha,\qquad b=k\cos\beta,\qquad c=k\cos\gamma$
2. Square and add, then use $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$. $a^2+b^2+c^2=k^2(\cos^2\alpha+\cos^2\beta+\cos^2\gamma)=k^2$
3. So $k$ is $k=\pm\sqrt{a^2+b^2+c^2}$
4. Divide each of $a=k\cos\alpha$ etc. by $k$ to get the direction cosines from the direction ratios. $\begin{aligned}\cos\alpha&=\pm\frac{a}{\sqrt{a^2+b^2+c^2}}\\ \cos\beta&=\pm\frac{b}{\sqrt{a^2+b^2+c^2}}\\ \cos\gamma&=\pm\frac{c}{\sqrt{a^2+b^2+c^2}}\end{aligned}$

These relations are used to find the direction cosines when the direction ratios are given (all three signs together, either all $+$ or all $-$, because $k$ is one number).

> **Remember**
> Key facts.
>
> Direction ratios are also known as direction numbers or direction components. The sum of squares of direction ratios need not be unity.
>

#### Coordinates of a point (Example 9)

Find the coordinates of the point $P$ if $\overrightarrow{OP}$ is a vector of magnitude $2$ and is parallel to the vector $2\hat i-3\hat j+4\hat k$.

1. Let $\vec a=2\hat i-3\hat j+4\hat k$. Find its magnitude. $|\vec a|=\sqrt{(2)^2+(-3)^2+(4)^2}=\sqrt{4+9+16}=\sqrt{29}$
2. The unit vector in the direction of $\vec a$. $\hat a=\frac{\vec a}{|\vec a|}=\frac{2\hat i-3\hat j+4\hat k}{\sqrt{29}}=\frac{2}{\sqrt{29}}\hat i-\frac{3}{\sqrt{29}}\hat j+\frac{4}{\sqrt{29}}\hat k$
3. $\overrightarrow{OP}$ is parallel to $\vec a$ and has magnitude $2$, so $\overrightarrow{OP}=2\hat a$. $\overrightarrow{OP}=2\hat a=\frac{4}{\sqrt{29}}\hat i-\frac{6}{\sqrt{29}}\hat j+\frac{8}{\sqrt{29}}\hat k$
4. The components of a position vector are the coordinates of the point. $P=\left(\frac{4}{\sqrt{29}},\,-\frac{6}{\sqrt{29}},\,\frac{8}{\sqrt{29}}\right)$

P=\left(\dfrac{4}{\sqrt{29}},\,-\dfrac{6}{\sqrt{29}},\,\dfrac{8}{\sqrt{29}}\right)

> **Note**
> In the book, the first line of the working reads
>
> \vec a=2\hat i-3\hat j-4\hat k
>
> ; this is a misprint for
>
> 2\hat i-3\hat j+4\hat k
>
> (the vector given in the question), which is what the rest of the working uses.
>

#### The third direction angle (Example 10)

Two direction angles of a vector $\vec r$ are $30^\circ$ and $60^\circ$. Find the third direction angle. Also find the unit vector $\hat r$.

1. Let $\alpha=30^\circ$ and $\beta=60^\circ$. Use $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$. $\cos^230^\circ+\cos^260^\circ+\cos^2\gamma=1$
2. Put in $\cos30^\circ=\dfrac{\sqrt3}{2}$ and $\cos60^\circ=\dfrac12$. $\left(\frac{\sqrt3}{2}\right)^2+\left(\frac12\right)^2+\cos^2\gamma=1\;\Longrightarrow\;\frac34+\frac14+\cos^2\gamma=1$
3. So $1+\cos^2\gamma=1$. $\cos^2\gamma=0\;\Longrightarrow\;\cos\gamma=0$
4. A direction angle lies between $0^\circ$ and $180^\circ$, so $270^\circ$ is not allowed. $\gamma=90^\circ$
5. The unit vector has the direction cosines as its components, $\hat r=\cos\alpha\,\hat i+\cos\beta\,\hat j+\cos\gamma\,\hat k$. $\hat r=\cos30^\circ\,\hat i+\cos60^\circ\,\hat j+\cos90^\circ\,\hat k=\frac{\sqrt3}{2}\hat i+\frac12\hat j+0\hat k$

\gamma=90^\circ,\qquad \hat r=\dfrac{\sqrt3}{2}\hat i+\dfrac12\hat j

#### Worked example: direction cosines with an obtuse angle

Find the direction cosines and direction angles of $\vec r=4\hat i-3\hat j+12\hat k$, and say what changes for $-\vec r$.

1. Find the magnitude. $|\vec r|=\sqrt{4^2+(-3)^2+12^2}=\sqrt{16+9+144}=\sqrt{169}=13$
2. Each direction cosine is a component divided by the magnitude. $l=\cos\alpha=\frac4{13},\qquad m=\cos\beta=-\frac3{13},\qquad n=\cos\gamma=\frac{12}{13}$
3. Check with the identity $l^2+m^2+n^2=1$. $\frac{16}{169}+\frac9{169}+\frac{144}{169}=\frac{169}{169}=1$
4. Find the angles. A negative cosine means the angle with that axis is obtuse: $\vec r$ points towards the negative $y$ side. $\alpha=\cos^{-1}\tfrac4{13}\approx72.1^\circ,\quad\beta=\cos^{-1}\left(-\tfrac3{13}\right)\approx103.3^\circ,\quad\gamma=\cos^{-1}\tfrac{12}{13}\approx22.6^\circ$
5. For $-\vec r$ the magnitude is the same but every component changes sign, so every direction cosine changes sign and every angle becomes $180^\circ$ minus the old one: $107.9^\circ$, $76.7^\circ$, $157.4^\circ$.

\left(\dfrac4{13},-\dfrac3{13},\dfrac{12}{13}\right);\ \alpha\approx72.1^\circ,\ \beta\approx103.3^\circ,\ \gamma\approx22.6^\circ

### Angle between two non-zero vectors (3.5.11)

### Derivation Angle between two vectors

**Aim.** Find $\theta$ between the non-zero vectors $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$ and $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$.

1. Start from the definition of the dot product and solve for $\cos\theta$. $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta\;\Longrightarrow\;\cos\theta=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|},\quad\theta=\cos^{-1}\left(\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}\right)=\cos^{-1}(\hat a\cdot\hat b)$
2. In components, the three quantities are $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3,\quad|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2},\quad|\vec b|=\sqrt{b_1^2+b_2^2+b_3^2}$
3. Substitute. $\theta=\cos^{-1}\left(\frac{a_1b_1+a_2b_2+a_3b_3}{\sqrt{a_1^2+a_2^2+a_3^2}\,\sqrt{b_1^2+b_2^2+b_3^2}}\right)$

Result

\begin{aligned}&\theta=\\&\cos^{-1}\left(\dfrac{a_1b_1+a_2b_2+a_3b_3}{\sqrt{a_1^2+a_2^2+a_3^2}\,\sqrt{b_1^2+b_2^2+b_3^2}}\right)\end{aligned}

#### Angle between two vectors (Example 11)

Find the angle between the vectors $\hat i-2\hat j+\hat k$ and $2\hat i-3\hat j+\hat k$.

1. Let $\vec a=\hat i-2\hat j+\hat k$ and $\vec b=2\hat i-3\hat j+\hat k$. Find $\vec a\cdot\vec b$. $\vec a\cdot\vec b=(1)(2)+(-2)(-3)+(1)(1)=2+6+1=9$
2. Find the two magnitudes. $|\vec a|=\sqrt{1^2+(-2)^2+1^2}=\sqrt6,\qquad|\vec b|=\sqrt{2^2+(-3)^2+1^2}=\sqrt{14}$
3. Use the angle formula. $\theta=\cos^{-1}\left(\frac{9}{\sqrt6\sqrt{14}}\right)=\cos^{-1}\left(\frac{9}{\sqrt{84}}\right)\approx\cos^{-1}(0.9820)\approx10.89^\circ$

\theta\approx10.89^\circ

### Projection of a vector along another vector (3.5.12)

Take non-zero vectors $\vec a=\overrightarrow{OA}$ and $\vec b=\overrightarrow{OB}$ with angle $\theta$ between them, and drop the perpendicular $BL$ from $B$ on the line $OA$. Then $|\overrightarrow{OL}|$ is the **projection** of $\vec b$ upon $\vec a$.


![Vectors a along the x direction and b at angle theta, with the perpendicular from the tip of b to the line of a marking the projection OL.](images/unit-3-vectors-in-space-fig23.svg)

*Figure 3.22: |\overrightarrow{OL}| is the projection of \vec b along \vec a .*


1. In the right-angled triangle $BOL$, $\cos\theta=\dfrac{|\overrightarrow{OL}|}{|\overrightarrow{OB}|}$. $|\overrightarrow{OL}|=|\overrightarrow{OB}|\cos\theta=|\vec b|\cos\theta$
2. Multiply and divide by $|\vec a|$ so that $|\vec a||\vec b|\cos\theta=\vec a\cdot\vec b$ appears. $|\overrightarrow{OL}|=\frac{|\vec a||\vec b|\cos\theta}{|\vec a|}=\frac{\vec a\cdot\vec b}{|\vec a|}$
3. Write $\dfrac{\vec a}{|\vec a|}=\hat a$. $\text{Projection of }\vec b\text{ along }\vec a=\frac{\vec a\cdot\vec b}{|\vec a|}=\frac{\vec a}{|\vec a|}\cdot\vec b=\hat a\cdot\vec b=\vec b\cdot\hat a$

In the same way,

> \text{Projection of }\vec a\text{ along }\vec b=\frac{\vec a\cdot\vec b}{|\vec b|}=\vec a\cdot\hat b
>

#### Projections (Example 12)

If $\vec a=\hat i-\hat j+\hat k$ and $\vec b=-\hat i+\hat j+3\hat k$, find the projection of $\vec a$ along $\vec b$ and the projection of $\vec b$ along $\vec a$.

1. Find the dot product. $\vec a\cdot\vec b=(1)(-1)+(-1)(1)+(1)(3)=-1-1+3=1$
2. Find the magnitudes. $|\vec a|=\sqrt{1^2+(-1)^2+1^2}=\sqrt3,\qquad|\vec b|=\sqrt{(-1)^2+1^2+3^2}=\sqrt{11}$
3. Projection of $\vec a$ along $\vec b$ is $\dfrac{\vec a\cdot\vec b}{|\vec b|}$. $\frac{\vec a\cdot\vec b}{|\vec b|}=\frac{1}{\sqrt{11}}$
4. Projection of $\vec b$ along $\vec a$ is $\dfrac{\vec a\cdot\vec b}{|\vec a|}$. $\frac{\vec a\cdot\vec b}{|\vec a|}=\frac1{\sqrt3}$

\text{proj. of }\vec a\text{ along }\vec b=\dfrac1{\sqrt{11}},\qquad\text{proj. of }\vec b\text{ along }\vec a=\dfrac1{\sqrt3}

#### The cosine of a difference (Example 13)

Prove that $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$. 

![Two unit vectors in the plane at angles alpha and beta from the x-axis; the angle between them is alpha minus beta.](images/unit-3-vectors-in-space-fig24.svg)

*Figure 3.23: the unit vectors \hat u=\overrightarrow{OP} and \hat v=\overrightarrow{OQ} ; the angle between them is \alpha-\beta .*


1. Take two unit vectors $\hat u=\overrightarrow{OP}$ and $\hat v=\overrightarrow{OQ}$ making the angles $\alpha$ and $\beta$ with the $x$-axis. Then $\alpha-\beta$ is the angle between $\hat u$ and $\hat v$.
2. Since $\hat u$ is the position vector of $P(\cos\alpha,\sin\alpha)$ and $\hat v$ that of $Q(\cos\beta,\sin\beta)$, $\hat u=\cos\alpha\,\hat i+\sin\alpha\,\hat j,\qquad\hat v=\cos\beta\,\hat i+\sin\beta\,\hat j$
3. Find $\hat u\cdot\hat v$ with components. $\hat u\cdot\hat v=\cos\alpha\cos\beta+\sin\alpha\sin\beta\qquad(1)$
4. Find $\hat u\cdot\hat v$ with the definition, using $|\hat u|=|\hat v|=1$. $\hat u\cdot\hat v=|\hat u||\hat v|\cos(\alpha-\beta)=\cos(\alpha-\beta)\qquad(2)$
5. Compare (1) and (2). $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$

\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta

#### Projection law (Example 14)

For any triangle $ABC$, with the usual notations, prove that $|\vec a|=|\vec b|\cos\gamma+|\vec c|\cos\beta$. 

![Triangle ABC with sides a, b, c and the angles alpha, beta, gamma at A, B, C.](images/unit-3-vectors-in-space-fig25.svg)

*Figure 3.24: triangle ABC with a=BC , b=CA , c=AB and the angles \alpha,\beta,\gamma at A,B,C .*


1. Take $\vec a=\overrightarrow{BC}$, $\vec b=\overrightarrow{CA}$, $\vec c=\overrightarrow{AB}$, going round the triangle. The three vectors form a closed path, so their sum is zero. $\vec a+\vec b+\vec c=\vec 0\;\Longrightarrow\;\vec a=-\vec b-\vec c$
2. Take the dot product of both sides with $\vec a$. $\vec a\cdot\vec a=\vec a\cdot(-\vec b-\vec c)=-\vec a\cdot\vec b-\vec a\cdot\vec c$
3. The angle between $\vec a$ and $\vec b$ (head of $\vec a$ meets tail of $\vec b$ at $C$) is $180^\circ-\gamma$, and between $\vec a$ and $\vec c$ it is $180^\circ-\beta$. $|\vec a|^2=-|\vec a||\vec b|\cos(180^\circ-\gamma)-|\vec a||\vec c|\cos(180^\circ-\beta)$
4. Use $\cos(180^\circ-\theta)=-\cos\theta$. $|\vec a|^2=|\vec a||\vec b|\cos\gamma+|\vec a||\vec c|\cos\beta=|\vec a|\left(|\vec b|\cos\gamma+|\vec c|\cos\beta\right)$
5. Divide by $|\vec a|\ne0$. $|\vec a|=|\vec b|\cos\gamma+|\vec c|\cos\beta$

|\vec a|=|\vec b|\cos\gamma+|\vec c|\cos\beta

### Work done by a constant force (3.5.13)

A constant force $\vec F$ acts on an object and displaces it from $A$ to $B$. The force makes the angle $\theta$ with the displacement vector $\vec S=\overrightarrow{AB}$. The component of $\vec F$ along $\vec S$ is $|\vec F|\cos\theta$, so the work done by the force is

> \text{work done}=|\vec F|\cos\theta\,(|\vec S|)=|\vec F||\vec S|\cos\theta=\vec F\cdot\vec S
>


![Displacement S from A to B and a force F at angle theta, with the perpendicular dropped to show its component along S.](images/unit-3-vectors-in-space-fig26.svg)

*Figure 3.25: the force \vec F at angle \theta to the displacement \vec S=\overrightarrow{AB} ; only the component |\vec F|\cos\theta along \vec S does work.*


#### Work done by a force (Example 15)

Find the work done by the constant force $\vec F=2\hat i+\hat j-\hat k$ in moving an object from $A(0,1,3)$ to $B(-1,2,4)$.

1. The displacement is $\vec S=\overrightarrow{AB}$, the position of $B$ minus the position of $A$. $\vec S=(-1-0)\hat i+(2-1)\hat j+(4-3)\hat k=-\hat i+\hat j+\hat k$
2. Work done is $\vec F\cdot\vec S$. $\text{Work done}=(2\hat i+\hat j-\hat k)\cdot(-\hat i+\hat j+\hat k)=(2)(-1)+(1)(1)+(-1)(1)=-2+1-1=-2$

\text{Work done}=-2\text{ units}

#### Worked example: the sign of work and the angle between force and displacement

A constant force of magnitude $10\,\mathrm{N}$ acts on a body while the body is displaced $5\,\mathrm{m}$. Find the work done when the angle between $\vec F$ and the displacement $\vec d$ is $0^\circ$, $60^\circ$, $90^\circ$, $120^\circ$ and $180^\circ$, and explain the sign each time.

![$W=50\cos\theta$ for $F=10\,\mathrm{N}$ and $d=5\,\mathrm{m}$: positive for $\theta<90^\circ$, zero at $90^\circ$, negative beyond.](../../images-shared/chart/020563a47dc7e24a.png) **Work against the angle**

*$W=50\cos\theta$ for $F=10\,\mathrm{N}$ and $d=5\,\mathrm{m}$: positive for $\theta<90^\circ$, zero at $90^\circ$, negative beyond.*

1. Work done is the dot product of force and displacement. $W=\vec F\cdot\vec d=|\vec F||\vec d|\cos\theta=(10)(5)\cos\theta=50\cos\theta\ \mathrm{J}$
2. Substitute each angle. $\begin{aligned}\theta=0^\circ&:\ W=50\ \mathrm J\\ \theta=60^\circ&:\ W=50(0.5)=25\ \mathrm J\\ \theta=90^\circ&:\ W=0\\ \theta=120^\circ&:\ W=50(-0.5)=-25\ \mathrm J\\ \theta=180^\circ&:\ W=-50\ \mathrm J\end{aligned}$
3. Read the signs. For $\theta<90^\circ$, $\cos\theta>0$: the force helps the motion. At $90^\circ$ the force is perpendicular to the displacement ($\vec F\cdot\vec d=0$), so it does no work. For $\theta>90^\circ$, $\cos\theta<0$: the force opposes the motion, as friction does.
4. Common mistake: thinking negative work is an error. It only says that the force acts against the displacement.

W=50,\ 25,\ 0,\ -25,\ -50\ \mathrm{J}

> **Note**
> The book writes
>
> \vec S=\hat i+\hat j+\hat k
>
> (it subtracts
>
> B
>
> from
>
> A
>
> in the first component as
>
> 1-0
>
> ) and obtains
>
> 2
>
> units. With
>
> A(0,1,3)
>
> and
>
> B(-1,2,4)
>
> the first component is
>
> -1-0=-1
>
> , so
>
> \vec S=-\hat i+\hat j+\hat k
>
> and the work done is
>
> -2
>
> units. The book's value is
>
> +2
>
> units.
>

## 3.6 Cross or vector product of two vectors · Often examined

### Cross or vector product of two vectors and its geometrical interpretation (3.6.1)

If $\vec a$ and $\vec b$ are two non-zero vectors and $\theta$ is the angle between them, their **cross product** is also a vector. It is written $\vec a\times\vec b$ and defined by

> \vec a\times\vec b=|\vec a||\vec b|\sin\theta\;\hat n,\qquad 0\le\theta\le\pi
>

where $\hat n$ is the unit vector normal (perpendicular) to the plane containing both $\vec a$ and $\vec b$. Its direction is given by the right-hand rule: it is the direction in which a right-handed screw advances when turned from $\vec a$ towards $\vec b$. The angle $\theta$ is positive when measured anticlockwise and negative when measured clockwise.


![Vectors a and b in a plane, with a x b drawn perpendicular upwards and b x a drawn downwards.](images/unit-3-vectors-in-space-fig27.svg)

*Figure 3.26: \vec a\times\vec b is perpendicular to the plane of \vec a and \vec b ; \vec b\times\vec a points the opposite way.*


When computing $\vec b\times\vec a$ the angle is measured from $\vec b$ to $\vec a$, which is clockwise, so it is $-\theta$:

1. Apply the definition with $\vec b$ first. $\vec b\times\vec a=|\vec b||\vec a|\sin(-\theta)\,\hat n$
2. Use $\sin(-\theta)=-\sin\theta$. $\vec b\times\vec a=-|\vec b||\vec a|\sin\theta\,\hat n=-\vec a\times\vec b$

So $\vec a\times\vec b$ and $\vec b\times\vec a$ are opposite in direction: $\vec a\times\vec b=-\vec b\times\vec a$. The cross product is **anti-commutative**.

### Cross product of the fundamental unit vectors (3.6.2)

From $\vec a\times\vec b=|\vec a||\vec b|\sin\theta\,\hat n$: a unit vector crossed with itself has $\theta=0^\circ$, and different unit vectors are at $90^\circ$ with the third axis as the normal.

> \hat i\times\hat i=|\hat i||\hat i|\sin0^\circ\,\hat n=(1)(1)(0)\hat n=\vec 0,\qquad\hat j\times\hat j=\vec 0,\qquad\hat k\times\hat k=\vec 0
>

> \hat i\times\hat j=|\hat i||\hat j|\sin90^\circ\,\hat k=\hat k,\qquad\hat j\times\hat k=\hat i,\qquad\hat k\times\hat i=\hat j
>

By anti-commutativity the reversed products change sign: $\hat j\times\hat i=-\hat i\times\hat j=-\hat k$, $\hat k\times\hat j=-\hat j\times\hat k=-\hat i$ and $\hat i\times\hat k=-\hat k\times\hat i=-\hat j$.

**Row \times column. Going round \hat i\to\hat j\to\hat k\to\hat i gives a plus sign, against that order a minus sign.**

| \times | \hat i | \hat j | \hat k |
| --- | --- | --- | --- |
| $\hat i$ | $\vec0$ | $\hat k$ | $-\hat j$ |
| $\hat j$ | $-\hat k$ | $\vec0$ | $\hat i$ |
| $\hat k$ | $\hat j$ | $-\hat i$ | $\vec0$ |


![Three unit vectors i, j, k on a circle with arrows showing the cyclic order i to j to k to i.](images/unit-3-vectors-in-space-fig28.svg)

*Figure 3.27: going round \hat i\to\hat j\to\hat k\to\hat i (positive sense), the cross product of any two in order is the third, e.g. \hat j\times\hat k=\hat i .*


> **Remember**
> Key fact.
>
> The cross product is defined only for vectors in 3-space, whereas the dot product is defined for vectors in both 2-space and 3-space.
>

### Cross product in terms of components (3.6.3)

### Derivation Cross product in components

**Aim.** Find $\vec a\times\vec b$ for $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$ and $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$.

1. Multiply out term by term (the cross product is distributive), keeping the order of each pair. $\begin{aligned}\vec a\times\vec b={}&a_1b_1(\hat i\times\hat i)+a_1b_2(\hat i\times\hat j)+a_1b_3(\hat i\times\hat k)\\&+a_2b_1(\hat j\times\hat i)+a_2b_2(\hat j\times\hat j)+a_2b_3(\hat j\times\hat k)\\&+a_3b_1(\hat k\times\hat i)+a_3b_2(\hat k\times\hat j)+a_3b_3(\hat k\times\hat k)\end{aligned}$
2. Put in the values from the table: the three products of a vector with itself are $\vec 0$. $=a_1b_2(\hat k)+a_1b_3(-\hat j)+a_2b_1(-\hat k)+a_2b_3(\hat i)+a_3b_1(\hat j)+a_3b_2(-\hat i)$
3. Group the terms by $\hat i$, $\hat j$, $\hat k$. $\vec a\times\vec b=(a_2b_3-a_3b_2)\hat i-(a_1b_3-a_3b_1)\hat j+(a_1b_2-a_2b_1)\hat k$
4. This is the expansion of a determinant along its first row. $\vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}$

Result

\vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}

Write the components of $\vec a$ in the second row and of $\vec b$ in the third; expand along the first row with the signs $+,-,+$.

### Area of a parallelogram (3.6.4)

Let $ABCD$ be a parallelogram with $\overrightarrow{AB}=\vec a$ and $\overrightarrow{AD}=\vec b$ as two adjacent sides, and let $\theta$ be the angle between them. Drop the perpendiculars $DE$ and $CF$ to the line $AB$. The area of the parallelogram equals the area of the rectangle $EFCD$.


![Parallelogram ABCD with sides a and b, the perpendicular heights DE and CF, and the angle theta at A.](images/unit-3-vectors-in-space-fig29.svg)

*Figure 3.28: parallelogram ABCD and the rectangle EFCD of the same base DC and height ED=h .*


1. In the right-angled triangle $EAD$, $\sin\theta=\dfrac{|\overrightarrow{ED}|}{|\overrightarrow{AD}|}=\dfrac{|\overrightarrow{ED}|}{|\vec b|}$. $|\overrightarrow{ED}|=|\vec b|\sin\theta$
2. Area of the parallelogram is the area of the rectangle $EFCD$, base $|\overrightarrow{EF}|=|\overrightarrow{DC}|=|\vec a|$ times height $|\overrightarrow{ED}|$. $\text{Area}=|\overrightarrow{EF}||\overrightarrow{ED}|=|\overrightarrow{DC}||\overrightarrow{ED}|=|\vec a||\vec b|\sin\theta\qquad(1)$
3. From the definition of the cross product, take magnitudes ($|\hat n|=1$, $\sin\theta\ge0$ for $0\le\theta\le\pi$). $\vec a\times\vec b=|\vec a||\vec b|\sin\theta\,\hat n\;\Longrightarrow\;|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta\qquad(2)$
4. Compare (1) and (2). $|\vec a\times\vec b|=\text{area of the parallelogram }ABCD$

**Area of a parallelogram with adjacent sides a and b**

> \text{Area of parallelogram}=|\vec a\times\vec b|
>

> **Remember**
> Key facts.
>
> If
>
> \vec a
>
> and
>
> \vec b
>
> are two adjacent sides of a triangle
>
> ABC
>
> (the parallelogram
>
> ABDC
>
> is built on them), then the area of triangle
>
> ABC
>
> is half the area of the parallelogram:
>
> \text{Area of triangle }ABC=\dfrac12|\vec a\times\vec b|
>
> .
>

#### Area of a parallelogram (Example 16)

If $\vec a=2\hat i+5\hat j-2\hat k$ and $\vec b=\hat i-\hat j+3\hat k$ are two adjacent sides of a parallelogram, find its area.

1. Write $\vec a\times\vec b$ as a determinant. $\vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\2&5&-2\\1&-1&3\end{vmatrix}$
2. Expand along the first row. $=(15-2)\hat i-(6+2)\hat j+(-2-5)\hat k=13\hat i-8\hat j-7\hat k$
3. Take the magnitude. $|\vec a\times\vec b|=\sqrt{13^2+(-8)^2+(-7)^2}=\sqrt{169+64+49}=\sqrt{282}$

\text{Area}=\sqrt{282}\text{ sq. units}

#### Area of a triangle (Example 17)

Find the area of the triangle with vertices $(0,0)$, $(2,9)$, $(3,5)$.

1. Let $A=(0,0)$, $B=(2,9)$, $C=(3,5)$. Take the two sides from $A$: $\vec a=\overrightarrow{AC}$ and $\vec b=\overrightarrow{AB}$, written as space vectors with $z=0$. $\vec a=3\hat i+5\hat j+0\hat k,\qquad\vec b=2\hat i+9\hat j+0\hat k$
2. Form the determinant. $\vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\3&5&0\\2&9&0\end{vmatrix}=(0-0)\hat i+(0-0)\hat j+(27-10)\hat k=17\hat k$
3. Its magnitude. $|\vec a\times\vec b|=\sqrt{0^2+0^2+17^2}=17$
4. The triangle is half the parallelogram. $\text{Area}=\frac12|\vec a\times\vec b|=\frac12(17)=\frac{17}{2}$

\text{Area}=\dfrac{17}{2}\text{ sq. units}

#### Worked example: area of a triangle from three vertices

Find the area of the triangle with vertices $A(1,1,1)$, $B(3,2,4)$ and $C(2,4,0)$, and check that $\vec n=\overrightarrow{AB}\times\overrightarrow{AC}$ is perpendicular to the plane.

1. Write two sides from the common vertex $A$ (head minus tail). $\overrightarrow{AB}=2\hat i+\hat j+3\hat k,\qquad\overrightarrow{AC}=\hat i+3\hat j-\hat k$
2. Expand the determinant for the cross product. $\overrightarrow{AB}\times\overrightarrow{AC}=\begin{vmatrix}\hat i&\hat j&\hat k\\2&1&3\\1&3&-1\end{vmatrix}=(-1-9)\hat i-(-2-3)\hat j+(6-1)\hat k=-10\hat i+5\hat j+5\hat k$
3. The area of a triangle is half the magnitude of the cross product of two sides. $\text{Area}=\tfrac12|\overrightarrow{AB}\times\overrightarrow{AC}|=\tfrac12\sqrt{100+25+25}=\tfrac12\sqrt{150}=\tfrac{5\sqrt6}{2}$
4. Check perpendicularity: both dot products must be zero. $\vec n\cdot\overrightarrow{AB}=-20+5+15=0,\qquad\vec n\cdot\overrightarrow{AC}=-10+15-5=0$
5. Common mistake: forgetting the factor $\tfrac12$. $|\vec a\times\vec b|$ is the area of the parallelogram; the triangle is half of it.

\text{Area}=\dfrac{5\sqrt6}{2}\approx6.12\text{ square units}

### Condition for two non-zero vectors to be parallel (3.6.5)

If $\vec a$ and $\vec b$ are parallel, the angle between them is $\theta=0^\circ$, so $\vec a\times\vec b=|\vec a||\vec b|\sin0^\circ\hat n=|\vec a||\vec b|(0)\hat n=\vec 0$. If they are antiparallel, $\theta=180^\circ$ and again $\vec a\times\vec b=|\vec a||\vec b|\sin180^\circ\hat n=\vec 0$.

> **Remember**
> If two non-zero vectors are parallel or antiparallel, their cross product is the zero vector. (The test is
>
> \vec a\times\vec b=\vec 0
>
> .)
>

### Distributive laws for the cross product (3.6.6)

For any three vectors $\vec a,\vec b,\vec c$: (i) $\vec a\times(\vec b+\vec c)=\vec a\times\vec b+\vec a\times\vec c$ and (ii) $(\vec a+\vec b)\times\vec c=\vec a\times\vec c+\vec b\times\vec c$.

**Proof of (i).** Let $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$, $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$, $\vec c=c_1\hat i+c_2\hat j+c_3\hat k$.

1. Add $\vec b$ and $\vec c$. $\vec b+\vec c=(b_1+c_1)\hat i+(b_2+c_2)\hat j+(b_3+c_3)\hat k$
2. Write the left side as a determinant. $\text{LHS}=\vec a\times(\vec b+\vec c)=\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1+c_1&b_2+c_2&b_3+c_3\end{vmatrix}$
3. A determinant whose third row is a sum splits into the sum of two determinants. $=\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}+\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\c_1&c_2&c_3\end{vmatrix}$
4. Each determinant is a cross product. $=\vec a\times\vec b+\vec a\times\vec c=\text{RHS}$

(ii) is proved in the same way, now splitting the second row.

### Angle between two vectors (3.6.7)

If $\theta$ is the angle between non-zero vectors $\vec a$ and $\vec b$:

1. Take the magnitude of $\vec a\times\vec b=|\vec a||\vec b|\sin\theta\,\hat n$, with $|\hat n|=1$. $|\vec a\times\vec b|=|\vec a||\vec b||\sin\theta||\hat n|$
2. Since $0\le\theta\le\pi$, $|\sin\theta|=\sin\theta$. $|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta$
3. Solve for $\sin\theta$. $\sin\theta=\frac{|\vec a\times\vec b|}{|\vec a||\vec b|}\;\Longrightarrow\;\theta=\sin^{-1}\left(\frac{|\vec a\times\vec b|}{|\vec a||\vec b|}\right)$

#### Angle between two sums (Example 18)

If $\vec a=2\hat i-\hat j+\hat k$, $\vec b=-\hat i+2\hat j-\hat k$ and $\vec c=\hat i+\hat j-3\hat k$, find the angle between the vectors $\vec a+\vec b$ and $\vec a+\vec c$.

1. Add the vectors. $\vec a+\vec b=\hat i+\hat j+0\hat k,\qquad\vec a+\vec c=3\hat i+0\hat j-2\hat k$
2. Cross product of the two sums. $(\vec a+\vec b)\times(\vec a+\vec c)=\begin{vmatrix}\hat i&\hat j&\hat k\\1&1&0\\3&0&-2\end{vmatrix}=(-2-0)\hat i-(-2-0)\hat j+(0-3)\hat k=-2\hat i+2\hat j-3\hat k$
3. The three magnitudes. $\begin{aligned}|(\vec a+\vec b)\times(\vec a+\vec c)|&=\sqrt{4+4+9}=\sqrt{17}\\ |\vec a+\vec b|&=\sqrt{1+1+0}=\sqrt2\\ |\vec a+\vec c|&=\sqrt{9+0+4}=\sqrt{13}\end{aligned}$
4. Use $\sin\theta=\dfrac{|\vec u\times\vec v|}{|\vec u||\vec v|}$. $\sin\theta=\frac{\sqrt{17}}{\sqrt2\sqrt{13}}=\sqrt{\frac{17}{26}}\;\Longrightarrow\;\theta=\sin^{-1}\sqrt{\frac{17}{26}}\approx53.96^\circ$

\theta\approx53.96^\circ

#### The sine of a difference (Example 19)

Show that $\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$. 

![Two unit vectors in the plane at angles alpha and beta from the x-axis; the angle between them is alpha minus beta.](images/unit-3-vectors-in-space-fig30.svg)

*Figure 3.29: the unit vectors \hat u=\overrightarrow{OA} and \hat v=\overrightarrow{OB} at angles \alpha and \beta with the x -axis.*


1. Take unit vectors $\hat u=\overrightarrow{OA}$ and $\hat v=\overrightarrow{OB}$ making the angles $\alpha$ and $\beta$ with the $x$-axis ($\alpha>\beta$). Then $\alpha-\beta$ is the angle between them. $\hat u=\cos\alpha\,\hat i+\sin\alpha\,\hat j,\qquad\hat v=\cos\beta\,\hat i+\sin\beta\,\hat j$
2. Compute $\hat v\times\hat u$ with a determinant (the $z$-components are $0$). $\hat v\times\hat u=\begin{vmatrix}\hat i&\hat j&\hat k\\\cos\beta&\sin\beta&0\\\cos\alpha&\sin\alpha&0\end{vmatrix}=0\hat i-0\hat j+(\sin\alpha\cos\beta-\cos\alpha\sin\beta)\hat k$
3. The magnitude of a vector along $\hat k$ is the size of its $\hat k$ component (taken positive, as $0\le\alpha-\beta\le\pi$). $|\hat v\times\hat u|=\sin\alpha\cos\beta-\cos\alpha\sin\beta\qquad(1)$
4. By the definition, with $|\hat u|=|\hat v|=1$ and the angle $\alpha-\beta$ between them. $\hat v\times\hat u=|\hat v||\hat u|\sin(\alpha-\beta)\,\hat n\;\Longrightarrow\;|\hat v\times\hat u|=\sin(\alpha-\beta)\qquad(2)$
5. Compare (1) and (2). $\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$

\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta

### Moment or torque of a given force about a given point (3.6.8)

The **moment** of a force is its turning effect about a point. It is the product of the force and $d$, where $d$ is the perpendicular distance of the point from the line of action of the force. In the figure, the force $\vec F$ acts at the point $P$ and $O$ is the point about which it turns, with $\vec r=\overrightarrow{OP}$. The perpendicular from $O$ to the line of action of $\vec F$ meets it at $A$.


![A force F at P with the position vector r from O, the line of action extended, and the perpendicular OA from O onto it.](images/unit-3-vectors-in-space-fig31.svg)

*Figure 3.30: moment of the force \vec F acting at P about the point O ; d=|\overrightarrow{OA}| is the perpendicular distance from O to the line of action of \vec F .*


1. Moment about $O$ = force times the perpendicular distance. $\text{Moment}=|\overrightarrow{OA}||\vec F|$
2. In the right-angled triangle $OAP$, $\sin\theta=\dfrac{|\overrightarrow{OA}|}{|\overrightarrow{OP}|}$, where $\theta$ is the angle between $\vec r$ and $\vec F$. $|\overrightarrow{OA}|=|\vec r|\sin\theta$
3. Substitute. $\text{Moment}=(|\vec r|\sin\theta)|\vec F|=|\vec r||\vec F|\sin\theta=|\vec r\times\vec F|$

The vector $\vec M=\vec r\times\vec F$ is called the **vector moment** of the force $\vec F$ (about $O$).

#### Moment of a force (Example 20)

Find the moment of the force $\vec F=3\hat i-2\hat j+5\hat k$ about the point $(2,1,-1)$ when it is applied at the point $(3,0,2)$.

1. Let $O=(2,1,-1)$ and $P=(3,0,2)$. The vector $\vec r=\overrightarrow{OP}$ is position of $P$ minus position of $O$. $\vec r=(3-2)\hat i+(0-1)\hat j+(2+1)\hat k=\hat i-\hat j+3\hat k$
2. The vector moment is $\vec M=\vec r\times\vec F$. $\vec M=\begin{vmatrix}\hat i&\hat j&\hat k\\1&-1&3\\3&-2&5\end{vmatrix}$
3. Expand along the first row. $=(-5+6)\hat i-(5-9)\hat j+(-2+3)\hat k=\hat i+4\hat j+\hat k$

\vec M=\hat i+4\hat j+\hat k

#### Moment on a door (Example 21)

Find the moment of the force $\vec F=7\hat i+4\hat j+2\hat k$ when it is applied at the handle of a door at the point $(2,1,4)$ about the hinge at the point $(0,0,1)$.

1. Let $O=(0,0,1)$ be the hinge and $H=(2,1,4)$ the handle. Then $\vec r=\overrightarrow{OH}$. $\vec r=(2-0)\hat i+(1-0)\hat j+(4-1)\hat k=2\hat i+\hat j+3\hat k$
2. The vector moment is $\vec M=\vec r\times\vec F$. $\vec M=\begin{vmatrix}\hat i&\hat j&\hat k\\2&1&3\\7&4&2\end{vmatrix}$
3. Expand along the first row. $=(2-12)\hat i-(4-21)\hat j+(8-7)\hat k=-10\hat i+17\hat j+\hat k$

\vec M=-10\hat i+17\hat j+\hat k

## 3.7 Scalar triple product · Often examined

### Scalar triple product of vectors (3.7.1)

The scalar (dot) product of two vectors in which one vector is already a cross product of two vectors is called a **scalar triple product**. If one vector is $\vec a$ and the other is $\vec b\times\vec c$, the scalar triple product is $\vec a\cdot(\vec b\times\vec c)$. It is also written $[\vec a\ \vec b\ \vec c]$, or simply $\vec a\cdot\vec b\times\vec c$. Its value is a number (a scalar).

> **Remember**
> Key fact.
>
> (\vec a\cdot\vec b)\times\vec c
>
> is meaningless, because
>
> \vec a\cdot\vec b
>
> is a scalar and a scalar has no cross product with
>
> \vec c
>
> . So there is no confusion in writing
>
> \vec a\cdot(\vec b\times\vec c)
>
> as
>
> \vec a\cdot\vec b\times\vec c
>
> : the cross product is always done first.
>

### Scalar triple product in the form of components (3.7.2)

### Derivation Scalar triple product as a determinant

**Aim.** Show that $\vec a\cdot(\vec b\times\vec c)=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}$.

1. Take $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$, $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$, $\vec c=c_1\hat i+c_2\hat j+c_3\hat k$ and find $\vec b\times\vec c$ first. $\vec b\times\vec c=\begin{vmatrix}\hat i&\hat j&\hat k\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}=(b_2c_3-b_3c_2)\hat i-(b_1c_3-b_3c_1)\hat j+(b_1c_2-b_2c_1)\hat k$
2. Dot with $\vec a$: multiply matching components and add. $\vec a\cdot(\vec b\times\vec c)=a_1(b_2c_3-b_3c_2)-a_2(b_1c_3-b_3c_1)+a_3(b_1c_2-b_2c_1)$
3. This is exactly the expansion of a determinant along its first row. $\vec a\cdot(\vec b\times\vec c)=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}$

Result

\vec a\cdot\vec b\times\vec c=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}

Two properties follow from the determinant.

- If any two of the vectors in the scalar triple product are the same or parallel, two rows of the determinant are the same (or proportional), so the determinant is zero: \vec a\cdot\vec b\times\vec c=0 .
- If any two vectors are interchanged, the corresponding rows of the determinant are interchanged, which changes the sign of the determinant. So the new scalar triple product is the negative of the original: \vec a\cdot\vec b\times\vec c=-\vec b\cdot\vec a\times\vec c=-\vec a\cdot\vec c\times\vec b and so on.

> **Remember**
> Key fact.
>
> When any two vectors are the same, the value of their scalar triple product is zero.
>

### Scalar triple product of $\hat i$, $\hat j$, $\hat k$ (3.7.3)

Using $\hat j\times\hat k=\hat i$, $\hat k\times\hat i=\hat j$, $\hat i\times\hat j=\hat k$ and $\hat i\cdot\hat i=\hat j\cdot\hat j=\hat k\cdot\hat k=1$:

> \hat i\cdot\hat j\times\hat k=\hat i\cdot\hat i=1,\qquad\hat j\cdot\hat k\times\hat i=\hat j\cdot\hat j=1,\qquad\hat k\cdot\hat i\times\hat j=\hat k\cdot\hat k=1
>

Thus $\hat i\cdot\hat j\times\hat k=\hat j\cdot\hat k\times\hat i=\hat k\cdot\hat i\times\hat j=1$. In the other order the cross product changes sign:

> \begin{aligned}\hat i\cdot\hat k\times\hat j&=\hat i\cdot(-\hat i)=-(\hat i\cdot\hat i)=-1\\ \hat j\cdot\hat i\times\hat k&=\hat j\cdot(-\hat j)=-1\\ \hat k\cdot\hat j\times\hat i&=\hat k\cdot(-\hat k)=-1\end{aligned}
>

Thus $\hat i\cdot\hat k\times\hat j=\hat j\cdot\hat i\times\hat k=\hat k\cdot\hat j\times\hat i=-1$. Similarly, when two of the vectors are the same the product is zero, for example $\hat i\cdot\hat j\times\hat j=\hat i\cdot\vec 0=0$ and $\hat j\cdot\hat k\times\hat k=\hat j\cdot\vec 0=0$.

### Dot and cross are interchangeable in a scalar triple product (3.7.4)

**Statement.** $\vec a\cdot\vec b\times\vec c=\vec a\times\vec b\cdot\vec c$. In words: the dot and the cross may be swapped without changing the value.

**Proof.** Let $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$, $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$, $\vec c=c_1\hat i+c_2\hat j+c_3\hat k$.

1. From 3.7.2 we already know the left side as a determinant. $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}\qquad(1)$
2. Now work out $\vec a\times\vec b$. $\vec a\times\vec b=(a_2b_3-a_3b_2)\hat i-(a_1b_3-a_3b_1)\hat j+(a_1b_2-a_2b_1)\hat k$
3. Dot with $\vec c$. $(\vec a\times\vec b)\cdot\vec c=(a_2b_3-a_3b_2)c_1-(a_1b_3-a_3b_1)c_2+(a_1b_2-a_2b_1)c_3$
4. Multiply out. $=a_2b_3c_1-a_3b_2c_1-a_1b_3c_2+a_3b_1c_2+a_1b_2c_3-a_2b_1c_3$
5. Regroup by $a_1$, $a_2$, $a_3$. $=a_1(b_2c_3-b_3c_2)-a_2(b_1c_3-b_3c_1)+a_3(b_1c_2-b_2c_1)$
6. This is the same determinant as in (1). $(\vec a\times\vec b)\cdot\vec c=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}\qquad(2)$

From (1) and (2), $\vec a\cdot\vec b\times\vec c=\vec a\times\vec b\cdot\vec c$.

#### Scalar triple product (Example 23)

If $\vec a=2\hat i-3\hat j+\hat k$, $\vec b=-3\hat i+2\hat j+3\hat k$ and $\vec c=-\hat i+\hat j-\hat k$, find $\vec a\cdot\vec b\times\vec c$.

1. Write the scalar triple product as a determinant of the components. $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}2&-3&1\\-3&2&3\\-1&1&-1\end{vmatrix}$
2. Expand along the first row. $=2\,(-2-3)+3\,(3+3)+1\,(-3+2)$
3. Evaluate. $=-10+18-1=7$

\vec a\cdot\vec b\times\vec c=7

#### Parallel vectors in a triple product (Example 24)

Let $\vec a$, $\vec b$, $\vec c$ be three vectors such that $\vec b$ is parallel to $\vec c$. Compute $\vec a\cdot\vec b\times\vec c$.

1. Write the vectors in components. $\vec b\parallel\vec c$ means $\vec b=\lambda\vec c$ for some scalar $\lambda$. $b_1\hat i+b_2\hat j+b_3\hat k=\lambda(c_1\hat i+c_2\hat j+c_3\hat k)\;\Longrightarrow\;b_1=\lambda c_1,\quad b_2=\lambda c_2,\quad b_3=\lambda c_3$
2. Put these into the determinant. The second row is $\lambda$ times the third row. $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}a_1&a_2&a_3\\\lambda c_1&\lambda c_2&\lambda c_3\\c_1&c_2&c_3\end{vmatrix}$
3. Take $\lambda$ out of the second row. Then rows $2$ and $3$ are identical, and a determinant with two identical rows is zero. $=\lambda\begin{vmatrix}a_1&a_2&a_3\\c_1&c_2&c_3\\c_1&c_2&c_3\end{vmatrix}=\lambda(0)=0$

\vec a\cdot\vec b\times\vec c=0

> **Note**
> The book numbers its worked examples here 23, 24, 25 and so on; there is no Example 22 in this unit (and no Examples 7 and 8 earlier). Nothing is missing from these notes.
>

### Volume of a parallelepiped and a tetrahedron (3.7.5)

#### Volume of a parallelepiped

A parallelepiped has three adjacent edges $\vec a$, $\vec b$, $\vec c$ meeting at the vertex $O$ (a box whose faces are parallelograms).


![Parallelepiped with three edges a, b, c from a vertex O, and the vertical height OD perpendicular to the base spanned by a and b.](images/unit-3-vectors-in-space-fig32.svg)

*Figure 3.31: parallelepiped with edges \vec a,\vec b,\vec c from O . \overrightarrow{OD} is the perpendicular height, along \vec a\times\vec b .*


### Derivation Volume of a parallelepiped

**Aim.** Show that the volume of the parallelepiped with adjacent edges $\vec a,\vec b,\vec c$ is $\vec a\cdot\vec b\times\vec c$ (in magnitude).

Assumptions.

- the edges \vec a,\vec b,\vec c are taken so that \vec a\cdot\vec b\times\vec c is positive; otherwise the volume is its numerical value |\vec a\cdot\vec b\times\vec c| (a volume is never negative)

1. Volume = area of base times perpendicular height. The base is the parallelogram on $\vec a$ and $\vec b$, with area $|\vec a\times\vec b|$ (3.6.4). $\text{Volume}=|\vec a\times\vec b|\cdot|\overrightarrow{OD}|\qquad(1)$
2. $\vec a\times\vec b$ is perpendicular to both $\vec a$ and $\vec b$, that is to the base, so the height $\overrightarrow{OD}$ is in the direction of $\vec a\times\vec b$. Therefore $|\overrightarrow{OD}|$ is the projection of $\vec c$ along $\vec a\times\vec b$, and by 3.5.12 $|\overrightarrow{OD}|=\frac{(\vec a\times\vec b)\cdot\vec c}{|\vec a\times\vec b|}=\frac{\vec a\cdot\vec b\times\vec c}{|\vec a\times\vec b|}$
3. Put this in (1). The factor $|\vec a\times\vec b|$ cancels. $\text{Volume}=|\vec a\times\vec b|\left(\frac{\vec a\cdot\vec b\times\vec c}{|\vec a\times\vec b|}\right)=\vec a\cdot\vec b\times\vec c$

Result

\text{Volume of parallelepiped}=\vec a\cdot\vec b\times\vec c

The volume of the box is the absolute value of the determinant of the three edge vectors.

#### Volume of a tetrahedron

A tetrahedron has three coterminal edges $\vec a,\vec b,\vec c$ from the vertex $O$. Its base is the triangle $OAB$ and its apex is $C$.


![Tetrahedron OABC with edges a, b, c from O and the perpendicular height OD.](images/unit-3-vectors-in-space-fig33.svg)

*Figure 3.32: tetrahedron with coterminal edges \vec a,\vec b,\vec c ; \overrightarrow{OD} is the perpendicular height from C on the base OAB .*


### Derivation Volume of a tetrahedron

**Aim.** Show that the volume of the tetrahedron with coterminal edges $\vec a,\vec b,\vec c$ is $\dfrac16\,\vec a\cdot\vec b\times\vec c$.

1. Volume of a pyramid is one third of base area times height. The base is the triangle $OAB$, half of the parallelogram on $\vec a,\vec b$. $\text{Volume}=\frac13(\text{area of }\triangle OAB)(|\overrightarrow{OD}|)=\frac13\left(\frac12|\vec a\times\vec b|\right)|\overrightarrow{OD}|=\frac16|\vec a\times\vec b||\overrightarrow{OD}|\qquad(1)$
2. As for the parallelepiped, $\overrightarrow{OD}$ lies along $\vec a\times\vec b$ and $|\overrightarrow{OD}|$ is the projection of $\vec c$ on $\vec a\times\vec b$. $|\overrightarrow{OD}|=\frac{(\vec a\times\vec b)\cdot\vec c}{|\vec a\times\vec b|}=\frac{\vec a\cdot\vec b\times\vec c}{|\vec a\times\vec b|}$
3. Put this in (1). $\text{Volume}=\frac16|\vec a\times\vec b|\,\frac{\vec a\cdot\vec b\times\vec c}{|\vec a\times\vec b|}=\frac16(\vec a\cdot\vec b\times\vec c)$

Result

\text{Volume of tetrahedron}=\dfrac16\,\vec a\cdot\vec b\times\vec c

A tetrahedron is one sixth of the parallelepiped on the same three edges.

#### Volume of a parallelepiped (Example 25)

Find the volume of a parallelepiped with adjacent sides $\vec a=\hat i-2\hat j+\hat k$, $\vec b=3\hat i-3\hat j+\hat k$ and $\vec c=-\hat i-\hat j+2\hat k$.

1. The volume is $\vec a\cdot\vec b\times\vec c$, written as a determinant. $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}1&-2&1\\3&-3&1\\-1&-1&2\end{vmatrix}$
2. Expand along the first row. $=1(-6+1)+2(6+1)+1(-3-3)$
3. Evaluate. $=-5+14-6=3$

\text{Volume}=3\text{ cubic units}

#### Volume of a tetrahedron (Example 26)

Find the volume of the tetrahedron with vertices $A(0,0,0)$, $B(1,3,-1)$, $C(2,2,1)$ and $D(1,6,5)$.

1. Take the three edges from $A$. $\vec a=\overrightarrow{AB}=\hat i+3\hat j-\hat k,\quad\vec b=\overrightarrow{AC}=2\hat i+2\hat j+\hat k,\quad\vec c=\overrightarrow{AD}=\hat i+6\hat j+5\hat k$
2. Volume $=\dfrac16\,\vec a\cdot\vec b\times\vec c$, as a determinant. $\text{Volume}=\frac16\begin{vmatrix}1&3&-1\\2&2&1\\1&6&5\end{vmatrix}$
3. Expand along the first row. $=\frac16\left[1(10-6)-3(10-1)-1(12-2)\right]=\frac16(4-27-10)=\frac{-33}{6}=-\frac{11}{2}$
4. A volume cannot be negative; the sign only shows the order of the edges, so take the numerical value. $\text{Volume}=\frac{11}{2}$

\text{Volume}=\dfrac{11}{2}\text{ cubic units}

### Coplanar vectors and condition for the coplanarity of three vectors (3.7.6)

Two or more vectors lying in the same plane are called **coplanar vectors**.

**Condition for the coplanarity of three vectors.** Let $\vec a$, $\vec b$, $\vec c$ be three coplanar vectors. $\vec a\times\vec b$ is perpendicular to both $\vec a$ and $\vec b$, that is, to their plane. Since $\vec c$ lies in the same plane, $\vec a\times\vec b$ is also perpendicular to $\vec c$, so


![A plane with three vectors a, b, c drawn in it and a x b drawn perpendicular to the plane.](images/unit-3-vectors-in-space-fig34.svg)

*Figure 3.33: three coplanar vectors lie in one plane, so \vec a\times\vec b (perpendicular to that plane) is perpendicular to \vec c as well.*


> (\vec a\times\vec b)\cdot\vec c=0\quad\Longleftrightarrow\quad\vec a\cdot\vec b\times\vec c=0
>

> **Remember**
> \vec a\cdot\vec b\times\vec c=0
>
> is the condition for three vectors to be coplanar. In components it says the determinant of the three vectors is
>
> 0
>
> .
>

#### Coplanar vectors (Example 27)

Find the value of $\lambda$ so that the vectors $\vec a=\hat i-\hat j+\hat k$, $\vec b=2\hat i+\hat j+\hat k$ and $\vec c=-\hat i+\lambda\hat j+2\hat k$ are coplanar.

1. The vectors are coplanar if $\vec a\cdot\vec b\times\vec c=0$. $\begin{vmatrix}1&-1&1\\2&1&1\\-1&\lambda&2\end{vmatrix}=0$
2. Expand along the first row. $1(2-\lambda)-(-1)(4+1)+1(2\lambda+1)=0$
3. Simplify. $2-\lambda+5+2\lambda+1=0\;\Longrightarrow\;\lambda+8=0$
4. Solve. $\lambda=-8$

\lambda=-8

#### Worked example: coplanar vectors with an unknown

Find $\lambda$ so that $\vec a=2\hat i-\hat j+\hat k$, $\vec b=\hat i+2\hat j-3\hat k$ and $\vec c=3\hat i+\lambda\hat j+5\hat k$ are coplanar.

1. Three vectors are coplanar when their scalar triple product is zero. Write the determinant of their components. $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}2&-1&1\\1&2&-3\\3&\lambda&5\end{vmatrix}=0$
2. Expand along the first row. $2(10+3\lambda)-(-1)(5+9)+1(\lambda-6)=0$
3. Simplify and solve. $20+6\lambda+14+\lambda-6=0\;\Longrightarrow\;7\lambda+28=0\;\Longrightarrow\;\lambda=-4$
4. Check: for $\lambda=-4$, $\vec c=2\vec a-\vec b$, since $2(2,-1,1)-(1,2,-3)=(3,-4,5)$. So $\vec c$ lies in the plane of $\vec a$ and $\vec b$.

\lambda=-4

> **Note**
> The book's working uses the third component of
>
> \vec c
>
> as
>
> 8
>
> (it writes the last row as
>
> -1,\ \lambda,\ 8
>
> ) although the question gives
>
> \vec c=-\hat i+\lambda\hat j+2\hat k
>
> . With
>
> 8
>
> the book's working gives
>
> \lambda=-26
>
> . Above, the vector is used exactly as the question states it, giving
>
> \lambda=-8
>
> .
>

## 3.8 Application of vectors in real world

Vectors can be used by air-traffic controllers when tracking planes, by meteorologists when describing wind conditions, and by computer programmers when they are designing virtual worlds. This section presents some applications of vectors that are commonly used in the study of physics: work, torque and magnetic force.

### Projectile motion (3.8.1)

A projectile (a stone) thrown with an initial speed $u$ at an angle $\phi$ with the horizontal has a vertical component $u\sin\phi-gt$ and a horizontal component $u\cos\phi$ of its velocity. This is the resolution of a vector into components.


![Velocity vector u at angle phi to the horizontal with its horizontal and vertical components.](images/unit-3-vectors-in-space-fig35.svg)

*Figure 3.34: the launch velocity u resolved into the horizontal component u\cos\phi and the vertical component u\sin\phi (which becomes u\sin\phi-gt after time t ).*


### Sharpening a wooden pencil with a blade (3.8.2)

We cut the pencil at an angle. The component of the force in the direction perpendicular to the pencil cuts the pencil. The component of the force in the direction parallel to the pencil removes the thin wooden part.

### Earth's magnetic field (3.8.3)

Earth's magnetic field has two components, $B$ and $H$, which are perpendicular to Earth's surface and parallel to the surface.

#### Pendulum

The tension in the string has two components: one balances the weight and the other gives the centripetal force.

### Digital graphics, programming and GPS (3.8.4)

- **Digital graphics** — Vector art is digital graphics made with mathematical formulas to construct shapes and lines. Vector images keep their quality at any size, which makes vector file formats flexible, resilient and always sharp. Vector artwork is produced with vector design software such as Linearity Curve (formerly Vectornator), Adobe Illustrator and Sketch. These editors generate simple shapes between points instead of pixels.
- **Programming** — A vector in programming is a type of array that is one-dimensional. Vectors are a logical element in programming languages used for storing a sequence of data elements of the same basic type. The members of a vector are called components.
- **GPS unit** — When you use a GPS unit to get from point $A$ to point $B$, it gives you a distance (magnitude) and a direction. A vector is therefore a directed quantity: a number with a direction.

#### Aeroplane and wind (Example 28)

An aeroplane is flying with an airspeed of $475\ \mathrm{km\,h^{-1}}$ on a heading of $70^\circ$. If an $80\ \mathrm{km\,h^{-1}}$ wind is blowing from a true heading of $120^\circ$, determine the velocity and direction of the plane relative to the ground. 

![Vector triangle from O: the plane's velocity P at 20 degrees above east, then the wind vector A, and the resultant OB to the ground.](images/unit-3-vectors-in-space-fig36.svg)

*Figure 3.35: the plane's velocity \vec P relative to the air, the wind \vec A , and the ground velocity \overrightarrow{OB}=\vec P+\vec A (not to scale).*


1. Headings are measured clockwise from north, so a heading of $70^\circ$ is $90^\circ-70^\circ=20^\circ$ above the east ($x$) axis. The plane's velocity relative to the air is $\vec P$, of magnitude $475$. $\vec P=475\cos20^\circ\,\hat i+475\sin20^\circ\,\hat j$
2. A wind blowing from the heading $120^\circ$ blows towards $300^\circ$, which is $150^\circ$ measured anticlockwise from the east axis. Its velocity $\vec A$ has magnitude $80$. $\vec A=80\cos150^\circ\,\hat i+80\sin150^\circ\,\hat j$
3. Evaluate the components. $\vec P=446.35\,\hat i+162.46\,\hat j,\qquad\vec A=-69.28\,\hat i+40\,\hat j$
4. The velocity relative to the ground is the vector sum. $\overrightarrow{OB}=\vec P+\vec A=377.07\,\hat i+202.46\,\hat j$
5. The direction is the angle above the east axis. $\theta=\tan^{-1}\left(\frac yx\right)=\tan^{-1}(0.536)=28.23^\circ$
6. The ground speed is the magnitude. $|\overrightarrow{OB}|=\sqrt{377.07^2+202.46^2}=428\ \mathrm{km\,h^{-1}}$

\text{speed}\approx428\ \mathrm{km\,h^{-1}},\quad\text{direction }28.23^\circ\text{ above the east axis}

## Formula sheet

**Unit vector**

$$ \hat a=\dfrac{\vec a}{|\vec a|},\qquad\vec a=|\vec a|\,\hat a $$
$\hat a$: unit vector in the direction of the non-zero vector $\vec a$

**Parallel vectors**

$$ \vec a=\lambda\vec b\;\Longleftrightarrow\;\dfrac{x_1}{x_2}=\dfrac{y_1}{y_2}=\dfrac{z_1}{z_2}=\lambda $$
$\lambda$: non-zero scalar; $\lambda>0$ same direction, $\lambda<0$ opposite

**Internal division of a segment**

$$ \vec r=\dfrac{m\vec b+n\vec a}{m+n} $$
$\vec a,\vec b$: position vectors of $A,B$; $P$ divides $AB$ internally in the ratio $m:n$

**Midpoint of a segment**

$$ \vec r=\dfrac{\vec a+\vec b}{2} $$
Position vector of the midpoint of $AB$ (the case $m=n$)

**External division of a segment**

$$ \vec r=\dfrac{n\vec a-m\vec b}{n-m} $$
$P$ divides $AB$ externally in the ratio $m:n$

**Position vector in space**

$$ \overrightarrow{OP}=x\hat i+y\hat j+z\hat k $$
$x,y,z$: components of the vector along the three axes; $P=(x,y,z)$

**Magnitude of a vector**

$$ |\vec r|=\sqrt{x^2+y^2+z^2} $$
$\vec r=x\hat i+y\hat j+z\hat k$

**Sum and difference of vectors**

$$ \vec r_1\pm\vec r_2=(x_1\pm x_2)\hat i+(y_1\pm y_2)\hat j+(z_1\pm z_2)\hat k $$
Add or subtract matching components

**Distance formula in space**

$$ |\overrightarrow{PQ}|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2} $$
Distance between $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$

**Dot product**

$$ \vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=a_1b_1+a_2b_2+a_3b_3 $$
$\theta$: angle between $\vec a$ and $\vec b$, $0^\circ\le\theta\le180^\circ$; the result is a scalar

**Orthogonality**

$$ \vec a\perp\vec b\;\Longleftrightarrow\;\vec a\cdot\vec b=0\;\Longleftrightarrow\;a_1b_1+a_2b_2+a_3b_3=0 $$
For non-zero vectors

**Magnitude from the dot product**

$$ |\vec a|=\sqrt{\vec a\cdot\vec a} $$
Since $\vec a\cdot\vec a=|\vec a|^2$

**Direction cosines**

$$ \cos\alpha=\dfrac{x}{|\vec r|},\quad\cos\beta=\dfrac{y}{|\vec r|},\quad\cos\gamma=\dfrac{z}{|\vec r|} $$
$\alpha,\beta,\gamma$: direction angles with the $x$-, $y$-, $z$-axes; also written $l,m,n$

**Sum of squares of direction cosines**

$$ \cos^2\alpha+\cos^2\beta+\cos^2\gamma=1 $$
Equivalently $\sin^2\alpha+\sin^2\beta+\sin^2\gamma=2$

**Direction cosines from direction ratios**

$$ \cos\alpha=\pm\dfrac{a}{\sqrt{a^2+b^2+c^2}},\ \cos\beta=\pm\dfrac{b}{\sqrt{a^2+b^2+c^2}},\ \cos\gamma=\pm\dfrac{c}{\sqrt{a^2+b^2+c^2}} $$
$a,b,c$: direction ratios (proportional to the direction cosines)

**Angle between two vectors (dot)**

$$ \theta=\cos^{-1}\left(\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}\right) $$
$0^\circ\le\theta\le180^\circ$

**Projection of one vector on another**

$$ \text{proj. of }\vec b\text{ along }\vec a=\dfrac{\vec a\cdot\vec b}{|\vec a|}=\vec b\cdot\hat a $$
Scalar projection

**Work done by a constant force**

$$ W=\vec F\cdot\vec S=|\vec F||\vec S|\cos\theta $$
$\vec F$: force, $\vec S$: displacement, $\theta$: angle between them

**Cross product**

$$ \vec a\times\vec b=|\vec a||\vec b|\sin\theta\,\hat n=\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix} $$
$\hat n$: unit vector perpendicular to both (right-hand rule); $\vec b\times\vec a=-\vec a\times\vec b$

**Cross products of unit vectors**

$$ \hat i\times\hat j=\hat k,\ \hat j\times\hat k=\hat i,\ \hat k\times\hat i=\hat j,\quad\hat i\times\hat i=\hat j\times\hat j=\hat k\times\hat k=\vec 0 $$
Reversing the order changes the sign

**Area of a parallelogram**

$$ \text{Area}=|\vec a\times\vec b| $$
$\vec a,\vec b$: adjacent sides

**Area of a triangle**

$$ \text{Area}=\dfrac12|\vec a\times\vec b| $$
$\vec a,\vec b$: two sides from one vertex

**Parallel test (cross)**

$$ \vec a\parallel\vec b\;\Longrightarrow\;\vec a\times\vec b=\vec 0 $$
True for parallel and antiparallel non-zero vectors

**Angle between two vectors (cross)**

$$ \theta=\sin^{-1}\left(\dfrac{|\vec a\times\vec b|}{|\vec a||\vec b|}\right) $$
$0\le\theta\le\pi$

**Moment of a force**

$$ \vec M=\vec r\times\vec F,\qquad|\vec M|=|\vec r||\vec F|\sin\theta $$
$\vec r$: from the point of turning to the point where the force acts

**Scalar triple product**

$$ \vec a\cdot\vec b\times\vec c=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}=\vec a\times\vec b\cdot\vec c $$
Also written $[\vec a\ \vec b\ \vec c]$; swapping two vectors changes the sign

**Volume of a parallelepiped**

$$ V=|\vec a\cdot\vec b\times\vec c| $$
$\vec a,\vec b,\vec c$: adjacent edges

**Volume of a tetrahedron**

$$ V=\dfrac16|\vec a\cdot\vec b\times\vec c| $$
$\vec a,\vec b,\vec c$: coterminal edges

**Coplanar vectors**

$$ \vec a\cdot\vec b\times\vec c=0 $$
Condition for three vectors to lie in one plane

## Key terms

- **Scalar** — A physical quantity completely specified by its magnitude only, such as mass, time, distance or volume.
- **Vector** — A physical quantity completely specified by its magnitude and direction, such as weight, displacement, velocity or acceleration.
- **Magnitude of a vector** — The length (norm) of the vector, written $|\vec a|$.
- **Equal vectors** — Vectors with the same magnitude and direction (in space: the same corresponding components).
- **Negative of a vector** — The vector with the same magnitude and opposite direction, $-\vec a$.
- **Zero (null) vector** — The vector of zero length, $\vec 0=0\hat i+0\hat j+0\hat k$; it has no direction.
- **Unit vector** — A vector of magnitude $1$; the unit vector of $\vec a$ is $\hat a=\vec a/|\vec a|$.
- **Parallel vectors** — Non-zero vectors with $\vec a=\lambda\vec b$; antiparallel when $\lambda<0$.
- **Position vector** — The vector $\overrightarrow{OP}$ from the origin to the point $P$.
- **Triangle law (head to tail rule)** — The sum $\vec a+\vec b$ is the vector from the tail of $\vec a$ to the head of $\vec b$ when $\vec b$ is drawn from the head of $\vec a$.
- **Parallelogram law** — The diagonal of the parallelogram on $\vec a$ and $\vec b$ is $\vec a+\vec b$.
- **Polygon law** — The closing side of a polygon of head-to-tail vectors is their sum.
- **Rectangular (Cartesian) coordinate system** — Three mutually perpendicular axes meeting at the origin; space is $\mathbb R^3=\{(x,y,z)\}$.
- **Components of a vector** — The numbers $x,y,z$ in $\vec r=x\hat i+y\hat j+z\hat k$.
- **Dot (scalar) product** — $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta$, a scalar.
- **Orthogonal vectors** — Perpendicular vectors; their dot product is zero.
- **Projection of a vector** — The length $\dfrac{\vec a\cdot\vec b}{|\vec a|}$ of the component of $\vec b$ along $\vec a$.
- **Direction angles** — The angles $\alpha,\beta,\gamma$ a vector makes with the positive $x$-, $y$-, $z$-axes.
- **Direction cosines** — $\cos\alpha,\cos\beta,\cos\gamma$, also written $l,m,n$; their squares add to $1$.
- **Direction ratios** — Numbers proportional to the direction cosines; also called direction numbers or components.
- **Cross (vector) product** — $\vec a\times\vec b=|\vec a||\vec b|\sin\theta\,\hat n$, a vector perpendicular to both $\vec a$ and $\vec b$.
- **Anti-commutative** — $\vec a\times\vec b=-\vec b\times\vec a$: the cross product changes sign when the order is reversed.
- **Moment (torque) of a force** — The turning effect of a force about a point; the vector moment is $\vec M=\vec r\times\vec F$.
- **Scalar triple product** — $\vec a\cdot\vec b\times\vec c=[\vec a\ \vec b\ \vec c]$, the dot product of $\vec a$ with $\vec b\times\vec c$.
- **Parallelepiped** — A solid with six parallelogram faces; its volume is $|\vec a\cdot\vec b\times\vec c|$.
- **Tetrahedron** — A solid with four triangular faces; its volume is $\frac16|\vec a\cdot\vec b\times\vec c|$.
- **Coplanar vectors** — Vectors lying in the same plane; three are coplanar when $\vec a\cdot\vec b\times\vec c=0$.

## Exercise 3.1p. 86–88

Component form of vectors, parallel and collinear vectors, magnitude and unit vectors, the section formula and vector proofs of geometry theorems. A vector $\overrightarrow{AB}$ is the position vector of $B$ minus that of $A$; parallel vectors have proportional components.

### Q1

In the following find the required vector in its component form. Given that $P=(3,-1)$; $Q=(-4,-6)$; $R=(1,4)$ and $S=(2,5)$.

**Solution**

**Method.** In the plane a vector is $x\hat{i}+y\hat{j}$. The vector $\overrightarrow{AB}$ is found as (coordinates of $B$) minus (coordinates of $A$): head minus tail. Scalar multiples and sums are then done component by component.

![The four points. $\overrightarrow{PQ}$ runs from $P$ to $Q$, so its components are (coordinates of $Q$) minus (coordinates of $P$); the same holds for $\overrightarrow{RS}$.](../../images-shared/chart/d1a2fd5af61520c1.png)

*The four points. $\overrightarrow{PQ}$ runs from $P$ to $Q$, so its components are (coordinates of $Q$) minus (coordinates of $P$); the same holds for $\overrightarrow{RS}$.*

**(i) $\overrightarrow{PQ}$**

1. For two points, the vector from the first to the second is the position vector of the second minus the position vector of the first (the book proves $\overrightarrow{PQ}=\overrightarrow{OQ}-\overrightarrow{OP}$ in the distance formula). Write the points as position vectors. $\overrightarrow{OP}=3\hat{i}-\hat{j},\quad \overrightarrow{OQ}=-4\hat{i}-6\hat{j}$
2. Subtract, component by component. $\overrightarrow{PQ}=(-4-3)\hat{i}+(-6-(-1))\hat{j}=-7\hat{i}-5\hat{j}$

-7\hat{i}-5\hat{j}

**(ii) $3\overrightarrow{PQ}-\overrightarrow{RS}$**

1. Find $\overrightarrow{RS}$ as head minus tail, with $R=(1,4)$ and $S=(2,5)$. $\overrightarrow{RS}=(2-1)\hat{i}+(5-4)\hat{j}=\hat{i}+\hat{j}$
2. Use $\overrightarrow{PQ}=-7\hat{i}-5\hat{j}$ from part (i) and multiply by the scalar 3 (each component is multiplied). $3\overrightarrow{PQ}=-21\hat{i}-15\hat{j}$
3. Subtract the components of $\overrightarrow{RS}$. $3\overrightarrow{PQ}-\overrightarrow{RS}=(-21-1)\hat{i}+(-15-1)\hat{j}=-22\hat{i}-16\hat{j}$

-22\hat{i}-16\hat{j}

**(iii) $2\overrightarrow{PR}+3\overrightarrow{PS}$**

1. Find the two vectors, head minus tail. $\begin{aligned}\overrightarrow{PR}&=(1-3)\hat{i}+(4+1)\hat{j}=-2\hat{i}+5\hat{j}\\ \overrightarrow{PS}&=(2-3)\hat{i}+(5+1)\hat{j}=-\hat{i}+6\hat{j}\end{aligned}$
2. Multiply each by its scalar. $2\overrightarrow{PR}=-4\hat{i}+10\hat{j},\qquad 3\overrightarrow{PS}=-3\hat{i}+18\hat{j}$
3. Add the components. $2\overrightarrow{PR}+3\overrightarrow{PS}=(-4-3)\hat{i}+(10+18)\hat{j}=-7\hat{i}+28\hat{j}$

-7\hat{i}+28\hat{j}

**(iv) $\dfrac12\overrightarrow{PQ}+\dfrac52\overrightarrow{PR}-\dfrac32\overrightarrow{QS}$**

1. We already have $\overrightarrow{PQ}$ and $\overrightarrow{PR}$. Find $\overrightarrow{QS}$ with $Q=(-4,-6)$ and $S=(2,5)$. $\overrightarrow{QS}=(2+4)\hat{i}+(5+6)\hat{j}=6\hat{i}+11\hat{j}$
2. Multiply each vector by its fraction. $\tfrac12\overrightarrow{PQ}=-\tfrac72\hat{i}-\tfrac52\hat{j},\quad \tfrac52\overrightarrow{PR}=-5\hat{i}+\tfrac{25}{2}\hat{j},\quad \tfrac32\overrightarrow{QS}=9\hat{i}+\tfrac{33}{2}\hat{j}$
3. Add the first two and subtract the third, collecting the $\hat{i}$ and $\hat{j}$ components separately. $\left(-\tfrac72-5-9\right)\hat{i}+\left(-\tfrac52+\tfrac{25}{2}-\tfrac{33}{2}\right)\hat{j}=-\tfrac{35}{2}\hat{i}-\tfrac{13}{2}\hat{j}$

-\tfrac{35}{2}\hat{i}-\tfrac{13}{2}\hat{j}

**(v) $3^2\overrightarrow{PS}-4^2\overrightarrow{SP}+\overrightarrow{QP}$**

1. Reversing a vector changes every sign, so $\overrightarrow{SP}=-\overrightarrow{PS}$ and $\overrightarrow{QP}=-\overrightarrow{PQ}$. Use $\overrightarrow{PS}=-\hat{i}+6\hat{j}$ and $\overrightarrow{PQ}=-7\hat{i}-5\hat{j}$. $\overrightarrow{SP}=\hat{i}-6\hat{j},\qquad \overrightarrow{QP}=7\hat{i}+5\hat{j}$
2. Evaluate the powers $3^2=9$ and $4^2=16$ and multiply. $9\overrightarrow{PS}=-9\hat{i}+54\hat{j},\qquad 16\overrightarrow{SP}=16\hat{i}-96\hat{j}$
3. Combine, remembering the minus sign before $16\overrightarrow{SP}$. $(-9-16+7)\hat{i}+(54+96+5)\hat{j}=-18\hat{i}+155\hat{j}$

-18\hat{i}+155\hat{j}

**Book answer.** (i) $-7\hat{i}-5\hat{j}$; (ii) $-22\hat{i}-16\hat{j}$; (iii) $-7\hat{i}+28\hat{j}$; (iv) $-\tfrac{35}{2}\hat{i}-\tfrac{13}{2}\hat{j}$; (v) $-18\hat{i}+155\hat{j}$

### Q2

Show that:

**Solution**

**(i) the points $A(1,0)$; $B(6,0)$ and $C(0,0)$ are collinear.**

1. Three points are collinear when two of the vectors joining them are parallel, because they then lie on one line through the shared point. Find $\overrightarrow{AB}$ and $\overrightarrow{AC}$ (head minus tail). $\overrightarrow{AB}=(6-1)\hat{i}+(0-0)\hat{j}=5\hat{i},\qquad \overrightarrow{AC}=(0-1)\hat{i}+(0-0)\hat{j}=-\hat{i}$
2. Two vectors are parallel when one is a scalar multiple of the other (book, 3.1.2 vi). $\overrightarrow{AB}=-5\,\overrightarrow{AC}$
3. $\overrightarrow{AB}$ and $\overrightarrow{AC}$ are parallel and both start at $A$, so $A$, $B$, $C$ lie on one straight line. (This line is the $x$-axis.)

\overrightarrow{AB}=-5\,\overrightarrow{AC}\ \Rightarrow\ A,B,C\ \text{are collinear}

**(ii) if $\vec a$ and $\vec b$ are the position vectors of points $(2,-7)$ and $\left(\dfrac m2,11\right)$, find the value of $m$ for which $\vec a$ and $\vec b$ are collinear.**

1. Write the position vectors. $\vec a=2\hat{i}-7\hat{j},\qquad \vec b=\tfrac m2\hat{i}+11\hat{j}$
2. Both vectors start at the origin $O$, so they are collinear exactly when they are parallel: corresponding components are in the same ratio (book, 3.2.6 vi). $\dfrac{2}{m/2}=\dfrac{-7}{11}$
3. Simplify the left side and cross-multiply. $\dfrac4m=\dfrac{-7}{11}\;\Rightarrow\;-7m=44$
4. Solve for $m$. $m=-\dfrac{44}{7}$
5. Check: with $m=-\tfrac{44}{7}$ we get $\vec b=-\tfrac{22}{7}\hat{i}+11\hat{j}$, and $-\tfrac{11}{7}\vec a=-\tfrac{22}{7}\hat{i}+11\hat{j}=\vec b$, so $\vec b$ is a scalar multiple of $\vec a$.

m=-\dfrac{44}{7}

**Note.** The printed $x$-coordinate of $A$ in part (i) is not clearly printed (it looks like a 1 with a small mark under it). All three points have $y$-coordinate 0, so they lie on the $x$-axis and are collinear whatever the $x$-coordinate of $A$ is; the working above uses 1. The book gives no answer for question 2.

### Q3

If $\vec u=\langle-1,1\rangle$; $\vec v=\langle0,1\rangle$ and $\vec w=\langle3,4\rangle$ then

**Solution**

The notation $\langle x,y\rangle$ means $x\hat{i}+y\hat{j}$ and $\langle x,y,z\rangle$ means $x\hat{i}+y\hat{j}+z\hat{k}$. Vectors are added, subtracted and multiplied by scalars component by component.

**(i) Find $\vec x$ that satisfies $\vec u-2\vec x=\vec x-\vec w+3\vec v$.**

1. Treat $\vec x$ as the unknown in an equation. Collect the terms with $\vec x$ on one side by adding $2\vec x$ and adding $\vec w$ to both sides. $\vec u+\vec w-3\vec v=3\vec x$
2. Substitute $\vec u=\langle-1,1\rangle$, $\vec v=\langle0,1\rangle$, $\vec w=\langle3,4\rangle$ and combine the components. $\vec u+\vec w-3\vec v=\langle -1+3-0,\ 1+4-3\rangle=\langle2,2\rangle$
3. Divide by 3. $\vec x=\left\langle\tfrac23,\tfrac23\right\rangle=\tfrac23\hat{i}+\tfrac23\hat{j}$
4. Check: $\vec u-2\vec x=\langle-1-\tfrac43,1-\tfrac43\rangle=\langle-\tfrac73,-\tfrac13\rangle$ and $\vec x-\vec w+3\vec v=\langle\tfrac23-3,\tfrac23-4+3\rangle=\langle-\tfrac73,-\tfrac13\rangle$. They agree.

\vec x=\tfrac23\hat{i}+\tfrac23\hat{j}

**(ii) Find $\vec u$ and $\vec v$ if $\vec u+\vec v=\langle2,-3\rangle$; $3\vec u+2\vec v=\langle-1,2\rangle$.**

1. The two equations are a pair of simultaneous equations in the unknown vectors. Here $\vec u,\vec v$ are new unknowns (they are not the vectors given at the start of the question). Multiply the first equation by 2 so that the $\vec v$ terms match. $2\vec u+2\vec v=\langle4,-6\rangle$
2. Subtract this from the second equation to eliminate $\vec v$. $(3\vec u+2\vec v)-(2\vec u+2\vec v)=\langle-1-4,\ 2+6\rangle\;\Rightarrow\;\vec u=\langle-5,8\rangle$
3. Put $\vec u$ in the first equation to find $\vec v$. $\vec v=\langle2,-3\rangle-\langle-5,8\rangle=\langle7,-11\rangle$
4. Check in the second equation. $3\vec u+2\vec v=\langle-15+14,\ 24-22\rangle=\langle-1,2\rangle$

\vec u=-5\hat{i}+8\hat{j},\quad \vec v=7\hat{i}-11\hat{j}

**(iii) Find initial point of $\vec v=\langle-3,1,2\rangle$ if its terminal point is $(5,0,1)$.**

1. For a vector, (components) = (terminal point) $-$ (initial point). So the initial point is the terminal point minus the components. $\text{initial}=\text{terminal}-\vec v$
2. Subtract coordinate by coordinate. $(5-(-3),\ 0-1,\ 1-2)=(8,-1,-1)$
3. Check: from $(8,-1,-1)$ to $(5,0,1)$ the change is $(5-8,\ 0+1,\ 1+1)=(-3,1,2)=\vec v$.

(8,-1,-1)\ \text{i.e. the position vector }8\hat{i}-\hat{j}-\hat{k}

**Book answer.** (i) $\tfrac23\hat{i}+\tfrac23\hat{j}$; (ii) $\vec u=-5\hat{i}+8\hat{j}$, $\vec v=7\hat{i}-11\hat{j}$; (iii) $8\hat{i}-\hat{j}-\hat{k}$

### Q4

**Solution**

**(i) Find the value of $m$ for which the vector $\vec a=3\hat{i}+4\hat{j}-9\hat{k}$ is parallel to $\vec b=\hat{i}+m\hat{j}-3\hat{k}$.**

1. Two vectors are parallel when $\vec a=\lambda\vec b$, that is, their components are in the same ratio (book, 3.2.6 vi). $\dfrac{3}{1}=\dfrac{4}{m}=\dfrac{-9}{-3}$
2. Two of the ratios are known: $\dfrac31=3$ and $\dfrac{-9}{-3}=3$, so $\lambda=3$. Both agree, which confirms the vectors can be parallel. $\lambda=3$
3. Equate the middle ratio to 3 and solve. $\dfrac4m=3\;\Rightarrow\;m=\dfrac43$
4. Check: $3\vec b=3\hat{i}+4\hat{j}-9\hat{k}=\vec a$.

m=\dfrac43

**(ii) Find the value of $\lambda$ for which the points $P$, $Q$ and $R$ are collinear. Given that $\hat{i}+2\hat{j}+3\hat{k},\ -2\hat{i}+2\hat{j}+6\hat{k}$ and $\lambda\hat{i}-\lambda\hat{k}$ are the position vectors of points $P$, $Q$ and $R$ respectively.**

1. The points are $P(1,2,3)$, $Q(-2,2,6)$ and $R(\lambda,0,-\lambda)$. They are collinear only if $\overrightarrow{PQ}$ and $\overrightarrow{PR}$ are parallel. Find both (head minus tail). $\overrightarrow{PQ}=-3\hat{i}+0\hat{j}+3\hat{k},\qquad \overrightarrow{PR}=(\lambda-1)\hat{i}-2\hat{j}-(\lambda+3)\hat{k}$
2. Parallel means $\overrightarrow{PR}=t\,\overrightarrow{PQ}$ for some scalar $t$. Compare the $\hat{j}$ components. $-2=t\cdot0=0$
3. This is impossible for every $t$, whatever $\lambda$ is. The $\hat{j}$ component of $\overrightarrow{PQ}$ is 0, so $P$ and $Q$ both lie in the plane $y=2$ and so does the whole line $PQ$, but $R$ has $y=0$ for every $\lambda$.
4. Conclusion: no value of $\lambda$ makes $P$, $Q$, $R$ collinear.

Cross-check with the other test: $\overrightarrow{PQ}$ and $\overrightarrow{PR}$ are parallel only if the ratios $\dfrac{-3}{\lambda-1}=\dfrac{0}{-2}=\dfrac{3}{-(\lambda+3)}$ are equal. The middle ratio is $0$, so we would need $-3=0$, which is false.

\text{no real value of }\lambda\text{ exists}

**Book answer.** (i) $m=\tfrac43$; (ii) the key only repeats the three position vectors and gives no value of $\lambda$.

**Note.** Part (ii) as printed has no solution: $P$ and $Q$ both have $y=2$, while $R=(\lambda,0,-\lambda)$ has $y=0$ for every $\lambda$. The book key gives no value either, so one of the printed position vectors is probably a misprint. The method (set $\overrightarrow{PR}=t\,\overrightarrow{PQ}$ and compare components) is what the exam expects.

### Q5

**Solution**

**(i) If $\vec a=\hat{i}-2\hat{j}+\hat{k};\ \vec b=\hat{i}-\hat{j}-\hat{k}$ and $\vec c=2\hat{i}+\hat{k}$ then find a unit vector in the direction of $2\vec a-3\vec b+\vec c$.**

1. First find the vector $\vec r=2\vec a-3\vec b+\vec c$. Multiply $\vec a$ and $\vec b$ by their scalars. $2\vec a=2\hat{i}-4\hat{j}+2\hat{k},\qquad 3\vec b=3\hat{i}-3\hat{j}-3\hat{k}$
2. Combine the components of $2\vec a-3\vec b+\vec c$. $\vec r=(2-3+2)\hat{i}+(-4+3+0)\hat{j}+(2+3+1)\hat{k}=\hat{i}-\hat{j}+6\hat{k}$
3. Find the magnitude, using $|\vec r|=\sqrt{x^2+y^2+z^2}$. $|\vec r|=\sqrt{1^2+(-1)^2+6^2}=\sqrt{38}$
4. A unit vector in the direction of $\vec r$ is $\hat r=\dfrac{\vec r}{|\vec r|}$ (normalising). $\hat r=\dfrac{\hat{i}-\hat{j}+6\hat{k}}{\sqrt{38}}=\dfrac{1}{\sqrt{38}}\hat{i}-\dfrac{1}{\sqrt{38}}\hat{j}+\dfrac{6}{\sqrt{38}}\hat{k}$

\hat r=\dfrac{1}{\sqrt{38}}\hat{i}-\dfrac{1}{\sqrt{38}}\hat{j}+\dfrac{6}{\sqrt{38}}\hat{k}

**(ii) Use vectors to find the length of diagonals of a parallelogram having adjacent sides $\hat{i}+\hat{j}$ and $\hat{i}-2\hat{j}$.**

1. Let the adjacent sides be $\vec u=\hat{i}+\hat{j}$ and $\vec v=\hat{i}-2\hat{j}$. By the parallelogram law, one diagonal is $\vec u+\vec v$. The other joins the ends of the two sides, so it is $\vec u-\vec v$.
2. First diagonal. $\vec u+\vec v=(1+1)\hat{i}+(1-2)\hat{j}=2\hat{i}-\hat{j},\qquad |\vec u+\vec v|=\sqrt{2^2+(-1)^2}=\sqrt5$
3. Second diagonal. $\vec u-\vec v=(1-1)\hat{i}+(1+2)\hat{j}=3\hat{j},\qquad |\vec u-\vec v|=\sqrt{0^2+3^2}=3$

![The parallelogram on $\vec u=\hat{i}+\hat{j}$ and $\vec v=\hat{i}-2\hat{j}$. One diagonal is $\vec u+\vec v$ (from the origin to $(2,-1)$), the other is $\vec u-\vec v$ (from $(1,-2)$ to $(1,1)$).](../../images-shared/chart/120f82ed0e2a43ef.png)

*The parallelogram on $\vec u=\hat{i}+\hat{j}$ and $\vec v=\hat{i}-2\hat{j}$. One diagonal is $\vec u+\vec v$ (from the origin to $(2,-1)$), the other is $\vec u-\vec v$ (from $(1,-2)$ to $(1,1)$).*

\text{diagonals: }\sqrt5\ \text{and}\ 3

**Book answer.** (i) $\dfrac{1}{\sqrt{38}}\hat{i}-\dfrac{1}{\sqrt{38}}\hat{j}+\dfrac{6}{\sqrt{38}}\hat{k}$; (ii) $\sqrt5$ ; 3

### Q6

**Solution**

**(i) Show that the points with position vectors $\hat{i}-\hat{j},\ 4\hat{i}-3\hat{j}+\hat{k}$ and $2\hat{i}-4\hat{j}+5\hat{k}$ are the vertices of a right-angled triangle.**

1. Name the points $A(1,-1,0)$, $B(4,-3,1)$ and $C(2,-4,5)$. Find the three side vectors (head minus tail). $\overrightarrow{AB}=3\hat{i}-2\hat{j}+\hat{k},\quad \overrightarrow{BC}=-2\hat{i}-\hat{j}+4\hat{k},\quad \overrightarrow{AC}=\hat{i}-3\hat{j}+5\hat{k}$
2. Find the squares of the lengths, using $|\vec r|^2=x^2+y^2+z^2$. $\begin{aligned}|\overrightarrow{AB}|^2&=9+4+1=14\\ |\overrightarrow{BC}|^2&=4+1+16=21\\ |\overrightarrow{AC}|^2&=1+9+25=35\end{aligned}$
3. The longest side is $AC$. Add the squares of the other two sides. $|\overrightarrow{AB}|^2+|\overrightarrow{BC}|^2=14+21=35=|\overrightarrow{AC}|^2$
4. By the converse of Pythagoras' theorem, the angle opposite the longest side $AC$, which is the angle at $B$, is a right angle.

|AB|^2+|BC|^2=|AC|^2\ \Rightarrow\ \angle B=90^\circ

**(ii) Show that the triangle with $2\hat{i}+3\hat{j}+\sqrt3\hat{k},\ \sqrt{10}\hat{i}-\hat{j}+\sqrt5\hat{k}$ and $-3\hat{i}+\sqrt3\hat{j}+2\hat{k}$ are the vertices of an equilateral triangle.**

1. Name the points $P(2,3,\sqrt3)$, $Q(\sqrt{10},-1,\sqrt5)$ and $R(-3,\sqrt3,2)$. An equilateral triangle needs $|PQ|=|QR|=|PR|$, so find the three side vectors. $\overrightarrow{PQ}=(\sqrt{10}-2)\hat{i}-4\hat{j}+(\sqrt5-\sqrt3)\hat{k}$
2. The other two sides. $\begin{aligned}\overrightarrow{QR}&=(-3-\sqrt{10})\hat{i}+(\sqrt3+1)\hat{j}+(2-\sqrt5)\hat{k}\\ \overrightarrow{PR}&=-5\hat{i}+(\sqrt3-3)\hat{j}+(2-\sqrt3)\hat{k}\end{aligned}$
3. Square the lengths and expand each bracket. $|PQ|^2=(14-4\sqrt{10})+16+(8-2\sqrt{15})=38-4\sqrt{10}-2\sqrt{15}\approx17.60$
4. Similarly for the other two sides. $\begin{aligned}|QR|^2&=(19+6\sqrt{10})+(4+2\sqrt3)+(9-4\sqrt5)\\&=32+6\sqrt{10}+2\sqrt3-4\sqrt5\approx45.49\\ |PR|^2&=25+(12-6\sqrt3)+(7-4\sqrt3)\\&=44-10\sqrt3\approx26.68\end{aligned}$
5. The three squared lengths are different, so as printed the three sides are not equal: $|PQ|\approx4.20$, $|QR|\approx6.74$, $|PR|\approx5.17$.
6. What is true is that all three position vectors have the same magnitude: $|\overrightarrow{OP}|^2=4+9+3=16$, $|\overrightarrow{OQ}|^2=10+1+5=16$, $|\overrightarrow{OR}|^2=9+3+4=16$. So the three points lie on a sphere of radius 4 about the origin, but that does not make the triangle equilateral.

|PQ|\neq|QR|\neq|PR|\ \text{(the printed statement is not true)}

**Note.** Part (ii) cannot be proved: with the vertices as printed the sides are $\approx4.20$, $6.74$ and $5.17$, so the triangle is scalene (changing signs of the components does not give an equilateral triangle either). Every printed position vector has magnitude 4, which suggests the original statement was about equal magnitudes or that a vertex is misprinted. The book key gives no answer to question 6.

### Q7

**Solution**

**(i) Find the value of $\lambda$ for which $|\vec a|=|3\vec b|$ where $\vec a=\hat{i}-3\hat{j}+\lambda\hat{k}$ and $\vec b=\hat{i}+2\hat{j}-\hat{k}$.**

1. Find the magnitude of $\vec a$. $|\vec a|^2=1^2+(-3)^2+\lambda^2=10+\lambda^2$
2. For a scalar multiple, $|3\vec b|=3|\vec b|$. Find $|\vec b|$ first. $|\vec b|=\sqrt{1+4+1}=\sqrt6\;\Rightarrow\;|3\vec b|=3\sqrt6,\quad |3\vec b|^2=54$
3. Equate the squares of the two magnitudes and solve. $10+\lambda^2=54\;\Rightarrow\;\lambda^2=44\;\Rightarrow\;\lambda=\pm\sqrt{44}=\pm2\sqrt{11}$

\lambda=\pm2\sqrt{11}

**(ii) If $\vec a=2\hat{i}+3\hat{j}$ and $\vec b=-3\hat{i}+2\hat{j}$. Check whether $|\vec a|=|\vec b|$ or $\vec a=\vec b$.**

1. Compare the magnitudes. $|\vec a|=\sqrt{2^2+3^2}=\sqrt{13},\qquad |\vec b|=\sqrt{(-3)^2+2^2}=\sqrt{13}$
2. The magnitudes are equal, so $|\vec a|=|\vec b|$.
3. Two vectors are equal only if all corresponding components are equal (book, 3.2.6 ii). Here $2\neq-3$ and $3\neq2$, so the vectors are different. They have the same length but different directions.

|\vec a|=|\vec b|\ \text{but}\ \vec a\neq\vec b

**Book answer.** (i) $\lambda=\pm2\sqrt{11}$; (ii) $|\vec a|=|\vec b|$; $\vec a\neq\vec b$

### Q8

If $\vec a=2\hat{i}-3\hat{j}+\hat{k}$ and $\vec b=\hat{i}-3\hat{j}+5\hat{k}$ then find:

**Solution**

**(i) A vector of magnitude 5 in the direction $\vec a-2\vec b$.**

1. Find the direction vector $\vec a-2\vec b$. $\vec a-2\vec b=(2-2)\hat{i}+(-3+6)\hat{j}+(1-10)\hat{k}=3\hat{j}-9\hat{k}$
2. Find its magnitude. $|\vec a-2\vec b|=\sqrt{9+81}=\sqrt{90}=3\sqrt{10}$
3. The unit vector in this direction is the vector divided by its magnitude. $\hat n=\dfrac{3\hat{j}-9\hat{k}}{3\sqrt{10}}=\dfrac{\hat{j}-3\hat{k}}{\sqrt{10}}$
4. A vector of magnitude 5 is 5 times the unit vector (book: $\vec a=|\vec a|\hat a$). $5\hat n=\dfrac{5}{\sqrt{10}}\hat{j}-\dfrac{15}{\sqrt{10}}\hat{k}$

\dfrac{5}{\sqrt{10}}\hat{j}-\dfrac{15}{\sqrt{10}}\hat{k}

**(ii) A vector of magnitude $\dfrac37$ opposite in direction $3\vec a+\vec b$.**

1. Find the direction vector $3\vec a+\vec b$. $3\vec a+\vec b=(6+1)\hat{i}+(-9-3)\hat{j}+(3+5)\hat{k}=7\hat{i}-12\hat{j}+8\hat{k}$
2. Find its magnitude. $|3\vec a+\vec b|=\sqrt{49+144+64}=\sqrt{257}$
3. "Opposite in direction" means we use the negative of the unit vector. $-\hat n=-\dfrac{7\hat{i}-12\hat{j}+8\hat{k}}{\sqrt{257}}$
4. Multiply by the required magnitude $\tfrac37$. $\dfrac37\left(-\hat n\right)=-\dfrac{3}{\sqrt{257}}\hat{i}+\dfrac{36}{7\sqrt{257}}\hat{j}-\dfrac{24}{7\sqrt{257}}\hat{k}$

-\dfrac{3}{\sqrt{257}}\hat{i}+\dfrac{36}{7\sqrt{257}}\hat{j}-\dfrac{24}{7\sqrt{257}}\hat{k}

**Book answer.** (i) $\dfrac{5}{\sqrt{10}}\hat{j}-\dfrac{15}{\sqrt{10}}\hat{k}$; (ii) $-\dfrac{3}{\sqrt{257}}\hat{i}+\dfrac{36}{7\sqrt{257}}\hat{j}-\dfrac{24}{7\sqrt{257}}\hat{k}$

### Q9

The position vectors of points $A$ and $B$ are $\hat{i}-2\hat{j}+\hat{k}$ and $2\hat{i}+3\hat{j}-\hat{k}$ respectively.

**Solution**

**(i) Find the position vector of point $P$ dividing the line segment joining $A$ and $B$ in the ratio $2:3$ internally.**

1. Write the position vectors, and the ratio $m:n=2:3$. $\vec a=\hat{i}-2\hat{j}+\hat{k},\quad \vec b=2\hat{i}+3\hat{j}-\hat{k},\quad m=2,\ n=3$
2. Use the internal division formula (book 3.1.4): the point that divides $AB$ in the ratio $m:n$ has position vector $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$. $\vec r=\dfrac{2\vec b+3\vec a}{5}$
3. Substitute and combine components. $2\vec b+3\vec a=(4+3)\hat{i}+(6-6)\hat{j}+(-2+3)\hat{k}=7\hat{i}+0\hat{j}+\hat{k}$
4. Divide by 5. $\vec r=\dfrac75\hat{i}+\dfrac15\hat{k}$

\vec r=\dfrac75\hat{i}+\dfrac15\hat{k}

**(ii) Find the position vector of point $Q$ dividing the line segment $\overline{AB}$ in the ratio $3:2$ externally.**

1. For external division in the ratio $m:n$ (book 3.1.4, Case II) we have $|\overrightarrow{AQ}|:|\overrightarrow{BQ}|=m:n$ and the position vector is $\vec r=\dfrac{n\vec a-m\vec b}{n-m}$. Here $m=3$, $n=2$. $\vec r=\dfrac{2\vec a-3\vec b}{2-3}=3\vec b-2\vec a$
2. Substitute $\vec a=\hat{i}-2\hat{j}+\hat{k}$ and $\vec b=2\hat{i}+3\hat{j}-\hat{k}$. $3\vec b=6\hat{i}+9\hat{j}-3\hat{k},\quad 2\vec a=2\hat{i}-4\hat{j}+2\hat{k}$
3. Subtract. $\vec r=(6-2)\hat{i}+(9+4)\hat{j}+(-3-2)\hat{k}=4\hat{i}+13\hat{j}-5\hat{k}$
4. Check: $\overrightarrow{AQ}=3\hat{i}+15\hat{j}-6\hat{k}$ and $\overrightarrow{BQ}=2\hat{i}+10\hat{j}-4\hat{k}$, so $\overrightarrow{AQ}=\tfrac32\overrightarrow{BQ}$. The two vectors point the same way (so $Q$ is outside the segment, beyond $B$) and their lengths are in the ratio $3:2$.
5. The book's Example 5 uses the other form $\dfrac{n\vec b-m\vec a}{n-m}$, which here gives $3\vec a-2\vec b=-\hat{i}-12\hat{j}+5\hat{k}$. That is the external point beyond $A$, where $|\overrightarrow{AQ}|:|\overrightarrow{BQ}|=2:3$. The key's answer is of this form.

\vec r=4\hat{i}+13\hat{j}-5\hat{k}

**Book answer.** (i) $\dfrac75\hat{i}+\dfrac15\hat{k}$; (ii) $\hat{i}-12\hat{j}+5\hat{k}$

**Note.** Part (i) agrees with the key. For part (ii) the book's own derivation (Case II, $|AP|:|BP|=m:n$) gives $4\hat{i}+13\hat{j}-5\hat{k}$, which is checked above. The key's $\hat{i}-12\hat{j}+5\hat{k}$ matches the book's Example 5 pattern $\dfrac{n\vec b-m\vec a}{n-m}=3\vec a-2\vec b$, whose correct value is $-\hat{i}-12\hat{j}+5\hat{k}$; the sign of $\hat{i}$ in the key looks like a misprint. If your teacher follows Example 5, write $-\hat{i}-12\hat{j}+5\hat{k}$.

### Q10

**Solution**

**(i) The three vertices of a parallelogram $ABCD$ taken in order are $A(3,-4)$; $B(-1,-3)$ and $C(-6,2)$. Find the fourth vertex $D$.**

1. Let $D=(x,y)$. In a parallelogram taken in order, opposite sides are equal as vectors: $\overrightarrow{AB}=\overrightarrow{DC}$ (equal length, parallel and the same direction).
2. Find $\overrightarrow{AB}$ and $\overrightarrow{DC}$ (head minus tail). $\overrightarrow{AB}=(-1-3)\hat{i}+(-3+4)\hat{j}=-4\hat{i}+\hat{j},\qquad \overrightarrow{DC}=(-6-x)\hat{i}+(2-y)\hat{j}$
3. Equal vectors have equal components. $-6-x=-4\;\Rightarrow\;x=-2,\qquad 2-y=1\;\Rightarrow\;y=1$
4. Check with the diagonals: they bisect each other, so the midpoint of $AC$ is $\left(\tfrac{3-6}{2},\tfrac{-4+2}{2}\right)=\left(-\tfrac32,-1\right)$ and the midpoint of $BD$ is $\left(\tfrac{-1-2}{2},\tfrac{-3+1}{2}\right)=\left(-\tfrac32,-1\right)$. They agree.

![$ABCD$ with $D(-2,1)$: opposite sides are parallel and equal.](../../images-shared/chart/06b800230f30f24f.png)

*$ABCD$ with $D(-2,1)$: opposite sides are parallel and equal.*

D=(-2,1)

**(ii) Find the values of $x$ and $y$ if $A(1,2)$; $B(4,y)$; $C(x,6)$ and $D(3,5)$ taken in order are the vertices of a parallelogram.**

1. For a parallelogram $ABCD$ in order, $\overrightarrow{AB}=\overrightarrow{DC}$.
2. Find both vectors (head minus tail). $\overrightarrow{AB}=3\hat{i}+(y-2)\hat{j},\qquad \overrightarrow{DC}=(x-3)\hat{i}+(6-5)\hat{j}=(x-3)\hat{i}+\hat{j}$
3. Equate the components. $3=x-3\;\Rightarrow\;x=6,\qquad y-2=1\;\Rightarrow\;y=3$
4. Check: the midpoint of $AC$ is $\left(\tfrac{1+6}{2},\tfrac{2+6}{2}\right)=\left(\tfrac72,4\right)$ and the midpoint of $BD$ is $\left(\tfrac{4+3}{2},\tfrac{3+5}{2}\right)=\left(\tfrac72,4\right)$.

![The parallelogram for $x=6$, $y=3$.](../../images-shared/chart/56373a60d92bb132.png)

*The parallelogram for $x=6$, $y=3$.*

x=6,\quad y=3

**Book answer.** (i) $D(-2,1)$; (ii) $x=6$ and $y=3$

### Q11

Show that the line segments joining the mid points of the sides of a quadrilateral consecutively form a parallelogram.

**Solution**


![Quadrilateral ABCD with the midpoints of its sides joined to form a parallelogram PQRS.](images/unit-3-vectors-in-space-fig37.svg)

*The midpoints P,Q,R,S of the sides of ABCD are joined in order. PQRS is a parallelogram.*


1. Let $ABCD$ be any quadrilateral with position vectors $\vec a,\vec b,\vec c,\vec d$ for $A,B,C,D$. Let $P,Q,R,S$ be the midpoints of $AB,BC,CD,DA$.
2. The position vector of the midpoint of a segment is half the sum of the position vectors of its ends (book 3.1.4, Case I). $\vec p=\dfrac{\vec a+\vec b}{2},\quad \vec q=\dfrac{\vec b+\vec c}{2},\quad \vec r=\dfrac{\vec c+\vec d}{2},\quad \vec s=\dfrac{\vec d+\vec a}{2}$
3. Find $\overrightarrow{PQ}$ as (position vector of $Q$) $-$ (position vector of $P$). The $\vec b$ terms cancel. $\overrightarrow{PQ}=\dfrac{\vec b+\vec c}{2}-\dfrac{\vec a+\vec b}{2}=\dfrac{\vec c-\vec a}{2}$
4. Find $\overrightarrow{SR}$ in the same way. The $\vec d$ terms cancel. $\overrightarrow{SR}=\dfrac{\vec c+\vec d}{2}-\dfrac{\vec d+\vec a}{2}=\dfrac{\vec c-\vec a}{2}$
5. Both give the same vector, so $\overrightarrow{PQ}=\overrightarrow{SR}$. Hence $PQ$ and $SR$ are equal in length and parallel (and in the same direction). $\overrightarrow{PQ}=\overrightarrow{SR}$
6. A quadrilateral with one pair of opposite sides equal and parallel is a parallelogram. As a check, the other pair also agrees. $\overrightarrow{QR}=\dfrac{\vec c+\vec d}{2}-\dfrac{\vec b+\vec c}{2}=\dfrac{\vec d-\vec b}{2}=\overrightarrow{PS}$
7. Therefore $PQRS$ is a parallelogram. Its sides are parallel to the diagonals $AC$ and $BD$ of $ABCD$, and are half as long.

\overrightarrow{PQ}=\overrightarrow{SR}\ \Rightarrow\ PQRS\ \text{is a parallelogram}

### Q12

Show that line segments joining the mid points of the diagonals and the mid points of any two opposite sides of a quadrilateral consecutively form a parallelogram.

**Solution**


![Quadrilateral ABCD with its diagonals dashed and the quadrilateral EPFR joining the midpoints of the diagonals and of two opposite sides.](images/unit-3-vectors-in-space-fig38.svg)

*E and F are the midpoints of the diagonals AC and BD ; P and R are the midpoints of the opposite sides AB and CD . EPFR is the required quadrilateral.*


1. Let $ABCD$ have position vectors $\vec a,\vec b,\vec c,\vec d$. Let $E,F$ be the midpoints of the diagonals $AC,BD$ and $P,R$ the midpoints of the opposite sides $AB,CD$. Taken in order the four points are $E,P,F,R$.
2. Use the midpoint formula for each point. $\vec e=\dfrac{\vec a+\vec c}{2},\quad \vec f=\dfrac{\vec b+\vec d}{2},\quad \vec p=\dfrac{\vec a+\vec b}{2},\quad \vec r=\dfrac{\vec c+\vec d}{2}$
3. Find $\overrightarrow{EP}$. The $\vec a$ terms cancel. $\overrightarrow{EP}=\dfrac{\vec a+\vec b}{2}-\dfrac{\vec a+\vec c}{2}=\dfrac{\vec b-\vec c}{2}$
4. Find $\overrightarrow{RF}$. The $\vec d$ terms cancel. $\overrightarrow{RF}=\dfrac{\vec b+\vec d}{2}-\dfrac{\vec c+\vec d}{2}=\dfrac{\vec b-\vec c}{2}$
5. So $\overrightarrow{EP}=\overrightarrow{RF}$: the opposite sides $EP$ and $RF$ of $EPFR$ are equal and parallel. Check the other pair too. $\overrightarrow{PF}=\dfrac{\vec b+\vec d}{2}-\dfrac{\vec a+\vec b}{2}=\dfrac{\vec d-\vec a}{2},\qquad \overrightarrow{ER}=\dfrac{\vec c+\vec d}{2}-\dfrac{\vec a+\vec c}{2}=\dfrac{\vec d-\vec a}{2}$
6. Both pairs of opposite sides are equal and parallel, so $EPFR$ is a parallelogram.

\overrightarrow{EP}=\overrightarrow{RF}\ \text{and}\ \overrightarrow{PF}=\overrightarrow{ER}\ \Rightarrow\ EPFR\ \text{is a parallelogram}

### Q13

Prove that line segments joining the midpoint of the diagonals of a trapezium is parallel to the parallel sides and its length is half the difference of the lengths of the parallel sides.

**Solution**


![Trapezium ABCD with parallel sides AB and DC, both diagonals dashed, and the segment EF between their midpoints.](images/unit-3-vectors-in-space-fig39.svg)

*In the trapezium ABCD with AB\parallel DC , the segment EF joins the midpoints of the diagonals. It lies along the same direction as the parallel sides.*


1. Let $ABCD$ be a trapezium with $AB\parallel DC$ and $AB$ the longer side. Let the position vectors of $A,B,C,D$ be $\vec a,\vec b,\vec c,\vec d$. Let $E,F$ be the midpoints of the diagonals $AC$ and $BD$. $\vec e=\dfrac{\vec a+\vec c}{2},\qquad \vec f=\dfrac{\vec b+\vec d}{2}$
2. Find $\overrightarrow{EF}$ and regroup the terms into the side vectors $\overrightarrow{AB}=\vec b-\vec a$ and $\overrightarrow{DC}=\vec c-\vec d$. $\overrightarrow{EF}=\dfrac{\vec b+\vec d}{2}-\dfrac{\vec a+\vec c}{2}=\dfrac12\left[(\vec b-\vec a)-(\vec c-\vec d)\right]=\dfrac12\left(\overrightarrow{AB}-\overrightarrow{DC}\right)$
3. Since $AB\parallel DC$ and they point the same way in this trapezium, $\overrightarrow{AB}=\lambda\,\overrightarrow{DC}$ for a scalar $\lambda>1$ (parallel vectors, book 3.1.2 vi).
4. Substitute. $\overrightarrow{EF}=\dfrac12(\lambda\overrightarrow{DC}-\overrightarrow{DC})=\dfrac{\lambda-1}{2}\,\overrightarrow{DC}$
5. So $\overrightarrow{EF}$ is a scalar multiple of $\overrightarrow{DC}$: it is parallel to $DC$ and therefore to $AB$.
6. Take magnitudes. Because $\overrightarrow{AB}$ and $\overrightarrow{DC}$ point the same way, $|\overrightarrow{AB}-\overrightarrow{DC}|=|AB|-|DC|$. $|\overrightarrow{EF}|=\dfrac12\left|\overrightarrow{AB}-\overrightarrow{DC}\right|=\dfrac12\left(|AB|-|DC|\right)$

EF\parallel AB\parallel DC,\qquad |EF|=\tfrac12\left(|AB|-|DC|\right)

### Q14

$OPQR$ is a trapezium made from three equilateral triangles with $\overrightarrow{OP}=\vec r$, $\overrightarrow{OS}=\vec s$ and $M$ is the midpoint of $\overline{QR}$.


![Trapezium OPQR with S on OR, divided into three equilateral triangles; M is the midpoint of QR; vectors r along OP and s along OS.](images/unit-3-vectors-in-space-fig40.svg)

*OPQR is a trapezium made of three equilateral triangles OPS , PQS and SQR .*


**Solution**

**(i) Write $\overrightarrow{PS}$ in terms of $\vec r$ and $\vec s$.**

1. Use the triangle law of addition in triangle $OPS$: going from $O$ to $P$ and then from $P$ to $S$ is the same as going from $O$ to $S$. $\overrightarrow{OP}+\overrightarrow{PS}=\overrightarrow{OS}$
2. Substitute $\overrightarrow{OP}=\vec r$ and $\overrightarrow{OS}=\vec s$ and solve for $\overrightarrow{PS}$. $\vec r+\overrightarrow{PS}=\vec s\;\Rightarrow\;\overrightarrow{PS}=\vec s-\vec r$

\overrightarrow{PS}=\vec s-\vec r

**(ii) Show that $\overrightarrow{OQ}$ is parallel to $\overrightarrow{SM}$.**

1. The three triangles are equilateral and congruent, so all their sides have the same length as $OP$. The sides $PQ$ and $SR$ lie along $OR$ in the same direction as $OS$, so $\overrightarrow{PQ}=\overrightarrow{SR}=\vec s$.
2. Also $SQ$ is parallel to $OP$ (both make $60^\circ$ with $OR$) and has the same length, so $\overrightarrow{SQ}=\vec r$.
3. Find $\overrightarrow{OQ}$ by going $O\to P\to Q$. $\overrightarrow{OQ}=\overrightarrow{OP}+\overrightarrow{PQ}=\vec r+\vec s$
4. $M$ is the midpoint of $QR$, so $\overrightarrow{SM}$ is the midpoint vector of $\overrightarrow{SQ}$ and $\overrightarrow{SR}$ (taking $S$ as origin, book 3.1.4 Case I). $\overrightarrow{SM}=\dfrac{\overrightarrow{SQ}+\overrightarrow{SR}}{2}=\dfrac{\vec r+\vec s}{2}$
5. Compare the two results. $\overrightarrow{SM}=\dfrac12\,\overrightarrow{OQ}$
6. $\overrightarrow{SM}$ is a scalar multiple of $\overrightarrow{OQ}$ (positive, so the same direction), hence $\overrightarrow{OQ}\parallel\overrightarrow{SM}$, and $|OQ|=2|SM|$.


![The same trapezium with the diagonal OQ and the segment SM drawn heavy.](images/unit-3-vectors-in-space-fig41.svg)

*\overrightarrow{OQ} and \overrightarrow{SM} (heavy lines) point the same way, and OQ is twice SM .*


\overrightarrow{OQ}=\vec r+\vec s=2\,\overrightarrow{SM}\ \Rightarrow\ \overrightarrow{OQ}\parallel\overrightarrow{SM}

**Book answer.** (i) $\overrightarrow{PS}=\vec s-\vec r$

### Q15

$ABCD$ is a trapezium with $\overrightarrow{AB}$ parallel to $\overrightarrow{DC}$. $E$ is the point on the diagonal $\overrightarrow{DB}$ such that $DE=\dfrac13DB$. Show that $\overrightarrow{BC}$ is parallel to $\overrightarrow{AE}$.


![Trapezium ABCD with AB=12a along the bottom, DC=18a along the top, AD=3b, diagonal DB and E one third of the way from D to B.](images/unit-3-vectors-in-space-fig42.svg)

*ABCD is a trapezium with \overrightarrow{AB}=12\vec a , \overrightarrow{DC}=18\vec a and \overrightarrow{AD}=3\vec b . E lies on DB with DE=\tfrac13DB .*


**Solution**

1. Read the vectors from the figure: $\overrightarrow{AB}=12\vec a$, $\overrightarrow{DC}=18\vec a$ and $\overrightarrow{AD}=3\vec b$.
2. Find $\overrightarrow{DB}$: go from $D$ back to $A$ and then on to $B$. $\overrightarrow{DB}=\overrightarrow{DA}+\overrightarrow{AB}=-3\vec b+12\vec a$
3. $E$ is on $DB$ with $DE=\tfrac13DB$ (same direction), so $\overrightarrow{DE}$ is one third of $\overrightarrow{DB}$. $\overrightarrow{DE}=\tfrac13\left(12\vec a-3\vec b\right)=4\vec a-\vec b$
4. Find $\overrightarrow{AE}$: go from $A$ to $D$ and then from $D$ to $E$. $\overrightarrow{AE}=\overrightarrow{AD}+\overrightarrow{DE}=3\vec b+4\vec a-\vec b=4\vec a+2\vec b$
5. Find $\overrightarrow{BC}$: go from $B$ to $A$, then $A$ to $D$, then $D$ to $C$. $\overrightarrow{BC}=\overrightarrow{BA}+\overrightarrow{AD}+\overrightarrow{DC}=-12\vec a+3\vec b+18\vec a=6\vec a+3\vec b$
6. Compare. $\overrightarrow{BC}$ is a scalar multiple of $\overrightarrow{AE}$. $\overrightarrow{BC}=6\vec a+3\vec b=\dfrac32\left(4\vec a+2\vec b\right)=\dfrac32\,\overrightarrow{AE}$
7. Hence $\overrightarrow{BC}\parallel\overrightarrow{AE}$ (same direction, and $|BC|=\tfrac32|AE|$).


![The trapezium with BC and AE drawn heavy.](images/unit-3-vectors-in-space-fig43.svg)

*BC and AE (heavy lines) are the pair to be shown parallel.*


\overrightarrow{BC}=\tfrac32\,\overrightarrow{AE}\ \Rightarrow\ \overrightarrow{BC}\parallel\overrightarrow{AE}

### Q16

$ABCDEF$ is a regular hexagon as shown in the figure. If $\overrightarrow{AB}=\vec a$ and $\overrightarrow{BC}=\vec b$, then express $\overrightarrow{AC}$, $\overrightarrow{CD}$, $\overrightarrow{EF}$, $\overrightarrow{DA}$, $\overrightarrow{EB}$, $\overrightarrow{FA}$ and $\overrightarrow{FC}$ in terms of $\vec a$ and $\vec b$.


![Regular hexagon ABCDEF with flat top and bottom; arrow a along AB and arrow b along BC.](images/unit-3-vectors-in-space-fig44.svg)

*The regular hexagon ABCDEF with \overrightarrow{AB}=\vec a and \overrightarrow{BC}=\vec b .*


**Solution**

**Plan.** Let $O$ be the centre of the hexagon. In a regular hexagon $OA=OB=OC=\dots$ equals the side, so the six triangles at $O$ are equilateral. We first find the position vectors of all six vertices from $O$ in terms of $\vec a$ and $\vec b$, and then subtract (head minus tail).

1. $ABCO$ has all four sides equal (each is the side of the hexagon), so it is a rhombus, hence a parallelogram. Opposite sides of a parallelogram are equal vectors. $\overrightarrow{OC}=\overrightarrow{AB}=\vec a,\qquad \overrightarrow{AO}=\overrightarrow{BC}=\vec b$
2. In the same way $BCDO$ is a rhombus, so $\overrightarrow{OD}=\overrightarrow{BC}=\vec b$. $\overrightarrow{OD}=\vec b$
3. Now find the remaining position vectors. $\overrightarrow{OA}$ is the opposite of $\overrightarrow{AO}$; $\overrightarrow{OB}=\overrightarrow{OA}+\overrightarrow{AB}$; $E$ and $F$ are opposite to $B$ and $C$ through the centre. $\begin{aligned}\overrightarrow{OA}&=-\vec b\\ \overrightarrow{OB}&=-\vec b+\vec a=\vec a-\vec b\\ \overrightarrow{OE}&=-\overrightarrow{OB}=\vec b-\vec a\\ \overrightarrow{OF}&=-\overrightarrow{OC}=-\vec a\end{aligned}$
4. **$\overrightarrow{AC}$** (triangle law, $A\to B\to C$). $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{BC}=\vec a+\vec b$
5. **$\overrightarrow{CD}$** (head minus tail). $\overrightarrow{CD}=\overrightarrow{OD}-\overrightarrow{OC}=\vec b-\vec a$
6. **$\overrightarrow{EF}$.** $\overrightarrow{EF}=\overrightarrow{OF}-\overrightarrow{OE}=-\vec a-(\vec b-\vec a)=-\vec b$
7. **$\overrightarrow{DA}$.** $DA$ is a long diagonal through the centre. $\overrightarrow{DA}=\overrightarrow{OA}-\overrightarrow{OD}=-\vec b-\vec b=-2\vec b$
8. **$\overrightarrow{EB}$.** $\overrightarrow{EB}=\overrightarrow{OB}-\overrightarrow{OE}=(\vec a-\vec b)-(\vec b-\vec a)=2(\vec a-\vec b)$
9. **$\overrightarrow{FA}$.** $\overrightarrow{FA}=\overrightarrow{OA}-\overrightarrow{OF}=-\vec b-(-\vec a)=\vec a-\vec b$
10. **$\overrightarrow{FC}$.** $FC$ is the long diagonal parallel to $AB$. $\overrightarrow{FC}=\overrightarrow{OC}-\overrightarrow{OF}=\vec a-(-\vec a)=2\vec a$

> **Tip**
> Check with geometry:
>
> FC\parallel AB
>
> and is twice as long, so
>
> 2\vec a
>
> .
>
> AD\parallel BC
>
> and is twice as long, so
>
> \overrightarrow{AD}=2\vec b
>
> and
>
> \overrightarrow{DA}=-2\vec b
>
> .
>
> EF
>
> is opposite to
>
> BC
>
> so
>
> -\vec b
>
> .
>

\overrightarrow{AC}=\vec a+\vec b,\ \overrightarrow{CD}=\vec b-\vec a,\ \overrightarrow{EF}=-\vec b,\ \overrightarrow{DA}=-2\vec b,\ \overrightarrow{EB}=2(\vec a-\vec b),\ \overrightarrow{FA}=\vec a-\vec b,\ \overrightarrow{FC}=2\vec a

**Book answer.** $\overrightarrow{AC}=\vec a+\vec b$, $\overrightarrow{CD}=\vec b-\vec a$, $\overrightarrow{EF}=-\vec b$, $\overrightarrow{DA}=-2\vec a$, $\overrightarrow{EB}=2(\vec a-\vec b)$, $\overrightarrow{FA}=\vec a-\vec b$, $\overrightarrow{FC}=2\vec a$

**Note.** Six of the seven agree with the key. The key prints $\overrightarrow{DA}=-2\vec a$, but $DA$ is parallel to $BC$ (not $AB$), so $\overrightarrow{DA}=-2\vec b$. With coordinates, $\vec a=(1,0)$ and $\vec b=\left(\tfrac12,\tfrac{\sqrt3}{2}\right)$ give $\overrightarrow{DA}=(-1,-\sqrt3)=-2\vec b$, not $-2\vec a=(-2,0)$.

## Exercise 3.2p. 97–98

The dot (scalar) product: angle between vectors, perpendicularity, projections, direction cosines and work done. Multiply matching components and add; $\cos\theta=\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$ and $W=\vec F\cdot\vec S$.

### Q1

If $\vec a=2\hat{i}-3\hat{j}+\hat k$; $\vec b=\hat{i}-3\hat{j}+4\hat k$ and $\vec c=-\hat{i}-2\hat{j}+5\hat k$, then evaluate the followings.

**Solution**

**(i) $\vec a\cdot\vec b$**

1. Dot product in components: multiply the matching components and add (book 3.5.3), $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$. $\vec a\cdot\vec b=(2)(1)+(-3)(-3)+(1)(4)$
2. Evaluate. $=2+9+4=15$

15

**(ii) $2\vec a\cdot3\vec b$**

1. Scalars come out of a dot product, $(m\vec a)\cdot(n\vec b)=mn(\vec a\cdot\vec b)$. Use $\vec a\cdot\vec b=15$ from part (i). $2\vec a\cdot3\vec b=6(\vec a\cdot\vec b)=6\times15$
2. Evaluate. $=90$
3. Check by components: $2\vec a=(4,-6,2)$, $3\vec b=(3,-9,12)$, and $12+54+24=90$.

90

**(iii) $(\vec a-\vec b)\cdot\vec c$**

1. First find the vector $\vec a-\vec b$, component by component. $\vec a-\vec b=(2-1)\hat{i}+(-3+3)\hat{j}+(1-4)\hat{k}=\hat{i}-3\hat{k}$
2. Dot with $\vec c=-\hat{i}-2\hat{j}+5\hat{k}$. $(\vec a-\vec b)\cdot\vec c=(1)(-1)+(0)(-2)+(-3)(5)$
3. Evaluate. $=-1+0-15=-16$

-16

**(iv) $(2\vec a+3\vec b-\vec c)\cdot(\vec a+\vec b)$**

1. Build the first vector. $2\vec a+3\vec b-\vec c=(4+3+1)\hat{i}+(-6-9+2)\hat{j}+(2+12-5)\hat{k}=8\hat{i}-13\hat{j}+9\hat{k}$
2. Build the second vector. $\vec a+\vec b=3\hat{i}-6\hat{j}+5\hat{k}$
3. Dot product. $(8)(3)+(-13)(-6)+(9)(5)=24+78+45=147$

147

**(v) $\hat\imath\cdot\vec a+\hat\jmath\cdot\vec b+\hat k\cdot\vec c$**

1. Dotting with $\hat{i}$, $\hat{j}$, $\hat{k}$ picks out the $\hat{i}$, $\hat{j}$, $\hat{k}$ component, because $\hat{i}\cdot\hat{i}=1$ and $\hat{i}\cdot\hat{j}=0$ (book 3.5.2). $\hat{i}\cdot\vec a=2,\quad \hat{j}\cdot\vec b=-3,\quad \hat{k}\cdot\vec c=5$
2. Add. $2-3+5=4$

4

**Book answer.** (i) 15; (ii) 90; (iii) $-16$; (iv) 147; (v) 4

### Q2

If $\vec a=\hat{j}-\hat{k}$; $\vec b=3\hat{i}-4\hat{j}+\hat{k}$ and $\vec c=-\hat{i}+2\hat{j}-4\hat{k}$, then find the angles between the vectors:

**Solution**

**Method.** For two non-zero vectors, $\cos\theta=\dfrac{\vec u\cdot\vec v}{|\vec u||\vec v|}$ with $0^\circ\le\theta\le180^\circ$ (book 3.5.11). The sign of the dot product tells acute (positive) or obtuse (negative).

**(i) $\vec a$ and $3\vec b$**

1. Write the vectors. A positive multiple of $\vec b$ points the same way, so the angle between $\vec a$ and $3\vec b$ equals the angle between $\vec a$ and $\vec b$. Still, we use $3\vec b$ directly. $\vec a=\hat{j}-\hat{k},\qquad 3\vec b=9\hat{i}-12\hat{j}+3\hat{k}$
2. Dot product. $\vec a\cdot3\vec b=(0)(9)+(1)(-12)+(-1)(3)=-15$
3. Magnitudes. $|\vec a|=\sqrt{0+1+1}=\sqrt2,\qquad |3\vec b|=\sqrt{81+144+9}=\sqrt{234}=3\sqrt{26}$
4. Apply the angle formula and simplify $\sqrt2\cdot3\sqrt{26}=3\sqrt{52}=6\sqrt{13}$. $\cos\theta=\dfrac{-15}{\sqrt2\cdot3\sqrt{26}}=\dfrac{-15}{6\sqrt{13}}=\dfrac{-5}{2\sqrt{13}}$
5. The cosine is negative, so the angle is obtuse. $\theta=\cos^{-1}\!\left(\dfrac{-5}{2\sqrt{13}}\right)\approx133.9^\circ$

\theta=\cos^{-1}\!\left(\dfrac{-5}{2\sqrt{13}}\right)

**(ii) $(2\vec a-3\vec b)$ and $2\vec c$**

1. Build the two vectors. $\begin{aligned}2\vec a-3\vec b&=(0-9)\hat{i}+(2+12)\hat{j}+(-2-3)\hat{k}\\&=-9\hat{i}+14\hat{j}-5\hat{k}\\ 2\vec c&=-2\hat{i}+4\hat{j}-8\hat{k}\end{aligned}$
2. Dot product. $(-9)(-2)+(14)(4)+(-5)(-8)=18+56+40=114$
3. Magnitudes (squared). $|2\vec a-3\vec b|^2=81+196+25=302,\qquad |2\vec c|^2=4+16+64=84$
4. Apply the angle formula. $302\times84=25368=4\times6342$, so $\sqrt{25368}=2\sqrt{6342}$. $\cos\theta=\dfrac{114}{\sqrt{302\times84}}=\dfrac{114}{2\sqrt{6342}}=\dfrac{57}{\sqrt{6342}}$
5. The cosine is positive, so the angle is acute. $\theta=\cos^{-1}\!\left(\dfrac{57}{\sqrt{6342}}\right)\approx44.3^\circ$

\theta=\cos^{-1}\!\left(\dfrac{57}{\sqrt{6342}}\right)

**(iii) $(-\vec a+\vec c)$ and $(\vec b-2\vec c)$**

1. Build the two vectors. $\begin{aligned}-\vec a+\vec c&=(0-1)\hat{i}+(-1+2)\hat{j}+(1-4)\hat{k}\\&=-\hat{i}+\hat{j}-3\hat{k}\\ \vec b-2\vec c&=(3+2)\hat{i}+(-4-4)\hat{j}+(1+8)\hat{k}\\&=5\hat{i}-8\hat{j}+9\hat{k}\end{aligned}$
2. Dot product. $(-1)(5)+(1)(-8)+(-3)(9)=-5-8-27=-40$
3. Magnitudes (squared). $|-\vec a+\vec c|^2=1+1+9=11,\qquad |\vec b-2\vec c|^2=25+64+81=170$
4. Apply the angle formula; $11\times170=1870$. $\cos\theta=\dfrac{-40}{\sqrt{1870}}$
5. Negative cosine, so the angle is obtuse. $\theta=\cos^{-1}\!\left(\dfrac{-40}{\sqrt{1870}}\right)\approx157.7^\circ$

\theta=\cos^{-1}\!\left(\dfrac{-40}{\sqrt{1870}}\right)

**(iv) $(\vec a+\vec b+\vec c)$ and $(\vec a-\vec b-\vec c)$**

1. Build the two vectors. $\vec a+\vec b+\vec c=(0+3-1)\hat{i}+(1-4+2)\hat{j}+(-1+1-4)\hat{k}=2\hat{i}-\hat{j}-4\hat{k}$
2. Second vector. $\vec a-\vec b-\vec c=(0-3+1)\hat{i}+(1+4-2)\hat{j}+(-1-1+4)\hat{k}=-2\hat{i}+3\hat{j}+2\hat{k}$
3. Dot product. $(2)(-2)+(-1)(3)+(-4)(2)=-4-3-8=-15$
4. Magnitudes (squared). $4+1+16=21,\qquad 4+9+4=17;\quad 21\times17=357$
5. Apply the angle formula. $\cos\theta=\dfrac{-15}{\sqrt{357}}\;\Rightarrow\;\theta=\cos^{-1}\!\left(\dfrac{-15}{\sqrt{357}}\right)\approx142.6^\circ$

\theta=\cos^{-1}\!\left(\dfrac{-15}{\sqrt{357}}\right)

**(v) $(\vec a-2\vec b+\vec c)$ and $\vec a$**

1. Build the first vector. $\vec a-2\vec b+\vec c=(0-6-1)\hat{i}+(1+8+2)\hat{j}+(-1-2-4)\hat{k}=-7\hat{i}+11\hat{j}-7\hat{k}$
2. Dot product with $\vec a=\hat{j}-\hat{k}$. $(0)(-7)+(1)(11)+(-1)(-7)=11+7=18$
3. Magnitudes (squared). $49+121+49=219,\qquad |\vec a|^2=2;\quad 219\times2=438$
4. Apply the angle formula. $\cos\theta=\dfrac{18}{\sqrt{438}}\;\Rightarrow\;\theta=\cos^{-1}\!\left(\dfrac{18}{\sqrt{438}}\right)\approx30.7^\circ$

\theta=\cos^{-1}\!\left(\dfrac{18}{\sqrt{438}}\right)

**Book answer.** (i) $\cos^{-1}\left(\dfrac{-5}{2\sqrt{13}}\right)$; (ii) $\cos^{-1}\left(\dfrac{57}{\sqrt{6342}}\right)$; (iii) $\cos^{-1}\left(\dfrac{-30}{\sqrt{1870}}\right)$; (iv) $\cos^{-1}\left(\dfrac{-15}{\sqrt{357}}\right)$; (v) $\cos^{-1}\left(\dfrac{18}{\sqrt{438}}\right)$

**Note.** Parts (i), (ii), (iv) and (v) agree with the key. In part (iii) the denominator $\sqrt{1870}$ agrees but the key prints $-30$ where we get $-40$: $(-1)(5)+(1)(-8)+(-3)(9)=-40$. Substituting back confirms $-40$ (the key value $-30$ would need a different vector), so the key looks misprinted.

### Q3

**Solution**

**(i) If $\vec a,\vec b$ and $\vec c$ are three vectors such that $\vec a+\vec b+\vec c=\vec 0$ and $|\vec a|=2$; $|\vec b|=3$ and $|\vec c|=4$ then find angle between $\vec a$ and $\vec b$.**

1. Isolate $\vec c$: from $\vec a+\vec b+\vec c=\vec0$ we get $\vec c=-(\vec a+\vec b)$.
2. Take the dot product of each side with itself, using $\vec x\cdot\vec x=|\vec x|^2$ (book 3.5.1, Case III). $|\vec c|^2=|\vec a+\vec b|^2=\vec a\cdot\vec a+2\,\vec a\cdot\vec b+\vec b\cdot\vec b=|\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2$
3. Substitute the magnitudes and solve for $\vec a\cdot\vec b$. $16=4+2\,\vec a\cdot\vec b+9\;\Rightarrow\;\vec a\cdot\vec b=\dfrac32$
4. Use $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta$. $\cos\theta=\dfrac{3/2}{(2)(3)}=\dfrac14$
5. Hence the angle. $\theta=\cos^{-1}\!\left(\dfrac14\right)\approx75.5^\circ$

\theta=\cos^{-1}\!\left(\dfrac14\right)

**(ii) If $|\vec a+\vec b|=|\vec a-\vec b|$, then find angle between $\vec a$ and $\vec b$.**

1. Square both sides (both are magnitudes, so squaring keeps the equation true) and expand using $|\vec x|^2=\vec x\cdot\vec x$. $|\vec a+\vec b|^2=|\vec a-\vec b|^2$
2. Expand each side. $|\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2=|\vec a|^2-2\,\vec a\cdot\vec b+|\vec b|^2$
3. Cancel $|\vec a|^2$ and $|\vec b|^2$ and collect the dot products. $4\,\vec a\cdot\vec b=0\;\Rightarrow\;\vec a\cdot\vec b=0$
4. For non-zero vectors, $|\vec a||\vec b|\cos\theta=0$ gives $\cos\theta=0$. $\theta=90^\circ$

\theta=90^\circ\ \text{(the vectors are perpendicular)}

**Book answer.** (i) $\cos^{-1}\left(\dfrac14\right)$; (ii) $90^\circ$

### Q4

**Solution**

**(i) If $\vec a=\hat{i}-3\hat{j}+4\hat{k}$; $\vec b=7\hat{i}-9\hat{j}+\hat{k}$ and $\vec c=3\hat{i}-2\hat{j}+5\hat{k}$, find the value of $\lambda$ so that $\vec a-\lambda\vec b$ is perpendicular to $\vec c$.**

1. Two vectors are perpendicular when their dot product is zero (book 3.5.4). $(\vec a-\lambda\vec b)\cdot\vec c=0$
2. Distribute the dot product (distributive property, book 3.5.6) and take $\lambda$ outside. $\vec a\cdot\vec c-\lambda\,\vec b\cdot\vec c=0$
3. Evaluate the two dot products. $\begin{aligned}\vec a\cdot\vec c&=(1)(3)+(-3)(-2)+(4)(5)=3+6+20=29\\ \vec b\cdot\vec c&=(7)(3)+(-9)(-2)+(1)(5)=21+18+5=44\end{aligned}$
4. Solve for $\lambda$. $29-44\lambda=0\;\Rightarrow\;\lambda=\dfrac{29}{44}$

\lambda=\dfrac{29}{44}

**(ii) Show that the angle between any two diagonals of a cube is $\cos^{-1}\left(\dfrac13\right)$.**

1. Place the cube of side $a$ with one corner at the origin and edges along the axes. A cube has four diagonals, each joining opposite corners. As direction vectors they are $\vec d_1=(a,a,a)$ from $O$, and $\vec d_2=(-a,a,a)$, $\vec d_3=(a,-a,a)$, $\vec d_4=(a,a,-a)$ along the other three.
2. Magnitude of each diagonal. $|\vec d|=\sqrt{a^2+a^2+a^2}=a\sqrt3$
3. Dot product of two different diagonals, for example $\vec d_1$ and $\vec d_2$. $\vec d_1\cdot\vec d_2=(a)(-a)+(a)(a)+(a)(a)=a^2$
4. Apply the angle formula. $\cos\theta=\dfrac{a^2}{(a\sqrt3)(a\sqrt3)}=\dfrac{a^2}{3a^2}=\dfrac13$
5. Every other pair gives a dot product of $a^2$ or $-a^2$ (one or three sign changes), because exactly one product $(\pm a)(\pm a)$ changes sign each time, for example $\vec d_2\cdot\vec d_3=-a^2-a^2+a^2=-a^2$. So $|\cos\theta|=\tfrac13$ for every pair. Taking the acute angle between the lines (the usual angle between two diagonals), the angle is the same for all pairs. $\theta=\cos^{-1}\!\left(\dfrac13\right)\approx70.5^\circ$


![Cube with edges along the axes, with the diagonals from (0,0,0) to (a,a,a) and from (a,0,0) to (0,a,a) drawn heavy.](images/unit-3-vectors-in-space-fig45.svg)

*A cube of side a with one corner at the origin. Two of its four diagonals (heavy), from O to (a,a,a) and from A to (0,a,a) , join opposite corners.*


\theta=\cos^{-1}\!\left(\dfrac13\right)

**Book answer.** (i) $\lambda=\dfrac{29}{44}$

### Q5

**Solution**

**(i) If $\vec a=2\hat{i}-3\hat{j}+4\hat{k}$, then find the direction cosine of $\vec a$.**

1. Magnitude of $\vec a$. $|\vec a|=\sqrt{4+9+16}=\sqrt{29}$
2. Direction cosines are the components divided by the magnitude: $\cos\alpha=\dfrac{x}{|\vec r|}$, $\cos\beta=\dfrac{y}{|\vec r|}$, $\cos\gamma=\dfrac{z}{|\vec r|}$ (book 3.5.8). $\cos\alpha=\dfrac{2}{\sqrt{29}},\quad \cos\beta=\dfrac{-3}{\sqrt{29}},\quad \cos\gamma=\dfrac{4}{\sqrt{29}}$
3. Check: the sum of squares must be 1. $\dfrac{4+9+16}{29}=1$

\cos\alpha=\dfrac{2}{\sqrt{29}},\ \cos\beta=\dfrac{-3}{\sqrt{29}},\ \cos\gamma=\dfrac{4}{\sqrt{29}}

**(ii) If $\vec a=\hat{i}-2\hat{j}+3\hat{k}$; $\vec b=3\hat{i}-2\hat{j}+\hat{k}$ and $\vec c=7\hat{i}-\hat{j}+8\hat{k}$, then find the projection of $\vec a-\vec b$ along $\vec c$ and projection of $\vec b$ along $\vec c-\vec a$. Also find their vector projections.**

1. Projection of $\vec u$ along $\vec v$ is $\dfrac{\vec u\cdot\vec v}{|\vec v|}$, and the vector projection is this times the unit vector $\dfrac{\vec v}{|\vec v|}$, that is $\dfrac{\vec u\cdot\vec v}{|\vec v|^2}\vec v$ (book 3.5.12).
2. First pair: $\vec a-\vec b=-2\hat{i}+2\hat{k}$ along $\vec c$. $(\vec a-\vec b)\cdot\vec c=-14+0+16=2,\qquad |\vec c|^2=49+1+64=114$
3. Projection and vector projection. $\dfrac{2}{\sqrt{114}},\qquad \dfrac{2}{114}\vec c=\dfrac{7}{57}\hat{i}-\dfrac{1}{57}\hat{j}+\dfrac{8}{57}\hat{k}$
4. Second pair: $\vec c-\vec a=6\hat{i}+\hat{j}+5\hat{k}$ and $\vec b$ along it. $\vec b\cdot(\vec c-\vec a)=18-2+5=21,\qquad |\vec c-\vec a|^2=36+1+25=62$
5. Projection and vector projection. $\dfrac{21}{\sqrt{62}},\qquad \dfrac{21}{62}(6\hat{i}+\hat{j}+5\hat{k})=\dfrac{63}{31}\hat{i}+\dfrac{21}{62}\hat{j}+\dfrac{105}{62}\hat{k}$

\dfrac{2}{\sqrt{114}},\ \dfrac{21}{\sqrt{62}}

**Book answer.** (i) $\cos\alpha=\dfrac2{\sqrt{29}}$, $\cos\beta=\dfrac{-3}{\sqrt{29}}$, $\cos\gamma=\dfrac4{\sqrt{29}}$; (ii) $\dfrac{2}{\sqrt{114}}$; $\dfrac{21}{\sqrt{62}}$ (vector projections not printed)

### Q6

**Solution**

**(i) Three vertices of triangle are $A(0,-1,-2)$; $B(3,1,4)$ and $C(5,7,1)$. Show that $ABC$ is a right-angled triangle and find the other two angles.**

1. Side vectors (head minus tail). $\overrightarrow{AB}=(3,2,6),\quad \overrightarrow{BC}=(2,6,-3),\quad \overrightarrow{AC}=(5,8,3)$
2. Test for a right angle: try the dot product of the sides meeting at $B$, using $\overrightarrow{BA}=-\overrightarrow{AB}$. $\overrightarrow{BA}\cdot\overrightarrow{BC}=(-3)(2)+(-2)(6)+(-6)(-3)=-6-12+18=0$
3. The dot product is zero, so $BA\perp BC$: the angle at $B$ is $90^\circ$.
4. Lengths of the sides. $\begin{aligned}|AB|&=\sqrt{9+4+36}=7\\ |BC|&=\sqrt{4+36+9}=7\\ |AC|&=\sqrt{25+64+9}=\sqrt{98}=7\sqrt2\end{aligned}$
5. Angle at $A$. $\cos A=\dfrac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{|AB||AC|}=\dfrac{15+16+18}{(7)(7\sqrt2)}=\dfrac{49}{49\sqrt2}=\dfrac1{\sqrt2}\;\Rightarrow\;A=45^\circ$
6. Two sides $AB=BC$ are equal, so the angles opposite them are equal; also the angles add to $180^\circ$. $C=180^\circ-90^\circ-45^\circ=45^\circ$

\angle B=90^\circ,\quad \angle A=\angle C=45^\circ

**(ii) A vector $\vec r$ is equally inclined with the coordinate axes and $|\vec r|=5$. Find the vector $\vec r$.**

1. Equally inclined means the three direction angles are equal, so $\cos\alpha=\cos\beta=\cos\gamma=l$.
2. Use $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$ (book 3.5.9). $3l^2=1\;\Rightarrow\;l=\pm\dfrac1{\sqrt3}$
3. Components are $x=|\vec r|\cos\alpha$ and so on (Key facts, p. 93), with $|\vec r|=5$. $\vec r=\pm\dfrac{5}{\sqrt3}\hat{i}\pm\dfrac{5}{\sqrt3}\hat{j}\pm\dfrac{5}{\sqrt3}\hat{k}$

> **Note**
> With equal angles the three signs are the same:
>
> \pm\dfrac5{\sqrt3}(\hat i+\hat j+\hat k)
>
> . If the key's independent
>
> \pm
>
> signs are read as "equal in magnitude", the other sign patterns also make equal angles with the axes as lines.
>

\vec r=\pm\dfrac{5}{\sqrt3}\left(\hat{i}+\hat{j}+\hat{k}\right)

**Book answer.** (i) $45^\circ$, $45^\circ$; (ii) $\pm\dfrac5{\sqrt3}\hat{i}\pm\dfrac5{\sqrt3}\hat{j}\pm\dfrac5{\sqrt3}\hat{k}$

### Q7

**Solution**

**(i) If $\vec a,\vec b$ and $\vec c$ are three vectors such that $|\vec a|=2$; $|\vec b|=5$; $|\vec c|=4$ and $\vec a+\vec b+\vec c=\vec0$ then find the value of $\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a$.**

1. Dot the equation $\vec a+\vec b+\vec c=\vec0$ with itself. $(\vec a+\vec b+\vec c)\cdot(\vec a+\vec b+\vec c)=0$
2. Expand (distributive and commutative properties), using $\vec x\cdot\vec x=|\vec x|^2$. $|\vec a|^2+|\vec b|^2+|\vec c|^2+2(\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a)=0$
3. Substitute $4+25+16=45$ and solve. $45+2(\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a)=0\;\Rightarrow\;\vec a\cdot\vec b+\vec b\cdot\vec c+\vec c\cdot\vec a=-\dfrac{45}2$

-\dfrac{45}{2}

**(ii) For any vector $\vec r$ prove that $\vec r=(\vec r\cdot\hat{i})\hat{i}+(\vec r\cdot\hat{j})\hat{j}+(\vec r\cdot\hat{k})\hat{k}$.**

1. Write $\vec r$ in components. $\vec r=x\hat{i}+y\hat{j}+z\hat{k}$
2. Dot with each unit vector. Because $\hat i\cdot\hat i=1$ and $\hat i\cdot\hat j=\hat i\cdot\hat k=0$ (book 3.5.2), each dot product picks out one component. $\vec r\cdot\hat{i}=x,\qquad \vec r\cdot\hat{j}=y,\qquad \vec r\cdot\hat{k}=z$
3. Substitute these into the right side. $(\vec r\cdot\hat{i})\hat{i}+(\vec r\cdot\hat{j})\hat{j}+(\vec r\cdot\hat{k})\hat{k}=x\hat{i}+y\hat{j}+z\hat{k}=\vec r$

\vec r=(\vec r\cdot\hat{i})\hat{i}+(\vec r\cdot\hat{j})\hat{j}+(\vec r\cdot\hat{k})\hat{k}

**Book answer.** (i) $-\dfrac{45}{2}$

### Q8

The dot products of $\vec r$ with the vectors $\hat{i}+\hat{j}-3\hat{k}$; $\hat{i}+3\hat{j}-2\hat{k}$ and $2\hat{i}+\hat{j}+4\hat{k}$ are 0, 5 and 8 respectively. Find the vector $\vec r$.

**Solution**

1. Let $\vec r=x\hat{i}+y\hat{j}+z\hat{k}$ and write each dot product as an equation. $x+y-3z=0\ \ (1),\qquad x+3y-2z=5\ \ (2),\qquad 2x+y+4z=8\ \ (3)$
2. Subtract (1) from (2) to remove $x$. $2y+z=5\ \ (4)$
3. Subtract twice (1) from (3) to remove $x$. $-y+10z=8\ \ (5)$
4. From (4), $z=5-2y$. Put it in (5). $-y+50-20y=8\;\Rightarrow\;-21y=-42\;\Rightarrow\;y=2,\quad z=1$
5. Substitute in (1). $x+2-3=0\;\Rightarrow\;x=1$
6. Check (3): $2(1)+2+4(1)=8$. Correct.

\vec r=\hat{i}+2\hat{j}+\hat{k}

**Book answer.** $\vec r=\hat{i}+2\hat{j}+\hat{k}$

### Q9

Prove that for any non-zero vectors $\vec a$ and $\vec b$;

**Solution**

**(i) $\vec a\cdot\vec b=\dfrac14|\vec a+\vec b|^2-\dfrac14|\vec a-\vec b|^2$**

1. Expand $|\vec a+\vec b|^2$ using $|\vec x|^2=\vec x\cdot\vec x$ and the distributive property. $|\vec a+\vec b|^2=|\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2$
2. Expand $|\vec a-\vec b|^2$ in the same way. $|\vec a-\vec b|^2=|\vec a|^2-2\,\vec a\cdot\vec b+|\vec b|^2$
3. Subtract. The squares cancel. $|\vec a+\vec b|^2-|\vec a-\vec b|^2=4\,\vec a\cdot\vec b$
4. Divide by 4. $\vec a\cdot\vec b=\dfrac14|\vec a+\vec b|^2-\dfrac14|\vec a-\vec b|^2$

\vec a\cdot\vec b=\tfrac14|\vec a+\vec b|^2-\tfrac14|\vec a-\vec b|^2

**(ii) $|\vec a|^2+|\vec b|^2=\dfrac12|\vec a+\vec b|^2+\dfrac12|\vec a-\vec b|^2$**

1. Use the two expansions from part (i) and add them. The dot products cancel. $|\vec a+\vec b|^2+|\vec a-\vec b|^2=2|\vec a|^2+2|\vec b|^2$
2. Divide by 2. $|\vec a|^2+|\vec b|^2=\dfrac12|\vec a+\vec b|^2+\dfrac12|\vec a-\vec b|^2$

> **Intuition**
> This is the parallelogram law: the sum of the squares of the diagonals is twice the sum of the squares of two adjacent sides.
>

|\vec a|^2+|\vec b|^2=\tfrac12|\vec a+\vec b|^2+\tfrac12|\vec a-\vec b|^2

### Q10

**Solution**

**(i) If the sum of two unit vectors is a unit vector, show that magnitude of their difference is $\sqrt3$.**

1. Let $\hat a$ and $\hat b$ be the unit vectors, so $|\hat a|=|\hat b|=1$, and $|\hat a+\hat b|=1$.
2. Square the magnitude of the sum and expand. $|\hat a+\hat b|^2=|\hat a|^2+2\,\hat a\cdot\hat b+|\hat b|^2=2+2\,\hat a\cdot\hat b=1\;\Rightarrow\;\hat a\cdot\hat b=-\dfrac12$
3. Expand the square of the difference and use this value. $|\hat a-\hat b|^2=2-2\,\hat a\cdot\hat b=2-2\left(-\dfrac12\right)=3$
4. Take the square root (a magnitude is positive). $|\hat a-\hat b|=\sqrt3$

|\hat a-\hat b|=\sqrt3

**(ii) Show that angle in a semi-circle is a right angle.**

1. Let $O$ be the centre, $A$ and $B$ the ends of a diameter, $P$ any point on the circle. Take $O$ as origin and let $\overrightarrow{OB}=\vec a$. Then $\overrightarrow{OA}=-\vec a$, and let $\overrightarrow{OP}=\vec p$ with $|\vec p|=|\vec a|$ (both are radii).
2. Find the vectors $\overrightarrow{PA}$ and $\overrightarrow{PB}$ (head minus tail). $\overrightarrow{PA}=-\vec a-\vec p,\qquad \overrightarrow{PB}=\vec a-\vec p$
3. Dot product. $\overrightarrow{PA}\cdot\overrightarrow{PB}=-(\vec a+\vec p)\cdot(\vec a-\vec p)=-\left(|\vec a|^2-|\vec p|^2\right)$
4. Both are radii, so $|\vec a|=|\vec p|$ and the dot product is zero. $\overrightarrow{PA}\cdot\overrightarrow{PB}=0$
5. So $PA\perp PB$: the angle $APB$ is $90^\circ$.


![Semicircle on diameter AB with centre O and a point P on the arc joined to A and B, with a right angle mark at P.](images/unit-3-vectors-in-space-fig46.svg)

*AB is a diameter with centre O , and P is any point on the semicircle. The angle APB (heavy lines) is shown to be a right angle.*


\overrightarrow{PA}\cdot\overrightarrow{PB}=0\ \Rightarrow\ \angle APB=90^\circ

### Q11

**Solution**

**(i) Prove that altitudes of a triangle are concurrent.**

1. Let two altitudes, from $A$ and from $B$, meet at $H$. Take $H$ as the origin and let the position vectors of $A,B,C$ be $\vec a,\vec b,\vec c$. So $\overrightarrow{HA}=\vec a$, $\overrightarrow{HB}=\vec b$, $\overrightarrow{HC}=\vec c$.
2. $HA$ is the altitude from $A$, so it is perpendicular to $BC$. Use $\overrightarrow{BC}=\vec c-\vec b$ and the zero dot product. $\vec a\cdot(\vec c-\vec b)=0\;\Rightarrow\;\vec a\cdot\vec c=\vec a\cdot\vec b\ \ (1)$
3. $HB$ is the altitude from $B$, so it is perpendicular to $CA$, with $\overrightarrow{CA}=\vec a-\vec c$. $\vec b\cdot(\vec a-\vec c)=0\;\Rightarrow\;\vec b\cdot\vec a=\vec b\cdot\vec c\ \ (2)$
4. The dot product is commutative, so (1) and (2) give $\vec a\cdot\vec c=\vec b\cdot\vec c$. Rearrange. $\vec c\cdot(\vec a-\vec b)=0$
5. Since $\vec a-\vec b=\overrightarrow{BA}$, this says $HC\perp AB$. So the line $HC$ is the altitude from $C$, and it passes through $H$.
6. All three altitudes pass through $H$: they are concurrent.


![Triangle ABC with its three altitudes drawn dashed meeting at the point H.](images/unit-3-vectors-in-space-fig47.svg)

*The three altitudes (dashed) of triangle ABC pass through one point H .*


\overrightarrow{HC}\cdot\overrightarrow{AB}=0\ \Rightarrow\ \text{the three altitudes meet at }H

**(ii) Prove that angle bisectors of triangle are concurrent.**

1. Let $a,b,c$ be the lengths of the sides $BC,CA,AB$ opposite to $A,B,C$, and $\vec A,\vec B,\vec C$ the position vectors of the vertices from any origin.
2. The vector $\hat u=\dfrac{\overrightarrow{AB}}{c}+\dfrac{\overrightarrow{AC}}{b}$ is the sum of two unit vectors from $A$ along the two sides. The diagonal of a rhombus bisects its angle, so $\hat u$ lies along the bisector of angle $A$.
3. Define the point $I$ by its position vector. $\vec I=\dfrac{a\vec A+b\vec B+c\vec C}{a+b+c}$
4. Find $\overrightarrow{AI}$ (head minus tail). Use $a+b+c$ for the denominator and write $a\vec A+b\vec A+c\vec A$ for $(a+b+c)\vec A$. $\overrightarrow{AI}=\dfrac{b(\vec B-\vec A)+c(\vec C-\vec A)}{a+b+c}=\dfrac{bc}{a+b+c}\left(\dfrac{\overrightarrow{AB}}{c}+\dfrac{\overrightarrow{AC}}{b}\right)$
5. So $\overrightarrow{AI}$ is a scalar multiple of $\hat u$: $I$ lies on the bisector of angle $A$.
6. The expression for $\vec I$ is symmetric in the three vertices, so the same argument at $B$ and at $C$ shows $I$ lies on the other two bisectors. The three bisectors are concurrent at $I$.

\vec I=\dfrac{a\vec A+b\vec B+c\vec C}{a+b+c}\ \text{lies on all three bisectors}

### Q12

**Solution**

**(i) Prove that $\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$.**

1. Use the unit vectors of book Example 13: $\hat u$ makes angle $\alpha$ with the $x$-axis and $\hat v$ makes angle $-\beta$ (measured clockwise). The angle between them is $\alpha-(-\beta)=\alpha+\beta$. $\hat u=\cos\alpha\,\hat{i}+\sin\alpha\,\hat{j},\qquad \hat v=\cos(-\beta)\hat{i}+\sin(-\beta)\hat{j}=\cos\beta\,\hat{i}-\sin\beta\,\hat{j}$
2. Dot product in components. $\hat u\cdot\hat v=\cos\alpha\cos\beta-\sin\alpha\sin\beta\ \ (1)$
3. Dot product by definition, with $|\hat u|=|\hat v|=1$. $\hat u\cdot\hat v=(1)(1)\cos(\alpha+\beta)\ \ (2)$
4. Compare (1) and (2). $\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$

\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta

**(ii) With usual notations for a triangle $ABC$; prove that $c^2=a^2+b^2-2ab\cos\gamma$ and $b=a\cos\gamma+c\cos\alpha$.**

1. Take the sides as vectors head to tail (figure): $\vec c=\overrightarrow{AB}$, $\vec a=\overrightarrow{BC}$, $\vec b=\overrightarrow{CA}$. Going round the triangle returns to the start. $\vec a+\vec b+\vec c=\vec0$
2. **First formula.** Write $\vec c=-(\vec a+\vec b)$ and square (dot with itself). $c^2=|\vec a+\vec b|^2=a^2+b^2+2\,\vec a\cdot\vec b$
3. The angle between $\vec a=\overrightarrow{BC}$ and $\vec b=\overrightarrow{CA}$, placed head to tail, is $180^\circ-\gamma$, and $\cos(180^\circ-\gamma)=-\cos\gamma$ (as in book Example 14). $\vec a\cdot\vec b=ab\cos(180^\circ-\gamma)=-ab\cos\gamma$
4. Substitute. $c^2=a^2+b^2-2ab\cos\gamma$
5. **Second formula.** Write $\vec b=-\vec a-\vec c$ and dot with $\vec b$. $\vec b\cdot\vec b=-\vec a\cdot\vec b-\vec c\cdot\vec b$
6. The angle between $\vec a,\vec b$ is $180^\circ-\gamma$ and between $\vec c=\overrightarrow{AB}$ and $\vec b=\overrightarrow{CA}$ is $180^\circ-\alpha$. $b^2=-ab\cos(180^\circ-\gamma)-cb\cos(180^\circ-\alpha)=ab\cos\gamma+bc\cos\alpha$
7. Divide by $b$. $b=a\cos\gamma+c\cos\alpha$


![Triangle ABC with side vectors c, a, b drawn head to tail around the triangle and the angles alpha, beta, gamma at the vertices.](images/unit-3-vectors-in-space-fig48.svg)

*Triangle ABC with \vec c=\overrightarrow{AB} , \vec a=\overrightarrow{BC} , \vec b=\overrightarrow{CA} taken head to tail; a,b,c are the side lengths and \alpha,\beta,\gamma the angles at A,B,C .*


c^2=a^2+b^2-2ab\cos\gamma,\qquad b=a\cos\gamma+c\cos\alpha

### Q13

**Solution**

**(i) The resultant of two vectors $\vec a$ and $\vec b$ is perpendicular to $\vec a$ and $|\vec a|=\dfrac1{\sqrt7}|\vec b|$. Show that resultant of $7\vec a$ and $\vec b$ is perpendicular to $\vec b$.**

1. The resultant is $\vec a+\vec b$. It is perpendicular to $\vec a$, so the dot product is zero. $(\vec a+\vec b)\cdot\vec a=0\;\Rightarrow\;|\vec a|^2+\vec a\cdot\vec b=0\;\Rightarrow\;\vec a\cdot\vec b=-|\vec a|^2$
2. The condition $|\vec a|=\dfrac{1}{\sqrt7}|\vec b|$ gives, after squaring, $|\vec b|^2=7|\vec a|^2$
3. Dot the new resultant $7\vec a+\vec b$ with $\vec b$ and substitute both results. $(7\vec a+\vec b)\cdot\vec b=7\,\vec a\cdot\vec b+|\vec b|^2=-7|\vec a|^2+7|\vec a|^2=0$
4. The dot product is zero, so $7\vec a+\vec b\perp\vec b$.

(7\vec a+\vec b)\cdot\vec b=0

**(ii) Prove that $\hat a+\hat b$ is equally inclined with $\vec a$ and $\vec b$.**

1. Let $\theta_1,\theta_2$ be the angles of $\hat a+\hat b$ with $\vec a$ and $\vec b$. The direction of $\vec a$ is $\hat a$ and of $\vec b$ is $\hat b$, so use the unit vectors. Let $\vec s=\hat a+\hat b$.
2. Angle with $\hat a$, using $\hat a\cdot\hat a=1$. $\cos\theta_1=\dfrac{\vec s\cdot\hat a}{|\vec s|}=\dfrac{\hat a\cdot\hat a+\hat b\cdot\hat a}{|\vec s|}=\dfrac{1+\hat a\cdot\hat b}{|\vec s|}$
3. Angle with $\hat b$. $\cos\theta_2=\dfrac{\vec s\cdot\hat b}{|\vec s|}=\dfrac{\hat a\cdot\hat b+\hat b\cdot\hat b}{|\vec s|}=\dfrac{1+\hat a\cdot\hat b}{|\vec s|}$
4. The two cosines are equal and $0^\circ\le\theta\le180^\circ$, so $\theta_1=\theta_2$.

\theta_1=\theta_2

### Q14

A force of $\vec F=3\hat{i}-5\hat{j}+7\hat{k}$ newtons is applied on a body and moves it at a distance of 14 meters in the direction of the vector $\hat{i}-3\hat{j}+\hat{k}$. How much work is done?

**Solution**

1. Work done is $W=\vec F\cdot\vec S$ (book 3.5.13), where $\vec S$ is the displacement vector. Its direction is that of $\hat{i}-3\hat{j}+\hat{k}$ and its length is 14 m.
2. Unit vector in the given direction. $\left|\hat{i}-3\hat{j}+\hat{k}\right|=\sqrt{1+9+1}=\sqrt{11},\qquad \hat n=\dfrac{\hat{i}-3\hat{j}+\hat{k}}{\sqrt{11}}$
3. Displacement vector (magnitude times unit vector). $\vec S=14\hat n=\dfrac{14}{\sqrt{11}}\left(\hat{i}-3\hat{j}+\hat{k}\right)$
4. Dot product. $W=\vec F\cdot\vec S=\dfrac{14}{\sqrt{11}}\left[(3)(1)+(-5)(-3)+(7)(1)\right]=\dfrac{14\times25}{\sqrt{11}}$
5. Simplify. $W=\dfrac{350}{\sqrt{11}}\ \text{J}\approx105.5\ \text{J}$

W=\dfrac{350}{\sqrt{11}}\ \mathrm{J}

**Book answer.** $\dfrac{350}{\sqrt{11}}$ joules

### Q15

Find the work done by the forces $2\hat{i}+3\hat{j}-\hat{k}$ and $3\hat{i}+7\hat{j}+4\hat{k}$ acting on a particle in moving from point $P$ to $Q$ with position vectors $\hat{i}-3\hat{j}+\tfrac32\hat{k}$ and $2\hat{i}-\hat{j}+\tfrac52\hat{k}$.

**Solution**

1. Both forces act on the particle, so the total force is their vector sum (the resultant). $\vec F=(2+3)\hat{i}+(3+7)\hat{j}+(-1+4)\hat{k}=5\hat{i}+10\hat{j}+3\hat{k}$
2. Displacement from $P$ to $Q$ (head minus tail). $\vec S=\overrightarrow{PQ}=(2-1)\hat{i}+(-1+3)\hat{j}+\left(\tfrac52-\tfrac32\right)\hat{k}=\hat{i}+2\hat{j}+\hat{k}$
3. Work done $W=\vec F\cdot\vec S$ (the sum of the works of the two forces). $W=(5)(1)+(10)(2)+(3)(1)=5+20+3=28$

W=28\ \text{units}

**Book answer.** 28 units

### Q16

A box is dragged on the surface of a floor by a string that is applying a force of $30\,\mathrm{N}$ at an angle of $30^\circ$ with the floor. Find the work done by the force when the box is displaced up-to a distance of 10 meters.

**Solution**


![Box on a floor pulled by a string with a force of 30 newtons at 30 degrees to the floor; displacement arrow of 10 metres below the floor.](images/unit-3-vectors-in-space-fig49.svg)

*The force F=30\,\mathrm{N} (heavy) makes 30^\circ with the floor, and the box is displaced s=10\,\mathrm{m} along the floor.*


1. Work done by a constant force is $W=\vec F\cdot\vec S=|\vec F||\vec S|\cos\theta$ (book 3.5.13), where $\theta$ is the angle between force and displacement. The displacement is along the floor, so $\theta=30^\circ$.
2. Substitute $|\vec F|=30\,\mathrm{N}$, $|\vec S|=10\,\mathrm{m}$ and $\cos30^\circ=\dfrac{\sqrt3}{2}$. $W=(30)(10)\cos30^\circ=300\times\dfrac{\sqrt3}{2}$
3. Simplify. $W=150\sqrt3\ \text{J}\approx259.8\ \text{J}$

W=150\sqrt3\ \mathrm{J}

**Book answer.** $150\sqrt3$

## Exercise 3.3p. 105–107

The cross (vector) product: expand $\vec a\times\vec b$ as a determinant, then use $|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta$ for angles and areas, and $\vec M=\vec r\times\vec F$ for the moment of a force.

### Q1

For the following vectors, find $\vec a\times\vec b$ and $\vec b\times\vec a$ and prove that $\vec a\times\vec b=-\vec b\times\vec a$.

**Solution**

**Method.** $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}$. Swapping two rows of a determinant changes its sign, so $\vec b\times\vec a=-\vec a\times\vec b$ (anti-commutative, book 3.6.1).

**(i) $\vec a=2\hat{i}+\hat{j}-\hat{k}$; $\vec b=\hat{i}-3\hat{j}+7\hat{k}$**

1. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\2&1&-1\\1&-3&7\end{vmatrix}$
2. Expand along the first row. The middle term has a minus sign. $\vec a\times\vec b=(1\cdot7-(-1)\cdot(-3))\hat{i}-(2\cdot7-(-1)\cdot1)\hat{j}+(2\cdot(-3)-1\cdot1)\hat{k}$
3. Evaluate the brackets. $\vec a\times\vec b=4\hat{i}-15\hat{j}-7\hat{k}$
4. Now $\vec b\times\vec a$: interchange the two rows of the determinant (rows 2 and 3 swap). $\vec b\times\vec a=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\1&-3&7\\2&1&-1\end{vmatrix}$
5. Expand and evaluate. $\vec b\times\vec a=((-3)\cdot(-1)-7\cdot1)\hat{i}-(1\cdot(-1)-7\cdot2)\hat{j}+(1\cdot1-(-3)\cdot2)\hat{k}=-4\hat{i}+15\hat{j}+7\hat{k}$
6. Compare: every component of $\vec b\times\vec a$ is the negative of the matching component of $\vec a\times\vec b$. $\vec a\times\vec b=4\hat{i}-15\hat{j}-7\hat{k}=-\left(-4\hat{i}+15\hat{j}+7\hat{k}\right)=-\vec b\times\vec a$

\vec a\times\vec b=4\hat{i}-15\hat{j}-7\hat{k},\quad \vec b\times\vec a=-4\hat{i}+15\hat{j}+7\hat{k}

**(ii) $\vec a=7\hat{i}+3\hat{j}+9\hat{k}$; $\vec b=2\hat{i}-3\hat{j}+\hat{k}$**

1. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\7&3&9\\2&-3&1\end{vmatrix}$
2. Expand along the first row. The middle term has a minus sign. $\vec a\times\vec b=(3\cdot1-9\cdot(-3))\hat{i}-(7\cdot1-9\cdot2)\hat{j}+(7\cdot(-3)-3\cdot2)\hat{k}$
3. Evaluate the brackets. $\vec a\times\vec b=30\hat{i}+11\hat{j}-27\hat{k}$
4. Now $\vec b\times\vec a$: interchange the two rows of the determinant (rows 2 and 3 swap). $\vec b\times\vec a=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\2&-3&1\\7&3&9\end{vmatrix}$
5. Expand and evaluate. $\vec b\times\vec a=((-3)\cdot9-1\cdot3)\hat{i}-(2\cdot9-1\cdot7)\hat{j}+(2\cdot3-(-3)\cdot7)\hat{k}=-30\hat{i}-11\hat{j}+27\hat{k}$
6. Compare: every component of $\vec b\times\vec a$ is the negative of the matching component of $\vec a\times\vec b$. $\vec a\times\vec b=30\hat{i}+11\hat{j}-27\hat{k}=-\left(-30\hat{i}-11\hat{j}+27\hat{k}\right)=-\vec b\times\vec a$

\vec a\times\vec b=30\hat{i}+11\hat{j}-27\hat{k},\quad \vec b\times\vec a=-30\hat{i}-11\hat{j}+27\hat{k}

**(iii) $\vec a=\hat{i}-2\hat{k}$; $\vec b=3\hat{i}+2\hat{j}$**

1. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\1&0&-2\\3&2&0\end{vmatrix}$
2. Expand along the first row. The middle term has a minus sign. $\vec a\times\vec b=(0\cdot0-(-2)\cdot2)\hat{i}-(1\cdot0-(-2)\cdot3)\hat{j}+(1\cdot2-0\cdot3)\hat{k}$
3. Evaluate the brackets. $\vec a\times\vec b=4\hat{i}-6\hat{j}+2\hat{k}$
4. Now $\vec b\times\vec a$: interchange the two rows of the determinant (rows 2 and 3 swap). $\vec b\times\vec a=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\3&2&0\\1&0&-2\end{vmatrix}$
5. Expand and evaluate. $\vec b\times\vec a=(2\cdot(-2)-0\cdot0)\hat{i}-(3\cdot(-2)-0\cdot1)\hat{j}+(3\cdot0-2\cdot1)\hat{k}=-4\hat{i}+6\hat{j}-2\hat{k}$
6. Compare: every component of $\vec b\times\vec a$ is the negative of the matching component of $\vec a\times\vec b$. $\vec a\times\vec b=4\hat{i}-6\hat{j}+2\hat{k}=-\left(-4\hat{i}+6\hat{j}-2\hat{k}\right)=-\vec b\times\vec a$

\vec a\times\vec b=4\hat{i}-6\hat{j}+2\hat{k},\quad \vec b\times\vec a=-4\hat{i}+6\hat{j}-2\hat{k}

**Book answer.** $\vec a\times\vec b$: (i) $(4,-15,-7)$; (ii) $(30,11,-27)$; (iii) $(4,-6,2)$

### Q2

For the following vectors, find $\vec a\times\vec b$ and prove that $\vec a\times\vec b$ is perpendicular to both $\vec a$ and $\vec b$.

**Solution**

**(i) $\vec a=3\hat{i}-6\hat{j}+2\hat{k}$; $\vec b=2\hat{i}-3\hat{j}+4\hat{k}$**

1. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\3&-6&2\\2&-3&4\end{vmatrix}$
2. Expand along the first row. The middle term has a minus sign. $\vec a\times\vec b=((-6)\cdot4-2\cdot(-3))\hat{i}-(3\cdot4-2\cdot2)\hat{j}+(3\cdot(-3)-(-6)\cdot2)\hat{k}$
3. Evaluate the brackets. $\vec a\times\vec b=-18\hat{i}-8\hat{j}+3\hat{k}$
4. A vector is perpendicular to another when their dot product is zero (book 3.5.4). Test with $\vec a$. $(\vec a\times\vec b)\cdot\vec a=(-18)(3)+(-8)(-6)+(3)(2)=0$
5. Test with $\vec b$. $(\vec a\times\vec b)\cdot\vec b=(-18)(2)+(-8)(-3)+(3)(4)=0$
6. Both dot products are zero, so $\vec a\times\vec b$ is perpendicular to both $\vec a$ and $\vec b$.

\vec a\times\vec b=-18\hat{i}-8\hat{j}+3\hat{k}

**(ii) $\vec a=4\hat{i}-2\hat{j}+3\hat{k}$; $\vec b=\hat{i}+\hat{j}-3\hat{k}$**

1. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\4&-2&3\\1&1&-3\end{vmatrix}$
2. Expand along the first row. The middle term has a minus sign. $\vec a\times\vec b=((-2)\cdot(-3)-3\cdot1)\hat{i}-(4\cdot(-3)-3\cdot1)\hat{j}+(4\cdot1-(-2)\cdot1)\hat{k}$
3. Evaluate the brackets. $\vec a\times\vec b=3\hat{i}+15\hat{j}+6\hat{k}$
4. A vector is perpendicular to another when their dot product is zero (book 3.5.4). Test with $\vec a$. $(\vec a\times\vec b)\cdot\vec a=(3)(4)+(15)(-2)+(6)(3)=0$
5. Test with $\vec b$. $(\vec a\times\vec b)\cdot\vec b=(3)(1)+(15)(1)+(6)(-3)=0$
6. Both dot products are zero, so $\vec a\times\vec b$ is perpendicular to both $\vec a$ and $\vec b$.

\vec a\times\vec b=3\hat{i}+15\hat{j}+6\hat{k}

**Book answer.** (i) $(-18,-8,3)$; (ii) $(3,15,6)$

### Q3

For the following vectors, find the value of the sine of the angle between them.

**Solution**

**(i) $\vec a=2\hat{i}-4\hat{j}+3\hat{k}$; $\vec b=\hat{i}-3\hat{j}+4\hat{k}$**

1. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\2&-4&3\\1&-3&4\end{vmatrix}$
2. Expand along the first row. The middle term has a minus sign. $\vec a\times\vec b=((-4)\cdot4-3\cdot(-3))\hat{i}-(2\cdot4-3\cdot1)\hat{j}+(2\cdot(-3)-(-4)\cdot1)\hat{k}$
3. Evaluate the brackets. $\vec a\times\vec b=-7\hat{i}-5\hat{j}-2\hat{k}$
4. Magnitude of the cross product. $|\vec a\times\vec b|=\sqrt{(-7)^2+(-5)^2+(-2)^2}=\sqrt{78}$
5. Magnitudes of the vectors. $|\vec a|=\sqrt{29},\qquad |\vec b|=\sqrt{26}$
6. From $|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta$ (book 3.6.7): $\sin\theta=\dfrac{|\vec a\times\vec b|}{|\vec a||\vec b|}=\dfrac{\sqrt{78}}{\sqrt{29}\sqrt{26}}$

\sin\theta=\dfrac{\sqrt{78}}{\sqrt{29}\sqrt{26}}

**(ii) $\vec a=4\hat{i}-3\hat{j}+2\hat{k}$; $\vec b=3\hat{i}-7\hat{j}+5\hat{k}$**

1. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\4&-3&2\\3&-7&5\end{vmatrix}$
2. Expand along the first row. The middle term has a minus sign. $\vec a\times\vec b=((-3)\cdot5-2\cdot(-7))\hat{i}-(4\cdot5-2\cdot3)\hat{j}+(4\cdot(-7)-(-3)\cdot3)\hat{k}$
3. Evaluate the brackets. $\vec a\times\vec b=-\hat{i}-14\hat{j}-19\hat{k}$
4. Magnitude of the cross product. $|\vec a\times\vec b|=\sqrt{(-1)^2+(-14)^2+(-19)^2}=\sqrt{558}$
5. Magnitudes of the vectors. $|\vec a|=\sqrt{29},\qquad |\vec b|=\sqrt{83}$
6. From $|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta$ (book 3.6.7): $\sin\theta=\dfrac{|\vec a\times\vec b|}{|\vec a||\vec b|}=\dfrac{3\sqrt{62}}{\sqrt{29}\sqrt{83}}$

\sin\theta=\dfrac{3\sqrt{62}}{\sqrt{29}\sqrt{83}}

**Book answer.** (i) $\dfrac{\sqrt{78}}{\sqrt{29}\sqrt{26}}$; (ii) $\dfrac{3\sqrt{62}}{\sqrt{29}\sqrt{83}}$

**Note.** In part (ii), $|\vec a\times\vec b|=\sqrt{558}=3\sqrt{62}$ because $558=9\times62$.

### Q4

**Solution**

**(i) Find a vector of magnitude 5 and perpendicular to both the vectors $\vec a=3\hat{i}-2\hat{j}+5\hat{k}$ and $\vec b=8\hat{i}-2\hat{j}+\hat{k}$.**

1. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\3&-2&5\\8&-2&1\end{vmatrix}$
2. Expand along the first row. The middle term has a minus sign. $\vec a\times\vec b=((-2)\cdot1-5\cdot(-2))\hat{i}-(3\cdot1-5\cdot8)\hat{j}+(3\cdot(-2)-(-2)\cdot8)\hat{k}$
3. Evaluate the brackets. $\vec a\times\vec b=8\hat{i}+37\hat{j}+10\hat{k}$
4. $\vec a\times\vec b$ is perpendicular to both vectors (book 3.6.1). Find its magnitude. $|\vec a\times\vec b|=\sqrt{64+1369+100}=\sqrt{1533}$
5. Unit vector along $\vec a\times\vec b$. $\hat n=\dfrac{8\hat{i}+37\hat{j}+10\hat{k}}{\sqrt{1533}}$
6. Multiply by 5. (The opposite vector $-5\hat n$ also works.) $5\hat n=\dfrac{40}{\sqrt{1533}}\hat{i}+\dfrac{185}{\sqrt{1533}}\hat{j}+\dfrac{50}{\sqrt{1533}}\hat{k}$

\pm\left(\dfrac{40}{\sqrt{1533}}\hat{i}+\dfrac{185}{\sqrt{1533}}\hat{j}+\dfrac{50}{\sqrt{1533}}\hat{k}\right)

**(ii) Express the vector $5\hat{i}+2\hat{j}-3\hat{k}$ as a sum of two vectors one of which is parallel and other is perpendicular to the vector $2\hat{i}-\hat{j}+3\hat{k}$.**

1. Let $\vec v=5\hat{i}+2\hat{j}-3\hat{k}$ and $\vec d=2\hat{i}-\hat{j}+3\hat{k}$. Write $\vec v=\vec v_\parallel+\vec v_\perp$ where $\vec v_\parallel$ is along $\vec d$.
2. The parallel part is the vector projection of $\vec v$ on $\vec d$: $\vec v_\parallel=\dfrac{\vec v\cdot\vec d}{|\vec d|^2}\vec d$ (book 3.5.12). $\vec v\cdot\vec d=10-2-9=-1,\qquad |\vec d|^2=4+1+9=14$
3. Parallel part. $\vec v_\parallel=-\dfrac1{14}\left(2\hat{i}-\hat{j}+3\hat{k}\right)=-\dfrac17\hat{i}+\dfrac1{14}\hat{j}-\dfrac3{14}\hat{k}$
4. The perpendicular part is what is left, $\vec v_\perp=\vec v-\vec v_\parallel$. $\vec v_\perp=\left(5+\dfrac17\right)\hat{i}+\left(2-\dfrac1{14}\right)\hat{j}+\left(-3+\dfrac3{14}\right)\hat{k}=\dfrac{36}{7}\hat{i}+\dfrac{27}{14}\hat{j}-\dfrac{39}{14}\hat{k}$
5. Check: $\vec v_\perp\cdot\vec d=\dfrac{72}{7}-\dfrac{27}{14}-\dfrac{117}{14}=\dfrac{144-27-117}{14}=0$, so it is perpendicular to $\vec d$.


![A vector v drawn from O, resolved into a component along the dashed direction d and a component perpendicular to d.](images/unit-3-vectors-in-space-fig50.svg)

*The vector \vec v=5\hat{i}+2\hat{j}-3\hat{k} split into a part along \vec d and a part perpendicular to \vec d (heavy). The two parts add to \vec v .*


\vec v=\left(-\tfrac17\hat{i}+\tfrac1{14}\hat{j}-\tfrac3{14}\hat{k}\right)+\left(\tfrac{36}{7}\hat{i}+\tfrac{27}{14}\hat{j}-\tfrac{39}{14}\hat{k}\right)

**Book answer.** (i) $\left(\dfrac{40}{\sqrt{1533}},\dfrac{185}{\sqrt{1533}},\dfrac{50}{\sqrt{1533}}\right)$; (ii) parallel $-\dfrac15\hat{i}+\dfrac1{10}\hat{j}-\dfrac3{10}\hat{k}$, perpendicular $\dfrac{26}5\hat{i}+\dfrac{19}{10}\hat{j}-\dfrac{27}{10}\hat{k}$

**Note.** Part (ii) disagrees with the key. The parallel part must be $\dfrac{\vec v\cdot\vec d}{|\vec d|^2}\vec d$ and $|\vec d|^2=14$ (the key effectively divides by 10). The key's two parts do add up to $\vec v$, but its "perpendicular" part has dot product $\tfrac25$ with $\vec d$, not 0, so it is not perpendicular. Our parts add to $\vec v$ and the dot product of the perpendicular part with $\vec d$ is 0.

### Q5

**Solution**

**(i) Prove the Lagrange identity $|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2$.**

1. Let $\theta$ be the angle between $\vec a$ and $\vec b$. Square $|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta$ (book 3.6.7). $|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2\sin^2\theta$
2. Use $\sin^2\theta=1-\cos^2\theta$. $|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-|\vec a|^2|\vec b|^2\cos^2\theta$
3. Since $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta$, the last term is $(\vec a\cdot\vec b)^2$. $|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2$

|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2

**(ii) For the vectors $\vec a=\hat{i}-2\hat{j}$, $\vec b=2\hat{i}+\hat{k}$ and $\vec c=3\hat{j}+2\hat{k}$, find a vector $\vec d$ which is perpendicular to both $\vec a$ and $\vec b$. It is given that $\vec c\cdot\vec d=1$.**

1. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\1&-2&0\\2&0&1\end{vmatrix}$
2. Expand along the first row. The middle term has a minus sign. $\vec a\times\vec b=((-2)\cdot1-0\cdot0)\hat{i}-(1\cdot1-0\cdot2)\hat{j}+(1\cdot0-(-2)\cdot2)\hat{k}$
3. Evaluate the brackets. $\vec a\times\vec b=-2\hat{i}-\hat{j}+4\hat{k}$
4. A vector perpendicular to both $\vec a$ and $\vec b$ is parallel to $\vec a\times\vec b$. So $\vec d=t(\vec a\times\vec b)$ for some scalar $t$. $\vec d=t\left(-2\hat{i}-\hat{j}+4\hat{k}\right)$
5. Use the condition $\vec c\cdot\vec d=1$ to find $t$. $\vec c\cdot\vec d=t\left[(0)(-2)+(3)(-1)+(2)(4)\right]=5t=1\;\Rightarrow\;t=\dfrac15$
6. Substitute $t$. $\vec d=-\dfrac25\hat{i}-\dfrac15\hat{j}+\dfrac45\hat{k}$

\vec d=-\dfrac25\hat{i}-\dfrac15\hat{j}+\dfrac45\hat{k}

**Book answer.** (ii) $\vec d=-\dfrac25\hat{i}-\dfrac15\hat{j}+\dfrac45\hat{k}$

### Q6

**Solution**

**(i) Find the vector $\vec b$ such that $\vec a\times\vec b=\vec c$ and $\vec a\cdot\vec b=3$; where $\vec a=\hat{i}-2\hat{j}+3\hat{k}$ and $\vec c=\hat{i}+\hat{j}-\hat{k}$.**

1. The vector $\vec a\times\vec b$ is perpendicular to $\vec a$, so a solution can exist only if $\vec c\cdot\vec a=0$. Test this. $\vec c\cdot\vec a=(1)(1)+(1)(-2)+(-1)(3)=-4\neq0$
2. So $\vec c$ is not perpendicular to $\vec a$, and no vector $\vec b$ satisfies $\vec a\times\vec b=\vec c$.
3. To see what the usual method gives, take $\vec a\times(\vec a\times\vec b)=\vec a(\vec a\cdot\vec b)-\vec b|\vec a|^2$. With $\vec a\times\vec c=-\hat{i}+4\hat{j}+3\hat{k}$ and $|\vec a|^2=14$ this gives $\vec b=\dfrac{3\vec a-\vec a\times\vec c}{14}=\dfrac27\hat{i}-\dfrac57\hat{j}+\dfrac37\hat{k}$
4. But then $\vec a\times\vec b=\tfrac97\hat{i}+\tfrac37\hat{j}-\tfrac17\hat{k}\neq\vec c$, confirming there is no solution.

\text{no such vector }\vec b\text{ exists (as printed)}

**(ii) If $\vec a\times\vec b=\vec c\times\vec d$ and $\vec a\times\vec c=\vec b\times\vec d$, show that $\vec a-\vec d$ is parallel to $\vec b-\vec c$; where $\vec a\neq\vec d$ and $\vec b\neq\vec c$.**

1. Two non-zero vectors are parallel when their cross product is zero (book 3.6.5). Find $(\vec a-\vec d)\times(\vec b-\vec c)$ using the distributive law (book 3.6.6). $(\vec a-\vec d)\times(\vec b-\vec c)=\vec a\times\vec b-\vec a\times\vec c-\vec d\times\vec b+\vec d\times\vec c$
2. Reverse $\vec d\times\vec b=-\vec b\times\vec d$ and $\vec d\times\vec c=-\vec c\times\vec d$ (anti-commutative). $=\vec a\times\vec b-\vec a\times\vec c+\vec b\times\vec d-\vec c\times\vec d$
3. Group as $(\vec a\times\vec b-\vec c\times\vec d)-(\vec a\times\vec c-\vec b\times\vec d)$. Both brackets are zero by the given conditions. $=\vec0-\vec0=\vec0$
4. The cross product is zero and both vectors are non-zero, so $\vec a-\vec d\parallel\vec b-\vec c$.

(\vec a-\vec d)\times(\vec b-\vec c)=\vec0\ \Rightarrow\ \vec a-\vec d\parallel\vec b-\vec c

**Book answer.** (i) the key prints "$\vec a=\hat{i}+2\hat{j}+3\hat{k}$"

**Note.** Part (i) as printed has no solution because $\vec a\times\vec b$ is always perpendicular to $\vec a$, while $\vec c\cdot\vec a=-4$. The key's vector $\hat{i}+2\hat{j}+3\hat{k}$ does not work either: it gives $\vec a\cdot\vec b=6$ and $\vec a\times\vec b=-12\hat{i}+4\hat{k}$. One of the printed vectors is probably a misprint.

### Q7

**Solution**

**(i) For a non-zero vector $\vec a$ if $\vec a\cdot\vec b=\vec a\cdot\vec c$ and $\vec a\times\vec b=\vec a\times\vec c$ then show that $\vec b=\vec c$.**

1. Move everything to one side and use the distributive laws for the dot and the cross product. $\vec a\cdot(\vec b-\vec c)=0\quad\text{and}\quad\vec a\times(\vec b-\vec c)=\vec0$
2. Suppose $\vec b-\vec c\neq\vec0$ and let $\theta$ be the angle between $\vec a$ and $\vec b-\vec c$. The first equation gives $|\vec a||\vec b-\vec c|\cos\theta=0$ and the second gives $|\vec a||\vec b-\vec c|\sin\theta=0$. Since $|\vec a|\neq0$ and $|\vec b-\vec c|\neq0$, we would need $\cos\theta=0$ and $\sin\theta=0$ together.
3. That is impossible, because $\cos^2\theta+\sin^2\theta=1$. So the supposition is false: $\vec b-\vec c=\vec0$. $\vec b=\vec c$

\vec b=\vec c

**(ii) For three vectors $\vec a,\vec b$ and $\vec c$ if $\vec a+\vec b+\vec c=\vec0$, then prove that: $\vec a\times\vec b=\vec b\times\vec c=\vec c\times\vec a$.**

1. Take the cross product of $\vec a+\vec b+\vec c=\vec0$ with $\vec a$ on the left, using $\vec a\times\vec a=\vec0$. $\vec a\times\vec a+\vec a\times\vec b+\vec a\times\vec c=\vec0\;\Rightarrow\;\vec a\times\vec b=-\vec a\times\vec c=\vec c\times\vec a$
2. Now take the cross product with $\vec b$ on the left, using $\vec b\times\vec b=\vec0$. $\vec b\times\vec a+\vec b\times\vec c=\vec0\;\Rightarrow\;\vec b\times\vec c=-\vec b\times\vec a=\vec a\times\vec b$
3. Combine the two results. $\vec a\times\vec b=\vec b\times\vec c=\vec c\times\vec a$

\vec a\times\vec b=\vec b\times\vec c=\vec c\times\vec a

### Q8

**Solution**

**(i) If $\vec a,\vec b$ and $\vec c$ are three unit vectors such that $\vec a$ is perpendicular to both $\vec b$ and $\vec c$ and the angle between $\vec b$ and $\vec c$ is $\dfrac\pi6$, then prove that $\vec a=\pm2(\vec b\times\vec c)$.**

1. $\vec b\times\vec c$ is perpendicular to both $\vec b$ and $\vec c$, and so is $\vec a$. Two vectors perpendicular to the same two (non-parallel) vectors are parallel, so $\vec a\parallel\vec b\times\vec c$.
2. Find the magnitude of $\vec b\times\vec c$ with $|\vec b|=|\vec c|=1$ and angle $\dfrac\pi6$. $|\vec b\times\vec c|=(1)(1)\sin\dfrac\pi6=\dfrac12$
3. $\vec a$ is a unit vector parallel to $\vec b\times\vec c$, so it is $\pm$ the unit vector in that direction. $\vec a=\pm\dfrac{\vec b\times\vec c}{|\vec b\times\vec c|}=\pm\dfrac{\vec b\times\vec c}{1/2}=\pm2(\vec b\times\vec c)$

\vec a=\pm2(\vec b\times\vec c)

**(ii) Prove that $|\vec a\times\vec b|^2=\begin{vmatrix}\vec a\cdot\vec a&\vec a\cdot\vec b\\\vec a\cdot\vec b&\vec b\cdot\vec b\end{vmatrix}$.**

1. Expand the $2\times2$ determinant: (product of the diagonal) minus (product of the other diagonal). $\begin{vmatrix}\vec a\cdot\vec a&\vec a\cdot\vec b\\\vec a\cdot\vec b&\vec b\cdot\vec b\end{vmatrix}=(\vec a\cdot\vec a)(\vec b\cdot\vec b)-(\vec a\cdot\vec b)^2$
2. Use $\vec x\cdot\vec x=|\vec x|^2$. $=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2$
3. This is $|\vec a\times\vec b|^2$ by the Lagrange identity proved in Exercise 3.3, question 5(i). $=|\vec a\times\vec b|^2$

|\vec a\times\vec b|^2=\begin{vmatrix}\vec a\cdot\vec a&\vec a\cdot\vec b\\\vec a\cdot\vec b&\vec b\cdot\vec b\end{vmatrix}

### Q9

**Solution**

**(i) If $|\vec a|=3$; $|\vec b|=5$ and $\vec a\cdot\vec b=\dfrac{15}4$ then find $|\vec a\times\vec b|$.**

1. Use the Lagrange identity $|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2$. $|\vec a\times\vec b|^2=(9)(25)-\left(\dfrac{15}4\right)^2$
2. Evaluate. $=225-\dfrac{225}{16}=\dfrac{3375}{16}$
3. Take the square root; $3375=225\times15$. $|\vec a\times\vec b|=\dfrac{\sqrt{3375}}4=\dfrac{15\sqrt{15}}4$

|\vec a\times\vec b|=\dfrac{15\sqrt{15}}{4}

**(ii) If $|\vec a|=2$; $|\vec b|=5$ and $|\vec a\times\vec b|=8$ then find $\vec a\cdot\vec b$.**

1. Use the Lagrange identity again and solve for $(\vec a\cdot\vec b)^2$. $64=(4)(25)-(\vec a\cdot\vec b)^2\;\Rightarrow\;(\vec a\cdot\vec b)^2=36$
2. Take the square root. $\vec a\cdot\vec b=\pm6$

\vec a\cdot\vec b=\pm6

**Book answer.** (i) $\dfrac{15\sqrt{15}}{4}$; (ii) 6

**Note.** In part (ii) the data fix only $(\vec a\cdot\vec b)^2=36$. The dot product is $+6$ when the angle between the vectors is acute and $-6$ when it is obtuse, so both $\pm6$ are possible; the key lists the positive value.

### Q10

**Solution**

**(i) Find the area of a parallelogram if $\vec a=2\hat{i}-3\hat{j}+\hat{k}$ and $\vec b=\hat{i}-2\hat{j}+7\hat{k}$ are its two adjacent sides.**

1. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\2&-3&1\\1&-2&7\end{vmatrix}$
2. Expand along the first row. The middle term has a minus sign. $\vec a\times\vec b=((-3)\cdot7-1\cdot(-2))\hat{i}-(2\cdot7-1\cdot1)\hat{j}+(2\cdot(-2)-(-3)\cdot1)\hat{k}$
3. Evaluate the brackets. $\vec a\times\vec b=-19\hat{i}-13\hat{j}-\hat{k}$
4. Area of a parallelogram $=|\vec a\times\vec b|$ (book 3.6.4). $\text{Area}=\sqrt{(-19)^2+(-13)^2+(-1)^2}=\sqrt{361+169+1}=\sqrt{531}=3\sqrt{59}$

\text{Area}=3\sqrt{59}\ \text{sq. units}

**(ii) Find the area of triangle with vertices $(1,-1,1)$; $(2,1,2)$ and $(3,0,-1)$. Also find its interior angles.**

1. Name the vertices $A(1,-1,1)$, $B(2,1,2)$, $C(3,0,-1)$ and find the side vectors (head minus tail). $\overrightarrow{AB}=(1,2,1),\quad \overrightarrow{AC}=(2,1,-2),\quad \overrightarrow{BC}=(1,-1,-3)$
2. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\overrightarrow{AB}\times\overrightarrow{AC}=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\1&2&1\\2&1&-2\end{vmatrix}$
3. Expand along the first row. The middle term has a minus sign. $\overrightarrow{AB}\times\overrightarrow{AC}=(2\cdot(-2)-1\cdot1)\hat{i}-(1\cdot(-2)-1\cdot2)\hat{j}+(1\cdot1-2\cdot2)\hat{k}$
4. Evaluate the brackets. $\overrightarrow{AB}\times\overrightarrow{AC}=-5\hat{i}+4\hat{j}-3\hat{k}$
5. Area of a triangle is half the area of the parallelogram on two sides, $\tfrac12|\vec a\times\vec b|$ (book 3.6.4, Key facts). $\text{Area}=\dfrac12\sqrt{25+16+9}=\dfrac12\sqrt{50}=\dfrac{5\sqrt2}{2}=\dfrac{5}{\sqrt2}$
6. Lengths of the sides. $|AB|=\sqrt6,\quad |AC|=3,\quad |BC|=\sqrt{11}$
7. Angle at $A$ from $\overrightarrow{AB}\cdot\overrightarrow{AC}=2+2-2=2$. $\cos A=\dfrac{2}{3\sqrt6}\approx0.2722\;\Rightarrow\;A\approx74.21^\circ$
8. Angle at $B$ from $\overrightarrow{BA}\cdot\overrightarrow{BC}=(-1)(1)+(-2)(-1)+(-1)(-3)=4$. $\cos B=\dfrac{4}{\sqrt6\sqrt{11}}\approx0.4924\;\Rightarrow\;B\approx60.50^\circ$
9. Angle at $C$ from the angle sum. $C=180^\circ-74.21^\circ-60.50^\circ=45.29^\circ$
10. Check with $\overrightarrow{CA}\cdot\overrightarrow{CB}=(-2)(-1)+(-1)(1)+(2)(3)=7$: $\cos C=\dfrac{7}{3\sqrt{11}}\approx0.7035$, so $C\approx45.29^\circ$.

\text{Area}=\dfrac{5}{\sqrt2},\quad A=74.21^\circ,\ B=60.50^\circ,\ C=45.29^\circ

**Book answer.** (i) $3\sqrt{59}$; (ii) $\dfrac5{\sqrt2}$; $\alpha=74.21^\circ$, $\beta=60.50^\circ$, $\gamma=45.29^\circ$

### Q11

**Solution**

**(i) Find the area of the parallelogram having diagonals $3\hat{i}+\hat{j}-2\hat{k}$ and $\hat{i}-3\hat{j}+4\hat{k}$.**

1. Let the adjacent sides be $\vec a$ and $\vec b$. The diagonals are $\vec d_1=\vec a+\vec b$ and $\vec d_2=\vec b-\vec a$ (parallelogram law).
2. Take the cross product of the diagonals and expand (distributive law, anti-commutative law, $\vec a\times\vec a=\vec 0$). $\vec d_1\times\vec d_2=(\vec a+\vec b)\times(\vec b-\vec a)=\vec a\times\vec b-\vec a\times\vec a+\vec b\times\vec b-\vec b\times\vec a=2\,\vec a\times\vec b$
3. So the area $|\vec a\times\vec b|$ is half the magnitude of $\vec d_1\times\vec d_2$. $\text{Area}=\dfrac12|\vec d_1\times\vec d_2|$
4. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec d_1\times\vec d_2=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\3&1&-2\\1&-3&4\end{vmatrix}$
5. Expand along the first row. The middle term has a minus sign. $\vec d_1\times\vec d_2=(1\cdot4-(-2)\cdot(-3))\hat{i}-(3\cdot4-(-2)\cdot1)\hat{j}+(3\cdot(-3)-1\cdot1)\hat{k}$
6. Evaluate the brackets. $\vec d_1\times\vec d_2=-2\hat{i}-14\hat{j}-10\hat{k}$
7. Magnitude and area. $\begin{aligned}|\vec d_1\times\vec d_2|&=\sqrt{4+196+100}=\sqrt{300}=10\sqrt3\\ \text{Area}&=\dfrac12(10\sqrt3)=5\sqrt3=\sqrt{75}\end{aligned}$

\text{Area}=5\sqrt3=\sqrt{75}\ \text{sq. units}

**(ii) If $\vec a,\vec b$ and $\vec c$ are the position vectors of $A,B$ and $C$ respectively, then show that area of triangle $ABC$ is $\dfrac12|\vec a\times\vec b+\vec b\times\vec c+\vec c\times\vec a|$.**

1. The area of the triangle is $\tfrac12|\overrightarrow{AB}\times\overrightarrow{AC}|$ (book 3.6.4).
2. Write the sides with position vectors (head minus tail). $\overrightarrow{AB}=\vec b-\vec a,\qquad \overrightarrow{AC}=\vec c-\vec a$
3. Expand with the distributive law. $(\vec b-\vec a)\times(\vec c-\vec a)=\vec b\times\vec c-\vec b\times\vec a-\vec a\times\vec c+\vec a\times\vec a$
4. Use $\vec a\times\vec a=\vec0$, $-\vec b\times\vec a=\vec a\times\vec b$ and $-\vec a\times\vec c=\vec c\times\vec a$. $=\vec a\times\vec b+\vec b\times\vec c+\vec c\times\vec a$
5. Hence the area. $\text{Area of }\triangle ABC=\dfrac12\left|\vec a\times\vec b+\vec b\times\vec c+\vec c\times\vec a\right|$

\text{Area}=\tfrac12|\vec a\times\vec b+\vec b\times\vec c+\vec c\times\vec a|

**Book answer.** (i) $\sqrt{75}$

### Q12

If $\vec a\cdot\vec b=0$ and $\vec a\times\vec b=\vec0$, then what conclusion can be drawn about $\vec a$ and $\vec b$.

**Solution**

1. Let $\theta$ be the angle between the vectors. Write both conditions in magnitudes. $|\vec a||\vec b|\cos\theta=0\quad\text{and}\quad|\vec a||\vec b|\sin\theta=0$
2. If both vectors were non-zero, $|\vec a||\vec b|\neq0$, and we would need $\cos\theta=0$ and $\sin\theta=0$ together. That is impossible because $\cos^2\theta+\sin^2\theta=1$.
3. So $|\vec a||\vec b|=0$. $|\vec a|=0\ \text{or}\ |\vec b|=0$

Conclusion: at least one of the vectors is the zero vector, that is $\vec a=\vec0$ or $\vec b=\vec0$ (or both). (The zero vector is both parallel and perpendicular to every vector, so both conditions hold.)

\vec a=\vec0\ \text{or}\ \vec b=\vec0\ \text{or both}

**Book answer.** Either $\vec a=\vec 0$ or $\vec b=\vec0$ or both are zero

### Q13

Show that the three points with position vectors $\vec a-\vec b+3\vec c$, $2\vec a+3\vec b-4\vec c$ and $-7\vec b+10\vec c$ are collinear.

**Solution**

1. Name the points $P,Q,R$ with position vectors $\vec p=\vec a-\vec b+3\vec c$, $\vec q=2\vec a+3\vec b-4\vec c$ and $\vec r=-7\vec b+10\vec c$. They are collinear if $\overrightarrow{PQ}$ and $\overrightarrow{PR}$ are parallel, that is one is a scalar multiple of the other. Find both (head minus tail). $\overrightarrow{PQ}=\vec q-\vec p=\vec a+4\vec b-7\vec c,\qquad \overrightarrow{PR}=\vec r-\vec p=-\vec a-6\vec b+7\vec c$
2. For $\overrightarrow{PR}=t\,\overrightarrow{PQ}$ the coefficients of $\vec a,\vec b,\vec c$ would have to be in the same ratio (for independent $\vec a,\vec b,\vec c$). $\dfrac{-1}{1}=-1,\qquad \dfrac{-6}{4}=-1.5,\qquad \dfrac{7}{-7}=-1$
3. The ratios are not all equal, so with the first point exactly as printed the three points are not collinear.
4. The standard version of this problem has $\vec p=\vec a-2\vec b+3\vec c$. Then the sides are as follows, and they are proportional. $\overrightarrow{PQ}=\vec a+5\vec b-7\vec c,\qquad \overrightarrow{PR}=-\vec a-5\vec b+7\vec c=-\overrightarrow{PQ}$
5. So with $\vec p=\vec a-2\vec b+3\vec c$ we get $\overrightarrow{PR}=-\overrightarrow{PQ}$: $PQ$ and $PR$ are parallel and share the point $P$, so $P,Q,R$ are collinear.

\overrightarrow{PR}=-\overrightarrow{PQ}\ \text{for}\ \vec p=\vec a-2\vec b+3\vec c\ \Rightarrow\ \text{collinear}

**Note.** As printed (first point $\vec a-\vec b+3\vec c$) the points are not collinear. The first point is almost certainly a misprint for $\vec a-2\vec b+3\vec c$, which makes them collinear, as the question says. The book key gives no answer for question 13.

### Q14

**Solution**

**Method.** The moment (torque) of a force $\vec F$ applied at $P$ about a point $O$ is $\vec M=\vec r\times\vec F$, where $\vec r=\overrightarrow{OP}$ (book 3.6.8). Its magnitude is the moment of the force.

**(i) Find the moment of force $2\hat{i}+3\hat{j}+7\hat{k}$ about the point $(1,2,3)$ when applied at the point $(-1,2,0)$.**

1. Position vector of the point of application relative to the point $O(1,2,3)$ (head minus tail). $\vec r=\overrightarrow{OP}=(-1-1)\hat{i}+(2-2)\hat{j}+(0-3)\hat{k}=-2\hat{i}-3\hat{k}$
2. Apply $\vec M=\vec r\times\vec F$ with $\vec F=2\hat{i}+3\hat{j}+7\hat{k}$.
3. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec M=\vec r\times\vec F=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\-2&0&-3\\2&3&7\end{vmatrix}$
4. Expand along the first row. The middle term has a minus sign. $\vec M=\vec r\times\vec F=(0\cdot7-(-3)\cdot3)\hat{i}-((-2)\cdot7-(-3)\cdot2)\hat{j}+((-2)\cdot3-0\cdot2)\hat{k}$
5. Evaluate the brackets. $\vec M=\vec r\times\vec F=9\hat{i}+8\hat{j}-6\hat{k}$
6. The moment is the magnitude of $\vec M$. $|\vec M|=\sqrt{81+64+36}=\sqrt{181}$

\vec M=9\hat{i}+8\hat{j}-6\hat{k},\quad |\vec M|=\sqrt{181}

**(ii) Two forces $2\hat{i}-\hat{j}+3\hat{k}$ and $3\hat{i}+4\hat{j}-2\hat{k}$ are applied at the same point $(1,-2,4)$. Find the moment of these concurrent forces about $(0,0,0)$.**

1. Both forces act at the same point, so the moment of the pair is the moment of their resultant (distributive law: $\vec r\times\vec F_1+\vec r\times\vec F_2=\vec r\times(\vec F_1+\vec F_2)$). $\vec F=(2+3)\hat{i}+(-1+4)\hat{j}+(3-2)\hat{k}=5\hat{i}+3\hat{j}+\hat{k}$
2. Position vector of the point from the origin: $\vec r=\hat{i}-2\hat{j}+4\hat{k}$.
3. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec M=\vec r\times\vec F=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\1&-2&4\\5&3&1\end{vmatrix}$
4. Expand along the first row. The middle term has a minus sign. $\vec M=\vec r\times\vec F=((-2)\cdot1-4\cdot3)\hat{i}-(1\cdot1-4\cdot5)\hat{j}+(1\cdot3-(-2)\cdot5)\hat{k}$
5. Evaluate the brackets. $\vec M=\vec r\times\vec F=-14\hat{i}+19\hat{j}+13\hat{k}$
6. Magnitude. $|\vec M|=\sqrt{196+361+169}=\sqrt{726}=11\sqrt6$

\vec M=-14\hat{i}+19\hat{j}+13\hat{k},\quad |\vec M|=11\sqrt6

**Book answer.** (i) $\sqrt{181}$; (ii) $11\sqrt6$ (the key gives the magnitudes)

### Q15

**Solution**

**(i) How much force is required to produce a moment of magnitude $\sqrt{57}\ \mathrm{N.m}$ along the direction $6\hat{i}-21\hat{j}-6\hat{k}$ when applied at $(2,1,-3)$ about $(-1,-1,1)$.**

1. Position vector of the point of application about $O(-1,-1,1)$. $\vec r=(2+1)\hat{i}+(1+1)\hat{j}+(-3-1)\hat{k}=3\hat{i}+2\hat{j}-4\hat{k}$
2. The moment vector has magnitude $\sqrt{57}$ along $6\hat{i}-21\hat{j}-6\hat{k}=3(2\hat{i}-7\hat{j}-2\hat{k})$. Since $|2\hat{i}-7\hat{j}-2\hat{k}|=\sqrt{4+49+4}=\sqrt{57}$, the moment vector with magnitude $\sqrt{57}$ is exactly this vector. $\vec M=2\hat{i}-7\hat{j}-2\hat{k}$
3. Let the force be $\vec F=x\hat{i}+y\hat{j}+z\hat{k}$ and write $\vec r\times\vec F$. $\vec r\times\vec F=(2z+4y)\hat{i}-(3z+4x)\hat{j}+(3y-2x)\hat{k}$
4. Equate to $\vec M$ component by component. $2z+4y=2,\qquad 3z+4x=7,\qquad 3y-2x=-2$
5. Take $z=t$ as a free parameter. From the first, $y=\dfrac{1-t}2$. From the second, $x=\dfrac{7-3t}4$. Check the third: $3\cdot\dfrac{1-t}{2}-2\cdot\dfrac{7-3t}{4}=\dfrac{3-3t-7+3t}{2}=-2$. It holds for every $t$.
6. So the force is not unique: any $t$ works, because adding a multiple of $\vec r$ to $\vec F$ does not change $\vec r\times\vec F$.

\vec F=\dfrac{7-3t}4\hat{i}+\dfrac{1-t}2\hat{j}+t\hat{k}

**(ii) At what point the force $2\hat{i}+2\hat{j}-3\hat{k}$ should be applied to produce a vector moment $\vec M=3\hat{i}-2\hat{j}+\hat{k}$ about $(-1,2,-3)$.**

1. Let the point be $(x,y,z)$ and $\vec r=\overrightarrow{OP}=(x+1)\hat{i}+(y-2)\hat{j}+(z+3)\hat{k}$. Write $\vec r=r_1\hat{i}+r_2\hat{j}+r_3\hat{k}$ with $\vec F=2\hat{i}+2\hat{j}-3\hat{k}$ and expand $\vec r\times\vec F$. $\vec r\times\vec F=(-3r_2-2r_3)\hat{i}+(3r_1+2r_3)\hat{j}+(2r_1-2r_2)\hat{k}$
2. Equate to $\vec M=(3,-2,1)$. $-3r_2-2r_3=3,\qquad 3r_1+2r_3=-2,\qquad 2r_1-2r_2=1$
3. Solve the first and third equations for $r_1,r_2$ in terms of $r_3=z+3$. $r_2=-\dfrac{3+2r_3}{3},\qquad r_1=\dfrac12+r_2=-\dfrac{3+4r_3}{6}$
4. Test the second equation with these values. $3r_1+2r_3=-\dfrac{3+4r_3}{2}+2r_3=-\dfrac32\neq-2$
5. The second equation fails for every $r_3$. This is because $\vec r\times\vec F$ must be perpendicular to $\vec F$, but $\vec M\cdot\vec F=6-4-3=-1\neq0$. So with the data as printed no point exists.
6. Using only the first and third equations gives the family in the key, with $z=t$: $x=-\dfrac{4t+21}6,\qquad y=-\dfrac{2t+3}3,\qquad z=t$

\text{no point satisfies all three equations; the first and third give }\left(-\tfrac{4t+21}{6},-\tfrac{2t+3}{3},t\right)

**Book answer.** (i) $\dfrac14(7-3t)\hat{i}+\dfrac12(1-t)\hat{j}+t\hat{k}$; (ii) $\left(-\dfrac16(4t+21),-\dfrac13(2t+3),t\right)$

**Note.** Part (i) agrees with the key. In part (ii) the key solves only two of the three component equations. A moment $\vec M=\vec r\times\vec F$ is always perpendicular to $\vec F$, but here $\vec M\cdot\vec F=-1\neq0$, so the problem as printed is not consistent. The key's points satisfy the first and third equations only.

### Q16

A toy car is located at a point $(2,3,5)$ relative to origin, such that when a force of $3\hat{i}+2\hat{j}+7\hat{k}$ is applied on car it starts rotating about the origin. Find the moment produced by the force in the car.

**Solution**

1. The moment about the origin is $\vec M=\vec r\times\vec F$ with $\vec r=2\hat{i}+3\hat{j}+5\hat{k}$ and $\vec F=3\hat{i}+2\hat{j}+7\hat{k}$.
2. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec M=\vec r\times\vec F=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\2&3&5\\3&2&7\end{vmatrix}$
3. Expand along the first row. The middle term has a minus sign. $\vec M=\vec r\times\vec F=(3\cdot7-5\cdot2)\hat{i}-(2\cdot7-5\cdot3)\hat{j}+(2\cdot2-3\cdot3)\hat{k}$
4. Evaluate the brackets. $\vec M=\vec r\times\vec F=11\hat{i}+\hat{j}-5\hat{k}$
5. Magnitude of the moment. $|\vec M|=\sqrt{121+1+25}=\sqrt{147}=7\sqrt3$

\vec M=11\hat{i}+\hat{j}-5\hat{k}

**Book answer.** $11\hat{i}+\hat{j}-5\hat{k}$

### Q17

A seesaw is fixed from its middle point which is at $(0,2,3)$. Two forces $F_1[3,4,5]$ and $F_2[9,2,7]$ are applied at points $(4,5,3)$ and $(-4,-1,-3)$ respectively. Calculate the moment produced by each force about the fixed point in seesaw separately. Also find net moment.

**Solution**

1. The fixed point is $O(0,2,3)$. For each force, $\vec M=\vec r\times\vec F$ where $\vec r$ goes from $O$ to the point of application. Brackets $[3,4,5]$ mean $3\hat{i}+4\hat{j}+5\hat{k}$.
2. **First force.** $\vec r_1$ from $O$ to $(4,5,3)$ (head minus tail). $\vec r_1=4\hat{i}+3\hat{j}+0\hat{k}$
3. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec M_1=\vec r_1\times\vec F_1=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\4&3&0\\3&4&5\end{vmatrix}$
4. Expand along the first row. The middle term has a minus sign. $\vec M_1=\vec r_1\times\vec F_1=(3\cdot5-0\cdot4)\hat{i}-(4\cdot5-0\cdot3)\hat{j}+(4\cdot4-3\cdot3)\hat{k}$
5. Evaluate the brackets. $\vec M_1=\vec r_1\times\vec F_1=15\hat{i}-20\hat{j}+7\hat{k}$
6. **Second force.** $\vec r_2$ from $O$ to $(-4,-1,-3)$. $\vec r_2=-4\hat{i}-3\hat{j}-6\hat{k}$
7. Write the cross product as a determinant (book 3.6.3) with the components of the first vector in row 2 and of the second in row 3. $\vec M_2=\vec r_2\times\vec F_2=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\-4&-3&-6\\9&2&7\end{vmatrix}$
8. Expand along the first row. The middle term has a minus sign. $\vec M_2=\vec r_2\times\vec F_2=((-3)\cdot7-(-6)\cdot2)\hat{i}-((-4)\cdot7-(-6)\cdot9)\hat{j}+((-4)\cdot2-(-3)\cdot9)\hat{k}$
9. Evaluate the brackets. $\vec M_2=\vec r_2\times\vec F_2=-9\hat{i}-26\hat{j}+19\hat{k}$
10. **Net moment.** Moments about the same point add as vectors. $\vec M=\vec M_1+\vec M_2=(15-9)\hat{i}+(-20-26)\hat{j}+(7+19)\hat{k}=6\hat{i}-46\hat{j}+26\hat{k}$

\vec M_1=15\hat{i}-20\hat{j}+7\hat{k},\ \vec M_2=-9\hat{i}-26\hat{j}+19\hat{k},\ \vec M=6\hat{i}-46\hat{j}+26\hat{k}

**Book answer.** $15\hat{i}-20\hat{j}+7\hat{k}$; $-9\hat{i}-26\hat{j}+19\hat{k}$; $6\hat{i}-46\hat{j}+26\hat{k}$

## Exercise 3.4p. 112

The scalar triple product $\vec a\cdot\vec b\times\vec c$ as a $3\times3$ determinant: interchange rules, the coplanarity condition $=0$, and volumes of a parallelepiped $|\vec a\cdot\vec b\times\vec c|$ and a tetrahedron $\tfrac16|\vec a\cdot\vec b\times\vec c|$.

### Q1 · 2026 Annual I, Set B, Q.6 OR (a) · 2026 Annual I, Set B, Q.6 OR (b)

For the given vectors $\vec a,\vec b$ and $\vec c$; prove that $\vec a\cdot\vec b\times\vec c=\vec b\cdot\vec c\times\vec a=\vec c\cdot\vec a\times\vec b$

**Solution**

**Method.** $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}$. Moving the first row to the bottom (a cyclic shift) is two interchanges of rows, and each interchange changes the sign, so the value is unchanged.

**(i) $\vec a=3\hat{i}-\hat{j}+2\hat{k}$; $\vec b=2\hat{i}+3\hat{j}-\hat{k}$; $\vec c=-\hat{i}+2\hat{j}-3\hat{k}$**

1. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}3&-1&2\\2&3&-1\\-1&2&-3\end{vmatrix}$
2. Expand along the first row (the middle term has a minus sign). $\vec a\cdot\vec b\times\vec c=3(3\cdot(-3)-(-1)\cdot2)-(-1)(2\cdot(-3)-(-1)\cdot(-1))+2(2\cdot2-3\cdot(-1))$
3. Evaluate. $\vec a\cdot\vec b\times\vec c=-14$
4. Now $\vec b\cdot\vec c\times\vec a$: the rows are $\vec b,\vec c,\vec a$. This is a cyclic shift of the rows, which is two row interchanges, so the value does not change. $\vec b\cdot\vec c\times\vec a=\begin{vmatrix}2&3&-1\\-1&2&-3\\3&-1&2\end{vmatrix}=-14$
5. Similarly $\vec c\cdot\vec a\times\vec b$ with rows $\vec c,\vec a,\vec b$. $\vec c\cdot\vec a\times\vec b=\begin{vmatrix}-1&2&-3\\3&-1&2\\2&3&-1\end{vmatrix}=-14$
6. All three have the same value. $\vec a\cdot\vec b\times\vec c=\vec b\cdot\vec c\times\vec a=\vec c\cdot\vec a\times\vec b=-14$

\text{each}=-14

**(ii) $\vec a=-2\hat{i}+7\hat{j}+\hat{k}$; $\vec b=4\hat{i}+2\hat{j}+\hat{k}$; $\vec c=2\hat{j}+\hat{k}$**

1. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}-2&7&1\\4&2&1\\0&2&1\end{vmatrix}$
2. Expand along the first row (the middle term has a minus sign). $\vec a\cdot\vec b\times\vec c=(-2)(2\cdot1-1\cdot2)-7(4\cdot1-1\cdot0)+1(4\cdot2-2\cdot0)$
3. Evaluate. $\vec a\cdot\vec b\times\vec c=-20$
4. Now $\vec b\cdot\vec c\times\vec a$: the rows are $\vec b,\vec c,\vec a$. This is a cyclic shift of the rows, which is two row interchanges, so the value does not change. $\vec b\cdot\vec c\times\vec a=\begin{vmatrix}4&2&1\\0&2&1\\-2&7&1\end{vmatrix}=-20$
5. Similarly $\vec c\cdot\vec a\times\vec b$ with rows $\vec c,\vec a,\vec b$. $\vec c\cdot\vec a\times\vec b=\begin{vmatrix}0&2&1\\-2&7&1\\4&2&1\end{vmatrix}=-20$
6. All three have the same value. $\vec a\cdot\vec b\times\vec c=\vec b\cdot\vec c\times\vec a=\vec c\cdot\vec a\times\vec b=-20$

\text{each}=-20

**Book answer.** (i) $-14$; (ii) $-20$

### Q2

For the given vectors $\vec a,\vec b$ and $\vec c$; prove that $\vec a\cdot\vec b\times\vec c=-\vec b\cdot\vec a\times\vec c=-\vec a\cdot\vec c\times\vec b$

**Solution**

**Method.** Interchanging two vectors in a scalar triple product interchanges two rows of the determinant, which changes the sign (book 3.7.2).

**(i) $\vec a=\hat{i}+\hat{j}$; $\vec b=\hat{j}+\hat{k}$; $\vec c=\hat{i}+\hat{k}$**

1. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}$
2. Expand along the first row (the middle term has a minus sign). $\vec a\cdot\vec b\times\vec c=1(1\cdot1-1\cdot0)-1(0\cdot1-1\cdot1)+0(0\cdot0-1\cdot1)$
3. Evaluate. $\vec a\cdot\vec b\times\vec c=2$
4. $-\vec b\cdot\vec a\times\vec c$: the rows are $\vec b,\vec a,\vec c$, which is rows 1 and 2 interchanged, so the determinant changes sign and the minus sign in front restores it. $-\vec b\cdot\vec a\times\vec c=-\begin{vmatrix}0&1&1\\1&1&0\\1&0&1\end{vmatrix}=-(-2)=2$
5. $-\vec a\cdot\vec c\times\vec b$: the rows are $\vec a,\vec c,\vec b$, rows 2 and 3 interchanged. $-\vec a\cdot\vec c\times\vec b=-\begin{vmatrix}1&1&0\\1&0&1\\0&1&1\end{vmatrix}=-(-2)=2$
6. All three agree. $\vec a\cdot\vec b\times\vec c=-\vec b\cdot\vec a\times\vec c=-\vec a\cdot\vec c\times\vec b=2$

\text{each}=2

**(ii) $\vec a=7\hat{i}-2\hat{j}+\hat{k}$; $\vec b=\hat{i}+\hat{j}$; $\vec c=\hat{j}-\hat{k}$**

1. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}7&-2&1\\1&1&0\\0&1&-1\end{vmatrix}$
2. Expand along the first row (the middle term has a minus sign). $\vec a\cdot\vec b\times\vec c=7(1\cdot(-1)-0\cdot1)-(-2)(1\cdot(-1)-0\cdot0)+1(1\cdot1-1\cdot0)$
3. Evaluate. $\vec a\cdot\vec b\times\vec c=-8$
4. $-\vec b\cdot\vec a\times\vec c$: the rows are $\vec b,\vec a,\vec c$, which is rows 1 and 2 interchanged, so the determinant changes sign and the minus sign in front restores it. $-\vec b\cdot\vec a\times\vec c=-\begin{vmatrix}1&1&0\\7&-2&1\\0&1&-1\end{vmatrix}=-(8)=-8$
5. $-\vec a\cdot\vec c\times\vec b$: the rows are $\vec a,\vec c,\vec b$, rows 2 and 3 interchanged. $-\vec a\cdot\vec c\times\vec b=-\begin{vmatrix}7&-2&1\\0&1&-1\\1&1&0\end{vmatrix}=-(8)=-8$
6. All three agree. $\vec a\cdot\vec b\times\vec c=-\vec b\cdot\vec a\times\vec c=-\vec a\cdot\vec c\times\vec b=-8$

\text{each}=-8

**Book answer.** (i) 2; (ii) $-8$

### Q3

**Solution**

**(i) Show that the vectors $\vec a=-4\hat{i}-6\hat{j}-54\hat{k}$, $\vec b=-\hat{i}+4\hat{j}+3\hat{k}$ and $\vec c=-\hat{i}+2\hat{j}-3\hat{k}$ are coplanar.**

1. Three vectors are coplanar when $\vec a\cdot\vec b\times\vec c=0$ (book 3.7.6).
2. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}-4&-6&-54\\-1&4&3\\-1&2&-3\end{vmatrix}$
3. Expand along the first row (the middle term has a minus sign). $\vec a\cdot\vec b\times\vec c=(-4)(4\cdot(-3)-3\cdot2)-(-6)((-1)\cdot(-3)-3\cdot(-1))+(-54)((-1)\cdot2-4\cdot(-1))$
4. Evaluate. $\vec a\cdot\vec b\times\vec c=0$
5. The scalar triple product is zero, so the vectors are coplanar.

\vec a\cdot\vec b\times\vec c=0\ \Rightarrow\ \text{coplanar}

**(ii) Find the value of $\lambda$ so that the vectors $\vec a=\hat{i}-2\hat{j}+3\hat{k}$; $\vec b=-2\hat{i}+3\hat{j}-4\hat{k}$ and $\vec c=-\hat{i}+\lambda\hat{j}+2\hat{k}$ are coplanar.**

1. Coplanar means $\vec a\cdot\vec b\times\vec c=0$. $\begin{vmatrix}1&-2&3\\-2&3&-4\\-1&\lambda&2\end{vmatrix}=0$
2. Expand along the first row. $1\left[(3)(2)-(-4)\lambda\right]-(-2)\left[(-2)(2)-(-4)(-1)\right]+3\left[(-2)\lambda-(3)(-1)\right]=0$
3. Simplify each bracket. $(6+4\lambda)+2(-4-4)+3(-2\lambda+3)=0$
4. Collect terms. $6+4\lambda-16-6\lambda+9=0\;\Rightarrow\;-1-2\lambda=0$
5. Solve. $\lambda=-\dfrac12$

\lambda=-\dfrac12

**Book answer.** (ii) $\lambda=-\dfrac12$

### Q4

**Solution**

**(i) Find the value of $\lambda$ if the points $A(-1,4,-3)$; $B(3,\lambda,-5)$; $C(-3,8,-5)$ and $D(-3,2,1)$ are coplanar.**

1. Four points are coplanar when the three vectors from one point to the other three are coplanar. Take $A$ as the common point (head minus tail). $\overrightarrow{AB}=(4,\lambda-4,-2),\quad \overrightarrow{AC}=(-2,4,-2),\quad \overrightarrow{AD}=(-2,-2,4)$
2. The condition is $\overrightarrow{AB}\cdot\overrightarrow{AC}\times\overrightarrow{AD}=0$. $\begin{vmatrix}4&\lambda-4&-2\\-2&4&-2\\-2&-2&4\end{vmatrix}=0$
3. Expand along the first row. $4\left[(4)(4)-(-2)(-2)\right]-(\lambda-4)\left[(-2)(4)-(-2)(-2)\right]+(-2)\left[(-2)(-2)-(4)(-2)\right]=0$
4. Simplify each bracket. $4(12)-(\lambda-4)(-12)-2(12)=0\;\Rightarrow\;48+12\lambda-48-24=0$
5. Solve. $12\lambda-24=0\;\Rightarrow\;\lambda=2$

\lambda=2

**(ii) If the vectors $\vec a=\alpha\hat{i}+\hat{j}+\hat{k}$; $\vec b=\hat{i}+\beta\hat{j}+\hat{k}$ and $\vec c=\hat{i}+\hat{j}+\gamma\hat{k}$ are coplanar, then prove that $\dfrac{1}{1-\alpha}+\dfrac{1}{1-\beta}+\dfrac{1}{1-\gamma}=1$ where $\alpha,\beta,\gamma\neq1$.**

1. Coplanar means the determinant of the components is zero. $\begin{vmatrix}\alpha&1&1\\1&\beta&1\\1&1&\gamma\end{vmatrix}=0$
2. Expand along the first row. $\alpha(\beta\gamma-1)-1(\gamma-1)+1(1-\beta)=0\;\Rightarrow\;\alpha\beta\gamma-\alpha-\beta-\gamma+2=0\quad(\ast)$
3. Now combine the three fractions of the required result over the common denominator. Since $\alpha,\beta,\gamma\neq1$, no denominator is zero. $\dfrac{1}{1-\alpha}+\dfrac{1}{1-\beta}+\dfrac{1}{1-\gamma}=\dfrac{(1-\beta)(1-\gamma)+(1-\alpha)(1-\gamma)+(1-\alpha)(1-\beta)}{(1-\alpha)(1-\beta)(1-\gamma)}$
4. Expand the numerator and the denominator. $\begin{aligned}\text{Num}&=3-2(\alpha+\beta+\gamma)\\&\quad+(\alpha\beta+\beta\gamma+\gamma\alpha)\\ \text{Den}&=1-(\alpha+\beta+\gamma)\\&\quad+(\alpha\beta+\beta\gamma+\gamma\alpha)-\alpha\beta\gamma\end{aligned}$
5. Subtract: the numerator minus the denominator. $\text{Num}-\text{Den}=2-(\alpha+\beta+\gamma)+\alpha\beta\gamma$
6. This is exactly the left side of $(\ast)$, which is zero. So Num $=$ Den and the fraction equals 1. $\dfrac{1}{1-\alpha}+\dfrac{1}{1-\beta}+\dfrac{1}{1-\gamma}=1$

\dfrac{1}{1-\alpha}+\dfrac{1}{1-\beta}+\dfrac{1}{1-\gamma}=1

**Book answer.** (i) $\lambda=2$

### Q5

**Solution**

**(i) If $\vec a,\vec b$ and $\vec c$ are coplanar then show that $\vec a+\vec b$, $\vec b+\vec c$ and $\vec c+\vec a$ are also coplanar.**

1. Coplanar means the scalar triple product is zero, so $\vec a\cdot\vec b\times\vec c=0$. We must show $(\vec a+\vec b)\cdot(\vec b+\vec c)\times(\vec c+\vec a)=0$.
2. Expand the cross product with the distributive law and $\vec c\times\vec c=\vec0$. $(\vec b+\vec c)\times(\vec c+\vec a)=\vec b\times\vec c+\vec b\times\vec a+\vec c\times\vec a$
3. Dot with $\vec a+\vec b$. Any triple product with a repeated vector is zero (book 3.7.2), so $\vec a\cdot\vec b\times\vec a$, $\vec a\cdot\vec c\times\vec a$, $\vec b\cdot\vec b\times\vec c$ and $\vec b\cdot\vec b\times\vec a$ vanish. $(\vec a+\vec b)\cdot(\vec b\times\vec c+\vec b\times\vec a+\vec c\times\vec a)=\vec a\cdot\vec b\times\vec c+\vec b\cdot\vec c\times\vec a$
4. Both remaining terms equal $\vec a\cdot\vec b\times\vec c$ (cyclic order), which is zero. $=\vec a\cdot\vec b\times\vec c+\vec a\cdot\vec b\times\vec c=2\,\vec a\cdot\vec b\times\vec c=0$
5. So $\vec a+\vec b$, $\vec b+\vec c$, $\vec c+\vec a$ are coplanar.

(\vec a+\vec b)\cdot(\vec b+\vec c)\times(\vec c+\vec a)=2\,\vec a\cdot\vec b\times\vec c=0

**(ii) If $\vec a,\vec b$ and $\vec c$ are non-zero vectors such that $\vec c$ is a unit vector perpendicular to both $\vec a$ and $\vec b$ and the angle between $\vec a$ and $\vec b$ is $\dfrac\pi6$; then prove that $[\vec a\ \vec b\ \vec c]^2=\dfrac14|\vec a|^2|\vec b|^2$.**

1. The notation $[\vec a\ \vec b\ \vec c]$ is the scalar triple product $\vec a\cdot\vec b\times\vec c=(\vec a\times\vec b)\cdot\vec c$ (dot and cross can be interchanged, book 3.7.4).
2. $\vec c$ is perpendicular to both $\vec a$ and $\vec b$, so it is parallel to $\vec a\times\vec b$. Being a unit vector, $\vec c=\pm\dfrac{\vec a\times\vec b}{|\vec a\times\vec b|}$.
3. Then the triple product is plus or minus the magnitude of the cross product. $[\vec a\ \vec b\ \vec c]=(\vec a\times\vec b)\cdot\vec c=\pm|\vec a\times\vec b|$
4. Square it and use $|\vec a\times\vec b|=|\vec a||\vec b|\sin\dfrac\pi6=\tfrac12|\vec a||\vec b|$. $[\vec a\ \vec b\ \vec c]^2=|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2\sin^2\dfrac\pi6=\dfrac14|\vec a|^2|\vec b|^2$

[\vec a\ \vec b\ \vec c]^2=\tfrac14|\vec a|^2|\vec b|^2

### Q6

Find the volume of the parallelopiped with given three coterminal edges:

**Solution**

**(i) $\vec a=2\hat{i}+3\hat{j}-4\hat{k}$; $\vec b=\hat{i}+2\hat{j}-3\hat{k}$; $\vec c=3\hat{i}+\hat{j}+\hat{k}$**

1. The volume of a parallelepiped with coterminal edges $\vec a,\vec b,\vec c$ is the magnitude of the scalar triple product, $V=|\vec a\cdot\vec b\times\vec c|$ (book 3.7.5).
2. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}2&3&-4\\1&2&-3\\3&1&1\end{vmatrix}$
3. Expand along the first row (the middle term has a minus sign). $\vec a\cdot\vec b\times\vec c=2(2\cdot1-(-3)\cdot1)-3(1\cdot1-(-3)\cdot3)+(-4)(1\cdot1-2\cdot3)$
4. Evaluate. $\vec a\cdot\vec b\times\vec c=0$
5. The volume is zero, so the three edges lie in one plane: the "parallelepiped" is flat (the vectors are coplanar). $V=|0|=0$

V=0\ \text{cubic units}

**(ii) $\vec a=-3\hat{i}+6\hat{j}+\hat{k}$; $\vec b=\hat{i}+2\hat{j}+3\hat{k}$; $\vec c=-\hat{i}+2\hat{j}+6\hat{k}$**

1. The volume of a parallelepiped with coterminal edges $\vec a,\vec b,\vec c$ is the magnitude of the scalar triple product, $V=|\vec a\cdot\vec b\times\vec c|$ (book 3.7.5).
2. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}-3&6&1\\1&2&3\\-1&2&6\end{vmatrix}$
3. Expand along the first row (the middle term has a minus sign). $\vec a\cdot\vec b\times\vec c=(-3)(2\cdot6-3\cdot2)-6(1\cdot6-3\cdot(-1))+1(1\cdot2-2\cdot(-1))$
4. Evaluate. $\vec a\cdot\vec b\times\vec c=-68$
5. The volume is positive, so take the absolute value. $V=|-68|=68$

V=68\ \text{cubic units}

**Book answer.** (i) zero; (ii) 68

**Note.** In part (i) the triple product is 0, so the three edges are coplanar and the solid has no volume; this agrees with the key.

### Q7

Find the volume of the tetrahedron with given vertices:

**Solution**

**(i) $A(2,1,0)$; $B(-1,2,6)$; $C(2,0,3)$; $D(1,-1,0)$**

1. Take $A$ as the common vertex and write the three edges from it (head minus tail). $\overrightarrow{AB}=(-3,1,6),\quad \overrightarrow{AC}=(0,-1,3),\quad \overrightarrow{AD}=(-1,-2,0)$
2. The volume of a tetrahedron with coterminal edges $\vec a,\vec b,\vec c$ is $\dfrac16|\vec a\cdot\vec b\times\vec c|$ (book 3.7.5).
3. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\overrightarrow{AB}\cdot\overrightarrow{AC}\times\overrightarrow{AD}=\begin{vmatrix}-3&1&6\\0&-1&3\\-1&-2&0\end{vmatrix}$
4. Expand along the first row (the middle term has a minus sign). $\overrightarrow{AB}\cdot\overrightarrow{AC}\times\overrightarrow{AD}=(-3)((-1)\cdot0-3\cdot(-2))-1(0\cdot0-3\cdot(-1))+6(0\cdot(-2)-(-1)\cdot(-1))$
5. Evaluate. $\overrightarrow{AB}\cdot\overrightarrow{AC}\times\overrightarrow{AD}=-27$
6. Volume is non-negative, so take the absolute value and divide by 6. $V=\dfrac16|-27|=\dfrac{27}{6}=\dfrac92$

V=\dfrac{27}{6}=\dfrac92\ \text{cubic units}

**(ii) $A(0,1,0)$; $B(2,0,1)$; $C(3,1,2)$; $D(5,6,-1)$**

1. Take $A$ as the common vertex and write the three edges from it (head minus tail). $\overrightarrow{AB}=(2,-1,1),\quad \overrightarrow{AC}=(3,0,2),\quad \overrightarrow{AD}=(5,5,-1)$
2. The volume of a tetrahedron with coterminal edges $\vec a,\vec b,\vec c$ is $\dfrac16|\vec a\cdot\vec b\times\vec c|$ (book 3.7.5).
3. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\overrightarrow{AB}\cdot\overrightarrow{AC}\times\overrightarrow{AD}=\begin{vmatrix}2&-1&1\\3&0&2\\5&5&-1\end{vmatrix}$
4. Expand along the first row (the middle term has a minus sign). $\overrightarrow{AB}\cdot\overrightarrow{AC}\times\overrightarrow{AD}=2(0\cdot(-1)-2\cdot5)-(-1)(3\cdot(-1)-2\cdot5)+1(3\cdot5-0\cdot5)$
5. Evaluate. $\overrightarrow{AB}\cdot\overrightarrow{AC}\times\overrightarrow{AD}=-18$
6. Volume is non-negative, so take the absolute value and divide by 6. $V=\dfrac16|-18|=3$

V=3\ \text{cubic units}

**Book answer.** (i) $\dfrac{27}{6}$; (ii) 3

## Review Exercise 3p. 114–115

Mixed review of the whole unit: unit vectors, dot and cross products, projections, scalar triple product, the sine rule by vectors and air-velocity problems ($\vec G=\vec P+\vec W$).

### Q1 (i)

Choose the correct option. The vector in the direction of $\hat{i}+2\hat{j}-2\hat{k}$ and having magnitude 12 is:

- A. $\tfrac1{12}(\hat{i}+2\hat{j}-2\hat{k})$
- B. $12(\hat{i}+2\hat{j}-2\hat{k})$
- C. $\tfrac14(\hat{i}+2\hat{j}-2\hat{k})$
- **D. $4(\hat{i}+2\hat{j}-2\hat{k})$** ← correct answer

**Why**

1. Find the magnitude of the given direction vector. $|\hat{i}+2\hat{j}-2\hat{k}|=\sqrt{1+4+4}=3$
2. A vector of magnitude 12 in this direction is 12 times the unit vector, that is $\dfrac{12}{3}$ times the given vector. $12\cdot\dfrac{\hat{i}+2\hat{j}-2\hat{k}}{3}=4(\hat{i}+2\hat{j}-2\hat{k})$

> **Common mistake**
> Option B is 12 times the vector itself, which has magnitude
>
> 12\times3=36
>
> . Option A has magnitude
>
> \tfrac{3}{12}=\tfrac14
>
> and option C has magnitude
>
> \tfrac34
>
> .
>

**Book answer.** d

### Q1 (ii)

The position vectors of three vertices of triangle are $2\hat{i}+\hat{j}-\hat{k}$, $3\hat{i}-2\hat{j}+4\hat{k}$ and $\hat{i}+4\hat{j}-3\hat{k}$. The triangle is:

- A. isosceles
- B. right angled
- **C. scalene** ← correct answer
- D. equilateral

**Why**

1. Name the points $A(2,1,-1)$, $B(3,-2,4)$, $C(1,4,-3)$. Find the squared side lengths from the side vectors. $\overrightarrow{AB}=(1,-3,5):\ 35,\quad \overrightarrow{BC}=(-2,6,-7):\ 89,\quad \overrightarrow{AC}=(-1,3,-2):\ 14$
2. All three are different, so the triangle is not isosceles or equilateral. For a right angle the largest square would equal the sum of the other two: $35+14=49\neq89$.
3. So the triangle is scalene.

**Book answer.** c

### Q1 (iii)

Given two vectors $\hat{i}-\hat{j}$ and $\hat{i}+2\hat{j}$, then the unit vector coplanar with two vectors and $\perp$ to first is:

- A. $\pm\tfrac1{\sqrt2}(\hat{i}-\hat{j})$
- B. $\pm\tfrac1{\sqrt5}(2\hat{i}+\hat{j})$
- **C. $\pm\tfrac1{\sqrt2}(\hat{i}+\hat{j})$** ← correct answer
- D. $\pm\tfrac1{\sqrt5}(\hat{i}+2\hat{j})$

**Why**

1. Both given vectors lie in the $xy$-plane, so a coplanar vector is $x\hat{i}+y\hat{j}$. Perpendicular to $\hat{i}-\hat{j}$ means the dot product is zero. $(x\hat{i}+y\hat{j})\cdot(\hat{i}-\hat{j})=x-y=0\;\Rightarrow\;y=x$
2. So the vector is along $\hat{i}+\hat{j}$. Divide by its magnitude $\sqrt2$ to get a unit vector (two signs). $\pm\dfrac{1}{\sqrt2}(\hat{i}+\hat{j})$

> **Common mistake**
> Option B and D fail the test:
>
> (2\hat{i}+\hat{j})\cdot(\hat{i}-\hat{j})=1\neq0
>
> and
>
> (\hat{i}+2\hat{j})\cdot(\hat{i}-\hat{j})=-1\neq0
>
> . Option A is the first vector itself, not perpendicular to it.
>

**Book answer.** b

**Note.** In the book the third option is printed with the labels "b. c.", so its label is a misprint for c. The key says b, which refers to this printed option (the only one that is perpendicular to the first vector).

### Q1 (iv)

If $|\vec a+\vec b|=|\vec a-\vec b|$ then:

- A. $|\vec a|=|\vec b|$
- **B. $\vec a\perp\vec b$** ← correct answer
- C. $\vec a\parallel\vec b$
- D. $\vec a=\vec b=0$

**Why**

1. Square both sides and expand. $|\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2=|\vec a|^2-2\,\vec a\cdot\vec b+|\vec b|^2$
2. Cancel the common terms. $4\,\vec a\cdot\vec b=0\;\Rightarrow\;\vec a\cdot\vec b=0$
3. A zero dot product of non-zero vectors means they are perpendicular.

> **Intuition**
> The diagonals
>
> \vec a+\vec b
>
> and
>
> \vec a-\vec b
>
> of a parallelogram are equal only for a rectangle.
>

**Book answer.** b

### Q1 (v)

If $\hat a,\hat b$ and $\hat c$ are mutually perpendicular unit vectors; the value of $|\hat a+\hat b+\hat c|$ is:

- A. 1
- B. $\sqrt2$
- **C. $\sqrt3$** ← correct answer
- D. 2

**Why**

1. Square the magnitude and expand. The dot products of different vectors are 0 (perpendicular) and $\hat x\cdot\hat x=1$ (unit). $|\hat a+\hat b+\hat c|^2=1+1+1+2(\hat a\cdot\hat b+\hat b\cdot\hat c+\hat c\cdot\hat a)=3+0=3$
2. Take the square root. $|\hat a+\hat b+\hat c|=\sqrt3$

**Book answer.** c

**Note.** The printed "$|\hat a+b+\hat c|$" is missing the hat on $b$; it is read as $|\hat a+\hat b+\hat c|$.

### Q1 (vi)

If $\vec a+\vec b+\vec c=0$ and $|\vec a|=3$, $|\vec b|=5$, $|\vec c|=7$ then angle between $\vec a$ and $\vec b$ is:

- A. $\tfrac\pi6$
- B. $\tfrac{2\pi}3$
- C. $\tfrac{5\pi}3$
- **D. $\tfrac\pi3$** ← correct answer

**Why**

1. From $\vec c=-(\vec a+\vec b)$, square the magnitudes. $|\vec c|^2=|\vec a|^2+2\,\vec a\cdot\vec b+|\vec b|^2\;\Rightarrow\;49=9+25+2\,\vec a\cdot\vec b\;\Rightarrow\;\vec a\cdot\vec b=\dfrac{15}2$
2. Use $\cos\theta=\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$. $\cos\theta=\dfrac{15/2}{15}=\dfrac12\;\Rightarrow\;\theta=\dfrac\pi3$

> **Common mistake**
> Option C,
>
> \tfrac{5\pi}{3}
>
> , is more than
>
> \pi
>
> , impossible for an angle between vectors.
>
> \tfrac{2\pi}{3}
>
> would give
>
> \cos\theta=-\tfrac12
>
> .
>

**Book answer.** d

### Q1 (vii)

If $\vec a=2\hat{i}+3\hat{j}-\hat{k}$; $\vec b=-\hat{i}+2\hat{j}-4\hat{k}$ and $\vec c=\hat{i}+\hat{j}+\hat{k}$ then the value of $(\vec a\times\vec b)\cdot(\vec a\times\vec c)$ is:

- A. 74
- **B. $-74$** ← correct answer
- C. 52
- D. $-52$

**Why**

1. Find the two cross products with determinants. $\vec a\times\vec b=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\2&3&-1\\-1&2&-4\end{vmatrix}=-10\hat{i}+9\hat{j}+7\hat{k},\qquad \vec a\times\vec c=\begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\2&3&-1\\1&1&1\end{vmatrix}=4\hat{i}-3\hat{j}-\hat{k}$
2. Dot product. $(-10)(4)+(9)(-3)+(7)(-1)=-40-27-7=-74$

> **Tip**
> Check:
>
> \vec a\times\vec b
>
> has components
>
> (3)(-4)-(-1)(2)=-10
>
> ,
>
> -[(2)(-4)-(-1)(-1)]=9
>
> ,
>
> (2)(2)-(3)(-1)=7
>
> .
>

**Book answer.** b

### Q1 (viii)

If $|\vec a\times\vec b|=4$ and $|\vec a\cdot\vec b|=2$; then $|\vec a|^2|\vec b|^2$ is:

- A. 6
- **B. 20** ← correct answer
- C. 2
- D. 8

**Why**

1. Use the Lagrange identity $|\vec a\times\vec b|^2+(\vec a\cdot\vec b)^2=|\vec a|^2|\vec b|^2$ (from $\sin^2\theta+\cos^2\theta=1$). $|\vec a|^2|\vec b|^2=16+4=20$

**Book answer.** b

### Q1 (ix)

If $\theta$ is the angle between the two vectors $\vec a$ and $\vec b$ and $|\vec a\times\vec b|=|\vec a\cdot\vec b|$ then value of $\theta$ is:

- A. 0
- B. $\tfrac\pi6$
- **C. $\tfrac\pi4$** ← correct answer
- D. $\tfrac\pi2$

**Why**

1. Write both sides with magnitudes. $|\vec a||\vec b|\sin\theta=|\vec a||\vec b||\cos\theta|\;\Rightarrow\;\tan\theta=1$
2. Of the options, $\theta=\dfrac\pi4$ satisfies $\tan\theta=1$.

> **Common mistake**
> \theta=0
>
> and
>
> \tfrac\pi2
>
> make one side zero and the other not;
>
> \tfrac\pi6
>
> gives
>
> \tan\theta=\tfrac1{\sqrt3}
>
> . (If
>
> \cos\theta
>
> is negative,
>
> \tfrac{3\pi}4
>
> also works, but it is not offered.)
>

**Book answer.** c

### Q1 (x)

The value of $[\vec a-\vec b\ \ \vec b-\vec c\ \ \vec c-\vec a]$ where $|\vec a|=1,|\vec b|=5,|\vec c|=3$ is:

- **A. 0** ← correct answer
- B. 1
- C. 6
- D. 15

**Why**

1. Add the three vectors in the triple product: they sum to zero, so one of them is minus the sum of the other two. $(\vec a-\vec b)+(\vec b-\vec c)+(\vec c-\vec a)=\vec0$
2. A scalar triple product is zero when its three vectors are coplanar, and three vectors with sum zero are coplanar (the third is a combination of the others). So the value is 0 whatever the magnitudes are. $[\vec a-\vec b\ \ \vec b-\vec c\ \ \vec c-\vec a]=0$

**Book answer.** a

### Q2

Find the value of $\lambda$ so that the vectors $\vec a=3\hat{i}-2\hat{j}+6\hat{k}$ and $\vec b=\hat{i}-\lambda\hat{j}+3\lambda\hat{k}$ are:

**Solution**

**(i) parallel**

1. Parallel vectors have components in the same ratio (book 3.2.6 vi). $\dfrac31=\dfrac{-2}{-\lambda}=\dfrac{6}{3\lambda}$
2. The first ratio is 3, so $\dfrac2\lambda=3$. $\lambda=\dfrac23$
3. Check the third ratio: $\dfrac{6}{3\lambda}=\dfrac{2}{\lambda}=3$. Correct.

\lambda=\dfrac23

**(ii) perpendicular**

1. Perpendicular vectors have zero dot product. $\vec a\cdot\vec b=(3)(1)+(-2)(-\lambda)+(6)(3\lambda)=0$
2. Simplify and solve. $3+2\lambda+18\lambda=0\;\Rightarrow\;20\lambda=-3\;\Rightarrow\;\lambda=-\dfrac3{20}$

\lambda=-\dfrac{3}{20}

**Book answer.** (i) $\dfrac23$; (ii) $-\dfrac3{20}$

### Q3

If $\vec a=-3\hat{i}+2\hat{j}+4\hat{k}$ and $\vec b=\hat{i}-2\hat{j}+4\hat{k}$ then find the component of $\vec a+\vec b$ along $\vec a-\vec b$.

**Solution**

1. Find the two vectors. $\vec a+\vec b=-2\hat{i}+0\hat{j}+8\hat{k},\qquad \vec a-\vec b=-4\hat{i}+4\hat{j}+0\hat{k}$
2. The component of $\vec u$ along $\vec v$ is $\dfrac{\vec u\cdot\vec v}{|\vec v|}$ (book 3.5.12). $(\vec a+\vec b)\cdot(\vec a-\vec b)=(-2)(-4)+0+0=8,\qquad |\vec a-\vec b|=\sqrt{16+16}=4\sqrt2$
3. Divide. $\dfrac{8}{4\sqrt2}=\dfrac{2}{\sqrt2}=\sqrt2$

\sqrt2

**Book answer.** $\sqrt2$

### Q4

Find $|\vec u|$ if $\hat v$ is unit vector and $(\vec u-\hat v)\cdot(\vec u+\hat v)=18$.

**Solution**

1. Expand the dot product with the distributive law; the cross terms $\vec u\cdot\hat v$ cancel by commutativity. $(\vec u-\hat v)\cdot(\vec u+\hat v)=\vec u\cdot\vec u+\vec u\cdot\hat v-\hat v\cdot\vec u-\hat v\cdot\hat v=|\vec u|^2-|\hat v|^2$
2. $\hat v$ is a unit vector, so $|\hat v|^2=1$. $|\vec u|^2-1=18\;\Rightarrow\;|\vec u|^2=19$
3. Take the positive square root (a magnitude). $|\vec u|=\sqrt{19}$

|\vec u|=\sqrt{19}

**Book answer.** $\sqrt{19}$

### Q5

The scalar product of $\hat{i}+\hat{j}-\hat{k}$ with the unit vector along the sum of the vectors $2\hat{i}-3\hat{j}+\hat{k}$ and $\lambda\hat{i}-2\hat{j}+3\hat{k}$ is $-1$. Find the value of $\lambda$.

**Solution**

1. The sum of the two vectors. $\vec s=(2+\lambda)\hat{i}-5\hat{j}+4\hat{k}$
2. Its magnitude, and the unit vector along it. $|\vec s|=\sqrt{(2+\lambda)^2+25+16}=\sqrt{(\lambda+2)^2+41},\qquad \hat s=\dfrac{\vec s}{|\vec s|}$
3. Scalar product with $\hat{i}+\hat{j}-\hat{k}$ equals $-1$. $\dfrac{(2+\lambda)-5-4}{\sqrt{(\lambda+2)^2+41}}=-1\;\Rightarrow\;\lambda-7=-\sqrt{(\lambda+2)^2+41}$
4. Square both sides (we check the sign afterwards). $\lambda^2-14\lambda+49=\lambda^2+4\lambda+4+41$
5. Simplify. $-18\lambda=-4\;\Rightarrow\;\lambda=\dfrac29$
6. Check: $\lambda-7=-\tfrac{61}{9}<0$, as required by $\lambda-7=-\sqrt{\cdots}$. With $\lambda=\tfrac29$: $\vec s=\tfrac{20}{9}\hat{i}-5\hat{j}+4\hat{k}$, $|\vec s|=\tfrac{61}{9}$ and $\dfrac{\vec s\cdot(1,1,-1)}{|\vec s|}=\dfrac{-61/9}{61/9}=-1$.

\lambda=\dfrac29

**Book answer.** $-\dfrac{11}{2}$

**Note.** The key prints $-\tfrac{11}{2}$, but substituting $\lambda=-\tfrac{11}{2}$ gives $\vec s=-\tfrac72\hat{i}-5\hat{j}+4\hat{k}$ and a scalar product $\dfrac{-12.5}{\sqrt{53.25}}\approx-1.71\neq-1$, so it does not satisfy the condition. $\lambda=\tfrac29$ does, as checked above.

### Q6

For any vector $\vec a$; prove that $|\vec a\times\hat{i}|^2+|\vec a\times\hat{j}|^2+|\vec a\times\hat{k}|^2=2|\vec a|^2$.

**Solution**

1. Let $\vec a=a_1\hat{i}+a_2\hat{j}+a_3\hat{k}$. Use the Lagrange identity $|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2$ with $\vec b$ equal to each unit vector (so $|\vec b|=1$). $|\vec a\times\hat{i}|^2=|\vec a|^2-(\vec a\cdot\hat{i})^2=|\vec a|^2-a_1^2$
2. In the same way for $\hat{j}$ and $\hat{k}$. $|\vec a\times\hat{j}|^2=|\vec a|^2-a_2^2,\qquad |\vec a\times\hat{k}|^2=|\vec a|^2-a_3^2$
3. Add the three results. $\text{sum}=3|\vec a|^2-(a_1^2+a_2^2+a_3^2)=3|\vec a|^2-|\vec a|^2=2|\vec a|^2$

> **Tip**
> Direct check for one term:
>
> \vec a\times\hat{i}=a_2(-\hat{k})+a_3\hat{j}
>
> , so
>
> |\vec a\times\hat{i}|^2=a_2^2+a_3^2=|\vec a|^2-a_1^2
>
> .
>

|\vec a\times\hat{i}|^2+|\vec a\times\hat{j}|^2+|\vec a\times\hat{k}|^2=2|\vec a|^2

### Q7

With usual notations for a triangle $ABC$; prove that $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$ by vector method.

**Solution**


![Triangle ABC with side vectors c, a, b drawn head to tail around the triangle and angles alpha, beta, gamma at A, B, C.](images/unit-3-vectors-in-space-fig51.svg)

*Triangle ABC with \vec c=\overrightarrow{AB} , \vec a=\overrightarrow{BC} , \vec b=\overrightarrow{CA} taken head to tail; a,b,c are the side lengths opposite A,B,C and \alpha,\beta,\gamma the angles.*


1. Take the sides as vectors head to tail: $\vec c=\overrightarrow{AB}$, $\vec a=\overrightarrow{BC}$, $\vec b=\overrightarrow{CA}$. Going round the triangle returns to the start. $\vec a+\vec b+\vec c=\vec0$
2. For three vectors with sum zero, the cross products of consecutive pairs are equal (Exercise 3.3, question 7(ii)). $\vec a\times\vec b=\vec b\times\vec c=\vec c\times\vec a$
3. Take magnitudes using $|\vec x\times\vec y|=|\vec x||\vec y|\sin\theta$. The angle between $\vec a=\overrightarrow{BC}$ and $\vec b=\overrightarrow{CA}$ (head to tail) is $180^\circ-\gamma$, between $\vec b,\vec c$ it is $180^\circ-\alpha$ and between $\vec c,\vec a$ it is $180^\circ-\beta$. Since $\sin(180^\circ-\theta)=\sin\theta$: $ab\sin\gamma=bc\sin\alpha=ca\sin\beta$
4. Divide every term by $abc$. $\dfrac{\sin\gamma}{c}=\dfrac{\sin\alpha}{a}=\dfrac{\sin\beta}{b}$
5. Take reciprocals. $\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}$

\dfrac{a}{\sin\alpha}=\dfrac{b}{\sin\beta}=\dfrac{c}{\sin\gamma}

### Q8

Suppose an airplane has a velocity relative to the air with a speed of 200 km/h and a direction of $60^\circ$. Suppose the wind is blowing from the west at 40 km/h. Calculate the ground speed and the true course for the plane.

**Solution**

**Method (as in the book's Example 28).** Directions are headings measured clockwise from north, so heading $60^\circ$ is the angle $90^\circ-60^\circ=30^\circ$ from the $x$-axis (east). The ground velocity is the sum of the plane's velocity relative to the air and the wind velocity.

1. Velocity of the plane relative to the air. $\vec P=200\cos30^\circ\,\hat{i}+200\sin30^\circ\,\hat{j}=173.21\hat{i}+100\hat{j}$
2. The wind blows from the west, so it blows towards the east: $\vec W=40\hat{i}$.
3. Ground velocity. $\vec G=\vec P+\vec W=213.21\hat{i}+100\hat{j}$
4. Ground speed. $|\vec G|=\sqrt{213.21^2+100^2}=\sqrt{55457}\approx235.49\ \text{km/h}$
5. Angle above the $x$-axis, and then the true course (heading from north). $\theta=\tan^{-1}\dfrac{100}{213.21}\approx25.13^\circ,\qquad \text{course}=90^\circ-25.13^\circ=64.87^\circ$

![Air velocity $\vec P$ (200 km/h, bearing $60^\circ$), wind $\vec W$ (40 km/h towards the east) and ground velocity $\vec G=\vec P+\vec W$.](../../images-shared/chart/3a48a26834eaadbb.png)

*Air velocity $\vec P$ (200 km/h, bearing $60^\circ$), wind $\vec W$ (40 km/h towards the east) and ground velocity $\vec G=\vec P+\vec W$.*

\text{ground speed}\approx235.49\ \text{km/h},\ \text{true course}\approx64.87^\circ

**Book answer.** Ground speed $\approx235.492$ km/h; true course $\approx64.872^\circ$

### Q9

A pilot wants to have a true course of $100^\circ$ with a ground speed of 250 km/h. If the wind has a velocity vector $(r,\theta)=(20,30^\circ)$, what should be the speed and direction of airplane with respect to air.

**Solution**

**Method.** Ground velocity $\vec G=\vec P+\vec W$, so the velocity relative to the air is $\vec P=\vec G-\vec W$. The course $100^\circ$ is a heading from north, that is the angle $90^\circ-100^\circ=-10^\circ$ from the $x$-axis. The wind vector $(r,\theta)=(20,30^\circ)$ is in polar form: magnitude 20 at the angle $30^\circ$ from the $x$-axis.

1. Ground velocity. $\vec G=250\cos(-10^\circ)\,\hat{i}+250\sin(-10^\circ)\,\hat{j}=246.20\hat{i}-43.41\hat{j}$
2. Wind velocity. $\vec W=20\cos30^\circ\,\hat{i}+20\sin30^\circ\,\hat{j}=17.32\hat{i}+10\hat{j}$
3. Velocity relative to the air. $\vec P=\vec G-\vec W=228.88\hat{i}-53.41\hat{j}$
4. Speed. $|\vec P|=\sqrt{228.88^2+53.41^2}=\sqrt{55239}\approx235.03\ \text{km/h}$
5. Direction: the angle below the $x$-axis, then the heading from north. $\tan^{-1}\dfrac{53.41}{228.88}\approx13.14^\circ\ \text{below east},\qquad \text{heading}=90^\circ+13.14^\circ\approx103.14^\circ$

![Wanted: air velocity $\vec P$ so that $\vec P+\vec W=\vec G$, the ground velocity (250 km/h on a course of $100^\circ$).](../../images-shared/chart/79e21dbf99e989b7.png)

*Wanted: air velocity $\vec P$ so that $\vec P+\vec W=\vec G$, the ground velocity (250 km/h on a course of $100^\circ$).*

\text{speed}\approx235.03\ \text{km/h},\ \text{heading}\approx103.1^\circ

**Book answer.** Speed $\approx237.816$ km/h; direction $\approx107.980^\circ$

**Note.** We read the wind $(r,\theta)=(20,30^\circ)$ as polar form, as the notation says. The key's values come from treating the wind as the components $20\hat{i}+30\hat{j}$: then $\vec P=226.20\hat{i}-73.41\hat{j}$, giving $237.82$ km/h and $107.98^\circ$. That reading is not what $(r,\theta)$ means, so our values differ from the key.

## FBISE 2025 and 2026 questions

Questions from the FBISE HSSC-I 2026 (1st Annual) and FBISE HSSC-I 2025 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### 2025 Annual I, Set B, MCQ 11 · 1 mark

If dot product of two vectors is zero then angle between them is:

- A. $180^\circ$
- **B. $90^\circ$** ← correct answer
- C. $45^\circ$
- D. $0^\circ$

**Why**

$\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=0$ gives $\cos\theta=0$, so $\theta=90^\circ$.

$0^\circ$ would make the dot product maximum ($|\vec a||\vec b|$), and $180^\circ$ makes it $-|\vec a||\vec b|$; it is the cross product that vanishes at $0^\circ$ and $180^\circ$.

### 2025 Annual I, Set B, MCQ 12 · 1 mark

If $\vec a\cdot(\vec b\times\vec c)=12$ then volume of parallelepiped with $\vec a$, $\vec b$ and $\vec c$ as co-terminal edges is:

- A. 6
- **B. 12** ← correct answer
- C. 24
- D. 36

**Why**

The volume of the parallelepiped with co-terminal edges $\vec a,\vec b,\vec c$ is $|\vec a\cdot\vec b\times\vec c|=|12|=12$ (book 3.7.5).

Options A, C and D come from dividing or multiplying 12 by some factor. The $\tfrac16$ is only for the tetrahedron (which would give 2), so it is not needed here; the parallelepiped volume is the triple product itself.

**Note.** The printed question reads a.b x c = 12; it is taken as the scalar triple product $\vec a\cdot(\vec b\times\vec c)$.

### 2025 Annual I, Set B, MCQ 13 · 1 mark

A force $\vec F=2\hat i+\hat j+3\hat k$ moves an object along a displacement vector $\vec d=3\hat i+4\hat j-2\hat k$. What is the work done?

- A. -4
- B. 10
- **C. 4** ← correct answer
- D. 16

**Why**

$W=\vec F\cdot\vec d=(2)(3)+(1)(4)+(3)(-2)=6+4-6=4$.

Option B, 10, comes from ignoring the $\hat k$ term ($6+4+0$), option D, 16, from using $+6$ instead of $-6$ for it, and option A, $-4$, from flipping the overall sign. The $\hat k$ product is $(3)(-2)=-6$.

### 2026 Annual I, Set B, MCQ 16 · 1 mark

Scalar product of two non-zero vectors is maximum when both vectors are:

- **A. Parallel** ← correct answer
- B. In opposite direction
- C. Mutually perpendicular
- D. At $45^\circ$ to each other

**Why**

$\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta$ is largest when $\cos\theta=1$, that is $\theta=0^\circ$, so the vectors are parallel (same direction).

Mutually perpendicular vectors give $\cos90^\circ=0$, the smallest magnitude, not the largest; opposite directions give $\cos180^\circ=-1$, the minimum value.

### 2026 Annual I, Set B, MCQ 17 · 1 mark

If vector $\vec u=2\hat i+3\hat j-4\hat k$ and $\vec v=-2\hat i-\hat k$ then the dot product of $\vec u$ and $\vec v$ will be:

- A. 6
- B. 5
- **C. 0** ← correct answer
- D. $-2$

**Why**

$\vec u\cdot\vec v=(2)(-2)+(3)(0)+(-4)(-1)=-4+0+4=0$. The $\hat j$ component of $\vec v$ is $0$, so the middle product vanishes.

The vectors are perpendicular. Option D, $-2$, comes from adding $-4$ and the $+2$ that is not there; the $\hat k$ term is $(-4)(-1)=+4$, not $-4$.

### 2026 Annual I, Set B, MCQ 18 · 1 mark

Three vectors $\vec P,\vec Q$ and $\vec R$ are coplanar if:

- A. $\vec P\times(\vec Q\times\vec R)=0$
- B. $(\vec P\cdot\vec Q)\times\vec R=0$
- C. $(\vec P\cdot\vec Q)\cdot\vec R=0$
- **D. $\vec P\cdot(\vec Q\times\vec R)=0$** ← correct answer

**Why**

Three vectors are coplanar when their scalar triple product is zero, $\vec P\cdot(\vec Q\times\vec R)=0$ (book 3.7.6): $\vec Q\times\vec R$ is perpendicular to the plane of $\vec Q$ and $\vec R$, and if $\vec P$ lies in that plane it is perpendicular to $\vec Q\times\vec R$.

Options B and C are meaningless: $\vec P\cdot\vec Q$ is a scalar, and a scalar has no cross or dot product with a vector. Option A is a vector (zero or not) and is a different condition.

### 2025 Annual I, Set B, Q.2 (i) OR · 4 marks

A triangular park has its three corners located at points A(2, 3, 1), B(5, 7, 2), and C(1, 4, 3). Find area of the park using cross product of vectors.

**Solution**

1. The area of a triangle with sides $\overrightarrow{AB}$ and $\overrightarrow{AC}$ is $\dfrac12|\overrightarrow{AB}\times\overrightarrow{AC}|$ (book 3.6.4).
2. Find the two side vectors from $A(2,3,1)$ (head minus tail). $\overrightarrow{AB}=3\hat i+4\hat j+\hat k,\qquad\overrightarrow{AC}=-\hat i+\hat j+2\hat k$
3. Write the cross product as a determinant. $\overrightarrow{AB}\times\overrightarrow{AC}=\begin{vmatrix}\hat i&\hat j&\hat k\\3&4&1\\-1&1&2\end{vmatrix}$
4. Expand along the first row (the middle term has a minus sign). $=(4\cdot2-1\cdot1)\hat i-(3\cdot2-1\cdot(-1))\hat j+(3\cdot1-4\cdot(-1))\hat k$
5. Evaluate. $=7\hat i-7\hat j+7\hat k$
6. Magnitude. $|\overrightarrow{AB}\times\overrightarrow{AC}|=\sqrt{49+49+49}=7\sqrt3$
7. Area is half of this. $\text{Area}=\dfrac{7\sqrt3}{2}\approx6.06\ \text{sq. units}$

\text{Area}=\dfrac{7\sqrt3}{2}\ \text{sq. units}

### 2025 Annual I, Set B, Q.2 (iii) · 4 marks

Find the value of $p$ such that vectors $\hat i+2\hat j+p\hat k$, $3\hat i+p\hat j+4\hat k$ and $2\hat i+3\hat j+4\hat k$ are coplanar.

**Solution**

1. Coplanar vectors have scalar triple product zero (book 3.7.6).
2. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\begin{vmatrix}1&2&p\\3&p&4\\2&3&4\end{vmatrix}=0$
3. Expand along the first row (the middle term has a minus sign). $1(4p-12)-2(12-8)+p(9-2p)=0$
4. Simplify. $4p-12-8+9p-2p^{2}=0\;\Longrightarrow\;-2p^{2}+13p-20=0$
5. Multiply by $-1$ and factorise. $2p^{2}-13p+20=0\;\Longrightarrow\;(2p-5)(p-4)=0$
6. Solve. $p=4\quad\text{or}\quad p=\dfrac52$

p=4\ \text{or}\ p=\dfrac52

### 2026 Annual I, Set B, Q.2 (vi) OR · 4 marks

A force $\vec F=3\hat i-2\hat j+\hat k$ acts at point $(1,2,3)$. Find the moment about the origin.

**Solution**

1. The moment of a force $\vec F$ about a point $O$ is $\vec M=\vec r\times\vec F$, where $\vec r$ is the position vector, from $O$, of the point where the force acts (book 3.6.8). About the origin $\vec r=\hat i+2\hat j+3\hat k$.
2. Write the cross product as a determinant, with $\vec r$ in row 2 and $\vec F=3\hat i-2\hat j+\hat k$ in row 3. $\vec M=\begin{vmatrix}\hat i&\hat j&\hat k\\1&2&3\\3&-2&1\end{vmatrix}$
3. Expand along the first row (the middle term has a minus sign). $\vec M=(2\cdot1-3\cdot(-2))\hat i-(1\cdot1-3\cdot3)\hat j+(1\cdot(-2)-2\cdot3)\hat k$
4. Evaluate the brackets. $\vec M=8\hat i+8\hat j-8\hat k$
5. The magnitude of the moment. $|\vec M|=\sqrt{64+64+64}=\sqrt{192}=8\sqrt3$

\vec M=8\hat i+8\hat j-8\hat k,\quad|\vec M|=8\sqrt3

### 2026 Annual I, Set B, Q.2 (viii) · 4 marks

Find the volume of the parallelepiped: $\vec a=\hat i+\hat j+2\hat k$, $\vec b=2\hat i+\hat j-\hat k$, $\vec c=\hat i+\hat k$.

**Solution**

1. The volume of a parallelepiped with coterminal edges $\vec a,\vec b,\vec c$ is $V=|\vec a\cdot\vec b\times\vec c|$ (book 3.7.5).
2. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}1&1&2\\2&1&-1\\1&0&1\end{vmatrix}$
3. Expand along the first row (the middle term has a minus sign). $=1(1\cdot1-(-1)\cdot0)-1(2\cdot1-(-1)\cdot1)+2(2\cdot0-1\cdot1)$
4. Evaluate. $=1-3-2=-4$
5. Volume is the absolute value, since a volume cannot be negative. $V=|-4|=4$

V=4\ \text{cubic units}

### 2026 Annual I, Set B, Q.2 (x) OR · 4 marks

Find the value of $\lambda$ so that vectors $\vec v=\hat i-\hat j+\hat k$, $\vec u=2\hat i+\hat j+\hat k$ and $\vec w=-\hat i+\lambda\hat j+2\hat k$ are coplanar.

**Solution**

1. Three vectors are coplanar when $\vec v\cdot\vec u\times\vec w=0$ (book 3.7.6), that is, when their determinant is zero.
2. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\begin{vmatrix}1&-1&1\\2&1&1\\-1&\lambda&2\end{vmatrix}=0$
3. Expand along the first row (the middle term has a minus sign). $1(1\cdot2-1\cdot\lambda)-(-1)(2\cdot2-1\cdot(-1))+1(2\lambda-1\cdot(-1))=0$
4. Simplify each bracket. $(2-\lambda)+5+(2\lambda+1)=0$
5. Collect terms and solve. $8+\lambda=0\;\Longrightarrow\;\lambda=-8$

\lambda=-8

**Note.** This is Example 27 of the book (same three vectors).

### 2025 Annual I, Set B, Q.2 (xi) (a)

A force $\vec F=6\hat i+8\hat j+4\hat k$ acts on an object. The object moves from A(1,2,3) to point B(4,6,5). Find the displacement vector $\vec d$.

**Solution**

1. Displacement is the position vector of the end point minus that of the start (head minus tail).
2. Subtract component by component. $\vec d=\overrightarrow{AB}=(4-1)\hat i+(6-2)\hat j+(5-3)\hat k=3\hat i+4\hat j+2\hat k$

\vec d=3\hat i+4\hat j+2\hat k

### 2025 Annual I, Set B, Q.2 (xi) (b)

A force $\vec F=6\hat i+8\hat j+4\hat k$ acts on an object. The object moves from A(1,2,3) to point B(4,6,5). Calculate work done by the force $\vec F$.

**Solution**

1. Work done is $W=\vec F\cdot\vec d$ (book 3.5.13), with $\vec d=3\hat i+4\hat j+2\hat k$ from part (a).
2. Multiply matching components and add. $W=(6)(3)+(8)(4)+(4)(2)=18+32+8$
3. Add. $W=58$

W=58\ \text{units of work}

### 2025 Annual I, Set B, Q.3 OR (a)

If $\vec a=3\hat i-2\hat j+4\hat k$ and $\vec b=\hat i+2\hat j-\hat k$, find $\vec a\times\vec b$.

**Solution**

1. Write the cross product as a determinant (book 3.6.3), the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\3&-2&4\\1&2&-1\end{vmatrix}$
2. Expand along the first row (the middle term has a minus sign). $\vec a\times\vec b=((-2)(-1)-4\cdot2)\hat i-(3\cdot(-1)-4\cdot1)\hat j+(3\cdot2-(-2)\cdot1)\hat k$
3. Evaluate the brackets. $\vec a\times\vec b=-6\hat i+7\hat j+8\hat k$

\vec a\times\vec b=-6\hat i+7\hat j+8\hat k

### 2025 Annual I, Set B, Q.3 OR (b)

If $\vec a=3\hat i-2\hat j+4\hat k$ and $\vec b=\hat i+2\hat j-\hat k$, find $(\vec a\times\vec b)\cdot\vec a$ and verify that $\vec a\times\vec b\perp\vec a$.

**Solution**

1. From part (a), $\vec a\times\vec b=-6\hat i+7\hat j+8\hat k$. Take its dot product with $\vec a$.
2. Multiply matching components and add. $(-6)(3)+(7)(-2)+(8)(4)=-18-14+32$
3. The dot product is zero, and neither vector is zero, so $\cos\theta=0$: the angle between $\vec a\times\vec b$ and $\vec a$ is $90^\circ$. $(\vec a\times\vec b)\cdot\vec a=0\;\Longrightarrow\;\vec a\times\vec b\perp\vec a$

(\vec a\times\vec b)\cdot\vec a=0,\ \text{so }\vec a\times\vec b\perp\vec a

### 2025 Annual I, Set B, Q.3 OR (c)

If $\vec a=3\hat i-2\hat j+4\hat k$ and $\vec b=\hat i+2\hat j-\hat k$, find $(\vec a\times\vec b)\cdot\vec b$ and verify that $\vec a\times\vec b\perp\vec b$.

**Solution**

1. From part (a), $\vec a\times\vec b=-6\hat i+7\hat j+8\hat k$. Take its dot product with $\vec b$.
2. Multiply matching components and add. $(-6)(1)+(7)(2)+(8)(-1)=-6+14-8$
3. The dot product is zero, so the angle is $90^\circ$. $(\vec a\times\vec b)\cdot\vec b=0\;\Longrightarrow\;\vec a\times\vec b\perp\vec b$

(\vec a\times\vec b)\cdot\vec b=0,\ \text{so }\vec a\times\vec b\perp\vec b

### 2026 Annual I, Set B, Q.6 OR (a) · 5+3 = 5 marks

Prove that scalar triple product is invariant under cyclic permutation.

**Solution**

##### Statement

For any three vectors, $\vec a\cdot\vec b\times\vec c=\vec b\cdot\vec c\times\vec a=\vec c\cdot\vec a\times\vec b$. Moving the vectors one place round the cycle $\vec a\to\vec b\to\vec c\to\vec a$ leaves the scalar triple product unchanged.

##### Proof

1. Let $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$, $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$, $\vec c=c_1\hat i+c_2\hat j+c_3\hat k$. The scalar triple product is the determinant with one vector in each row (book 3.7.2). $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}$
2. In the same way $\vec b\cdot\vec c\times\vec a$ has the rows $\vec b,\vec c,\vec a$. $\vec b\cdot\vec c\times\vec a=\begin{vmatrix}b_1&b_2&b_3\\c_1&c_2&c_3\\a_1&a_2&a_3\end{vmatrix}$
3. Go from the first determinant to the second by two row interchanges: swap $R_1\leftrightarrow R_2$ (rows become $\vec b,\vec a,\vec c$), then $R_2\leftrightarrow R_3$ (rows become $\vec b,\vec c,\vec a$). Interchanging two rows changes the sign of a determinant, so two interchanges change it twice, which restores the original sign. $(-1)(-1)=+1$
4. Hence the two determinants are equal. $\vec a\cdot\vec b\times\vec c=\vec b\cdot\vec c\times\vec a$
5. The same argument applied once more (rows $\vec c,\vec a,\vec b$) gives the third equality. $\vec a\cdot\vec b\times\vec c=\vec b\cdot\vec c\times\vec a=\vec c\cdot\vec a\times\vec b$

> **Remember**
> Another route: the dot and cross may be swapped (book 3.7.4), so
>
> \vec a\cdot\vec b\times\vec c=\vec a\times\vec b\cdot\vec c=\vec c\cdot\vec a\times\vec b
>
> by commutativity of the dot product. Repeating the step gives the rest.
>

\vec a\cdot\vec b\times\vec c=\vec b\cdot\vec c\times\vec a=\vec c\cdot\vec a\times\vec b

### 2026 Annual I, Set B, Q.6 OR (b) · 5+3 = 3 marks

Verify, using vectors $\hat i,\hat j,\hat k$, that the scalar triple product is invariant under cyclic permutation.

**Solution**

1. Take $\vec a=\hat i$, $\vec b=\hat j$, $\vec c=\hat k$ and use $\hat j\times\hat k=\hat i$, $\hat k\times\hat i=\hat j$, $\hat i\times\hat j=\hat k$ (book 3.7.3).
2. First product: cross first, then dot. $\hat i\cdot\hat j\times\hat k=\hat i\cdot\hat i=1$
3. Cyclic shift $\vec b\cdot\vec c\times\vec a$. $\hat j\cdot\hat k\times\hat i=\hat j\cdot\hat j=1$
4. Cyclic shift $\vec c\cdot\vec a\times\vec b$. $\hat k\cdot\hat i\times\hat j=\hat k\cdot\hat k=1$
5. All three are equal. $\hat i\cdot\hat j\times\hat k=\hat j\cdot\hat k\times\hat i=\hat k\cdot\hat i\times\hat j=1$

\hat i\cdot\hat j\times\hat k=\hat j\cdot\hat k\times\hat i=\hat k\cdot\hat i\times\hat j=1

### 2026 Annual I, Set D, MCQ 11 · 1 mark

If dot product of two non-zero vectors is zero, then both vectors are:

- A. parallel
- B. equal
- **C. mutually perpendicular** ← correct answer
- D. in opposite direction

**Why**

$\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=0$ with both magnitudes non-zero forces $\cos\theta=0$, so $\theta=90^\circ$: the vectors are mutually perpendicular.

Parallel vectors have $\cos\theta=\pm1$, so their dot product is $\pm|\vec a||\vec b|$, not zero. It is the cross product that is zero for parallel vectors.

### 2025 Annual I, Set D, MCQ 11 · 1 mark

If dot product of two vectors is zero then angle between them is:

- A. $180^\circ$
- **B. $90^\circ$** ← correct answer
- C. $45^\circ$
- D. $0^\circ$

**Why**

$\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=0$ gives $\cos\theta=0$, so $\theta=90^\circ$.

$0^\circ$ would make the dot product maximum ($|\vec a||\vec b|$), and $180^\circ$ makes it $-|\vec a||\vec b|$; it is the cross product that vanishes at $0^\circ$ and $180^\circ$.

### 2026 Annual I, Set D, MCQ 12 · 1 mark

If $\vec a=a_1\hat i+b_1\hat j$ and $\vec b=a_2\hat i+b_2\hat j$ then $\vec a\cdot\vec b$ is equal to:

- **A. $a_1a_2+b_1b_2$** ← correct answer
- B. $a_1a_2-b_1b_2$
- C. $a_1b_1+a_2b_2$
- D. $a_2b_1-a_1b_2$

**Why**

Multiply matching components and add (book 3.5.2): $\vec a\cdot\vec b=a_1a_2+b_1b_2$, because $\hat i\cdot\hat i=\hat j\cdot\hat j=1$ and $\hat i\cdot\hat j=0$.

Option D, $a_2b_1-a_1b_2$, has the shape of a $2\times2$ determinant, which belongs to the cross product, not the dot product.

### 2025 Annual I, Set D, MCQ 12 · 1 mark

If $\vec a\perp\vec b$, then projection of $\vec a$ on $\vec b$ is:

- A. -1
- **B. 0** ← correct answer
- C. 1
- D. Undefined

**Why**

The projection of $\vec a$ on $\vec b$ is $\dfrac{\vec a\cdot\vec b}{|\vec b|}$ (book 3.5.11). If $\vec a\perp\vec b$ then $\vec a\cdot\vec b=0$, so the projection is $0$ (the vector has no component along $\vec b$).

It is not undefined: the formula only fails when $|\vec b|=0$, which is not the case for a perpendicular pair of non-zero vectors.

### 2026 Annual I, Set D, MCQ 13 · 1 mark

Two vectors $\vec a$ and $\vec b$ will be orthogonal, if the angle $\theta$ between them is:

- A. $\pi$
- **B. $\dfrac{\pi}{2}$** ← correct answer
- C. $2\pi$
- D. $\dfrac{2\pi}{3}$

**Why**

Orthogonal means perpendicular, so $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=0$, giving $\cos\theta=0$ and $\theta=\dfrac{\pi}{2}$.

$\pi$ is the angle for opposite directions and $2\pi$ (a full turn) brings the vector back to parallel; neither is a right angle.

### 2025 Annual I, Set D, MCQ 13 · 1 mark

What is the volume of a parallelepiped formed by vectors $\hat i+\hat j$, $\hat j+\hat k$ and $\hat k+\hat i$?

- A. 0
- B. 1
- C. $\sqrt2$
- **D. 2** ← correct answer

**Why**

1. Volume is $|\vec a\cdot\vec b\times\vec c|$ (book 3.7.5). Write the determinant with the three vectors as rows. $\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}$
2. Expand along the first row. $=1(1\cdot1-1\cdot0)-1(0\cdot1-1\cdot1)+0=1+1=2$

Option A, 0, would mean the vectors are coplanar; they are not, since the determinant is non-zero. Option B, 1, is the volume of the unit cube, whereas these three edges span a solid of volume 2.

### 2026 Annual I, Set D, Q.2 (i) OR · 4 marks

A force $\vec F=2\hat i+3\hat j+\hat k$ moves an object through displacement $\vec d=\hat i+2\hat j+2\hat k$. Find the work done.

**Solution**

1. Work done is the dot product of force and displacement, $W=\vec F\cdot\vec d$ (book 3.5.13).
2. Multiply matching components and add. $W=(2)(1)+(3)(2)+(1)(2)=2+6+2$
3. Add. $W=10$

W=10\ \text{units of work}

### 2025 Annual I, Set D, Q.2 (i) OR (a)

A mechanic applies a force $\vec F=3\hat i+4\hat j+5\hat k$ at point A(14,-3,6) to turn a bolt with pivot at P(2,-2,1). Find the moment arm $\vec r$.

**Solution**

1. The moment arm is the position vector from the pivot $P$ to the point of application $A$ (head minus tail).
2. Subtract $P(2,-2,1)$ from $A(14,-3,6)$. $\vec r=\overrightarrow{PA}=(14-2)\hat i+(-3+2)\hat j+(6-1)\hat k=12\hat i-\hat j+5\hat k$

\vec r=12\hat i-\hat j+5\hat k

### 2025 Annual I, Set D, Q.2 (i) OR (b)

A mechanic applies a force $\vec F=3\hat i+4\hat j+5\hat k$ at point A(14,-3,6) to turn a bolt with pivot at P(2,-2,1). Find the moment vector $\vec M$ about the bolt.

**Solution**

1. The moment about the pivot is $\vec M=\vec r\times\vec F$ (book 3.6.8), with $\vec r=12\hat i-\hat j+5\hat k$ from part (a) and $\vec F=3\hat i+4\hat j+5\hat k$.
2. Write the cross product as a determinant, $\vec r$ in row 2 and $\vec F$ in row 3. $\vec M=\begin{vmatrix}\hat i&\hat j&\hat k\\12&-1&5\\3&4&5\end{vmatrix}$
3. Expand along the first row (the middle term has a minus sign). $\vec M=((-1)(5)-5\cdot4)\hat i-(12\cdot5-5\cdot3)\hat j+(12\cdot4-(-1)\cdot3)\hat k$
4. Evaluate the brackets. $\vec M=-25\hat i-45\hat j+51\hat k$

\vec M=-25\hat i-45\hat j+51\hat k

### 2026 Annual I, Set D, Q.2 (iii) · 4 marks

Find the volume of a tetrahedron formed by vectors: $\vec a=2\hat i+\hat j$, $\vec b=\hat i+3\hat j+\hat k$, $\vec c=\hat j+\hat k$.

**Solution**

1. The volume of a tetrahedron with coterminal edges $\vec a,\vec b,\vec c$ is $V=\dfrac16|\vec a\cdot\vec b\times\vec c|$ (book 3.7.5).
2. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\vec a\cdot\vec b\times\vec c=\begin{vmatrix}2&1&0\\1&3&1\\0&1&1\end{vmatrix}$
3. Expand along the first row (the middle term has a minus sign). $=2(3\cdot1-1\cdot1)-1(1\cdot1-1\cdot0)+0$
4. Evaluate. $=4-1=3$
5. Divide by 6. $V=\dfrac16|3|=\dfrac12$

V=\dfrac12\ \text{cubic unit}

### 2025 Annual I, Set D, Q.2 (iii) · 4 marks

Find the value of $\lambda$ such that vectors $\hat i+4\hat j+2\hat k$, $2\hat i-\hat j+3\hat k$ and $\lambda\hat i+3\hat j+5\hat k$ are coplanar.

**Solution**

1. Coplanar vectors have scalar triple product zero (book 3.7.6).
2. Write the scalar triple product as a determinant, one vector in each row (book 3.7.2). $\begin{vmatrix}1&4&2\\2&-1&3\\\lambda&3&5\end{vmatrix}=0$
3. Expand along the first row (the middle term has a minus sign). $1(-5-9)-4(10-3\lambda)+2(6+\lambda)=0$
4. Simplify. $-14-40+12\lambda+12+2\lambda=0\;\Longrightarrow\;14\lambda-42=0$
5. Solve. $\lambda=3$

\lambda=3

### 2026 Annual I, Set D, Q.2 (v) OR · 4 marks

Find the angle between vectors: $\vec a=4\hat i+\hat j-8\hat k$, $\vec b=\hat i+4\hat j+\hat k$.

**Solution**

1. The angle between two vectors satisfies $\cos\theta=\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$ (book 3.5.9).
2. Dot product. $\vec a\cdot\vec b=(4)(1)+(1)(4)+(-8)(1)=4+4-8=0$
3. Magnitudes (not needed to finish, since the numerator is zero, but both are non-zero). $|\vec a|=\sqrt{16+1+64}=9,\quad|\vec b|=\sqrt{1+16+1}=3\sqrt2$
4. Substitute. $\cos\theta=\dfrac{0}{9\cdot3\sqrt2}=0\;\Longrightarrow\;\theta=90^\circ$

\theta=90^\circ\ \left(\dfrac{\pi}{2}\right)

### 2025 Annual I, Set D, Q.2 (v) OR · 4 marks

A force $\vec F=5\hat i+3\hat j+4\hat k$ is applied to move an object from $A(2,3,1)$ to $B(5,7,4)$. Find work done by the force.

**Solution**

1. Displacement from $A(2,3,1)$ to $B(5,7,4)$ (head minus tail). $\vec d=\overrightarrow{AB}=3\hat i+4\hat j+3\hat k$
2. Work done is $W=\vec F\cdot\vec d$ (book 3.5.13), with $\vec F=5\hat i+3\hat j+4\hat k$. $W=(5)(3)+(3)(4)+(4)(3)=15+12+12$
3. Add. $W=39$

W=39\ \text{units of work}

### 2025 Annual I, Set D, Q.2 (viii) OR (a)

A boat is sailing north at 10 km/h but is also being pushed east by ocean currents at 5 km/h. Find the actual speed (V) of the boat.

**Solution**

The two motions act at right angles, so the velocity vectors $\vec V_N$ (10 km/h north) and $\vec V_E$ (5 km/h east) are the legs of a right triangle and the actual velocity $\vec V$ is its hypotenuse (resultant, by the triangle law of vector addition).


![Right triangle with a vertical side V_N of 10 km/h pointing north, a horizontal side V_E of 5 km/h pointing east, the hypotenuse V as the resultant and the angle theta between V_N and V.](images/unit-3-vectors-in-space-fig52.svg)

*Velocity triangle: V_N=10 , V_E=5 , resultant V and the angle \theta from north.*


1. Pythagoras in the right triangle. $V=\sqrt{V_N^{2}+V_E^{2}}=\sqrt{10^{2}+5^{2}}=\sqrt{125}$
2. Simplify. $V=5\sqrt5\approx11.18\ \text{km/h}$

V=5\sqrt5\approx11.18\ \mathrm{km/h}

### 2025 Annual I, Set D, Q.2 (viii) OR (b)

A boat is sailing north at 10 km/h but is also being pushed east by ocean currents at 5 km/h. Find the direction angle $\theta$ of the boat relative to due north.

**Solution**

In the velocity triangle of part (a), $\theta$ is the angle at the start between the north leg $V_N$ and the resultant $V$. The side opposite $\theta$ is $V_E$ and the side adjacent is $V_N$.

1. Tangent of the angle. $\tan\theta=\dfrac{V_E}{V_N}=\dfrac{5}{10}=\dfrac12$
2. Take the inverse tangent. $\theta=\tan^{-1}\left(\dfrac12\right)\approx26.57^\circ$

So the boat travels about $26.6^\circ$ east of north.

\theta=\tan^{-1}\tfrac12\approx26.57^\circ\ \text{east of north}

### 2026 Annual I, Set D, Q.3 OR (a)

If $\vec a=3\hat i-2\hat j+4\hat k$ and $\vec b=\hat i+2\hat j-\hat k$, find $\vec a\times\vec b$.

**Solution**

1. Write the cross product as a determinant (book 3.6.3), the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\3&-2&4\\1&2&-1\end{vmatrix}$
2. Expand along the first row (the middle term has a minus sign). $\vec a\times\vec b=((-2)(-1)-4\cdot2)\hat i-(3\cdot(-1)-4\cdot1)\hat j+(3\cdot2-(-2)\cdot1)\hat k$
3. Evaluate the brackets. $\vec a\times\vec b=-6\hat i+7\hat j+8\hat k$

\vec a\times\vec b=-6\hat i+7\hat j+8\hat k

### 2026 Annual I, Set D, Q.3 OR (b)

If $\vec a=3\hat i-2\hat j+4\hat k$ and $\vec b=\hat i+2\hat j-\hat k$, find $(\vec a\times\vec b)\cdot\vec a$ and verify that $\vec a\times\vec b\perp\vec a$.

**Solution**

1. From part (a), $\vec a\times\vec b=-6\hat i+7\hat j+8\hat k$. Take its dot product with $\vec a$.
2. Multiply matching components and add. $(-6)(3)+(7)(-2)+(8)(4)=-18-14+32$
3. The dot product is zero, and neither vector is zero, so $\cos\theta=0$: the angle between $\vec a\times\vec b$ and $\vec a$ is $90^\circ$. $(\vec a\times\vec b)\cdot\vec a=0\;\Longrightarrow\;\vec a\times\vec b\perp\vec a$

(\vec a\times\vec b)\cdot\vec a=0,\ \text{so }\vec a\times\vec b\perp\vec a

### 2026 Annual I, Set D, Q.3 OR (c)

If $\vec a=3\hat i-2\hat j+4\hat k$ and $\vec b=\hat i+2\hat j-\hat k$, find $(\vec a\times\vec b)\cdot\vec b$ and verify that $\vec a\times\vec b\perp\vec b$.

**Solution**

1. From part (a), $\vec a\times\vec b=-6\hat i+7\hat j+8\hat k$. Take its dot product with $\vec b$.
2. Multiply matching components and add. $(-6)(1)+(7)(2)+(8)(-1)=-6+14-8$
3. The dot product is zero, so the angle is $90^\circ$. $(\vec a\times\vec b)\cdot\vec b=0\;\Longrightarrow\;\vec a\times\vec b\perp\vec b$

(\vec a\times\vec b)\cdot\vec b=0,\ \text{so }\vec a\times\vec b\perp\vec b

### 2025 Annual I, Set D, Q.3 OR (a)

If $\vec a=5\hat i-3\hat j+\hat k$ and $\vec b=-2\hat i+6\hat j+4\hat k$, find $\vec a\times\vec b$.

**Solution**

1. Write the cross product as a determinant (book 3.6.3), the components of the first vector in row 2 and of the second in row 3. $\vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\5&-3&1\\-2&6&4\end{vmatrix}$
2. Expand along the first row (the middle term has a minus sign). $\vec a\times\vec b=((-3)(4)-1\cdot6)\hat i-(5\cdot4-1\cdot(-2))\hat j+(5\cdot6-(-3)(-2))\hat k$
3. Evaluate the brackets. $\vec a\times\vec b=-18\hat i-22\hat j+24\hat k$

\vec a\times\vec b=-18\hat i-22\hat j+24\hat k

### 2025 Annual I, Set D, Q.3 OR (b)

If $\vec a=5\hat i-3\hat j+\hat k$ and $\vec b=-2\hat i+6\hat j+4\hat k$, find $(\vec a\times\vec b)\cdot\vec a$ and verify that $\vec a\times\vec b\perp\vec a$.

**Solution**

1. From part (a), $\vec a\times\vec b=-18\hat i-22\hat j+24\hat k$. Take its dot product with $\vec a$.
2. Multiply matching components and add. $(-18)(5)+(-22)(-3)+(24)(1)=-90+66+24$
3. The dot product is zero, and neither vector is zero, so $\cos\theta=0$: the angle between $\vec a\times\vec b$ and $\vec a$ is $90^\circ$. $(\vec a\times\vec b)\cdot\vec a=0\;\Longrightarrow\;\vec a\times\vec b\perp\vec a$

(\vec a\times\vec b)\cdot\vec a=0,\ \text{so }\vec a\times\vec b\perp\vec a

### 2025 Annual I, Set D, Q.3 OR (c)

If $\vec a=5\hat i-3\hat j+\hat k$ and $\vec b=-2\hat i+6\hat j+4\hat k$, find $(\vec a\times\vec b)\cdot\vec b$ and verify that $\vec a\times\vec b\perp\vec b$.

**Solution**

1. From part (a), $\vec a\times\vec b=-18\hat i-22\hat j+24\hat k$. Take its dot product with $\vec b$.
2. Multiply matching components and add. $(-18)(-2)+(-22)(6)+(24)(4)=36-132+96$
3. The dot product is zero, so the angle is $90^\circ$. $(\vec a\times\vec b)\cdot\vec b=0\;\Longrightarrow\;\vec a\times\vec b\perp\vec b$

(\vec a\times\vec b)\cdot\vec b=0,\ \text{so }\vec a\times\vec b\perp\vec b

## Exam focus

1. Find $\lambda$ (or $p$) so that three given vectors are coplanar, using $\vec a\cdot\vec b\times\vec c=0$. (short) Asked in every paper: 2026 Set B Q.2 (x) OR, 2025 Set B Q.2 (iii) (quadratic in $p$) and 2025 Set D Q.2 (iii); 2026 Set B MCQ 18 tests the condition. Book Example 27 and Exercise 3.4 Q.3 are the same type. Go to answer
2. Find $\vec a\times\vec b$, then show it is perpendicular to $\vec a$ and to $\vec b$ by dot products. (long) The 8-mark Section C OR question in 2026 Set D (Q.3 OR) and in 2025 Sets B and D (Q.3 OR), parts (a), (b), (c) each time with different vectors. Practise Exercise 3.3 Q.2. Go to answer
3. Volume of a parallelepiped $|\vec a\cdot\vec b\times\vec c|$ or of a tetrahedron $\tfrac16|\vec a\cdot\vec b\times\vec c|$. (short) 2026 Set B Q.2 (viii), 2026 Set D Q.2 (iii) (tetrahedron), 2025 Set B MCQ 12 and 2025 Set D MCQ 13. Know both formulas and their derivations. Go to answer
4. Work done $W=\vec F\cdot\vec d$, with the displacement found as head minus tail. (short) 2026 Set D Q.2 (i) OR, 2025 Set B Q.2 (xi) and MCQ 13, 2025 Set D Q.2 (v) OR. Easy marks if the dot product is accurate. Go to answer
5. Moment of a force $\vec M=\vec r\times\vec F$ about a point. (short) 2026 Set B Q.2 (vi) OR (about the origin) and 2025 Set D Q.2 (i) OR (moment arm and moment vector about a pivot). Exercise 3.3 Q.14 to Q.17 and Examples 20 and 21. Go to answer
6. Dot product facts: zero dot product means perpendicular, angle between vectors, components and projections. (mcq) Eight MCQs: 2026 Set B MCQ 16 and 17, Set D MCQ 11 to 13, 2025 Set B MCQ 11 and Set D MCQ 11 and 12; and 2026 Set D Q.2 (v) OR (angle, result $90^\circ$). Go to answer
7. Prove that the scalar triple product is invariant under cyclic permutation, and verify it with $\hat i,\hat j,\hat k$. (long) 2026 Set B Q.6 OR (5+3 marks). Same property as Exercise 3.4 Q.1; the proof uses two row interchanges of the determinant. Go to answer
8. Area of a triangle or parallelogram from $\tfrac12|\vec a\times\vec b|$. (short) 2025 Set B Q.2 (i) OR (triangular park with three corners). Exercise 3.3 Q.10 and Examples 16 and 17. Go to answer
9. Resultant of two perpendicular velocities: speed by Pythagoras and direction by $\tan\theta$. (short) 2025 Set D Q.2 (viii) OR (boat sailing north with an eastward current). Book Review Exercise Q.8 and Q.9 are the same idea. Go to answer

