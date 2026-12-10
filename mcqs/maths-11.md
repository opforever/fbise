# Class 11 Mathematics — MCQ bank

*Source: https://fbisefold.vercel.app/mcq/maths-11.json — served openly by the site.*

**616 practice MCQs in 9 units, plus 30 scenario sets (120 scenario questions).**

Board (model) paper pattern: `{"name": "Mathematics", "total": 64, "straight": 40, "scenarios": 6, "marks": 0.75, "minutes": 100, "straightByUnit": {"1": 3, "2": 3, "3": 6, "4": 4, "5": 3, "6": 6, "7": 4, "8": 6, "9": 5}, "scenarioUnits": [1, 2, 4, 3, 9, 6], "note": "Board weightage (model paper): Complex Numbers 7, Matrices 7, Sequences 8, Induction and Binomial 4, Division of Polynomials 3, Vectors 10, Fundamental Laws of Trigonometry 6, Trigonometric Functions 9, Permutation and Combination 10."}`


## Unit 1 — Complex numbers

**u01-m001.** The imaginary part of the complex number $z=5-7i$ is

- A. $-7i$
- B. $5$
- C. $7$
- D. $-7$ **← correct**

> **Why:** Comparing $z=5-7i$ with $x+iy$ gives $y=-7$, so $\operatorname{Im}(z)=-7$.
>
> **Common trap:** $-7i$: the imaginary part is the real number $y$, not $iy$.
>

**u01-m002.** Which ordered pair represents a pure imaginary number?

- A. $(0,-5)$ **← correct**
- B. $(-5,0)$
- C. $(5,-5)$
- D. $(-5,5)$

> **Why:** A pure imaginary number has real part zero, so it has the form $(0,y)$ with $y\neq0$. Hence $(0,-5)=-5i$.
>
> **Common trap:** $(-5,0)$ is the real number $-5$, because its imaginary part is zero.
>

**u01-m003.** If $2x+3+(y-1)i=7+5i$ where $x,y$ are real, then $x+y$ equals

- A. $6$
- B. $7$
- C. $8$ **← correct**
- D. $10$

> **Why:** Two complex numbers are equal when their real parts are equal and their imaginary parts are equal. 
>
> **Common trap:** $10$ comes from solving $2x+3=7$ as $x=7-3=4$.
>

**u01-m004.** The complex number $i$ written as an ordered pair is

- A. $(1,0)$
- B. $(1,1)$
- C. $(-1,0)$
- D. $(0,1)$ **← correct**

> **Why:** Since $i=0+1\cdot i$, its real part is $0$ and its imaginary part is $1$, so $i=(0,1)$. The pair $(1,0)$ is the real number $1$.
>
> **Common trap:** $(1,0)$ is the ordered pair of $1$, not of $i$.
>

**u01-m005.** The value of $(5-3i)-(2-7i)$ is

- A. $3+4i$ **← correct**
- B. $3-10i$
- C. $7-10i$
- D. $3-4i$

> **Why:** Subtract real parts and imaginary parts separately: 
>
> **Common trap:** $3-10i$ comes from adding $-3$ and $-7$ instead of subtracting.
>

**u01-m006.** The product $(2+3i)(4-i)$ equals

- A. $8-3i$
- B. $5+10i$
- C. $11-10i$
- D. $11+10i$ **← correct**

> **Why:** 
>
> **Common trap:** $8-3i$ multiplies real by real and imaginary by imaginary only.
>

**u01-m007.** The value of $i^7$ is

- A. $-i$ **← correct**
- B. $i$
- C. $-1$
- D. $1$

> **Why:** Since $i^2=-1$ we get $i^4=1$, so $i^7=i^4\cdot i^3=i^3=i^2\cdot i=-i$.
>
> **Common trap:** $i$ comes from treating $i^3$ as $i$.
>

**u01-m008.** The complex number $\dfrac{2+i}{1-i}$ in the form $x+iy$ is

- A. $\frac{3}{2}+\frac{3}{2}i$
- B. $1+3i$
- C. $\frac{1}{2}-\frac{3}{2}i$
- D. $\frac{1}{2}+\frac{3}{2}i$ **← correct**

> **Why:** Multiply the numerator and denominator by the conjugate of the denominator $1+i$: 
>
> **Common trap:** $\frac32+\frac32i$ comes from taking $i^2=+1$ in the numerator.
>

**u01-m009.** The value of $(3-2i)^2$ is

- A. $5-12i$ **← correct**
- B. $13-12i$
- C. $5$
- D. $5+12i$

> **Why:** Expand using $(a-b)^2=a^2-2ab+b^2$ with $i^2=-1$: 
>
> **Common trap:** $13-12i$ uses $i^2=+1$, giving $9+4=13$.
>

**u01-m010.** For what real value of $k$ is the product $(2+3i)(1+ki)$ a real number?

- A. $-\dfrac32$ **← correct**
- B. $-\dfrac23$
- C. $\dfrac23$
- D. $\dfrac32$

> **Why:** 
>
> **Common trap:** $\dfrac23$ comes from making the real part $2-3k$ zero, which gives a pure imaginary number instead.
>

**u01-m011.** To write $\dfrac{z_1}{z_2}$ in the form $x+iy$, the numerator and denominator are multiplied by

- A. $\bar z_1$
- B. $z_2$
- C. $\bar z_2$ **← correct**
- D. $-z_2$

> **Why:** Multiplying by the conjugate $\bar z_2$ of the denominator makes the denominator the real number $|z_2|^2$. This is called rationalising.
>
> **Common trap:** $z_2$ would give $z_2^2$ in the denominator, which is still complex.
>

**u01-m012.** The mirror image of the point representing $-2+5i$ in the $x$-axis represents the complex number

- A. $2+5i$
- B. $2-5i$
- C. $5-2i$
- D. $-2-5i$ **← correct**

> **Why:** Reflection in the $x$-axis keeps the real part and changes the sign of the imaginary part. This is the conjugate: $\overline{-2+5i}=-2-5i$.
>
> **Common trap:** $2+5i$ is the reflection in the $y$-axis.
>

**u01-m013.** If $z=2-3i$, then $z\bar z$ equals

- A. $-5$
- B. $5$
- C. $13$ **← correct**
- D. $25$

> **Why:** For $z=x+iy$ we have $z\bar z=x^2+y^2=|z|^2$, so 
>
> **Common trap:** $-5$ is $x^2-y^2$, the real part of $z^2$.
>

**u01-m014.** If $z_1=1+2i$ and $z_2=3-i$, then $\overline{z_1z_2}$ equals

- A. $5-5i$ **← correct**
- B. $5+5i$
- C. $1-7i$
- D. $1+7i$

> **Why:** 
>
> **Common trap:** $5+5i$ is $z_1z_2$ itself, the conjugate was not taken.
>

**u01-m015.** If $z=x+iy$, then $z-\bar z$ equals

- A. $2y$
- B. $2x$
- C. $2iy$ **← correct**
- D. $0$

> **Why:** Since $\bar z=x-iy$, we get $z-\bar z=(x+iy)-(x-iy)=2iy$. It is a pure imaginary number, not a real one.
>
> **Common trap:** $2y$ leaves out $i$; $2x$ is $z+\bar z$.
>

**u01-m016.** The modulus of the complex number $-5+12i$ is

- A. $7$
- B. $13$ **← correct**
- C. $17$
- D. $169$

> **Why:** Use $|x+iy|=\sqrt{x^2+y^2}$: 
>
> **Common trap:** $169$ forgets the square root.
>

**u01-m017.** If $|z_1|=6$ and $|z_2|=2$, then $|z_1z_2|+\left|\dfrac{z_1}{z_2}\right|$ equals

- A. $9$
- B. $11$
- C. $15$ **← correct**
- D. $18$

> **Why:** The modulus of a product is the product of the moduli, and the modulus of a quotient is the quotient of the moduli: 
>
> **Common trap:** $11$ comes from adding the moduli, $6+2$, to get $8$ for $|z_1z_2|$ instead of multiplying them.
>

**u01-m018.** Which statement is correct for all complex numbers $z_1$ and $z_2$?

- A. $|z_1+z_2|=|z_1|+|z_2|$
- B. $|z_1-z_2|=|z_1|-|z_2|$
- C. $|z_1|=\operatorname{Re}(z_1)$
- D. $|z_1z_2|=|z_1|\,|z_2|$ **← correct**

> **Why:** The modulus of a product is the product of the moduli. For a sum, the book's example $z_1=3+4i$, $z_2=5-12i$ gives $|z_1+z_2|=8\sqrt2\neq18=|z_1|+|z_2|$, so the other statements fail.
>
> **Common trap:** $|z_1+z_2|=|z_1|+|z_2|$ is true only in special cases, not for all numbers.
>

**u01-m019.** The value of $\left|\dfrac{(2+i)(1-2i)}{3-4i}\right|$ is

- A. $\dfrac15$
- B. $1$ **← correct**
- C. $\sqrt5$
- D. $5$

> **Why:** 
>
> **Common trap:** $5$ ignores the denominator; $\frac15$ uses $|3-4i|=25$ instead of $5$.
>

**u01-m020.** If $z$ is a complex number such that $|z-(1-i)|=0$, then $z$ equals

- A. $1-i$ **← correct**
- B. $-1+i$
- C. $1+i$
- D. $0$

> **Why:** $|w|=0$ if and only if $w=0$. So $z-(1-i)=0$, giving $z=1-i$.
>
> **Common trap:** $-1+i$ comes from moving $1-i$ across the equals sign without changing its sign.
>

**u01-m021.** The imaginary part of $(2-i)^{-1}$ is

- A. $-1$
- B. $-\dfrac15$
- C. $\dfrac15$ **← correct**
- D. $\dfrac25$

> **Why:** Use $\operatorname{Im}(z^{-1})=-\dfrac{\operatorname{Im}(z)}{|z|^2}$ with $\operatorname{Im}(z)=-1$ and $|z|^2=5$: 
>
> **Common trap:** $-\frac15$ is a sign error: the imaginary part of the reciprocal has the opposite sign to that of $z$.
>

**u01-m022.** The real part of $(1+2i)^2$ is

- A. $-4$
- B. $-3$ **← correct**
- C. $4$
- D. $5$

> **Why:** Use $\operatorname{Re}(z^2)=x^2-y^2$ with $x=1$, $y=2$: 
>
> **Common trap:** $5$ takes $i^2=+1$; $4$ is the imaginary part $2xy$.
>

**u01-m023.** If $z_1=2+i$ and $z_2=1+3i$, then $\operatorname{Re}(z_1z_2)$ equals

- A. $-1$ **← correct**
- B. $2$
- C. $3$
- D. $7$

> **Why:** 
>
> **Common trap:** $2$ is $\operatorname{Re}(z_1)\operatorname{Re}(z_2)$; the real part of a product is not the product of real parts.
>

**u01-m024.** Writing $|z-3|=|z+i|$ in terms of $x$ and $y$, where $z=x+iy$, gives

- A. $3x-y=4$
- B. $3x+y=4$ **← correct**
- C. $3x+y=-4$
- D. $x+3y=4$

> **Why:** 
>
> **Common trap:** $3x-y=4$ comes from reading $z+i$ as $x+(y-1)i$.
>

**u01-m025.** The inequation $\operatorname{Im}(2z-1)<4$, where $z=x+iy$, is equivalent to

- A. $y<\dfrac52$
- B. $y<4$
- C. $y<2$ **← correct**
- D. $y<8$

> **Why:** $2z-1=(2x-1)+2yi$, so $\operatorname{Im}(2z-1)=2y$. Then $2y<4$ gives $y<2$.
>
> **Common trap:** $y<4$ forgets the factor $2$ in the imaginary part.
>

**u01-m026.** A system of equations that has no solution is called

- A. consistent
- B. simultaneous
- C. homogeneous
- D. inconsistent **← correct**

> **Why:** A system with at least one solution is **consistent**; a system with no solution is **inconsistent**.
>

**u01-m027.** The system $z+\omega=3+2i$ and $z-i\omega=1$ is solved for the complex numbers $z$ and $\omega$. The value of $z$ is

- A. $1+2i$ **← correct**
- B. $2$
- C. $3+2i$
- D. $1$

> **Why:** 
>
> **Common trap:** $2$ is the value of $\omega$, not of $z$.
>

**u01-m028.** The system $z+\omega=1$ and $2z+2\omega=5$ is

- A. consistent, with exactly one solution
- B. inconsistent, because it has no solution **← correct**
- C. consistent, with infinitely many solutions
- D. consistent, with the solution $z=2$, $\omega=-1$

> **Why:** Doubling the first equation gives $2z+2\omega=2$, which contradicts $2z+2\omega=5$. No pair $(z,\omega)$ satisfies both, so the system is inconsistent.
>
> **Common trap:** $z=2$, $\omega=-1$ satisfies the first equation only.
>

**u01-m029.** The polynomial $z^2+7$ can be written as a product of linear factors as

- A. $(z+\sqrt7)(z-\sqrt7)$
- B. $(z+7i)(z-7i)$
- C. $(z+i\sqrt7)(z-i\sqrt7)$ **← correct**
- D. $(z+i\sqrt7)^2$

> **Why:** Write $7=-i^2\cdot7=-(i\sqrt7)^2$, so $z^2+7=z^2-(i\sqrt7)^2=(z+i\sqrt7)(z-i\sqrt7)$.
>
> **Common trap:** $(z+7i)(z-7i)$ equals $z^2+49$.
>

**u01-m030.** The solutions of $z^2+2z+5=0$ are

- A. $1\pm2i$
- B. $-1\pm4i$
- C. $-2\pm4i$
- D. $-1\pm2i$ **← correct**

> **Why:** 
>
> **Common trap:** $-1\pm4i$ forgets to divide $\sqrt{-16}$ by $2a=2$.
>

**u01-m031.** If $z+1$ is a factor of $P(z)=z^3+kz^2-4z-6$, then $k$ equals

- A. $-9$
- B. $3$ **← correct**
- C. $9$
- D. $11$

> **Why:** By the factor theorem $P(-1)=0$: 
>
> **Common trap:** $9$ comes from using $P(1)=0$, which is the condition for the factor $z-1$.
>

**u01-m032.** The roots of $z^3-z^2+z-1=0$ are

- A. $1,\ i,\ -i$ **← correct**
- B. $1,\ 1,\ -1$
- C. $-1,\ i,\ -i$
- D. $1,\ 1+i,\ 1-i$

> **Why:** 
>
> **Common trap:** $1,1,-1$ treats $z^2+1=0$ as $z^2=1$.
>

**u01-m033.** To solve $z^2-4z+13=0$ by completing the square, the equation is first written as

- A. $(z-2)^2=9$
- B. $(z-2)^2=-9$ **← correct**
- C. $(z-2)^2=-13$
- D. $(z+2)^2=-9$

> **Why:** Add $4$ to both sides of $z^2-4z=-13$: $(z-2)^2=-9$. Then $z-2=\pm3i$, so $z=2\pm3i$.
>
> **Common trap:** $(z-2)^2=-13$ forgets to add $4$ to the right side.
>

**u01-m034.** In the polar coordinate system, the fixed point from which the distance $r$ is measured is called the

- A. initial line
- B. argument
- C. pole **← correct**
- D. modulus

> **Why:** The fixed point $O$ is the **pole**; the horizontal ray from it is the initial line, and the angle $\theta$ is the argument.
>
> **Common trap:** initial line is the ray from the pole, not the point itself.
>

**u01-m035.** If a complex number $z$ has polar coordinates $(r,\theta)$, then its conjugate $\bar z$ has polar coordinates

- A. $(-r,\theta)$
- B. $(r,\pi-\theta)$
- C. $(r,\theta+\pi)$
- D. $(r,-\theta)$ **← correct**

> **Why:** The conjugate is the mirror image in the $x$-axis. It is at the same distance $r$ from the pole, but the angle is measured the other way, so it is $-\theta$.
>
> **Common trap:** $(r,\pi-\theta)$ is the mirror image in the $y$-axis, which is $-\bar z$.
>

**u01-m036.** Euler's formula states that $e^{i\theta}$ equals

- A. $\cos\theta+i\sin\theta$ **← correct**
- B. $\cos\theta-i\sin\theta$
- C. $\sin\theta+i\cos\theta$
- D. $\cos\theta+\sin\theta$

> **Why:** Euler's formula is $e^{i\theta}=\cos\theta+i\sin\theta$, so a complex number in polar form is $z=re^{i\theta}$.
>

**u01-m037.** The rectangular form of $6\left(\cos\dfrac\pi3+i\sin\dfrac\pi3\right)$ is

- A. $3\sqrt3+3i$
- B. $3+3\sqrt3\,i$ **← correct**
- C. $\dfrac12+\dfrac{\sqrt3}{2}\,i$
- D. $3+3i$

> **Why:** 
>
> **Common trap:** $3\sqrt3+3i$ swaps the cosine and sine values.
>

**u01-m038.** The principal argument $\operatorname{Arg}(z)$ of a non-zero complex number lies in the interval

- A. $0\le\theta<2\pi$
- B. $-\pi\le\theta<\pi$
- C. $-\pi<\theta\le\pi$ **← correct**
- D. $0<\theta\le\pi$

> **Why:** The principal value of $\arg(z)$ is the unique value $\theta$ with $-\pi<\theta\le\pi$.
>
> **Common trap:** $-\pi\le\theta<\pi$ puts the closed end at the wrong side: $\pi$ is allowed, $-\pi$ is not.
>

**u01-m039.** The principal argument of $z=-\sqrt2-\sqrt2\,i$ is

- A. $\dfrac{3\pi}{4}$
- B. $-\dfrac{\pi}{4}$
- C. $\dfrac{5\pi}{4}$
- D. $-\dfrac{3\pi}{4}$ **← correct**

> **Why:** 
>
> **Common trap:** $-\frac{\pi}{4}$ takes $\tan^{-1}(y/x)$ blindly and ignores the quadrant; $\frac{5\pi}{4}$ is not in $(-\pi,\pi]$.
>

**u01-m040.** The principal argument of the real number $-7$ is

- A. $\pi$ **← correct**
- B. $0$
- C. $\dfrac\pi2$
- D. $-\pi$

> **Why:** The point $-7$ lies on the negative real axis, at angle $\pi$ from the positive $x$-axis. Since $-\pi<\operatorname{Arg}(z)\le\pi$, the value $\pi$ is allowed and $-\pi$ is not.
>
> **Common trap:** $-\pi$ is excluded from the principal interval.
>

**u01-m041.** The polar form of $z=1-i$ with the principal argument is

- A. $\sqrt2\left(\cos\dfrac\pi4+i\sin\dfrac\pi4\right)$
- B. $\sqrt2\left[\cos\left(-\dfrac\pi4\right)+i\sin\left(-\dfrac\pi4\right)\right]$ **← correct**
- C. $\sqrt2\left(\cos\dfrac{3\pi}4+i\sin\dfrac{3\pi}4\right)$
- D. $2\left[\cos\left(-\dfrac\pi4\right)+i\sin\left(-\dfrac\pi4\right)\right]$

> **Why:** 
>
> **Common trap:** $r=2$ comes from forgetting the square root in $\sqrt{x^2+y^2}$.
>

**u01-m042.** Let $z_1=2\left(\cos\dfrac\pi4+i\sin\dfrac\pi4\right)$ and $z_2=3\left(\cos\dfrac\pi6+i\sin\dfrac\pi6\right)$. The modulus and argument of $z_1z_2$ are

- A. $6,\ \dfrac{\pi}{12}$
- B. $6,\ \dfrac{5\pi}{12}$ **← correct**
- C. $5,\ \dfrac{5\pi}{12}$
- D. $6,\ \dfrac{\pi}{24}$

> **Why:** In a product the moduli are multiplied and the arguments are added: 
>
> **Common trap:** $6,\frac{\pi}{12}$ subtracts the arguments, which is the rule for a quotient.
>

**u01-m043.** If $z_1=8\left(\cos\dfrac{2\pi}3+i\sin\dfrac{2\pi}3\right)$ and $z_2=2\left(\cos\dfrac\pi6+i\sin\dfrac\pi6\right)$, then $\dfrac{z_1}{z_2}$ in rectangular form is

- A. $4$
- B. $-4$
- C. $4i$ **← correct**
- D. $4+4i$

> **Why:** 
>
> **Common trap:** $4$ would need an angle of $0$.
>

**u01-m044.** The principal argument of $(-1+i)^2$ is

- A. $\dfrac{3\pi}2$
- B. $\dfrac\pi2$
- C. $-\dfrac{3\pi}4$
- D. $-\dfrac\pi2$ **← correct**

> **Why:** 
>
> **Common trap:** $\frac{3\pi}{2}$ is a valid argument but not the principal one. Check: $(-1+i)^2=-2i$, which lies on the negative imaginary axis.
>

**u01-m045.** If $z=4\left(\cos\dfrac\pi3+i\sin\dfrac\pi3\right)$, then $z^{-1}$ equals

- A. $\dfrac14\left(\cos\dfrac\pi3-i\sin\dfrac\pi3\right)$ **← correct**
- B. $\dfrac14\left(\cos\dfrac\pi3+i\sin\dfrac\pi3\right)$
- C. $4\left(\cos\dfrac\pi3-i\sin\dfrac\pi3\right)$
- D. $-\dfrac14\left(\cos\dfrac\pi3+i\sin\dfrac\pi3\right)$

> **Why:** The reciprocal has modulus $\frac1r$ and the opposite angle: $z^{-1}=\dfrac1r(\cos\theta-i\sin\theta)$. Here $r=4$ and $\theta=\frac\pi3$.
>
> **Common trap:** The second option inverts the modulus but keeps the angle.
>

**u01-m046.** Which of the following operations is NOT made simpler by writing the numbers in polar form?

- A. multiplication
- B. addition **← correct**
- C. division
- D. finding the reciprocal

> **Why:** Products, quotients and reciprocals only need the moduli multiplied or divided and the arguments added or subtracted. A sum $z_1+z_2$ has no neat polar form, so it is easier to return to $x+iy$.
>

**u01-m047.** A particle in simple harmonic motion has displacement $x=x_{\max}e^{i\theta}$ with amplitude $x_{\max}=0.08\,\mathrm{mm}$. At $\theta=\dfrac{3\pi}2$ its position is

- A. $0.08\,i\ \mathrm{mm}$
- B. $-0.08\ \mathrm{mm}$
- C. $-0.08\,i\ \mathrm{mm}$ **← correct**
- D. $0.08\ \mathrm{mm}$

> **Why:** Use $e^{i\theta}=\cos\theta+i\sin\theta$ with $\theta=\frac{3\pi}2$, where $\cos\theta=0$ and $\sin\theta=-1$: 
>
> **Common trap:** $0.08\,i$ uses $\sin\frac{3\pi}2=+1$, which is the value at $\frac\pi2$.
>

**u01-m048.** A circuit carries a current $I=(2+i)$ amperes through an impedance $Z=(3-4i)$ ohms. Using $E=IZ$, the voltage in volts is

- A. $2-5i$
- B. $10+5i$
- C. $5-3i$
- D. $10-5i$ **← correct**

> **Why:** 
>
> **Common trap:** $2-5i$ comes from taking $i^2=+1$; $5-3i$ adds instead of multiplying.
>

**u01-m049.** A particle moves with frequency $f=25\,\mathrm{Hz}$ in $x=x_{\max}e^{i\omega t}$. The angular velocity $\omega$ in $\mathrm{rad\,s^{-1}}$ is

- A. $50$
- B. $25\pi$
- C. $50\pi$ **← correct**
- D. $100\pi$

> **Why:** Use $\omega=2\pi f$: 
>
> **Common trap:** $25\pi$ uses $\pi f$ and forgets the factor $2$.
>

**u01-m050.** An AC source is $v(t)=\operatorname{Re}\left(V_0e^{i\omega t}\right)$ with $V_0=10\,\mathrm{V}$. When $\omega t=\dfrac\pi3$, the voltage $v$ is

- A. $-5\,\mathrm{V}$
- B. $5\,\mathrm{V}$ **← correct**
- C. $5\sqrt3\,\mathrm{V}$
- D. $10\,\mathrm{V}$

> **Why:** The voltage is the real part: $v=V_0\cos\omega t$. 
>
> **Common trap:** $5\sqrt3\,\mathrm{V}$ is the imaginary part $10\sin\frac\pi3$, which is not the voltage.
>

**x1:review-1-q1-i.** Choose the correct option: Every real number is also a ______ number.

- A. natural
- B. integer
- C. complex **← correct**
- D. rational

> **Why:** Every real number $x$ can be written as $x+i0$, so it is a complex number: $\mathbb{R}\subset\mathbb{C}$ (section 1.1.1). Natural, integer and rational are smaller sets: $\sqrt2$ and $\pi$ are real but not rational, so not every real number is rational.
>

**x1:review-1-q1-ii.** Choose the correct option: Every complex number has ______ part(s).

- A. one
- B. two **← correct**
- C. three
- D. no

> **Why:** A complex number $x+iy$ has two parts: the real part $x$ and the imaginary part $y$ (section 1.1.1).
>

**x1:review-1-q1-iii.** Choose the correct option: Magnitude of a complex number $z$ is the distance of $z$ from ______.

- A. (0, 0) **← correct**
- B. (1, 0)
- C. (0, 1)
- D. (1, 1)

> **Why:** $|z|=\sqrt{x^2+y^2}$ is the distance of the point $(x,y)$ from the origin $(0,0)$ (section 1.4).
>

**x1:review-1-q1-iv.** Choose the correct option: If $z$ is a complex number then its mirror image is ______.

- A. $|z|$
- B. $1/z$
- C. $-z$
- D. $\bar z$ **← correct**

> **Why:** The conjugate $\bar z=x-iy$ is the mirror image of $z=x+iy$ in the $x$-axis (section 1.3). $-z$ is the reflection in the origin, not the mirror image in the real axis.
>

**x1:review-1-q1-v.** Choose the correct option: In complex plane imaginary part is drawn along ______.

- A. $x$-axis
- B. $y$-axis **← correct**
- C. origin
- D. $xy$-plane

> **Why:** In the complex (Argand) plane the real part $x$ is measured along the $x$-axis (real axis) and the imaginary part $y$ along the $y$-axis (imaginary axis).
>

**x1:review-1-q1-vi.** Choose the correct option: If $z_1=3+2i$ and $z_2=5+6i$ then

- A. $z_1>z_2$
- B. $z_1<z_2$
- C. $|z_1|>|z_2|$
- D. $|z_1|<|z_2|$ **← correct**

> **Why:** 
>

**x1:review-1-q1-vii.** Choose the correct option: Diagram representing a complex number is called ______ diagram.

- A. vector
- B. Venn
- C. Argand **← correct**
- D. ordered pair

> **Why:** The plane in which a complex number $x+iy$ is shown as the point $(x,y)$ is the Argand diagram (complex plane).
>

**x1:review-1-q1-viii.** Choose the correct option: If $z=3+4i$ then $z^{-1}$ is

- A. $\left(\frac13,\frac14\right)$
- B. $\left(-\frac13,-\frac14\right)$
- C. $\left(\frac{3}{25},\frac{-4}{25}\right)$
- D. $\left(\frac{3}{25},\frac{-4}{25}\right)$ **← correct**

> **Why:** 
>

**x1:review-1-q1-ix.** Choose the correct option: The value of $(\sqrt{-25})(\sqrt{-4})$ is

- A. 10
- B. $-10$ **← correct**
- C. $10i$
- D. $-10i$

> **Why:**  Do not combine as $\sqrt{(-25)(-4)}=\sqrt{100}=10$: the rule $\sqrt a\sqrt b=\sqrt{ab}$ fails when both $a$ and $b$ are negative.
>

**x1:review-1-q1-x.** Choose the correct option: If $\left(\dfrac{1+i}{1-i}\right)^n=1$ then least positive value of $n$ is

- A. 1
- B. 2
- C. 3
- D. 4 **← correct**

> **Why:**  $n=2$ gives $i^2=-1$, not 1.
>

**x1:pp-26-B-mcq6.** Factorize $z^2+289$:

- A. $(z+17)(z-17)$
- B. $(z+17i)(z+17i)$
- C. $(z+17i)(z-17i)$ **← correct**
- D. $(z-17i)(z-17i)$

> **Why:** Since $i^2=-1$, we have $289=-(17i)^2$, so $z^2+289=z^2-(17i)^2$. This is a difference of squares, $a^2-b^2=(a-b)(a+b)$ with $a=z$ and $b=17i$: $z^2+289=(z-17i)(z+17i)$. Option A is the factorisation of $z^2-289$, a different expression. Options B and D are perfect squares: $(z+17i)^2=z^2+34iz-289$ has a middle term, so neither can equal $z^2+289$. Check of C: $(z+17i)(z-17i)=z^2-(17i)^2=z^2+289$.
>

**x1:pp-26-B-mcq7.** Argument of $z=\sqrt3+i$ is:

- A. $\dfrac{\pi}{3}$
- B. $\dfrac{\pi}{4}$
- C. $\dfrac{\pi}{9}$
- D. $\dfrac{\pi}{6}$ **← correct**

> **Why:** Here $x=\sqrt3>0$ and $y=1>0$, so $z$ lies in the first quadrant and $\operatorname{Arg}z=\alpha=\tan^{-1}\left|\dfrac yx\right|=\tan^{-1}\dfrac{1}{\sqrt3}=\dfrac{\pi}{6}$. Option A, $\dfrac{\pi}{3}$, comes from inverting the ratio, $\tan^{-1}\dfrac{\sqrt3}{1}$. Remember that $\tan\theta=\dfrac yx$, imaginary part over real part. As a check, $|z|=2$ and $2\left(\cos\dfrac\pi6+i\sin\dfrac\pi6\right)=2\left(\dfrac{\sqrt3}{2}+\dfrac i2\right)=\sqrt3+i$.
>

**x1:pp-26-D-mcq1.** Factorize $z^2+169$:

- A. $(z+13)(z-13)$
- B. $(z+13i)(z-13i)$ **← correct**
- C. $(z-13i)(z-13i)$
- D. $(z+13i)(z+13i)$

> **Why:** Since $169=-(13i)^2$, we get $z^2+169=z^2-(13i)^2=(z-13i)(z+13i)$. Option A is the factorisation of $z^2-169$. Options C and D are perfect squares whose expansion has a middle term $\mp26iz$, so they cannot equal $z^2+169$.
>

**x1:pp-26-D-mcq2.** Argument of $z=1+i$ is:

- A. $\dfrac{\pi}{6}$
- B. $\dfrac{\pi}{4}$ **← correct**
- C. $\dfrac{\pi}{3}$
- D. $\dfrac{\pi}{2}$

> **Why:** $z=1+i$ lies in the first quadrant ($x=1>0,\ y=1>0$), so $\operatorname{Arg}z=\tan^{-1}\left|\dfrac11\right|=\tan^{-1}1=\dfrac{\pi}{4}$. Option D, $\dfrac\pi2$, is the argument of the pure imaginary number $i$ (when $x=0$), not of $1+i$. Here the real and imaginary parts are equal, so the point lies on the line $y=x$ at $45^\circ$.
>

**x1:pp-25-B-mcq1.** What are the multiplicative factors of $z^2+4z+5$?

- A. $(z+2-i)(z+2+i)$ **← correct**
- B. $(z-2-i)(z-2+i)$
- C. $(z+2-2i)(z+2+2i)$
- D. $(z-2-2i)(z-2+2i)$

> **Why:** Complete the square: $z^2+4z+5=(z+2)^2+1=(z+2)^2-i^2$, because $1=-i^2$. A difference of squares gives $(z+2-i)(z+2+i)$. Check by expanding: $(z+2)^2-i^2=z^2+4z+4+1$. Options B and D have the wrong sign of the $2$ (they factorise $z^2-4z+\dots$). Options C and D use $2i$ instead of $i$: $(z+2)^2-(2i)^2=z^2+4z+8$, which is not the given expression.
>

**x1:pp-25-B-mcq2.** The principal argument $(\theta)$ of the complex number $z=-1+i\sqrt{3}$ is:

- A. $-\dfrac{\pi}{3}$
- B. $\dfrac{\pi}{3}$
- C. $\dfrac{2\pi}{3}$ **← correct**
- D. $\dfrac{5\pi}{3}$

> **Why:** Here $x=-1<0$ and $y=\sqrt3>0$, so $z$ is in the second quadrant. The acute angle is $\alpha=\tan^{-1}\left|\dfrac{\sqrt3}{-1}\right|=\dfrac{\pi}{3}$, and in the second quadrant $\theta=\pi-\alpha=\dfrac{2\pi}{3}$. Option B is only the acute angle $\alpha$; option A is an angle in the fourth quadrant. Option D, $\dfrac{5\pi}{3}$, points in the fourth quadrant and is outside the principal range $-\pi<\theta\le\pi$. Check: $2\left(\cos\dfrac{2\pi}3+i\sin\dfrac{2\pi}3\right)=2\left(-\dfrac12+\dfrac{\sqrt3}{2}i\right)=-1+i\sqrt3$.
>

**x1:pp-25-D-mcq1.** What are the multiplicative factors of $z^2+9$?

- A. $(z+3i)(z-3i)$ **← correct**
- B. $(z-3)(z+3)$
- C. $(z+3)^2$
- D. $(z-3i)^2$

> **Why:** $9=-(3i)^2$, so $z^2+9=z^2-(3i)^2=(z-3i)(z+3i)$. Option B factorises $z^2-9$. Options C and D are perfect squares and have a middle term when expanded, so they cannot equal $z^2+9$.
>

**x1:pp-25-D-mcq2.** The rectangular form of $4\left(\cos\dfrac{2\pi}{3}+i\sin\dfrac{2\pi}{3}\right)$ is:

- A. $-2+2i\sqrt3$ **← correct**
- B. $-2-2i\sqrt3$
- C. $2+2i\sqrt3$
- D. $2-2i\sqrt3$

> **Why:** The angle $\dfrac{2\pi}{3}=120^\circ$ is in the second quadrant, where cosine is negative and sine is positive: $\cos\dfrac{2\pi}{3}=-\dfrac12$ and $\sin\dfrac{2\pi}{3}=\dfrac{\sqrt3}{2}$. So $x=4\left(-\dfrac12\right)=-2$ and $y=4\cdot\dfrac{\sqrt3}{2}=2\sqrt3$. Option C would need $\cos\theta>0$ (first quadrant, $\theta=\dfrac\pi3$), and option B would need both negative (third quadrant). The check $|z|=\sqrt{4+12}=4$ holds for all four options, so the signs must be decided from the quadrant.
>


### Scenario set: 

**u01-s01-q1.** The voltage in the first test is

- A. $23+14i$ **← correct**
- B. $8-15i$
- C. $23-14i$
- D. $6+2i$

> **Why:** 
>

**u01-s01-q2.** The magnitude of the current in the first test, in amperes, is

- A. $1$
- B. $5$ **← correct**
- C. $7$
- D. $25$

> **Why:** The magnitude is the modulus of the current: 
>

**u01-s01-q3.** The magnitude $|E|$ of the voltage in the first test, in volts, is

- A. $7\sqrt5$
- B. $5\sqrt{19}$
- C. $29\sqrt5$
- D. $5\sqrt{29}$ **← correct**

> **Why:** The modulus of a product is the product of the moduli, so $|E|=|I|\,|Z|$:  Check with $E=23+14i$: $\sqrt{529+196}=\sqrt{725}=5\sqrt{29}$.
>

**u01-s01-q4.** The current in the second test, in amperes, is

- A. $\frac{7}{2}+\frac{1}{2}i$ **← correct**
- B. $\frac{7}{2}-\frac{1}{2}i$
- C. $35+5i$
- D. $3+i$

> **Why:** 
>


### Scenario set: 

**u01-s02-q1.** After one forward command, the robot's distance from the dock, in metres, is

- A. $2$
- B. $6$
- C. $8$ **← correct**
- D. $16$

> **Why:** For a product the moduli multiply: 
>

**u01-s02-q2.** After one forward command, the principal argument of the robot's position is

- A. $\dfrac\pi{18}$
- B. $\dfrac\pi6$
- C. $\dfrac\pi2$ **← correct**
- D. $\dfrac{2\pi}3$

> **Why:** For a product the arguments add: 
>

**u01-s02-q3.** After one reverse command applied to the start position, that is $\dfrac{z_1}{w}$, the position in rectangular form is

- A. $\sqrt3+i$
- B. $-\sqrt3+i$
- C. $2-2\sqrt3\,i$
- D. $\sqrt3-i$ **← correct**

> **Why:** 
>

**u01-s02-q4.** If the forward command is applied twice, the position $z_1w^2$ in rectangular form is

- A. $-8\sqrt3+8i$ **← correct**
- B. $-8+8\sqrt3\,i$
- C. $8\sqrt3-8i$
- D. $8-8\sqrt3\,i$

> **Why:** 
>


### Scenario set: 

**u01-s03-q1.** From the table, which is a linear factor of $P(z)$?

- A. $z-1$
- B. $z-2$ **← correct**
- C. $z+2$
- D. $z-4$

> **Why:** By the factor theorem, $z-\alpha$ is a factor of $P(z)$ if and only if $P(\alpha)=0$. The table shows $P(2)=0$, so $z-2$ is a factor.
>

**u01-s03-q2.** Dividing $P(z)$ by $z-2$ using synthetic division gives the quotient

- A. $z^2-4$
- B. $z^2+4z-4$
- C. $z^2+4$ **← correct**
- D. $z^2-2z+4$

> **Why:** 
>

**u01-s03-q3.** The complete set of roots of $P(z)=0$ is

- A. $\{2,\,2,\,-2\}$
- B. $\{2,\,4i,\,-4i\}$
- C. $\{-2,\,2i,\,-2i\}$
- D. $\{2,\,2i,\,-2i\}$ **← correct**

> **Why:** 
>

**u01-s03-q4.** The root of $P(z)=0$ with positive imaginary part has modulus $r$ and principal argument $\theta$. These are

- A. $r=2,\ \theta=\dfrac\pi2$ **← correct**
- B. $r=4,\ \theta=\dfrac\pi2$
- C. $r=2,\ \theta=\dfrac\pi4$
- D. $r=2,\ \theta=-\dfrac\pi2$

> **Why:** The root is $2i=(0,2)$. Its modulus is $\sqrt{0+4}=2$. It lies on the positive imaginary axis, so $\operatorname{Arg}(2i)=\dfrac\pi2$.
>


### Scenario set: 

**u01-s04-q1.** Subtracting the second equation from the first eliminates $\omega$ and gives

- A. $(1+i)z=1-3i$
- B. $(1-i)z=1-3i$ **← correct**
- C. $(1-i)z=5+7i$
- D. $(1-i)z=-1+3i$

> **Why:** Subtract term by term: left side $z-iz=(1-i)z$, right side $(3+2i)-(2+5i)=1-3i$.
>

**u01-s04-q2.** The value of $z$ is

- A. $1+3i$
- B. $2+i$
- C. $2-i$ **← correct**
- D. $3-i$

> **Why:** 
>

**u01-s04-q3.** The value of $\omega$ is

- A. $1-3i$
- B. $1+2i$
- C. $3+i$
- D. $1+3i$ **← correct**

> **Why:** 
>

**u01-s04-q4.** The principal argument of the product $z\omega$ is

- A. $\dfrac\pi6$
- B. $\dfrac\pi4$ **← correct**
- C. $\dfrac\pi3$
- D. $\dfrac{3\pi}4$

> **Why:** 
>


## Unit 2 — Matrices and determinants

**u02-m001.** In a matrix $A=[a_{ij}]$, the element lying in the 3rd row and the 2nd column is written as

- A. $a_{23}$
- B. $a_{33}$
- C. $a_{22}$
- D. $a_{32}$ **← correct**

> **Why:** The row number is written first and the column number second, so the element in row $3$ and column $2$ is $a_{32}$.
>
> **Common trap:** Writing the column first gives $a_{23}$, which is the element of the 2nd row and 3rd column.
>

**u02-m002.** If $\begin{bmatrix}x+2 & 3\\ 4 & 2y\end{bmatrix}=\begin{bmatrix}5 & 3\\ 4 & -6\end{bmatrix}$, then the value of $xy$ is

- A. $-9$ **← correct**
- B. $0$
- C. $6$
- D. $9$

> **Why:** Equal matrices have equal corresponding elements, so $x+2=5$ and $2y=-6$. 
>
> **Common trap:** $0$ is $x+y$ and $6$ is $x-y$; the question asks for the product.
>

**u02-m003.** A scalar matrix whose diagonal elements are all equal to $1$ is called

- A. a null matrix
- B. a row matrix
- C. an upper triangular matrix
- D. an identity matrix **← correct**

> **Why:** A scalar matrix with every diagonal element $1$ is the identity (unit) matrix $I$. A null matrix has all elements zero.
>

**u02-m004.** Which of the following matrices is a scalar matrix but NOT an identity matrix?

- A. $\begin{bmatrix}1&0\\0&1\end{bmatrix}$
- B. $\begin{bmatrix}3&0\\0&5\end{bmatrix}$
- C. $\begin{bmatrix}3&0\\0&0\end{bmatrix}$
- D. $\begin{bmatrix}3&0\\0&3\end{bmatrix}$ **← correct**

> **Why:** A scalar matrix is a diagonal matrix with all diagonal elements equal to the same non-zero number. $\begin{bmatrix}3&0\\0&3\end{bmatrix}$ has this form with $k=3$, and $k\neq1$, so it is not the identity matrix.
>
> **Common trap:** The matrix with diagonal $3,5$ is only diagonal because its diagonal elements are not equal.
>

**u02-m005.** Which of the following statements is correct?

- A. A diagonal matrix is both upper triangular and lower triangular **← correct**
- B. Every diagonal matrix is a scalar matrix
- C. Every triangular matrix is a diagonal matrix
- D. A scalar matrix is never a diagonal matrix

> **Why:** In a diagonal matrix all elements off the main diagonal are zero, so the elements above the diagonal and those below the diagonal are both zero. Hence it is upper and lower triangular. The converse fails: a triangular matrix may have non-zero entries on one side of the diagonal.
>
> **Common trap:** A scalar matrix is a special diagonal matrix, but a diagonal matrix with different diagonal entries is not scalar.
>

**u02-m006.** If the order of a matrix $A$ is $3\times5$, the order of its transpose $A^{t}$ is

- A. $5\times3$ **← correct**
- B. $3\times5$
- C. $3\times3$
- D. $5\times5$

> **Why:** Transposing interchanges rows and columns, so an $m\times n$ matrix becomes $n\times m$. Here $3\times5$ becomes $5\times3$.
>
> **Common trap:** Forgetting to interchange the number of rows and columns leaves the order as $3\times5$.
>

**u02-m007.** The matrix $\begin{bmatrix}2&x&4\\7&5&y\\4&-3&1\end{bmatrix}$ is symmetric. The value of $x+y$ is

- A. $-10$
- B. $-4$
- C. $4$ **← correct**
- D. $10$

> **Why:** For a symmetric matrix $a_{ij}=a_{ji}$. So $x=a_{12}=a_{21}=7$ and $y=a_{23}=a_{32}=-3$. 
>
> **Common trap:** $10$ is $x-y$ and $-10$ is $y-x$.
>

**u02-m008.** Which of the following matrices is skew-symmetric?

- A. $\begin{bmatrix}0&3\\3&0\end{bmatrix}$
- B. $\begin{bmatrix}0&3\\-3&0\end{bmatrix}$ **← correct**
- C. $\begin{bmatrix}1&3\\-3&1\end{bmatrix}$
- D. $\begin{bmatrix}0&3\\-3&1\end{bmatrix}$

> **Why:** A skew-symmetric matrix satisfies $A=-A^{t}$, so $a_{ij}=-a_{ji}$ and every diagonal entry is zero. Only $\begin{bmatrix}0&3\\-3&0\end{bmatrix}$ has zero diagonal and opposite off-diagonal entries.
>
> **Common trap:** The matrix with entries $0,3,3,0$ is symmetric, not skew-symmetric; the ones with a non-zero diagonal entry fail because $a_{ii}=-a_{ii}$ forces $a_{ii}=0$.
>

**u02-m009.** Let $A$ be a $3\times3$ skew-symmetric matrix with $a_{12}=4$, $a_{13}=-7$ and $a_{23}=2$. The value of $a_{21}+a_{31}+a_{32}$ is

- A. $-13$
- B. $-1$
- C. $1$ **← correct**
- D. $13$

> **Why:** In a skew-symmetric matrix $a_{ji}=-a_{ij}$. So $a_{21}=-4$, $a_{31}=7$ and $a_{32}=-2$. 
>
> **Common trap:** $-1$ comes from copying $a_{12}+a_{13}+a_{23}$ without reversing the signs.
>

**u02-m010.** If $A=\begin{bmatrix}1&3\\0&-2\end{bmatrix}$ and $B=\begin{bmatrix}4&-1\\2&5\end{bmatrix}$, then $3A-2B$ equals

- A. $\begin{bmatrix}11&7\\4&4\end{bmatrix}$
- B. $\begin{bmatrix}-10&9\\-6&-19\end{bmatrix}$
- C. $\begin{bmatrix}-5&7\\-4&-16\end{bmatrix}$
- D. $\begin{bmatrix}-5&11\\-4&-16\end{bmatrix}$ **← correct**

> **Why:** Multiply every element of $A$ by $3$ and of $B$ by $2$, then subtract corresponding elements: 
>
> **Common trap:** Adding $2B$ instead of subtracting it gives $\begin{bmatrix}11&7\\4&4\end{bmatrix}$; a sign slip in the $(1,2)$ entry ($9-2$ instead of $9+2$) gives $7$ there.
>

**u02-m011.** Let $A$, $B$ and $C$ be matrices of orders $2\times3$, $3\times4$ and $4\times2$ respectively. Which of the following products is defined and has order $2\times2$?

- A. $CAB$
- B. $BCA$
- C. $ACB$
- D. $ABC$ **← correct**

> **Why:** $AB$ is $(2\times3)(3\times4)=2\times4$, and then $(AB)C$ is $(2\times4)(4\times2)=2\times2$. $CAB$ has order $4\times4$ and $BCA$ has order $3\times3$. In $ACB$ the product $AC$ is $(2\times3)(4\times2)$, which is not defined because $3\neq4$.
>
> **Common trap:** Products $CAB$ and $BCA$ are defined but have the wrong order; the inner numbers must match and the outer numbers give the order.
>

**u02-m012.** If $A=\begin{bmatrix}0&i\\i&0\end{bmatrix}$ where $i^2=-1$, then $A^2$ equals

- A. $\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$ **← correct**
- B. $\begin{bmatrix}1&0\\0&1\end{bmatrix}$
- C. $\begin{bmatrix}0&-1\\-1&0\end{bmatrix}$
- D. $\begin{bmatrix}0&2i\\2i&0\end{bmatrix}$

> **Why:** Multiply row by column: 
>
> **Common trap:** Taking $i^2=+1$ gives the identity matrix; squaring each element separately gives $\begin{bmatrix}0&-1\\-1&0\end{bmatrix}$, which is not matrix multiplication.
>

**u02-m013.** If $A$ is a matrix of order $2\times3$ and $B$ is a matrix of order $3\times2$, then

- A. $AB$ and $BA$ are both of order $2\times2$
- B. $AB$ is of order $2\times2$ and $BA$ is of order $3\times3$ **← correct**
- C. $AB$ is of order $3\times3$ and $BA$ is of order $2\times2$
- D. $AB$ is defined but $BA$ is not defined

> **Why:** $AB$ is $(2\times3)(3\times2)=2\times2$ and $BA$ is $(3\times2)(2\times3)=3\times3$. Both exist but have different orders, so $AB\neq BA$.
>
> **Common trap:** Both products exist whenever the inner numbers match in each order; here they do, but the orders differ.
>

**u02-m014.** Let $A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$ and $B=\begin{bmatrix}1&0\\3&1\end{bmatrix}$. The $(1,1)$ element of $AB-BA$ is

- A. $-6$
- B. $0$
- C. $6$ **← correct**
- D. $8$

> **Why:** Compute the $(1,1)$ element of each product:  So the required element is $7-1=6$. Matrix multiplication is not commutative, so it is not $0$.
>
> **Common trap:** $0$ assumes $AB=BA$; $8$ adds the two elements instead of subtracting.
>

**u02-m015.** If $A$ and $B$ are conformable for the product $AB$, then $(AB)^{t}$ is equal to

- A. $A^{t}B^{t}$
- B. $AB^{t}$
- C. $A^{t}B$
- D. $B^{t}A^{t}$ **← correct**

> **Why:** The transpose of a product reverses the order of the factors: $(AB)^{t}=B^{t}A^{t}$.
>
> **Common trap:** $A^{t}B^{t}$ keeps the original order; it is often not even defined.
>

**u02-m016.** If $A$ is of order $3\times2$ and $B$ is of order $2\times4$, then the order of $(AB)^{t}$ is

- A. $4\times3$ **← correct**
- B. $3\times4$
- C. $2\times2$
- D. $3\times2$

> **Why:** $AB$ is $(3\times2)(2\times4)=3\times4$. The transpose interchanges rows and columns, so $(AB)^{t}$ is of order $4\times3$. This agrees with $B^{t}A^{t}$, which is $(4\times2)(2\times3)$.
>
> **Common trap:** The order $3\times4$ is that of $AB$ itself, not of its transpose.
>

**u02-m017.** The symmetric part $\tfrac12(A+A^{t})$ of the matrix $A=\begin{bmatrix}2&6\\4&8\end{bmatrix}$ is

- A. $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$
- B. $\begin{bmatrix}2&5\\5&8\end{bmatrix}$ **← correct**
- C. $\begin{bmatrix}4&10\\10&16\end{bmatrix}$
- D. $\begin{bmatrix}2&4\\4&8\end{bmatrix}$

> **Why:** Here $A^{t}=\begin{bmatrix}2&4\\6&8\end{bmatrix}$, so 
>
> **Common trap:** The matrix $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$ is the skew-symmetric part $\tfrac12(A-A^{t})$; forgetting the factor $\tfrac12$ doubles every entry.
>

**u02-m018.** For any square matrix $A$, the matrix $\tfrac12(A-A^{t})$ is always

- A. symmetric
- B. skew-symmetric **← correct**
- C. a diagonal matrix
- D. an identity matrix

> **Why:** Let $S=\tfrac12(A-A^{t})$. Then $S^{t}=\tfrac12(A^{t}-A)=-S$, so $S$ is skew-symmetric. The matrix $\tfrac12(A+A^{t})$ is the symmetric part.
>
> **Common trap:** Confusing it with $\tfrac12(A+A^{t})$, which is symmetric.
>

**u02-m019.** The value of the determinant $\begin{vmatrix}3&-2\\5&4\end{vmatrix}$ is

- A. $-22$
- B. $2$
- C. $22$ **← correct**
- D. $60$

> **Why:** Multiply along the main diagonal and subtract the product along the other diagonal: 
>
> **Common trap:** $2$ comes from $12-10$, forgetting that $(5)(-2)=-10$ is subtracted.
>

**u02-m020.** Expanding along the first row, the value of $\begin{vmatrix}2&1&0\\-1&3&4\\0&5&-2\end{vmatrix}$ is

- A. $-54$ **← correct**
- B. $-50$
- C. $-2$
- D. $54$

> **Why:** 
>
> **Common trap:** Using $+1$ instead of $-1$ for the second term gives $-52+2=-50$.
>

**u02-m021.** The minor $M_{ij}$ of an element $a_{ij}$ of a square matrix $A$ is obtained by

- A. keeping only the $i$th row and the $j$th column of $A$
- B. deleting the $j$th row and the $i$th column and finding the determinant of what remains
- C. multiplying the determinant of $A$ by $(-1)^{i+j}$
- D. deleting the $i$th row and the $j$th column and finding the determinant of what remains **← correct**

> **Why:** The minor $M_{ij}$ is the determinant left after neglecting the $i$th row and the $j$th column. The signed minor $(-1)^{i+j}M_{ij}$ is the cofactor $A_{ij}$.
>
> **Common trap:** The sign factor $(-1)^{i+j}$ belongs to the cofactor, not to the minor.
>

**u02-m022.** For $A=\begin{bmatrix}1&2&3\\4&5&6\\7&8&10\end{bmatrix}$, the cofactor $A_{23}$ is

- A. $-11$
- B. $-6$
- C. $-3$
- D. $6$ **← correct**

> **Why:** Delete row $2$ and column $3$: $M_{23}=\begin{vmatrix}1&2\\7&8\end{vmatrix}=8-14=-6$. Then 
>
> **Common trap:** $-6$ is the minor $M_{23}$; the cofactor carries the sign $(-1)^{2+3}=-1$.
>

**u02-m023.** A square matrix $A$ is called singular if

- A. $|A|=0$ **← correct**
- B. $|A|=1$
- C. $|A|\neq0$
- D. $A=A^{t}$

> **Why:** A square matrix is singular when its determinant is zero, and non-singular when $|A|\neq0$. Only a non-singular matrix has an inverse.
>
> **Common trap:** Do not confuse singular ($|A|=0$) with non-singular ($|A|\neq0$).
>

**u02-m024.** The matrix $\begin{bmatrix}1&2&3\\4&5&6\\7&8&k\end{bmatrix}$ is singular for $k$ equal to

- A. $3$
- B. $6$
- C. $9$ **← correct**
- D. $12$

> **Why:** It is singular when its determinant is zero. Expanding along the first row,  so $|A|=0$ gives $k=9$. For $k=9$ the third row minus the second row equals the second row minus the first row.
>

**u02-m025.** The adjoint of the matrix $A=\begin{bmatrix}3&5\\2&4\end{bmatrix}$ is

- A. $\begin{bmatrix}4&-5\\-2&3\end{bmatrix}$ **← correct**
- B. $\begin{bmatrix}4&5\\2&3\end{bmatrix}$
- C. $\begin{bmatrix}4&-2\\-5&3\end{bmatrix}$
- D. $\begin{bmatrix}3&-5\\-2&4\end{bmatrix}$

> **Why:** The cofactors are $A_{11}=4$, $A_{12}=-2$, $A_{21}=-5$ and $A_{22}=3$. The adjoint is the transpose of the matrix of cofactors: 
>
> **Common trap:** The matrix of cofactors written without transposing gives $\begin{bmatrix}4&-2\\-5&3\end{bmatrix}$, which is not the adjoint.
>

**u02-m026.** Which of the following matrices does NOT have a multiplicative inverse?

- A. $\begin{bmatrix}2&4\\1&3\end{bmatrix}$
- B. $\begin{bmatrix}2&4\\1&2\end{bmatrix}$ **← correct**
- C. $\begin{bmatrix}3&1\\2&1\end{bmatrix}$
- D. $\begin{bmatrix}1&2\\3&5\end{bmatrix}$

> **Why:** Only a non-singular matrix has an inverse. The determinants of the four matrices are $0$, $2$, $1$ and $-1$. The matrix $\begin{bmatrix}2&4\\1&2\end{bmatrix}$ has determinant $4-4=0$, so it is the only singular one.
>

**u02-m027.** If $A=\begin{bmatrix}4&3\\2&2\end{bmatrix}$, the element in the first row and second column of $A^{-1}$ is

- A. $-3$
- B. $-\dfrac32$ **← correct**
- C. $\dfrac32$
- D. $3$

> **Why:** Here $|A|=8-6=2$ and $\operatorname{adj}(A)=\begin{bmatrix}2&-3\\-2&4\end{bmatrix}$. Therefore 
>
> **Common trap:** $-3$ forgets to divide by $|A|=2$; $\dfrac32$ loses the negative sign of the cofactor.
>

**u02-m028.** Which statement about a non-singular square matrix $A$ is correct?

- A. $A^{-1}=\dfrac1A$
- B. $A^{-1}=\operatorname{adj}(A)$
- C. $A^{-1}=|A|\operatorname{adj}(A)$
- D. $AA^{-1}=A^{-1}A=I$ **← correct**

> **Why:** The inverse satisfies $AA^{-1}=A^{-1}A=I$ and is given by $A^{-1}=\dfrac{1}{|A|}\operatorname{adj}(A)$. The reciprocal $\dfrac1A$ of a matrix is not defined.
>
> **Common trap:** $A^{-1}=\operatorname{adj}(A)$ is true only when $|A|=1$; in general the adjoint must be divided by $|A|$.
>

**u02-m029.** If $A$, $B$ and $C$ are non-singular matrices of the same order, then $(ABC)^{-1}$ equals

- A. $A^{-1}B^{-1}C^{-1}$
- B. $B^{-1}C^{-1}A^{-1}$
- C. $\dfrac{1}{ABC}$
- D. $C^{-1}B^{-1}A^{-1}$ **← correct**

> **Why:** The reversal law $(AB)^{-1}=B^{-1}A^{-1}$ extends to three factors: $(ABC)^{-1}=C^{-1}B^{-1}A^{-1}$, because $(ABC)(C^{-1}B^{-1}A^{-1})=I$.
>
> **Common trap:** $A^{-1}B^{-1}C^{-1}$ keeps the original order; the inverses must appear in the reverse order.
>

**u02-m030.** For a matrix $A$ it is given that $|A|=5$ and $\operatorname{adj}(A)=\begin{bmatrix}10&5\\0&15\end{bmatrix}$. Then $A^{-1}$ is

- A. $\begin{bmatrix}2&1\\0&3\end{bmatrix}$ **← correct**
- B. $\begin{bmatrix}50&25\\0&75\end{bmatrix}$
- C. $\begin{bmatrix}10&5\\0&15\end{bmatrix}$
- D. $\begin{bmatrix}2&0\\1&3\end{bmatrix}$

> **Why:** Use $A^{-1}=\dfrac{1}{|A|}\operatorname{adj}(A)$: 
>
> **Common trap:** Multiplying the adjoint by $|A|$ instead of dividing, or leaving it as it is, gives a wrong matrix.
>

**u02-m031.** A $3\times3$ matrix $A$ has $|A|=6$. The matrix $C$ is formed by interchanging rows $1$ and $2$ of $A$ and then interchanging columns $2$ and $3$. The value of $|C|$ is

- A. $-12$
- B. $-6$
- C. $0$
- D. $6$ **← correct**

> **Why:** Each interchange of two rows (or columns) changes the sign of the determinant. Two interchanges change the sign twice: 
>
> **Common trap:** $-6$ counts only one of the two sign changes.
>

**u02-m032.** For a $3\times3$ matrix $A$ with $|A|=-2$, the value of $|-2A|$ is

- A. $-16$
- B. $-4$
- C. $4$
- D. $16$ **← correct**

> **Why:** Multiplying the matrix by $k$ multiplies all three rows, so $|kA|=k^3|A|$ for a $3\times3$ matrix: 
>
> **Common trap:** Taking out the factor only once gives $(-2)(-2)=4$, which treats $-2A$ as if one row were multiplied.
>

**u02-m033.** A $3\times3$ matrix $A$ has $|A|=4$. The matrix $B$ is obtained from $A$ by multiplying its first column by $5$ and then interchanging rows $2$ and $3$. The value of $|B|$ is

- A. $-20$ **← correct**
- B. $-4$
- C. $4$
- D. $20$

> **Why:** Multiplying one column by $5$ multiplies the determinant by $5$ (Property 4), and interchanging two rows changes its sign (Property 2): 
>
> **Common trap:** $20$ forgets the sign change caused by the interchange; $-4$ forgets the factor $5$.
>

**u02-m034.** Without expanding, which of the following determinants is equal to zero?

- A. $\begin{vmatrix}1&2&3\\0&4&5\\0&0&6\end{vmatrix}$
- B. $\begin{vmatrix}1&2&3\\2&4&6\\5&1&0\end{vmatrix}$ **← correct**
- C. $\begin{vmatrix}1&2&3\\4&5&6\\7&8&10\end{vmatrix}$
- D. $\begin{vmatrix}1&2&3\\2&4&7\\5&1&0\end{vmatrix}$

> **Why:** In $\begin{vmatrix}1&2&3\\2&4&6\\5&1&0\end{vmatrix}$ the second row is $2$ times the first row. Taking the common factor $2$ out of the second row (Property 4) leaves two identical rows, and Property 3 gives the value $0$. The triangular determinant has value $1\cdot4\cdot6=24$, and the other two have values $-3$ and $9$.
>
> **Common trap:** The determinant with rows $(1,2,3)$ and $(2,4,7)$ looks nearly proportional but is not, so its value is $9$, not $0$.
>

**u02-m035.** A $3\times3$ matrix $A$ has $|A|=5$. The matrix $B$ is obtained by applying $R_2-4R_1$ and then multiplying the third row by $2$. The value of $|B|$ is

- A. $-40$
- B. $5$
- C. $10$ **← correct**
- D. $40$

> **Why:** Adding a multiple of one row to another row leaves the determinant unchanged (Property 7), so $R_2-4R_1$ does nothing to the value. Multiplying one row by $2$ doubles it: 
>
> **Common trap:** $-40$ treats $R_2-4R_1$ as multiplying the second row by $-4$.
>

**u02-m036.** The value of $\begin{vmatrix}2&7&1\\0&-3&5\\0&0&4\end{vmatrix}$ is

- A. $-24$ **← correct**
- B. $0$
- C. $3$
- D. $24$

> **Why:** The matrix is upper triangular, so its determinant is the product of the diagonal elements (Property 8): 
>
> **Common trap:** $3$ adds the diagonal elements instead of multiplying them.
>

**u02-m037.** The value of $\begin{vmatrix}1&a&b+c\\1&b&c+a\\1&c&a+b\end{vmatrix}$ is

- A. $abc$
- B. $a+b+c$
- C. $0$ **← correct**
- D. $ab+bc+ca$

> **Why:** Apply $C_3+C_2$. The third column becomes $a+b+c$ in every row, and the determinant is unchanged (Property 7):  The last determinant has two identical columns, so it is zero.
>
> **Common trap:** $a+b+c$ is the common factor that is taken out, but the remaining determinant is zero.
>

**u02-m038.** Which of the following matrices is in row echelon form?

- A. $\begin{bmatrix}1&3&0\\0&0&0\\0&1&2\end{bmatrix}$
- B. $\begin{bmatrix}2&3&0\\0&1&2\\0&0&1\end{bmatrix}$
- C. $\begin{bmatrix}0&1&2\\1&3&0\\0&0&1\end{bmatrix}$
- D. $\begin{bmatrix}1&3&0\\0&1&2\\0&0&0\end{bmatrix}$ **← correct**

> **Why:** In echelon form each leading entry is $1$, the leading entries move to the right as we go down, and a zero row lies at the bottom. The matrix with rows $(1,3,0)$, $(0,1,2)$, $(0,0,0)$ satisfies all three conditions. Each other matrix fails one: a zero row above a non-zero row, a leading entry $2$, or a second leading entry to the left of the first.
>

**u02-m039.** Which of the following matrices is in row echelon form but not in reduced row echelon form?

- A. $\begin{bmatrix}1&2&3\\0&1&4\\0&0&1\end{bmatrix}$ **← correct**
- B. $\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}$
- C. $\begin{bmatrix}1&0&3\\0&1&2\\0&0&0\end{bmatrix}$
- D. $\begin{bmatrix}1&0\\0&1\\0&0\end{bmatrix}$

> **Why:** In the reduced form every leading $1$ must be the only non-zero entry in its column. In $\begin{bmatrix}1&2&3\\0&1&4\\0&0&1\end{bmatrix}$ the leading $1$ of the second row has $2$ above it, so the matrix is in echelon form only.
>

**u02-m040.** The rank of the matrix $\begin{bmatrix}1&2&3&4\\2&4&6&8\\1&0&1&2\end{bmatrix}$ is

- A. $1$
- B. $2$ **← correct**
- C. $3$
- D. $4$

> **Why:** 
>
> **Common trap:** $3$ counts all the rows and $4$ all the columns; rank counts only the non-zero rows of the echelon form.
>

**u02-m041.** To find $A^{-1}$ for $A=\begin{bmatrix}1&2\\2&5\end{bmatrix}$ by row operations, the operation $R_2-2R_1$ is applied to $[A:I]$. The new second row is

- A. $[\,0\;\;1\;\;|\;\;2\;\;\;1\,]$
- B. $[\,0\;\;1\;\;|\;-2\;\;1\,]$ **← correct**
- C. $[\,4\;\;9\;\;|\;\;2\;\;\;1\,]$
- D. $[\,0\;\;1\;\;|\;\;0\;\;\;1\,]$

> **Why:** The same operation is applied to both halves. The second row of $[A:I]$ is $[\,2\;\;5\;|\;0\;\;1\,]$ and the first row is $[\,1\;\;2\;|\;1\;\;0\,]$, so 
>
> **Common trap:** Applying the operation to the left half only leaves $[\,0\;\;1\;|\;0\;\;1\,]$; the identity half must change too.
>

**u02-m042.** Which of the following systems of linear equations is homogeneous?

- A. $x+2y+z=3,\;2x-y+3z=0,\;x+y-z=0$
- B. $x+2y+z=0,\;2x-y+3z=4,\;x+y-z=0$
- C. $x+2y+z=0,\;2x-y+3z=0,\;x+y-z=0$ **← correct**
- D. $x+2y+z=0,\;2x-y+3z=0,\;x+y-z=1$

> **Why:** A system is homogeneous when all the constants on the right-hand sides are zero. In each other system at least one constant is non-zero, so it is non-homogeneous.
>

**u02-m043.** The system $x+2y+z=0$, $2x+y+3z=0$, $x-y+kz=0$ has non-trivial solutions for $k$ equal to

- A. $0$
- B. $1$
- C. $2$ **← correct**
- D. $3$

> **Why:** A homogeneous system has a non-trivial solution only if $|A|=0$. Expanding along the first row,  and $-3k+6=0$ gives $k=2$.
>

**u02-m044.** A non-homogeneous system of three equations in three unknowns has $\operatorname{Rank}A=\operatorname{Rank}A_b=2$. The system

- A. has no solution
- B. has a unique solution
- C. has exactly two solutions
- D. has infinitely many solutions **← correct**

> **Why:** The ranks are equal, so the system is consistent. Since the common rank $2$ is less than the number of unknowns $3$, one unknown is free and there are infinitely many solutions.
>
> **Common trap:** A unique solution needs the common rank to equal the number of unknowns, here $3$.
>

**u02-m045.** In the system $x+y+z=6$, $2x-y+z=3$, $x+2y-z=2$, Cramer's rule gives the value of $z$ as

- A. $\dfrac13$
- B. $3$ **← correct**
- C. $7$
- D. $21$

> **Why:** Here $|A|=\begin{vmatrix}1&1&1\\2&-1&1\\1&2&-1\end{vmatrix}=7$. Replace the third column by the constants: 
>
> **Common trap:** $21$ is $D_z$ itself, without dividing by $|A|$; $\dfrac13$ divides the other way round.
>

**u02-m046.** The augmented matrix of a system in $x,y,z$ is reduced by row operations to $\left[\begin{array}{ccc|c}1&2&-1&3\\0&1&2&5\\0&0&1&2\end{array}\right]$. The value of $x$ is

- A. $-1$
- B. $1$
- C. $3$ **← correct**
- D. $7$

> **Why:** 
>
> **Common trap:** $-1$ comes from a wrong value $y=3$ (forgetting the factor $2$ of $z$); $1$ drops the term $-z$.
>

**u02-m047.** If a system of linear equations is written as $AX=B$ with $|A|\neq0$, the matrix inversion method gives the solution as

- A. $X=A^{-1}B$ **← correct**
- B. $X=BA^{-1}$
- C. $X=\operatorname{adj}(A)\,B$
- D. $X=B\,\dfrac1A$

> **Why:** Multiplying $AX=B$ on the left by $A^{-1}$ gives $A^{-1}AX=A^{-1}B$, so $X=A^{-1}B$. The order matters: $A^{-1}$ stands on the left of $B$.
>
> **Common trap:** $\operatorname{adj}(A)\,B$ omits the factor $\dfrac1{|A|}$ of the inverse.
>

**u02-m048.** In the book's cryptography method, the sender encodes a row matrix by post-multiplying it by a non-singular key matrix $A$. The receiver decodes the coded row by post-multiplying it by

- A. $A^{t}$
- B. $A^{-1}$ **← correct**
- C. $A$
- D. $\operatorname{adj}(A)$

> **Why:** Decoding undoes the encoding: $(XA)A^{-1}=X(AA^{-1})=XI=X$. This is why the key matrix must be non-singular, so that $A^{-1}$ exists.
>
> **Common trap:** The adjoint equals $|A|A^{-1}$, so it recovers the message only when $|A|=1$.
>

**u02-m049.** A message is encoded by post-multiplying each row matrix by $A=\begin{bmatrix}1&-1&1\\2&-1&0\\1&0&0\end{bmatrix}$. With the letters numbered as in the book (the letter A is $1$, B is $2$ and D is $4$), the word BAD is the row $[\,2\;\;1\;\;4\,]$. Its coded row is

- A. $[\,4\;\;-3\;\;2\,]$
- B. $[\,5\;\;3\;\;2\,]$
- C. $[\,8\;\;-3\;\;2\,]$ **← correct**
- D. $[\,8\;\;3\;\;2\,]$

> **Why:** Multiply the row by each column of the key: 
>
> **Common trap:** $[\,5\;\;3\;\;2\,]$ is the entries of $A$ times the column $(2,1,4)^t$, which is pre-multiplication, not the method of the book.
>

**u02-m050.** The line $x+2y-6=0$ is moved $3$ units up by the transformation $\begin{bmatrix}x'\\y'\end{bmatrix}=\begin{bmatrix}x\\y\end{bmatrix}+\begin{bmatrix}0\\3\end{bmatrix}$. The equation of the new line is

- A. $x+2y=0$
- B. $x+2y-9=0$
- C. $x+2y-3=0$
- D. $x+2y-12=0$ **← correct**

> **Why:** From $y'=y+3$ we get $x=x'$ and $y=y'-3$. Substituting in the original line: 
>
> **Common trap:** $x+2y=0$ comes from using $y=y'+3$, which moves the line down instead of up.
>

**x2:review-2-q1-i.** If order of $A$ is $m\times n$ and order of $B$ is $n\times p$ then order of $AB$ is:

- A. $n\times p$
- B. $m\times p$ **← correct**
- C. $p\times m$
- D. $n\times n$

> **Why:** $AB$ is defined because the number of columns of $A$ ($n$) equals the number of rows of $B$ ($n$). The product has the rows of $A$ and the columns of $B$: order $m\times p$ (section 2.2.4). Option A, $n\times p$, is the order of $B$ itself; the shared $n$ disappears in the product.
>

**x2:review-2-q1-ii.** If $A$ is a row matrix of order $1\times n$ then order of $A^tA$ is:

- A. $1\times n$
- B. $n\times1$
- C. $1\times1$
- D. $n\times n$ **← correct**

> **Why:** $A^t$ has order $n\times1$ (rows and columns interchanged). So $A^tA$ is $(n\times1)(1\times n)$: the inner orders $1$ and $1$ match and the product has order $n\times n$. $AA^t$ would be $(1\times n)(n\times1)=1\times1$, option C; the order of the factors matters.
>

**x2:review-2-q1-iii.** For an element $a_{ij}$ of a square matrix $A$:

- A. $a_{ij}=(-1)^{i+j}A_{ij}$
- B. $a_{ij}=(-1)^{i+j}M_{ij}$
- C. $\dfrac{A_{ij}}{M_{ij}}=(-1)^{i+j}$ **← correct**
- D. $a_{ij}=M_{ij}$

> **Why:** The cofactor of $a_{ij}$ is defined by $A_{ij}=(-1)^{i+j}M_{ij}$ (section 2.3.4), where $M_{ij}$ is the minor. Dividing both sides by $M_{ij}$ gives $\dfrac{A_{ij}}{M_{ij}}=(-1)^{i+j}$, option C. Options A, B and D connect the element $a_{ij}$ itself to its cofactor or minor. The element is not equal to either; the cofactor and minor are determinants built from the other elements.
>

**x2:review-2-q1-iv.** If $A$ is any matrix then $A$ and $A^t$ are always conformable for:

- A. Addition
- B. multiplication **← correct**
- C. subtraction
- D. all of these

> **Why:** If $A$ is $m\times n$ then $A^t$ is $n\times m$. Multiplication $AA^t$ needs columns of $A$ ($n$) equal to rows of $A^t$ ($n$): always true, giving an $m\times m$ matrix. Addition and subtraction need the same order, $m\times n=n\times m$, which holds only for a square matrix. So (a), (c) and (d) are not true for every matrix.
>

**x2:review-2-q1-v.** If $A$ is a square matrix of order $3\times3$ and $|A|=3$ then value of $|\operatorname{adj}A|$ is:

- A. $3$
- B. $\dfrac13$
- C. $9$ **← correct**
- D. $6$

> **Why:** From $A^{-1}=\dfrac{1}{|A|}\operatorname{adj}A$ we get $\operatorname{adj}A=|A|\,A^{-1}$. Taking determinants of a $3\times3$ matrix, a scalar $k$ in front of the matrix comes out as $k^3$ (Property 4 applied to each of the three rows), and $|A^{-1}|=\dfrac{1}{|A|}$.  $|\operatorname{adj}A|\neq|A|$ and it is not $|A|^{-1}$ either; for a $3\times3$ matrix it is the square of $|A|$.
>

**x2:review-2-q1-vi.** For the square matrix $A$ of order $3\times3$ with $|A|=9$; $A_{21}=2$; $A_{22}=3$; $A_{23}=-1$; $a_{21}=1$; $a_{23}=2$, the value of $a_{22}$ is:

- A. $2$
- B. $3$ **← correct**
- C. $9$
- D. $-1$

> **Why:** Expand $|A|$ along row 2: $|A|=a_{21}A_{21}+a_{22}A_{22}+a_{23}A_{23}$ (section 2.3.5). 
>

**x2:review-2-q1-vii.** System of homogeneous linear equations has non-trivial solution if:

- A. $|A|>0$
- B. $|A|<0$
- C. $|A|=0$ **← correct**
- D. $|A|\neq0$

> **Why:** A homogeneous system $AX=O$ always has the trivial solution $X=O$. If $|A|\neq0$ then $A^{-1}$ exists and $X=A^{-1}O=O$ is the only solution. A non-trivial solution is possible only when $|A|=0$ (section 2.6.2). The sign of $|A|$ does not matter; only whether it is zero. Option D is exactly the condition for having *only* the trivial solution.
>

**x2:review-2-q1-viii.** For non-homogeneous system of equations; the system is inconsistent if:

- A. $\operatorname{Rank}A=\operatorname{Rank}A_b$
- B. $\operatorname{Rank}A\neq\operatorname{Rank}A_b$ **← correct**
- C. $\operatorname{Rank}A<$ no. of variables
- D. $\operatorname{Rank}A_b>$ no. of variables

> **Why:** By the consistency criterion (section 2.6.6) a system is consistent if $\operatorname{Rank}A=\operatorname{Rank}A_b$ and inconsistent if $\operatorname{Rank}A\neq\operatorname{Rank}A_b$. Option A is the condition for consistency. Option C, $\operatorname{Rank}A<$ number of variables, does not decide inconsistency: it holds for infinitely many solutions as well. Option D cannot even happen for three equations in three unknowns, because a matrix with three rows has rank at most $3$.
>

**x2:review-2-q1-ix.** For a system of non-homogeneous equations with three variables system will have unique solution if:

- A. $\operatorname{Rank}A<3$
- B. $\operatorname{Rank}A_b<3$
- C. $\operatorname{Rank}A=\operatorname{Rank}A_b=3$ **← correct**
- D. $\operatorname{Rank}A=\operatorname{Rank}A_b<3$

> **Why:** Unique solution: $\operatorname{Rank}A=\operatorname{Rank}A_b=$ number of unknowns $=3$ (section 2.6.6, Key Fact in Example 33). Option D, equal ranks that are less than $3$, gives infinitely many solutions.
>

**x2:review-2-q1-x.** A system of non-homogeneous equation having infinite many solutions can be solved by using:

- A. Inversion method
- B. Cramer's rule
- C. Gauss-Jordan method **← correct**
- D. all of these

> **Why:** Infinitely many solutions occur only when $\operatorname{Rank}A=\operatorname{Rank}A_b<$ number of unknowns; for a square system this means $|A|=0$. The inversion method and Cramer's rule need $A^{-1}$ or $|A|\neq0$ (the book's Remember box in section 2.6.8), so they cannot be used. Row reduction (Gauss elimination or Gauss-Jordan) works for every system, as in Example 34. Option D is tempting but wrong: two of the three methods need a non-singular matrix.
>

**x2:pp-26-B-mcq8.** Rank of matrix $A=\begin{bmatrix}1&2&-1\\0&1&7\\0&0&0\end{bmatrix}$ is:

- A. 1
- B. 2 **← correct**
- C. 3
- D. 4

> **Why:** The matrix is already in echelon form: the leading entry of row 1 is $1$, the leading entry of row 2 is $1$ and lies to the right of it, and the zero row is at the bottom. The rank is the number of non-zero rows, which is $2$. Option C counts all three rows, including the zero row. Option D is impossible, since a $3\times3$ matrix cannot have rank above $3$. Option A would need two rows to vanish.
>

**x2:pp-26-B-mcq9.** A consistent system MUST have at least:

- A. At least one solution **← correct**
- B. Infinite solutions
- C. No solution
- D. Maximum two solutions

> **Why:** A system of linear equations is **consistent** if it has at least one solution. When $\operatorname{Rank}A=\operatorname{Rank}A_b$, the solution is either unique (rank equals the number of unknowns) or there are infinitely many (rank less than the number of unknowns). Option B is wrong because a consistent system may have exactly one solution. Option C describes an inconsistent system. Option D cannot happen: a linear system never has exactly two solutions.
>

**x2:pp-26-D-mcq3.** Rank of identity matrix is:

- A. Less than its order
- B. Equal to its order **← correct**
- C. Greater than its order
- D. Undefined

> **Why:** The identity matrix $I_n$ is already in reduced echelon form: every row has a leading $1$, and there is no zero row. So it has $n$ non-zero rows and $\operatorname{Rank}I_n=n$, its order. Rank can never exceed the number of rows, so option C is impossible. Option A would need a zero row, and the rank of any matrix is defined, so D is wrong too.
>

**x2:pp-26-D-mcq4.** A system is inconsistent if it has:

- A. No solution **← correct**
- B. Unique solution
- C. Infinite solutions
- D. Repeated solutions

> **Why:** By definition a system of linear equations with **no solution at all** is inconsistent; in terms of rank, $\operatorname{Rank}A\neq\operatorname{Rank}A_b$. A unique solution (B) and infinitely many solutions (C) both make the system consistent, since at least one solution exists. "Repeated solutions" (D) is not a category for linear systems.
>

**x2:pp-25-B-mcq3.** A system of linear equations is said to be inconsistent if it has:

- A. No solution **← correct**
- B. At least one solution
- C. Infinitely many solutions
- D. Exactly two solutions

> **Why:** An **inconsistent** system has no solution at all ($\operatorname{Rank}A\neq\operatorname{Rank}A_b$). A system with at least one solution (B), including infinitely many (C), is **consistent**. Option D cannot occur: a linear system has no solution, one solution or infinitely many, never exactly two.
>

**x2:pp-25-B-mcq4.** If $A$ is a $3\times 3$ matrix, then $|3A|$ results

- A. $3|A|$
- B. $6|A|$
- C. $9|A|$
- D. $27|A|$ **← correct**

> **Why:** Multiplying a matrix by $3$ multiplies **every** row by $3$. Taking the common factor $3$ out of each of the three rows, one at a time, gives $|3A|=3\cdot3\cdot3\,|A|=3^3|A|=27|A|$. In general $|kA|=k^n|A|$ for an $n\times n$ matrix. Option A multiplies only one row by $3$. Option C is $3^2$, which is the factor for a $2\times2$ matrix, and B has no basis.
>

**x2:pp-25-D-mcq4.** If $\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=5$, then $\begin{vmatrix}2a&2b&2c\\3d&3e&3f\\g&h&i\end{vmatrix}=$

- A. 6
- B. 10
- C. 15
- D. 30 **← correct**

> **Why:** Take the common factor $2$ out of row 1 and the common factor $3$ out of row 2. Each factor multiplies the determinant: the new determinant is $2\cdot3\cdot\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=6\cdot5=30$. Option B is $2\cdot5$ (row 1 only) and option C is $3\cdot5$ (row 2 only). Option A forgets to multiply by the original value $5$.
>


### Scenario set: 

**u02-s01-q1.** The sender encodes the word CAT, which is the row $[\,3\;\;1\;\;20\,]$. The coded row is

- A. $[\,7\;\;24\;\;20\,]$ **← correct**
- B. $[\,7\;\;4\;\;21\,]$
- C. $[\,6\;\;24\;\;20\,]$
- D. $[\,7\;\;4\;\;20\,]$

> **Why:** Post-multiply the row by $K$ (row times each column of $K$): 
>

**u02-s01-q2.** The receiver can decode only if $K$ has an inverse. The value of $|K|$ is

- A. $0$
- B. $1$ **← correct**
- C. $2$
- D. $3$

> **Why:** Expand along the third column, which has two zeros:  Since $|K|\neq0$, the matrix is non-singular and $K^{-1}$ exists.
>

**u02-s01-q3.** The element in the third row and second column of $K^{-1}$ is

- A. $-2$ **← correct**
- B. $0$
- C. $1$
- D. $2$

> **Why:** The element in row $3$, column $2$ of $\operatorname{adj}(K)$ is the cofactor $A_{23}$ (the adjoint is the transpose of the cofactor matrix). Delete row $2$ and column $3$:  Since $|K|=1$, $K^{-1}=\operatorname{adj}(K)$, so the required element is $-2$.
>

**u02-s01-q4.** Another sender chooses the key $\begin{bmatrix}1&2&0\\2&4&0\\0&0&1\end{bmatrix}$. The receiver

- A. can decode it by post-multiplying by the transpose of the key
- B. cannot decode the message, because the key is singular and has no inverse **← correct**
- C. can decode it by post-multiplying by the key itself
- D. can decode it by post-multiplying by the matrix of cofactors of the key

> **Why:** The determinant of this key is $1(4-0)-2(2-0)+0=0$, so the key is singular and its inverse does not exist. Without $K^{-1}$ the coded rows cannot be undone, which is why the book requires a non-singular key.
>


### Scenario set: 

**u02-s02-q1.** The coefficient matrix $A$ of the system is

- A. $\begin{bmatrix}2&1&1\\1&3&1\\1&2&4\end{bmatrix}$
- B. $\begin{bmatrix}1&2&1\\3&1&2\\1&1&4\end{bmatrix}$
- C. $\begin{bmatrix}2&1&1\\1&3&2\\1&1&4\end{bmatrix}$ **← correct**
- D. $\begin{bmatrix}8&1&1\\11&3&2\\15&1&4\end{bmatrix}$

> **Why:** The rows of $A$ hold the coefficients of $x,y,z$ in the three equations, in order: 
>

**u02-s02-q2.** The value of $|A|$ is

- A. $-16$
- B. $8$
- C. $16$ **← correct**
- D. $20$

> **Why:** Expand along the first row: 
>

**u02-s02-q3.** By Cramer's rule, the strength $x$ is

- A. $\dfrac12$
- B. $2$ **← correct**
- C. $16$
- D. $32$

> **Why:** Replace the first column of $A$ by the constants:  
>

**u02-s02-q4.** Suppose the third station fails and just repeats the first equation, so the third equation becomes $2x+y+z=8$. The new system

- A. has a unique solution
- B. has no solution
- C. has exactly two solutions
- D. has infinitely many solutions **← correct**

> **Why:** The third equation is now the same as the first, so only two equations are independent: $\operatorname{Rank}A=\operatorname{Rank}A_b=2$, which is less than the three unknowns. The system is consistent with infinitely many solutions, and $|A|=0$ so Cramer's rule cannot be used.
>


### Scenario set: 

**u02-s03-q1.** The order of the matrix $SP$, which gives the first-week income of the two shops, is

- A. $2\times1$ **← correct**
- B. $3\times1$
- C. $1\times2$
- D. $2\times3$

> **Why:** $S$ is $2\times3$ and $P$ is $3\times1$. The inner numbers agree, so $SP$ is defined and has order $2\times1$ (one income for each shop).
>

**u02-s03-q2.** The first-week income of the Rawalpindi shop, in rupees, is

- A. $85$
- B. $5800$
- C. $9700$ **← correct**
- D. $15500$

> **Why:** The Rawalpindi shop is the second row of $S$; multiply it by $P$: 
>

**u02-s03-q3.** The number of school bags sold by the Rawalpindi shop in the two weeks together is the $(2,3)$ element of $S+T$. It is

- A. $10$
- B. $20$
- C. $30$ **← correct**
- D. $200$

> **Why:** Matrices of the same order are added element by element: 
>

**u02-s03-q4.** Which expression equals $(SP)^{t}$?

- A. $S^{t}P^{t}$
- B. $P^{t}S^{t}$ **← correct**
- C. $SP^{t}$
- D. $P\,S$

> **Why:** The transpose of a product reverses the order of the factors, so $(SP)^{t}=P^{t}S^{t}$. This is $(1\times3)(3\times2)$ of order $1\times2$. $S^{t}P^{t}$ would be $(3\times2)(1\times3)$, which is not defined.
>


### Scenario set: 

**u02-s04-q1.** The rank of the coefficient matrix $A=\begin{bmatrix}1&1&1\\1&2&3\\2&3&4\end{bmatrix}$ is

- A. $0$
- B. $1$
- C. $2$ **← correct**
- D. $3$

> **Why:** 
>

**u02-s04-q2.** For the batch requirements shown, the system

- A. is inconsistent
- B. is consistent and has a unique solution
- C. is consistent and has infinitely many solutions **← correct**
- D. has only the trivial solution

> **Why:** The augmented matrix reduces to  so $\operatorname{Rank}A=\operatorname{Rank}A_b=2<3$. The system is consistent with infinitely many solutions (the third row is the sum of the first two, in the left side and in the constants: $6+14=20$).
>

**u02-s04-q3.** If the batch is to contain exactly $3$ kg of feed F3, the weight $x$ of feed F1 in kg is

- A. $-2$
- B. $1$ **← correct**
- C. $2$
- D. $5$

> **Why:** From the reduced rows: $y+2z=8$ and $x+y+z=6$. With $z=3$: 
>

**u02-s04-q4.** The farm manager changes the required fat total from $20$ to $21$ and keeps everything else. The system is now

- A. consistent, because $\operatorname{Rank}A=\operatorname{Rank}A_b=2$
- B. consistent, because $\operatorname{Rank}A=\operatorname{Rank}A_b=3$
- C. inconsistent, because $\operatorname{Rank}A=\operatorname{Rank}A_b=2$
- D. inconsistent, because $\operatorname{Rank}A=2$ but $\operatorname{Rank}A_b=3$ **← correct**

> **Why:** The same row operations now give the last row $[\,0\;\;0\;\;0\;|\;1\,]$ since $21-6-14=1$. This row means $0=1$, which is impossible. So  and the system has no solution.
>


## Unit 3 — Vectors in space

**u03-m001.** Which one of the following is a scalar quantity?

- A. Weight
- B. Displacement
- C. Acceleration
- D. Volume **← correct**

> **Why:** A scalar is specified by its magnitude only. Mass, time, distance and volume are scalars, whereas weight, displacement, velocity and acceleration need a direction as well.
>
> **Common trap:** Weight is a vector (a force towards the Earth), although it is often confused with mass.
>

**u03-m002.** Two non-zero vectors $\vec a$ and $\vec b$ are antiparallel when $\vec b=\lambda\vec a$ with

- A. $\lambda>1$
- B. $0<\lambda<1$
- C. $\lambda<0$ **← correct**
- D. $\lambda=0$

> **Why:** In $\vec b=\lambda\vec a$ a positive $\lambda$ keeps the direction, so only a negative $\lambda$ reverses it and makes the vectors antiparallel.
>
> **Common trap:** $\lambda=0$ gives the zero vector, which has no direction, so it cannot be antiparallel to anything.
>

**u03-m003.** The unit vector in the direction of $2\hat i+3\hat j+6\hat k$ is

- A. $\frac17(2\hat i+3\hat j+6\hat k)$ **← correct**
- B. $\frac1{49}(2\hat i+3\hat j+6\hat k)$
- C. $\frac1{11}(2\hat i+3\hat j+6\hat k)$
- D. $\frac1{5}(2\hat i+3\hat j+6\hat k)$

> **Why:** A unit vector is the vector divided by its magnitude. 
>
> **Common trap:** Dividing by $|\vec a|^2=49$ (forgetting the square root) or by the sum of the components $11$ does not give a vector of length $1$.
>

**u03-m004.** In the triangle $ABC$, $\overrightarrow{AB}=\vec a$ and $\overrightarrow{BC}=\vec b$. Then $\overrightarrow{AC}$ equals

- A. $\vec a-\vec b$
- B. $\vec a+\vec b$ **← correct**
- C. $\vec b-\vec a$
- D. $-(\vec a+\vec b)$

> **Why:** By the head to tail rule (triangle law), the vector from the tail of the first to the head of the second is the sum: 
>
> **Common trap:** $\vec a-\vec b$ and $\vec b-\vec a$ join the heads of the two vectors, not the tail of the first to the head of the second.
>

**u03-m005.** By the polygon law, the sum $\overrightarrow{PQ}+\overrightarrow{QR}+\overrightarrow{RS}+\overrightarrow{ST}$ is the vector

- A. $\overrightarrow{PT}$ **← correct**
- B. $\overrightarrow{TP}$
- C. $\overrightarrow{PS}$
- D. $\overrightarrow{QT}$

> **Why:** Join the vectors head to tail. The sum is the vector from the tail of the first to the head of the last: 
>
> **Common trap:** $\overrightarrow{TP}$ points the opposite way, from the head of the last vector back to the tail of the first.
>

**u03-m006.** $ABCD$ is a parallelogram with $\overrightarrow{AB}=\vec a$ and $\overrightarrow{AD}=\vec b$. The diagonal vector $\overrightarrow{BD}$ is

- A. $\vec a+\vec b$
- B. $\vec a-\vec b$
- C. $\vec b-\vec a$ **← correct**
- D. $-\vec a-\vec b$

> **Why:** Go from $B$ to $A$ and then from $A$ to $D$: 
>
> **Common trap:** $\vec a+\vec b$ is the other diagonal, $\overrightarrow{AC}$, which starts at the same vertex $A$.
>

**u03-m007.** If $\vec a=2\hat i-\hat j+4\hat k$ and $\vec b=\hat i+3\hat j-2\hat k$, then $2\vec a-3\vec b$ is

- A. $\hat i-11\hat j+14\hat k$ **← correct**
- B. $7\hat i+7\hat j+2\hat k$
- C. $4\hat i-9\hat j+16\hat k$
- D. $-\hat i+11\hat j-14\hat k$

> **Why:** Multiply each vector by its scalar and subtract matching components. 
>
> **Common trap:** Using $2\vec a+3\vec b$ (a sign slip on the second vector) or swapping the multipliers $2$ and $3$.
>

**u03-m008.** The position vectors of $A$ and $B$ are $\vec a$ and $\vec b$. The position vector of the midpoint of $AB$ is

- A. $\dfrac{\vec a+\vec b}{2}$ **← correct**
- B. $\dfrac{\vec a-\vec b}{2}$
- C. $\vec a+\vec b$
- D. $\dfrac{\vec b-\vec a}{2}$

> **Why:** Put $m=n$ in the internal division formula: 
>
> **Common trap:** $\dfrac{\vec b-\vec a}{2}$ is half of $\overrightarrow{AB}$, a vector, not the position vector of the midpoint.
>

**u03-m009.** A point $P$ divides the segment $AB$ internally in the ratio $m:n$, where $A$ and $B$ have position vectors $\vec a$ and $\vec b$. The position vector of $P$ is

- A. $\dfrac{m\vec b+n\vec a}{m+n}$ **← correct**
- B. $\dfrac{m\vec a+n\vec b}{m+n}$
- C. $\dfrac{m\vec b-n\vec a}{m-n}$
- D. $\dfrac{n\vec a-m\vec b}{n-m}$

> **Why:** With $|\overrightarrow{AP}|:|\overrightarrow{PB}|=m:n$, the vector $\vec b$ carries the weight $m$ and $\vec a$ carries $n$, so the point lies nearer to the end with the larger weight. 
>
> **Common trap:** $\dfrac{n\vec a-m\vec b}{n-m}$ is the formula for external division.
>

**u03-m010.** The points $A$ and $B$ have position vectors $2\hat i-\hat j+3\hat k$ and $7\hat i+4\hat j-2\hat k$. The point $P$ divides $AB$ internally in the ratio $2:3$. The position vector of $P$ is

- A. $5\hat i+2\hat j$
- B. $-8\hat i-11\hat j+13\hat k$
- C. $\frac{9}{2}\hat i+\frac{3}{2}\hat j+\frac{1}{2}\hat k$
- D. $4\hat i+\hat j+\hat k$ **← correct**

> **Why:** Use $m=2$, $n=3$ in $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$. 
>
> **Common trap:** Putting the weights the other way round ($3\vec b+2\vec a$) divides $AB$ in the ratio $3:2$ and gives $5\hat i+2\hat j$.
>

**u03-m011.** The points $A(1,0,2)$ and $B(2,3,-1)$ are given. The point $P$ divides $AB$ externally in the ratio $3:2$. The coordinates of $P$ are

- A. $(4,9,-7)$ **← correct**
- B. $(\frac{8}{5},\frac{9}{5},\frac{1}{5})$
- C. $(1,6,-8)$
- D. $(-4,-9,7)$

> **Why:** For external division, $\vec r=\dfrac{n\vec a-m\vec b}{n-m}$ with $m=3$, $n=2$. 
>
> **Common trap:** Forgetting to divide by $n-m=-1$ gives $(-4,-9,7)$, the numerator only.
>

**u03-m012.** The line segment joining the midpoints of two sides of a triangle is

- A. parallel to the third side and equal to it in length
- B. perpendicular to the third side and half its length
- C. parallel to the third side and half its length **← correct**
- D. perpendicular to the third side and equal to it in length

> **Why:** If $M_1,M_2$ are the midpoints of $CA$ and $BC$, then 
>

**u03-m013.** Three vertices of a parallelogram $ABCD$ are $A(2,1,0)$, $B(4,3,1)$ and $C(7,5,4)$. The fourth vertex $D$ is

- A. $(9,7,5)$
- B. $(-1,-1,-3)$
- C. $(5,3,3)$ **← correct**
- D. $(13,9,5)$

> **Why:** The diagonals of a parallelogram bisect each other, so $\vec a+\vec c=\vec b+\vec d$. 
>
> **Common trap:** $\vec b+\vec c-\vec a$ would be the vertex opposite to $A$, but in $ABCD$ the vertex opposite to $B$ is $D$.
>

**u03-m014.** In a trapezium $ABCD$, $AB\parallel DC$ with $|AB|=10\,\mathrm{cm}$ and $|DC|=6\,\mathrm{cm}$. The line joining the midpoints of the non-parallel sides has length

- A. $2\,\mathrm{cm}$
- B. $3\,\mathrm{cm}$
- C. $8\,\mathrm{cm}$ **← correct**
- D. $16\,\mathrm{cm}$

> **Why:** The joining line is parallel to the parallel sides and half their sum: 
>
> **Common trap:** $16\,\mathrm{cm}$ is the sum itself; the half is forgotten.
>

**u03-m015.** The set of all points of three-dimensional space, $\{(x,y,z):x,y,z\in\mathbb R\}$, is denoted by

- A. $\mathbb R$
- B. $\mathbb R^3$ **← correct**
- C. $\mathbb R^2$
- D. $\mathbb R^4$

> **Why:** The rectangular (Cartesian) coordinate system of space has three axes and is written $\mathbb R\times\mathbb R\times\mathbb R=\mathbb R^3$.
>

**u03-m016.** The magnitude of the vector $4\hat i-4\hat j+7\hat k$ is

- A. $7$
- B. $9$ **← correct**
- C. $15$
- D. $81$

> **Why:** Use $|\vec r|=\sqrt{x^2+y^2+z^2}$. 
>
> **Common trap:** $81$ is the value under the root; adding the components $4-4+7=7$ or their absolute values $15$ are not the length.
>

**u03-m017.** The vectors $2\hat i-3\hat j+\lambda\hat k$ and $-4\hat i+6\hat j-10\hat k$ are parallel. The value of $\lambda$ is

- A. $-5$
- B. $-2$
- C. $5$ **← correct**
- D. $20$

> **Why:** Parallel vectors have corresponding components in the same ratio: 
>
> **Common trap:** $-5$ comes from taking the ratio as $+\frac12$ instead of $-\frac12$.
>

**u03-m018.** The points $P(1,-2,3)$ and $Q(4,0,-1)$ are given. The vector $\overrightarrow{PQ}$ is

- A. $-3\hat i-2\hat j+4\hat k$
- B. $3\hat i+2\hat j-4\hat k$ **← correct**
- C. $5\hat i-2\hat j+2\hat k$
- D. $3\hat i-2\hat j-4\hat k$

> **Why:** Subtract the position vector of the tail from that of the head. 
>
> **Common trap:** $\overrightarrow{QP}=-3\hat i-2\hat j+4\hat k$ is the reverse vector, obtained by subtracting the wrong way.
>

**u03-m019.** If $\vec a=\hat i-2\hat j+2\hat k$, then $|-4\vec a|$ equals

- A. $-12$
- B. $3$
- C. $12$ **← correct**
- D. $36$

> **Why:** $|\vec a|=\sqrt{1+4+4}=3$ and $|\lambda\vec a|=|\lambda||\vec a|$. 
>
> **Common trap:** A magnitude cannot be negative: $-12$ ignores the modulus of the scalar.
>

**u03-m020.** The identity element for vector addition in space is

- A. $\hat i+\hat j+\hat k$
- B. $\vec 0=0\hat i+0\hat j+0\hat k$ **← correct**
- C. $-\vec r$
- D. $1$

> **Why:** For every vector $\vec r$, $\vec r+\vec 0=\vec 0+\vec r=\vec r$, so the null vector is the identity. The vector $-\vec r$ is the inverse of $\vec r$, not the identity.
>

**u03-m021.** The statement $(\vec r_1+\vec r_2)+\vec r_3=\vec r_1+(\vec r_2+\vec r_3)$ expresses the

- A. associative law of vector addition **← correct**
- B. commutative law of vector addition
- C. existence of the additive identity
- D. existence of the additive inverse

> **Why:** Only the grouping of the vectors changes while their order stays the same, which is the associative law. It follows from the associative law of addition of real numbers applied to each component.
>

**u03-m022.** The distance between the points $P(2,-1,3)$ and $Q(6,2,15)$ is

- A. $5$
- B. $13$ **← correct**
- C. $19$
- D. $169$

> **Why:** Use the distance formula. 
>
> **Common trap:** Leaving out the $z$-difference gives $5$; adding the differences $4+3+12$ gives $19$.
>

**u03-m023.** For the points $P$ and $Q$ with position vectors $\overrightarrow{OP}$ and $\overrightarrow{OQ}$, the distance $PQ$ equals

- A. $|\overrightarrow{OQ}-\overrightarrow{OP}|$ **← correct**
- B. $|\overrightarrow{OQ}+\overrightarrow{OP}|$
- C. $|\overrightarrow{OQ}|-|\overrightarrow{OP}|$
- D. $|\overrightarrow{OQ}|+|\overrightarrow{OP}|$

> **Why:** The distance is the length of the vector $\overrightarrow{PQ}=\overrightarrow{OQ}-\overrightarrow{OP}$.
>
> **Common trap:** $|\overrightarrow{OQ}|-|\overrightarrow{OP}|$ only compares the distances of the two points from the origin.
>

**u03-m024.** The dot product of two vectors is

- A. a vector perpendicular to both
- B. a scalar quantity **← correct**
- C. a vector along the bigger vector
- D. a unit vector

> **Why:** $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta$ is a number, which is why it is also called the scalar product. The cross product is the one that gives a vector.
>

**u03-m025.** If $\alpha,\beta,\gamma$ are the direction angles of a vector, then $\cos^2\alpha+\cos^2\beta+\cos^2\gamma$ equals

- A. $0$
- B. $1$ **← correct**
- C. $2$
- D. $3$

> **Why:** The squares of the direction cosines $l=\dfrac{x}{|\vec r|}$, $m=\dfrac{y}{|\vec r|}$, $n=\dfrac{z}{|\vec r|}$ add up to 
>
> **Common trap:** The sum of the squares of the sines, $\sin^2\alpha+\sin^2\beta+\sin^2\gamma$, is $2$, not $1$.
>

**u03-m026.** The vectors $\lambda\hat i+2\hat j-\hat k$ and $2\hat i+5\hat j+4\hat k$ are perpendicular. The value of $\lambda$ is

- A. $-7$
- B. $-3$ **← correct**
- C. $3$
- D. $7$

> **Why:** Perpendicular vectors have zero dot product. 
>
> **Common trap:** Taking $(-1)(4)$ as $+4$ gives $2\lambda+14=0$, that is $\lambda=-7$.
>

**u03-m027.** Two vectors have magnitudes $3$ and $4$ and their dot product is $6$. The angle between them is

- A. $30^\circ$
- B. $60^\circ$ **← correct**
- C. $90^\circ$
- D. $120^\circ$

> **Why:** From the definition of the dot product, 
>
> **Common trap:** $30^\circ$ is the angle whose sine, not cosine, is $\frac12$.
>

**u03-m028.** The angle between the vectors $\hat i+2\hat j+2\hat k$ and $4\hat i+3\hat k$ is closest to

- A. $41.8^\circ$
- B. $48.2^\circ$ **← correct**
- C. $82.3^\circ$
- D. $131.8^\circ$

> **Why:** Use $\cos\theta=\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$. 
>
> **Common trap:** $41.8^\circ=90^\circ-48.2^\circ$ comes from mixing sine and cosine; $131.8^\circ$ comes from a sign error.
>

**u03-m029.** A vector makes angles of $60^\circ$ with the $x$-axis and $45^\circ$ with the $y$-axis, and an acute angle $\gamma$ with the $z$-axis. Then $\gamma$ equals

- A. $30^\circ$
- B. $45^\circ$
- C. $60^\circ$ **← correct**
- D. $90^\circ$

> **Why:** The squares of the direction cosines add up to $1$. 
>
> **Common trap:** $90^\circ$ would need $\cos^2\gamma=0$, which is not the case.
>

**u03-m030.** The direction cosines of the vector $2\hat i-3\hat j+6\hat k$ are

- A. $\dfrac27,\,\dfrac37,\,\dfrac67$
- B. $\dfrac2{11},\,-\dfrac3{11},\,\dfrac6{11}$
- C. $\dfrac2{49},\,-\dfrac3{49},\,\dfrac6{49}$
- D. $\dfrac27,\,-\dfrac37,\,\dfrac67$ **← correct**

> **Why:** Divide each component by $|\vec r|=\sqrt{4+9+36}=7$. 
>
> **Common trap:** Direction cosines keep the signs of the components, so $-\dfrac37$ cannot become $\dfrac37$.
>

**u03-m031.** The projection of $\vec b=4\hat i+3\hat j+\hat k$ along $\vec a=2\hat i+\hat j-2\hat k$ is

- A. $1$
- B. $\dfrac{9}{\sqrt{26}}$
- C. $3$ **← correct**
- D. $9$

> **Why:** Projection of $\vec b$ along $\vec a$ is $\dfrac{\vec a\cdot\vec b}{|\vec a|}$. 
>
> **Common trap:** $\dfrac{9}{\sqrt{26}}$ is the projection of $\vec a$ along $\vec b$ (dividing by $|\vec b|$); $9$ is the dot product left undivided.
>

**u03-m032.** The work done by a constant force on a body is negative when the angle between the force and the displacement is

- A. $0^\circ$
- B. $45^\circ$
- C. $90^\circ$
- D. $120^\circ$ **← correct**

> **Why:** Work is $W=|\vec F||\vec S|\cos\theta$. It is negative only when $\cos\theta<0$, that is, for an obtuse angle ($90^\circ<\theta\le180^\circ$).
>
> **Common trap:** At $90^\circ$ the work is zero, not negative.
>

**u03-m033.** A constant force $\vec F=3\hat i-2\hat j+5\hat k$ (in newtons) moves a body from $A(1,2,0)$ to $B(4,6,2)$ (coordinates in metres). The work done is

- A. $-11\,\mathrm{J}$
- B. $9\,\mathrm{J}$
- C. $11\,\mathrm{J}$ **← correct**
- D. $27\,\mathrm{J}$

> **Why:** The displacement is $\vec S=\overrightarrow{AB}=3\hat i+4\hat j+2\hat k$, and $W=\vec F\cdot\vec S$. 
>
> **Common trap:** Taking $\vec S=\overrightarrow{BA}$ reverses the sign of the work and gives $-11\,\mathrm{J}$.
>

**u03-m034.** If $\alpha,\beta,\gamma$ are the direction angles of a vector, then $\sin^2\alpha+\sin^2\beta+\sin^2\gamma$ equals

- A. $0$
- B. $1$
- C. $2$ **← correct**
- D. $3$

> **Why:** Replace each $\sin^2$ by $1-\cos^2$ and use $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$: 
>
> **Common trap:** $1$ is the sum of the squares of the cosines, not of the sines.
>

**u03-m035.** For two non-zero vectors $\vec a$ and $\vec b$, $\vec a\cdot\vec b=-|\vec a||\vec b|$. The vectors are

- A. in the same direction
- B. perpendicular to each other
- C. at an angle of $135^\circ$
- D. in opposite directions **← correct**

> **Why:** $\cos\theta=\dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}=-1$, so $\theta=180^\circ$: the vectors are antiparallel.
>
> **Common trap:** Same direction would give $+|\vec a||\vec b|$; perpendicular vectors give $0$.
>

**u03-m036.** The cross product $\vec a\times\vec b$ of two non-zero, non-parallel vectors is a vector which is

- A. lying in the plane containing $\vec a$ and $\vec b$
- B. along the bisector of the angle between $\vec a$ and $\vec b$
- C. parallel to the sum $\vec a+\vec b$
- D. perpendicular to the plane containing $\vec a$ and $\vec b$ **← correct**

> **Why:** By definition $\vec a\times\vec b=|\vec a||\vec b|\sin\theta\,\hat n$, where $\hat n$ is the unit vector normal to the plane of $\vec a$ and $\vec b$ (right-hand rule).
>

**u03-m037.** The cross product $\hat k\times\hat j$ equals

- A. $\hat i$
- B. $-\hat j$
- C. $\vec 0$
- D. $-\hat i$ **← correct**

> **Why:** Since $\hat j\times\hat k=\hat i$ and the cross product is anti-commutative, 
>
> **Common trap:** $\hat i$ is $\hat j\times\hat k$; reversing the order changes the sign.
>

**u03-m038.** If $\vec a=2\hat i-\hat j+3\hat k$ and $\vec b=\hat i+4\hat j-2\hat k$, then $\vec a\times\vec b$ is

- A. $10\hat i-7\hat j-9\hat k$
- B. $-10\hat i-7\hat j+9\hat k$
- C. $2\hat i-4\hat j-6\hat k$
- D. $-10\hat i+7\hat j+9\hat k$ **← correct**

> **Why:** Expand the determinant. 
>
> **Common trap:** $\vec b\times\vec a=10\hat i-7\hat j-9\hat k$ is the negative, from reversing the order; the sign of the $\hat j$ term is also easy to lose.
>

**u03-m039.** The vectors $\hat i-\hat j+2\hat k$ and $2\hat i+\hat j-\hat k$ are adjacent sides of a parallelogram. Its area, in square units, is

- A. $\dfrac{\sqrt{35}}{2}$
- B. $\sqrt{35}$ **← correct**
- C. $6$
- D. $35$

> **Why:** Area of the parallelogram is $|\vec a\times\vec b|$. 
>
> **Common trap:** $\dfrac{\sqrt{35}}{2}$ is the area of the triangle on the same two sides.
>

**u03-m040.** The area of the triangle with vertices $A(1,0,1)$, $B(2,2,3)$ and $C(4,1,0)$, in square units, is

- A. $\dfrac{\sqrt{90}}{4}$
- B. $\dfrac{3\sqrt{10}}{2}$ **← correct**
- C. $3\sqrt{10}$
- D. $45$

> **Why:** Take $\overrightarrow{AB}=\hat i+2\hat j+2\hat k$ and $\overrightarrow{AC}=3\hat i+\hat j-\hat k$. The area is $\frac12|\overrightarrow{AB}\times\overrightarrow{AC}|$. 
>
> **Common trap:** $3\sqrt{10}$ is the area of the parallelogram; the factor $\frac12$ is forgotten.
>

**u03-m041.** If $\vec a\times\vec b=\vec 0$ for two non-zero vectors $\vec a$ and $\vec b$, then the vectors are

- A. perpendicular to each other
- B. equal in magnitude
- C. unit vectors
- D. parallel or antiparallel **← correct**

> **Why:** $|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta=0$ with non-zero magnitudes gives $\sin\theta=0$, so $\theta=0^\circ$ or $180^\circ$.
>
> **Common trap:** Perpendicular vectors have a zero dot product, not a zero cross product.
>

**u03-m042.** For two vectors with $|\vec a|=4$, $|\vec b|=5$ and $|\vec a\times\vec b|=10$, the acute angle between them is

- A. $30^\circ$ **← correct**
- B. $45^\circ$
- C. $60^\circ$
- D. $90^\circ$

> **Why:** Use $\sin\theta=\dfrac{|\vec a\times\vec b|}{|\vec a||\vec b|}$. 
>
> **Common trap:** $60^\circ$ is the angle whose cosine is $\frac12$; the cross product involves the sine.
>

**u03-m043.** A force $\vec F=\hat i+2\hat j-2\hat k$ is applied at the point $(3,1,2)$. Its moment about the point $(1,1,1)$ is

- A. $2\hat i-5\hat j-4\hat k$
- B. $-6\hat i+8\hat j+5\hat k$
- C. $-2\hat i-5\hat j+4\hat k$
- D. $-2\hat i+5\hat j+4\hat k$ **← correct**

> **Why:** The moment is $\vec M=\vec r\times\vec F$, where $\vec r$ goes from the point of turning to the point of application: $\vec r=(3-1)\hat i+(1-1)\hat j+(2-1)\hat k=2\hat i+\hat k$. 
>
> **Common trap:** Using the position vector of the point of application, $3\hat i+\hat j+2\hat k$, instead of $\vec r$ measured from $(1,1,1)$ gives the moment about the origin.
>

**u03-m044.** A force of $20\,\mathrm{N}$ is applied to a door handle at a distance of $0.3\,\mathrm{m}$ from the hinge. The force makes an angle of $30^\circ$ with the line from the hinge to the handle. The magnitude of the moment about the hinge is

- A. $3\,\mathrm{N\,m}$ **← correct**
- B. $5.2\,\mathrm{N\,m}$
- C. $6\,\mathrm{N\,m}$
- D. $10\,\mathrm{N\,m}$

> **Why:** $|\vec M|=|\vec r||\vec F|\sin\theta$. 
>
> **Common trap:** Using $\cos30^\circ$ gives $5.2\,\mathrm{N\,m}$; leaving out the angle gives $6\,\mathrm{N\,m}$.
>

**u03-m045.** For any three vectors, $\vec a\cdot(\vec b\times\vec c)$ is equal to

- A. $(\vec a\cdot\vec b)\times\vec c$
- B. $\vec b\cdot(\vec a\times\vec c)$
- C. $\vec c\cdot(\vec b\times\vec a)$
- D. $(\vec a\times\vec b)\cdot\vec c$ **← correct**

> **Why:** Dot and cross may be interchanged in a scalar triple product, so $\vec a\cdot\vec b\times\vec c=\vec a\times\vec b\cdot\vec c$. The last two options each interchange two vectors, which changes the sign.
>
> **Common trap:** $(\vec a\cdot\vec b)\times\vec c$ is meaningless, because $\vec a\cdot\vec b$ is a scalar.
>

**u03-m046.** If $\vec a\cdot\vec b\times\vec c=7$, then $\vec c\cdot\vec b\times\vec a$ equals

- A. $-7$ **← correct**
- B. $0$
- C. $7$
- D. $49$

> **Why:** Interchanging two vectors ($\vec a$ and $\vec c$) interchanges two rows of the determinant, which changes its sign. 
>
> **Common trap:** $7$ would be the value for a cyclic order such as $\vec b\cdot\vec c\times\vec a$.
>

**u03-m047.** If $\vec a=\hat i+2\hat j-\hat k$, $\vec b=3\hat i+2\hat k$ and $\vec c=2\hat i-\hat j+4\hat k$, then $\vec a\cdot\vec b\times\vec c$ equals

- A. $-11$ **← correct**
- B. $-5$
- C. $11$
- D. $21$

> **Why:** Write the scalar triple product as a determinant. 
>
> **Common trap:** Missing the minus sign in front of the middle term gives $2+16+3=21$.
>

**u03-m048.** The volume of the parallelepiped with adjacent edges $3\hat i+\hat k$, $\hat j+2\hat k$ and $\hat i+2\hat j$, in cubic units, is

- A. $-13$
- B. $\dfrac{13}{6}$
- C. $13$ **← correct**
- D. $78$

> **Why:** The volume is $|\vec a\cdot\vec b\times\vec c|$. 
>
> **Common trap:** The determinant is $-13$, but a volume is never negative; $\dfrac{13}{6}$ is the volume of the tetrahedron on the same edges.
>

**u03-m049.** The volume of the tetrahedron with vertices $A(1,1,1)$, $B(2,3,1)$, $C(4,1,2)$ and $D(3,2,5)$, in cubic units, is

- A. $\dfrac72$ **← correct**
- B. $7$
- C. $\dfrac{21}{2}$
- D. $21$

> **Why:** Take the edges from $A$: $\overrightarrow{AB}=\hat i+2\hat j$, $\overrightarrow{AC}=3\hat i+\hat k$, $\overrightarrow{AD}=2\hat i+\hat j+4\hat k$. Then $V=\frac16|\overrightarrow{AB}\cdot\overrightarrow{AC}\times\overrightarrow{AD}|$. 
>
> **Common trap:** $21$ is the volume of the parallelepiped on the same edges; the factor $\frac16$ is forgotten.
>

**u03-m050.** The vectors $2\hat i+\hat j-\hat k$, $\hat i+3\hat j+2\hat k$ and $3\hat i+\lambda\hat j+\hat k$ are coplanar. The value of $\lambda$ is

- A. $-4$
- B. $2$
- C. $4$ **← correct**
- D. $20$

> **Why:** Three vectors are coplanar when $\vec a\cdot\vec b\times\vec c=0$. 
>
> **Common trap:** Setting $20-5\lambda=0$ as $20+5\lambda=0$ gives $\lambda=-4$.
>

**x3:review-3-q1-i.** Choose the correct option. The vector in the direction of $\hat{i}+2\hat{j}-2\hat{k}$ and having magnitude 12 is:

- A. $\tfrac1{12}(\hat{i}+2\hat{j}-2\hat{k})$
- B. $12(\hat{i}+2\hat{j}-2\hat{k})$
- C. $\tfrac14(\hat{i}+2\hat{j}-2\hat{k})$
- D. $4(\hat{i}+2\hat{j}-2\hat{k})$ **← correct**

> **Why:**  Option B is 12 times the vector itself, which has magnitude $12\times3=36$. Option A has magnitude $\tfrac{3}{12}=\tfrac14$ and option C has magnitude $\tfrac34$.
>

**x3:review-3-q1-ii.** The position vectors of three vertices of triangle are $2\hat{i}+\hat{j}-\hat{k}$, $3\hat{i}-2\hat{j}+4\hat{k}$ and $\hat{i}+4\hat{j}-3\hat{k}$. The triangle is:

- A. isosceles
- B. right angled
- C. scalene **← correct**
- D. equilateral

> **Why:** 
>

**x3:review-3-q1-iii.** Given two vectors $\hat{i}-\hat{j}$ and $\hat{i}+2\hat{j}$, then the unit vector coplanar with two vectors and $\perp$ to first is:

- A. $\pm\tfrac1{\sqrt2}(\hat{i}-\hat{j})$
- B. $\pm\tfrac1{\sqrt5}(2\hat{i}+\hat{j})$
- C. $\pm\tfrac1{\sqrt2}(\hat{i}+\hat{j})$ **← correct**
- D. $\pm\tfrac1{\sqrt5}(\hat{i}+2\hat{j})$

> **Why:**  Option B and D fail the test: $(2\hat{i}+\hat{j})\cdot(\hat{i}-\hat{j})=1\neq0$ and $(\hat{i}+2\hat{j})\cdot(\hat{i}-\hat{j})=-1\neq0$. Option A is the first vector itself, not perpendicular to it.
>

**x3:review-3-q1-iv.** If $|\vec a+\vec b|=|\vec a-\vec b|$ then:

- A. $|\vec a|=|\vec b|$
- B. $\vec a\perp\vec b$ **← correct**
- C. $\vec a\parallel\vec b$
- D. $\vec a=\vec b=0$

> **Why:**  The diagonals $\vec a+\vec b$ and $\vec a-\vec b$ of a parallelogram are equal only for a rectangle.
>

**x3:review-3-q1-v.** If $\hat a,\hat b$ and $\hat c$ are mutually perpendicular unit vectors; the value of $|\hat a+\hat b+\hat c|$ is:

- A. 1
- B. $\sqrt2$
- C. $\sqrt3$ **← correct**
- D. 2

> **Why:** 
>

**x3:review-3-q1-vi.** If $\vec a+\vec b+\vec c=0$ and $|\vec a|=3$, $|\vec b|=5$, $|\vec c|=7$ then angle between $\vec a$ and $\vec b$ is:

- A. $\tfrac\pi6$
- B. $\tfrac{2\pi}3$
- C. $\tfrac{5\pi}3$
- D. $\tfrac\pi3$ **← correct**

> **Why:**  Option C, $\tfrac{5\pi}{3}$, is more than $\pi$, impossible for an angle between vectors. $\tfrac{2\pi}{3}$ would give $\cos\theta=-\tfrac12$.
>

**x3:review-3-q1-vii.** If $\vec a=2\hat{i}+3\hat{j}-\hat{k}$; $\vec b=-\hat{i}+2\hat{j}-4\hat{k}$ and $\vec c=\hat{i}+\hat{j}+\hat{k}$ then the value of $(\vec a\times\vec b)\cdot(\vec a\times\vec c)$ is:

- A. 74
- B. $-74$ **← correct**
- C. 52
- D. $-52$

> **Why:**  Check: $\vec a\times\vec b$ has components $(3)(-4)-(-1)(2)=-10$, $-[(2)(-4)-(-1)(-1)]=9$, $(2)(2)-(3)(-1)=7$.
>

**x3:review-3-q1-viii.** If $|\vec a\times\vec b|=4$ and $|\vec a\cdot\vec b|=2$; then $|\vec a|^2|\vec b|^2$ is:

- A. 6
- B. 20 **← correct**
- C. 2
- D. 8

> **Why:** 
>

**x3:review-3-q1-ix.** If $\theta$ is the angle between the two vectors $\vec a$ and $\vec b$ and $|\vec a\times\vec b|=|\vec a\cdot\vec b|$ then value of $\theta$ is:

- A. 0
- B. $\tfrac\pi6$
- C. $\tfrac\pi4$ **← correct**
- D. $\tfrac\pi2$

> **Why:**  $\theta=0$ and $\tfrac\pi2$ make one side zero and the other not; $\tfrac\pi6$ gives $\tan\theta=\tfrac1{\sqrt3}$. (If $\cos\theta$ is negative, $\tfrac{3\pi}4$ also works, but it is not offered.)
>

**x3:review-3-q1-x.** The value of $[\vec a-\vec b\ \ \vec b-\vec c\ \ \vec c-\vec a]$ where $|\vec a|=1,|\vec b|=5,|\vec c|=3$ is:

- A. 0 **← correct**
- B. 1
- C. 6
- D. 15

> **Why:** 
>

**x3:pp-26-B-mcq16.** Scalar product of two non-zero vectors is maximum when both vectors are:

- A. Parallel **← correct**
- B. In opposite direction
- C. Mutually perpendicular
- D. At $45^\circ$ to each other

> **Why:** $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta$ is largest when $\cos\theta=1$, that is $\theta=0^\circ$, so the vectors are parallel (same direction). Mutually perpendicular vectors give $\cos90^\circ=0$, the smallest magnitude, not the largest; opposite directions give $\cos180^\circ=-1$, the minimum value.
>

**x3:pp-26-B-mcq17.** If vector $\vec u=2\hat i+3\hat j-4\hat k$ and $\vec v=-2\hat i-\hat k$ then the dot product of $\vec u$ and $\vec v$ will be:

- A. 6
- B. 5
- C. 0 **← correct**
- D. $-2$

> **Why:** $\vec u\cdot\vec v=(2)(-2)+(3)(0)+(-4)(-1)=-4+0+4=0$. The $\hat j$ component of $\vec v$ is $0$, so the middle product vanishes. The vectors are perpendicular. Option D, $-2$, comes from adding $-4$ and the $+2$ that is not there; the $\hat k$ term is $(-4)(-1)=+4$, not $-4$.
>

**x3:pp-26-B-mcq18.** Three vectors $\vec P,\vec Q$ and $\vec R$ are coplanar if:

- A. $\vec P\times(\vec Q\times\vec R)=0$
- B. $(\vec P\cdot\vec Q)\times\vec R=0$
- C. $(\vec P\cdot\vec Q)\cdot\vec R=0$
- D. $\vec P\cdot(\vec Q\times\vec R)=0$ **← correct**

> **Why:** Three vectors are coplanar when their scalar triple product is zero, $\vec P\cdot(\vec Q\times\vec R)=0$ (book 3.7.6): $\vec Q\times\vec R$ is perpendicular to the plane of $\vec Q$ and $\vec R$, and if $\vec P$ lies in that plane it is perpendicular to $\vec Q\times\vec R$. Options B and C are meaningless: $\vec P\cdot\vec Q$ is a scalar, and a scalar has no cross or dot product with a vector. Option A is a vector (zero or not) and is a different condition.
>

**x3:pp-26-D-mcq11.** If dot product of two non-zero vectors is zero, then both vectors are:

- A. parallel
- B. equal
- C. mutually perpendicular **← correct**
- D. in opposite direction

> **Why:** $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=0$ with both magnitudes non-zero forces $\cos\theta=0$, so $\theta=90^\circ$: the vectors are mutually perpendicular. Parallel vectors have $\cos\theta=\pm1$, so their dot product is $\pm|\vec a||\vec b|$, not zero. It is the cross product that is zero for parallel vectors.
>

**x3:pp-26-D-mcq12.** If $\vec a=a_1\hat i+b_1\hat j$ and $\vec b=a_2\hat i+b_2\hat j$ then $\vec a\cdot\vec b$ is equal to:

- A. $a_1a_2+b_1b_2$ **← correct**
- B. $a_1a_2-b_1b_2$
- C. $a_1b_1+a_2b_2$
- D. $a_2b_1-a_1b_2$

> **Why:** Multiply matching components and add (book 3.5.2): $\vec a\cdot\vec b=a_1a_2+b_1b_2$, because $\hat i\cdot\hat i=\hat j\cdot\hat j=1$ and $\hat i\cdot\hat j=0$. Option D, $a_2b_1-a_1b_2$, has the shape of a $2\times2$ determinant, which belongs to the cross product, not the dot product.
>

**x3:pp-26-D-mcq13.** Two vectors $\vec a$ and $\vec b$ will be orthogonal, if the angle $\theta$ between them is:

- A. $\pi$
- B. $\dfrac{\pi}{2}$ **← correct**
- C. $2\pi$
- D. $\dfrac{2\pi}{3}$

> **Why:** Orthogonal means perpendicular, so $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=0$, giving $\cos\theta=0$ and $\theta=\dfrac{\pi}{2}$. $\pi$ is the angle for opposite directions and $2\pi$ (a full turn) brings the vector back to parallel; neither is a right angle.
>

**x3:pp-25-B-mcq11.** If dot product of two vectors is zero then angle between them is:

- A. $180^\circ$
- B. $90^\circ$ **← correct**
- C. $45^\circ$
- D. $0^\circ$

> **Why:** $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta=0$ gives $\cos\theta=0$, so $\theta=90^\circ$. $0^\circ$ would make the dot product maximum ($|\vec a||\vec b|$), and $180^\circ$ makes it $-|\vec a||\vec b|$; it is the cross product that vanishes at $0^\circ$ and $180^\circ$.
>

**x3:pp-25-B-mcq12.** If $\vec a\cdot(\vec b\times\vec c)=12$ then volume of parallelepiped with $\vec a$, $\vec b$ and $\vec c$ as co-terminal edges is:

- A. 6
- B. 12 **← correct**
- C. 24
- D. 36

> **Why:** The volume of the parallelepiped with co-terminal edges $\vec a,\vec b,\vec c$ is $|\vec a\cdot\vec b\times\vec c|=|12|=12$ (book 3.7.5). Options A, C and D come from dividing or multiplying 12 by some factor. The $\tfrac16$ is only for the tetrahedron (which would give 2), so it is not needed here; the parallelepiped volume is the triple product itself.
>

**x3:pp-25-B-mcq13.** A force $\vec F=2\hat i+\hat j+3\hat k$ moves an object along a displacement vector $\vec d=3\hat i+4\hat j-2\hat k$. What is the work done?

- A. -4
- B. 10
- C. 4 **← correct**
- D. 16

> **Why:** $W=\vec F\cdot\vec d=(2)(3)+(1)(4)+(3)(-2)=6+4-6=4$. Option B, 10, comes from ignoring the $\hat k$ term ($6+4+0$), option D, 16, from using $+6$ instead of $-6$ for it, and option A, $-4$, from flipping the overall sign. The $\hat k$ product is $(3)(-2)=-6$.
>

**x3:pp-25-D-mcq12.** If $\vec a\perp\vec b$, then projection of $\vec a$ on $\vec b$ is:

- A. -1
- B. 0 **← correct**
- C. 1
- D. Undefined

> **Why:** The projection of $\vec a$ on $\vec b$ is $\dfrac{\vec a\cdot\vec b}{|\vec b|}$ (book 3.5.11). If $\vec a\perp\vec b$ then $\vec a\cdot\vec b=0$, so the projection is $0$ (the vector has no component along $\vec b$). It is not undefined: the formula only fails when $|\vec b|=0$, which is not the case for a perpendicular pair of non-zero vectors.
>

**x3:pp-25-D-mcq13.** What is the volume of a parallelepiped formed by vectors $\hat i+\hat j$, $\hat j+\hat k$ and $\hat k+\hat i$?

- A. 0
- B. 1
- C. $\sqrt2$
- D. 2 **← correct**

> **Why:**  Option A, 0, would mean the vectors are coplanar; they are not, since the determinant is non-zero. Option B, 1, is the volume of the unit cube, whereas these three edges span a solid of volume 2.
>


### Scenario set: 

**u03-s01-q1.** How far is the drone from the launch pad when it is at waypoint $A$?

- A. $36\,\mathrm{m}$
- B. $70\,\mathrm{m}$ **← correct**
- C. $110\,\mathrm{m}$
- D. $4900\,\mathrm{m}$

> **Why:** The distance is the magnitude of the position vector $\overrightarrow{OA}=20\hat i+30\hat j+60\hat k$. 
>

**u03-s01-q2.** What is the straight-line distance the drone covers from $A$ to $B$?

- A. $50\,\mathrm{m}$
- B. $130\,\mathrm{m}$ **← correct**
- C. $190\,\mathrm{m}$
- D. $16\,900\,\mathrm{m}$

> **Why:** $\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}=40\hat i+30\hat j+120\hat k$. 
>

**u03-s01-q3.** A camera is dropped at the midpoint $M$ of the segment $AB$. The coordinates of $M$, in metres, are

- A. $(40,45,120)$ **← correct**
- B. $(80,90,240)$
- C. $(20,15,60)$
- D. $(30,30,90)$

> **Why:** The midpoint has the average of the position vectors: 
>

**u03-s01-q4.** A sensor is fixed at the point $P$ on $AB$ with $AP:PB=2:3$. The coordinates of $P$, in metres, are

- A. $(36,42,108)$ **← correct**
- B. $(44,48,132)$
- C. $(24,24,72)$
- D. $(40,45,120)$

> **Why:** For internal division in the ratio $m:n=2:3$, $\vec r=\dfrac{m\vec b+n\vec a}{m+n}$. 
>


### Scenario set: 

**u03-s02-q1.** The work done by the rope force on the crate is

- A. $-8\,\mathrm{J}$
- B. $8\,\mathrm{J}$ **← correct**
- C. $32\,\mathrm{J}$
- D. $42\,\mathrm{J}$

> **Why:** Work done by a constant force is $W=\vec F\cdot\vec S$. 
>

**u03-s02-q2.** The angle between the rope force and the displacement of the crate is closest to

- A. $11.0^\circ$
- B. $79.0^\circ$ **← correct**
- C. $90^\circ$
- D. $101.0^\circ$

> **Why:** $|\vec F|=\sqrt{16+16+4}=6\,\mathrm{N}$ and $|\vec S|=\sqrt{4+9+36}=7\,\mathrm{m}$. 
>

**u03-s02-q3.** The component of the rope force along the direction of the displacement is closest to

- A. $0.19\,\mathrm{N}$
- B. $1.14\,\mathrm{N}$ **← correct**
- C. $1.33\,\mathrm{N}$
- D. $8\,\mathrm{N}$

> **Why:** The component of $\vec F$ along $\vec S$ is the projection $\dfrac{\vec F\cdot\vec S}{|\vec S|}$. 
>

**u03-s02-q4.** A different constant force would do no work on the crate over the same displacement if it were

- A. $3\hat i+2\hat j$
- B. $2\hat i-3\hat j+\hat k$
- C. $\hat i+\hat j+\hat k$
- D. $3\hat i-2\hat j$ **← correct**

> **Why:** Work is zero when the force is perpendicular to the displacement, that is $\vec F'\cdot\vec S=0$. 
>


### Scenario set: 

**u03-s03-q1.** The volume of the block is given by

- A. $|\vec a||\vec b||\vec c|$
- B. $|\vec a\times\vec b|+|\vec c|$
- C. $|\vec a\cdot\vec b\times\vec c|$ **← correct**
- D. $\dfrac16|\vec a\cdot\vec b\times\vec c|$

> **Why:** The volume of a parallelepiped with adjacent edges $\vec a,\vec b,\vec c$ is the modulus of the scalar triple product.
>

**u03-s03-q2.** The volume of the block, in cubic metres, is

- A. $\dfrac{25}{2}$
- B. $23$
- C. $25$ **← correct**
- D. $\sqrt{850}$

> **Why:** Take the determinant of the three edges. 
>

**u03-s03-q3.** A tetrahedral wedge is cut from the block using the same three edges $\vec a,\vec b,\vec c$ as coterminal edges. Its volume, in cubic metres, is

- A. $\dfrac{25}{6}$ **← correct**
- B. $\dfrac{25}{3}$
- C. $\dfrac{25}{2}$
- D. $25$

> **Why:** The volume of a tetrahedron is one sixth of the scalar triple product. 
>

**u03-s03-q4.** A steel rod along $\vec d=3\hat i+\lambda\hat j+\hat k$ lies in the plane of the edges $\vec a$ and $\vec b$. The value of $\lambda$ is

- A. $-3$
- B. $2$
- C. $3$ **← correct**
- D. $9$

> **Why:** The vectors $\vec a,\vec b,\vec d$ are coplanar, so $\vec a\cdot\vec b\times\vec d=0$. 
>


### Scenario set: 

**u03-s04-q1.** The moment of the force about the nut is given by the vector

- A. $\vec F\times\vec r$
- B. $\vec r\cdot\vec F$
- C. $\vec r\times\vec F$ **← correct**
- D. $\vec r+\vec F$

> **Why:** The vector moment of a force about a point is $\vec M=\vec r\times\vec F$, with $\vec r$ drawn from the point to where the force acts. Its magnitude is $|\vec r||\vec F|\sin\theta$.
>

**u03-s04-q2.** The vector moment of the force about the nut, in newton metres, is

- A. $8\hat i-6\hat j$
- B. $-8\hat i-6\hat j$
- C. $-6\hat i+8\hat j$
- D. $-8\hat i+6\hat j$ **← correct**

> **Why:** With $\vec r=0.3\hat i+0.4\hat j$ and $\vec F=-20\hat k$: 
>

**u03-s04-q3.** The magnitude of the moment about the nut, in newton metres, is

- A. $10$ **← correct**
- B. $14$
- C. $20$
- D. $100$

> **Why:** From the components of $\vec M=-8\hat i+6\hat j$ (or from $|\vec r||\vec F|\sin90^\circ$ since $\vec F$ is perpendicular to $\vec r$): 
>

**u03-s04-q4.** The moment of the force about the nut would be zero if the same force were

- A. applied perpendicular to the spanner
- B. doubled in magnitude
- C. applied at the end of a longer spanner
- D. applied along the line of the spanner **← correct**

> **Why:** $|\vec M|=|\vec r||\vec F|\sin\theta$ is zero when $\theta=0^\circ$ or $180^\circ$, that is, when the force is parallel (or antiparallel) to $\vec r$ and $\vec r\times\vec F=\vec 0$.
>


## Unit 4 — Sequences and series

**u04-m001.** A sequence is a function whose domain is the set of

- A. real numbers
- B. integers
- C. whole numbers
- D. positive integers **← correct**

> **Why:** In the book a sequence is a function defined on the positive integers $1,2,3,\dots$, so its terms $a_1,a_2,a_3,\dots$ are listed in order.
>
> **Common trap:** Whole numbers include $0$, but a sequence has no zeroth term.
>

**u04-m002.** A sequence has the general term $a_n=(-1)^{n+1}n^2$. The value of $a_6$ is

- A. $-36$ **← correct**
- B. $-12$
- C. $12$
- D. $36$

> **Why:** Put $n=6$ in the general term. 
>
> **Common trap:** $36$ comes from ignoring the sign factor; $-12$ from using $2n$ instead of $n^2$.
>

**u04-m003.** The common difference of the arithmetic sequence $7,3,-1,-5,\dots$ is

- A. $-5$
- B. $-4$ **← correct**
- C. $4$
- D. $7$

> **Why:** The common difference is any term minus the term before it. 
>
> **Common trap:** $4$ comes from subtracting in the wrong order, which loses the sign.
>

**u04-m004.** In an A.P. the 3rd term is $11$ and the 9th term is $29$. The 8th term is

- A. $23$
- B. $24$
- C. $26$ **← correct**
- D. $29$

> **Why:** Subtract the two terms: $a_9-a_3=6d=18$, so $d=3$. Then step back one term from $a_9$. 
>
> **Common trap:** $29$ is the 9th term, not the 8th.
>

**u04-m005.** Which general term gives an arithmetic sequence?

- A. $a_n=3n-2$ **← correct**
- B. $a_n=n^{2}$
- C. $a_n=2^{n}$
- D. $a_n=\dfrac1n$

> **Why:** For $a_n=3n-2$, $a_{n+1}-a_n=3$ for every $n$, a constant, so the sequence $1,4,7,\dots$ is an A.P. The others have unequal differences or a constant ratio.
>
> **Common trap:** $a_n=2^n$ has a constant ratio, so it is geometric, not arithmetic.
>

**u04-m006.** In the A.P. $5,9,13,\dots$ the number $101$ is the term number

- A. $20$
- B. $24$
- C. $25$ **← correct**
- D. $26$

> **Why:** Use $a_n=a_1+(n-1)d$ with $a_1=5$, $d=4$. 
>
> **Common trap:** $24$ is $n-1$; the last step $n=24+1$ is forgotten.
>

**u04-m007.** How many multiples of $7$ lie between $100$ and $500$?

- A. $57$ **← correct**
- B. $58$
- C. $71$
- D. $72$

> **Why:** The multiples form an A.P. with $a_1=105$, $d=7$, $a_n=497$. 
>
> **Common trap:** $58$ comes from $\lfloor500/7\rfloor-\lfloor100/7\rfloor+1$; since $100$ is not a multiple of $7$, no extra $1$ is needed.
>

**u04-m008.** If $a,\,A,\,b$ are in A.P., then $A$ is equal to

- A. $\sqrt{ab}$
- B. $\dfrac{2ab}{a+b}$
- C. $\dfrac{a-b}{2}$
- D. $\dfrac{a+b}{2}$ **← correct**

> **Why:** In an A.P. $A-a=b-A$, so $2A=a+b$ and $A=\dfrac{a+b}{2}$.
>
> **Common trap:** $\sqrt{ab}$ is the geometric mean and $\dfrac{2ab}{a+b}$ the harmonic mean.
>

**u04-m009.** Three arithmetic means are inserted between $3$ and $19$. The largest of them is

- A. $7$
- B. $11$
- C. $15$ **← correct**
- D. $19$

> **Why:** There are $5$ terms in all, so $19=3+4d$ and $d=4$. The sequence is $3,7,11,15,19$. The means are $7,11,15$, and the largest is $15$.
>
> **Common trap:** $19$ is the end term, not a mean.
>

**u04-m010.** The arithmetic mean between $x$ and $3$ is $11$. The value of $x$ is

- A. $8$
- B. $11$
- C. $14$
- D. $19$ **← correct**

> **Why:** 
>
> **Common trap:** $8$ comes from subtracting $3$ from $11$ without doubling the mean first.
>

**u04-m011.** The sum of the first $n$ terms of an A.P. with first term $a_1$ and common difference $d$ is

- A. $\dfrac n2\left[2a_1+nd\right]$
- B. $\dfrac n2\left[2a_1+(n-1)d\right]$ **← correct**
- C. $n\left[2a_1+(n-1)d\right]$
- D. $\dfrac n2\left[a_1+(n-1)d\right]$

> **Why:** The book gives $S_n=\dfrac n2\left[a_1+a_n\right]$. Replacing $a_n$ by $a_1+(n-1)d$ gives the second form. 
>
> **Common trap:** Using $nd$ instead of $(n-1)d$ gives one common difference too many.
>

**u04-m012.** The sum of the first $20$ positive even integers is

- A. $210$
- B. $380$
- C. $400$
- D. $420$ **← correct**

> **Why:** The series $2+4+\dots+40$ has $a_1=2$, $a_n=40$, $n=20$. 
>
> **Common trap:** $400=20^2$ is the sum of the first $20$ odd integers.
>

**u04-m013.** How many terms of the A.P. $3+7+11+\dots$ must be taken to make the sum $105$?

- A. $7$ **← correct**
- B. $8$
- C. $10$
- D. $15$

> **Why:** Here $a_1=3$ and $d=4$, so $S_n=\dfrac n2\,[6+4(n-1)]=n(2n+1)$. 
>
> **Common trap:** Trying $n=10$ gives $S_{10}=210$, which is double the required sum.
>

**u04-m014.** The sum of all integers from $1$ to $100$ that are divisible by $4$ is

- A. $1200$
- B. $1250$
- C. $1300$ **← correct**
- D. $2600$

> **Why:** The multiples $4,8,\dots,100$ form an A.P. with $25$ terms. 
>
> **Common trap:** $1200$ stops at $96$ and misses $100$; $2600$ forgets the factor $\frac12$.
>

**u04-m015.** Every term of an A.P. is increased by $3$. The new sequence is

- A. an A.P. whose common difference is increased by $3$
- B. an A.P. with the same common difference **← correct**
- C. a G.P. with common ratio $3$
- D. an A.P. whose common difference is multiplied by $3$

> **Why:** The difference between consecutive terms is $(a_{n+1}+3)-(a_n+3)=a_{n+1}-a_n=d$, so the common difference does not change.
>
> **Common trap:** Adding to every term shifts the sequence; it does not change the gaps.
>

**u04-m016.** The common ratio of the geometric sequence $81,-27,9,-3,\dots$ is

- A. $-3$
- B. $-\dfrac13$ **← correct**
- C. $\dfrac13$
- D. $3$

> **Why:** Divide any term by the term before it. 
>
> **Common trap:** $-3$ is the reciprocal: the earlier term was divided by the later one.
>

**u04-m017.** In a G.P. the 2nd term is $6$ and the 5th term is $48$. The 7th term is

- A. $48$
- B. $96$
- C. $144$
- D. $192$ **← correct**

> **Why:** $\dfrac{a_5}{a_2}=r^3=8$, so $r=2$. Then $a_7=a_5\,r^2$. 
>
> **Common trap:** $96$ is the 6th term; the ratio must be applied twice from $a_5$.
>

**u04-m018.** A culture starts with $500$ bacteria that double every hour. The number of bacteria after $6$ hours is

- A. $3000$
- B. $16\,000$
- C. $32\,000$ **← correct**
- D. $64\,000$

> **Why:** Each hour multiplies the number by $2$, so after $6$ hours it has been multiplied six times. 
>
> **Common trap:** $64\,000$ uses $2^7$, treating the start as hour $0$ and counting one extra doubling.
>

**u04-m019.** If the common ratio of a G.P. is negative, then its terms

- A. are all positive
- B. form an A.P.
- C. are all negative
- D. alternate in sign **← correct**

> **Why:** Multiplying by a negative number reverses the sign every time, so the signs alternate, as in $81,-27,9,-3,\dots$
>
> **Common trap:** Terms are all of one sign only when $r>0$.
>

**u04-m020.** Following the book, the geometric mean of two negative numbers is taken as the negative square root of their product. The geometric mean between $-4$ and $-9$ is

- A. $-6$ **← correct**
- B. $6$
- C. $6.5$
- D. $36$

> **Why:** Both numbers are negative, so $G$ is the negative square root of the product, as stated in the question. 
>
> **Common trap:** $6.5$ is the size of the arithmetic mean $-6.5$, and $6$ forgets the rule that $G$ is negative here.
>

**u04-m021.** Two geometric means are inserted between $3$ and $81$. Their sum is

- A. $12$
- B. $30$
- C. $36$ **← correct**
- D. $84$

> **Why:** Four terms $3,G_1,G_2,81$ give $r^3=27$, so $r=3$ and the means are $9$ and $27$. 
>
> **Common trap:** $84$ is the sum of the two arithmetic means $29$ and $55$.
>

**u04-m022.** The sum of the first $5$ terms of the geometric series $2+6+18+\dots$ is

- A. $242$ **← correct**
- B. $484$
- C. $486$
- D. $728$

> **Why:** $a_1=2$, $r=3$. 
>
> **Common trap:** $484$ is the numerator $2(3^5-1)$ without dividing by $r-1$; $728$ is the sum of six terms.
>

**u04-m023.** The sum of the geometric series $3+6+12+\dots+96$ is

- A. $93$
- B. $96$
- C. $189$ **← correct**
- D. $192$

> **Why:** Since $96=3\cdot2^{5}$, the series has $n=6$ terms. 
>
> **Common trap:** $93$ comes from taking only $5$ terms, forgetting that $a_1=3\cdot2^0$ counts as a term.
>

**u04-m024.** The sum of the first $5$ terms of the G.P. $16,-8,4,\dots$ is

- A. $\dfrac{32}{3}$
- B. $11$ **← correct**
- C. $\dfrac{33}{2}$
- D. $33$

> **Why:** $a_1=16$, $r=-\dfrac12$, $n=5$. 
>
> **Common trap:** $\dfrac{32}{3}$ is the sum to infinity, not the sum of five terms.
>

**u04-m025.** The sum of the series $1+3+9+\dots+243$, found from $S_n=\dfrac{a_1-a_nr}{1-r}$, is

- A. $121$
- B. $243$
- C. $244$
- D. $364$ **← correct**

> **Why:** $a_1=1$, $a_n=243$, $r=3$. 
>
> **Common trap:** $121$ comes from using $a_n$ instead of $a_nr$ in the numerator.
>

**u04-m026.** Which of the following infinite series has a sum?

- A. $1+2+4+8+\dots$
- B. $1+1+1+1+\dots$
- C. $1-2+4-8+\dots$
- D. $9-3+1-\dfrac13+\dots$ **← correct**

> **Why:** An infinite G.P. has a sum only when $|r|<1$. The first three series have $r=2$, $r=1$ and $r=-2$. The last has $r=-\dfrac13$, and its sum is $\dfrac{9}{1+\frac13}=\dfrac{27}{4}$.
>
> **Common trap:** A negative ratio does not by itself prevent a sum; what matters is $|r|<1$.
>

**u04-m027.** The recurring decimal $0.454545\dots$ expressed as a fraction is

- A. $\dfrac49$
- B. $\dfrac{9}{20}$
- C. $\dfrac{5}{11}$ **← correct**
- D. $\dfrac59$

> **Why:** Write it as $0.45+0.0045+0.000045+\dots$, an infinite G.P. with $a_1=0.45$ and $r=0.01$. 
>
> **Common trap:** $\dfrac{9}{20}$ is the terminating decimal $0.45$, which stops instead of repeating.
>

**u04-m028.** An infinite geometric series has first term $4$ and sum $6$. Its common ratio is

- A. $\dfrac13$ **← correct**
- B. $\dfrac23$
- C. $\dfrac32$
- D. $3$

> **Why:** 
>
> **Common trap:** $\dfrac23$ is $1-r$, not $r$.
>

**u04-m029.** A ball dropped from a height of $10\,\mathrm{m}$ rebounds to half of the height it fell each time. The total distance it travels before coming to rest is

- A. $15\,\mathrm{m}$
- B. $20\,\mathrm{m}$
- C. $30\,\mathrm{m}$ **← correct**
- D. $40\,\mathrm{m}$

> **Why:** The first fall is $10\,\mathrm{m}$. After that, each rebound height $5,\,2.5,\,\dots$ is travelled up and then down again. 
>
> **Common trap:** $20\,\mathrm{m}$ is $\dfrac{10}{1-\frac12}$, which counts each height once and forgets that the ball goes up and down.
>

**u04-m030.** Which of the following sequences is a harmonic sequence?

- A. $\dfrac12,\dfrac14,\dfrac16,\dfrac18,\dots$ **← correct**
- B. $1,\dfrac12,\dfrac14,\dfrac18,\dots$
- C. $2,5,8,11,\dots$
- D. $1,2,4,8,\dots$

> **Why:** A sequence is harmonic when its reciprocals are in A.P. The reciprocals of $\dfrac12,\dfrac14,\dfrac16,\dfrac18$ are $2,4,6,8$, an A.P. with $d=2$.
>
> **Common trap:** $1,\dfrac12,\dfrac14,\dfrac18$ has reciprocals $1,2,4,8$, which are geometric.
>

**u04-m031.** The 6th term of the H.P. $\dfrac13,\dfrac15,\dfrac17,\dots$ is

- A. $\dfrac1{13}$ **← correct**
- B. $\dfrac1{15}$
- C. $\dfrac1{17}$
- D. $\dfrac1{19}$

> **Why:** The reciprocals $3,5,7,\dots$ form an A.P. with $a_1=3$, $d=2$. 
>
> **Common trap:** $\dfrac1{15}$ comes from adding $6d$ instead of $5d$.
>

**u04-m032.** In an H.P. the 2nd term is $\dfrac16$ and the 5th term is $\dfrac1{15}$. The 8th term is

- A. $\dfrac1{21}$
- B. $\dfrac1{24}$ **← correct**
- C. $\dfrac1{27}$
- D. $\dfrac1{30}$

> **Why:** The reciprocals are in A.P.: $a_2=6$, $a_5=15$, so $3d=9$ and $d=3$. 
>
> **Common trap:** $\dfrac1{21}$ is the 7th term and $\dfrac1{27}$ the 9th; count the steps from the 5th term carefully.
>

**u04-m033.** The harmonic mean between $4$ and $12$ is

- A. $6$ **← correct**
- B. $4\sqrt3$
- C. $8$
- D. $24$

> **Why:** 
>
> **Common trap:** $8$ is the arithmetic mean and $4\sqrt3$ the geometric mean of $4$ and $12$.
>

**u04-m034.** The harmonic mean between $3$ and $x$ is $4.5$. The value of $x$ is

- A. $6$
- B. $7.5$
- C. $9$ **← correct**
- D. $12$

> **Why:** Set $\dfrac{2(3)x}{3+x}=4.5$. 
>
> **Common trap:** $6$ is what the arithmetic mean formula would give for $\dfrac{3+x}{2}=4.5$.
>

**u04-m035.** For two unequal positive numbers, the arithmetic, geometric and harmonic means satisfy

- A. $A<G<H$
- B. $A>G>H$ **← correct**
- C. $G>A>H$
- D. $H>G>A$

> **Why:** For positive unequal numbers the book proves $A>G>H$, together with $AH=G^2$.
>
> **Common trap:** $A<G<H$ holds for two negative numbers, not positive ones.
>

**u04-m036.** The arithmetic mean of two positive numbers is $10$ and their geometric mean is $8$. Their harmonic mean is

- A. $6$
- B. $6.4$ **← correct**
- C. $9$
- D. $12.5$

> **Why:** Use $A\times H=G^2$. 
>
> **Common trap:** $12.5=\dfrac{A^2}{G}$ turns the relation upside down; the harmonic mean must be the smallest of the three.
>

**u04-m037.** For $a=-4$ and $b=-16$, take $G$ as the negative square root of $ab$, as the book does when both numbers are negative. The means are ordered as

- A. $A>G>H$
- B. $G<H<A$
- C. $A<G<H$ **← correct**
- D. $H<A<G$

> **Why:** $A=\dfrac{-4-16}{2}=-10$, $G=-\sqrt{64}=-8$, $H=\dfrac{2(64)}{-20}=-6.4$. Since $-10<-8<-6.4$, we get $A<G<H$.
>
> **Common trap:** The ordering $A>G>H$ is for positive numbers; the signs reverse it here.
>

**u04-m038.** The value of $\displaystyle\sum_{k=1}^{4}(3k-1)$ is

- A. $26$ **← correct**
- B. $29$
- C. $30$
- D. $34$

> **Why:** Expand with $k=1,2,3,4$. 
>
> **Common trap:** $29$ comes from $\sum 3k-1=30-1$, subtracting $1$ once instead of four times.
>

**u04-m039.** The series $2+4+8+16+32$ in sigma notation is

- A. $\displaystyle\sum_{k=1}^{5}2k$
- B. $\displaystyle\sum_{k=0}^{5}2^{k}$
- C. $\displaystyle\sum_{k=1}^{5}k^{2}$
- D. $\displaystyle\sum_{k=1}^{5}2^{k}$ **← correct**

> **Why:** The $k$th term is $2^k$ and $k$ runs from $1$ to $5$: $2^1+2^2+2^3+2^4+2^5$.
>
> **Common trap:** Starting at $k=0$ adds the extra first term $2^0=1$.
>

**u04-m040.** The value of $\displaystyle\sum_{k=2}^{5}2k$ is

- A. $20$
- B. $28$ **← correct**
- C. $30$
- D. $56$

> **Why:** The index starts at $k=2$, so the first term is $4$. 
>
> **Common trap:** $30$ is the sum from $k=1$, which includes the term $2$ that the lower limit excludes.
>

**u04-m041.** The $n$th term of the sequence $1,4,12,32,80,\dots$ is

- A. $n\cdot2^{n}$
- B. $n\cdot2^{n-1}$ **← correct**
- C. $(n+1)\cdot2^{n-1}$
- D. $n^{2}\cdot2^{n-2}$

> **Why:** Split each term into an A.P. part and a G.P. part: $1\cdot1,\;2\cdot2,\;3\cdot4,\;4\cdot8,\;5\cdot16$. The A.P. is $1,2,3,\dots$ with $n$th term $n$ and the G.P. is $1,2,4,8,\dots$ with $n$th term $2^{n-1}$. 
>
> **Common trap:** $n\cdot2^n$ gives $2$ for the first term, not $1$.
>

**u04-m042.** The value of $\displaystyle\sum_{k=1}^{12}k^{2}$ is

- A. $78$
- B. $650$ **← correct**
- C. $1300$
- D. $6084$

> **Why:** 
>
> **Common trap:** $6084=78^2$ is $\left(\sum k\right)^2$, the formula for the sum of cubes.
>

**u04-m043.** The value of $\displaystyle\sum_{k=1}^{8}k^{3}$ is

- A. $36$
- B. $204$
- C. $1296$ **← correct**
- D. $2592$

> **Why:** 
>
> **Common trap:** $36$ is $\sum k$ and $204$ is $\sum k^2$, both related sums.
>

**u04-m044.** For every natural number $n$, the sum $\displaystyle\sum_{k=1}^{n}k^{3}$ is equal to

- A. the sum of the squares of the first $n$ natural numbers
- B. the cube of the sum of the first $n$ natural numbers
- C. $n$ times the sum of the first $n$ natural numbers
- D. the square of the sum of the first $n$ natural numbers **← correct**

> **Why:** The book gives $\sum k^3=\left[\dfrac{n(n+1)}{2}\right]^2$, and $\dfrac{n(n+1)}{2}$ is $\sum k$. So the sum of cubes is $\left(\sum k\right)^2$.
>
> **Common trap:** All four agree for $n=1$, but only the square of the sum works for every $n$; for $n=2$ the sum of cubes is $9=3^2$.
>

**u04-m045.** If $A_n=a+(n-1)d$ is the $n$th term of an A.P. and $G_n=br^{n-1}$ that of a G.P., the $n$th term of the arithmetico-geometric sequence is

- A. $[a+(n-1)d]+br^{n-1}$
- B. $[a+(n-1)d]\,br^{n}$
- C. $ab+(n-1)dr$
- D. $[a+(n-1)d]\,br^{n-1}$ **← correct**

> **Why:** By definition $T_n=A_nG_n$, the product of the $n$th terms. 
>
> **Common trap:** Adding the two terms gives a different sequence; the AG sequence is a product.
>

**u04-m046.** The sum to infinity of the arithmetico-geometric series $2+\dfrac54+\dfrac8{16}+\dfrac{11}{64}+\dots$ is

- A. $\dfrac83$
- B. $4$ **← correct**
- C. $\dfrac{16}3$
- D. $6$

> **Why:** The numerators $2,5,8,11,\dots$ form an A.P. with $a=2$, $d=3$, and the denominators $1,4,16,64,\dots$ a G.P. with $r=\dfrac14$. 
>
> **Common trap:** $\dfrac83$ is only the first part $\dfrac{a}{1-r}$; the $d$ term is left out.
>

**u04-m047.** The sum of the first three terms of an arithmetico-geometric sequence with $T_n=(n+2)\cdot4^{\,n-1}$ is

- A. $19$
- B. $80$
- C. $99$ **← correct**
- D. $252$

> **Why:** $T_1=3$, $T_2=4\cdot4=16$, $T_3=5\cdot16=80$. 
>
> **Common trap:** $252=(3+4+5)(1+4+16)$ multiplies the two sums instead of summing the products.
>

**u04-m048.** Ali saves Rs. $500$ in the first month and Rs. $50$ more each month than the month before. His total savings after $12$ months are

- A. Rs. $6000$
- B. Rs. $9300$ **← correct**
- C. Rs. $9600$
- D. Rs. $12\,600$

> **Why:** This is an A.P. with $a_1=500$, $d=50$, $n=12$. 
>
> **Common trap:** Rs. $9600$ comes from using $nd$ in place of $(n-1)d$.
>

**u04-m049.** The population of a town is $20\,000$ today and increases by $10\%$ every year. Its population after $3$ years will be

- A. $24\,200$
- B. $26\,000$
- C. $26\,620$ **← correct**
- D. $29\,282$

> **Why:** Each year multiplies the population by $1.1$, a G.P. with $r=1.1$. 
>
> **Common trap:** $26\,000$ adds $10\%$ of the original three times, which ignores growth on the growth.
>

**u04-m050.** On day $1$ a virus infects $8$ people and the number of new cases rises by $50\%$ each day. The total number infected in the first $4$ days is

- A. $27$
- B. $32.5$
- C. $38$
- D. $65$ **← correct**

> **Why:** The daily counts $8,12,18,27$ form a G.P. with $a_1=8$, $r=1.5$. 
>
> **Common trap:** $27$ is the count on day $4$ alone, not the total over four days.
>

**x4:review-4-q1-i.** How many terms of the sequence $18,15,12,\dots$ are needed to give a sum of 45?

- A. up to 7th
- B. up to 10th **← correct**
- C. up to 6th
- D. up to 5th

> **Why:**  Option (a): $S_7=\dfrac72[36-18]=63\ne45$. Options (c) and (d) give $S_6=63$ and $S_5=60$.
>

**x4:review-4-q1-ii.** Find the 20th term from the end of A.P. $2,7,12,17,\dots,222$.

- A. 222
- B. 132
- C. 127 **← correct**
- D. 122

> **Why:**  Check from the front: $222=2+(n-1)5$ gives $n=45$ terms, so the 20th from the end is the $26$th from the start, $2+25(5)=127$.
>

**x4:review-4-q1-iii.** In the sequence $1,2,2,3,3,3,4,4,4,4,\dots$ where $n$ consecutive terms have the value $n$, the 22nd term is:

- A. 6
- B. 7 **← correct**
- C. 8
- D. 9

> **Why:**  Option (a), $6$, is the 21st term, one place too early.
>

**x4:review-4-q1-iv.** If $a,b,c$ are in A.P., then $3^a,3^b,3^c$ are in:

- A. G.P. **← correct**
- B. H.P.
- C. A.P.
- D. none of these

> **Why:**  An A.P. in the exponents gives a G.P. in the powers: adding $d$ to the exponent multiplies the power by $3^d$.
>

**x4:review-4-q1-v.** What type of sequence?

- A. $\dfrac{4}{3^{n-2}}$
- B. $\dfrac{4}{3^{n-1}}$
- C. $\dfrac{4}{3^{n}}$ **← correct**
- D. $\dfrac{4}{3^{n+1}}$

> **Why:**  The question as printed has no sentence saying which one to pick. The ratio of consecutive terms is $\dfrac13$ in all four options, so each is a G.P.; they differ only in the first term ($12$, $4$, $\dfrac43$ and $\dfrac49$). The key marks (c).
>

**x4:review-4-q1-vi.** $0+0.1+0.01+0.001+0.0001+\dots$, the sum is:

- A. 9
- B. $\dfrac{10}{9}$
- C. $\dfrac{9}{10}$
- D. $\dfrac19$ **← correct**

> **Why:**  Option (b), $\dfrac{10}{9}=1.111\dots$, is the sum of $1+0.1+0.01+\dots$, which starts with $1$ and not $0$.
>

**x4:review-4-q1-vii.** Find first term of the geometric series, when $S_n=30,\ n=4,\ r=-2$.

- A. 6
- B. $-6$ **← correct**
- C. 8
- D. $-8$

> **Why:**  Check: $-6+12-24+48=30$.
>

**x4:review-4-q1-viii.** The arithmetic means in the sequence $-7,\_\_,\_\_,5$ are:

- A. $-3,1$ **← correct**
- B. $3,1$
- C. $-4,2$
- D. $3,-1$

> **Why:**  The pair $-3,1$ is option (a). In option (c) the difference $-4,2$ is $6$, which does not fit with $-7$ and $5$.
>

**x4:review-4-q1-ix.** Geometric means between $1$ and $\dfrac13$ is:

- A. 3
- B. $\dfrac{1}{\sqrt3}$ **← correct**
- C. $\sqrt3$
- D. $\dfrac13$

> **Why:**  Check: $1,\dfrac1{\sqrt3},\dfrac13$ has the common ratio $\dfrac{1}{\sqrt3}$ throughout. Option (c), $\sqrt3$, is the reciprocal of the answer.
>

**x4:review-4-q1-x.** $\displaystyle\sum_{k=1}^{3}k^2$ is equal to:

- A. 14 **← correct**
- B. 13
- C. 5
- D. 30

> **Why:**  Check with $\dfrac{n(n+1)(2n+1)}{6}$ at $n=3$: $\dfrac{3\cdot4\cdot7}{6}=14$. Option (d), $30$, is $\sum_{k=1}^{4}k^2$.
>

**x4:review-4-q1-xi.** The sigma notation for the sum $-2+4-6+8$ is:

- A. $\displaystyle\sum_{k=1}^{3}(-1)^k(k+1)$
- B. $\displaystyle\sum_{k=1}^{5}(-1)^k2k$
- C. $\displaystyle\sum_{k=1}^{4}(-1)^k2k$ **← correct**
- D. $\displaystyle\sum_{k=2}^{5}(-1)^k2k$

> **Why:**  Option (a) gives $-2+3-4$. Option (b) has $5$ terms, ending with $-10$. Option (d) starts at $k=2$ with $+4$.
>

**x4:review-4-q1-xii.** $\displaystyle\sum_{k=1}^{n}5$ is equal to:

- A. $n$
- B. $5n$ **← correct**
- C. 5
- D. $5^n$

> **Why:**  This is the rule $\sum_{k=1}^{n}c=cn$ (the book's $\sum_{k=1}^{n}1=n$ multiplied by $5$).
>

**x4:review-4-q1-xiii.** The general term of the given series $\dfrac1{1\cdot3}+\dfrac1{2\cdot5}+\dfrac1{3\cdot7}+\dots$ is:

- A. $\dfrac{1}{n(2n+1)}$ **← correct**
- B. $\dfrac{1}{(n+1)(2n-1)}$
- C. $\dfrac{1}{n(n+2)}$
- D. $\dfrac{1}{(n-1)(2n+1)}$

> **Why:**  Option (d) fails at $n=1$ because $(n-1)=0$ makes the denominator zero.
>

**x4:review-4-q1-xiv.** In $\dfrac1{4\cdot7}+\dfrac1{7\cdot10}+\dfrac1{10\cdot13}+\dots$, the $n$th term is:

- A. $\dfrac{1}{(3n-1)(3n+1)}$
- B. $\dfrac{1}{(3n-2)(3n+4)}$
- C. $\dfrac{1}{(3n+1)(3n+4)}$ **← correct**
- D. $\dfrac{1}{(n+2)(n+6)}$

> **Why:**  Option (a) at $n=1$ gives $\dfrac{1}{2\cdot4}$, and option (b) gives $\dfrac{1}{1\cdot7}$, neither is $\dfrac1{4\cdot7}$.
>

**x4:review-4-q1-xv.** The sum $\displaystyle\sum_{r=2}^{\infty}\dfrac{1}{r^2-1}$ represents:

- A. 1
- B. $\dfrac34$ **← correct**
- C. $\dfrac43$
- D. $\dfrac14$

> **Why:**  Check with partial sums: $\dfrac13+\dfrac18+\dfrac1{15}+\dfrac1{24}\approx0.60$, increasing towards $0.75$.
>

**x4:review-4-q1-xvi.** Sum of the series $1+3+5+7+9+11+\dots$ is:

- A. $n$
- B. $n^2$ **← correct**
- C. $n(n+1)$
- D. $(n-1)$

> **Why:**  Check: $1+3+5=9=3^2$ and $1+3+5+7=16=4^2$.
>

**x4:review-4-q1-xvii.** $\displaystyle\sum_{k=1}^{10}3$ is equal to:

- A. 10
- B. 103
- C. 300
- D. 30 **← correct**

> **Why:**  Option (a), $10$, would be $\sum_{k=1}^{10}1$.
>

**x4:pp-26-B-mcq10.** Formula of $n^{th}$ term of an A.P is:

- A. $a+nd$
- B. $a+(n-1)d$ **← correct**
- C. $a+(n+1)d$
- D. $a(n-1)d$

> **Why:** The first term is $a_1=a$, the second is $a+d$, the third is $a+2d$. The common difference has been added $n-1$ times by the $n$th term, so $a_n=a+(n-1)d$. Option A, $a+nd$, would give the first term as $a+d$, so it is really the $(n+1)$th term. Option D multiplies instead of adding.
>

**x4:pp-26-B-mcq11.** H.P decreases when A.P:

- A. Decreases
- B. Increases **← correct**
- C. Constant
- D. Zero

> **Why:** The terms of an H.P. are the reciprocals of the terms of an A.P. For positive terms, a larger number has a smaller reciprocal. If the A.P. increases, for example $1,2,3,\dots$, the H.P. $1,\dfrac12,\dfrac13,\dots$ decreases. Option A is the opposite: a decreasing A.P. such as $3,2,1$ gives an increasing H.P. $\dfrac13,\dfrac12,1$. Option C gives a constant H.P., and option D is impossible because $\dfrac10$ is undefined.
>

**x4:pp-26-D-mcq5.** $5^{th}$ term of A.P for which $(a_1=2,\ d=3)$ is:

- A. 14 **← correct**
- B. 11
- C. 13
- D. 15

> **Why:** $a_5=a_1+(5-1)d=2+4(3)=14$. Option B, 11, is the 4th term ($2+3\cdot3$); it comes from using $n-1$ with $n=4$. Using $5d$ instead of $4d$ gives 17, which is not an option.
>

**x4:pp-26-D-mcq6.** If an $A.P.=a_1,a_2,a_3,\dots$ then H.P.=

- A. $a_1,a_2,a_3,\dots$
- B. $a_1+a_2+a_3+\dots$
- C. $\dfrac{1}{a_1+a_2+a_3+\dots}$
- D. $\dfrac{1}{a_1},\dfrac{1}{a_2},\dfrac{1}{a_3},\dots$ **← correct**

> **Why:** A sequence is a harmonic sequence when the reciprocals of its terms form an A.P. So the H.P. made from the A.P. $a_1,a_2,a_3,\dots$ is $\dfrac1{a_1},\dfrac1{a_2},\dfrac1{a_3},\dots$. Options B and C are sums (series), not sequences, and C takes the reciprocal of the whole sum rather than of each term.
>

**x4:pp-25-B-mcq5.** In an arithmetic sequence, $a_1=5$ and $a_{15}=75$. What is the common difference?

- A. 3
- B. 4
- C. 5 **← correct**
- D. 6

> **Why:** $a_{15}=a_1+14d$, so $75=5+14d$, $14d=70$ and $d=5$. There are 14 steps from the 1st term to the 15th. Dividing by 15 instead of 14 gives $\dfrac{70}{15}$, which is not an option.
>

**x4:pp-25-B-mcq6.** If $\dfrac{1}{2},\dfrac{1}{x},\dfrac{1}{5}$ are in harmonic sequence then what is the value of $x$?

- A. $\dfrac{2}{7}$
- B. $\dfrac{7}{2}$ **← correct**
- C. $\dfrac{7}{10}$
- D. $\dfrac{10}{7}$

> **Why:** The reciprocals of an H.P. are in A.P., so $2,\ x,\ 5$ are in A.P. The middle term is the arithmetic mean: $x=\dfrac{2+5}{2}=\dfrac72$. Option A, $\dfrac27$, is $\dfrac1x$: it is the middle term of the H.P., not the value of $x$.
>

**x4:pp-25-B-mcq7.** What is the first term of an infinite geometric series whose sum is 10, and common ratio 0.6?

- A. 4 **← correct**
- B. 5
- C. 6
- D. 7

> **Why:** $S_\infty=\dfrac{a_1}{1-r}$, so $a_1=S_\infty(1-r)=10(1-0.6)=10(0.4)=4$. Multiplying $10$ by $0.6$ gives 6 (option C); that is $S_\infty r$, not $S_\infty(1-r)$.
>

**x4:pp-25-B-mcq8.** What is the sum of the series up to 4 terms? $1+3+5+\cdots+(2n-1)=n^2 \;\forall n\in N$

- A. 7
- B. 9
- C. 15
- D. 16 **← correct**

> **Why:** Put $n=4$ in the given result: $S_4=4^2=16$. Direct addition agrees: $1+3+5+7=16$. Option B, 9, is the sum of 3 terms ($n=3$). Option C, 15, is $16-1$, what is left if the $+1$ is dropped; the sum of 4 terms is exactly $4^2$.
>

**x4:pp-25-D-mcq5.** In an arithmetic series, if $a=2$, $d=4$ then $S_{15}=$

- A. 240
- B. 450 **← correct**
- C. 480
- D. 510

> **Why:** $S_{15}=\dfrac{15}{2}\left[2(2)+14(4)\right]=\dfrac{15}{2}(60)=450$. Using $15d$ in place of $(n-1)d=14d$ gives $\dfrac{15}{2}(64)=480$, the tempting option C.
>

**x4:pp-25-D-mcq6.** What is the sum of first two terms of an arithmetic-geometric sequence $T_n=(2n+1)\cdot 3^{n-1}$ $(n\in N)$?

- A. 5
- B. 11
- C. 18 **← correct**
- D. 23

> **Why:** $T_1=(3)(3^0)=3$ and $T_2=(5)(3^1)=15$, so $T_1+T_2=18$. Option A, 5, is only the arithmetic factor $2n+1$ of the second term; the geometric factor $3^{n-1}$ must also be multiplied in.
>

**x4:pp-25-D-mcq7.** For what value of $x$ geometric series $1+2x+4x^2+8x^3+\dots$ converges? $(r<1)$

- A. $\dfrac{1}{2}$
- B. $\dfrac{1}{4}$ **← correct**
- C. 1
- D. $\dfrac{2}{1}$

> **Why:** The common ratio is $r=2x$. The series converges when $|r|<1$, that is $|2x|<1$, so $-\dfrac12<x<\dfrac12$. Of the options only $x=\dfrac14$ lies in this interval (then $r=\dfrac12$). At $x=\dfrac12$ the ratio is $r=1$, which is not less than 1, so the series does not converge (option A). Options C and D give $r=2$ and $r=4$.
>


### Scenario set: 

**u04-s01-q1.** How many seats are there in the 10th row?

- A. $54$
- B. $88$
- C. $94$ **← correct**
- D. $100$

> **Why:** The rows form an A.P. with $a_1=40$, $d=6$. 
>

**u04-s01-q2.** Rows are numbered from the front. The first row that has more than $150$ seats is row number

- A. $19$
- B. $20$ **← correct**
- C. $21$
- D. $25$

> **Why:** Row $n$ has $40+6(n-1)$ seats. Row $19$ has $148$ seats, which is not more than $150$. 
>

**u04-s01-q3.** The total number of seats in the first $10$ rows is

- A. $400$
- B. $576$
- C. $640$
- D. $670$ **← correct**

> **Why:** 
>

**u04-s01-q4.** The total number of seats in all $25$ rows is

- A. $2800$ **← correct**
- B. $2875$
- C. $4600$
- D. $5600$

> **Why:** $a_{25}=40+24(6)=184$. 
>


### Scenario set: 

**u04-s02-q1.** The common ratio of the weekly downloads is

- A. $1.5$ **← correct**
- B. $2$
- C. $80$
- D. $160$

> **Why:** 
>

**u04-s02-q2.** The number of downloads in week $6$ will be

- A. $560$
- B. $1200$
- C. $1215$ **← correct**
- D. $1822.5$

> **Why:** 
>

**u04-s02-q3.** The total number of downloads in the first $5$ weeks is

- A. $1055$
- B. $2110$ **← correct**
- C. $2425$
- D. $3325$

> **Why:** 
>

**u04-s02-q4.** Weekly downloads first exceed $5000$ in week number

- A. $7$
- B. $8$
- C. $9$
- D. $10$ **← correct**

> **Why:** $a_n=160(1.5)^{n-1}$. Week $9$ gives $160(1.5)^8\approx4101$, which is below $5000$. 
>


### Scenario set: 

**u04-s03-q1.** The height of the $n$th rebound, in metres, is

- A. $18\left(\dfrac23\right)^{n-1}$
- B. $12\left(\dfrac23\right)^{n}$
- C. $18\left(\dfrac32\right)^{n}$
- D. $18\left(\dfrac23\right)^{n}$ **← correct**

> **Why:** The rebound heights $12,8,\dfrac{16}{3},\dots$ form a G.P. with ratio $\dfrac23$, and each is $\dfrac23$ of the previous height starting from $18$. 
>

**u04-s03-q2.** The height of the 4th rebound, in metres, is

- A. $\dfrac{64}{27}$
- B. $\dfrac{32}{9}$ **← correct**
- C. $\dfrac{16}{3}$
- D. $8$

> **Why:** 
>

**u04-s03-q3.** The sum of the heights of all the rebounds, in metres, is

- A. $36$ **← correct**
- B. $54$
- C. $72$
- D. $108$

> **Why:** The rebound heights form an infinite G.P. with $a_1=12$ and $r=\dfrac23$. 
>

**u04-s03-q4.** The total distance travelled by the ball before it comes to rest, in metres, is

- A. $54$
- B. $72$
- C. $90$ **← correct**
- D. $126$

> **Why:** The ball falls $18\,\mathrm{m}$ once. After that, every rebound height is travelled up and then down. 
>


### Scenario set: 

**u04-s04-q1.** The number of tiles in the 7th layer is

- A. $49$ **← correct**
- B. $56$
- C. $64$
- D. $98$

> **Why:** Layer $k$ is a $k$ by $k$ square, so it has $k^2$ tiles. 
>

**u04-s04-q2.** The total number of tiles in the first $12$ layers is written in sigma notation as

- A. $\displaystyle\sum_{k=1}^{12}k$
- B. $\displaystyle\sum_{k=1}^{12}k^{2}$ **← correct**
- C. $\displaystyle\sum_{k=1}^{12}2^{k}$
- D. $\displaystyle\sum_{k=1}^{12}2k$

> **Why:** Layer $k$ has $k^2$ tiles, and $k$ runs from $1$ to $12$.
>

**u04-s04-q3.** The total number of tiles in the first $12$ layers is

- A. $78$
- B. $144$
- C. $650$ **← correct**
- D. $6084$

> **Why:** 
>

**u04-s04-q4.** The total cost, in rupees, of all the tiles in the first $8$ layers is

- A. $36$
- B. $204$
- C. $512$
- D. $1296$ **← correct**

> **Why:** Layer $k$ has $k^2$ tiles at Rs. $k$ each, so its cost is $k\cdot k^2=k^3$. 
>


## Unit 5 — Division of polynomials

**u05-m001.** Which of the following is a polynomial?

- A. $x^{-2}+3x$
- B. $\sqrt{x}+2x^{2}$
- C. $x^{2}+\dfrac{4}{x}$
- D. $\sqrt3\,x^{2}-\pi x+4$ **← correct**

> **Why:** A polynomial has only whole-number exponents on its variables. The coefficients $\sqrt3$ and $\pi$ may be any numbers, and the exponents $2$, $1$, $0$ are whole numbers.
>
> **Common trap:** $x^{2}+\dfrac4x$ looks tidy, but $\dfrac4x=4x^{-1}$ has a negative exponent.
>

**u05-m002.** The degree of the polynomial $5x^{3}y^{2}-2xy+7$ is

- A. 2
- B. 3
- C. 5 **← correct**
- D. 6

> **Why:** Add the exponents inside each term: $x^{3}y^{2}$ gives $3+2=5$, $xy$ gives $2$ and $7$ gives $0$. The largest sum is $5$.
>
> **Common trap:** 3 is the highest single exponent, but with several variables the exponents in a term are added.
>

**u05-m003.** Which of the following is an irrational expression?

- A. $\sqrt3\,x^{2}-\pi$
- B. $\dfrac{-5x^{2}+4}{4}$
- C. $\dfrac{3}{\sqrt{x}}$ **← correct**
- D. $\dfrac{x^{2}+1}{x-5}$

> **Why:** $\dfrac{3}{\sqrt x}=3x^{-1/2}$ has a fractional exponent and cannot be written as $\dfrac{P(x)}{Q(x)}$ with polynomials $P$ and $Q$. The second is rational, the third and fourth are polynomials.
>

**u05-m004.** The degrees of the polynomials $0$ and $7$ are respectively

- A. $0$ and no degree
- B. no degree and $1$
- C. $0$ and $0$
- D. no degree and $0$ **← correct**

> **Why:** The zero polynomial has no degree, while a non-zero constant such as $7=7x^{0}$ has degree $0$.
>
> **Common trap:** The first option mixes up the zero polynomial with a non-zero constant.
>

**u05-m005.** The degree of the polynomial $(x^{2}+1)^{3}$ is

- A. 3
- B. 5
- C. 6 **← correct**
- D. 8

> **Why:** The highest power is $(x^{2})^{3}=x^{6}$, so the degree is $6$.
>
> **Common trap:** 5 comes from adding the exponents 2 and 3 instead of multiplying them.
>

**u05-m006.** In the division of one polynomial by another, the dividend is equal to

- A. quotient $\times$ divisor $-$ remainder
- B. quotient $\times$ remainder $+$ divisor
- C. quotient $\times$ divisor $+$ remainder **← correct**
- D. quotient $+$ divisor $+$ remainder

> **Why:** The division relation is $\text{dividend}=\text{quotient}\times\text{divisor}+\text{remainder}$, as in $p(x)=d(x)\,q(x)+r(x)$.
>

**u05-m007.** When $6x^{2}+x-12$ is divided by $2x-3$, the quotient is

- A. $3x-5$
- B. $6x+5$
- C. $3x+3$
- D. $3x+5$ **← correct**

> **Why:** $6x^{2}\div 2x=3x$; subtract $3x(2x-3)=6x^{2}-9x$ to get $10x-12$. Then $10x\div2x=5$; subtract $5(2x-3)=10x-15$ to leave remainder $3$. 
>
> **Common trap:** $3x+3$ confuses the remainder $3$ with the second term of the quotient.
>

**u05-m008.** Before dividing $x^{3}-8$ by $x-2$ by long division, the dividend is written as

- A. $x^{3}+0x^{2}+0x-8$ **← correct**
- B. $x^{3}+0x-8$
- C. $x^{3}+0x^{2}-8x+0$
- D. $x^{3}-2x^{2}-8$

> **Why:** Write the powers in descending order and insert each missing power with coefficient $0$: $x^{3}$, $x^{2}$ and $x$ must all appear.
>

**u05-m009.** A polynomial of degree 5 is divided by a polynomial of degree 2. The degree of the quotient is

- A. 2
- B. 3 **← correct**
- C. 5
- D. 7

> **Why:** Degrees subtract in division: the leading term of the quotient is of degree $5-2=3$.
>
> **Common trap:** 2 is the degree of the divisor; 7 comes from adding the degrees.
>

**u05-m010.** A polynomial is divided by $x^{2}+3$. Which of the following CANNOT be the remainder?

- A. $5$
- B. $2x-1$
- C. $x^{2}+1$ **← correct**
- D. $0$

> **Why:** The degree of the remainder must be less than the degree of the divisor, which is $2$. The expression $x^{2}+1$ has degree $2$, so it cannot be a remainder (it could still be divided by $x^{2}+3$ again).
>
> **Common trap:** $0$ is possible: it is the remainder when the divisor divides the polynomial completely.
>

**u05-m011.** The polynomial $2x^{3}+x^{2}-3x+4$ is divided by $x^{2}-1$. The remainder is

- A. $2x+1$
- B. $x-5$
- C. $-x+3$
- D. $-x+5$ **← correct**

> **Why:** $2x^{3}\div x^{2}=2x$; subtract $2x(x^{2}-1)=2x^{3}-2x$ to get $x^{2}-x+4$. Then $x^{2}\div x^{2}=1$; subtract $x^{2}-1$ to get $-x+5$, of degree less than $2$. 
>
> **Common trap:** $2x+1$ is the quotient, not the remainder.
>

**u05-m012.** The quotient on dividing $x^{3}-4x^{2}+x+6$ by $x-2$ is

- A. $x^{2}-2x-3$ **← correct**
- B. $x^{2}+2x-3$
- C. $x^{2}-2x+3$
- D. $x^{2}-3x-2$

> **Why:** $x^{3}\div x=x^{2}$, giving $-2x^{2}+x$; then $-2x^{2}\div x=-2x$, giving $-3x+6$; then $-3x\div x=-3$, leaving remainder $0$. 
>

**u05-m013.** On dividing a polynomial $p(x)$ by $x^{2}+1$ the quotient is $x-3$ and the remainder is $2x+5$. Then $p(x)$ is

- A. $x^{3}-3x^{2}+x-3$
- B. $x^{3}-3x^{2}+x+2$
- C. $x^{3}-3x^{2}+3x+2$ **← correct**
- D. $x^{3}-3x^{2}-x-8$

> **Why:** Use dividend $=$ quotient $\times$ divisor $+$ remainder. 
>
> **Common trap:** $x^{3}-3x^{2}+x-3$ leaves out the remainder; $x^{3}-3x^{2}-x-8$ subtracts it.
>

**u05-m014.** If a polynomial $p(x)$ is divided by $x-c$, where $c$ is a constant, the remainder is

- A. $p(-c)$
- B. $p(0)$
- C. $c$
- D. $p(c)$ **← correct**

> **Why:** This is the Remainder Theorem: $p(x)=(x-c)q(x)+r$, and putting $x=c$ gives $r=p(c)$.
>

**u05-m015.** The remainder when $x^{3}+2x^{2}-5x+1$ is divided by $x+4$ is

- A. $-11$ **← correct**
- B. $-3$
- C. $11$
- D. $77$

> **Why:** $x+4=x-(-4)$, so the remainder is $p(-4)$. 
>
> **Common trap:** $77$ is $p(4)$: the sign of $c$ in $x+4$ was ignored.
>

**u05-m016.** The remainder when $x^{3}-4x^{2}+2x-7$ is divided by $x-3$ is

- A. $-76$
- B. $-10$ **← correct**
- C. $-3$
- D. $10$

> **Why:** By the Remainder Theorem the remainder is $p(3)$. 
>
> **Common trap:** $-3$ drops the constant term $-7$.
>

**u05-m017.** The remainder when $3x^{3}-5x+2$ is divided by $x+2$ is

- A. $-32$
- B. $-12$ **← correct**
- C. $12$
- D. $16$

> **Why:** The remainder is $p(-2)$, since $x+2=x-(-2)$. 
>
> **Common trap:** $16$ is $p(2)$.
>

**u05-m018.** The remainder is $17$ when $x^{3}+kx^{2}-2x+1$ is divided by $x-2$. The value of $k$ is

- A. 2
- B. 3 **← correct**
- C. 4
- D. 5

> **Why:** The remainder is $p(2)$, so $p(2)=17$. 
>
> **Common trap:** 5 comes from using $p(-2)$ instead of $p(2)$.
>

**u05-m019.** When $x^{3}+ax+b$ is divided by $x-2$ the remainder is $6$, and when divided by $x+1$ the remainder is $3$. The value of $a-b$ is

- A. $-4$ **← correct**
- B. $-2$
- C. $0$
- D. $4$

> **Why:** $p(2)=6$ gives $8+2a+b=6$, so $2a+b=-2$. $p(-1)=3$ gives $-1-a+b=3$, so $b=a+4$. Then $2a+a+4=-2$, so $a=-2$ and $b=2$, and $a-b=-4$.
>
> **Common trap:** $4$ is $b-a$, and $-2$ is only the value of $a$.
>

**u05-m020.** A polynomial $p(x)$ leaves remainder $3$ when divided by $x+5$. Which of the following is true?

- A. $p(-5)=3$ **← correct**
- B. $p(-5)=-3$
- C. $p(3)=-5$
- D. $p(5)=3$

> **Why:** Dividing by $x+5=x-(-5)$ gives remainder $p(-5)$, so $p(-5)=3$.
>
> **Common trap:** $p(5)=3$ takes $c=5$ instead of $c=-5$.
>

**u05-m021.** The remainder is $7$ when $2x^{3}-px+4$ is divided by $x-1$. The value of $p$ is

- A. $-1$ **← correct**
- B. $1$
- C. $3$
- D. $5$

> **Why:** $p(1)=7$ gives $2-p+4=7$, so $p=-1$.
>
> **Common trap:** 5 comes from using $x=-1$.
>

**u05-m022.** A number $a$ is a zero of the polynomial $P(x)$ if and only if

- A. $P(x)=a$
- B. $P(a)=0$ **← correct**
- C. $P(0)=a$
- D. $P(-a)=0$

> **Why:** A zero of $P(x)$ is a root of $P(x)=0$, that is, a number $a$ with $P(a)=0$.
>

**u05-m023.** Which of the following is a zero of $p(x)=x^{3}-3x^{2}-x+3$?

- A. $-3$
- B. $-2$
- C. $2$
- D. $3$ **← correct**

> **Why:** Substitute each value: $p(-3)=-48$, $p(-2)=-15$, $p(2)=-3$ and $p(3)=27-27-3+3=0$. Only $3$ makes $p(x)$ zero.
>

**u05-m024.** The monic cubic polynomial whose zeros are $1$, $2$ and $-3$ is

- A. $x^{3}-6x^{2}+11x-6$
- B. $x^{3}+7x+6$
- C. $x^{3}-7x+6$ **← correct**
- D. $x^{3}-7x-6$

> **Why:** Multiply the factors $(x-1)(x-2)(x+3)$. 
>
> **Common trap:** $x^{3}-6x^{2}+11x-6=(x-1)(x-2)(x-3)$ has the zero $3$, not $-3$.
>

**u05-m025.** One zero of $x^{3}-6x^{2}+11x-6$ is $1$. The other two zeros are

- A. $1$ and $6$
- B. $-1$ and $-6$
- C. $-2$ and $-3$
- D. $2$ and $3$ **← correct**

> **Why:** Dividing by $x-1$ gives the quotient $x^{2}-5x+6=(x-2)(x-3)$, so the other zeros are $2$ and $3$.
>
> **Common trap:** $-2$ and $-3$ has the right product $6$ but the wrong sign: the sum of the zeros must be $+5$.
>

**u05-m026.** The table gives some values of a polynomial $p(x)$. From the table, the zeros of $p(x)$ are

- A. $-2$, $0$ and $2$ **← correct**
- B. $-1$ and $1$
- C. $-3$, $0$ and $3$
- D. $-3$ and $3$

> **Why:** A zero is a value of $x$ at which $p(x)=0$. The table shows $p(-2)=p(0)=p(2)=0$.
>
> **Common trap:** At $x=\pm3$ and $x=\pm1$ the values are $\pm15$ and $\mp3$, not zero.
>

**u05-m027.** A cubic polynomial can have at most how many linear factors?

- A. 1
- B. 2
- C. 3 **← correct**
- D. 4

> **Why:** A polynomial of degree three is a product of at most three linear factors, $f(x)=(x+a)(x+b)(x+c)$, so it has at most three zeros.
>

**u05-m028.** If $2$ is a zero of $2x^{3}+kx^{2}-x-6$, then $k$ is

- A. $-2$ **← correct**
- B. $2$
- C. $5$
- D. $8$

> **Why:** $p(2)=0$ gives $16+4k-2-6=0$, so $8+4k=0$ and $k=-2$.
>
> **Common trap:** $k=5$ comes from using $x=-2$.
>

**u05-m029.** By the Factor Theorem, $x+7$ is a factor of $p(x)$ if and only if

- A. $p(7)=0$
- B. $p(-7)=0$ **← correct**
- C. $p(0)=7$
- D. $p(0)=-7$

> **Why:** $x+7=x-(-7)$, so it is a factor exactly when $p(-7)=0$.
>
> **Common trap:** $p(7)=0$ ignores the sign: that test is for $x-7$.
>

**u05-m030.** Which of the following is a factor of $x^{3}-2x+1$?

- A. $x+2$
- B. $x+1$
- C. $x-1$ **← correct**
- D. $x-2$

> **Why:** Test each: $p(-2)=-3$, $p(-1)=2$, $p(2)=5$, but $p(1)=1-2+1=0$. So $x-1$ is a factor.
>

**u05-m031.** If $x+3$ is a factor of $x^{3}+2x^{2}-kx+6$, then $k$ equals

- A. $-1$
- B. $1$ **← correct**
- C. $5$
- D. $17$

> **Why:** The factor $x+3$ requires $p(-3)=0$. 
>
> **Common trap:** $17$ comes from testing $x=3$ instead of $x=-3$.
>

**u05-m032.** If $x-1$ and $x-2$ are factors of $x^{3}+ax^{2}+bx-6$, then $b$ equals

- A. $-11$
- B. $-6$
- C. $5$
- D. $11$ **← correct**

> **Why:** $p(1)=0$ gives $a+b=5$ and $p(2)=0$ gives $4a+2b=-2$, that is $2a+b=-1$. Subtracting, $a=-6$ and $b=11$.
>
> **Common trap:** $-6$ is the value of $a$, not $b$.
>

**u05-m033.** Which statement about a divisor and a factor of a polynomial is correct?

- A. A factor of a polynomial divides it with a non-zero remainder.
- B. A divisor leaves remainder zero only when it is a repeated factor.
- C. Every divisor of a polynomial is also a factor of it.
- D. A divisor of a polynomial is its factor when the remainder is zero. **← correct**

> **Why:** Every factor is a divisor, but a divisor is a factor only when it divides the polynomial completely, that is, with remainder zero.
>

**u05-m034.** A polynomial $p(x)$ satisfies $p(2)=0$ and $p(-3)=0$. Then $p(x)$ is divisible by

- A. $(x-2)(x+3)$ **← correct**
- B. $(x-2)(x-3)$
- C. $(x+2)(x+3)$
- D. $(x+2)(x-3)$

> **Why:** $p(2)=0$ makes $x-2$ a factor and $p(-3)=0$ makes $x+3$ a factor, so $(x-2)(x+3)$ divides $p(x)$.
>
> **Common trap:** $(x+2)(x-3)$ reverses both signs.
>

**u05-m035.** If $x+1$ is a factor of $(x+2)^{5}+(kx-3)$, then $k$ is

- A. $-2$ **← correct**
- B. $1$
- C. $2$
- D. $4$

> **Why:** Put $x=-1$: $(1)^{5}+(-k-3)=0$, so $-k-2=0$ and $k=-2$.
>
> **Common trap:** $k=2$ comes from a sign slip when substituting $x=-1$ into $kx$.
>

**u05-m036.** To factorise $x^{3}-4x^{2}+x+6$ by the Factor Theorem, the numbers $c$ tried in $x-c$ are taken from the factors, positive and negative, of

- A. $-4$, the coefficient of $x^{2}$
- B. $6$, the last term **← correct**
- C. $4$, the sum of the coefficients
- D. $1$, the leading coefficient

> **Why:** If $f(x)=(x+a)(x+b)(x+c)$, the product $abc$ equals the last term, so a linear factor can only use a divisor of the last term, here $6$.
>

**u05-m037.** The factors of $x^{3}+x^{2}-10x+8$ are

- A. $(x-1)(x+2)(x+4)$
- B. $(x-1)(x-2)(x-4)$
- C. $(x-1)(x-2)(x+4)$ **← correct**
- D. $(x+1)(x+2)(x-4)$

> **Why:** $f(1)=1+1-10+8=0$, so $x-1$ is a factor. Division gives $x^{2}+2x-8=(x-2)(x+4)$. 
>
> **Common trap:** $(x-1)(x+2)(x+4)$ has the right constant $8$ but expands to $x^{3}+5x^{2}+2x-8$.
>

**u05-m038.** Two linear factors of $x^{3}+x^{2}-5x+3$ are $x-1$ and $x+3$. The third linear factor is

- A. $x-3$
- B. $x+3$
- C. $x+1$
- D. $x-1$ **← correct**

> **Why:** The numbers in the three factors multiply to the last term: $(-1)(3)c=3$, so $c=-1$. The third factor is $x-1$, a repeated factor. 
>

**u05-m039.** $x-3$ is a factor of $2x^{3}-3x^{2}-11x+6$. The quadratic factor that remains is

- A. $2x^{2}+3x-2$ **← correct**
- B. $2x^{2}-3x-2$
- C. $2x^{2}+3x+2$
- D. $2x^{2}-9x+16$

> **Why:** Divide by $x-3$: the quotient terms are $2x^{2}$, then $3x$, then $-2$, with remainder $0$. 
>
> **Common trap:** $2x^{2}-9x+16$ is the quotient on dividing by $x+3$ (remainder $-42$), not by $x-3$.
>

**u05-m040.** The factorisation of $x^{3}-3x-2$ is

- A. $(x+1)(x+2)(x-1)$
- B. $(x+1)^{2}(x-2)$ **← correct**
- C. $(x-1)^{2}(x+2)$
- D. $(x+1)(x-1)(x-2)$

> **Why:** $f(-1)=-1+3-2=0$, so $x+1$ is a factor. Division gives $x^{2}-x-2=(x+1)(x-2)$. 
>
> **Common trap:** $(x-1)^{2}(x+2)$ expands to $x^{3}-3x+2$, with the wrong sign of the constant.
>

**u05-m041.** The cubic $x^{3}+px^{2}+qx-12$ has the linear factors $x-2$ and $x+3$. Its third linear factor is

- A. $x+6$
- B. $x-2$
- C. $x+2$ **← correct**
- D. $x-6$

> **Why:** The numbers in the three factors multiply to the last term: $(-2)(3)c=-12$, so $c=2$ and the third factor is $x+2$.
>
> **Common trap:** $x+6$ divides $-12$ by $-2$ only and ignores the factor $x+3$.
>

**u05-m042.** The height (in feet) of a ball after $t$ seconds is $h(t)=-16t^{2}+80t+5$. The height after $3$ seconds is

- A. $96$ ft
- B. $101$ ft **← correct**
- C. $197$ ft
- D. $389$ ft

> **Why:** Replace $t$ by $3$ (this is also the remainder on dividing $h(t)$ by $t-3$). 
>
> **Common trap:** $389$ takes $-16t^{2}$ as $+144$; $96$ leaves out the $5$ ft starting height.
>

**u05-m043.** The area of a rectangular plot is $(x^{2}+11x+28)\,\mathrm{m^{2}}$ and its length is $(x+7)\,\mathrm{m}$. For $x=3$, the perimeter of the plot is

- A. $17\,\mathrm{m}$
- B. $34\,\mathrm{m}$ **← correct**
- C. $49\,\mathrm{m}$
- D. $70\,\mathrm{m}$

> **Why:** $x^{2}+11x+28=(x+4)(x+7)$, so the width is $x+4$. For $x=3$: length $10$ m and width $7$ m. 
>
> **Common trap:** $17$ m is the semi-perimeter, and $70$ is the area.
>

**u05-m044.** For the ball with $h(t)=-16t^{2}+80t+5$, the value $h(4)=69$ is also the remainder when $h(t)$ is divided by

- A. $t-5$
- B. $t-69$
- C. $t+4$
- D. $t-4$ **← correct**

> **Why:** By the Remainder Theorem, the remainder on dividing by $t-4$ is $h(4)$.
>
> **Common trap:** $t+4$ would give the remainder $h(-4)$.
>

**u05-m045.** The volume of a rectangular solid is 48 cubic units. Its width is twice its height and its length is 4 units more than its height. The length is

- A. 2 units
- B. 4 units
- C. 6 units **← correct**
- D. 8 units

> **Why:** Let the height be $h$. Then $h\cdot2h\cdot(h+4)=48$, so $h^{3}+4h^{2}-24=0$. By trial, $h=2$ gives $8+16-24=0$, and the quotient $h^{2}+6h+12$ has no real zeros. So the height is 2, the width is 4 and the length is $2+4=6$ units.
>
> **Common trap:** 2 units is the height, and 4 units is the width.
>

**x5:review-5-q1-i.** Factors of $-2-x+x^{2}$ are:

- A. $(x-2)(x-1)$
- B. $(x+1)(x+2)$
- C. $(x+2)(x-1)$
- D. $(x+1)(x-2)$ **← correct**

> **Why:** Write in descending powers: $x^{2}-x-2$. Find two numbers with product $-2$ and sum $-1$: they are $-2$ and $+1$.  Option (a) has product $+2$ and option (c) has sum $+1$, so neither is correct.
>

**x5:review-5-q1-ii.** Divide $9y^{2}+9y-10$ by $3y-2$, then remainder is:

- A. 0 **← correct**
- B. 1
- C. 2
- D. 3

> **Why:** By the Remainder Theorem the remainder is the value at $y=\tfrac23$, where $3y-2=0$.  So $3y-2$ divides exactly (the quotient is $3y+5$) and the remainder is $0$.
>

**x5:review-5-q1-iii.** $\dfrac{x^{2}-x-9}{x-3}=x+2+\dfrac{?}{x-3}$

- A. $-27$
- B. $-3$ **← correct**
- C. $\dfrac{3}{x-3}+x+2$
- D. $3$

> **Why:** The numerator over the denominator is the quotient plus remainder over divisor. The remainder is $p(3)$ with $p(x)=x^{2}-x-9$.  Check: $(x+2)(x-3)=x^{2}-x-6$, and $x^{2}-x-9=(x^{2}-x-6)-3$, so the missing numerator is $-3$.
>

**x5:review-5-q1-iv.** If $3x^{3}-2x^{2}+5$ is divided by $x+1$, then $x+1$ will be its:

- A. divisor as well as factor **← correct**
- B. dividend
- C. quotient
- D. remainder

> **Why:** $x+1$ is the polynomial we divide by, so it is the divisor. Test whether it is also a factor: the remainder is the value at $x=-1$.  The remainder is $0$, so $x+1$ divides completely: it is a divisor as well as a factor. It is not the dividend, the quotient or the remainder.
>

**x5:review-5-q1-v.** If $2$ is a zero of the polynomial $x^{3}+5x^{2}-4x+k$, then the value of $k$ will be:

- A. $-4$
- B. $-20$ **← correct**
- C. $20$
- D. $0$

> **Why:** A zero $a$ satisfies $P(a)=0$, so put $x=2$ equal to zero. 
>

**x5:review-5-q1-vi.** If $x-b$ is the factor of $q(x)$, then $q(b)$ is:

- A. factor
- B. divisor
- C. remainder **← correct**
- D. dividend

> **Why:** By the Remainder Theorem $q(b)$ is the remainder when $q(x)$ is divided by $x-b$. Since $x-b$ is a factor, this remainder is $0$. $q(b)$ is a number, not a polynomial, so it cannot be the factor, the divisor ($x-b$ is the divisor) or the dividend ($q(x)$ is the dividend). It is the remainder.
>

**x5:review-5-q1-vii.** If the expression $2x^{3}+3px^{2}-4x$ has a remainder of $4$ when divided by $x+2$, then $p=$

- A. $-2$
- B. $1$ **← correct**
- C. $-1$
- D. $0$

> **Why:** The remainder on dividing by $x+2$ is the value at $x=-2$, and it is given as $4$.  
>

**x5:review-5-q1-viii.** If $f(x)$ is divided by $x-2$, then remainder is $12$. What is $f(2)$?

- A. $-12$
- B. $f(-2)$
- C. $12$ **← correct**
- D. zero

> **Why:** By the Remainder Theorem the remainder on dividing by $x-2$ is $f(2)$, so $f(2)=12$. $f(-2)$ would be the remainder for the divisor $x+2$, so option (b) is not correct.
>

**x5:pp-26-B-mcq14.** In polynomial division, degree of remainder is:

- A. Greater
- B. Equal
- C. Less than divisor **← correct**
- D. Infinite

> **Why:** In the division algorithm $\text{dividend}=\text{divisor}\times\text{quotient}+\text{remainder}$, the division stops only when the remainder is $0$ or has a degree smaller than the degree of the divisor. So the remainder is always of lower degree than the divisor. Options A and B would mean the remainder could still be divided by the divisor, so the division would not be finished. Option D is meaningless for a polynomial.
>

**x5:pp-26-B-mcq15.** If $(x-2)$ is factor of $f(x)$, then $f(2)=$

- A. $-2$
- B. 0 **← correct**
- C. 1
- D. 2

> **Why:** By the Factor Theorem, $(x-a)$ is a factor of $f(x)$ exactly when $f(a)=0$. Here $a=2$, so $f(2)=0$. Option A, $-2$, is the tempting wrong choice: it would come from $f(-2)$, which belongs to the factor $(x+2)$. The factor $(x-2)$ vanishes at $x=2$, not at $x=-2$.
>

**x5:pp-26-D-mcq9.** If a cubic polynomial is divided by a linear polynomial (containing same variable), the degree of remainder will be:

- A. 0 **← correct**
- B. 1
- C. 2
- D. 3

> **Why:** The remainder has a degree smaller than the divisor. The divisor is linear (degree $1$), so the remainder has degree less than $1$, that is degree $0$: it is a constant (possibly $0$). For example $P(x)$ divided by $x-c$ leaves the constant $P(c)$. Option B, degree $1$, is the tempting wrong choice because it is the degree of the divisor; a remainder of degree $1$ could still be divided by the linear divisor.
>

**x5:pp-26-D-mcq10.** Using factor theorem if $f(a)=0$ then:

- A. $f(a)$ is a factor
- B. a is factor
- C. $(x-a)$ is factor **← correct**
- D. $(x+a)$ is factor

> **Why:** The Factor Theorem says: if $f(a)=0$, then $(x-a)$ is a factor of $f(x)$ (and conversely). Option D, $(x+a)$, is the usual trap: it is the factor when $f(-a)=0$. Options A and B are not factors at all: $f(a)$ is a number and $a$ is a number, while a factor of a polynomial is itself a polynomial.
>

**x5:pp-25-B-mcq10.** In signal processing, $P(x)$ represents a signal. If $P(-1)=0$, then the signal has:

- A. A zero at $x=-1$ **← correct**
- B. Unstablity
- C. Periodicity
- D. Error

> **Why:** If $P(-1)=0$, then $x=-1$ is a zero (root) of $P(x)$, because a zero of a polynomial is a number $a$ with $P(a)=0$. By the Factor Theorem, $(x+1)$ is then a factor of $P(x)$. Option B, C and D describe the signal, not the polynomial: the value $P(-1)=0$ says nothing about stability, periodicity or error. The only statement it proves is that $P$ has a zero at $x=-1$.
>

**x5:pp-25-D-mcq10.** The division of $2x^3-5x^2+3x-1$ by $(x-2)$ gives remainder:

- A. -3
- B. 0
- C. 5
- D. 1 **← correct**

> **Why:** By the Remainder Theorem the remainder on dividing by $x-2$ is $P(2)$.  The remainder is $1$, not $0$, so $x-2$ is not a factor (option B is wrong). Substituting $x=-2$ instead of $x=2$ would be the mistake of dividing by $x+2$.
>


### Scenario set: 

**u05-s01-q1.** The polynomial $V(x)$ is a

- A. bi-quadratic polynomial
- B. linear polynomial
- C. quadratic polynomial
- D. cubic polynomial **← correct**

> **Why:** The highest power of $x$ in $V(x)$ is $x^{3}$, so its degree is $3$ and it is a cubic polynomial.
>

**u05-s01-q2.** The volume of the tank for $x=2$ is

- A. $87\,\mathrm{m^{3}}$
- B. $90\,\mathrm{m^{3}}$
- C. $105\,\mathrm{m^{3}}$ **← correct**
- D. $210\,\mathrm{m^{3}}$

> **Why:** 
>

**u05-s01-q3.** The remainder when $V(x)$ is divided by $x+2$ is

- A. $-3$ **← correct**
- B. $3$
- C. $15$
- D. $105$

> **Why:** The remainder is $V(-2)$. 
>

**u05-s01-q4.** Since the height is $(x+1)$, the length and the width of the tank are

- A. $x+3$ and $x+5$ **← correct**
- B. $x+4$ and $x+4$
- C. $x+1$ and $x+7$
- D. $x+2$ and $x+6$

> **Why:** $V(-1)=-1+9-23+15=0$, so $x+1$ is a factor. Dividing gives $x^{2}+8x+15=(x+3)(x+5)$. 
>


### Scenario set: 

**u05-s02-q1.** The value $h(0)=25$ means that the ball

- A. is thrown with a speed of 25 m/s
- B. was thrown from a height of 25 m **← correct**
- C. reaches a maximum height of 25 m
- D. hits the ground after 25 s

> **Why:** At $t=0$ the ball has just been thrown, so $h(0)=25$ m is the starting height, the height of the platform.
>

**u05-s02-q2.** The remainder when $h(t)$ is divided by $t-3$ is

- A. $25$
- B. $40$ **← correct**
- C. $45$
- D. $130$

> **Why:** The remainder is $h(3)$. 
>

**u05-s02-q3.** Which of the following is a factor of $h(t)$?

- A. $t-4$
- B. $t-1$
- C. $t-5$ **← correct**
- D. $t+5$

> **Why:** By the Factor Theorem, $t-c$ is a factor when $h(c)=0$. The table gives $h(5)=0$, so $t-5$ is a factor, while $h(4)=25$ and $h(1)=40$ are not zero.
>

**u05-s02-q4.** On dividing $h(t)$ by $t-5$ the quotient is

- A. $-5t+5$
- B. $5t+5$
- C. $-5t-25$
- D. $-5t-5$ **← correct**

> **Why:** $-5t^{2}\div t=-5t$, leaving $-5t+25$; then $-5t\div t=-5$, leaving remainder $0$. 
>


## Unit 6 — Permutation and combination

**u06-m001.** A coin is tossed and a die is rolled together. The total number of possible outcomes is

- A. $8$
- B. $12$ **← correct**
- C. $36$
- D. $64$

> **Why:** Every outcome of the coin goes with every outcome of the die, so the rule of product gives 2\times6=12
>
> **Common trap:** Adding the outcomes ($2+6=8$) instead of multiplying them.
>

**u06-m002.** If three things can happen in $m$, $n$ and $p$ ways respectively, the number of ways the triplet can happen together is

- A. $m+n+p$
- B. $(m+n+p)!$
- C. $m!\,n!\,p!$
- D. $m\times n\times p$ **← correct**

> **Why:** By the rule of product (three events) the numbers of ways multiply: $mnp$.
>
> **Common trap:** $m+n+p$ is for alternative events, not events that happen one after another.
>

**u06-m003.** A canteen offers 4 kinds of starter, 5 kinds of main dish and 3 kinds of dessert. A meal has one item of each kind. The number of different meals is

- A. $12$
- B. $20$
- C. $60$ **← correct**
- D. $64$

> **Why:** Three stages, one after another, so multiply the choices. 4\times5\times3=60
>
> **Common trap:** Adding the choices ($4+5+3=12$) instead of multiplying.
>

**u06-m004.** A PIN has 4 digits, each chosen from $0,1,2,\dots,9$, and digits may be repeated. The number of possible PINs is

- A. $40$
- B. $210$
- C. $5040$
- D. $10\,000$ **← correct**

> **Why:** Each of the 4 places can be filled in 10 ways independently. 10\times10\times10\times10=10^{4}=10000
>
> **Common trap:** $5040={}^{10}P_4$ is the count when digits must be distinct; repetition is allowed here.
>

**u06-m005.** The value of $0!$ is

- A. $1$ **← correct**
- B. $0$
- C. $-1$
- D. not defined

> **Why:** By definition $0!=1$, which agrees with $(n+1)!=(n+1)\,n!$ and ${}^{n}P_n=n!$.
>
> **Common trap:** $0$, from thinking that nothing multiplied together gives zero.
>

**u06-m006.** Which of the following statements is correct?

- A. $0!=0$
- B. $(2+3)!=2!+3!$
- C. $(2\times3)!=2!\times3!$
- D. $5!=5\times4!$ **← correct**

> **Why:** $n!=n\,(n-1)!$ always holds. A factorial does not distribute over a sum or a product: $(2+3)!=120$ but $2!+3!=8$, and $(2\times3)!=720$ but $2!\,3!=12$.
>
> **Common trap:** $(2\times3)!=2!\times3!$ treats a factorial as if it distributes over a product.
>

**u06-m007.** The value of $\dfrac{10!}{7!}$ is

- A. $720$ **← correct**
- B. $5040$
- C. $30\,240$
- D. $604\,800$

> **Why:** Write $10!=10\times9\times8\times7!$ and cancel $7!$. \dfrac{10!}{7!}=10\times9\times8=720
>
> **Common trap:** $30240=10\times9\times8\times7\times6$ uses five factors; only $10-7=3$ factors are needed.
>

**u06-m008.** For $n\ge2$, $\dfrac{(n+1)!}{(n-1)!}$ is equal to

- A. $n^{2}+n$ **← correct**
- B. $n^{2}-n$
- C. $n+2$
- D. $n^{2}+1$

> **Why:** Write $(n+1)!=(n+1)\,n\,(n-1)!$ and cancel $(n-1)!$. \dfrac{(n+1)!}{(n-1)!}=(n+1)\,n=n^{2}+n
>
> **Common trap:** $n^2-n$ comes from $\dfrac{n!}{(n-2)!}$, a similar but different ratio.
>

**u06-m009.** If $n!=56\,(n-2)!$ then $n$ equals

- A. $7$
- B. $8$ **← correct**
- C. $9$
- D. $56$

> **Why:** Since $n!=n(n-1)(n-2)!$, the equation becomes $n(n-1)=56$. n^{2}-n-56=0\ \Rightarrow\ (n-8)(n+7)=0\ \Rightarrow\ n=8
>
> **Common trap:** $n=7$ gives $n(n-1)=42$, not 56.
>

**u06-m010.** In which of the following is a permutation, and not a combination, required?

- A. Choosing 5 players for a team from 12
- B. Choosing 3 members of a committee from 8 members
- C. Choosing 4 books to carry from a shelf of 10
- D. Choosing a president, a vice-president and a secretary from 8 members **← correct**

> **Why:** A permutation is needed when order matters. Three different posts are filled, so swapping two people gives a different result. In the other three cases the selected group is the same whatever the order.
>
> **Common trap:** A committee of 3 looks similar but its members have no ranks, so order does not matter.
>

**u06-m011.** How many 4-digit numbers with distinct digits can be formed from the digits $1,2,3,4,5,6,7$?

- A. $35$
- B. $210$
- C. $840$ **← correct**
- D. $2401$

> **Why:** Four places are filled from 7 digits without repetition. {}^{7}P_4=7\times6\times5\times4=840
>
> **Common trap:** $2401=7^4$ allows repeated digits.
>

**u06-m012.** How many 3-digit numbers greater than 500 can be formed from the digits $1,2,3,4,5,6,7$ if no digit is repeated?

- A. $60$
- B. $90$ **← correct**
- C. $120$
- D. $147$

> **Why:** The first digit can be 5, 6 or 7 (3 ways). The other two places are filled from the 6 remaining digits in order. 3\times6\times5=90
>
> **Common trap:** $4\times6\times5=120$ wrongly counts 4 as a possible first digit.
>

**u06-m013.** The number of permutations of $n$ distinct objects taken $r$ at a time is

- A. $\dfrac{n!}{(n-r)!}$ **← correct**
- B. $\dfrac{n!}{r!}$
- C. $\dfrac{n!}{r!\,(n-r)!}$
- D. $\dfrac{(n-r)!}{n!}$

> **Why:** ${}^{n}P_r=n(n-1)\cdots(n-r+1)=\dfrac{n!}{(n-r)!}$.
>
> **Common trap:** $\dfrac{n!}{r!\,(n-r)!}$ is the formula for ${}^nC_r$.
>

**u06-m014.** The number of ways of arranging all $n$ distinct objects, ${}^{n}P_{n}$, equals

- A. $1$
- B. $n$
- C. $(n-1)!$
- D. $n!$ **← correct**

> **Why:** Putting $r=n$ gives ${}^{n}P_n=\dfrac{n!}{0!}=n!$.
>
> **Common trap:** $(n-1)!$ is the count for a circular arrangement.
>

**u06-m015.** In how many ways can 3 people out of 9 be seated in a row of 3 chairs?

- A. $27$
- B. $84$
- C. $252$
- D. $504$ **← correct**

> **Why:** Order matters, so use ${}^{n}P_r$. {}^{9}P_3=9\times8\times7=504
>
> **Common trap:** $84={}^9C_3$ ignores the order of seating.
>

**u06-m016.** For $0\le r\le n$, the ratio $\dfrac{{}^{n}P_{r}}{{}^{n}C_{r}}$ is equal to

- A. $r!$ **← correct**
- B. $(n-r)!$
- C. $n!$
- D. $\dfrac{1}{r!}$

> **Why:** Because ${}^{n}C_r\times r!={}^{n}P_r$, dividing gives $r!$.
>
> **Common trap:** $\dfrac1{r!}$ is the inverse ratio ${}^nC_r/{}^nP_r$.
>

**u06-m017.** Five different books are arranged on a shelf so that two particular books are always together. The number of arrangements is

- A. $12$
- B. $24$
- C. $48$ **← correct**
- D. $120$

> **Why:** Treat the two books as one block: 4 objects can be arranged in $4!$ ways, and the two books can swap inside the block in $2!$ ways. 4!\times2!=24\times2=48
>
> **Common trap:** $24$ forgets that the two books can change places inside the block.
>

**u06-m018.** The number of distinct arrangements of all the letters of the word LEVEL is

- A. $15$
- B. $30$ **← correct**
- C. $60$
- D. $120$

> **Why:** There are 5 letters: L twice, E twice and V once. \dfrac{5!}{2!\,2!}=\dfrac{120}{4}=30
>
> **Common trap:** $\dfrac{5!}{2!}=60$ corrects for only one repeated letter.
>

**u06-m019.** How many different arrangements of the letters of the word BANANA can be made using all the letters?

- A. $20$
- B. $30$
- C. $36$
- D. $60$ **← correct**

> **Why:** BANANA has 6 letters: A three times, N twice and B once. \dfrac{6!}{3!\,2!}=\dfrac{720}{12}=60
>
> **Common trap:** Dividing by $3!\,3!$ gives $20$, but the letters A and N are repeated 3 and 2 times, so the divisor is $3!\,2!=12$.
>

**u06-m020.** The number of arrangements of all the letters of the word STATISTICS is

- A. $12\,600$
- B. $25\,200$
- C. $50\,400$ **← correct**
- D. $100\,800$

> **Why:** STATISTICS has 10 letters: S three times, T three times, I twice, A once and C once. \dfrac{10!}{3!\,3!\,2!}=\dfrac{3628800}{72}=50400
>
> **Common trap:** Dividing by an extra $2!$ for a letter that is not repeated gives $25200$.
>

**u06-m021.** Compared with the number of arrangements of the letters of BAKE, the number of arrangements of all the letters of BOOK is

- A. the same
- B. half as many **← correct**
- C. twice as many
- D. one quarter as many

> **Why:** BAKE has $4!=24$ arrangements. BOOK has the letter O twice, so it has $\dfrac{4!}{2!}=12$, which is half of 24.
>
> **Common trap:** 'The same' ignores that swapping the two O's does not give a new word.
>

**u06-m022.** The number of ways of arranging $n$ distinct objects round a circle is

- A. $\dfrac{n!}{2}$
- B. $n!$
- C. $(n+1)!$
- D. $(n-1)!$ **← correct**

> **Why:** Rotating a circular arrangement gives the same arrangement, so one object can be fixed and the other $n-1$ arranged: $(n-1)!$.
>
> **Common trap:** $n!$ is for a straight line.
>

**u06-m023.** In how many ways can 6 people sit round a circular table?

- A. $60$
- B. $120$ **← correct**
- C. $720$
- D. $5040$

> **Why:** For circular arrangements use $(n-1)!$. (6-1)!=5!=120
>
> **Common trap:** $6!=720$ is the count for a row.
>

**u06-m024.** Five different beads are strung on a ring that can be flipped over, so clockwise and anticlockwise orders are the same. The number of different arrangements is

- A. $12$ **← correct**
- B. $24$
- C. $60$
- D. $120$

> **Why:** When the circle can be flipped, the number is $\dfrac{(n-1)!}{2}$. \dfrac{(5-1)!}{2}=\dfrac{24}{2}=12
>
> **Common trap:** $24=4!$ is the answer when flipping is not allowed.
>

**u06-m025.** Four boys and four girls sit round a table so that boys and girls sit alternately. The number of seatings is

- A. $24$
- B. $36$
- C. $72$
- D. $144$ **← correct**

> **Why:** Seat the 4 boys round the table first: $3!$ ways. The 4 girls then take the 4 gaps in $4!$ ways. 3!\times4!=6\times24=144
>
> **Common trap:** $4!\times4!=576$ fixes a first seat, which does not exist on a circle; $72$ halves the answer wrongly.
>

**u06-m026.** Why is the number of circular arrangements of $n$ distinct objects $(n-1)!$ and not $n!$?

- A. Rotating all the objects by one place gives the same arrangement, so each arrangement is counted $n$ times in $n!$ **← correct**
- B. Two objects are always alike on a circle
- C. One object is always removed from the circle
- D. Clockwise and anticlockwise orders are counted as the same

> **Why:** Each circular arrangement has $n$ rotations that look identical, so $\dfrac{n!}{n}=(n-1)!$. Flipping the circle over gives a further division by 2 only in the special case of a ring that can be turned over.
>
> **Common trap:** The clockwise and anticlockwise statement describes the $\dfrac{(n-1)!}{2}$ rule, not the basic circular rule.
>

**u06-m027.** Five people sit round a table. Two of them, Sara and Hina, insist on sitting next to each other. The number of seatings is

- A. $12$ **← correct**
- B. $24$
- C. $48$
- D. $120$

> **Why:** Treat Sara and Hina as one block, giving 4 units round the table: $(4-1)!=3!$ ways. The two can swap inside the block: $2!$ ways. 3!\times2!=12
>
> **Common trap:** $24=4!$ uses the linear formula for 4 units.
>

**u06-m028.** Using the book's method of encryption, a message word has 5 different letters. The number of possible encrypted words (rearrangements) is

- A. $25$
- B. $60$
- C. $120$ **← correct**
- D. $720$

> **Why:** The letters are rearranged by a permutation, and 5 different letters can be arranged in $5!$ ways. 5!=120
>
> **Common trap:** $720=6!$ comes from using $n+1$ letters.
>

**u06-m029.** In the book's labelling of PAK ($P=1$, $A=2$, $K=3$), the encrypted word KPA corresponds to the labels

- A. $(1,\ 3,\ 2)$
- B. $(3,\ 1,\ 2)$ **← correct**
- C. $(2,\ 3,\ 1)$
- D. $(3,\ 2,\ 1)$

> **Why:** Read the label of each letter of KPA in order: $K=3$, $P=1$, $A=2$, giving $(3,1,2)$.
>
> **Common trap:** $(3,2,1)$ is the word KAP.
>

**u06-m030.** The word MATH is labelled $M=1$, $A=2$, $T=3$, $H=4$. A message is encrypted as the labels $(3,\ 1,\ 4,\ 2)$. The encrypted word is

- A. MATH
- B. THMA
- C. HTAM
- D. TMHA **← correct**

> **Why:** Replace each label by its letter: $3\to T$, $1\to M$, $4\to H$, $2\to A$, giving TMHA. Putting the labels back in the order $1,2,3,4$ decrypts it to MATH.
>
> **Common trap:** Reading the labels in the natural order $1,2,3,4$ gives MATH, which is the decrypted word, not the encrypted one.
>

**u06-m031.** A selection of $r$ objects from $n$ distinct objects in which the order of the chosen objects does not matter is called a

- A. combination **← correct**
- B. permutation
- C. factorial
- D. circular permutation

> **Why:** By definition, a selection in which order is not important is a combination, written ${}^{n}C_r$.
>
> **Common trap:** A permutation is an arrangement in a definite order.
>

**u06-m032.** If ${}^{12}P_3=1320$, then ${}^{12}C_3$ equals

- A. $110$
- B. $220$ **← correct**
- C. $440$
- D. $660$

> **Why:** Use ${}^{n}C_r\times r!={}^{n}P_r$ with $r!=3!=6$. {}^{12}C_3=\dfrac{1320}{6}=220
>
> **Common trap:** Dividing by $3$ instead of $3!$ gives $440$; $110$ comes from dividing by $12$.
>

**u06-m033.** An ice-cream shop has 7 flavours. In how many ways can a customer choose 3 different flavours for a bowl, the order of the scoops not mattering?

- A. $14$
- B. $21$
- C. $35$ **← correct**
- D. $210$

> **Why:** Order does not matter, so use ${}^{n}C_r$. {}^{7}C_3=\dfrac{7\times6\times5}{3!}=35
>
> **Common trap:** $210={}^7P_3$ counts the order of the scoops.
>

**u06-m034.** A coach must select 11 players from a squad of 15. The number of ways is

- A. $455$
- B. $1365$ **← correct**
- C. $2730$
- D. $32\,760$

> **Why:** Use symmetry: ${}^{15}C_{11}={}^{15}C_{4}$. {}^{15}C_{4}=\dfrac{15\times14\times13\times12}{4!}=1365
>
> **Common trap:** $455={}^{15}C_3$ comes from using $15-11=3$ by mistake.
>

**u06-m035.** Which of the following is equal to ${}^{25}C_{20}$?

- A. ${}^{25}C_{15}$
- B. ${}^{25}C_{5}$ **← correct**
- C. ${}^{25}P_{5}$
- D. ${}^{20}C_{5}$

> **Why:** By symmetry ${}^{n}C_r={}^{n}C_{n-r}$, so ${}^{25}C_{20}={}^{25}C_{5}$.
>
> **Common trap:** ${}^{25}P_5$ differs from ${}^{25}C_5$ by the factor $5!$.
>

**u06-m036.** If ${}^{n}C_2=28$, then $n$ equals

- A. $8$ **← correct**
- B. $9$
- C. $14$
- D. $28$

> **Why:** ${}^{n}C_2=\dfrac{n(n-1)}{2}=28$, so $n(n-1)=56$. (n-8)(n+7)=0\ \Rightarrow\ n=8
>
> **Common trap:** $n=9$ gives ${}^9C_2=36$ and $n=14$ gives ${}^{14}C_2=91$.
>

**u06-m037.** From 5 men and 4 women a committee of 3 men and 2 women is to be formed. The number of ways is

- A. $16$
- B. $20$
- C. $60$ **← correct**
- D. $126$

> **Why:** Choose the men and the women separately and multiply. {}^{5}C_3\times{}^{4}C_2=10\times6=60
>
> **Common trap:** Adding ($10+6=16$) instead of multiplying the two selections.
>

**u06-m038.** A paper has 10 questions and a student must answer 7, including the first two, which are compulsory. The number of ways to choose the questions is

- A. $8$
- B. $28$
- C. $56$ **← correct**
- D. $120$

> **Why:** After the two compulsory questions, 5 more are chosen from the remaining 8. {}^{8}C_5=56
>
> **Common trap:** $120={}^{10}C_7$ ignores the compulsory questions.
>

**u06-m039.** A team of 4 is chosen from 10 people and must include one particular person. The number of ways is

- A. $84$ **← correct**
- B. $126$
- C. $210$
- D. $5040$

> **Why:** The particular person is already chosen, so 3 more are chosen from the other 9. {}^{9}C_3=84
>
> **Common trap:** $210={}^{10}C_4$ ignores the condition.
>

**u06-m040.** The value of ${}^{9}C_{4}+{}^{9}C_{3}$ is

- A. $84$
- B. $126$
- C. $210$ **← correct**
- D. $252$

> **Why:** Use ${}^{n}C_r+{}^{n}C_{r-1}={}^{n+1}C_r$. {}^{9}C_4+{}^{9}C_3={}^{10}C_4=210
>
> **Common trap:** $252={}^{10}C_5$ takes the wrong lower index.
>

**u06-m041.** For any positive integer $n$, ${}^{n}C_{1}$ is equal to

- A. $1$
- B. $n-1$
- C. $n$ **← correct**
- D. $n!$

> **Why:** Choosing 1 object out of $n$ can be done in $n$ ways: $\dbinom{n}{1}=\dfrac{n!}{1!\,(n-1)!}=n$.
>
> **Common trap:** ${}^nC_1=n$, whereas ${}^nC_n=1$.
>

**u06-m042.** Which of the following is NOT equal to ${}^{n}C_{r}$?

- A. $\dfrac{n!}{r!\,(n-r)!}$
- B. ${}^{n}C_{n-r}$
- C. $\dfrac{{}^{n}P_{r}}{r!}$
- D. $\dfrac{n!}{(n-r)!}$ **← correct**

> **Why:** $\dfrac{n!}{(n-r)!}$ is ${}^{n}P_r$. The other three are forms of ${}^{n}C_r$ by the formula, by symmetry, and from ${}^nC_r\times r!={}^nP_r$.
>
> **Common trap:** Missing the factor $r!$ in the denominator turns ${}^nC_r$ into ${}^nP_r$.
>

**u06-m043.** The number of ways of choosing a captain and a vice-captain from $n$ players is how many times the number of ways of choosing a pair of players?

- A. $2$ **← correct**
- B. $1$
- C. $3$
- D. $n$

> **Why:** A captain and vice-captain is an ordered choice: ${}^{n}P_2=n(n-1)$. A pair is ${}^{n}C_2=\dfrac{n(n-1)}{2}$. The ratio is $2=2!$.
>
> **Common trap:** $1$ would be right only if order did not matter.
>

**u06-m044.** Five boys and three girls stand in a row so that the three girls are always together. The number of arrangements is

- A. $720$
- B. $2160$
- C. $4320$ **← correct**
- D. $8640$

> **Why:** Treat the three girls as one block: 6 objects (5 boys and the block) can be arranged in $6!$ ways, and the girls can be arranged in the block in $3!$ ways. 6!\times3!=720\times6=4320
>
> **Common trap:** $6!=720$ forgets the arrangements of the girls within the block.
>

**u06-m045.** The definition $0!=1$ is chosen because

- A. it makes ${}^{n}C_{0}$ equal to $0$
- B. it keeps $(n+1)!=(n+1)\,n!$ true for $n=0$ and makes ${}^{n}P_n=n!$ **← correct**
- C. zero objects can be arranged in $0$ ways
- D. factorial is defined only for positive integers

> **Why:** With $n=0$, $(0+1)!=1\times0!$ gives $0!=1$, and ${}^{n}P_n=\dfrac{n!}{0!}=n!$ needs $0!=1$.
>
> **Common trap:** Factorial is defined for $0$ by convention, chosen so that the formulas still work.
>

**u06-m046.** Factorial notation $n!$ was introduced in 1808 by

- A. Blaise Pascal
- B. Leonhard Euler
- C. Christian Kramp **← correct**
- D. Carl Gauss

> **Why:** The book credits the French mathematician Christian Kramp with introducing the notation $n!$ in 1808.
>
> **Common trap:** Pascal is linked with the triangle of binomial coefficients, not the factorial symbol.
>

**u06-m047.** How many 5-digit even numbers with distinct digits can be formed from the digits $1,2,\dots,9$?

- A. $3024$
- B. $6720$ **← correct**
- C. $7560$
- D. $15\,120$

> **Why:** The last digit is even (2, 4, 6 or 8): 4 ways. The first four places are filled from the other 8 digits in order. 4\times{}^{8}P_4=4\times1680=6720
>
> **Common trap:** Half of ${}^9P_5=15120$ gives $7560$, but the even digits are only 4 of the 9.
>

**u06-m048.** The number of combinations of $n$ distinct objects taken $r$ at a time is given by

- A. $\dfrac{n!}{(n-r)!}$
- B. $\dfrac{n!}{r!}$
- C. $\dfrac{r!}{n!\,(n-r)!}$
- D. $\dfrac{n!}{r!\,(n-r)!}$ **← correct**

> **Why:** Removing the $r!$ orders of the chosen objects from ${}^{n}P_r$ gives ${}^{n}C_r=\dfrac{n!}{r!\,(n-r)!}$.
>
> **Common trap:** $\dfrac{n!}{(n-r)!}$ is ${}^nP_r$.
>

**u06-m049.** If a circular arrangement of $n$ objects can be flipped over, so that clockwise and anticlockwise orders are the same, the number of arrangements is

- A. $\dfrac{(n-1)!}{2}$ **← correct**
- B. $\dfrac{n!}{2}$
- C. $2\,(n-1)!$
- D. $(n-1)!$

> **Why:** Flipping pairs each arrangement with its mirror image, so the $(n-1)!$ circular arrangements are halved to $\dfrac{(n-1)!}{2}$.
>
> **Common trap:** $(n-1)!$ is the count when flipping is not allowed.
>

**u06-m050.** For $0\le r\le n$, the combination ${}^{n}C_{r}$ is always equal to

- A. ${}^{n}C_{n+r}$
- B. ${}^{n}C_{n-r}$ **← correct**
- C. ${}^{n}P_{r}$
- D. ${}^{n}C_{r+1}$

> **Why:** Choosing $r$ objects to take is the same as choosing $n-r$ objects to leave, so ${}^{n}C_r={}^{n}C_{n-r}$.
>
> **Common trap:** ${}^nP_r$ is larger by the factor $r!$ unless $r=0$ or $1$.
>

**x6:review-6-q1-i.** If $3\,{}^{n}P_{3}={}^{n}P_{4}$ then value of $n$ is:

- A. $5$
- B. $6$ **← correct**
- C. $7$
- D. $8$

> **Why:**  Check: $3\,{}^{6}P_{3}=3\times120=360={}^{6}P_{4}$. For $n=5$ the left side is $180$ but ${}^{5}P_{4}=120$, so option (a) fails.
>

**x6:review-6-q1-ii.** Number of ways of arrangement of the word "GARDEN":

- A. $480$
- B. $600$
- C. $720$ **← correct**
- D. $840$

> **Why:** GARDEN has $6$ letters G, A, R, D, E, N, all different, so they can be arranged in $6!=720$ ways. The values $480$, $600$ and $840$ are not factorials of any number, so they cannot be the count of arranging $6$ different letters. ($840=\dfrac{7!}{3!}$ would be for a different word.)
>

**x6:review-6-q1-iii.** The product of $r$ consecutive positive numbers is divisible by:

- A. $r!$ **← correct**
- B. $(r+1)!$
- C. $r!+1$
- D. $2r!$

> **Why:** The product $(m+1)(m+2)\cdots(m+r)=\dfrac{(m+r)!}{m!}=r!\cdot{}^{m+r}C_{r}$, which is $r!$ times a whole number (Exercise 6.3, Question 1(x)). So it is divisible by $r!$. It need not be divisible by the others. For $r=2$ and the numbers $1,2$: the product is $2$, which is not divisible by $(r+1)!=6$, by $r!+1=3$ or by $2r!=4$.
>

**x6:review-6-q1-iv.** The total number of $6$-digit number in which all the odd and only odd digits appear is:

- A. $\dfrac52\,6!$ **← correct**
- B. $6!$
- C. $\dfrac12\,6!$
- D. $\dfrac32\,6!$

> **Why:** 
>

**x6:review-6-q1-v.** Let $A=\{1,2,3,\dots,20\}$. Find the number of ways that the integer chosen is a prime number is:

- A. $3$
- B. $5$
- C. $7$
- D. $8$ **← correct**

> **Why:** List the primes in $A$: $2,3,5,7,11,13,17,19$. There are $8$ of them, so there are $8$ ways of choosing a prime. ($1$ is not a prime.)
>

**x6:review-6-q1-vi.** From $A=\{1,3,5,7,9\}$ and $B=\{2,4,6,8\}$ if a cartesian product $A\times B$ is chosen, then the number of ways that $a+b=9$ is:

- A. $0$
- B. $2$
- C. $3$
- D. $4$ **← correct**

> **Why:** Pairs $(a,b)\in A\times B$ with $a+b=9$ means $b=9-a$. Test each $a$: $1\to8$, $3\to6$, $5\to4$, $7\to2$ all lie in $B$; $9\to0$ does not.  There are $4$ such pairs.
>

**x6:review-6-q1-vii.** A student has to answer $10$ out of $12$ questions in an examination such that he must choose at least $4$ from first five questions. The number of choices is:

- A. $30$
- B. $35$ **← correct**
- C. $40$
- D. $45$

> **Why:**  Option (b), $35$, is the count of the first case only. It is the book key.
>

**x6:review-6-q1-viii.** If ${}^{n}C_{4}={}^{n}C_{10}$ then value of $n$ is:

- A. $10$
- B. $12$
- C. $13$
- D. $14$ **← correct**

> **Why:** Since $4\ne10$, equal combinations mean the lower numbers add up to $n$ (Exercise 6.3, Question 1(vii), or ${}^{n}C_{r}={}^{n}C_{n-r}$).  Check: ${}^{14}C_{4}=1001={}^{14}C_{10}$.
>

**x6:review-6-q1-ix.** If ${}^{15}C_{3r}={}^{15}C_{r+3}$ then value of $r$ is:

- A. $1$
- B. $2$
- C. $3$ **← correct**
- D. $4$

> **Why:** Either $3r=r+3$, which gives $r=\tfrac32$ (not a whole number), or $3r+(r+3)=15$, which gives $4r=12$ and $r=3$. Check: ${}^{15}C_{9}={}^{15}C_{6}$. For $r=1$ the two sides are ${}^{15}C_{3}$ and ${}^{15}C_{4}$, which are different, so (a) fails.
>

**x6:review-6-q1-x.** The number of ways in which $r$ letters can be posted in $n$ letter boxes in a town is:

- A. ${}^{n}C_{r}$
- B. ${}^{n}P_{r}$
- C. $r^{n}$
- D. $n^{r}$ **← correct**

> **Why:** Take the letters one at a time. Each letter can be posted in any of the $n$ boxes, and a box may receive more than one letter, so there is no restriction between letters.  Options (a) and (b) would need each box to get at most one letter. Option (c), $r^{n}$, would be the count if each of $n$ boxes chose one of the $r$ letters.
>

**x6:pp-26-B-mcq4.** Number of ways of arrangements of the letters in the word "SUNDAY" are:

- A. 120
- B. 480
- C. 600
- D. 720 **← correct**

> **Why:** SUNDAY has $6$ different letters, and an arrangement uses all of them with order mattering, so the number of ways is ${}^{6}P_{6}=6!=720$. Option A, $120$, is $5!$; it would be the answer for $5$ letters. The other values $480$ and $600$ are not factorials, so they cannot count arrangements of $6$ different letters.
>

**x6:pp-26-B-mcq5.** Number of ways to select 8 players from 12 are:

- A. 495 **← correct**
- B. 720
- C. 11885
- D. 19958

> **Why:** Selecting players is a combination (order does not matter): ${}^{12}C_{8}={}^{12}C_{4}=\dfrac{12\cdot11\cdot10\cdot9}{4!}=\dfrac{11880}{24}=495$. The large options come from counting orders as well: ${}^{12}P_{8}=19\,958\,400$, far bigger than any selection count. The selection count is ${}^{12}P_{8}\div8!=495$.
>

**x6:pp-26-D-mcq19.** Number of ways of arrangement of the letters in the word "GARDEN" are:

- A. 480
- B. 600
- C. 720 **← correct**
- D. 840

> **Why:** GARDEN has $6$ letters G, A, R, D, E, N, all different, so they can be arranged in ${}^{6}P_{6}=6!=720$ ways. The values $480$, $600$ and $840$ are not factorials, so none of them can be the count of arranging $6$ different letters. ($840=\dfrac{7!}{3!}$ belongs to a different word.)
>

**x6:pp-26-D-mcq20.** Number of ways to choose 10 members from 15 are:

- A. 360,360
- B. $\dfrac{15!}{10!}$
- C. $\dfrac{15!}{5!}$
- D. 3003 **← correct**

> **Why:** Choosing members is a combination: ${}^{15}C_{10}=\dfrac{15!}{10!\,5!}={}^{15}C_{5}=\dfrac{15\cdot14\cdot13\cdot12\cdot11}{5!}=\dfrac{360360}{120}=3003$. Options A and B are the same number, $\dfrac{15!}{10!}=360\,360={}^{15}P_{5}$: they leave out the division by $5!$ for the order inside the group. Option C is $\dfrac{15!}{5!}={}^{15}P_{10}$, an even larger arrangement count.
>

**x6:pp-25-B-mcq19.** How many 5-letter words can be formed from the word 'MATHS' without repeating any letter?

- A. 20
- B. 60
- C. 120 **← correct**
- D. 240

> **Why:** The word MATHS has $5$ different letters, and a 5-letter word uses all of them with order mattering. The number of arrangements is ${}^{5}P_{5}=5!=120$. Option B, $60$, would be ${}^{5}P_{3}$ (3-letter words); option A, $20$, is ${}^{5}P_{2}$. Here all $5$ letters are used, so $r=n=5$.
>

**x6:pp-25-B-mcq20.** In how many different ways a player can select 6 numbers from a set of 49 numbers, in a lottery?

- A. $^{49}C_6$ **← correct**
- B. $\dfrac{49!}{6!}$
- C. $^{49}P_6$
- D. $6!$

> **Why:** Choosing $6$ numbers out of $49$ for a lottery ticket is a selection: the order in which the numbers are picked does not matter. So the number of ways is the combination ${}^{49}C_{6}$. Options B and C, $\dfrac{49!}{6!}$ and ${}^{49}P_{6}$, count ordered selections (${}^{49}P_{6}=\dfrac{49!}{43!}$), which count each group of $6$ numbers $6!$ times.
>

**x6:pp-25-D-mcq19.** A cell phone password consists of 4 distinct digits (0-9). How many possible passwords can be set?

- A. $^{10}C_4$
- B. $^{10}P_4$ **← correct**
- C. $^{9}C_4$
- D. $^{9}P_4$

> **Why:** A password of $4$ distinct digits chosen from the $10$ digits $0$ to $9$ is an arrangement: the passwords $1234$ and $4321$ differ. So the number is ${}^{10}P_{4}=10\cdot9\cdot8\cdot7=5040$. Option A, ${}^{10}C_{4}$, ignores order. Options C and D use $9$ digits, but $0$ is allowed in a password, so all $10$ digits are available.
>


### Scenario set: 

**u06-s01-q1.** How many different codes are possible for a Type X locker?

- A. $28$
- B. $840$
- C. $2401$ **← correct**
- D. $16\,807$

> **Why:** Each of the 4 places can be filled in 7 ways, independently. 7\times7\times7\times7=7^{4}=2401
>

**u06-s01-q2.** How many different codes are possible for a Type Y locker?

- A. $210$
- B. $840$ **← correct**
- C. $2401$
- D. $5040$

> **Why:** Four places are filled from 7 digits with no repetition. {}^{7}P_4=7\times6\times5\times4=840
>

**u06-s01-q3.** How many Type Y codes end with the digit $7$?

- A. $120$ **← correct**
- B. $210$
- C. $720$
- D. $840$

> **Why:** The last place is fixed as 7. The first three places are filled from the other 6 digits without repetition. {}^{6}P_3=6\times5\times4=120
>

**u06-s01-q4.** How many Type Y codes are even numbers?

- A. $120$
- B. $180$
- C. $240$
- D. $360$ **← correct**

> **Why:** The last digit must be 2, 4 or 6: 3 ways. The first three places are filled from the 6 remaining digits without repetition. 3\times{}^{6}P_3=3\times120=360
>


### Scenario set: 

**u06-s02-q1.** In how many ways can the 8 people sit round the table?

- A. $720$
- B. $2520$
- C. $5040$ **← correct**
- D. $40\,320$

> **Why:** For $n$ objects round a circle the number of arrangements is $(n-1)!$. (8-1)!=7!=5040
>

**u06-s02-q2.** In how many ways can they sit if the host and the hostess must sit next to each other?

- A. $720$
- B. $1440$ **← correct**
- C. $2520$
- D. $5040$

> **Why:** Treat the couple as one block: 7 units round the table give $6!$ ways. The couple can swap places inside the block: $2!$ ways. 6!\times2!=720\times2=1440
>

**u06-s02-q3.** In how many ways can they sit if men and women sit alternately?

- A. $24$
- B. $36$
- C. $72$
- D. $144$ **← correct**

> **Why:** Seat the 4 men round the table first: $3!$ ways. The 4 women then fill the 4 gaps in $4!$ ways. 3!\times4!=6\times24=144
>

**u06-s02-q4.** In how many ways can they sit if the host and the hostess must NOT sit next to each other?

- A. $1440$
- B. $3600$ **← correct**
- C. $4320$
- D. $5040$

> **Why:** Total seatings minus the seatings in which the couple is together. 7!-6!\times2!=5040-1440=3600
>


### Scenario set: 

**u06-s03-q1.** How many different encrypted words can be made from the four letters of MATH?

- A. $6$
- B. $12$
- C. $24$ **← correct**
- D. $120$

> **Why:** The 4 different letters can be rearranged in $4!$ ways. 4!=24
>

**u06-s03-q2.** The labels $(4,\ 1,\ 3,\ 2)$ are received for the encrypted word. Which word is it?

- A. HTMA
- B. AMTH
- C. MATH
- D. HMTA **← correct**

> **Why:** Replace each label by its letter: $4\to H$, $1\to M$, $3\to T$, $2\to A$, giving HMTA.
>

**u06-s03-q3.** How many different arrangements of all the letters of KARACHI are there?

- A. $1260$
- B. $2520$ **← correct**
- C. $5040$
- D. $10\,080$

> **Why:** KARACHI has 7 letters with A twice. \dfrac{7!}{2!}=\dfrac{5040}{2}=2520
>

**u06-s03-q4.** How many arrangements of the letters of KARACHI have the two A's next to each other?

- A. $720$ **← correct**
- B. $1440$
- C. $2520$
- D. $5040$

> **Why:** Treat AA as one block. The 6 units (K, R, C, H, I and the block AA) are all different, so they can be arranged in $6!$ ways. The two A's are alike, so the block gives no extra factor. 
>


### Scenario set: 

**u06-s04-q1.** In how many ways can any 5 of the 10 candidates be chosen?

- A. $210$
- B. $252$ **← correct**
- C. $2520$
- D. $30\,240$

> **Why:** Order does not matter, so use ${}^{n}C_r$. {}^{10}C_5=\dfrac{10\times9\times8\times7\times6}{5!}=252
>

**u06-s04-q2.** In how many ways can a team of 3 boys and 2 girls be chosen?

- A. $20$
- B. $26$
- C. $120$ **← correct**
- D. $240$

> **Why:** Choose the boys and the girls separately and multiply. {}^{6}C_3\times{}^{4}C_2=20\times6=120
>

**u06-s04-q3.** In how many ways can the team be chosen if Ayesha must be in it?

- A. $70$
- B. $84$
- C. $120$
- D. $126$ **← correct**

> **Why:** Ayesha is already chosen, so 4 more students are chosen from the other 9. {}^{9}C_4=126
>

**u06-s04-q4.** In how many ways can the team be chosen if it has at least 4 boys?

- A. $6$
- B. $60$
- C. $66$ **← correct**
- D. $252$

> **Why:** Either 4 boys and 1 girl, or 5 boys and no girl. {}^{6}C_4\times{}^{4}C_1+{}^{6}C_5=15\times4+6=66
>


## Unit 7 — Mathematical induction and binomial theorem

**u07-m001.** In the inductive step of a proof by mathematical induction, after assuming that $P(k)$ is true, the statement that must be proved is

- A. $P(k+1)$ **← correct**
- B. $P(k-1)$
- C. $P(2k)$
- D. $P(n)$ for all $n\le k$

> **Why:** The inductive step shows that $P(k)$ true implies $P(k+1)$ true. $P(k+1)$ is $P(k)$ with every $k$ replaced by $k+1$.
>
> **Common trap:** Proving $P(k-1)$ goes backwards; the assumption is $P(k)$ and the target is the next case.
>

**u07-m002.** A student shows that $P(k)$ true implies $P(k+1)$ true for every $k\ge1$, but never checks $P(1)$. What can be concluded?

- A. $P(n)$ is true for all $n\ge1$
- B. $P(n)$ is true for all $n\ge2$
- C. $P(n)$ is true for all even $n$
- D. Nothing yet, since $P(n)$ may be false for every $n$ **← correct**

> **Why:** Both steps are needed. Without the basis step nothing starts, like dominoes with no first push. A statement can pass the inductive step and still be false for every $n$.
>
> **Common trap:** Option A treats the inductive step alone as a complete proof.
>

**u07-m003.** In the book's domino picture, the fact that "if the $k$th domino falls, the $(k+1)$th domino also falls" corresponds to

- A. $P(1)$ is true
- B. $P(k)$ is true whatever $k$ is
- C. $P(n)$ is true for every $n\ge1$
- D. $P(k)\Rightarrow P(k+1)$ for every $k\ge1$ **← correct**

> **Why:** Each fall knocking down the next is the inductive step, $P(k)\Rightarrow P(k+1)$. The first domino falling is the basis step $P(1)$, and all dominoes falling is the final conclusion.
>
> **Common trap:** $P(1)$ is the first domino being pushed, not the passing on.
>

**u07-m004.** To prove $1+2+3+\cdots+n=\dfrac{n(n+1)}{2}$ by induction, we assume it for $n=k$ and add $(k+1)$ to both sides. The right-hand side then becomes

- A. $\dfrac{k(k+3)}{2}$
- B. $\dfrac{(k+1)^2}{2}$
- C. $\dfrac{(k+1)(k+2)}{2}$ **← correct**
- D. $\dfrac{k(k+1)(k+2)}{2}$

> **Why:** Add $k+1$ to the assumed right-hand side and factor out $(k+1)$.  This is the formula with $n=k+1$.
>
> **Common trap:** $\dfrac{k(k+3)}{2}$ comes from adding $k$ instead of $k+1$.
>

**u07-m005.** The inequality $2^n>n^2$ is true for every integer $n\ge n_0$. The smallest such $n_0$ is

- A. $1$
- B. $3$
- C. $4$
- D. $5$ **← correct**

> **Why:** Check small values: $2^2=4=2^2$, $2^3=8<9$ and $2^4=16=4^2$, so the inequality fails at $n=2,3,4$. At $n=5$ it holds, $32>25$, and the inductive step then carries it to all larger $n$. So the basis step is taken at $n=5$.
>
> **Common trap:** The inequality is true at $n=1$ ($2>1$), but it fails at $n=2$, so it is not true for every $n\ge1$.
>

**u07-m006.** To prove by induction that $6^n-1$ is divisible by $5$, the expression $6^{k+1}-1$ is rewritten so that $6^k-1$ appears. The correct rewriting is

- A. $6(6^k-1)+5$ **← correct**
- B. $6(6^k-1)-5$
- C. $(6^k-1)+5$
- D. $5(6^k-1)+6$

> **Why:** Take out $6$ from $6^{k+1}$ and balance the constant:  The first part is divisible by $5$ by the assumption, and so is $5$. Hence the sum is.
>
> **Common trap:** $6(6^k-1)-5=6^{k+1}-11$, so the constant must be adjusted by $+5$, not $-5$.
>

**u07-m007.** The formula $1\cdot2+2\cdot3+\cdots+n(n+1)=\dfrac{n(n+1)(n+2)}{3}$ is proved by induction for all $n\ge1$. The value of $1\cdot2+2\cdot3+3\cdot4+4\cdot5$ is therefore

- A. $20$
- B. $40$ **← correct**
- C. $60$
- D. $120$

> **Why:** Put $n=4$ in the formula.  Check by adding: $2+6+12+20=40$.
>
> **Common trap:** $120=4\cdot5\cdot6$ forgets to divide by $3$; $20$ is the sum of three terms ($n=3$).
>

**u07-m008.** Which of the following is a correct inductive step in a proof by mathematical induction?

- A. Assume $P(k)$ is true and deduce that $P(k+1)$ is true **← correct**
- B. Assume $P(k+1)$ is true and deduce that $P(k)$ is true
- C. Check that $P(k)$ is true for several values of $k$
- D. Assume $P(n)$ is true for all $n$ and verify it for $n=1$

> **Why:** The inductive step starts from the inductive hypothesis $P(k)$ and works forward to $P(k+1)$.
>
> **Common trap:** Assuming $P(k+1)$ and working backwards proves nothing, since it assumes what is to be shown.
>

**u07-m009.** It is proved by induction that $\left(1-\dfrac12\right)\left(1-\dfrac13\right)\cdots\left(1-\dfrac1{n+1}\right)=\dfrac1{n+1}$ for all $n\ge1$. For $n=9$ the product equals

- A. $\dfrac1{11}$
- B. $\dfrac1{10}$ **← correct**
- C. $\dfrac19$
- D. $\dfrac9{10}$

> **Why:** Put $n=9$ in the proved formula: the product is $\dfrac1{9+1}=\dfrac1{10}$. Check: the factors telescope, $\dfrac12\cdot\dfrac23\cdots\dfrac9{10}=\dfrac1{10}$.
>
> **Common trap:** $\dfrac19$ takes the last factor's denominator as $n$ instead of $n+1$.
>

**u07-m010.** The 6th row of Pascal's triangle (the row $1\ 1$ counted as the 1st row) is $1,6,15,20,15,6,1$. The entry in the 7th row that lies between $15$ and $20$ is

- A. $21$
- B. $30$
- C. $35$ **← correct**
- D. $40$

> **Why:** Each entry is the sum of the two entries just above it. 
>
> **Common trap:** $40=2\times20$ and $30=2\times15$ double one number instead of adding the two above.
>

**u07-m011.** Using the 5th row of Pascal's triangle, $1,5,10,10,5,1$, the coefficient of $x^3$ in the expansion of $(1+2x)^5$ is

- A. $10$
- B. $40$
- C. $80$ **← correct**
- D. $160$

> **Why:** The term with $x^3$ is the 4th term, with Pascal coefficient $10$ and $b=2x$. 
>
> **Common trap:** $40$ comes from using $(2x)^2$; $10$ ignores the factor $2^3$.
>

**u07-m012.** The coefficients of $(3-y)^4$ are taken from the 4th row of Pascal's triangle, $1,4,6,4,1$. The coefficient of $y^3$ in its expansion is

- A. $-12$ **← correct**
- B. $12$
- C. $108$
- D. $324$

> **Why:** Write $b=-y$. The term with $y^3$ is the 4th term. 
>
> **Common trap:** $12$ loses the sign of $(-y)^3$; $108=4\cdot27$ is the coefficient of $y$ with its sign dropped.
>

**u07-m013.** Four coins are tossed together. Using the 4th row of Pascal's triangle, $1,4,6,4,1$, the number of outcomes with at least $3$ heads is

- A. $4$
- B. $5$ **← correct**
- C. $6$
- D. $11$

> **Why:** The row gives the number of outcomes with $0,1,2,3,4$ heads. Exactly $3$ heads can occur in $4$ ways and $4$ heads in $1$ way. 
>
> **Common trap:** $4$ counts only exactly $3$ heads; $11$ is the count for at most $2$ heads.
>

**u07-m014.** Which of the following is NOT a use of Pascal's triangle and the binomial theorem named in the book?

- A. Cryptography
- B. Counting the matches played by $n$ teams in a tournament
- C. Counting possible protein structures and DNA sequences
- D. Finding the area of a circle from its radius **← correct**

> **Why:** The book names cryptography, the number of matches in a tournament of $n$ teams, and the number of possible protein structures and DNA sequences. Area of a circle uses $\pi r^2$, not the binomial theorem.
>

**u07-m015.** The 6th row of Pascal's triangle is $1,6,15,20,15,6,1$. The sum of all the numbers in this row is

- A. $32$
- B. $36$
- C. $64$ **← correct**
- D. $128$

> **Why:** Put $a=b=1$ in $(a+b)^6$: the coefficients add up to $2^6$. 
>
> **Common trap:** $32=2^5$ is the sum of the 5th row.
>

**u07-m016.** The number of terms in the expansion of $(x+2y)^{15}$ is

- A. $14$
- B. $15$
- C. $16$ **← correct**
- D. $30$

> **Why:** The expansion of $(a+b)^n$ has $n+1$ terms ($r=0,1,\dots,n$), so here $15+1=16$.
>
> **Common trap:** $15$ forgets the extra term $r=0$.
>

**u07-m017.** In the expansion of $(1+x)^{12}$, the coefficient of $x^5$ is equal to the coefficient of

- A. $x^7$ **← correct**
- B. $x^8$
- C. $x^{11}$
- D. $x^{12}$

> **Why:** Coefficients equidistant from the two ends are equal because $\dbinom{n}{r}=\dbinom{n}{n-r}$. 
>
> **Common trap:** $x^8$ shifts the index by one; the coefficient of $x^r$ equals that of $x^{n-r}=x^{7}$.
>

**u07-m018.** The middle terms in the expansion of $(a+b)^9$ are

- A. the 4th and 5th terms
- B. the 5th term only
- C. the 6th and 7th terms
- D. the 5th and 6th terms **← correct**

> **Why:** For odd $n$ there are $n+1=10$ terms, so two middle terms: the $\dfrac{n+1}{2}=5$th and $\dfrac{n+3}{2}=6$th.
>
> **Common trap:** One middle term (the 5th) occurs only when $n$ is even.
>

**u07-m019.** The coefficient of the 5th term in the expansion of $(x+2)^7$ is

- A. $280$
- B. $560$ **← correct**
- C. $672$
- D. $1120$

> **Why:** For the 5th term $r=4$. 
>
> **Common trap:** $672$ uses $r=5$ and so is the coefficient of the 6th term.
>

**u07-m020.** The coefficient of $x^3$ in the expansion of $(2x-3)^5$ is

- A. $-720$
- B. $360$
- C. $720$ **← correct**
- D. $2160$

> **Why:** The term with $x^3$ has $r=2$, since $a=2x$ has exponent $5-r$. 
>
> **Common trap:** $-720$ takes $(-3)^2$ as negative; $2160$ uses $3^3$ instead of $3^2$.
>

**u07-m021.** The term independent of $x$ in the expansion of $\left(x^2+\dfrac1x\right)^6$ is

- A. $6$
- B. $15$ **← correct**
- C. $20$
- D. $30$

> **Why:** The general term is  Setting $12-3r=0$ gives $r=4$, so the constant term is $\dbinom64=15$.
>
> **Common trap:** $20=\dbinom63$ is the middle coefficient, which is not the constant term here.
>

**u07-m022.** Which of the following expansions has a term independent of $x$?

- A. $\left(x+\dfrac1x\right)^{7}$
- B. $\left(x+\dfrac1x\right)^{9}$
- C. $\left(x+\dfrac1x\right)^{10}$ **← correct**
- D. $\left(x+\dfrac1x\right)^{11}$

> **Why:** The exponent of $x$ in the general term is $(n-r)-r=n-2r$. It is zero only if $n=2r$, so $n$ must be even. Only $n=10$ is even ($r=5$).
>
> **Common trap:** The odd indices $7,9,11$ always leave an odd power of $x$.
>

**u07-m023.** The 2nd term from the end in the expansion of $\left(2x+\dfrac1x\right)^6$ is

- A. $\dfrac{12}{x^4}$ **← correct**
- B. $\dfrac{6}{x^4}$
- C. $\dfrac{12}{x^6}$
- D. $\dfrac{60}{x^2}$

> **Why:** The 2nd term from the end is the $(6+2-2)=6$th term, so $r=5$. 
>
> **Common trap:** $\dfrac{60}{x^2}$ is the 3rd term from the end.
>

**u07-m024.** The coefficients of the 5th and 12th terms in the expansion of $(1+x)^n$ are equal. Then $n$ equals

- A. $15$ **← correct**
- B. $16$
- C. $17$
- D. $18$

> **Why:** The 5th and 12th terms have $r=4$ and $r=11$. Equal coefficients mean $\dbinom n4=\dbinom n{11}$, so $4+11=n$. 
>
> **Common trap:** $17=5+12$ adds the term numbers instead of the values of $r$.
>

**u07-m025.** The 4th term in the expansion of $(x-2y)^6$ is

- A. $-320\,x^3y^3$
- B. $-160\,x^3y^3$ **← correct**
- C. $-40\,x^3y^3$
- D. $160\,x^3y^3$

> **Why:** For the 4th term $r=3$ and $b=-2y$. 
>
> **Common trap:** $160$ drops the minus sign of $(-2y)^3$; $-40$ multiplies by $-2$ instead of cubing it.
>

**u07-m026.** The value of the binomial coefficient $\dbinom83$ is

- A. $24$
- B. $56$ **← correct**
- C. $112$
- D. $336$

> **Why:** 
>
> **Common trap:** $336=8\cdot7\cdot6$ forgets to divide by $3!$.
>

**u07-m027.** Using Pascal's rule, $\dbinom94+\dbinom95$ is equal to

- A. $126$
- B. $210$
- C. $252$ **← correct**
- D. $504$

> **Why:** Pascal's rule says $\dbinom{k}{r-1}+\dbinom{k}{r}=\dbinom{k+1}{r}$, so the sum is $\dbinom{10}{5}$. 
>
> **Common trap:** $210=\dbinom{10}{4}$ picks the wrong lower index.
>

**u07-m028.** The general term, that is the $(r+1)$th term from the beginning, in the expansion of $(a+b)^n$ is

- A. $\dbinom nr a^{n-r}b^{r}$ **← correct**
- B. $\dbinom nr a^{r}b^{n-r}$
- C. $\dbinom n{r+1}a^{n-r}b^{r}$
- D. $\dbinom n{r-1}a^{n-r}b^{r}$

> **Why:** In the first term $a$ has exponent $n$ and $b$ has exponent $0$; the exponent of $a$ falls and that of $b$ rises by $1$ each time. So 
>
> **Common trap:** Swapping the exponents of $a$ and $b$ gives the $(n-r+1)$th term instead.
>

**u07-m029.** The expansion of $(1+x)^{-3}$ by the binomial series has

- A. $3$ terms
- B. $4$ terms
- C. $5$ terms
- D. infinitely many terms **← correct**

> **Why:** For a positive integer index the factor $(n-r+1)$ becomes zero and the series stops after $n+1$ terms. For a negative index no factor is ever zero, so the terms never stop.
>
> **Common trap:** Option B treats $-3$ like the positive index $3$, which gives $4$ terms.
>

**u07-m030.** The binomial series for $(1-4x)^{-2}$ is convergent when

- A. $|x|<\dfrac14$ **← correct**
- B. $|x|<\dfrac12$
- C. $|x|<1$
- D. $|x|<4$

> **Why:** Write the bracket as $(1+u)^{-2}$ with $u=-4x$. The series converges for $|u|<1$. 
>
> **Common trap:** $|x|<1$ is the condition for $(1+x)^n$ only, not for $(1-4x)^n$.
>

**u07-m031.** The coefficient of $x^2$ in the expansion of $(1+x)^{-2}$ is

- A. $-6$
- B. $-3$
- C. $3$ **← correct**
- D. $6$

> **Why:** Use $T_3=\dfrac{n(n-1)}{2!}x^2$ with $n=-2$. 
>
> **Common trap:** $6$ forgets to divide by $2!$; $-3$ loses the sign of the product of two negatives.
>

**u07-m032.** The coefficient of $x^2$ in the expansion of $\sqrt{1+x}$ is

- A. $-\dfrac14$
- B. $-\dfrac18$ **← correct**
- C. $\dfrac18$
- D. $\dfrac12$

> **Why:** Take $n=\dfrac12$ in $T_3=\dfrac{n(n-1)}{2!}x^2$. 
>
> **Common trap:** $-\dfrac14$ forgets to divide by $2!$.
>

**u07-m033.** Using the first three terms of the binomial series for $(1+x)^{1/2}$ with $x=0.04$, the value of $\sqrt{1.04}$ is approximately

- A. $1.0198$ **← correct**
- B. $1.0200$
- C. $1.0202$
- D. $1.0400$

> **Why:** The first three terms are $1+\dfrac12x-\dfrac18x^2$. 
>
> **Common trap:** $1.0200$ stops after two terms; $1.0202$ adds the $x^2$ term instead of subtracting it.
>

**u07-m034.** For small $x$, the first three terms of the expansion of $(1+2x)^{-1}$ are

- A. $1-2x+4x^2$ **← correct**
- B. $1-2x+2x^2$
- C. $1+2x+4x^2$
- D. $1-2x-4x^2$

> **Why:** Replace $x$ by $2x$ in $(1+x)^{-1}=1-x+x^2-\cdots$. 
>
> **Common trap:** $2x^2$ forgets to square the $2$ in $(2x)^2$.
>

**u07-m035.** The 4th term of the binomial series for $(1+x)^{1/3}$ is

- A. $-\dfrac{5}{81}x^3$
- B. $\dfrac{5}{81}x^3$ **← correct**
- C. $\dfrac{5}{27}x^3$
- D. $\dfrac{10}{27}x^3$

> **Why:** Take $r=3$ and $n=\dfrac13$ in $T_4=\dfrac{n(n-1)(n-2)}{3!}x^3$. 
>
> **Common trap:** $\dfrac{10}{27}$ is the numerator product and still has to be divided by $3!=6$.
>

**u07-m036.** If $x$ is so small that $x^2$ and higher powers may be neglected, $(8+x)^{1/3}$ is approximately

- A. $2+\dfrac{x}{24}$
- B. $2+\dfrac{x}{3}$
- C. $8+\dfrac{x}{3}$
- D. $2+\dfrac{x}{12}$ **← correct**

> **Why:** Take out $8$ so that the bracket has the form $(1+u)^n$. 
>
> **Common trap:** $2+\dfrac x3$ expands $(1+x)^{1/3}$ without first writing the bracket as $\left(1+\dfrac x8\right)$.
>

**u07-m037.** The unit digits of the successive powers of $2$ repeat after how many powers?

- A. $2$
- B. $4$ **← correct**
- C. $5$
- D. $10$

> **Why:** The unit digits of $2^1,2^2,2^3,2^4,2^5$ are $2,4,8,6,2$. The digit $2$ returns at the fifth power, so the cyclicity of $2$ is $5-1=4$.
>
> **Common trap:** $5$ is the power at which the digit comes back, not the length of the cycle.
>

**u07-m038.** The unit digit of $13^{2026}$ is

- A. $1$
- B. $3$
- C. $7$
- D. $9$ **← correct**

> **Why:** Only the unit digit $3$ of the base matters. The cyclicity of $3$ is $4$ and $2026=4\cdot506+2$, so the remainder of the exponent is $2$. 
>
> **Common trap:** $3$ would be the answer if the exponent were of the form $4n+1$.
>

**u07-m039.** The remainder when $6^{50}$ is divided by $7$ is

- A. $0$
- B. $1$ **← correct**
- C. $5$
- D. $6$

> **Why:** Write $6=7-1$. In the expansion of $(7-1)^{50}$ every term except the last has a factor $7$. 
>
> **Common trap:** $6$ or $5$ would result from $(7-1)^{n}$ with an odd $n$, where the last term is $-1$.
>

**u07-m040.** The remainder when $2^{62}$ is divided by $15$ is

- A. $1$
- B. $2$
- C. $4$ **← correct**
- D. $8$

> **Why:** Write $2^{62}=2^2\cdot(2^4)^{15}=4\,(15+1)^{15}$. 
>
> **Common trap:** $1$ comes from forgetting the factor $2^2=4$ left over after writing $2^{60}=(15+1)^{15}$.
>

**u07-m041.** The remainder when $5^{51}$ is divided by $6$ is

- A. $1$
- B. $2$
- C. $4$
- D. $5$ **← correct**

> **Why:** Write $5=6-1$.  The remainder must be positive, so it is $5$.
>
> **Common trap:** $-1$ is not a remainder; add and subtract $6$ to make it positive.
>

**u07-m042.** The last two digits of $11^{10}$ are

- A. $01$ **← correct**
- B. $10$
- C. $11$
- D. $21$

> **Why:** Write $11^{10}=(10+1)^{10}=1+10\cdot10+45\cdot10^2+\cdots$. All terms from the third onward are multiples of $100$. 
>
> **Common trap:** $11$ results from keeping only the first and the last-digit terms.
>

**u07-m043.** The last two digits of $51^{25}$ are

- A. $01$
- B. $26$
- C. $50$
- D. $51$ **← correct**

> **Why:** Write $51^{25}=(50+1)^{25}=1+25\cdot50+\dbinom{25}{2}50^2+\cdots$. From the third term every term is a multiple of $100$. 
>
> **Common trap:** $01$ ignores the second term $25\cdot50=1250$.
>

**u07-m044.** To compare $51^{40}$ with $49^{40}+50^{40}$, both are written as binomials with the base $m=50$ and compared term by term. Which statement is correct?

- A. $51^{40}<49^{40}+50^{40}$
- B. $51^{40}=49^{40}+50^{40}$
- C. $51^{40}>49^{40}+50^{40}$ **← correct**
- D. $51^{40}<50^{40}$

> **Why:** Write $51^{40}-49^{40}=(50+1)^{40}-(50-1)^{40}$. The even-numbered terms cancel and the odd-numbered terms double, so the difference is a sum of positive terms. 
>
> **Common trap:** $51^{40}<49^{40}+50^{40}$ is tempting because $51$ is close to $50$, but the odd-numbered terms in the difference are all positive and add up to more than $50^{40}$.
>

**u07-m045.** For every positive integer $n$, the number $6^n-1$ is divisible by

- A. $3$
- B. $4$
- C. $5$ **← correct**
- D. $7$

> **Why:** Write $6^n=(5+1)^n=5m+1$ by the binomial theorem, so $6^n-1=5m$. For $n=1$ the number is $5$, which rules out $3$, $4$ and $7$.
>
> **Common trap:** $6^n$ is divisible by $3$, but $6^n-1$ is one less than a multiple of $3$.
>

**x7:review-7-q1-i.** Mathematical induction is used to check a proposition for all $n$ where $n$ is a/an:

- A. real number
- B. rational number
- C. integer
- D. positive integer **← correct**

> **Why:** The basis step starts at $n=1$ and the inductive step moves from $k$ to $k+1$, so the principle reaches $1,2,3,\ldots$, the positive integers. It cannot reach real, rational or negative numbers, which are not reached by repeatedly adding 1.
>

**x7:review-7-q1-ii.** A mathematical statement which is true for all positive integers is also true for all:

- A. negative integers
- B. positive numbers
- C. whole numbers
- D. none **← correct**

> **Why:** Truth for $n=1,2,3,\ldots$ says nothing about numbers outside that list. For example the statement $n>0$ is true for every positive integer but false for the whole number 0 and for negative integers. So, in general, it is not guaranteed for any of the other sets.
>

**x7:review-7-q1-iii.** If $n$ is even positive integer then the middle term in the expansion of $(a+b)^n$ is:

- A. $\left(\frac n2\right)^{th}$ term
- B. $\left(\frac{n+1}{2}\right)^{th}$ term
- C. $\left(\frac{n-1}{2}\right)^{th}$ term
- D. $\left(\frac n2+1\right)^{th}$ term **← correct**

> **Why:** The expansion has $n+1$ terms, an odd number when $n$ is even, so there is one middle term. It is the $\dfrac{(n+1)+1}{2}=\dfrac n2+1$ th term. For example, $n=4$ has 5 terms and the middle one is the 3rd, and $\frac42+1=3$. Options (b) and (c) are not whole numbers when $n$ is even.
>

**x7:review-7-q1-iv.** In the expansion of $(a+b)^{20}$ a term is at the $11^{th}$ position. Its position from the end is:

- A. $9^{th}$
- B. $10^{th}$
- C. $11^{th}$ **← correct**
- D. $12^{th}$

> **Why:** The $r$th term from the beginning is the $(n+2-r)$th from the end. With $n=20$ and $r=11$:  The 11th term is the middle term of the 21 terms, so it is 11th from either end.
>

**x7:review-7-q1-v.** The coefficient of the $3^{rd}$ last term in the expansion of $(1+x)^{300}$ is:

- A. 277
- B. 44850 **← correct**
- C. 303
- D. 4305600

> **Why:** The 3rd term from the end is the $(300+2-3)=299$th from the beginning, $T_{299}=T_{298+1}$. 
>

**x7:review-7-q1-vi.** $\dbinom{11}{0}+\dbinom{11}{2}+\dbinom{11}{4}+\cdots+\dbinom{11}{10}$ is equal to

- A. $2^{11}$
- B. $2^{12}$
- C. $2^{10}$ **← correct**
- D. $2^{11}-1$

> **Why:** The sum of all the coefficients of $(1+x)^{11}$ is $2^{11}$, and the coefficients with even lower index add up to the same as those with odd lower index (Exercise 7.2 Question 9). So each half is $2^{11}/2$. 
>

**x7:review-7-q1-vii.** If the third term in the expansion of $(1+x)^p$ is $-\frac18x^2$ then the value of $p$ is:

- A. 2
- B. $\frac12$ **← correct**
- C. 4
- D. 3

> **Why:** The third term is $\dfrac{p(p-1)}{2!}x^2$. Set its coefficient equal to $-\dfrac18$. 
>

**x7:review-7-q1-viii.** The coefficient of $x^n$ in the expansion of $(1+x+x^2+\cdots)^{-n}$ where $n$ is a even number:

- A. 1 **← correct**
- B. $-1$
- C. $n$
- D. $-n+1$

> **Why:** For $|x|<1$, $1+x+x^2+\cdots=\dfrac1{1-x}$, so the expression is $\left(\dfrac{1}{1-x}\right)^{-n}=(1-x)^n$.  The coefficient of $x^n$ is $(-1)^n$, which is $+1$ when $n$ is even.
>

**x7:review-7-q1-ix.** The greatest coefficient in the expansion of $(1+x)^{10}$ is:

- A. $2^x$
- B. $\binom{10}{5}$ **← correct**
- C. $\binom{10}{6}$
- D. $2^{10}$

> **Why:** The coefficients of $(1+x)^{10}$ rise to the middle term and then fall, so the greatest is the middle one, $\dbinom{10}{5}=252$. Option (c) is smaller ($\dbinom{10}{6}=210$). Option (d) $2^{10}=1024$ is the sum of all the coefficients, not one coefficient.
>

**x7:review-7-q1-x.** Binomial series $(2+3x)^{-1/2}$ is valid when:

- A. $|x|\le1$
- B. $|x|<1$
- C. $|x|<\frac23$ **← correct**
- D. $|x|<\frac32$

> **Why:** Take out the 2 so that the bracket starts with 1.  The series $(1+u)^n$ converges for $|u|<1$, here $u=\dfrac{3x}{2}$. 
>

**x7:pp-26-B-mcq12.** Binomial expansion uses:

- A. Factorization
- B. Roots
- C. Division
- D. Pascal triangle **← correct**

> **Why:** The book gives two ways to expand $(a+b)^n$: the binomial theorem and Pascal's triangle, whose $n$th row supplies the binomial coefficients. Factorization, roots and division belong to polynomials (Unit 5) and are not used to write out a binomial expansion.
>

**x7:pp-26-B-mcq13.** In mathematical induction assume true for $n=k$ is:

- A. Base case
- B. Proof
- C. Hypothesis **← correct**
- D. Result

> **Why:** In a proof by induction we first prove the basis step $P(1)$, then **assume** that the statement is true for $n=k$. This assumption is called the **inductive hypothesis**. The base case (A) is the check at the first value of $n$, and the proof (B) and the result (D) come at the end, after $P(k+1)$ has been shown.
>

**x7:pp-26-D-mcq7.** Coefficient of middle term:

- A. is always 1
- B. is independent of n
- C. Depends on n **← correct**
- D. is always zero

> **Why:** The coefficient of the middle term of $(a+b)^n$ is a binomial coefficient: $\dbinom{n}{n/2}$ for even $n$ (or the two equal coefficients $\dbinom{n}{(n-1)/2}$ for odd $n$). Its value changes with $n$, for example $\dbinom{2}{1}=2$, $\dbinom{4}{2}=6$, $\dbinom{6}{3}=20$. So it is not always $1$ (A), not independent of $n$ (B), and never zero (D).
>

**x7:pp-26-D-mcq8.** In mathematical induction first step is:

- A. Hypothesis
- B. Result
- C. Conclusion
- D. Base case **← correct**

> **Why:** The first step of a proof by induction is the **basis step**: verify the statement for the first value, usually $n=1$, the base case. The hypothesis (A) is assumed in the second step, and the conclusion (C) and result (B) come last.
>

**x7:pp-25-B-mcq9.** What is the middle term in the expansion of $(x+y)^6$?

- A. $\dbinom{6}{2}x^3y^3$
- B. $\dbinom{6}{3}x^3y^3$ **← correct**
- C. $\dbinom{6}{3}x^4y^2$
- D. $\dbinom{6}{2}x^4y^2$

> **Why:** $n=6$ is even, so there is one middle term, the $\left(\dfrac62+1\right)=4$th term, $T_4=T_{3+1}$:  Options A and D have the wrong coefficient $\dbinom62$, and options C and D have the wrong exponents $x^4y^2$ (the exponents must add up to $6$ and be equal here).
>

**x7:pp-25-D-mcq8.** The number of ways to climb a 10-step staircase (taking either 1 or 2 steps at a time) is 89. Which method justifies the best conclusion?

- A. Empirical counting
- B. Pascal's Triangle
- C. Mathematical Induction **← correct**
- D. Binomial Theorem

> **Why:** A statement such as \"the number of ways to climb $n$ steps is the $n$th term of a sequence\" is a claim about every positive integer $n$. Counting the $10$-step case does not show it for all $n$; the general claim is proved by **mathematical induction** (the count for $n+1$ steps follows from the counts for $n$ and $n-1$). Empirical counting only checks particular cases, and Pascal's triangle and the binomial theorem are for expanding $(a+b)^n$.
>


### Scenario set: 

**u07-s01-q1.** How many different outcomes are possible when $5$ coins are tossed together, counting each arrangement of heads and tails separately?

- A. $10$
- B. $25$
- C. $32$ **← correct**
- D. $64$

> **Why:** The 5th row of Pascal's triangle gives the outcomes by number of heads. Add the row. 
>

**u07-s01-q2.** How many outcomes of the $5$-coin toss have exactly $4$ heads?

- A. $4$
- B. $5$ **← correct**
- C. $6$
- D. $10$

> **Why:** In the 5th row $1,5,10,10,5,1$ the entries belong to $0,1,2,3,4,5$ heads. The entry for $4$ heads is $5$.
>

**u07-s01-q3.** A prize is won with $0$, $1$, $4$ or $5$ heads. How many of the $32$ outcomes win a prize?

- A. $2$
- B. $6$
- C. $11$
- D. $12$ **← correct**

> **Why:** Add the row entries for $0,1,4,5$ heads. 
>

**u07-s01-q4.** The organiser adds a sixth coin. By adding adjacent entries of the 5th row, the number of outcomes with exactly $3$ heads out of $6$ coins is

- A. $20$ **← correct**
- B. $30$
- C. $35$
- D. $40$

> **Why:** Each entry of the 6th row is the sum of the two entries above it. The entry for $3$ heads is the fourth one, between the two $10$'s. 
>


### Scenario set: 

**u07-s02-q1.** How many terms does the exact expansion of $(1+x)^5$ have?

- A. $5$
- B. $6$ **← correct**
- C. $10$
- D. infinitely many

> **Why:** For a positive integer index $n$ the expansion of $(1+x)^n$ stops after $n+1$ terms, so here $6$.
>

**u07-s02-q2.** Using the first three terms of the expansion of $(1+x)^5$ with $x=0.02$, the value of $(1.02)^5$ is approximately

- A. $1.020$
- B. $1.100$
- C. $1.102$
- D. $1.104$ **← correct**

> **Why:** The first three terms are $1+5x+10x^2$. 
>

**u07-s02-q3.** Using the first three terms of the binomial series for $(1+x)^{-1}$ with $x=0.02$, the value of $(1.02)^{-1}$ is approximately

- A. $0.9796$
- B. $0.9800$
- C. $0.9804$ **← correct**
- D. $1.0204$

> **Why:** The series is $1-x+x^2-\cdots$. 
>

**u07-s02-q4.** For which of the following values of $x$ is the binomial series for $(1+x)^{-1}$ convergent?

- A. $-1.5$
- B. $0.8$ **← correct**
- C. $1.2$
- D. $2$

> **Why:** The series for a negative index is convergent only when $|x|<1$. Of the given values only $0.8$ satisfies this.
>


## Unit 8 — Fundamental laws of trigonometry

**u08-m001.** The distance between the points $A(-1,2)$ and $B(5,10)$, in units, is

- A. $8$
- B. $10$ **← correct**
- C. $14$
- D. $100$

> **Why:** Use the distance formula. 
>
> **Common trap:** $100$ is the value of $AB^2$; the square root was forgotten. $14$ adds the two differences $6+8$.
>

**u08-m002.** Which of the following points is at a distance of $5$ units from the origin?

- A. $(3,-4)$ **← correct**
- B. $(4,5)$
- C. $(2,3)$
- D. $(5,5)$

> **Why:** The distance of $(x,y)$ from the origin is $\sqrt{x^2+y^2}$. For $(3,-4)$ it is $\sqrt{9+16}=5$. The other points give $\sqrt{13}$, $\sqrt{41}$ and $\sqrt{50}$.
>
> **Common trap:** $(4,5)$ is tempting because it contains the number $5$, but its distance is $\sqrt{41}$.
>

**u08-m003.** $\cos(\alpha+\beta)$ is equal to

- A. $\cos\alpha\cos\beta-\sin\alpha\sin\beta$ **← correct**
- B. $\cos\alpha\cos\beta+\sin\alpha\sin\beta$
- C. $\sin\alpha\cos\beta+\cos\alpha\sin\beta$
- D. $\cos\alpha+\cos\beta$

> **Why:** Replacing $\beta$ by $-\beta$ in the fundamental law and using $\cos(-\beta)=\cos\beta$, $\sin(-\beta)=-\sin\beta$ gives: 
>
> **Common trap:** The sign changes for cosine: $+$ inside the bracket gives $-$ between the products. The second option is $\cos(\alpha-\beta)$.
>

**u08-m004.** On the unit circle the points $P(\cos\alpha,\sin\alpha)$ and $Q(\cos\beta,\sin\beta)$ are joined. By the distance formula, $PQ^2$ equals

- A. $2-2\cos\alpha\cos\beta-2\sin\alpha\sin\beta$ **← correct**
- B. $2-2\cos\alpha\cos\beta+2\sin\alpha\sin\beta$
- C. $2+2\cos\alpha\cos\beta+2\sin\alpha\sin\beta$
- D. $2-2\sin\alpha\cos\beta-2\cos\alpha\sin\beta$

> **Why:**  using $\cos^2\theta+\sin^2\theta=1$ twice. Equating this with the chord for the angle $\alpha-\beta$, which is $2-2\cos(\alpha-\beta)$, proves the fundamental law.
>
> **Common trap:** Mixing sine and cosine terms, as in the last option, gives $2-2\sin(\alpha+\beta)$, which is not the chord length.
>

**u08-m005.** The exact value of $\cos75^\circ$ is

- A. $\dfrac{\sqrt3-\sqrt2}{2}$
- B. $\dfrac{\sqrt6-\sqrt2}{4}$ **← correct**
- C. $\dfrac{\sqrt3-1}{2}$
- D. $\dfrac{\sqrt6+\sqrt2}{4}$

> **Why:** 
>
> **Common trap:** $\dfrac{\sqrt6+\sqrt2}{4}$ is $\cos15^\circ$, obtained by using $+$ between the products.
>

**u08-m006.** Which one of the following is an identity, true for all angles $\alpha$ and $\beta$?

- A. $\sin(\alpha+\beta)=\sin\alpha+\sin\beta$
- B. $\cos(\alpha+\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$
- C. $\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$ **← correct**
- D. $\cos(\alpha-\beta)=\cos\alpha-\cos\beta$

> **Why:** For sine the sign between the products is the same as the sign inside the bracket, so only the third statement is correct. The second has the wrong sign, and the first and last wrongly distribute the function over the sum or difference.
>
> **Common trap:** $\cos(\alpha-\beta)\neq\cos\alpha-\cos\beta$; a trigonometric ratio does not distribute over a sum.
>

**u08-m007.** If $\tan\alpha=\dfrac12$ and $\tan\beta=\dfrac13$, then $\tan(\alpha+\beta)$ equals

- A. $\dfrac16$
- B. $\dfrac56$
- C. $1$ **← correct**
- D. $5$

> **Why:** 
>
> **Common trap:** $\dfrac56$ is only the numerator; the denominator $1-\tan\alpha\tan\beta=\dfrac56$ was left out.
>

**u08-m008.** The exact value of $\tan75^\circ$ is

- A. $2-\sqrt3$
- B. $\sqrt3-1$
- C. $\sqrt3+1$
- D. $2+\sqrt3$ **← correct**

> **Why:** 
>
> **Common trap:** $2-\sqrt3$ is $\tan15^\circ$, found by using the difference formula instead of the sum formula.
>

**u08-m009.** Angles $\alpha$ and $\beta$ are acute with $\sin\alpha=\dfrac45$ and $\cos\beta=\dfrac{5}{13}$. The value of $\cos(\alpha-\beta)$ is

- A. $-\dfrac{33}{65}$
- B. $-\dfrac{16}{65}$
- C. $\dfrac{56}{65}$
- D. $\dfrac{63}{65}$ **← correct**

> **Why:** Both angles are acute, so $\cos\alpha=\dfrac35$ and $\sin\beta=\dfrac{12}{13}$. 
>
> **Common trap:** $-\dfrac{33}{65}$ is $\cos(\alpha+\beta)$ and $\dfrac{56}{65}$ is $\sin(\alpha+\beta)$: the wrong identity was used.
>

**u08-m010.** By the fundamental law, $\cos(90^\circ-60^\circ)$ equals

- A. $-\dfrac{\sqrt3}{2}$
- B. $-\dfrac12$
- C. $\dfrac12$
- D. $\dfrac{\sqrt3}{2}$ **← correct**

> **Why:** 
>
> **Common trap:** $-\dfrac12$ comes from the false rule $\cos(90^\circ-60^\circ)=\cos90^\circ-\cos60^\circ$.
>

**u08-m011.** In a triangle $ABC$, $\tan A=2$ and $\tan B=3$. Then $\tan C$ equals

- A. $-1$
- B. $\dfrac15$
- C. $1$ **← correct**
- D. $5$

> **Why:** Since $C=180^\circ-(A+B)$, $\tan C=-\tan(A+B)$. 
>
> **Common trap:** $-1$ results from forgetting the minus sign in $\tan(180^\circ-\theta)=-\tan\theta$.
>

**u08-m012.** $\sin\left(\dfrac{3\pi}{2}-\theta\right)$ is equal to

- A. $-\cos\theta$ **← correct**
- B. $\cos\theta$
- C. $\sin\theta$
- D. $-\sin\theta$

> **Why:** $\dfrac{3\pi}{2}$ is an odd multiple of a right angle, so sine changes to cosine. For acute $\theta$, the angle $\dfrac{3\pi}{2}-\theta$ lies in quadrant III where sine is negative. Hence the result is $-\cos\theta$.
>
> **Common trap:** $\cos\theta$ forgets the sign, which is negative in quadrant III.
>

**u08-m013.** $\tan\left(\dfrac{3\pi}{2}-\theta\right)$ is equal to

- A. $\tan\theta$
- B. $-\tan\theta$
- C. $\cot\theta$ **← correct**
- D. $-\cot\theta$

> **Why:** An odd multiple of a right angle changes tangent to cotangent. The angle $\dfrac{3\pi}{2}-\theta$ is in quadrant III where tangent is positive, so the result is $+\cot\theta$.
>
> **Common trap:** $-\cot\theta$ is $\tan\left(\dfrac{3\pi}{2}+\theta\right)$, where the angle lies in quadrant IV.
>

**u08-m014.** The value of $\sin300^\circ$ is

- A. $-\dfrac{\sqrt3}{2}$ **← correct**
- B. $-\dfrac12$
- C. $\dfrac12$
- D. $\dfrac{\sqrt3}{2}$

> **Why:** 
>
> **Common trap:** $\dfrac{\sqrt3}{2}$ is $\sin60^\circ$; the angle $300^\circ$ lies in quadrant IV where sine is negative.
>

**u08-m015.** The value of $\sin240^\circ\cos150^\circ$ is

- A. $-\dfrac34$
- B. $-\dfrac14$
- C. $\dfrac14$
- D. $\dfrac34$ **← correct**

> **Why:** $\sin240^\circ=\sin(180^\circ+60^\circ)=-\dfrac{\sqrt3}{2}$ and $\cos150^\circ=\cos(180^\circ-30^\circ)=-\dfrac{\sqrt3}{2}$. 
>
> **Common trap:** $-\dfrac34$ arises when only one of the two negative signs is noticed.
>

**u08-m016.** For every angle $\theta$, $\cos\left(\dfrac{\pi}{2}+\theta\right)+\sin(\pi+\theta)$ is equal to

- A. $\sin\theta-\cos\theta$
- B. $0$
- C. $2\sin\theta$
- D. $-2\sin\theta$ **← correct**

> **Why:** $\cos\left(\dfrac{\pi}{2}+\theta\right)=-\sin\theta$ and $\sin(\pi+\theta)=-\sin\theta$, so the sum is $-2\sin\theta$.
>
> **Common trap:** If $\cos\left(\dfrac{\pi}{2}+\theta\right)$ is taken as $+\sin\theta$ the terms cancel and give $0$.
>

**u08-m017.** The expression $\sin(\pi-\theta)\cos\left(\dfrac{\pi}{2}-\theta\right)+\cos(\pi-\theta)\sin\left(\dfrac{\pi}{2}-\theta\right)$ simplifies to

- A. $-\cos2\theta$ **← correct**
- B. $\cos2\theta$
- C. $\sin2\theta$
- D. $1$

> **Why:** Using the allied angle results, $\sin(\pi-\theta)=\sin\theta$, $\cos\left(\dfrac{\pi}{2}-\theta\right)=\sin\theta$, $\cos(\pi-\theta)=-\cos\theta$ and $\sin\left(\dfrac{\pi}{2}-\theta\right)=\cos\theta$. 
>
> **Common trap:** $1$ comes from reading both products as positive, giving $\sin^2\theta+\cos^2\theta$.
>

**u08-m018.** For an acute angle $\theta$, the signs of $\sin(2\pi-\theta)$, $\cos(2\pi-\theta)$ and $\tan(2\pi-\theta)$ are respectively

- A. $+,\ +,\ +$
- B. $-,\ -,\ +$
- C. $-,\ +,\ -$ **← correct**
- D. $+,\ -,\ -$

> **Why:** The angle $2\pi-\theta$ lies in quadrant IV, where sine and tangent are negative and cosine is positive. The ratios are $-\sin\theta$, $\cos\theta$ and $-\tan\theta$.
>
> **Common trap:** $+,\ -,\ -$ is the sign pattern of quadrant II, the quadrant of $\pi-\theta$.
>

**u08-m019.** If $\sin\theta=\dfrac35$ and $\theta$ lies in quadrant II, the value of $\cos(\pi+\theta)$ is

- A. $-\dfrac45$
- B. $-\dfrac35$
- C. $\dfrac35$
- D. $\dfrac45$ **← correct**

> **Why:** In quadrant II cosine is negative, so $\cos\theta=-\dfrac45$. Then: 
>
> **Common trap:** $-\dfrac45$ is $\cos\theta$ itself; the extra sign change from $\pi+\theta$ was missed.
>

**u08-m020.** If $\tan(y+45^\circ)=3$, then $\tan y$ equals

- A. $\dfrac13$
- B. $\dfrac12$ **← correct**
- C. $2$
- D. $3$

> **Why:** Let $t=\tan y$. Then $\dfrac{t+1}{1-t}=3$, so $t+1=3-3t$ and $4t=2$: 
>
> **Common trap:** $2$ is the reciprocal; it results from solving $\dfrac{1-t}{1+t}=3$ by mistake.
>

**u08-m021.** $\sqrt3\sin\theta+\cos\theta$ can be written as

- A. $\sqrt2\sin\left(\theta+\dfrac{\pi}{4}\right)$
- B. $2\sin\left(\theta+\dfrac{\pi}{3}\right)$
- C. $4\sin\left(\theta+\dfrac{\pi}{6}\right)$
- D. $2\sin\left(\theta+\dfrac{\pi}{6}\right)$ **← correct**

> **Why:** Here $a=\sqrt3$ and $b=1$, so $r=\sqrt{3+1}=2$ and $\tan\phi=\dfrac ba=\dfrac{1}{\sqrt3}$, giving $\phi=\dfrac{\pi}{6}$. 
>
> **Common trap:** $\phi=\dfrac{\pi}{3}$ results from using $\tan\phi=\dfrac ab$ (swapping $a$ and $b$).
>

**u08-m022.** The maximum value of $3\sin\theta+4\cos\theta$ is

- A. $3$
- B. $4$
- C. $5$ **← correct**
- D. $7$

> **Why:** Write it as $r\sin(\theta+\phi)$ with $r=\sqrt{3^2+4^2}=5$. Since $\sin(\theta+\phi)$ has maximum value $1$, the maximum is $5$.
>
> **Common trap:** $7=3+4$ would need both terms to reach their maximum at the same angle, which is impossible.
>

**u08-m023.** In writing $-\sin\theta+\sqrt3\cos\theta=r\sin(\theta+\phi)$ with $0^\circ<\phi<360^\circ$, the values of $r$ and $\phi$ are

- A. $r=2,\ \phi=120^\circ$ **← correct**
- B. $r=2,\ \phi=60^\circ$
- C. $r=2,\ \phi=-60^\circ$
- D. $r=4,\ \phi=120^\circ$

> **Why:** $a=-1$ and $b=\sqrt3$, so $r=2$, $r\cos\phi=-1$ and $r\sin\phi=\sqrt3$. The point $(-1,\sqrt3)$ is in quadrant II, so $\phi=180^\circ-60^\circ=120^\circ$.
>
> **Common trap:** $\tan^{-1}\left(\dfrac{\sqrt3}{-1}\right)=-60^\circ$ on a calculator is in the wrong quadrant; $180^\circ$ must be added.
>

**u08-m024.** The minimum value of $5\sin\theta+12\cos\theta$ is

- A. $-17$
- B. $-13$ **← correct**
- C. $-5$
- D. $0$

> **Why:** $5\sin\theta+12\cos\theta=13\sin(\theta+\phi)$ with $r=\sqrt{25+144}=13$. The sine ranges from $-1$ to $1$, so the minimum is $-13$.
>
> **Common trap:** $-17$ adds the coefficients, $-(5+12)$, instead of using $r=\sqrt{a^2+b^2}$.
>

**u08-m025.** The smallest positive value of $\theta$ at which $\sin\theta+\cos\theta$ is maximum is

- A. $\dfrac{\pi}{6}$
- B. $\dfrac{\pi}{4}$ **← correct**
- C. $\dfrac{\pi}{3}$
- D. $\dfrac{\pi}{2}$

> **Why:** $\sin\theta+\cos\theta=\sqrt2\sin\left(\theta+\dfrac{\pi}{4}\right)$, which is maximum when $\theta+\dfrac{\pi}{4}=\dfrac{\pi}{2}$, that is $\theta=\dfrac{\pi}{4}$.
>
> **Common trap:** At $\theta=\dfrac{\pi}{2}$ the sum is $1$, but at $\dfrac{\pi}{4}$ it is $\sqrt2$, which is larger.
>

**u08-m026.** Which of the following is NOT equal to $\cos2\alpha$ for every $\alpha$?

- A. $\cos^2\alpha-\sin^2\alpha$
- B. $2\cos^2\alpha-1$
- C. $1-2\cos^2\alpha$ **← correct**
- D. $1-2\sin^2\alpha$

> **Why:** The three forms of $\cos2\alpha$ are $\cos^2\alpha-\sin^2\alpha$, $2\cos^2\alpha-1$ and $1-2\sin^2\alpha$. The expression $1-2\cos^2\alpha$ equals $-\cos2\alpha$.
>
> **Common trap:** $1-2\cos^2\alpha$ looks like a mixture of the last two forms but has the sign reversed.
>

**u08-m027.** If $\tan\theta=\dfrac34$, then $\tan2\theta$ equals

- A. $\dfrac{7}{24}$
- B. $\dfrac{24}{25}$
- C. $\dfrac32$
- D. $\dfrac{24}{7}$ **← correct**

> **Why:** 
>
> **Common trap:** $\dfrac32$ is only $2\tan\theta$, and $\dfrac{24}{25}$ is $\sin2\theta$.
>

**u08-m028.** If $\cos\theta=\dfrac{5}{13}$ and $\theta$ lies in quadrant IV, then $\sin2\theta$ equals

- A. $-\dfrac{120}{169}$ **← correct**
- B. $-\dfrac{60}{169}$
- C. $\dfrac{60}{169}$
- D. $\dfrac{120}{169}$

> **Why:** In quadrant IV sine is negative, so $\sin\theta=-\dfrac{12}{13}$. 
>
> **Common trap:** $\dfrac{120}{169}$ takes $\sin\theta$ as positive, ignoring the quadrant.
>

**u08-m029.** If $\pi<\theta<\dfrac{3\pi}{2}$, then $\sin\dfrac{\theta}{2}$ and $\cos\dfrac{\theta}{2}$ are respectively

- A. positive and positive
- B. negative and negative
- C. negative and positive
- D. positive and negative **← correct**

> **Why:** The sign belongs to the half angle. If $\pi<\theta<\dfrac{3\pi}{2}$ then $\dfrac{\pi}{2}<\dfrac{\theta}{2}<\dfrac{3\pi}{4}$, which is quadrant II, where sine is positive and cosine is negative.
>
> **Common trap:** Both negative is the sign pattern of the quadrant of $\theta$ (III), which is the wrong quadrant to use.
>

**u08-m030.** If $\cos\theta=\dfrac19$ and $\theta$ is acute, then $\sin\dfrac{\theta}{2}$ equals

- A. $\dfrac13$
- B. $\dfrac49$
- C. $\dfrac23$ **← correct**
- D. $\dfrac{\sqrt5}{3}$

> **Why:** 
>
> **Common trap:** $\dfrac49$ is $\sin^2\dfrac{\theta}{2}$, and $\dfrac{\sqrt5}{3}$ is $\cos\dfrac{\theta}{2}$.
>

**u08-m031.** The exact value of $\tan22.5^\circ$ is

- A. $\dfrac{\sqrt2-1}{2}$
- B. $\sqrt2-1$ **← correct**
- C. $\dfrac{1}{\sqrt2}$
- D. $\sqrt2+1$

> **Why:** Use $\tan\dfrac{\theta}{2}=\dfrac{1-\cos\theta}{\sin\theta}$ with $\theta=45^\circ$: 
>
> **Common trap:** $\sqrt2+1$ is $\tan67.5^\circ=\cot22.5^\circ$, the reciprocal.
>

**u08-m032.** If $\sin\alpha=\dfrac13$, then $\sin3\alpha$ equals

- A. $-\dfrac13$
- B. $\dfrac59$
- C. $\dfrac{23}{27}$ **← correct**
- D. $1$

> **Why:** 
>
> **Common trap:** $\dfrac59$ uses $\sin^2\alpha$ instead of $\sin^3\alpha$: $1-4\left(\dfrac13\right)^2$.
>

**u08-m033.** The triple angle identity for cosine is $\cos3\alpha=$

- A. $4\cos^3\alpha-3\cos\alpha$ **← correct**
- B. $3\cos\alpha-4\cos^3\alpha$
- C. $3\cos\alpha-\cos^3\alpha$
- D. $4\cos\alpha-3\cos^3\alpha$

> **Why:** Writing $3\alpha=2\alpha+\alpha$ and using the double angle identities gives $\cos3\alpha=4\cos^3\alpha-3\cos\alpha$. The expression $3\sin\alpha-4\sin^3\alpha$ is the identity for $\sin3\alpha$.
>
> **Common trap:** The second option is the sine identity with cosines put in; check with $\alpha=0$, where $\cos3\alpha=1$.
>

**u08-m034.** The value of $1-2\sin^2\dfrac{\pi}{8}$ is

- A. $\dfrac12$
- B. $\dfrac{1}{\sqrt2}$ **← correct**
- C. $\dfrac{\sqrt3}{2}$
- D. $1$

> **Why:** 
>
> **Common trap:** $\dfrac{\sqrt3}{2}$ is a plausible half-angle value, but the angle doubles to $\dfrac{\pi}{4}$, not $\dfrac{\pi}{6}$.
>

**u08-m035.** The value of $\sin15^\circ\cos15^\circ$ is

- A. $\dfrac14$ **← correct**
- B. $\dfrac{\sqrt3}{4}$
- C. $\dfrac12$
- D. $\dfrac{\sqrt3}{2}$

> **Why:** 
>
> **Common trap:** $\dfrac12$ is $\sin30^\circ$ itself; the factor $\dfrac12$ from $\sin2\alpha=2\sin\alpha\cos\alpha$ was forgotten.
>

**u08-m036.** For all $x$ for which both sides are defined, $\dfrac{1-\cos2x}{1+\cos2x}$ is equal to

- A. $\sin^2x$
- B. $\cot^2x$
- C. $\tan^2x$ **← correct**
- D. $\tan2x$

> **Why:** Since $1-\cos2x=2\sin^2x$ and $1+\cos2x=2\cos^2x$, the ratio is $\dfrac{2\sin^2x}{2\cos^2x}=\tan^2x$. This is identity (10) of the unit.
>
> **Common trap:** $\cot^2x$ is the reciprocal, from swapping numerator and denominator.
>

**u08-m037.** If $\tan\theta=\dfrac13$, then $\cos2\theta$ equals

- A. $\dfrac35$
- B. $\dfrac45$ **← correct**
- C. $\dfrac89$
- D. $\dfrac{10}{9}$

> **Why:** 
>
> **Common trap:** $\dfrac35$ is $\sin2\theta$, and $\dfrac89$ is the numerator alone.
>

**u08-m038.** $2\cos\alpha\sin\beta$ is equal to

- A. $\sin(\alpha-\beta)-\sin(\alpha+\beta)$
- B. $\sin(\alpha+\beta)+\sin(\alpha-\beta)$
- C. $\cos(\alpha+\beta)+\cos(\alpha-\beta)$
- D. $\sin(\alpha+\beta)-\sin(\alpha-\beta)$ **← correct**

> **Why:** Subtracting $\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$ from $\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$ gives $2\cos\alpha\sin\beta=\sin(\alpha+\beta)-\sin(\alpha-\beta)$.
>
> **Common trap:** The second option is $2\sin\alpha\cos\beta$: swapping which factor is the sine changes the sign.
>

**u08-m039.** The value of $2\sin75^\circ\sin15^\circ$ is

- A. $-\dfrac12$
- B. $\dfrac12$ **← correct**
- C. $\dfrac{\sqrt3}{2}$
- D. $1$

> **Why:** Use $2\sin\alpha\sin\beta=\cos(\alpha-\beta)-\cos(\alpha+\beta)$: 
>
> **Common trap:** $-\dfrac12$ results from writing $\cos(\alpha+\beta)-\cos(\alpha-\beta)$, which is $-2\sin\alpha\sin\beta$.
>

**u08-m040.** $2\sin5\theta\cos3\theta$ can be written as

- A. $\sin8\theta+\sin2\theta$ **← correct**
- B. $\sin8\theta-\sin2\theta$
- C. $\cos8\theta+\cos2\theta$
- D. $\cos8\theta-\cos2\theta$

> **Why:** Use $2\sin\alpha\cos\beta=\sin(\alpha+\beta)+\sin(\alpha-\beta)$ with $\alpha=5\theta$ and $\beta=3\theta$: 
>
> **Common trap:** The minus sign belongs to $2\cos\alpha\sin\beta$, where the cosine comes first.
>

**u08-m041.** The value of $\sin37.5^\circ\cos7.5^\circ$ is

- A. $\dfrac{\sqrt2-1}{4}$
- B. $\dfrac{\sqrt2+1}{4}$ **← correct**
- C. $\dfrac{\sqrt3+1}{4}$
- D. $\dfrac{\sqrt2+1}{2}$

> **Why:** 
>
> **Common trap:** $\dfrac{\sqrt2+1}{2}$ is the value of $2\sin37.5^\circ\cos7.5^\circ$; the factor $\dfrac12$ was dropped.
>

**u08-m042.** $\cos p-\cos q$ is equal to

- A. $2\cos\dfrac{p+q}{2}\sin\dfrac{p-q}{2}$
- B. $2\sin\dfrac{p+q}{2}\sin\dfrac{p-q}{2}$
- C. $-2\sin\dfrac{p+q}{2}\sin\dfrac{p-q}{2}$ **← correct**
- D. $-2\cos\dfrac{p+q}{2}\cos\dfrac{p-q}{2}$

> **Why:** This is the last sum to product formula: a difference of cosines gives $-2$ times the product of two sines, one of the half sum and one of the half difference.
>
> **Common trap:** The first option is the formula for $\sin p-\sin q$, and the second has the wrong sign.
>

**u08-m043.** The value of $\sin75^\circ-\sin15^\circ$ is

- A. $\dfrac12$
- B. $\dfrac{1}{\sqrt2}$ **← correct**
- C. $\dfrac{\sqrt3}{2}$
- D. $\dfrac{\sqrt6}{2}$

> **Why:** 
>
> **Common trap:** $\dfrac{\sqrt6}{2}$ is $\sin75^\circ+\sin15^\circ$, found with a plus sign.
>

**u08-m044.** For values of $x$ where the expression is defined, $\dfrac{\sin5x+\sin3x}{\cos5x+\cos3x}$ equals

- A. $\tan8x$
- B. $\tan x$
- C. $\cot4x$
- D. $\tan4x$ **← correct**

> **Why:** 
>
> **Common trap:** $\tan8x$ uses the sum of the angles instead of the half sum.
>

**u08-m045.** $\cos3\theta+\cos\theta$ can be written as

- A. $2\cos2\theta\cos\theta$ **← correct**
- B. $2\sin2\theta\cos\theta$
- C. $-2\sin2\theta\sin\theta$
- D. $2\cos3\theta\cos\theta$

> **Why:** Use $\cos p+\cos q=2\cos\dfrac{p+q}{2}\cos\dfrac{p-q}{2}$ with $p=3\theta$ and $q=\theta$: 
>
> **Common trap:** The third option is the formula for $\cos p-\cos q$.
>

**x8:review-8-q1-i.** $\sin(45^\circ-30^\circ)=\dots$

- A. $\dfrac{\sqrt6-\sqrt2}{4}$ **← correct**
- B. $\dfrac{\sqrt6+\sqrt2}{4}$
- C. $\dfrac{\sqrt6-\sqrt2}{2}$
- D. $\dfrac{\sqrt3-\sqrt2}{2}$

> **Why:**  Option (b) is $\sin75^\circ$ (a plus sign), and (c) is twice the correct value.
>

**x8:review-8-q1-ii.** $\tan\left(\dfrac{\pi}{6}+\dfrac{\pi}{4}\right)=\dots$

- A. $\dfrac{\sqrt3-1}{\sqrt3+1}$
- B. $\dfrac{\sqrt3+1}{\sqrt3-1}$ **← correct**
- C. $\dfrac{\sqrt3+1}{-\sqrt3-1}$
- D. $\dfrac{\sqrt3+1}{-\sqrt3+1}$

> **Why:**  The angle is $75^\circ$, in quadrant I, so the value is positive. Options (c) and (d) are negative ((c) equals $-1$), and (a) is $\tan15^\circ$.
>

**x8:review-8-q1-iii.** $\sin22.5^\circ\cos22.5^\circ+\cos22.5^\circ\sin22.5^\circ=\dots$

- A. $\dfrac{-1}{\sqrt3}$
- B. $\dfrac{1}{\sqrt3}$
- C. $\dfrac{1}{\sqrt2}$ **← correct**
- D. $\dfrac{-1}{\sqrt2}$

> **Why:** 
>

**x8:review-8-q1-iv.** $\cos(\pi-\theta)=\dots$

- A. $\sec\theta$
- B. $\pm\cos\theta$
- C. $\cos\theta$
- D. $-\cos\theta$ **← correct**

> **Why:**  The terminal side of $\pi-\theta$ is in quadrant II (for acute $\theta$), where cosine is negative, and the ratio does not change because $\pi$ is an even multiple of a right angle.
>

**x8:review-8-q1-v.** $\tan\left(\dfrac{\pi}{2}+\theta\right)=\dots$

- A. $\cot\theta$
- B. $-\cot\theta$ **← correct**
- C. $\tan\theta$
- D. $-\tan\theta$

> **Why:**  Quadrant II (for acute $\theta$) has negative tangent, which gives the minus sign. Option (a) has the right ratio but the wrong sign.
>

**x8:review-8-q1-vi.** $2\sin\alpha\cos\alpha=\dots$

- A. $\sin(\pi-2\alpha)$ **← correct**
- B. $\sin(\pi+2\alpha)$
- C. $\sin(-2\alpha)$
- D. $\sin2(\pi-\alpha)$

> **Why:** 
>

**x8:review-8-q1-vii.** $\dfrac{\sin2\alpha\cos\alpha}{\cos^3\alpha-\cos\alpha\sin^2\alpha}=\dots$

- A. $\csc2\alpha$
- B. $-\sec2\alpha$
- C. $\tan2\alpha$ **← correct**
- D. $-\tan2\alpha$

> **Why:** 
>

**x8:review-8-q1-viii.** If $\sin\beta=\dfrac35$, then $\cos2\beta=\dots$

- A. $\dfrac{-7}{5}$
- B. $\dfrac75$
- C. $\dfrac{-7}{25}$
- D. $\dfrac{7}{25}$ **← correct**

> **Why:**  Options (a) and (b) have absolute value greater than 1, which no cosine can have. Option (c) has the wrong sign.
>

**x8:review-8-q1-ix.** $\cos^23x-\sin^23x=\dots$

- A. $\sin6x$
- B. $\cos6x$ **← correct**
- C. $-\sin6x$
- D. $-\cos6x$

> **Why:** 
>

**x8:review-8-q1-x.** $(\sin x-\cos x)^2=\dots$

- A. $1+\sin2x$
- B. $1-\cos2x$
- C. $1-\sin2x$ **← correct**
- D. $1+\cos x\sin2x$

> **Why:**  Option (a) has the sign of the middle term wrong; that is the expansion of $(\sin x+\cos x)^2$.
>

**x8:review-8-q1-xi.** $\cos(60^\circ-30^\circ)\neq\dots$

- A. $\cos30^\circ$
- B. $\sin60^\circ$
- C. $\sqrt{1-\sin^230^\circ}$
- D. $\cos60^\circ-\cos30^\circ$ **← correct**

> **Why:**  The question asks for the option that is **not** equal, so the answer is (d).
>

**x8:review-8-q1-xii.** $\dfrac{1-\cos x}{\sin x}=\dots$

- A. $\tan\left(\dfrac x2\right)$ **← correct**
- B. $\cot\left(\dfrac x2\right)$
- C. $-\tan\left(\dfrac x2\right)$
- D. $-\cot\left(\dfrac x2\right)$

> **Why:**  This is the form $\tan\dfrac{\theta}{2}=\dfrac{1-\cos\theta}{\sin\theta}$ quoted in Example 7.
>

**x8:pp-26-B-mcq19.** $\cos(A-B)=$

- A. $\cos A\cos B-\sin A\sin B$
- B. $\cos A\cos B+\sin A\sin B$ **← correct**
- C. $\cos A\sin B+\sin A\cos B$
- D. $\cos A\sin B-\sin A\cos B$

> **Why:** This is the fundamental law of trigonometry: $\cos(A-B)=\cos A\cos B+\sin A\sin B$. The sign between the products is **plus** for the cosine of a difference. Option A is $\cos(A+B)$, and C and D are sine formulas ($C$ is $\sin(A+B)$ and D is $\sin(B-A)$ with the wrong sign).
>

**x8:pp-26-B-mcq20.** Using product to sum or difference formula $\sin 60^\circ\sin 30^\circ=$

- A. $\dfrac{\sqrt3}{4}$ **← correct**
- B. $\dfrac{\sqrt3}{2}$
- C. 1
- D. $-1$

> **Why:** For two sines use $-2\sin\alpha\sin\beta=\cos(\alpha+\beta)-\cos(\alpha-\beta)$, that is $\sin\alpha\sin\beta=\dfrac12\big[\cos(\alpha-\beta)-\cos(\alpha+\beta)\big]$.  Option B, $\dfrac{\sqrt3}{2}$, is $\sin60^\circ$ alone and forgets the factor $\sin30^\circ=\dfrac12$. Check: $0.866\times0.5=0.433=\dfrac{\sqrt3}{4}$.
>

**x8:pp-26-D-mcq14.** $\cos(\pi+\beta)$ is equal to:

- A. $\cos\beta$
- B. $-\cos\beta$ **← correct**
- C. $\sin\beta$
- D. $-\sin\beta$

> **Why:** $\pi+\beta$ is an allied angle, and $\pi$ is an even multiple of a right angle, so cosine keeps its name. The angle $\pi+\beta$ is in the third quadrant, where cosine is negative.  Options C and D change cosine into sine, which happens only for $\dfrac{\pi}{2}$ and $\dfrac{3\pi}{2}$.
>

**x8:pp-26-D-mcq15.** $\cos A\cos B$ is equal to:

- A. $\dfrac12[\cos(A+B)+\cos(A-B)]$ **← correct**
- B. $\cos(A+B)$
- C. $\cos(A-B)$
- D. $\dfrac12[\sin(A+B)+\sin(A-B)]$

> **Why:** Add the formulas $\cos(A+B)=\cos A\cos B-\sin A\sin B$ and $\cos(A-B)=\cos A\cos B+\sin A\sin B$. The sine terms cancel.  Option D is the formula for $\sin A\cos B$, not $\cos A\cos B$.
>

**x8:pp-25-B-mcq14.** If $\tan\theta=2$, what is the value of $\cos\theta$ when $\theta$ is in the first quadrant?

- A. $\dfrac{1}{\sqrt{3}}$
- B. $\dfrac{2}{\sqrt{5}}$
- C. $\sqrt{5}$
- D. $\dfrac{1}{\sqrt{5}}$ **← correct**

> **Why:** $\tan\theta=2=\dfrac21$ in the first quadrant: opposite side $2$, adjacent side $1$, so the hypotenuse is $\sqrt{1^2+2^2}=\sqrt5$.  Option B, $\dfrac2{\sqrt5}$, is $\sin\theta$ (opposite over hypotenuse), the ratio most often confused with cosine here.
>

**x8:pp-25-B-mcq15.** If $\sin x=\dfrac{3}{5}$, what is the value of $\sin 2x$? $(0^\circ<x<90^\circ)$

- A. $\dfrac{12}{25}$
- B. $\dfrac{24}{25}$ **← correct**
- C. $\dfrac{7}{25}$
- D. $\dfrac{25}{25}$

> **Why:** $\sin x=\dfrac35$ with $x$ acute gives $\cos x=\sqrt{1-\dfrac9{25}}=\dfrac45$.  Option A, $\dfrac{12}{25}$, forgets the factor $2$, and C, $\dfrac7{25}$, is $\cos2x=1-2\sin^2x$.
>

**x8:pp-25-B-mcq18.** The expression $\sin 75^\circ\cos 15^\circ$ is equivalent to:

- A. $\tfrac{1}{2}(\sin 90^\circ+\sin 60^\circ)$ **← correct**
- B. $\tfrac{1}{2}(\cos 90^\circ+\cos 60^\circ)$
- C. $\tfrac{1}{2}(\sin 60^\circ-\sin 90^\circ)$
- D. $\tfrac{1}{2}(\cos 60^\circ-\cos 90^\circ)$

> **Why:** Use $2\sin\alpha\cos\beta=\sin(\alpha+\beta)+\sin(\alpha-\beta)$ with $\alpha=75^\circ$, $\beta=15^\circ$.  Options B and D are cosine sums, which come from $\cos\alpha\cos\beta$ or $\sin\alpha\sin\beta$, and C has the wrong sign. Check: $\dfrac12(1+0.866)=0.933=0.966\times0.966$.
>

**x8:pp-25-D-mcq14.** $\sin 75^\circ\cos 15^\circ=$

- A. $\tfrac{1}{2}(\sin 90^\circ+\sin 60^\circ)$ **← correct**
- B. $\tfrac{1}{2}(\cos 90^\circ+\cos 60^\circ)$
- C. $\tfrac{1}{2}(\sin 60^\circ-\sin 90^\circ)$
- D. $\tfrac{1}{2}(\cos 60^\circ-\cos 90^\circ)$

> **Why:** Use $2\sin\alpha\cos\beta=\sin(\alpha+\beta)+\sin(\alpha-\beta)$ with $\alpha=75^\circ$ and $\beta=15^\circ$.  The other options are cosine sums or differences, or have the wrong sign.
>

**x8:pp-25-D-mcq15.** What is value of $\cos\left(\dfrac{\theta}{2}\right)$, if $\cos\theta=\dfrac12$; $(0<\theta<90^\circ)$

- A. $\dfrac{\sqrt3}{2}$ **← correct**
- B. $\dfrac{1}{2}$
- C. $\dfrac{1}{\sqrt2}$
- D. $\dfrac{1}{2\sqrt2}$

> **Why:** $\theta$ is acute, so $\dfrac\theta2$ is acute and $\cos\dfrac\theta2>0$. Use the half angle identity.  Option B, $\dfrac12$, is $\cos\theta$ itself, and C is $\cos45^\circ$. Check: $\cos\theta=\dfrac12$ gives $\theta=60^\circ$, and $\cos30^\circ=\dfrac{\sqrt3}2$.
>


### Scenario set: 

**u08-s01-q1.** What is the current at the phase angle $\theta=0^\circ$?

- A. $0\,\mathrm{A}$
- B. $6\,\mathrm{A}$
- C. $8\,\mathrm{A}$ **← correct**
- D. $14\,\mathrm{A}$

> **Why:** 
>

**u08-s01-q2.** What is the maximum value of the current?

- A. $7\,\mathrm{A}$
- B. $10\,\mathrm{A}$ **← correct**
- C. $14\,\mathrm{A}$
- D. $100\,\mathrm{A}$

> **Why:** The amplitude is $r=\sqrt{a^2+b^2}$: 
>

**u08-s01-q3.** Which single sine form is equal to the current?

- A. $10\sin(\theta-53.1^\circ)$
- B. $10\sin(\theta+36.9^\circ)$
- C. $14\sin(\theta+53.1^\circ)$
- D. $10\sin(\theta+53.1^\circ)$ **← correct**

> **Why:** Here $a=6$, $b=8$, $r=10$ and $\tan\phi=\dfrac ba=\dfrac43$, so $\phi\approx53.1^\circ$ (both $a$ and $b$ are positive, so $\phi$ is in quadrant I). 
>

**u08-s01-q4.** What is the smallest positive phase angle $\theta$ at which the current is maximum?

- A. $36.9^\circ$ **← correct**
- B. $53.1^\circ$
- C. $90^\circ$
- D. $143.1^\circ$

> **Why:** With $i=10\sin(\theta+53.1^\circ)$, the maximum occurs when $\theta+53.1^\circ=90^\circ$: 
>


### Scenario set: 

**u08-s02-q1.** Mix 1, $\sin7t+\sin3t$, is equal to

- A. $2\sin10t\cos4t$
- B. $2\sin5t\cos2t$ **← correct**
- C. $2\cos5t\sin2t$
- D. $2\cos5t\cos2t$

> **Why:** Use $\sin p+\sin q=2\sin\dfrac{p+q}{2}\cos\dfrac{p-q}{2}$ with $p=7t$ and $q=3t$: 
>

**u08-s02-q2.** Mix 2, $\cos7t-\cos3t$, is equal to

- A. $-2\sin5t\sin2t$ **← correct**
- B. $-2\cos5t\cos2t$
- C. $2\sin5t\sin2t$
- D. $2\cos5t\cos2t$

> **Why:** Use $\cos p-\cos q=-2\sin\dfrac{p+q}{2}\sin\dfrac{p-q}{2}$: 
>

**u08-s02-q3.** Mix 3, $2\cos4t\sin t$, written as a difference of sines, is

- A. $\sin5t+\sin3t$
- B. $\sin3t-\sin5t$
- C. $\cos5t-\cos3t$
- D. $\sin5t-\sin3t$ **← correct**

> **Why:** Use $2\cos\alpha\sin\beta=\sin(\alpha+\beta)-\sin(\alpha-\beta)$ with $\alpha=4t$ and $\beta=t$: 
>

**u08-s02-q4.** The check value $\sin75^\circ+\sin15^\circ$ equals

- A. $\dfrac{1}{\sqrt2}$
- B. $\dfrac{\sqrt3}{2}$
- C. $\dfrac{\sqrt6}{2}$ **← correct**
- D. $\sqrt3$

> **Why:** 
>


## Unit 9 — Trigonometric functions

**u09-m001.** The domain of $y=\tan x$ is

- A. $\mathbb{R}-\{n\pi,\ n\in\mathbb{Z}\}$
- B. $\mathbb{R}-\{(2n+1)\frac{\pi}{2},\ n\in\mathbb{Z}\}$ **← correct**
- C. $\mathbb{R}$
- D. $\mathbb{R}-\{2n\pi,\ n\in\mathbb{Z}\}$

> **Why:** $\tan x=\dfrac{\sin x}{\cos x}$ is undefined where $\cos x=0$, that is at the odd multiples of $\dfrac{\pi}{2}$.
>
> **Common trap:** $\mathbb{R}-\{n\pi\}$ is the domain of $\cot x$ (and $\operatorname{cosec}x$), which fail where $\sin x=0$.
>

**u09-m002.** Which function never takes a value in the open interval $(-1,1)$?

- A. $y=\sin x$
- B. $y=\cos x$
- C. $y=\sec x$ **← correct**
- D. $y=\tan x$

> **Why:** Since $|\cos x|\le1$, its reciprocal satisfies $|\sec x|\ge1$, so $\sec x\le-1$ or $\sec x\ge1$ (the same holds for $\operatorname{cosec}x$).
>
> **Common trap:** $\tan x$ takes every real value, including those between $-1$ and $1$; so do $\sin x$ and $\cos x$.
>

**u09-m003.** The function $y=\sec2x$ is NOT defined at $x$ equal to

- A. $\dfrac{\pi}{8}$
- B. $\dfrac{\pi}{4}$ **← correct**
- C. $\dfrac{\pi}{2}$
- D. $\pi$

> **Why:** $\sec2x=\dfrac{1}{\cos2x}$ fails when $\cos2x=0$, that is $2x=\dfrac{\pi}{2}$, so $x=\dfrac{\pi}{4}$. Check the others: $\cos\dfrac{\pi}{4}$, $\cos\pi=-1$ and $\cos2\pi=1$ are all non-zero.
>
> **Common trap:** $\dfrac{\pi}{2}$ is where $\sec x$ fails; the factor $2$ in $2x$ was ignored.
>

**u09-m004.** The range of $y=3-2\cos x$ is

- A. $[-2,2]$
- B. $[1,3]$
- C. $[1,5]$ **← correct**
- D. $[-1,5]$

> **Why:** From $-1\le\cos x\le1$ we get $-2\le-2\cos x\le2$ (the inequalities reverse when multiplied by $-2$). Adding $3$: $1\le3-2\cos x\le5$.
>
> **Common trap:** $[-2,2]$ ignores the shift of $3$ units upward.
>

**u09-m005.** The range of $y=\dfrac{1}{3-\sin x}$ is

- A. $\left[\dfrac14,\dfrac12\right]$ **← correct**
- B. $\left[\dfrac13,\dfrac12\right]$
- C. $\left[\dfrac14,\dfrac13\right]$
- D. $[2,4]$

> **Why:** $-1\le\sin x\le1$ gives $-1\le-\sin x\le1$, so $2\le3-\sin x\le4$. Taking reciprocals of positive numbers reverses the order: $\dfrac14\le y\le\dfrac12$.
>
> **Common trap:** $[2,4]$ is the range of the denominator; the reciprocal was not taken.
>

**u09-m006.** Which of the following values can $\sec\theta$ NOT take?

- A. $-3$
- B. $-1$
- C. $\dfrac12$ **← correct**
- D. $1$

> **Why:** The range of $\sec\theta$ is $y\ge1$ or $y\le-1$, because $|\cos\theta|\le1$. A value such as $\dfrac12$ lies in $(-1,1)$, which is never reached.
>
> **Common trap:** $\pm1$ are the boundary values and are reached (at $\theta=0$ and $\theta=\pi$).
>

**u09-m007.** Which of the following functions is defined for every real number $\theta$?

- A. $\sec\theta$
- B. $\operatorname{cosec}\theta$
- C. $\cot\theta$
- D. $\cos\theta$ **← correct**

> **Why:** Sine and cosine have domain $\mathbb{R}$. The other four functions are quotients and fail where their denominator ($\cos\theta$ or $\sin\theta$) is zero.
>

**u09-m008.** How many integers lie in the range of $y=5-3\sin x$?

- A. $6$
- B. $7$ **← correct**
- C. $8$
- D. $11$

> **Why:** The range is $[5-3,\,5+3]=[2,8]$. The integers $2,3,4,5,6,7,8$ give $7$ values.
>
> **Common trap:** $6$ is the length $8-2$ of the interval; both end points must be counted.
>

**u09-m009.** For every real $\theta$ at which it is defined, which inequality is true?

- A. $|\tan\theta|\le1$
- B. $\cos\theta\ge0$
- C. $\sin^2\theta\ge1$
- D. $\sec^2\theta\ge1$ **← correct**

> **Why:** Since $|\cos\theta|\le1$, its reciprocal obeys $|\sec\theta|\ge1$, so $\sec^2\theta\ge1$. The other three fail: $\tan\dfrac{\pi}{3}=\sqrt3$, $\cos\pi=-1$ and $\sin^20=0$.
>

**u09-m010.** The period of $y=\tan x$ is

- A. $\dfrac{\pi}{2}$
- B. $\pi$ **← correct**
- C. $\dfrac{3\pi}{2}$
- D. $2\pi$

> **Why:** $\tan(x+\pi)=\tan x$ and no smaller positive number works, so the period is $\pi$.
>
> **Common trap:** $2\pi$ is the period of $\sin x$ and $\cos x$; it is a period of $\tan x$ but not the smallest one.
>

**u09-m011.** If $p$ is the period of $f(x)$, then the period of $f(ax+b)$, where $a\neq0$, is

- A. $p\,|a|$
- B. $\dfrac{|a|}{p}$
- C. $\dfrac{p}{|a|}$ **← correct**
- D. $\dfrac{p}{|a|}+b$

> **Why:** The input $ax+b$ must increase by $p$ for one full cycle, which takes $\dfrac{p}{|a|}$ units of $x$. The number $b$ only slides the graph sideways.
>

**u09-m012.** The period of $f(x)=3\sin(5x+1)-4$ is

- A. $\dfrac{\pi}{5}$
- B. $\dfrac{2\pi}{5}$ **← correct**
- C. $2\pi$
- D. $10\pi$

> **Why:** The factors $3$, $1$ and $-4$ do not change the period. Only the coefficient $5$ of $x$ matters: 
>
> **Common trap:** $10\pi$ multiplies $2\pi$ by $5$ instead of dividing.
>

**u09-m013.** The period of $f(x)=\sin\dfrac{\pi x}{2}$ is

- A. $2$
- B. $\pi$
- C. $4$ **← correct**
- D. $2\pi$

> **Why:** Here the coefficient of $x$ is $\dfrac{\pi}{2}$, so 
>
> **Common trap:** $2\pi$ is the period of $\sin x$ itself; $2$ is the period of a tangent with the same coefficient.
>

**u09-m014.** The period of $f(x)=\sin\dfrac{x}{2}+\cos\dfrac{x}{3}$ is

- A. $2\pi$
- B. $10\pi$
- C. $12\pi$ **← correct**
- D. $24\pi$

> **Why:** The periods are $\dfrac{2\pi}{1/2}=4\pi$ and $\dfrac{2\pi}{1/3}=6\pi$. The sum repeats after the L.C.M.: 
>
> **Common trap:** $24\pi$ is the product $4\times6$, which is a period but not the least one; $2\pi$ uses the H.C.F.
>

**u09-m015.** The period of $f(x)=\cos^{4}x$ is

- A. $\dfrac{\pi}{2}$
- B. $\pi$ **← correct**
- C. $2\pi$
- D. $4\pi$

> **Why:** For an even power $n$, the period of $\cos^{n}x$ is $\dfrac{2\pi}{2}=\pi$ (for an odd power it is $2\pi$).
>
> **Common trap:** $2\pi$ is correct for an odd power such as $\cos^3x$, not for an even one.
>

**u09-m016.** Taking the period of a function to mean the smallest positive $p$ with $f(x+p)=f(x)$, which of the following functions does NOT have period $2\pi$?

- A. $\sec x$
- B. $\cos x$
- C. $\operatorname{cosec}x$
- D. $\cot x$ **← correct**

> **Why:** $\cot x$ has period $\pi$, since $\cot(x+\pi)=\cot x$ ($2\pi$ is a repeat of the period, not the smallest one). $\cos x$ and $\sec x$ (its reciprocal) have period $2\pi$, and so do $\sin x$ and $\operatorname{cosec}x$.
>
> **Common trap:** A reciprocal keeps the period of the original function, so $\sec x$ and $\operatorname{cosec}x$ still have period $2\pi$.
>

**u09-m017.** The graph of $y=\sin3x$ over the interval $[0,2\pi]$ shows how many complete cycles?

- A. $1$
- B. $2$
- C. $3$ **← correct**
- D. $6$

> **Why:** The period is $\dfrac{2\pi}{3}$, so the number of cycles in $2\pi$ is 
>
> **Common trap:** $1$ is the number of cycles of $\sin x$ over the same interval.
>

**u09-m018.** A function $f$ has period $4$ and $f(x)=x^2$ for $0\le x<4$. The value of $f(10)$ is

- A. $4$ **← correct**
- B. $10$
- C. $16$
- D. $100$

> **Why:** Since $f(x+4)=f(x)$, we reduce $10$ by two periods: 
>
> **Common trap:** $100$ squares $10$ directly, forgetting that $10$ is outside the interval $[0,4)$ on which $x^2$ is used.
>

**u09-m019.** The period of $f(x)=\sec\dfrac{2x}{3}$ is

- A. $\dfrac{2\pi}{3}$
- B. $\dfrac{4\pi}{3}$
- C. $\dfrac{3\pi}{2}$
- D. $3\pi$ **← correct**

> **Why:** $\sec x$ has period $2\pi$, so 
>
> **Common trap:** $\dfrac{3\pi}{2}$ divides $\pi$ (the tangent period) by $\dfrac23$; $\dfrac{4\pi}{3}$ multiplies instead of dividing.
>

**u09-m020.** The greatest value of $y=a+b\sin\theta$, where $a$ and $b$ are real numbers, is

- A. $a+|b|$ **← correct**
- B. $a+b$
- C. $a-|b|$
- D. $|a|+b$

> **Why:** Because $-1\le\sin\theta\le1$, the term $b\sin\theta$ lies between $-|b|$ and $|b|$, so $y_{\max}=a+|b|$ and $y_{\min}=a-|b|$.
>
> **Common trap:** $a+b$ is correct only when $b\ge0$; for negative $b$ the greatest value still uses $|b|$.
>

**u09-m021.** The greatest value of $y=3-4\cos\theta$ is

- A. $-7$
- B. $-1$
- C. $1$
- D. $7$ **← correct**

> **Why:** Here $a=3$ and $b=-4$, so  It occurs when $\cos\theta=-1$.
>
> **Common trap:** $-1$ is $a+b$; the sign of $b$ must be dropped by using $|b|$.
>

**u09-m022.** The least value of $y=2-4\cos(2\theta+1)$ is

- A. $-6$
- B. $-2$ **← correct**
- C. $2$
- D. $6$

> **Why:** The factors $2$ and $1$ inside the cosine do not affect the extreme values. With $a=2$, $b=-4$: 
>
> **Common trap:** $6$ is the greatest value, $2+4$.
>

**u09-m023.** The greatest value of $y=\dfrac{1}{4+3\cos\theta}$ is

- A. $\dfrac17$
- B. $\dfrac14$
- C. $1$ **← correct**
- D. $7$

> **Why:** The denominator $4+3\cos\theta$ has least value $4-3=1$ and greatest value $4+3=7$; both are positive. So the fraction is greatest when the denominator is least: 
>
> **Common trap:** $\dfrac17$ is the least value of the fraction. $7$ is the greatest value of the denominator, not of its reciprocal.
>

**u09-m024.** The reciprocal rule $M'=\dfrac1m$ and $m'=\dfrac1M$ cannot be used for $y=\dfrac{1}{2+3\sin\theta}$ because

- A. the denominator has no greatest value
- B. the numerator of the fraction is constant
- C. the denominator is never negative
- D. the denominator is zero for some $\theta$ **← correct**

> **Why:** The denominator ranges over $[2-3,\,2+3]=[-1,5]$. It includes $0$ (where $y$ is undefined) and negative values, so the rule, which needs $m>0$, does not apply.
>
> **Common trap:** The denominator does have a greatest value, $5$; the difficulty is its sign.
>

**u09-m025.** Which function has the greatest maximum value?

- A. $y=1+3\sin\theta$
- B. $y=5-\sin\theta$ **← correct**
- C. $y=2-3\cos\theta$
- D. $y=4+\cos\theta$

> **Why:** Using $M=a+|b|$: $1+3\sin\theta$ has $4$; $5-\sin\theta$ has $6$; $2-3\cos\theta$ has $5$; $4+\cos\theta$ has $5$. The greatest is $6$.
>
> **Common trap:** Adding $a+b$ directly gives $4,4,-1,5$ and wrongly favours $y=4+\cos\theta$.
>

**u09-m026.** The greatest value of $y=a+3\cos\theta$ is $10$. Its least value is

- A. $4$ **← correct**
- B. $7$
- C. $10$
- D. $13$

> **Why:** $a+|3|=10$ gives $a=7$. Then 
>
> **Common trap:** $7$ is the value of $a$, the midpoint, not the least value.
>

**u09-m027.** The least value of $y=\dfrac{1}{2-\cos2\theta}$ is

- A. $\dfrac13$ **← correct**
- B. $\dfrac12$
- C. $1$
- D. $3$

> **Why:** The denominator $2-\cos2\theta$ lies between $2-1=1$ and $2+1=3$, both positive. The fraction is least when the denominator is greatest: 
>
> **Common trap:** $1$ is the greatest value of the fraction, obtained from the least denominator.
>

**u09-m028.** In the interval $0\le\theta<2\pi$, the function $y=3-2\sin\theta$ is greatest at $\theta$ equal to

- A. $\dfrac{\pi}{2}$
- B. $\pi$
- C. $\dfrac{3\pi}{2}$ **← correct**
- D. $2\pi$

> **Why:** The coefficient of $\sin\theta$ is negative, so $y$ is greatest when $\sin\theta=-1$, that is $\theta=\dfrac{3\pi}{2}$.
>
> **Common trap:** $\dfrac{\pi}{2}$ is where $\sin\theta=1$, which gives the least value of this function.
>

**u09-m029.** The greatest and least values of $y=a+b\sin\theta$, with $b>0$, are $9$ and $-3$. The value of $ab$ is

- A. $6$
- B. $9$
- C. $12$
- D. $18$ **← correct**

> **Why:** $a+b=9$ and $a-b=-3$. Adding: $2a=6$, so $a=3$; then $b=6$. 
>
> **Common trap:** $6$ is the value of $b$ (the amplitude) only.
>

**u09-m030.** For $x>0$, the graph of $y=\cos x$ first meets the $x$-axis at $x$ equal to

- A. $\dfrac{\pi}{2}$ **← correct**
- B. $\pi$
- C. $\dfrac{3\pi}{2}$
- D. $2\pi$

> **Why:** $\cos x=0$ first at $x=\dfrac{\pi}{2}$ (from the table, $\cos\dfrac{\pi}{2}=0$). It starts at $(0,1)$, unlike the sine curve, which starts at the origin.
>
> **Common trap:** $\pi$ is where the sine curve first returns to the axis.
>

**u09-m031.** The vertical asymptotes of the graph of $y=\operatorname{cosec}x$ are the lines

- A. $x=(2n+1)\dfrac{\pi}{2}$, $n\in\mathbb{Z}$
- B. $x=2n\pi$, $n\in\mathbb{Z}$
- C. $x=\dfrac{n\pi}{2}$, $n\in\mathbb{Z}$
- D. $x=n\pi$, $n\in\mathbb{Z}$ **← correct**

> **Why:** $\operatorname{cosec}x=\dfrac{1}{\sin x}$ is undefined where $\sin x=0$, that is $x=n\pi$; the curve goes off along these lines.
>
> **Common trap:** $x=(2n+1)\dfrac{\pi}{2}$ are the asymptotes of $\sec x$ and $\tan x$.
>

**u09-m032.** The amplitude and the period of $y=2\cos4x$ are

- A. $2$ and $\dfrac{\pi}{2}$ **← correct**
- B. $4$ and $\dfrac{\pi}{2}$
- C. $2$ and $8\pi$
- D. $8$ and $\dfrac{\pi}{2}$

> **Why:** For $y=a\cos bx$, the amplitude is $|a|=2$ and the period is $\dfrac{2\pi}{b}=\dfrac{2\pi}{4}=\dfrac{\pi}{2}$.
>
> **Common trap:** The coefficient $4$ of $x$ changes the period only; the amplitude is the factor $2$ in front.
>

**u09-m033.** The value of $y=3\sin2x$ at $x=\dfrac{\pi}{12}$ is

- A. $0.78$
- B. $1.5$ **← correct**
- C. $2.6$
- D. $3$

> **Why:** Substitute: $y=3\sin\dfrac{2\pi}{12}=3\sin\dfrac{\pi}{6}=3\times\dfrac12=1.5$.
>
> **Common trap:** $0.78$ is $3\sin\dfrac{\pi}{12}$, where the factor $2$ was forgotten; $2.6$ is the value at $x=\dfrac{\pi}{6}$.
>

**u09-m034.** The table gives one cycle of a sine or cosine curve. Which function fits it?

- A. $y=2\sin x$
- B. $y=2\cos2x$
- C. $y=2\sin2x$ **← correct**
- D. $y=2\sin\dfrac{x}{2}$

> **Why:** The values repeat after $\pi$, so the period is $\pi$ and $b=2$. The curve starts at $0$ and rises to $2$, so it is a sine curve of amplitude $2$: $y=2\sin2x$. Check: at $x=\dfrac{\pi}{4}$, $2\sin\dfrac{\pi}{2}=2$.
>
> **Common trap:** $y=2\cos2x$ has the right amplitude and period but starts at $2$, not $0$.
>

**u09-m035.** Between the asymptotes $x=-\dfrac{\pi}{2}$ and $x=\dfrac{\pi}{2}$, the graph of $y=\tan x$

- A. rises from $-1$ to $1$
- B. rises from very large negative values to very large positive values **← correct**
- C. falls from very large positive values to very large negative values
- D. oscillates between $-1$ and $1$

> **Why:** The table shows $\tan\left(-\dfrac{\pi}{3}\right)=-1.73$, $\tan0=0$ and $\tan\dfrac{\pi}{3}=1.73$. The curve rises without bound towards both asymptotes and takes every real value once.
>
> **Common trap:** The graph that falls from left to right in each piece is $\cot x$.
>

**u09-m036.** The graph of $y=\cos x$ is the graph of $y=\sin x$ moved

- A. $\dfrac{\pi}{2}$ units to the right
- B. $\pi$ units to the right
- C. $\dfrac{\pi}{2}$ units upward
- D. $\dfrac{\pi}{2}$ units to the left **← correct**

> **Why:** $\sin\left(x+\dfrac{\pi}{2}\right)=\cos x$, so the sine curve shifted $\dfrac{\pi}{2}$ to the left is the cosine curve (the maximum at $x=\dfrac{\pi}{2}$ moves to $x=0$).
>
> **Common trap:** A shift to the right by $\dfrac{\pi}{2}$ gives $\sin\left(x-\dfrac{\pi}{2}\right)=-\cos x$.
>

**u09-m037.** The graph of $y=\sin x$ meets the $x$-axis how many times in $[0,4\pi]$, counting both end points?

- A. $3$
- B. $4$
- C. $5$ **← correct**
- D. $6$

> **Why:** $\sin x=0$ at $x=0,\pi,2\pi,3\pi,4\pi$: five points.
>
> **Common trap:** $4$ forgets that both end points $0$ and $4\pi$ are counted.
>

**u09-m038.** The least positive value of $x$ at which $y=3\sin2x$ is greatest is

- A. $\dfrac{\pi}{4}$ **← correct**
- B. $\dfrac{\pi}{2}$
- C. $\dfrac{3\pi}{4}$
- D. $\pi$

> **Why:** $y$ is greatest when $\sin2x=1$, so $2x=\dfrac{\pi}{2}$ and $x=\dfrac{\pi}{4}$ (the table gives $y=3$ there).
>
> **Common trap:** $\dfrac{3\pi}{4}$ is where the curve is least, $y=-3$.
>

**u09-m039.** A sine curve starts at the origin and rises. Its amplitude is $5$ and its period is $4\pi$. Its equation is

- A. $y=5\sin2x$
- B. $y=5\sin4x$
- C. $y=5\sin\dfrac{x}{4}$
- D. $y=5\sin\dfrac{x}{2}$ **← correct**

> **Why:** Period $=\dfrac{2\pi}{b}=4\pi$ gives $b=\dfrac12$, and the amplitude is $5$, so $y=5\sin\dfrac{x}{2}$.
>
> **Common trap:** $y=5\sin\dfrac{x}{4}$ has period $\dfrac{2\pi}{1/4}=8\pi$; $y=5\sin2x$ has period $\pi$.
>

**u09-m040.** $\operatorname{cosec}(-x)$ is equal to

- A. $-\operatorname{cosec}x$ **← correct**
- B. $\operatorname{cosec}x$
- C. $\dfrac{1}{\cos x}$
- D. $-\dfrac{1}{\cos x}$

> **Why:** Cosecant is the reciprocal of the odd function $\sin x$, so it is odd: $\operatorname{cosec}(-x)=-\operatorname{cosec}x$.
>
> **Common trap:** $\sec x$ is even, and $\cos x$ and $\sec x$ are the only even functions among the six.
>

**u09-m041.** The function $f(x)=x^2\tan x$ is

- A. even
- B. odd **← correct**
- C. neither even nor odd
- D. both even and odd

> **Why:** Replace $x$ by $-x$:  So $f$ is odd (even factor times odd factor).
>
> **Common trap:** $x^2$ is even, but $\tan x$ is odd, so the product is not even.
>

**u09-m042.** The graph of $y=\sin x\cos x$ is symmetric about

- A. the origin **← correct**
- B. the $y$-axis
- C. the line $y=x$
- D. the line $x=\pi$

> **Why:** $f(-x)=\sin(-x)\cos(-x)=(-\sin x)(\cos x)=-f(x)$, so $f$ is odd and its graph is symmetric about the origin.
>
> **Common trap:** The $y$-axis would require $f(-x)=f(x)$, which holds for cosine but not here, because sine is odd.
>

**u09-m043.** The value of $\tan\left(-\dfrac{\pi}{4}\right)-\cos\left(-\dfrac{\pi}{3}\right)$ is

- A. $-\dfrac32$ **← correct**
- B. $-\dfrac12$
- C. $\dfrac12$
- D. $\dfrac32$

> **Why:** $\tan\left(-\dfrac{\pi}{4}\right)=-\tan\dfrac{\pi}{4}=-1$ and $\cos\left(-\dfrac{\pi}{3}\right)=\cos\dfrac{\pi}{3}=\dfrac12$. 
>
> **Common trap:** $-\dfrac12$ treats cosine as odd, giving $-1+\dfrac12$.
>

**u09-m044.** Which pair of functions consists of two odd functions?

- A. $\sin x$ and $\sec x$
- B. $\cos x$ and $\operatorname{cosec}x$
- C. $\sec x$ and $\operatorname{cosec}x$
- D. $\tan x$ and $\operatorname{cosec}x$ **← correct**

> **Why:** Odd: $\sin x$, $\tan x$, $\cot x$, $\operatorname{cosec}x$. Even: $\cos x$, $\sec x$. Every other pair contains an even function; only $\tan x$ and $\operatorname{cosec}x$ are both odd.
>

**u09-m045.** In the model $y=a\,f[b(x-c)]+d$, the constant that gives the phase shift is

- A. $a$
- B. $b$
- C. $c$ **← correct**
- D. $d$

> **Why:** $c$ is the horizontal translation (phase shift). $a$ is the amplitude, $b$ fixes the period and $d$ is the midline.
>
> **Common trap:** $d$ is a vertical translation (the midline), not a horizontal one.
>

**u09-m046.** A quantity varies sinusoidally between a least value of $2$ and a greatest value of $12$. In $y=a\sin bx+d$, the amplitude $a$ and the midline $d$ are

- A. $10$ and $7$
- B. $5$ and $10$
- C. $7$ and $5$
- D. $5$ and $7$ **← correct**

> **Why:** Amplitude and midline: 
>
> **Common trap:** $7$ and $5$ swap the two quantities; $10$ is the full distance between maximum and minimum, which is twice the amplitude.
>

**u09-m047.** A sinusoidal model $y=a\sin bx$ has a period of $8$ seconds. The value of $b$ is

- A. $\dfrac{\pi}{4}$ **← correct**
- B. $\dfrac{4}{\pi}$
- C. $8\pi$
- D. $16\pi$

> **Why:** Period $=\dfrac{2\pi}{b}$, so 
>
> **Common trap:** $16\pi$ multiplies $2\pi$ by the period instead of dividing.
>

**u09-m048.** The height of a rider on a Ferris wheel is $h(t)=12-10\cos\dfrac{\pi t}{20}$ metres, where $t$ is in seconds. The height at $t=20\,\mathrm{s}$ is

- A. $2\,\mathrm{m}$
- B. $10\,\mathrm{m}$
- C. $12\,\mathrm{m}$
- D. $22\,\mathrm{m}$ **← correct**

> **Why:** Substitute $t=20$: 
>
> **Common trap:** $12\,\mathrm{m}$ is the midline height; $2\,\mathrm{m}$ is the lowest point, reached at $t=0$.
>

**u09-m049.** A rider boards a Ferris wheel at its lowest point at $t=0$. With $a,b>0$, the height of the rider is modelled by

- A. $h=a\cos bt+d$
- B. $h=-a\cos bt+d$ **← correct**
- C. $h=a\sin bt+d$
- D. $h=-a\sin bt+d$

> **Why:** At $t=0$ the height must be the minimum $d-a$. Only $-a\cos bt+d$ gives $-a+d$ at $t=0$; $a\cos bt+d$ starts at the top and the sine forms start at the midline.
>
> **Common trap:** $a\cos bt+d$ describes a rider who starts at the highest point.
>

**u09-m050.** An alternating voltage is $V(t)=170\sin(120\pi t)$ volts, with $t$ in seconds. Its period is

- A. $\dfrac{1}{60}\,\mathrm{s}$ **← correct**
- B. $\dfrac{1}{30}\,\mathrm{s}$
- C. $60\,\mathrm{s}$
- D. $120\,\mathrm{s}$

> **Why:** The coefficient of $t$ is $120\pi$, so 
>
> **Common trap:** $60$ is the frequency in hertz, the reciprocal of the period.
>

**x9:review-9-q1-i.** If $\cos\theta=-\dfrac{\sqrt3}{2}$ and the terminal arm of the angle is in the III quadrant. Then $\sin\theta=\ldots$

- A. $\dfrac12$
- B. $-\dfrac12$ **← correct**
- C. $\sqrt3$
- D. $-\dfrac{2}{\sqrt3}$

> **Why:**  Option A has the right size but the wrong sign (it would be the answer in the II quadrant). Options C and D are larger than $1$ in size, which no sine can be.
>

**x9:review-9-q1-ii.** The exact value of the trigonometric function $\tan(-15\pi)=\ldots$

- A. $0$ **← correct**
- B. $-1$
- C. $1$
- D. Undefined

> **Why:**  It is not undefined: tangent is undefined only at odd multiples of $\frac{\pi}{2}$, and $15\pi$ is an even multiple of $\frac{\pi}{2}$.
>

**x9:review-9-q1-iii.** If $2\sin\theta+\dfrac12\operatorname{cosec}\theta$ and $\theta=45^\circ$, then the value of the given trigonometric identity is:

- A. $\dfrac{1}{\sqrt2}$
- B. $\dfrac13$
- C. $\dfrac{3}{\sqrt2}$ **← correct**
- D. $\dfrac{\sqrt2}{3}$

> **Why:** 
>

**x9:review-9-q1-iv.** If $\sin(270^\circ+\theta)=x$ and the terminal side of an angle $\theta$ is in IV quadrant, then $x=\ldots$

- A. $\cos\theta$
- B. $-\cos\theta$ **← correct**
- C. $\sin\theta$
- D. $-\sin\theta$

> **Why:**  This is an identity true for every $\theta$. The angle $270^\circ+\theta$ lies in the III quadrant when $\theta$ is in the IV quadrant, where sine is negative; and $-\cos\theta$ is negative because $\cos\theta>0$ in the IV quadrant. So the value is $-\cos\theta$, not $\cos\theta$.
>

**x9:review-9-q1-v.** The trigonometric identity $\dfrac{\sin\alpha+\sin2\alpha}{1+\cos\alpha+\cos2\alpha}=\ldots$

- A. $\sin\alpha$
- B. $\cos\alpha$
- C. $\tan\alpha$ **← correct**
- D. $\cot\alpha$

> **Why:** 
>

**x9:review-9-q1-vi.** Express $2\sin3x\sin7x$ as a sum or difference:

- A. $\cos4x-\cos10x$ **← correct**
- B. $\cos10x-\cos4x$
- C. $\cos4x+\cos10x$
- D. $\cos10x+\cos4x$

> **Why:**  Option B has the two terms in the wrong order, which changes the sign of the whole expression.
>

**x9:review-9-q1-vii.** Express $\sin5x+\sin7x$ as a product:

- A. $2\sin6x\cos x$ **← correct**
- B. $2\sin x\cos6x$
- C. $2\cos7x\sin5x$
- D. $2\cos5x\sin7x$

> **Why:**  Check with $x=\frac{\pi}{12}$ if in doubt: both sides equal $2\sin\frac{\pi}{2}\cos\frac{\pi}{12}$.
>

**x9:review-9-q1-viii.** If $\tan A=\dfrac17$ and $\tan B=\dfrac13$, then $\cos2A$ is equal to:

- A. $\sin B$
- B. $\sin4B$ **← correct**
- C. $\sin3B$
- D. $\cos2B$

> **Why:**  The others are not $\frac{24}{25}$: $\sin B=\frac{1}{\sqrt{10}}\approx0.32$ and $\cos2B=\frac45$.
>

**x9:review-9-q1-ix.** Whether the function $f(x)=\dfrac{\sin^3x}{x^2+\tan x}$ is:

- A. even
- B. odd
- C. neither even nor odd **← correct**
- D. both even and odd

> **Why:**  A quick check: at $x=1$, $f(1)=\frac{0.596}{1+1.557}=0.233$ while $f(-1)=\frac{-0.596}{1-1.557}=1.07$, which is neither $0.233$ nor $-0.233$.
>

**x9:review-9-q1-x.** The period of $\cos\dfrac{x}{5}$ is:

- A. $10\pi$ **← correct**
- B. $\dfrac{2\pi}{5}$
- C. $2\pi$
- D. $4\pi$

> **Why:**  Option B is what you get by wrongly using $b=5$.
>

**x9:review-9-q1-xi.** $2\cos5x\cdot\sin3x=\ldots$

- A. $\sin8x-\sin2x$ **← correct**
- B. $\sin8x+\sin2x$
- C. $\cos8x+\cos2x$
- D. $\sin4x-\sin x$

> **Why:** 
>

**x9:review-9-q1-xii.** The trigonometric functions which are even and having period $=2\pi$ are:

- A. $\sin x$ & $\cos x$
- B. $\sec x$ & $\cos x$ **← correct**
- C. $\sin x$ & $\operatorname{cosec}x$
- D. $\tan x$ & $\cot x$

> **Why:** The even trigonometric functions are cosine and its reciprocal secant, because $\cos(-x)=\cos x$ and $\sec(-x)=\sec x$. Both have period $2\pi$. Option A has $\sin x$ which is odd; option C has two odd functions; option D has two odd functions with period $\pi$.
>

**x9:review-9-q1-xiii.** If $f$ is a periodic function and its period is $\pi$, then $f(\theta)$ could be equal to:

- A. $2\cos x$
- B. $2\cos3x$
- C. $3\cos2x$ **← correct**
- D. $\cos4x$

> **Why:** 
>

**x9:review-9-q1-xiv.** If function $f(x)=\sin8x$ is a periodic function and its period equals:

- A. $\pi$
- B. $\dfrac{\pi}{4}$ **← correct**
- C. $2\pi$
- D. $\dfrac{\pi}{2}$

> **Why:** 
>

**x9:review-9-q1-xv.** If the range of the function $f(\theta)=a\sin(2\theta)+b$, where $a>0$, is $[3,5]$, then $3a+2b=\ldots$

- A. $11$ **← correct**
- B. $14$
- C. $9$
- D. $5$

> **Why:** 
>

**x9:review-9-q1-xvi.** The minimum value of the trigonometric function $f(\theta)=17\sin(4\theta)$ is:

- A. $4$
- B. $-4$
- C. $-17$ **← correct**
- D. $17$

> **Why:**  The $4$ inside the sine changes only the period. $17$ is the maximum value, not the minimum.
>

**x9:review-9-q1-xvii.** If the given figure represent the curve $y=3\sin x$, then $|a|+|b|=\ldots$

- A. $1$
- B. $2$
- C. $3$
- D. $6$ **← correct**

> **Why:**  Option C ($3$) is the amplitude alone; the answer needs both the maximum and the minimum height.
>

**x9:review-9-q1-xviii.** The maximum value of $7\cos x+24\sin x$ is:

- A. $25$ **← correct**
- B. $-25$
- C. $7$
- D. $24$

> **Why:**  The maximum is not $7+24=31$, because the two terms reach their own maxima at different values of $x$. And $-25$ is the minimum.
>

**x9:pp-26-B-mcq1.** Period of $\tan\dfrac{5x}{7}$ is:

- A. $\dfrac{5\pi}{7}$
- B. $5\pi$
- C. $\dfrac{7\pi}{5}$ **← correct**
- D. $7\pi$

> **Why:** The period of $\tan x$ is $\pi$, and the period of $\tan ax$ is $\dfrac{\pi}{|a|}$. Here $a=\dfrac57$.  Option A, $\dfrac{5\pi}{7}$, multiplies by $a$ instead of dividing, and D, $7\pi$, ignores the $5$.
>

**x9:pp-26-B-mcq2.** A function is periodic if:

- A. $f(x)=f(-x)$
- B. $f(x)=1$
- C. $f(x)=0$
- D. $f(x+T)=f(x)$ **← correct**

> **Why:** A function is **periodic** if there is a number $T>0$ with $f(x+T)=f(x)$ for every $x$ in the domain; the smallest such $T$ is the period. Option A, $f(x)=f(-x)$, is the condition for an **even** function. B and C are constant functions, which are periodic only in a trivial way and are not the definition.
>

**x9:pp-26-B-mcq3.** Range of $a+b\sin 2\theta$ is:

- A. $a\pm b$ **← correct**
- B. $a+b$
- C. $a-b$
- D. $2(a\pm b)$

> **Why:** Since $-1\le\sin2\theta\le1$, the term $b\sin2\theta$ runs from $-|b|$ to $|b|$, so $a+b\sin2\theta$ has minimum $a-|b|$ and maximum $a+|b|$.  The factor $2$ in $2\theta$ changes the period only, not the range. Option D multiplies the whole range by $2$, and B and C give only one end.
>

**x9:pp-26-D-mcq16.** Period of $\cos\dfrac{2x}{5}$ is:

- A. $\dfrac52\pi$
- B. $2\pi$
- C. $\dfrac25\pi$
- D. $5\pi$ **← correct**

> **Why:** The period of $\cos x$ is $2\pi$, so the period of $\cos ax$ is $\dfrac{2\pi}{|a|}$. Here $a=\dfrac25$.  Option A, $\dfrac52\pi$, is $\dfrac{\pi}{2/5}$, which is the period of a tangent, not a cosine; B is the period of $\cos x$ itself.
>

**x9:pp-26-D-mcq17.** Which of the given functions is even?

- A. $f(x)=x^3$
- B. $f(x)=\sin x$
- C. $f(x)=x$
- D. $f(x)=\cos x$ **← correct**

> **Why:** A function is even if $f(-x)=f(x)$. Only $\cos(-x)=\cos x$ satisfies this. The others are odd: $(-x)^3=-x^3$, $\sin(-x)=-\sin x$, and $f(x)=x$ gives $f(-x)=-x$.
>

**x9:pp-26-D-mcq18.** Maximum value of $y=3+2\sin\theta$ is:

- A. 5 **← correct**
- B. 4
- C. 3
- D. 2

> **Why:** Since $\sin\theta\le1$, the maximum of $a+b\sin\theta$ is $a+|b|=3+2=5$ (when $\sin\theta=1$). Option B, $4$, is the value when $\sin\theta=\dfrac12$, and C is the value at $\theta=0$ (the midline).
>

**x9:pp-25-B-mcq16.** If graph of a function is symmetric about origin (e.g. $\sin x$), what type of function is it?

- A. Even
- B. Odd **← correct**
- C. Neither Even nor Odd
- D. Periodic but not Symmetric

> **Why:** A graph symmetric about the origin satisfies $f(-x)=-f(x)$ and is an **odd** function; $\sin x$ is the standard example, $\sin(-x)=-\sin x$. An even function (A) has a graph symmetric about the $y$-axis.
>

**x9:pp-25-B-mcq17.** The range of a trigonometric function $4\sin 4x$ is:

- A. $[-1,1]$
- B. $[-4,4]$ **← correct**
- C. $[-16,16]$
- D. $(-\infty,+\infty)$

> **Why:** The range of $a\sin bx$ is $[-|a|,|a|]$. Here $a=4$, so $-4\le4\sin4x\le4$. The factor $4$ inside, in $\sin4x$, changes the period (to $\dfrac\pi2$) but not the range. Option C wrongly multiplies the two $4$'s to get $16$.
>

**x9:pp-25-D-mcq16.** Which of the following is an odd function?

- A. $f(x)=\cos x$
- B. $f(x)=\sin x+\cos x$
- C. $f(x)=\tan x$ **← correct**
- D. $f(x)=\sec x$

> **Why:** An odd function satisfies $f(-x)=-f(x)$. $\tan(-x)=-\tan x$, so $\tan x$ is odd. $\cos x$ and $\sec x$ are even, and $\sin x+\cos x$ is neither: $f(-x)=-\sin x+\cos x$, which is neither $f(x)$ nor $-f(x)$ (Example 9(i) of the book).
>

**x9:pp-25-D-mcq17.** The range of $f(x)=3\cos x+4$ is:

- A. $[-1,1]$
- B. $[1,7]$ **← correct**
- C. $[-3,3]$
- D. $[4,7]$

> **Why:** $-1\le\cos x\le1$, so $-3\le3\cos x\le3$ and adding $4$: $1\le3\cos x+4\le7$. In the form $a+b\cos x$ the range is $[a-|b|,a+|b|]=[4-3,4+3]=[1,7]$. Option D, $[4,7]$, forgets that $3\cos x$ is also negative; C is the range of $3\cos x$ without the $+4$.
>

**x9:pp-25-D-mcq18.** Which function's graph is symmetric about y-axis?

- A. $y=\sin x$
- B. $y=\tan x$
- C. $y=\cos x$ **← correct**
- D. $y=\csc x$

> **Why:** A graph symmetric about the $y$-axis is the graph of an **even** function. $\cos(-x)=\cos x$, so $y=\cos x$ is even. The functions $\sin x$, $\tan x$ and $\csc x$ are odd, with graphs symmetric about the origin.
>


### Scenario set: 

**u09-s01-q1.** What is the greatest height of the rider above the ground?

- A. $20\,\mathrm{m}$
- B. $24\,\mathrm{m}$
- C. $40\,\mathrm{m}$
- D. $44\,\mathrm{m}$ **← correct**

> **Why:** The cosine is least ($-1$) at the top of the ride: 
>

**u09-s01-q2.** What is the height of the rider at $t=20\,\mathrm{s}$?

- A. $4\,\mathrm{m}$
- B. $20\,\mathrm{m}$
- C. $24\,\mathrm{m}$ **← correct**
- D. $44\,\mathrm{m}$

> **Why:** Substitute: 
>

**u09-s01-q3.** How many revolutions does the wheel make in one minute?

- A. $0.75$ **← correct**
- B. $1.33$
- C. $1.5$
- D. $80$

> **Why:** One revolution takes $80\,\mathrm{s}$, so in $60\,\mathrm{s}$ the wheel makes 
>

**u09-s01-q4.** At what time does the rider first reach a height of $34\,\mathrm{m}$?

- A. $13.3\,\mathrm{s}$
- B. $26.7\,\mathrm{s}$ **← correct**
- C. $40\,\mathrm{s}$
- D. $53.3\,\mathrm{s}$

> **Why:** Solve $24-20\cos\dfrac{\pi t}{40}=34$, so $\cos\dfrac{\pi t}{40}=-\dfrac12$. The first angle is $\dfrac{2\pi}{3}$, so 
>


### Scenario set: 

**u09-s02-q1.** What is the difference between the greatest and the least voltage?

- A. $311\,\mathrm{V}$
- B. $440\,\mathrm{V}$
- C. $622\,\mathrm{V}$ **← correct**
- D. $1244\,\mathrm{V}$

> **Why:** Since $-1\le\sin(100\pi t)\le1$, the voltage lies between $-311\,\mathrm{V}$ and $311\,\mathrm{V}$: 
>

**u09-s02-q2.** What is the period of the voltage?

- A. $0.02\,\mathrm{s}$ **← correct**
- B. $0.04\,\mathrm{s}$
- C. $50\,\mathrm{s}$
- D. $100\,\mathrm{s}$

> **Why:** The coefficient of $t$ is $100\pi$: 
>

**u09-s02-q3.** What is the voltage at $t=\dfrac{1}{300}\,\mathrm{s}$?

- A. $5.7\,\mathrm{V}$
- B. $155.5\,\mathrm{V}$
- C. $219.9\,\mathrm{V}$
- D. $269.3\,\mathrm{V}$ **← correct**

> **Why:** The angle is $100\pi\times\dfrac{1}{300}=\dfrac{\pi}{3}$ radians, so 
>

**u09-s02-q4.** At what time after $t=0$ does the voltage first reach its greatest value?

- A. $0.0025\,\mathrm{s}$
- B. $0.005\,\mathrm{s}$ **← correct**
- C. $0.01\,\mathrm{s}$
- D. $0.02\,\mathrm{s}$

> **Why:** The sine is $1$ when $100\pi t=\dfrac{\pi}{2}$, so 
>


### Scenario set: 

**u09-s03-q1.** According to the table, what is the least depth recorded?

- A. $2.5\,\mathrm{m}$
- B. $3.5\,\mathrm{m}$ **← correct**
- C. $6\,\mathrm{m}$
- D. $8.5\,\mathrm{m}$

> **Why:** The smallest entry in the depth row is $3.5\,\mathrm{m}$, at $t=9$ hours.
>

**u09-s03-q2.** What is the amplitude of the depth wave?

- A. $2.5\,\mathrm{m}$ **← correct**
- B. $3.5\,\mathrm{m}$
- C. $5\,\mathrm{m}$
- D. $6\,\mathrm{m}$

> **Why:** The greatest depth is $8.5\,\mathrm{m}$ and the least is $3.5\,\mathrm{m}$: 
>

**u09-s03-q3.** What is the period of the depth wave?

- A. $3$ hours
- B. $6$ hours
- C. $12$ hours **← correct**
- D. $24$ hours

> **Why:** The depth at $t=12$ is $6\,\mathrm{m}$ again and the pattern then repeats, so one full cycle takes $12$ hours.
>

**u09-s03-q4.** Which function models the depth $d$ (in metres) at time $t$ (in hours)?

- A. $d=6+2.5\sin\dfrac{\pi t}{12}$
- B. $d=3.5+2.5\sin\dfrac{\pi t}{6}$
- C. $d=6+5\sin\dfrac{\pi t}{6}$
- D. $d=6+2.5\sin\dfrac{\pi t}{6}$ **← correct**

> **Why:** Midline $d=\dfrac{8.5+3.5}{2}=6$, amplitude $2.5$, and period $12$ gives $b=\dfrac{2\pi}{12}=\dfrac{\pi}{6}$. Check: at $t=3$, $6+2.5\sin\dfrac{\pi}{2}=8.5$.
>


### Scenario set: 

**u09-s04-q1.** What is the period of the temperature cycle?

- A. $12$ hours
- B. $24$ hours **← correct**
- C. $36$ hours
- D. $48$ hours

> **Why:** The coefficient of $t$ is $\dfrac{\pi}{12}$ (the shift $3$ does not matter): 
>

**u09-s04-q2.** What is the range of $T$?

- A. $[22,34]$ **← correct**
- B. $[-6,6]$
- C. $[22,28]$
- D. $[28,34]$

> **Why:** With $a=28$, $b=-6$: $T_{\max}=28+6=34$ and $T_{\min}=28-6=22$.
>

**u09-s04-q3.** At what time of day is the temperature highest?

- A. $3$ am
- B. $9$ am
- C. $12$ noon
- D. $3$ pm **← correct**

> **Why:** $T$ is greatest when $\cos\dfrac{\pi(t-3)}{12}=-1$, that is $\dfrac{\pi(t-3)}{12}=\pi$, so $t=15$, which is 3 pm.
>

**u09-s04-q4.** What is the greatest value of the sensor reading $R=\dfrac{1}{T}$?

- A. $\dfrac{1}{34}$
- B. $\dfrac{1}{28}$
- C. $\dfrac{1}{22}$ **← correct**
- D. $\dfrac{1}{6}$

> **Why:** Both $T_{\max}=34$ and $T_{\min}=22$ are positive, so the reciprocal is greatest when $T$ is least: 
>
