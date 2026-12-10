# Physics, Class 11 — Vectors

*Class 11 Physics, unit 2, book pages 22–31*


Part of **[Physics, Class 11](https://fbisefold.vercel.app/physics-11)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/physics-11/unit-2-vectors>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

Some physical quantities need a direction as well as a size, and these are vectors. This unit shows how to break a vector into two perpendicular (rectangular) components and how to rebuild it from them, then how two vectors can be multiplied in two ways: the dot product, which gives a scalar (work, power, electric flux), and the cross product, which gives a vector (torque, angular momentum) and whose size is the area of a parallelogram.

### Learning outcomes (2)

- Represent a vector in 2-D as two perpendicular components.
- Describe the product of two vectors (dot and cross-product) along with their properties.

## Introduction to vectors

In daily life we deal with many physical quantities, such as mass, time, length, velocity, acceleration, force, work and torque. Some of them are completely described by a number and a proper unit; others also need a direction.

- **Scalar** — A physical quantity that is completely described by a number and a proper unit only. Examples: mass, time, length.
- **Vector** — A physical quantity that needs a direction along with a number and a unit. Examples: displacement, force, acceleration, torque, momentum.

Vectors are very useful in daily life. A signboard, for example, tells us the distances and directions of other places relative to the signboard. The distance alone is a scalar and is not enough to reach the destination: we must also know the direction from the signboard. Distance together with direction is a vector quantity called the **displacement**. So signboards give information about displacement from the signboard to the destination.

**Scalars and vectors.**

|  | Scalar | Vector |
| --- | --- | --- |
| Described by | number and unit | number, unit and direction |
| Example from the signboard | distance | displacement (distance and direction) |
| Other examples | mass, time, length | force, acceleration, torque, momentum |

**Graphical representation.** A vector can be completely expressed by a line with an arrow head. The length of the line represents the magnitude according to a proper scale, and the arrow head represents the direction.

The addition of vectors was studied in grade 9. In this unit we study the **components** of vectors and the **products** of vectors.

> **Remember**
> Vectors are those quantities which require direction along with their magnitude for complete description.
>

## 2.1 Vector resolution · Often examined

**Components** are the effective parts of a vector in different directions. In 2-D (a plane) we take an x-component and a y-component. The component along the x-axis is called the **horizontal** or x-component, and the component along the y-axis is called the **vertical** or y-component. The x- and y-components are perpendicular to each other, so they are called rectangular components.

- **Rectangular components** — The components of a vector which are mutually perpendicular.

Consider a vector A making an angle θ with the horizontal, as in Figure 2.1. Perpendiculars are drawn from the head of A on the x-axis and the y-axis. The projection OQ of A along the x-axis is the x-component of A, written A_{x}. The projection OS along the y-axis is the y-component, written A_{y}.


![A vector A from the origin O making angle theta with the x-axis, with dashed perpendiculars from its head P to Q on the x-axis and S on the y-axis, and its components Ax along OQ and Ay along OS.](images/unit-2-vectors-fig01.svg)

*Figure 2.1: Rectangular components of a vector. The accent arrows are the components A x (along OQ) and A y (along OS) of A .*


The vector A in component form is the sum of its two components:

**2.1**

> A = A_{x} + A_{y}
>

The vector sum of the two rectangular components.

Here ^ and ^ represent the directions along the +x-axis and +y-axis. They are called **unit vectors**. Writing each component as its size times its unit vector gives

**2.2**

> A = A_{x} ^ + A_{y} ^
>

A_{x} and A_{y}: sizes of the components; ^ and ^: unit vectors along +x and +y.

- **Unit vector** — A vector of magnitude one. It specifies the direction of a vector and has no other job.

> **Intuition**
> To reach a point 4 blocks east and 3 blocks north you can walk the two perpendicular legs one after the other; the single straight displacement is
>
> A
>
> and the two legs are its rectangular components.
>
> 4 ^ + 3 ^
>
> says exactly that: 4 steps of one unit east, 3 steps of one unit north.
>

> **Remember**
> A unit vector is a vector with unit magnitude, required for the information of direction of any vector. The components of a vector which are mutually perpendicular are called the rectangular components of that vector.
>

## 2.1.1 Finding magnitude of rectangular components · Often examined

To find the magnitudes of the rectangular components A_{x} and A_{y} of a vector A we use trigonometric ratios in the right-angled triangle OPQ of Figure 2.1.

### Derivation Components of a vector from its size and angle

**Aim.** Express A_{x} and A_{y} in terms of the magnitude A and the angle θ the vector makes with the x-axis.

Assumptions.

- A makes the angle θ with the x -axis, as in Figure 2.1.
- The triangle OPQ has its right angle at Q, with hypotenuse OP = A , base OQ = A_{x} and perpendicular QP = A_{y} (QP equals OS, since OQPS is a rectangle).

1. In the right-angled triangle OPQ, the sine of θ is the perpendicular over the hypotenuse. sin θ = (perpendicular)/(hypotenuse) = (QP)/(OP) = (OS)/(OP)
2. Replace the lengths by the magnitudes: QP = OS = A_{y} and OP = A. sin θ = (Ay)/(A)
3. Multiply both sides by A to get the y-component. A_{y} = A sin θ (2.3)
4. In the same triangle, the cosine of θ is the base over the hypotenuse. cos θ = (base)/(hypotenuse) = (OQ)/(OP) = (Ax)/(A)
5. Multiply both sides by A to get the x-component. A_{x} = A cos θ (2.4)

Result

A_{x} = A cos θ, A_{y} = A sin θ

Equations (2.3) and (2.4) give the magnitudes of the perpendicular components A_{x} and A_{y} of a given vector.

> **Which one is cos and which is sin?**
> The component
>
> next to
>
> the angle
>
> θ
>
> uses the cosine, and the component
>
> opposite
>
> to the angle uses the sine. This holds only when
>
> θ
>
> is measured from the
>
> x
>
> -axis.
>

> **Common mistake**
> If the angle is given from the
>
> y
>
> -axis (vertical) instead, the two formulas swap:
>
> A_{y} = A cos θ
>
> and
>
> A_{x} = A sin θ
>
> . Always check which axis the angle is measured from before using (2.3) and (2.4).
>

#### Worked example: components when the angle is given from the vertical

A kite string pulls on a boy's hand with a force of 40 N at an angle of 35^{∘} with the vertical. Find its horizontal and vertical components.

Given

- F = 40 N
- θ = 35^{∘} from the vertical

To find

- F_{x} and F_{y}


![A force F drawn at 35 degrees to the y-axis with its horizontal component Fx and vertical component Fy shown as accent arrows.](images/unit-2-vectors-fig02.svg)

*The angle is measured from the vertical axis, so the component next to the angle is the vertical one.*


1. The equations A_{x} = A cos θ and A_{y} = A sin θ hold only when θ is from the x-axis. Here the angle is from the y-axis, so the sine and cosine swap: the vertical component is next to the angle. F_{y} = F cos 35^{∘}, F_{x} = F sin 35^{∘}
2. Horizontal component. F_{x} = 40 × 0.5736 = 22.9 N
3. Vertical component. F_{y} = 40 × 0.8192 = 32.8 N
4. Check with the magnitude formula: the components must give back 40 N. √(22.92+32.82) = √(524.4+1075.8) = √(1600.2) = 40 N

> **Tip**
> Sketch the triangle first and ask which component is next to the given angle: that one gets the cosine.
>

F_{x} = 22.9 N, F_{y} = 32.8 N

## 2.1.2 Finding a vector from its components · Often examined

If the rectangular components A_{x} and A_{y} of a vector A are given, its magnitude A and direction θ can be found. We again use the triangle OPQ of Figure 2.1.

### Derivation Magnitude and direction of a vector from its components

**Aim.** Find the magnitude A and the direction θ of A when A_{x} and A_{y} are known.

Assumptions.

- The triangle OPQ of Figure 2.1 is right-angled at Q, with OP = A , OQ = A_{x} and QP = A_{y} .

1. Apply Pythagoras theorem to the right-angled triangle OPQ: the square on the hypotenuse equals the sum of the squares on the other two sides. (OP)^{2} = (OQ)^{2} + (QP)^{2} (2.5)
2. QP and OS are opposite sides of a rectangle, so QP = OS. Equation (2.5) can be written with OS in place of QP. (OP)^{2} = (OQ)^{2} + (OS)^{2} (2.6)
3. Put OP = A, OQ = A_{x} and OS = A_{y} in Equation (2.6). A^{2} = (A_{x})^{2} + (A_{y})^{2}
4. Take the positive square root, since a magnitude cannot be negative. A = √((Ax )2+(Ay )2) (2.7)
5. For the direction, use the tangent ratio in triangle OPQ: perpendicular over base. tan θ = (perpendicular)/(base) = (Ay)/(Ax)
6. Take the inverse tangent to get the angle. θ = tan^{−1} (Ay)/(Ax) (2.8)

Result

A = √(Ax2 +Ay2), θ = tan^{−1} (Ay)/(Ax)

Equations (2.7) and (2.8) together give the magnitude and the direction of a vector from its rectangular components.

> **Common mistake**
> tan^{−1}(A_{y}/A_{x})
>
> gives the angle with the
>
> x
>
> -axis only. If
>
> A_{x}
>
> is negative the vector lies in the second or third quadrant, so check the signs of
>
> A_{x}
>
> and
>
> A_{y}
>
> and add
>
> 180^{∘}
>
> where needed.
>

> **For your information (book box)**
> A vector which specifies the location of a point
>
> P(a, b)
>
> with respect to the origin is called a
>
> position vector
>
> . It can be written
>
> r = a ^ + b ^
>
> and its magnitude is
>
> r = √(a2+b2)
>
> .
>

#### Example 2.1: Components of a pushing force

A peddler is pushing a trolley on a horizontal road with a force of 50 N making an angle 30^{∘} with the road. Find the horizontal and vertical components of the force.

Given

- F = 50 N magnitude of the force
- θ = 30^{∘} angle of the force with the horizontal

To find

- F_{x}
- F_{y}

1. To find the x-component of F, use Equation (2.4). F_{x} = F cos θ
2. Put in the values. F_{x} = 50 cos 30^{∘} = 50(0.866) = 43.3 N
3. To find the y-component, use Equation (2.3). F_{y} = F sin θ
4. Put in the values. F_{y} = 50 sin 30^{∘} = 50(0.5) = 25 N

> **Intuition**
> Only the horizontal component
>
> 43.3 N
>
> moves the trolley along the road; the vertical component
>
> 25 N
>
> pushes down on it. Check:
>
> √(43.32+252) = 50 N
>
> .
>

F_{x} = 43.3 N, F_{y} = 25 N

#### Assignment 2.1: Fatima's trolley bag

Fatima is pulling her trolley bag while climbing up the ramp at her school gate. Find the force with which she is pulling her bag, if the x-component and y-component of her force are 12 N and 5 N, respectively.

Given

- F_{x} = 12 N
- F_{y} = 5 N

To find

- F (the magnitude of the force, and its direction)

1. The two components are perpendicular, so use Equation (2.7). F = √(Fx2 +Fy2)
2. Substitute. F = √((12)2+(5)2) = √(144+25) = √(169)
3. Evaluate. F = 13 N
4. The direction above the ramp (horizontal), from Equation (2.8). θ = tan^{−1} (5)/(12) = 22.6^{∘}

F = 13 N at 22.6^{∘} to the horizontal

> **Remember**
> A vector can be found if its rectangular components are given by the relations
>
> A = √(Ax2 +Ay2)
>
> for magnitude and
>
> θ = tan^{−1}(A_{y}/A_{x})
>
> for direction. If a vector is given, its components are
>
> A_{x} = A cos θ
>
> (horizontal) and
>
> A_{y} = A sin θ
>
> (vertical). A position vector is
>
> r = a^ + b^
>
> with magnitude
>
> r = √(a2+b2)
>
> .
>

## 2.2 Product of vectors

When two vector quantities are multiplied, the product may be a scalar quantity or a vector quantity. The product obtained depends upon the nature of the given vectors. There are two types of products.

**The two kinds of product of vectors.**

| Product | Result | Written as | Section |
| --- | --- | --- | --- |
| Scalar product (dot product) | a scalar | $\vec A\cdot\vec B$ | 2.2.1 |
| Vector product (cross product) | a vector | $\vec A\times\vec B$ | 2.2.2 |

> **Remember**
> When the product of two vectors gives a scalar quantity, it is called the scalar product,
>
> \vec A\cdot\vec B=AB\cos\theta
>
> . When the product gives a vector quantity, it is called the vector product,
>
> \vec A\times\vec B=AB\sin\theta\,\hat n
>
> .
>

## 2.2.1 Scalar product or dot product · Often examined

- **Scalar product** — When the product of two vector quantities gives a scalar quantity, the product is called the scalar product.

The scalar product of two vectors is represented by putting a dot ($\cdot$) between the symbols of the two vectors, so it is also known as the **dot product**. Take two vectors $\vec A$ and $\vec B$ making an angle $\theta$ with each other, as in Figure 2.2. Their dot product is written $\vec A\cdot\vec B$ and is defined as


![Two vectors A and B drawn from the same point with the angle theta between them.](images/unit-2-vectors-fig03.svg)

*Figure 2.2: Two vectors \vec A and \vec B that are making an angle \theta with each other.*


**2.9**

> \vec A\cdot\vec B=AB\cos\theta
>

$A$ and $B$: magnitudes of the vectors; $\theta$: angle between them.

Here $A$ and $B$ are the magnitudes of the vectors. Thus the scalar product of two vectors is obtained by multiplying their magnitudes with the cosine of the angle between them.

### Derivation Dot product as a projection

**Aim.** Show that the dot product is the magnitude of one vector times the component of the other vector along it.


![Vectors A and B with the angle theta, a dashed perpendicular from the head of A onto the line of B, and below them the lengths A cos theta and B marked as dimension lines.](images/unit-2-vectors-fig04.svg)

*Figure 2.3: Component of vector \vec A in the direction of vector \vec B is A\cos\theta .*


1. Start from the definition of the dot product, Equation (2.9). $\vec A\cdot\vec B=AB\cos\theta$
2. Group the factors: bracket $A\cos\theta$ together. $\vec A\cdot\vec B=(A\cos\theta)\,B\qquad(2.10)$
3. Figure 2.3 shows that a perpendicular from the head of $\vec A$ on to the line of $\vec B$ cuts off a length $A\cos\theta$. This is the component of $\vec A$ in the direction of $\vec B$. $A\cos\theta=\text{component of }\vec A\text{ along }\vec B$
4. Put this in Equation (2.10). $\vec A\cdot\vec B=(\text{component of }\vec A\text{ along }\vec B)\,B\qquad(2.11)$
5. In the same way, grouping $B\cos\theta$ instead shows that $\vec A\cdot\vec B=A\,(\text{component of }\vec B\text{ along }\vec A)\qquad(2.12)$

Result

\vec A\cdot\vec B=B\,(A\cos\theta)=A\,(B\cos\theta)

The scalar product is the product of the magnitude of either vector with the component of the other vector in the direction of the first vector.

#### Examples of scalar product

- Work. Work W is a scalar which is the scalar product of displacement \vec d and force \vec F : W=\vec F\cdot\vec d=Fd\cos\theta .
- Power. Power P is the scalar product of force \vec F and velocity \vec v : P=\vec F\cdot\vec v=Fv\cos\theta .
- Electric flux. Electric flux \Phi is a scalar which is the scalar product of electric field intensity \vec E and vector area \vec A : \Phi=\vec E\cdot\vec A=EA\cos\theta .

> **Note**
> In the book the second forms of the power and electric flux equations are printed as
>
> W=Fv\cos\theta
>
> and
>
> W=EA\cos\theta
>
> . These are misprints: the left-hand sides should be
>
> P
>
> and
>
> \Phi
>
> , as written above.
>

#### Worked example: work done by a rope pulled at an angle

A sledge is pulled along level ground through a displacement of $12\,\mathrm{m}$ by a rope that pulls with a force of $80\,\mathrm{N}$ at $30^\circ$ above the horizontal. Find the work done by the force. What would the work be if the rope were pulled at $90^\circ$ to the ground?

Given

- F = 80\,\mathrm{N}
- d = 12\,\mathrm{m}
- \theta = 30^\circ

To find

- work W
- W for \theta=90^\circ


![A sledge on the ground pulled by a force F at 30 degrees above the horizontal, with its horizontal component F cos theta and the displacement d marked.](images/unit-2-vectors-fig05.svg)

*Only the part of the force along the displacement, F\cos\theta (accent), does the work.*


1. Work is the scalar product of force and displacement. $W=\vec F\cdot\vec d=Fd\cos\theta$
2. Substitute the values. $W=80\times12\times\cos30^\circ=960\times0.8660$
3. Multiply. $W=831\,\mathrm{J}$
4. Check by the component method: the part of the force along $\vec d$ is $F\cos30^\circ=69.3\,\mathrm{N}$. $W=69.3\times12=831\,\mathrm{J}$
5. For $\theta=90^\circ$ the force is perpendicular to the displacement and $\cos90^\circ=0$. $W=Fd\cos90^\circ=0$

> **Intuition**
> A force at right angles to the motion has no component along it, so it does no work.
>

W=831\,\mathrm{J},\qquad W=0\ \text{at }90^\circ

#### Properties of scalar product

**1) The scalar product is commutative.**

> \vec A\cdot\vec B=AB\cos\theta=BA\cos\theta=\vec B\cdot\vec A
>

Hence $\vec A\cdot\vec B=\vec B\cdot\vec A$. The order does not matter, because ordinary numbers $A$ and $B$ commute and $\cos\theta$ is the same angle both ways.

**2) The scalar product of two orthogonal (perpendicular) vectors is zero.**

> \vec A\cdot\vec B=AB\cos90^\circ=0
>

Similarly, for mutually perpendicular unit vectors:

> \hat\imath\cdot\hat\jmath=\hat\jmath\cdot\hat k=\hat k\cdot\hat\imath=0
>

The dot product of a vector with the null vector is also zero.

**3) The scalar product of two parallel vectors has its maximum value** and is equal to the product of their magnitudes only.

> \vec A\cdot\vec B=AB\cos0^\circ=AB
>

The scalar product of a vector with itself is equal to the square of its magnitude:

> \vec A\cdot\vec A=AA\cos0^\circ=A^2
>

Similarly, the dot product of a unit vector with itself is unity:

> \hat\imath\cdot\hat\imath=\hat\jmath\cdot\hat\jmath=\hat k\cdot\hat k=1
>

**4) The scalar product of two antiparallel vectors is negative.**

> \vec A\cdot\vec B=AB\cos180^\circ=-AB
>

**5) Scalar product in terms of rectangular components.**

### Derivation Dot product from components

**Aim.** Write $\vec A\cdot\vec B$ in terms of the rectangular components of the two vectors.

1. Write both vectors in component form, with $\hat k$ the unit vector along $+z$ for a third component. $\vec A\cdot\vec B=(A_x\hat\imath+A_y\hat\jmath+A_z\hat k)\cdot(B_x\hat\imath+B_y\hat\jmath+B_z\hat k)$
2. Multiply out. This gives nine terms, such as $A_xB_x\,\hat\imath\cdot\hat\imath$ and $A_xB_y\,\hat\imath\cdot\hat\jmath$.
3. Every term that has two different unit vectors, like $\hat\imath\cdot\hat\jmath$, is zero (property 2). Only the three terms with the same unit vector twice survive, and each of them has $\hat\imath\cdot\hat\imath=\hat\jmath\cdot\hat\jmath=\hat k\cdot\hat k=1$. $\vec A\cdot\vec B=A_xB_x+A_yB_y+A_zB_z\qquad(2.13)$
4. From the definition, $\cos\theta=\dfrac{\vec A\cdot\vec B}{AB}$. Put in Equation (2.13) to get the angle in terms of components. $\cos\theta=\dfrac{A_xB_x+A_yB_y+A_zB_z}{AB}\qquad(2.14)$

Result

\vec A\cdot\vec B=A_xB_x+A_yB_y+A_zB_z

Multiply the matching components and add. Equation (2.14) then gives the angle between two vectors given in component form.

> **Tip**
> Properties 2, 3 and 4 are the three special angles: at
>
> 90^\circ
>
> the dot product is
>
> 0
>
> , at
>
> 0^\circ
>
> it is
>
> +AB
>
> , at
>
> 180^\circ
>
> it is
>
> -AB
>
> . Because the dot product is zero at
>
> 90^\circ
>
> , it is an easy test for perpendicular vectors.
>

#### Example 2.2: Power delivered by an engine

Find the power delivered by the engine for attaining velocity $(3,4)\,\mathrm{m\,s^{-1}}$, while it exerts a force $(8,-2)\,\mathrm{N}$.

Given

- \vec v = (3\hat\imath+4\hat\jmath)\,\mathrm{m\,s^{-1}} velocity
- \vec F = (8\hat\imath-2\hat\jmath)\,\mathrm{N} force

To find

- Power delivered P

1. Power is the scalar product of force and velocity. $P=\vec F\cdot\vec v$
2. Substitute the vectors in component form. $P=(3\hat\imath+4\hat\jmath)\cdot(8\hat\imath-2\hat\jmath)$
3. Multiply matching components and add, Equation (2.13): $(3)(8)+(4)(-2)$. $P=24-8$
4. Evaluate. $P=16\,\mathrm{W}$

P=16\,\mathrm{W}

#### Assignment 2.2: Projections of two vectors

If vectors $\vec A=5\hat\imath+\hat\jmath$ and $\vec B=2\hat\imath+4\hat\jmath$, then find (i) the projection of $\vec A$ on $\vec B$, (ii) the projection of $\vec B$ on $\vec A$.

1. The dot product, from Equation (2.13). $\vec A\cdot\vec B=(5)(2)+(1)(4)=14$
2. The magnitudes of the vectors, from Equation (2.7). $A=\sqrt{25+1}=\sqrt{26}=5.10,\qquad B=\sqrt{4+16}=\sqrt{20}=4.47$
3. (i) The component (projection) of $\vec A$ along $\vec B$ is $A\cos\theta$. From Equation (2.11), $\vec A\cdot\vec B=(A\cos\theta)B$, so divide the dot product by $B$. $A\cos\theta=\dfrac{\vec A\cdot\vec B}{B}=\dfrac{14}{\sqrt{20}}=3.13$
4. (ii) The projection of $\vec B$ along $\vec A$ is $B\cos\theta$. From Equation (2.12), divide the dot product by $A$. $B\cos\theta=\dfrac{\vec A\cdot\vec B}{A}=\dfrac{14}{\sqrt{26}}=2.75$

\text{(i) }3.13,\qquad\text{(ii) }2.75

> **Remember**
> When the product of two vectors gives a scalar quantity, the product is called the scalar product,
>
> \vec A\cdot\vec B=AB\cos\theta
>
> .
>

## 2.2.2 Vector product or cross product · Often examined

- **Vector product** — When the product of two vector quantities gives a vector quantity, the product is called the vector product.

The vector product of two vectors is represented by putting a cross ($\times$) between the symbols of the two vectors, so it is also known as the **cross product**. Take two vectors $\vec A$ and $\vec B$ making an angle $\theta$ with each other, as in Figure 2.4. The cross product is written $\vec A\times\vec B$ and is defined as


![Vectors A and B in a shaded plane with the angle theta between them, and the vector A cross B drawn perpendicular to the plane from their common tail.](images/unit-2-vectors-fig06.svg)

*Figure 2.4: Cross product of two vectors \vec A and \vec B is shown by \vec A\times\vec B . The shaded plane contains \vec A and \vec B ; the product points perpendicular to it.*


**2.15**

> \vec A\times\vec B=AB\sin\theta\,\hat n
>

$A$ and $B$: magnitudes; $\theta$: angle between $\vec A$ and $\vec B$; $\hat n$: unit vector perpendicular to the plane of $\vec A$ and $\vec B$.

Thus the vector product is obtained by multiplying their magnitudes with the sine of the angle between them. In Equation (2.15), $\hat n$ gives the direction of the vector product, which is always perpendicular to the plane containing $\vec A$ and $\vec B$.

#### Right hand rule of vector product

The direction of the cross product ($\hat n$) can be found by the right hand rule, as in Figure 2.5.


![Vectors A and B in a plane, a curved dashed arrow from A to B showing the way the fingers turn, and the unit vector n-hat pointing upward for the thumb.](images/unit-2-vectors-fig07.svg)

*Figure 2.5: Right hand rule. Curl the fingers of the right hand from \vec A towards \vec B and the erect thumb gives \hat n .*


> **Right hand rule of vector product**
> Rotate the fingers of your right hand in the direction from the first vector to the second vector through the smaller angle of the two possible angles, with the thumb erect. The direction of the product will be along the direction of the erect thumb.
>

#### Examples of vector product

- Torque. Torque \vec\tau is the cross product of force \vec F and position vector \vec r : \vec\tau=\vec r\times\vec F=rF\sin\theta\,\hat n .
- Angular momentum. Angular momentum \vec L is the cross product of position vector \vec r and linear momentum \vec p : \vec L=\vec r\times\vec p=rp\sin\theta\,\hat n .

#### Properties of vector product

**1) The vector product is not commutative but anti-commutative.** Changing the order of the vectors reverses the direction of the vector product, as in Figure 2.6.


![Vectors A and B with the angle theta between them, A cross B pointing up and B cross A, equal to minus A cross B, pointing down.](images/unit-2-vectors-fig08.svg)

*Figure 2.6: By changing the order of vectors, the direction of vector product gets reversed.*


> \vec A\times\vec B\ne\vec B\times\vec A\qquad\qquad \vec A\times\vec B=-\,\vec B\times\vec A
>

The magnitude of $\vec A\times\vec B$ is the same as that of $\vec B\times\vec A$. By the right hand rule, $\vec A\times\vec B$ points upward (along $\hat n$) and $\vec B\times\vec A$ points downward (along $-\hat n$).

**2) The vector product of two parallel or anti-parallel vectors is a null vector.**

- **Null vector** — A vector with zero magnitude and arbitrary direction.

> \vec A\times\vec B=AB\sin0^\circ\,\hat n=\vec 0\qquad\text{and}\qquad \vec A\times\vec B=AB\sin180^\circ\,\hat n=\vec 0
>

The vector product of a vector with itself is also the null vector:

> \vec A\times\vec A=AA\sin0^\circ\,\hat n=\vec 0
>

Similarly, the vector product of a unit vector with itself is the null vector:

> \hat\imath\times\hat\imath=\hat\jmath\times\hat\jmath=\hat k\times\hat k=\vec 0
>

**3) The vector product of two perpendicular vectors has its maximum value** and is equal to the product of their magnitudes only.

> \vec A\times\vec B=AB\sin90^\circ\,\hat n=AB\,\hat n
>

Similarly, for mutually perpendicular unit vectors:

> \hat\imath\times\hat\jmath=\hat k,\qquad \hat\jmath\times\hat k=\hat\imath,\qquad \hat k\times\hat\imath=\hat\jmath
>

> **Tip**
> These three go round in the cycle
>
> \hat\imath\to\hat\jmath\to\hat k\to\hat\imath
>
> . Going round the cycle in order gives a plus sign. Going the other way gives a minus sign, by anti-commutativity:
>
> \hat\jmath\times\hat\imath=-\hat k
>
> ,
>
> \hat k\times\hat\jmath=-\hat\imath
>
> ,
>
> \hat\imath\times\hat k=-\hat\jmath
>
> .
>

**4) Vector product in terms of rectangular components.**

### Derivation Cross product from components

**Aim.** Write $\vec A\times\vec B$ in terms of the rectangular components of the two vectors.

1. Write both vectors in component form. $\vec A\times\vec B=(A_x\hat\imath+A_y\hat\jmath+A_z\hat k)\times(B_x\hat\imath+B_y\hat\jmath+B_z\hat k)$
2. Multiply out the nine terms. The three terms with the same unit vector twice ($\hat\imath\times\hat\imath$ and so on) are null vectors and vanish. Use the unit vector results above for the other six. $\begin{aligned}\vec A\times\vec B&=A_xB_y\,\hat k-A_xB_z\,\hat\jmath-A_yB_x\,\hat k\\&\quad+A_yB_z\,\hat\imath+A_zB_x\,\hat\jmath-A_zB_y\,\hat\imath\end{aligned}$
3. Collect the terms along each unit vector. $\vec A\times\vec B=(A_yB_z-A_zB_y)\,\hat\imath+(A_zB_x-A_xB_z)\,\hat\jmath+(A_xB_y-A_yB_x)\,\hat k\qquad(2.17)$
4. This is exactly what we get by expanding the determinant whose rows are the unit vectors, the components of $\vec A$ and the components of $\vec B$. $\vec A\times\vec B=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix}\qquad(2.16)$

Result

\vec A\times\vec B=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix}

The determinant is the easy way to remember and evaluate the cross product. The order of the rows matters: swapping the rows of $\vec A$ and $\vec B$ reverses the sign, as anti-commutativity requires.

#### Physical significance of vector product

The vector product gives us the area of a plane. For example, if two vectors $\vec A$ and $\vec B$ represent adjacent sides of a plane figure, as in Figure 2.7, then the magnitude of $\vec A\times\vec B$ gives the magnitude of that area (the figure may be a rectangle or a parallelogram).


![A parallelogram whose adjacent sides are the vectors A and B with angle theta between them, and A cross B drawn perpendicular to its plane; the area is labelled the magnitude of A cross B.](images/unit-2-vectors-fig09.svg)

*Figure 2.7: Magnitude of \vec A\times\vec B gives area of parallelogram.*


> \text{Area of parallelogram}=|\vec A\times\vec B|=AB\sin\theta
>

The unit vector $\hat n$ gives the direction of that area, which is normal to the plane and can be found by the right hand rule, as in Figure 2.5.

#### Worked example: area of a parallelogram as the angle between the sides changes

Two adjacent sides of a parallelogram are $8.0\,\mathrm{cm}$ and $5.0\,\mathrm{cm}$ long and the angle between them is $40^\circ$. Find its area. For what angle is the area greatest, and what happens when the angle is $140^\circ$?

1. The magnitude of the cross product of the two sides is the area. $\text{Area}=|\vec A\times\vec B|=AB\sin\theta$
2. Substitute. $\text{Area}=8.0\times5.0\times\sin40^\circ=40\times0.6428=25.7\,\mathrm{cm^{2}}$
3. The area is greatest when $\sin\theta=1$, that is $\theta=90^\circ$ (a rectangle). $\text{Area}_{max}=40\,\mathrm{cm^{2}}$
4. At $140^\circ$ use $\sin140^\circ=\sin40^\circ$. $\text{Area}=40\sin140^\circ=25.7\,\mathrm{cm^{2}}$
5. At $0^\circ$ or $180^\circ$ the sides lie along one line, the parallelogram collapses to a line and the area is zero (the cross product of parallel vectors is a null vector).

![Area $=40\sin\theta$ for sides of $8.0\,\mathrm{cm}$ and $5.0\,\mathrm{cm}$. It is greatest at $90^\circ$ and equal at $40^\circ$ and $140^\circ$.](../../images-shared/chart/c2e0e35a1c0bf5b3.png)

*Area $=40\sin\theta$ for sides of $8.0\,\mathrm{cm}$ and $5.0\,\mathrm{cm}$. It is greatest at $90^\circ$ and equal at $40^\circ$ and $140^\circ$.*

\text{Area}=25.7\,\mathrm{cm^{2}};\ \text{maximum }40\,\mathrm{cm^{2}}\text{ at }90^\circ

#### Example 2.3: Area of a parallelogram

Find the area of the parallelogram whose adjacent sides are given by the vectors $\vec A=(\hat\imath+6\hat\jmath+2\hat k)\,\mathrm{m}$ and $\vec B=(7\hat\imath+\hat\jmath+5\hat k)\,\mathrm{m}$.

Given

- \vec A = (\hat\imath+6\hat\jmath+2\hat k)\,\mathrm{m}
- \vec B = (7\hat\imath+\hat\jmath+5\hat k)\,\mathrm{m}

To find

- \vec A\times\vec B

1. The vector product gives the area of the parallelogram. Write it as a determinant, Equation (2.16). $\vec A\times\vec B=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\1&6&2\\7&1&5\end{vmatrix}$
2. Expand along the first row, with the signs $+,-,+$. $\vec A\times\vec B=\hat\imath\begin{vmatrix}6&2\\1&5\end{vmatrix}-\hat\jmath\begin{vmatrix}1&2\\7&5\end{vmatrix}+\hat k\begin{vmatrix}1&6\\7&1\end{vmatrix}$
3. Evaluate each $2\times2$ determinant. $\vec A\times\vec B=\hat\imath(30-2)-\hat\jmath(5-14)+\hat k(1-42)$
4. Simplify. $\vec A\times\vec B=(28\hat\imath+9\hat\jmath-41\hat k)\,\mathrm{m^2}$

> **Note**
> The book stops at the vector
>
> \vec A\times\vec B
>
> . The area itself is its magnitude:
>
> \sqrt{28^2+9^2+41^2}=\sqrt{2546}\approx50.5\,\mathrm{m^2}
>
> , and the vector points along the normal to the parallelogram.
>

\vec A\times\vec B=(28\hat\imath+9\hat\jmath-41\hat k)\,\mathrm{m^2}

#### Assignment 2.3: Magnitude of a cross product

Two vectors $\vec A$ and $\vec B$ having magnitudes $3.2$ unit and $5.2$ unit respectively, making an angle of $60^\circ$ with each other. What is the magnitude of their cross product?

Given

- A = 3.2\ \text{unit}
- B = 5.2\ \text{unit}
- \theta = 60^\circ

To find

- |\vec A\times\vec B|

1. The magnitude of the cross product is, from Equation (2.15), $AB\sin\theta$. $|\vec A\times\vec B|=AB\sin\theta$
2. Substitute. $|\vec A\times\vec B|=(3.2)(5.2)\sin60^\circ=(16.64)(0.866)$
3. Evaluate. $|\vec A\times\vec B|=14.4\ \text{unit}$

|\vec A\times\vec B|=14.4\ \text{unit}

#### Worked example: cross product of two vectors by the determinant, with a check

Find $\vec A\times\vec B$ for $\vec A=3\hat\imath+2\hat\jmath-\hat k$ and $\vec B=\hat\imath-4\hat\jmath+2\hat k$. Check the answer, and write down $\vec B\times\vec A$.

1. Write the cross product as a determinant. $\vec A\times\vec B=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\3&2&-1\\1&-4&2\end{vmatrix}$
2. Expand along the first row with the signs $+,-,+$. $=\hat\imath\begin{vmatrix}2&-1\\-4&2\end{vmatrix}-\hat\jmath\begin{vmatrix}3&-1\\1&2\end{vmatrix}+\hat k\begin{vmatrix}3&2\\1&-4\end{vmatrix}$
3. Evaluate the three $2\times2$ determinants. $=\hat\imath(4-4)-\hat\jmath(6+1)+\hat k(-12-2)$
4. Simplify. $\vec A\times\vec B=-7\hat\jmath-14\hat k$
5. Check 1: the cross product is perpendicular to both vectors, so both dot products must be zero. $\begin{aligned}\vec A\cdot(\vec A\times\vec B)&=0+2(-7)+(-1)(-14)=0\\ \vec B\cdot(\vec A\times\vec B)&=0+(-4)(-7)+2(-14)=0\end{aligned}$
6. Reversing the order reverses the direction (anti-commutative). $\vec B\times\vec A=-(\vec A\times\vec B)=7\hat\jmath+14\hat k$

\vec A\times\vec B=-7\hat\jmath-14\hat k,\qquad|\vec A\times\vec B|=\sqrt{245}=15.7

> **Remember**
> When the product of two vectors gives a vector quantity, the product is called the vector product,
>
> \vec A\times\vec B=AB\sin\theta\,\hat n
>
> . A vector with zero magnitude and arbitrary direction is called a null vector.
>

## Formula sheet

**Vector in component form**

$$ \vec A=A_x\hat\imath+A_y\hat\jmath $$
$A_x,A_y$: rectangular components; $\hat\imath,\hat\jmath$: unit vectors along $+x$, $+y$
Unit: same as $\vec A$

**Rectangular components**

$$ A_x=A\cos\theta,\quad A_y=A\sin\theta $$
$A$: magnitude; $\theta$: angle with the $x$-axis
Unit: same as $A$

**Magnitude from components**

$$ A=\sqrt{A_x^{2}+A_y^{2}} $$
$A_x,A_y$: rectangular components
Unit: same as the components

**Direction from components**

$$ \theta=\tan^{-1}\dfrac{A_y}{A_x} $$
$\theta$: angle of the vector with the $x$-axis
Units: degree or radian

**Position vector**

$$ \vec r=a\hat\imath+b\hat\jmath,\quad r=\sqrt{a^2+b^2} $$
location of point $P(a,b)$ with respect to the origin
Unit: $\mathrm{m}$

**Scalar (dot) product**

$$ \vec A\cdot\vec B=AB\cos\theta $$
$\theta$: angle between $\vec A$ and $\vec B$
Unit: a scalar

**Dot product in components**

$$ \vec A\cdot\vec B=A_xB_x+A_yB_y+A_zB_z $$
components of $\vec A$ and $\vec B$
Unit: a scalar

**Angle from components**

$$ \cos\theta=\dfrac{A_xB_x+A_yB_y+A_zB_z}{AB} $$
components and magnitudes of $\vec A$ and $\vec B$
Unit: none

**Work, power, electric flux**

$$ W=\vec F\cdot\vec d,\quad P=\vec F\cdot\vec v,\quad \Phi=\vec E\cdot\vec A $$
examples of scalar product
$\mathrm{J},\ \mathrm{W}$, flux unit

**Unit vector dot products**

$$ \hat\imath\cdot\hat\imath=\hat\jmath\cdot\hat\jmath=\hat k\cdot\hat k=1,\quad \hat\imath\cdot\hat\jmath=\hat\jmath\cdot\hat k=\hat k\cdot\hat\imath=0 $$
unit vectors along $x,y,z$
Unit: none

**Vector (cross) product**

$$ \vec A\times\vec B=AB\sin\theta\,\hat n $$
$\hat n$: unit vector perpendicular to the plane of $\vec A$ and $\vec B$ (right hand rule)
Unit: a vector

**Cross product as determinant**

$$ \vec A\times\vec B=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix} $$
components of $\vec A$ and $\vec B$
Unit: a vector

**Unit vector cross products**

$$ \hat\imath\times\hat\jmath=\hat k,\ \hat\jmath\times\hat k=\hat\imath,\ \hat k\times\hat\imath=\hat\jmath,\ \hat\imath\times\hat\imath=\vec0 $$
unit vectors along $x,y,z$
Unit: none

**Anti-commutative property**

$$ \vec A\times\vec B=-\vec B\times\vec A $$
order of the vectors reverses the direction
Unit: none

**Torque and angular momentum**

$$ \vec\tau=\vec r\times\vec F,\quad \vec L=\vec r\times\vec p $$
$\vec r$: position vector; $\vec F$: force; $\vec p$: linear momentum
Units: $\mathrm{N\,m}$, $\mathrm{kg\,m^2\,s^{-1}}$

**Area of parallelogram**

$$ \text{Area}=|\vec A\times\vec B| $$
$\vec A,\vec B$: adjacent sides
Unit: $\mathrm{m^2}$

## Key terms

- **Scalar** — A physical quantity completely described by a number and a proper unit only, such as mass, time and length.
- **Vector** — A physical quantity that needs a direction along with a magnitude and a unit, such as displacement, force, acceleration, torque and momentum.
- **Rectangular components** — The components of a vector which are mutually perpendicular, the $x$-component $A_x=A\cos\theta$ and the $y$-component $A_y=A\sin\theta$.
- **Unit vector** — A vector of magnitude one. It specifies the direction of any vector: $\hat\imath,\hat\jmath,\hat k$ along $+x,+y,+z$.
- **Position vector** — A vector which specifies the location of a point $P(a,b)$ with respect to the origin, $\vec r=a\hat\imath+b\hat\jmath$, of magnitude $\sqrt{a^2+b^2}$.
- **Null vector** — A vector with zero magnitude and arbitrary direction.
- **Scalar product (dot product)** — The product of two vectors that gives a scalar, $\vec A\cdot\vec B=AB\cos\theta$: the magnitude of one vector times the component of the other along it.
- **Vector product (cross product)** — The product of two vectors that gives a vector, $\vec A\times\vec B=AB\sin\theta\,\hat n$, perpendicular to the plane of the two vectors; its magnitude is the area of the parallelogram on them.
- **Right hand rule** — Rotate the fingers of the right hand from the first vector to the second through the smaller angle; the erect thumb gives the direction of the vector product.

## Multiple choice questionsp. 30

The book prints no answer key for these six questions. Each key below was worked out from the book's formulas, and the reason shows why the tempting option fails.

### Q1

The number of perpendicular components of a force (in 2-D) are:

- A. 1
- **B. 2** ← correct answer
- C. 3
- D. 4

**Why**

A force in 2-D resolves into exactly two rectangular components, $F_x=F\cos\theta$ along the x-axis and $F_y=F\sin\theta$ along the y-axis, and these two are perpendicular to each other (equations 2.3 and 2.4). Option A describes only one component, and a plane has no third perpendicular direction for options C and D.

### Q2

$\hat{j}\times\hat{i}=$

- A. $0$
- B. $1$
- C. $\hat{k}$
- **D. $-\hat{k}$** ← correct answer

**Why**

The cross product is anticommutative, so reversing the order reverses the direction. From the unit vector rules $\hat i\times\hat j=\hat k$, we get $\hat j\times\hat i=-\hat i\times\hat j=-\hat k$.

Option C is $\hat i\times\hat j$, the product in the opposite order. Option A would be correct only for parallel vectors, and $\hat j$ and $\hat i$ are perpendicular, so their cross product is not zero. Option B is a scalar, but a cross product is a vector.

### Q3

A force of $10\,\mathrm{N}$ is making an angle of $30^\circ$ with the horizontal. Its x-component will be:

- A. $4\,\mathrm{N}$
- B. $5\,\mathrm{N}$
- C. $7\,\mathrm{N}$
- **D. $8.7\,\mathrm{N}$** ← correct answer

**Why**

The x-component is the one along the horizontal, so $F_x=F\cos\theta$ (equation 2.4): $F_x=10\cos30^\circ=10\times0.866\approx8.7\,\mathrm{N}$.

Option B is $F\sin30^\circ$, which is the vertical (y) component, so it is the trap for students who swap sine and cosine.

### Q4

If two forces of magnitude $3\,\mathrm{N}$ and $4\,\mathrm{N}$ are acting at right angle to each other then their resultant force will be:

- A. $7\,\mathrm{N}$
- **B. $5\,\mathrm{N}$** ← correct answer
- C. $1\,\mathrm{N}$
- D. Null vector

**Why**

The forces are perpendicular, so they act as the two rectangular components of the resultant. By Pythagoras (equation 2.7): $R=\sqrt{3^2+4^2}=\sqrt{25}=5\,\mathrm{N}$.

Option A is the plain sum, which is correct only for forces in the same direction. Option C is the difference, which is correct only for opposite directions. Option D needs equal and opposite forces.

### Q5

Angle between two vectors A and B can be easily determined by:

- **A. dot product** ← correct answer
- B. cross product
- C. head to tail rule
- D. right hand rule

**Why**

The dot product gives $\cos\theta=\dfrac{\mathbf A\cdot\mathbf B}{AB}$ (equation 2.14). Taking the inverse cosine gives $\theta$ directly from the two magnitudes and the scalar product.

The cross product also contains the angle (through $\sin\theta$), but it gives a vector and the dot product is the standard method. The head to tail rule and the right hand rule are used to find a resultant or a direction, not an angle.

### Q6 · 2025 Annual I, Set D, MCQ 2

For which angle the equation $|\mathbf A\cdot\mathbf B|=|\mathbf A\times\mathbf B|$ is correct?

- A. $30^\circ$
- **B. $45^\circ$** ← correct answer
- C. $60^\circ$
- D. $90^\circ$

**Why**

Substitute the two products: $AB\,|\cos\theta|=AB\,|\sin\theta|$. Cancel $AB$ to get $|\cos\theta|=|\sin\theta|$, so $\tan\theta=1$ and $\theta=45^\circ$.

At $90^\circ$ the dot product is zero while the cross product is $AB$, so option D fails. At $30^\circ$ and $60^\circ$ the sine and cosine differ.

## Short questionsp. 30–31

### Q2.1

If the cross product of two vectors vanishes, what will you say about their orientation?

**Solution**

The cross product is $\mathbf A\times\mathbf B=AB\sin\theta\,\hat n$ (equation 2.15). If it is zero and neither vector is a null vector, then $AB\neq0$, so $\sin\theta=0$.

So $\theta=0^\circ$ or $180^\circ$. The vectors lie along the same line, so they are **parallel or antiparallel** (pointing the same way or opposite ways).

\theta=0^\circ\ \text{or}\ 180^\circ

### Q2.2

Find the dot product of unit vectors with each other at (a) $0^\circ$ and (b) $90^\circ$.

**Solution**

Two unit vectors have magnitude 1, so from equation 2.9 their dot product is $\hat u\cdot\hat v=1\times1\times\cos\theta=\cos\theta$, where $\theta$ is the angle between them.

**(a) Unit vectors at $0^\circ$.**

1. Put $\theta=0^\circ$ in $\cos\theta$. The vectors are parallel, as $\hat i\cdot\hat i$ is. $\hat u\cdot\hat v=\cos0^\circ=1$

1

**(b) Unit vectors at $90^\circ$.**

1. Put $\theta=90^\circ$. The vectors are perpendicular, as $\hat i\cdot\hat j$ is. $\hat u\cdot\hat v=\cos90^\circ=0$

0

### Q2.3

Show that scalar product obeys commutative property.

**Solution**

Let $\theta$ be the angle between A and B. The angle is the same whichever vector is written first, so the definition gives two forms of the same number:

1. Write the dot product with A first, using equation 2.9. $\mathbf A\cdot\mathbf B=AB\cos\theta$
2. Write it with B first. The magnitudes and the angle are unchanged. $\mathbf B\cdot\mathbf A=BA\cos\theta$
3. Multiplication of real numbers is commutative, so $AB=BA$. Therefore the two results are equal. $\mathbf A\cdot\mathbf B=\mathbf B\cdot\mathbf A$

The same result follows from the component form (equation 2.13), because $A_xB_x=B_xA_x$ and the same holds for each term.

\mathbf A\cdot\mathbf B=\mathbf B\cdot\mathbf A

### Q2.4

Solve by using the properties of dot and cross product: (a) $\hat i\cdot(\hat j\times\hat k)$ (b) $\hat j\times(\hat j\times\hat k)$?

**Solution**

First use the unit vector rule for the cross product in the bracket: $\hat j\times\hat k=\hat i$ (the cyclic order $\hat i\to\hat j\to\hat k\to\hat i$ gives $\hat j\times\hat k=\hat i$, $\hat k\times\hat i=\hat j$ and $\hat i\times\hat j=\hat k$).

**(a) $\hat i\cdot(\hat j\times\hat k)$**

1. Replace the bracket by $\hat i$. $\hat i\cdot(\hat j\times\hat k)=\hat i\cdot\hat i$
2. The dot product of a unit vector with itself is 1. $\hat i\cdot\hat i=1$

1

**(b) $\hat j\times(\hat j\times\hat k)$**

1. Replace the inner cross product by $\hat i$. The result is a vector, so this is a cross product of two vectors. $\hat j\times(\hat j\times\hat k)=\hat j\times\hat i$
2. Reverse the order of the cross product. It changes the sign, so $\hat j\times\hat i=-\hat k$. $\hat j\times\hat i=-(\hat i\times\hat j)=-\hat k$

-\hat k

### Q2.5

If both the dot product and the cross product of two vectors are zero. What would you conclude about the individual vectors?

**Solution**

Take the two conditions one at a time, with both vectors non-zero:

- \mathbf A\cdot\mathbf B=0 with AB\neq0 needs \cos\theta=0 , so the vectors are perpendicular.
- \mathbf A\times\mathbf B=0 with AB\neq0 needs \sin\theta=0 , so the vectors are parallel or antiparallel.
- A vector cannot be both perpendicular and parallel to another non-zero vector, so the two conditions cannot hold together for two non-zero vectors.

Hence at least one of the two vectors must be a **null vector** (zero magnitude). Both products vanish automatically if either vector is zero.

\text{At least one of the vectors is a null vector.}

### Q2.6

What are rectangular components of a vector? How they can be found?

**Solution**

The **rectangular components** of a vector are its parts along two mutually perpendicular directions, the x-axis and the y-axis in 2-D. Their vector sum gives the original vector: $\mathbf A=A_x+A_y=A_x\hat\imath+A_y\hat\jmath$ (equations 2.1 and 2.2).

If the magnitude $A$ and the angle $\theta$ with the x-axis are known, the components are found from the right-angled triangle they make:

> A_x=A\cos\theta\qquad A_y=A\sin\theta
>

If the components are known, the magnitude and direction follow from Pythagoras and the tangent ratio: $A=\sqrt{A_x^2+A_y^2}$ and $\theta=\tan^{-1}\dfrac{A_y}{A_x}$.

A_x=A\cos\theta,\quad A_y=A\sin\theta

### Q2.7

Give two examples for each of the scalar and vector product.

**Solution**

Scalar product (dot product):

- Work : W=\mathbf F\cdot\mathbf d=Fd\cos\theta , the scalar product of force and displacement.
- Power : P=\mathbf F\cdot\mathbf v=Fv\cos\theta , the scalar product of force and velocity.

Vector product (cross product):

- Torque : \boldsymbol\tau=\mathbf r\times\mathbf F=rF\sin\theta\,\hat n , the cross product of position vector and force.
- Angular momentum : \mathbf L=\mathbf r\times\mathbf p=rp\sin\theta\,\hat n , the cross product of position vector and linear momentum.

### Q2.8 · 2026 Annual I, Set B, Q.2 (iii)

Show that: $\mathbf A\cdot\mathbf B=A_xB_x+A_yB_y+A_zB_z$.

**Solution**

Write each vector in terms of its unit vectors, then expand the dot product term by term:

1. Write the two vectors in component form. $\mathbf A=A_x\hat\imath+A_y\hat\jmath+A_z\hat k,\qquad \mathbf B=B_x\hat\imath+B_y\hat\jmath+B_z\hat k$
2. Multiply out the brackets with the distributive law. This gives nine products. $\mathbf A\cdot\mathbf B=A_xB_x\,\hat\imath\cdot\hat\imath+A_xB_y\,\hat\imath\cdot\hat\jmath+\cdots+A_zB_z\,\hat k\cdot\hat k$
3. For unit vectors, $\hat\imath\cdot\hat\imath=\hat\jmath\cdot\hat\jmath=\hat k\cdot\hat k=1$, because the angle is $0^\circ$. $\hat\imath\cdot\hat\imath=\hat\jmath\cdot\hat\jmath=\hat k\cdot\hat k=1$
4. The mixed products are zero, because the unit vectors are mutually perpendicular ($\cos90^\circ=0$). $\hat\imath\cdot\hat\jmath=\hat\jmath\cdot\hat k=\hat k\cdot\hat\imath=0$
5. Keep only the three non-zero terms. $\mathbf A\cdot\mathbf B=A_xB_x+A_yB_y+A_zB_z$

\mathbf A\cdot\mathbf B=A_xB_x+A_yB_y+A_zB_z

### Q2.9

What units are associated with the unit vectors $\hat i$, $\hat j$, and $\hat k$?

**Solution**

A unit vector has magnitude one by definition. It only fixes a direction, so its magnitude is a pure number, $|\hat i|=1$ with no unit.

\text{None: unit vectors are dimensionless.}

## Comprehensive questionsp. 31

### Q2.1

Explain the resolution of a vector in 2-D as two rectangular components.

**Solution**

#### Resolution of a vector

**Resolving** a vector means splitting it into two components, which together have the same effect as the original vector. In two dimensions the components are taken along the x-axis and the y-axis. These two directions are perpendicular, so the parts are called **rectangular components**. The component along the x-axis is $A_x$ and the component along the y-axis is $A_y$. The unit vectors $\hat\imath$ and $\hat\jmath$ show the directions of the axes and each has magnitude one.

#### Derivation Components of a vector A at angle $\theta$

**Aim.** Write the vector A as the sum of its rectangular components and find their magnitudes in terms of A and $\theta$.

Assumptions.

- The vector A makes angle \theta with the positive x-axis, measured anticlockwise.
- The tail of A is at the origin O, and its head is at P.


![A vector OP drawn at angle theta to the x-axis, with dashed lines from its head to the axes giving the components Ax along the x-axis and Ay along the y-axis.](images/unit-2-vectors-fig10.svg)

*Figure 2.1: Rectangular components of a vector A. OQ is the x-component and OS the y-component.*


1. Draw A from the origin O to its head P, at angle $\theta$ to the positive x-axis. Drop perpendiculars from P to the axes, meeting the x-axis at Q and the y-axis at S. The figure OQPS is a rectangle, so $QP=OS$. The triangle OPQ has a right angle at Q, and $OQ=A_x$, $QP=A_y$. $\overrightarrow{OP}=\overrightarrow{OQ}+\overrightarrow{QP}$
2. Replace the sides by the components, with the unit vectors for direction. This is equation 2.2. $\mathbf A=A_x\,\hat\imath+A_y\,\hat\jmath$
3. In the right angled triangle OPQ, $\cos\theta$ is the base over the hypotenuse, so $OQ$ is the adjacent side to $\theta$. $\cos\theta=\dfrac{OQ}{OP}=\dfrac{A_x}{A}$
4. Make $A_x$ the subject. This is equation 2.4. $A_x=A\cos\theta$
5. $\sin\theta$ is the opposite side over the hypotenuse, and the opposite side is $QP=A_y$. $\sin\theta=\dfrac{A_y}{A}$
6. Make $A_y$ the subject. This is equation 2.3. $A_y=A\sin\theta$

Result

A_x=A\cos\theta,\qquad A_y=A\sin\theta

The components are the projections of A on the two axes. For $0^\circ<\theta<90^\circ$ both are positive. For an angle above $90^\circ$, $\cos\theta$ is negative, so $A_x$ points along $-\hat\imath$.

#### Magnitude and direction from the components

#### Derivation Finding A and $\theta$ from $A_x$ and $A_y$

**Aim.** Find the magnitude and direction of A when its components are known.

1. In triangle OPQ, Pythagoras gives $(OP)^2=(OQ)^2+(QP)^2$. $A^2=A_x^2+A_y^2$
2. Take the positive square root, since a magnitude is never negative. This is equation 2.7. $A=\sqrt{A_x^2+A_y^2}$
3. Use the tangent ratio, perpendicular over base, in the same triangle. $\tan\theta=\dfrac{QP}{OQ}=\dfrac{A_y}{A_x}$
4. Invert the tangent to get the angle. This is equation 2.8. $\theta=\tan^{-1}\dfrac{A_y}{A_x}$

Result

A=\sqrt{A_x^2+A_y^2},\qquad \theta=\tan^{-1}\dfrac{A_y}{A_x}

A calculator's inverse tangent gives angles only between $-90^\circ$ and $90^\circ$. Check the signs of $A_x$ and $A_y$ to place $\theta$ in the correct quadrant.

**Example (book Example 2.1):** a force of $50\,\mathrm{N}$ at $30^\circ$ to the road has $F_x=50\cos30^\circ=43.3\,\mathrm{N}$ and $F_y=50\sin30^\circ=25\,\mathrm{N}$.

### Q2.2 · 2026 Annual I, Set D, Q.2 (i) OR

Describe the dot product of two vectors along with their properties.

**Solution**

#### Scalar (dot) product

When the product of two vector quantities gives a **scalar**, the product is called the scalar product, or dot product, written $\mathbf A\cdot\mathbf B$. The dot product of A and B is the product of their magnitudes and the cosine of the angle $\theta$ between them, taken tail to tail:

> \mathbf A\cdot\mathbf B=AB\cos\theta\qquad(2.9)
>

#### Derivation Dot product as a component times a magnitude

**Aim.** Show that the dot product can be written as the magnitude of one vector times the component of the other along it.

Assumptions.

- \theta is the angle between the tails of A and B, with 0^\circ\le\theta\le180^\circ .


![Vector A at angle theta above vector B, which points to the right. A dashed line drops from the head of A to B, and a dimension marks the length A cos theta along B.](images/unit-2-vectors-fig11.svg)

*Figure 2.3: Component of vector A in the direction of vector B, which is A\cos\theta .*


1. Draw A and B tail to tail with angle $\theta$ between them. From the head of A drop a perpendicular on the line of B. The part of A lying along B is the component $A\cos\theta$. $\text{component of }\mathbf A\text{ along }\mathbf B=A\cos\theta$
2. Multiply that component by the magnitude of B, then use equation 2.9. $\mathbf A\cdot\mathbf B=(A\cos\theta)\,B=AB\cos\theta$
3. Repeat with the component of B along A, which is $B\cos\theta$. The angle is the same, so the result is the same. $\mathbf A\cdot\mathbf B=A\,(B\cos\theta)$

Result

\mathbf A\cdot\mathbf B=AB\cos\theta=(A\cos\theta)B=A(B\cos\theta)

Only the part of A along B contributes to the dot product. This is why work $W=\mathbf F\cdot\mathbf d$ counts only the force component along the displacement.

#### Examples of the scalar product

- Work : W=\mathbf F\cdot\mathbf d=Fd\cos\theta .
- Power : P=\mathbf F\cdot\mathbf v=Fv\cos\theta .
- Electric flux : \Phi=\mathbf E\cdot\mathbf A=EA\cos\theta , where \mathbf A is the vector area.

#### Properties of the dot product

- Commutative : \mathbf A\cdot\mathbf B=\mathbf B\cdot\mathbf A , because AB\cos\theta=BA\cos\theta .
- Perpendicular vectors : \mathbf A\cdot\mathbf B=AB\cos90^\circ=0 . So \hat\imath\cdot\hat\jmath=\hat\jmath\cdot\hat k=\hat k\cdot\hat\imath=0 . The dot product with a null vector is also zero.
- Parallel vectors : \mathbf A\cdot\mathbf B=AB\cos0^\circ=AB , the maximum value. In particular \mathbf A\cdot\mathbf A=A^2 and \hat\imath\cdot\hat\imath=\hat\jmath\cdot\hat\jmath=\hat k\cdot\hat k=1 .
- Antiparallel vectors : \mathbf A\cdot\mathbf B=AB\cos180^\circ=-AB , the minimum value.
- Components : \mathbf A\cdot\mathbf B=A_xB_x+A_yB_y+A_zB_z (equation 2.13), and so \cos\theta=\dfrac{A_xB_x+A_yB_y+A_zB_z}{AB} (equation 2.14).

#### Derivation Dot product in rectangular components

**Aim.** Derive equation 2.13 from the unit vector rules.

1. Write A and B in component form and multiply them term by term. $\mathbf A\cdot\mathbf B=(A_x\hat\imath+A_y\hat\jmath+A_z\hat k)\cdot(B_x\hat\imath+B_y\hat\jmath+B_z\hat k)$
2. Each term is a number times a dot product of unit vectors. Unit vectors dotted with themselves give 1, and mutually perpendicular unit vectors give 0. $\mathbf A\cdot\mathbf B=A_xB_x+A_yB_y+A_zB_z$

Result

\mathbf A\cdot\mathbf B=A_xB_x+A_yB_y+A_zB_z

### Q2.3 · 2026 Annual I, Set B, Q.2 (i) OR · 2025 Annual I, Set B, Q.3 · 2025 Annual I, Set D, Q.2 (xiv) OR

Describe the cross product of two vectors along with their properties.

**Solution**

#### Vector (cross) product

When the product of two vector quantities gives a **vector**, the product is called the vector product, or cross product, written $\mathbf A\times\mathbf B$. It is defined as

> \mathbf A\times\mathbf B=AB\sin\theta\,\hat n\qquad(2.15)
>

where A and B are the magnitudes, $\theta$ is the angle between them and $\hat n$ is the unit vector that gives the direction. The direction of $\hat n$ is perpendicular to the plane containing A and B. It is found with the **right hand rule**: rotate the fingers of the right hand from the first vector to the second through the smaller angle, and the erect thumb gives the direction of the product.


![Vector A along the horizontal and vector B at angle theta above it. A vertical arrow from the origin labelled A cross B shows the perpendicular direction of the product.](images/unit-2-vectors-fig12.svg)

*Figure 2.4: Cross product of A and B, written A × B. It points perpendicular to the plane of A and B (drawn upward, as in the book).*


#### Examples of the vector product

- Torque : \boldsymbol\tau=\mathbf r\times\mathbf F=rF\sin\theta\,\hat n , the cross product of position vector and force.
- Angular momentum : \mathbf L=\mathbf r\times\mathbf p=rp\sin\theta\,\hat n , the cross product of position vector and linear momentum.

#### Properties of the cross product

- Anticommutative : \mathbf B\times\mathbf A=-\mathbf A\times\mathbf B . The magnitude is the same, but the direction reverses (Figure 2.6 of the book).
- Parallel or antiparallel vectors : \mathbf A\times\mathbf B=AB\sin0^\circ\,\hat n=0 and AB\sin180^\circ\,\hat n=0 . So \mathbf A\times\mathbf A=\mathbf 0 and \hat\imath\times\hat\imath=\hat\jmath\times\hat\jmath=\hat k\times\hat k=\mathbf 0 .
- Perpendicular vectors : \mathbf A\times\mathbf B=AB\sin90^\circ\,\hat n=AB\,\hat n , the maximum magnitude.
- Unit vectors : \hat\imath\times\hat\jmath=\hat k , \hat\jmath\times\hat k=\hat\imath and \hat k\times\hat\imath=\hat\jmath (the cyclic order).
- Components : the product in rectangular components is given by a determinant (equations 2.16 and 2.17).

#### Derivation Cross product in rectangular components

**Aim.** Derive equation 2.17 from the unit vector rules.

1. Write A and B in component form and multiply term by term using the distributive law. $\mathbf A\times\mathbf B=(A_x\hat\imath+A_y\hat\jmath+A_z\hat k)\times(B_x\hat\imath+B_y\hat\jmath+B_z\hat k)$
2. Terms with the same unit vector on both sides are zero. Keep the six terms with different unit vectors. $=A_xB_y\,\hat\imath\times\hat\jmath+A_xB_z\,\hat\imath\times\hat k+A_yB_x\,\hat\jmath\times\hat\imath+A_yB_z\,\hat\jmath\times\hat k+A_zB_x\,\hat k\times\hat\imath+A_zB_y\,\hat k\times\hat\jmath$
3. Use $\hat\imath\times\hat\jmath=\hat k$, $\hat\jmath\times\hat k=\hat\imath$, $\hat k\times\hat\imath=\hat\jmath$, and reverse the order where needed: $\hat\jmath\times\hat\imath=-\hat k$, $\hat k\times\hat\jmath=-\hat\imath$, $\hat\imath\times\hat k=-\hat\jmath$. $=A_xB_y\hat k-A_xB_z\hat\jmath-A_yB_x\hat k+A_yB_z\hat\imath+A_zB_x\hat\jmath-A_zB_y\hat\imath$
4. Collect the coefficients of $\hat\imath$, $\hat\jmath$ and $\hat k$. $=(A_yB_z-A_zB_y)\hat\imath+(A_zB_x-A_xB_z)\hat\jmath+(A_xB_y-A_yB_x)\hat k$
5. Write the same result as a determinant, which is easier to remember. The first row holds the unit vectors, the other rows hold the components. $\mathbf A\times\mathbf B=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix}$

Result

\mathbf A\times\mathbf B=(A_yB_z-A_zB_y)\,\hat\imath+(A_zB_x-A_xB_z)\,\hat\jmath+(A_xB_y-A_yB_x)\,\hat k

### Q2.4

What geometric interpretation does the cross product have? Explain with the help of a diagram.

**Solution**

#### Geometric meaning

The magnitude of the cross product gives the **area of a parallelogram**. If A and B are two adjacent sides of a parallelogram, then $|\mathbf A\times\mathbf B|$ is the area of that parallelogram. Its direction, given by the right hand rule, is normal to the plane of the parallelogram. The rectangle or parallelogram may have any shape, so the rule applies to any two adjacent sides.

#### Derivation Area of the parallelogram

**Aim.** Show that the area of the parallelogram with adjacent sides A and B equals $|\mathbf A\times\mathbf B|$.

Assumptions.

- A and B are adjacent sides of the parallelogram, with \theta the angle between them.


![A parallelogram with one side A along the horizontal and an adjacent side B at angle theta above it. The shaded region is the area, labelled as the magnitude of A cross B.](images/unit-2-vectors-fig13.svg)

*Figure 2.7: The magnitude of A × B gives the area of the parallelogram with sides A and B.*


1. Take the side A as the base of the parallelogram. Its length is $A$. The height is the perpendicular distance from the tip of B to the line of A. $\text{base}=A$
2. In the right angled triangle formed by B and the height, the height is the opposite side to $\theta$ in a triangle with hypotenuse B. $h=B\sin\theta$
3. Area is base times height. $\text{Area}=A\,(B\sin\theta)=AB\sin\theta$
4. Compare with the magnitude of the cross product, from equation 2.15. $|\mathbf A\times\mathbf B|=AB\sin\theta=\text{Area}$

Result

\text{Area of parallelogram}=|\mathbf A\times\mathbf B|

If A and B are parallel the parallelogram collapses to a line with zero area, which agrees with $\mathbf A\times\mathbf B=\mathbf 0$.

**Check with book Example 2.3:** for $\mathbf A=\hat\imath+6\hat\jmath+2\hat k$ and $\mathbf B=7\hat\imath+\hat\jmath+5\hat k$ (in metres), $\mathbf A\times\mathbf B=28\hat\imath+9\hat\jmath-41\hat k\,\mathrm{m^2}$. Its magnitude is $\sqrt{28^2+9^2+41^2}=\sqrt{2546}\approx50.5\,\mathrm{m^2}$, which is the area of the parallelogram.

> **Remember**
> The dot product gives a scalar and the cross product gives a vector. The area interpretation belongs only to the cross product.
>

## Numerical problemsp. 31

### Q2.1

If the magnitude of cross product between two vectors is $\sqrt{3}$ times the dot product, find angle between them.

**Solution**

Given

- |\mathbf A\times\mathbf B| = \sqrt3\,(\mathbf A\cdot\mathbf B)

To find

- \theta

1. Write both products in terms of the magnitudes and the angle, using equations 2.9 and 2.15. $AB\sin\theta=\sqrt3\,AB\cos\theta$
2. Cancel $AB$ and divide both sides by $\cos\theta$, which is not zero because the dot product is not zero. $\tan\theta=\sqrt3$
3. Take the inverse tangent. $\theta=\tan^{-1}\sqrt3=60^\circ$

\theta=60^\circ

**Book answer.** $60^\circ$

### Q2.2

A force is acting on a body making an angle of $30^\circ$ with the horizontal. The horizontal component of the force is $20\,\mathrm{N}$. Find the force.

**Solution**

Given

- \theta = 30^\circ
- F_x = 20\,\mathrm{N}

To find

- F

1. The horizontal component is $F_x=F\cos\theta$ (equation 2.4), so the force is $F=\dfrac{F_x}{\cos\theta}$. $F=\dfrac{F_x}{\cos\theta}$
2. Substitute the values. $F=\dfrac{20}{\cos30^\circ}=\dfrac{20}{0.866}$
3. Evaluate. $F=23.1\,\mathrm{N}$

F\approx23.1\,\mathrm{N}

**Book answer.** $23.1\,\mathrm{N}$

### Q2.3

A vector F having magnitude $5.5\,\mathrm{N}$ makes $10^\circ$ with x-axis and a vector r with magnitude $4.3\,\mathrm{m}$ makes $80^\circ$ with x-axis. What is the magnitude of their dot and cross products?

**Solution**

Given

- F = 5.5\,\mathrm{N} at $10^\circ$ to the x-axis
- r = 4.3\,\mathrm{m} at $80^\circ$ to the x-axis

To find

- |\mathbf F\cdot\mathbf r|
- |\mathbf F\times\mathbf r|

Both vectors make angles with the same x-axis, so the angle between them is the difference of the two angles: $\theta=80^\circ-10^\circ=70^\circ$.

**(i) Magnitude of the dot product**

1. Use the scalar product (equation 2.9). $\mathbf F\cdot\mathbf r=Fr\cos\theta$
2. Substitute the values. $Fr=5.5\times4.3=23.65\,\mathrm{N\,m}$. $\mathbf F\cdot\mathbf r=23.65\times\cos70^\circ=23.65\times0.342$
3. Evaluate. $\mathbf F\cdot\mathbf r=8.1\,\mathrm{N\,m}$

8.1\,\mathrm{N\,m}

**(ii) Magnitude of the cross product**

1. Use the magnitude of the vector product (equation 2.15). $|\mathbf F\times\mathbf r|=Fr\sin\theta$
2. Substitute the values. $|\mathbf F\times\mathbf r|=23.65\times\sin70^\circ=23.65\times0.940$
3. Evaluate. $|\mathbf F\times\mathbf r|=22.2\,\mathrm{N\,m}$

22.2\,\mathrm{N\,m}

**Book answer.** $8.1\,\mathrm{N\,m}$ and $22.2\,\mathrm{N\,m}$

### Q2.4 · 2026 Annual I, Set D, Q.2 (iii)

The magnitude of dot and cross product of two vectors are $6\sqrt{3}$ and $6$, respectively. Find the angle between the vectors.

**Solution**

Given

- \mathbf A\cdot\mathbf B = 6\sqrt3
- |\mathbf A\times\mathbf B| = 6

To find

- \theta

1. Write the two products in magnitude form. $AB\cos\theta=6\sqrt3,\qquad AB\sin\theta=6$
2. Divide the second equation by the first. $AB$ cancels. $\tan\theta=\dfrac{AB\sin\theta}{AB\cos\theta}=\dfrac{6}{6\sqrt3}=\dfrac{1}{\sqrt3}$
3. Take the inverse tangent. $\theta=\tan^{-1}\dfrac{1}{\sqrt3}=30^\circ$
4. Check: squaring and adding the two equations gives $(AB)^2=108+36=144$, so $AB=12$, which is consistent with positive magnitudes. $(AB)^2=(6\sqrt3)^2+6^2=144$

\theta=30^\circ

**Book answer.** $\theta=30^\circ$

### Q2.5

A force of $200\,\mathrm{N}$ is making an angle of $30^\circ$ with the x-axis. Find the horizontal and vertical components of this force.

**Solution**

Given

- F = 200\,\mathrm{N}
- \theta = 30^\circ

To find

- F_x
- F_y

1. Horizontal component (equation 2.4). $F_x=F\cos\theta=200\cos30^\circ=200\times0.866$
2. Vertical component (equation 2.3). $F_y=F\sin\theta=200\sin30^\circ=200\times0.5$
3. Evaluate both. $F_x=173.2\,\mathrm{N},\qquad F_y=100\,\mathrm{N}$

F_x=173.2\,\mathrm{N},\qquad F_y=100\,\mathrm{N}

**Book answer.** $173.2\,\mathrm{N}$ and $100\,\mathrm{N}$

## FBISE 2025 and 2026 questions

Questions from the FBISE HSSC-I 2026 (1st Annual) and FBISE HSSC-I 2025 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### 2025 Annual I, Set B, MCQ 3 · 1 mark

$\hat{j}.(\hat{i}\times\hat{k}) =$

- A. 0
- **B. -1** ← correct answer
- C. 1
- D. 2

**Why**

By the unit vector rules $\hat k\times\hat\imath=\hat\jmath$, so reversing the order gives $\hat\imath\times\hat k=-\hat\jmath$. Then $\hat\jmath\cdot(\hat\imath\times\hat k)=\hat\jmath\cdot(-\hat\jmath)=-(\hat\jmath\cdot\hat\jmath)=-1$. So B is correct.

Option C ($1$) comes from taking $\hat\imath\times\hat k=+\hat\jmath$, which is true only for the cyclic order $\hat\imath\to\hat\jmath\to\hat k\to\hat\imath$. Option A ($0$) would hold if the bracket were perpendicular to $\hat\jmath$, but $\hat\imath\times\hat k$ lies along $\hat\jmath$.

**Note.** Option C is not clearly printed in the paper and is read here as 1; the answer B ($-1$) does not depend on it.

### 2026 Annual I, Set B, Q.2 (i) OR · 1+1+1 = 3 marks

Describe any three properties of cross product of two vectors.

**Solution**

The cross product of two vectors is $\vec A\times\vec B=AB\sin\theta\,\hat n$, where $\theta$ is the angle between them and $\hat n$ is a unit vector perpendicular to their plane (right hand rule). Three properties (1 mark each):

- It is anticommutative. \vec A\times\vec B=-\,\vec B\times\vec A . The magnitude AB\sin\theta is the same, but reversing the order reverses the direction. For example \hat\imath\times\hat\jmath=\hat k but \hat\jmath\times\hat\imath=-\hat k .
- It is zero for parallel or antiparallel vectors. For \theta=0^\circ or 180^\circ , \sin\theta=0 , so \vec A\times\vec B=\vec 0 . In particular \vec A\times\vec A=\vec 0 and \hat\imath\times\hat\imath=\hat\jmath\times\hat\jmath=\hat k\times\hat k=\vec 0 .
- It is largest for perpendicular vectors. For \theta=90^\circ , \sin\theta=1 , so |\vec A\times\vec B|=AB . For the unit vectors, \hat\imath\times\hat\jmath=\hat k , \hat\jmath\times\hat k=\hat\imath and \hat k\times\hat\imath=\hat\jmath .

Other properties are that the product is a vector (not a scalar) and that, in components, $\vec A\times\vec B=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix}$.

### 2026 Annual I, Set B, Q.2 (iii) · 3 marks

Show that: $\vec{A}\cdot\vec{B} = A_xB_x + A_yB_y + A_zB_z$

**Solution**

Write each vector in terms of its rectangular components along the unit vectors $\hat\imath$, $\hat\jmath$, $\hat k$, and multiply them with the dot product (1 mark).

1. **Component form (1 mark).** $\vec A=A_x\hat\imath+A_y\hat\jmath+A_z\hat k,\qquad \vec B=B_x\hat\imath+B_y\hat\jmath+B_z\hat k$
2. **Multiply term by term** using the distributive law. $\vec A\cdot\vec B=A_xB_x(\hat\imath\cdot\hat\imath)+A_xB_y(\hat\imath\cdot\hat\jmath)+A_xB_z(\hat\imath\cdot\hat k)+A_yB_x(\hat\jmath\cdot\hat\imath)+A_yB_y(\hat\jmath\cdot\hat\jmath)+A_yB_z(\hat\jmath\cdot\hat k)+A_zB_x(\hat k\cdot\hat\imath)+A_zB_y(\hat k\cdot\hat\jmath)+A_zB_z(\hat k\cdot\hat k)$
3. **Use the unit vector rules (1 mark).** A unit vector dotted with itself gives $\cos0^\circ=1$, and two different (perpendicular) unit vectors give $\cos90^\circ=0$. Only three terms survive. $\hat\imath\cdot\hat\imath=\hat\jmath\cdot\hat\jmath=\hat k\cdot\hat k=1,\qquad \hat\imath\cdot\hat\jmath=\hat\jmath\cdot\hat k=\hat k\cdot\hat\imath=0$
4. **Result.** $\vec A\cdot\vec B=A_xB_x+A_yB_y+A_zB_z$

\vec A\cdot\vec B=A_xB_x+A_yB_y+A_zB_z

### 2025 Annual I, Set B, Q.2 (v) OR · 3 marks

Verify that: $(\vec{A}\cdot\vec{B})^2 + (\vec{A}\times\vec{B})^2 = (AB)^2$

**Solution**

Let $\theta$ be the angle between $\vec A$ and $\vec B$. Square the magnitude of each product.

1. **Dot product (1 mark).** $\vec A\cdot\vec B=AB\cos\theta$, a scalar. Square it. $(\vec A\cdot\vec B)^{2}=A^{2}B^{2}\cos^{2}\theta$
2. **Cross product (1 mark).** $\vec A\times\vec B=AB\sin\theta\,\hat n$ has magnitude $AB\sin\theta$ and $\hat n\cdot\hat n=1$. Square it. $(\vec A\times\vec B)^{2}=A^{2}B^{2}\sin^{2}\theta$
3. **Add (1 mark).** Take $A^{2}B^{2}$ common and use $\sin^{2}\theta+\cos^{2}\theta=1$. $(\vec A\cdot\vec B)^{2}+(\vec A\times\vec B)^{2}=A^{2}B^{2}\left(\cos^{2}\theta+\sin^{2}\theta\right)=A^{2}B^{2}=(AB)^{2}$

Hence the relation is verified. It holds for every angle, because the dot product picks out the part of one vector along the other and the cross product the part perpendicular to it.

(\vec A\cdot\vec B)^{2}+(\vec A\times\vec B)^{2}=(AB)^{2}

### 2026 Annual I, Set B, Q.2 (viii) OR · 3 marks

Find the area of the parallelogram whose adjacent sides are given by the vectors: $\vec{A} = (\hat{i}+6\hat{j}+2\hat{k})\,m$ and $\vec{B} = (7\hat{i}+\hat{j}+5\hat{k})\,m$.

**Solution**

The area of the parallelogram whose adjacent sides are the vectors $\vec A$ and $\vec B$ is the magnitude of their cross product, $\text{Area}=|\vec A\times\vec B|=AB\sin\theta$ (base $A$ times height $B\sin\theta$) (1 mark).

Given

- \vec A = (\hat\imath+6\hat\jmath+2\hat k)\,\mathrm m
- \vec B = (7\hat\imath+\hat\jmath+5\hat k)\,\mathrm m

To find

- area of the parallelogram

1. **Cross product by the determinant (1 mark).** $\vec A\times\vec B=\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\1&6&2\\7&1&5\end{vmatrix}=(6\cdot5-2\cdot1)\hat\imath-(1\cdot5-2\cdot7)\hat\jmath+(1\cdot1-6\cdot7)\hat k$
2. **Simplify.** $\vec A\times\vec B=28\hat\imath+9\hat\jmath-41\hat k\ \ \mathrm{m^{2}}$
3. **Magnitude gives the area (1 mark).** $\text{Area}=\sqrt{28^{2}+9^{2}+(-41)^{2}}=\sqrt{784+81+1681}=\sqrt{2546}=50.5\,\mathrm{m^{2}}$

\text{Area}=50.5\,\mathrm{m^{2}}

### 2025 Annual I, Set B, Q.3 · 3+4 = 7 marks

State and explain vector product with an example. Also show that $\vec{A}\times\vec{B} \neq \vec{B}\times\vec{A}$.

**Solution**

#### Vector product: statement and explanation (3 marks)

When the product of two vectors gives a **vector**, it is called the **vector product** or **cross product**, written $\vec A\times\vec B$. For two vectors of magnitudes $A$ and $B$ with angle $\theta$ between them it is defined as

> \vec A\times\vec B=AB\sin\theta\,\hat n
>

The magnitude is the product of the magnitudes and the sine of the angle between them. The unit vector $\hat n$ gives the direction: it is perpendicular to the plane containing $\vec A$ and $\vec B$, and it is found by the **right hand rule**. Curl the fingers of the right hand from the first vector towards the second through the smaller angle; the erect thumb gives the direction of $\hat n$.

**Example: torque.** The torque of a force $\vec F$ acting at position vector $\vec r$ is the cross product $\vec\tau=\vec r\times\vec F=rF\sin\theta\,\hat n$. Its magnitude is largest when $\vec F$ is perpendicular to $\vec r$ ($\sin90^\circ=1$) and zero when $\vec F$ is along $\vec r$. Another example is angular momentum, $\vec L=\vec r\times\vec p$.

#### Showing that A × B is not equal to B × A (4 marks)

Compare the two products in magnitude and in direction.

1. **Magnitudes.** The angle between the vectors is the same whichever is taken first, so the magnitudes are equal. $|\vec A\times\vec B|=AB\sin\theta=|\vec B\times\vec A|$
2. **Directions.** By the right hand rule, rotating from $\vec A$ to $\vec B$ gives a thumb pointing up, $+\hat n$. Rotating from $\vec B$ to $\vec A$ gives a thumb pointing down, $-\hat n$ (Figure 2.6). $\vec A\times\vec B=AB\sin\theta\,\hat n\qquad \vec B\times\vec A=AB\sin\theta\,(-\hat n)$
3. **Conclusion.** The two products have the same magnitude but opposite directions, so they are not equal. The cross product is anticommutative. $\vec A\times\vec B=-\,\vec B\times\vec A\;\ne\;\vec B\times\vec A$


![Vectors A and B drawn in a shaded plane with angle theta between them, a long arrow pointing up labelled A cross B and an equally long arrow pointing down labelled B cross A.](images/unit-2-vectors-fig14.svg)

*Figure 2.6: By changing the order of the vectors, the direction of the vector product is reversed. A × B points up and B × A points down (right hand rule), with the same magnitude AB\sin\theta .*


**Check with unit vectors.** $\hat\imath\times\hat\jmath=\hat k$, but reversing the order gives $\hat\jmath\times\hat\imath=-\hat k$. The two products are equal only when each is the null vector, that is when $\vec A$ and $\vec B$ are parallel or antiparallel ($\sin\theta=0$).

### 2025 Annual I, Set D, MCQ 2 · 1 mark

If $\vec{A}\cdot\vec{B} = |\vec{A}\times\vec{B}|$ then angle '$\theta$' between vectors $\vec{A}$ and $\vec{B}$ is:

- A. 0
- **B. $\pi/4$** ← correct answer
- C. $\pi/2$
- D. $\pi$

**Why**

Put $\vec A\cdot\vec B=AB\cos\theta$ and $|\vec A\times\vec B|=AB\sin\theta$ in the given condition: $AB\cos\theta=AB\sin\theta$. Cancel $AB$ to get $\tan\theta=1$, so $\theta=\pi/4$ ($45^\circ$). So B is correct.

At $\theta=0$ or $\pi$ the cross product is zero while the dot product is $\pm AB$, and at $\theta=\pi/2$ the dot product is zero while the cross product is $AB$. So A, C and D cannot satisfy the condition.

### 2026 Annual I, Set D, Q.2 (i) OR · 1+1+1 = 3 marks

Describe any three properties of dot product of two vectors.

**Solution**

The dot product of two vectors is $\vec A\cdot\vec B=AB\cos\theta$, where $\theta$ is the angle between them. It is a scalar. Three properties (1 mark each):

- It is commutative. \vec A\cdot\vec B=\vec B\cdot\vec A , because AB\cos\theta=BA\cos\theta .
- It is zero for perpendicular vectors. For \theta=90^\circ , \cos\theta=0 , so \vec A\cdot\vec B=0 . Hence \hat\imath\cdot\hat\jmath=\hat\jmath\cdot\hat k=\hat k\cdot\hat\imath=0 .
- It is largest for parallel vectors. For \theta=0^\circ , \cos\theta=1 , so \vec A\cdot\vec B=AB . In particular \vec A\cdot\vec A=A^{2} and \hat\imath\cdot\hat\imath=\hat\jmath\cdot\hat\jmath=\hat k\cdot\hat k=1 . For antiparallel vectors ( \theta=180^\circ ) it is -AB , the smallest value.

In components, $\vec A\cdot\vec B=A_xB_x+A_yB_y+A_zB_z$. Work $W=\vec F\cdot\vec d$ and power $P=\vec F\cdot\vec v$ are examples of the dot product.

### 2026 Annual I, Set D, Q.2 (iii) · 3 marks

The magnitudes of dot and cross product of two vectors are $6\sqrt{3}$ and $6$ respectively. Find the angle between the vectors.

**Solution**

Given

- \vec A\cdot\vec B = 6\sqrt3
- |\vec A\times\vec B| = 6

To find

- angle \theta between the vectors

1. **Write the two products (1 mark).** The dot product is $AB\cos\theta$ and the magnitude of the cross product is $AB\sin\theta$. $AB\cos\theta=6\sqrt3,\qquad AB\sin\theta=6$
2. **Divide the second by the first (1 mark).** $AB$ cancels. $\tan\theta=\dfrac{AB\sin\theta}{AB\cos\theta}=\dfrac{6}{6\sqrt3}=\dfrac{1}{\sqrt3}$
3. **Find the angle (1 mark).** $\theta=\tan^{-1}\!\left(\dfrac{1}{\sqrt3}\right)=30^\circ$

Check: $AB=\sqrt{(6\sqrt3)^{2}+6^{2}}=\sqrt{144}=12$, and $12\cos30^\circ=6\sqrt3$, $12\sin30^\circ=6$.

\theta=30^\circ

### 2025 Annual I, Set D, Q.2 (iii) · 3 marks

Under what condition the rectangular (perpendicular) components of a vector have same magnitude?

**Solution**

A vector $\vec A$ at angle $\theta$ to the x-axis has rectangular components $A_x=A\cos\theta$ and $A_y=A\sin\theta$ (1 mark).

1. Put the two magnitudes equal (1 mark). $A\cos\theta=A\sin\theta$
2. Cancel $A$ and divide by $\cos\theta$. $\tan\theta=1\quad\Rightarrow\quad\theta=45^\circ$
3. Value of each component (1 mark). $A_x=A_y=A\cos45^\circ=\dfrac{A}{\sqrt2}=0.707\,A$

So the rectangular components of a vector have the same magnitude when the vector makes an angle of $45^\circ$ with the x-axis (and so also $45^\circ$ with the y-axis). The same holds in the other quadrants, at $135^\circ$, $225^\circ$ and $315^\circ$, where the two components differ only in sign.

\theta=45^\circ,\quad A_x=A_y=\dfrac{A}{\sqrt2}

### 2026 Annual I, Set D, Q.2 (iv) OR · 3 marks

Find the power delivered by the engine for attaining velocity $(3,4)\,\mathrm{ms^{-1}}$ while it exerts a force $(8,-2)\,\mathrm{N}$.

**Solution**

Given

- \vec v = (3,4)\,\mathrm{m\,s^{-1}}
- \vec F = (8,-2)\,\mathrm{N}

To find

- power P delivered by the engine

1. **Formula (1 mark).** Power is the scalar product of force and velocity. $P=\vec F\cdot\vec v$
2. **Write the vectors in components (1 mark).** The scalar product of two vectors is the sum of the products of their matching components. $\vec F=8\hat i-2\hat j,\qquad \vec v=3\hat i+4\hat j$
3. **Multiply and add (1 mark).** Since $\hat i\cdot\hat i=\hat j\cdot\hat j=1$ and $\hat i\cdot\hat j=0$: $P=(8)(3)+(-2)(4)=24-8=16\,\mathrm{W}$

Power is a scalar, so the answer is a single number with the unit watt ($1\,\mathrm{W}=1\,\mathrm{N\,m\,s^{-1}}$). The negative $y$-component of the force reduces the power.

P=16\,\mathrm{W}

### 2025 Annual I, Set D, Q.2 (viii) OR · 3 marks

Find the power delivered by an engine for attaining velocity $= (4\hat{i}+5\hat{j})\,\mathrm{m\,s^{-1}}$ while it exerts a force $= (8\hat{i}-2\hat{j})\,\mathrm{N}$.

**Solution**

Given

- \vec v = (4\hat\imath+5\hat\jmath)\,\mathrm{m\,s^{-1}}
- \vec F = (8\hat\imath-2\hat\jmath)\,\mathrm{N}

To find

- Power P

1. **Formula (1 mark).** Power is the scalar product of force and velocity. $P=\vec F\cdot\vec v$
2. **Substitution (1 mark).** Multiply matching components and add (the dot product in components). $P=(8\hat\imath-2\hat\jmath)\cdot(4\hat\imath+5\hat\jmath)=(8)(4)+(-2)(5)$
3. **Answer with unit (1 mark).** $P=32-10=22\,\mathrm{W}$

> **Note**
> The topic is power (
>
> P=\vec F\cdot\vec v
>
> ), which the book teaches as an example of the scalar product (Example 2.2), so the question is placed in this unit although the paper tagged it with unit 5.
>

P=22\,\mathrm{W}

### 2025 Annual I, Set D, Q.2 (xiv) OR · 3 marks

State the characteristics of vector product.

**Solution**

The vector product is $\vec A\times\vec B=AB\sin\theta\,\hat n$. Its characteristics are:

- It is a vector. Its magnitude is AB\sin\theta and its direction ( \hat n ) is perpendicular to the plane of \vec A and \vec B , given by the right hand rule.
- It is anticommutative, not commutative. \vec A\times\vec B=-\vec B\times\vec A : the magnitude is the same but the direction is reversed.
- It is a null vector for parallel or antiparallel vectors. For \theta=0^\circ or 180^\circ , \sin\theta=0 . So \vec A\times\vec A=\vec 0 and \hat\imath\times\hat\imath=\hat\jmath\times\hat\jmath=\hat k\times\hat k=\vec 0 .
- It is maximum for perpendicular vectors. For \theta=90^\circ , \vec A\times\vec B=AB\,\hat n . For the unit vectors, \hat\imath\times\hat\jmath=\hat k , \hat\jmath\times\hat k=\hat\imath and \hat k\times\hat\imath=\hat\jmath ; reversing the order gives a minus sign.
- In components it is the determinant of the unit vectors, the components of \vec A and those of \vec B . Its magnitude equals the area of the parallelogram with \vec A and \vec B as adjacent sides.

## Exam focus

1. Describe the vector (cross) product: definition, right hand rule, examples, and its properties (anticommutative, zero for parallel vectors, maximum for perpendicular ones). (long) 2025 Set B Q.3 (7 marks, with a proof that $\vec A\times\vec B\ne\vec B\times\vec A$) and Set D Q.2 (xiv) OR; 2026 Set B Q.2 (i) OR (any three properties, 3 marks). Comprehensive question 2.3. Go to answer
2. Describe the dot product of two vectors with its properties and its form in components. (long) 2026 Set D Q.2 (i) OR (any three properties of the dot product, 3 marks); 2025 Set D Q.2 (viii) OR (power $P=\vec F\cdot\vec v=22\,\mathrm W$); 2026 Set D Q.2 (iv) OR (power $=16\,\mathrm W$ from $\vec F=(8,-2)$ and $\vec v=(3,4)$, the same as Example 2.2). Comprehensive question 2.2 and short questions 2.2, 2.3. Go to answer
3. Show that $\vec A\cdot\vec B=A_xB_x+A_yB_y+A_zB_z$ using the dot products of the unit vectors. (short) 2026 Set B Q.2 (iii), 3 marks. Short question 2.8 asks the same proof. Go to answer
4. Find the angle between two vectors from their dot and cross products, e.g. $6\sqrt3$ and $6$ gives $30^\circ$. (numerical) 2026 Set D Q.2 (iii) (identical to book numerical 2.4) and 2025 Set D MCQ 2 ($|\vec A\cdot\vec B|=|\vec A\times\vec B|$ gives $45^\circ$). Book exercise MCQ 6 and numerical 2.1 are the same type. Go to answer
5. Area of a parallelogram from the cross product of two adjacent sides, using the determinant. (numerical) 2026 Set B Q.2 (viii) OR, 3 marks ($\vec A=\hat\imath+6\hat\jmath+2\hat k$, $\vec B=7\hat\imath+\hat\jmath+5\hat k$). The geometric meaning is comprehensive question 2.4 and Example 2.3. Go to answer
6. Verify identities that combine the dot and cross products, e.g. $(\vec A\cdot\vec B)^2+(\vec A\times\vec B)^2=(AB)^2$. (short) 2025 Set B Q.2 (v) OR, 3 marks. The same idea (comparing $AB\cos\theta$ with $AB\sin\theta$) solves the angle questions above. Go to answer
7. Products of unit vectors, e.g. $\hat\jmath\cdot(\hat\imath\times\hat k)=-1$ and $\hat\jmath\times\hat\imath=-\hat k$. (mcq) 2025 Set B MCQ 3 tested the sign of $\hat\imath\times\hat k$; book exercise MCQ 2 and short question 2.4 are the same type. Go to answer
8. Rectangular components of a vector: when are they equal, and how to find them from $A$ and $\theta$. (short) 2025 Set D Q.2 (iii), 3 marks (equal components at $45^\circ$). Short question 2.6, MCQ 3 and numericals 2.2, 2.3, 2.5 use $A_x=A\cos\theta$, $A_y=A\sin\theta$. Not asked in 2026. Go to answer

