# Mathematics, Class 10 — Matrices and determinants

*Class 10 Mathematics, unit 3, book pages 55–77*


Part of **[Mathematics, Class 10](https://fbisefold.vercel.app/maths-10)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/maths-10/unit-3-matrices-and-determinants>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

A matrix is a rectangular arrangement of numbers that stores data in rows and columns. This unit introduces the types of matrices, the sum, difference and product of matrices, the transpose, and the determinant, adjoint and inverse of a 2-by-2 matrix. These ideas are then used to solve two simultaneous linear equations by the matrix inversion method and by Cramer's rule, and to solve word problems that lead to such equations.

### Learning outcomes (7)

- Display information in the form of matrices of order 2.
- Calculate the product of a scalar quantity and a matrix.
- Solve situations involving the sum, difference and product of two matrices.
- Evaluate the determinant and inverse of a matrix of order 2 by 2.
- Solve simultaneous linear equations in two variables using the matrix inversion method and Cramer's rule.
- Explain with examples how mathematics plays a key role in the development of new scientific theories and technologies.
- Apply the concepts of matrices to real-world problems.

## 3.1 Introduction of matrices

In a mathematical quiz between girls and boys, class 8 (girls) scored 95 points, class 8 (boys) 97, class 9 (girls) 93, class 9 (boys) 90, class 10 (girls) 96 and class 10 (boys) 94. Six numbers are hard to read in a sentence, but they fit neatly into a table of two rows (girls, boys) and three columns (classes 8, 9, 10).

> Q = 8^{th}9^{th}10^{th}[959793909694] girlsboys
>

This method is easy to write and easy to work with. In 1850 Sylvester introduced such a rectangular arrangement and named it a **matrix**. Later Hamilton and Cayley made further important contributions to matrix algebra. Today matrices are used in almost every subject to build models, organise data and solve real-world problems.

### Matrix (plural: matrices)

- **Matrix** — A **matrix** is a rectangular arrangement of numbers, written inside square brackets.

> [12] , [3546] , [56] , [0]
>

Examples of matrices

> **Remember**
> Check point: if
>
> A = [a]
>
> has only one row and only one column, it is
>
> both
>
> a row matrix and a column matrix (it is a
>
> 1 × 1
>
> matrix).
>

### A model matrix


![The matrix Q with two rows 95 93 96 and 97 90 94 in square brackets, labelled R1 and R2 on the right and C1, C2, C3 under the three columns.](images/unit-3-matrices-and-determinants-fig01.svg)

*Figure 3.1: a model matrix. The name is a capital letter, the numbers sit inside square brackets, rows R 1 , R 2 run across and columns C 1 , C 2 , C 3 run down.*


> **Key fact**
> The numbers used in a matrix are called its
>
> elements
>
> or
>
> entries
>
> . Elements are written inside square brackets in a definite order, in rows and columns. Capital letters name a matrix, while its elements are usually small letters and numbers.
>

### Row and column

- **Row** — The horizontal arrangement of elements in a matrix is called a **row**. The first and second rows are written R_{1} and R_{2}.
- **Column** — The vertical arrangement of elements in a matrix is called a **column**. The first, second and third columns are written C_{1}, C_{2}, C_{3}.

> [532167] R_{1} = [5 2 6], R_{2} = [3 1 7]; C_{1} = [53] , C_{2} = [21] , C_{3} = [67]
>

> **Tip**
> Always read a position as (row, column): the element in row 2, column 3 of the matrix above is 7. Rows are counted from the top, columns from the left.
>

> **In real life**
> Matrices are used to solve systems of linear equations by several methods. These methods are used in computer programs, in traffic flow, in scheduling airline flights, and in engineering, accounting and economics.
>

## 3.1 Order of a matrix and equal matrices · Often examined

The number of rows and the number of columns of a matrix may be equal or unequal. However, every row has the same number of elements, and every column has the same number of elements. In [532167] there are 2 rows and 3 columns, so there are 3 elements in each row and 2 elements in each column.

### Order of a matrix

- **Order of a matrix** — If a matrix A has m rows and n columns, its **order** is m-by-n (written m × n). The number of rows is always named first.

For example, [53] has order 2-by-1, that is 2 rows and 1 column. A matrix of order m × n has m × n elements altogether.

> **Note**
> The book's Key Fact says that two matrices are "equivalent if and only if they have the same rank". Rank is not used anywhere in this unit. What you need here is
>
> order
>
> : two matrices can be added or compared only when their orders are the same.
>

### Equal matrices

- **Equal matrices** — Two matrices are **equal** if and only if (i) their orders are the same and (ii) their corresponding elements are equal.

#### Example 1

Check whether the following pairs of matrices are equal. Give the reason in each case. (i) [√(4)(−5)^{2}] = [225] (ii) A = [1317] , B = [13 17] (iii) E = [5326] , F = [5323]

#### (i)

1. Both matrices have 2 rows and 1 column, so both are of order 2-by-1.
2. Simplify the elements of the left matrix and compare them with the right matrix. √(4) = 2, (−5)^{2} = 25

The corresponding elements are equal, so the two matrices are **equal**.

#### (ii)

1. Find the order of each matrix. A : 2 × 1 B : 1 × 2

The orders are different, so A = B (even though both contain 13 and 17).

#### (iii)

1. The orders are the same (2 × 2), so compare the corresponding elements. The elements in row 2, column 2 are different. 6 = 3

So E = F.

#### Example 2

Find the unknowns from [x + 235y − 4] = [9357], if possible.

1. Both matrices are of order 2 × 2, so equality is possible. Equate the corresponding elements. x + 2 = 9, 5 = 5, 3 = 3, y − 4 = 7
2. Solve the two equations that contain unknowns. x = 9 − 2 = 7, y = 7 + 4 = 11

x = 7, y = 11

> **Remember**
> Check point: in
>
> [x003] = [0330]
>
> no value of
>
> x
>
> works. The orders are the same, but the element
>
> 0
>
> in row 1, column 2 on the left would have to equal
>
> 3
>
> on the right, which is false. (Also
>
> 3 = 0
>
> in row 2, column 2.)
>

> **Tip**
> To find unknowns from equal matrices, first confirm the orders match, then write one equation for each pair of corresponding elements. Equations without unknowns (such as
>
> 5 = 5
>
> ) only confirm that the matrices can be equal.
>

## 3.1 Types of matrices · Often examined

Matrices are given names according to their shape and the values of their elements.

### Row and column matrices

- **Row matrix** — A matrix with only one row.
- **Column matrix** — A matrix with only one column.

> Row: [5 3], [a + s + d], [(5)/(3)(6)/(7)] Column: [56] , [a + ss + d] , [(5)/(6)]
>

### Rectangular matrix

- **Rectangular matrix** — A matrix with an unequal number of rows and columns.

> a + bd + eg + hcfi , [(1)/(3)(2)/(3)(4)/(3)(5)/(3)(7)/(3)(8)/(3)] , [56] are rectangular
>

### Square matrix

- **Square matrix** — A matrix with an equal number of rows and columns.

> [5132] , 10298552−1 , [5] are square
>

### Null (zero) matrix, the additive identity

- **Null matrix** — A matrix of any order whose elements are all zero. It is written with the capital letter O and may have any order. It is also called the **zero matrix** or the **additive identity matrix**.

> O_{2} = [0000] , O_{1} = [0], O_{12} = [0 0]
>

### Diagonal matrix

- **Diagonal matrix** — A square matrix in which every element except those on the primary (principal) diagonal is zero. The primary diagonal runs from the top left to the bottom right.

> A = [√(3)0015] , B = [0005] , C = 100000005 are diagonal, D = [0350] is not.
>

D is not diagonal because its non-zero elements 5 and 3 lie off the primary diagonal, while the elements on the diagonal are zero.

### Scalar matrix

- **Scalar matrix** — A diagonal matrix in which all the elements of the primary diagonal are equal and non-zero.

P = [5005] is a scalar matrix of order 2, but Q = [0550] is not: its primary diagonal elements are zeros and the secondary diagonal elements are non-zero. More scalar matrices, whose entries must first be simplified:

> [300√(9)] , [23 − 304 ÷ 2] , 3 + 7000(20)/(2)0002 × 5
>

### Unit matrix (identity), the multiplicative identity

- **Unit matrix** — A scalar matrix in which all the primary diagonal elements are 1. It is written I.

> I_{1} = [1], I_{2} = [1001] , I_{3} = 100010001
>

**Types of matrices at a glance. Every unit matrix is scalar, every scalar matrix is diagonal, and every diagonal matrix is square.**

| Matrix | Shape or condition | Example |
| --- | --- | --- |
| Row | one row | [5 3] |
| Column | one column | [56] |
| Rectangular | rows = columns | [56] |
| Square | rows = columns | [5132] |
| Null (zero) | all elements 0 | O_{2} |
| Diagonal | square, off-diagonal elements 0 | [√(3)0015] |
| Scalar | diagonal, equal non-zero diagonal elements | [5005] |
| Unit | scalar with diagonal elements 1 | I_{2} |

> **Remember**
> Check point:
>
> A = [1500(45)/(3)]
>
> has
>
> (45)/(3) = 15
>
> , so it is a
>
> scalar
>
> matrix (and so also diagonal and square).
>
> B = [0330]
>
> is only a
>
> square
>
> matrix (not diagonal, because its non-zero elements are off the diagonal).
>
> C
>
> simplifies to
>
> [1001]
>
> because
>
> (9)/(3) = 1
>
> ,
>
> 5 − 5 = 0
>
> ,
>
> (5)/(5) − 1 = 0
>
> and
>
> (15)/(5×3) = 1
>
> , so it is the
>
> unit
>
> matrix
>
> I_{2}
>
> .
>

> **Tip**
> Always simplify every entry (such as
>
> √(25)
>
> ,
>
> (45)/(3)
>
> or
>
> 4 ÷ 2
>
> ) before naming the type of a matrix. Then choose the most specific name: unit before scalar, scalar before diagonal, diagonal before square.
>

## 3.1 Transpose, symmetric and skew-symmetric matrices · Often examined

### Transpose of a matrix

- **Transpose** — If the rows (columns) of a matrix $P$ are changed into columns (rows), the resulting matrix is called the **transpose** of $P$. It is written $P^{t}$.

#### Example 1

The matrix $G$ gives the number of gold and silver medals won by three friends. Find $G^{t}$.

Rows of $G$ are the friends Azka, Aemen, Khansa and columns are gold and silver medals.

> G=\begin{bmatrix}5&3\\2&6\\1&7\end{bmatrix}\begin{array}{l}\text{Azka}\\\text{Aemen}\\\text{Khansa}\end{array}
>

1. Write the first row of $G$ as the first column of $G^{t}$, the second row as the second column, and the third row as the third column. $G^{t}=\begin{bmatrix}5&2&1\\3&6&7\end{bmatrix}$
2. Now the rows of $G^{t}$ are gold medals and silver medals, and the columns are Azka, Aemen and Khansa. The order has changed from $3\times2$ to $2\times3$.

G^{t}=\begin{bmatrix}5&2&1\\3&6&7\end{bmatrix}

> **Key fact**
> If the order of a matrix
>
> P
>
> is
>
> m
>
> -by-
>
> n
>
> , then the order of
>
> P^{t}
>
> is
>
> n
>
> -by-
>
> m
>
> .
>

### Symmetric and skew-symmetric matrices

- **Symmetric matrix** — A square matrix $A$ is **symmetric** if $A=A^{t}$.
- **Skew-symmetric matrix** — A square matrix $A$ is **skew-symmetric** if $A=-A^{t}$.

#### Example 2

Check each matrix for symmetry or skew-symmetry: $S=\begin{bmatrix}5&3\\3&5\end{bmatrix}$, $T=\begin{bmatrix}5&2\\6&11\end{bmatrix}$, $V=\begin{bmatrix}0&2\\-2&0\end{bmatrix}$.

#### S

1. Find the transpose by interchanging rows and columns. $S^{t}=\begin{bmatrix}5&3\\3&5\end{bmatrix}$

$S=S^{t}$, therefore $S$ is **symmetric**.

#### T

1. Find the transpose. $T^{t}=\begin{bmatrix}5&6\\2&11\end{bmatrix}$

$T\neq T^{t}$ (the elements 2 and 6 differ), so $T$ is **not symmetric**.

#### V

1. Find the transpose and compare it with $-V$. $V^{t}=\begin{bmatrix}0&-2\\2&0\end{bmatrix}=-\begin{bmatrix}0&2\\-2&0\end{bmatrix}=-V$

$V=-V^{t}$, therefore $V$ is **skew-symmetric**.

> **Remember**
> Check point: for
>
> \begin{bmatrix}-3&x\\4&2\end{bmatrix}^{t}=\begin{bmatrix}-3&4\\2&2\end{bmatrix}
>
> the transpose of the left side is
>
> \begin{bmatrix}-3&4\\x&2\end{bmatrix}
>
> . Equal matrices have equal corresponding elements, so
>
> x=2
>
> .
>

> **Key fact**
> All square matrices of order 1 are symmetric, for example
>
> [9]
>
> . Also
>
> (A^{t})^{t}=A
>
> . All symmetric matrices are square, but not every square matrix is symmetric.
>

> **Tip**
> In a symmetric matrix the elements are mirror images of each other across the primary diagonal (
>
> a_{ij}=a_{ji}
>
> ). In a skew-symmetric matrix the mirror elements are negatives of each other, so every diagonal element must be
>
> 0
>
> .
>

#### Worked example: find unknowns that make a matrix symmetric

Find $a$, $b$ and $c$ so that $A=\begin{bmatrix}2&a&5\\3&4&b\\c&6&7\end{bmatrix}$ is symmetric. Then write $A^{t}$ and check that $A=A^{t}$.

A symmetric matrix equals its transpose, so each element above the primary diagonal equals its mirror element below it. The diagonal elements 2, 4, 7 are their own mirror images and give no condition.


![The 3 by 3 matrix with entries 2, a, 5 in row 1, 3, 4, b in row 2 and c, 6, 7 in row 3. The diagonal entries are shaded and the six other entries are coloured.](images/unit-3-matrices-and-determinants-fig02.svg)

*Figure 3.2: the shaded entries lie on the main diagonal. Each pair of coloured entries is a mirror pair across it, and each pair must be equal for A to be symmetric.*


1. Pair the elements in row 1, column 2 and row 2, column 1. $a=3$
2. Pair row 1, column 3 with row 3, column 1. $5=c\;\Longrightarrow\;c=5$
3. Pair row 2, column 3 with row 3, column 2. $b=6$
4. Substitute the values and write the transpose, interchanging rows and columns. $A=\begin{bmatrix}2&3&5\\3&4&6\\5&6&7\end{bmatrix},\qquad A^{t}=\begin{bmatrix}2&3&5\\3&4&6\\5&6&7\end{bmatrix}$
5. Check. $A^{t}=A\;\text{ so }A\text{ is symmetric.}$

a=3,\;b=6,\;c=5

> **In the exam**
> Exercise 3.1 asks you to name the type of a matrix after simplifying its entries, to decide whether a matrix is symmetric or skew-symmetric, and to write one of each of order 3. Practise writing
>
> A^{t}
>
> quickly and comparing it with
>
> A
>
> and
>
> -A
>
> .
>

## 3.2 Addition, subtraction and scalar multiplication · Often examined

### Addition and subtraction of matrices

Two matrices can be added or subtracted only if their orders are the same. Take $A=\begin{bmatrix}5\\3\end{bmatrix}$, $B=[5\;\;3]$ and $C=\begin{bmatrix}6\\3\end{bmatrix}$. Adding or subtracting $A$ and $B$ is impossible because $A$ is $2\times1$ and $B$ is $1\times2$. Adding or subtracting $A$ and $C$ is possible because both are $2\times1$.

> **Key fact**
> In addition or subtraction only the
>
> corresponding elements
>
> are added or subtracted. Matrices of the same order are called
>
> conformable
>
> for addition and subtraction.
>

#### Example 1

If $A=\begin{bmatrix}2-3\\65\end{bmatrix}$ and $B=\begin{bmatrix}78\\9-2\end{bmatrix}$, find $A+B$, $A-B$, $B+A$ and $B-A$.

Both matrices are $2\times1$, so all four operations are possible. Add or subtract the elements in the same position.

1. $A+B$: add corresponding elements. $A+B=\begin{bmatrix}2-3+78\\65+9-2\end{bmatrix}=\begin{bmatrix}77\\72\end{bmatrix}$
2. $A-B$: subtract corresponding elements of $B$ from those of $A$. $A-B=\begin{bmatrix}2-3-78\\65-9+2\end{bmatrix}=\begin{bmatrix}-79\\58\end{bmatrix}$
3. $B+A$: the same elements in the opposite order, so the same answer as $A+B$. $B+A=\begin{bmatrix}78+2-3\\9-2+65\end{bmatrix}=\begin{bmatrix}77\\72\end{bmatrix}$
4. $B-A$: now the elements of $A$ are subtracted from those of $B$, so the signs of $A-B$ are reversed. $B-A=\begin{bmatrix}78-2+3\\9-2-65\end{bmatrix}=\begin{bmatrix}79\\-58\end{bmatrix}$

> **Check**
> A-B\neq B-A
>
> . Subtraction depends on the order, just like subtraction of numbers:
>
> B-A=-(A-B)
>
> . Addition does not depend on the order.
>

> **Remember**
> Check point:
>
> \begin{bmatrix}0&0\\0&0\end{bmatrix}
>
> and
>
> \begin{bmatrix}1\\2\end{bmatrix}
>
> cannot be added. Their orders are
>
> 2\times2
>
> and
>
> 2\times1
>
> , which are different.
>

### Scalar multiplication of a matrix

A **scalar** is an ordinary number (a constant). Multiplying a matrix by a scalar means multiplying **every** element by that number. If $C$ is multiplied by 2, each of its elements is doubled.

> C=\begin{bmatrix}2&0\\6&0\end{bmatrix}\;\Longrightarrow\;2C=2\times\begin{bmatrix}2&0\\6&0\end{bmatrix}=\begin{bmatrix}2\times2&2\times0\\2\times6&2\times0\end{bmatrix}=\begin{bmatrix}4&0\\12&0\end{bmatrix}
>

#### Worked example: combine data with addition, subtraction and a scalar

A stationery shop records the pens (first row) and copies (second row) it sells on Monday (first column) and Tuesday (second column). Week 1 is $A=\begin{bmatrix}40&35\\25&30\end{bmatrix}$ and week 2 is $B=\begin{bmatrix}45&30\\20&35\end{bmatrix}$. Find (i) the two-week totals $A+B$, (ii) the change from week 1 to week 2, $B-A$, (iii) the sales if every figure of week 1 is doubled, $2A$.

All three matrices are $2\times2$, so the operations are possible. In every answer, the first row is still pens and the second row copies.

1. (i) Add corresponding elements. $A+B=\begin{bmatrix}40+45&35+30\\25+20&30+35\end{bmatrix}=\begin{bmatrix}85&65\\45&65\end{bmatrix}$
2. (ii) Subtract week 1 from week 2, element by element. A negative number means a fall in sales. $B-A=\begin{bmatrix}45-40&30-35\\20-25&35-30\end{bmatrix}=\begin{bmatrix}5&-5\\-5&5\end{bmatrix}$
3. (iii) Multiply every element of $A$ by 2. $2A=\begin{bmatrix}2\times40&2\times35\\2\times25&2\times30\end{bmatrix}=\begin{bmatrix}80&70\\50&60\end{bmatrix}$
4. Check (i) with one element: pens on Monday were $40+45=85$.

A+B=\begin{bmatrix}85&65\\45&65\end{bmatrix},\;B-A=\begin{bmatrix}5&-5\\-5&5\end{bmatrix},\;2A=\begin{bmatrix}80&70\\50&60\end{bmatrix}

## 3.2 Properties of matrix addition · Often examined

### Commutative property of matrix addition

If $A$ and $B$ are two matrices of the same order, then $A+B=B+A$. This is the **commutative property** of matrix addition.

#### Example 1

If $P=\begin{bmatrix}5&3\\2&9\end{bmatrix}$ and $Q=\begin{bmatrix}7&2\\3&9\end{bmatrix}$, verify the commutative property of matrix addition.

The property to verify is $P+Q=Q+P$.

1. L.H.S.: add $Q$ to $P$. $P+Q=\begin{bmatrix}5+7&3+2\\2+3&9+9\end{bmatrix}=\begin{bmatrix}12&5\\5&18\end{bmatrix}$
2. R.H.S.: add $P$ to $Q$. $Q+P=\begin{bmatrix}7+5&2+3\\3+2&9+9\end{bmatrix}=\begin{bmatrix}12&5\\5&18\end{bmatrix}$

Since $P+Q=Q+P$, the commutative property of matrix addition is verified.

> **Remember**
> Check point: for
>
> A=[x]
>
> and
>
> B=[x\;\;y]
>
> the property cannot be verified.
>
> A
>
> is
>
> 1\times1
>
> and
>
> B
>
> is
>
> 1\times2
>
> , so
>
> A+B
>
> and
>
> B+A
>
> are not defined (the matrices are not conformable for addition).
>

### Associative property of matrix addition

If $A$, $B$ and $C$ are matrices of the same order, then $(A+B)+C=A+(B+C)$. This is the **associative property** of matrix addition.

#### Example 2

If $R=\begin{bmatrix}9&7\\5&3\\8&6\end{bmatrix}$, $S=\begin{bmatrix}10&12\\13&7\\5&2\end{bmatrix}$ and $T=\begin{bmatrix}1&5\\6&7\\5&-4\end{bmatrix}$, verify the associative property of matrix addition.

The property to verify is $(R+S)+T=R+(S+T)$. All three matrices are $3\times2$.

1. L.H.S.: first find $R+S$. $R+S=\begin{bmatrix}9+10&7+12\\5+13&3+7\\8+5&6+2\end{bmatrix}=\begin{bmatrix}19&19\\18&10\\13&8\end{bmatrix}$
2. Then add $T$. $(R+S)+T=\begin{bmatrix}19+1&19+5\\18+6&10+7\\13+5&8-4\end{bmatrix}=\begin{bmatrix}20&24\\24&17\\18&4\end{bmatrix}$
3. R.H.S.: first find $S+T$. $S+T=\begin{bmatrix}10+1&12+5\\13+6&7+7\\5+5&2-4\end{bmatrix}=\begin{bmatrix}11&17\\19&14\\10&-2\end{bmatrix}$
4. Then add the result to $R$. $R+(S+T)=\begin{bmatrix}9+11&7+17\\5+19&3+14\\8+10&6-2\end{bmatrix}=\begin{bmatrix}20&24\\24&17\\18&4\end{bmatrix}$

L.H.S. $=$ R.H.S., so the associative property of matrix addition is verified.

### Additive identity

The **additive identity** is a matrix which causes no change in a matrix $A$ when it is added to or subtracted from it. It has the same order as $A$: it is the null matrix of that order.

> A=\begin{bmatrix}3\\7\\2\end{bmatrix},\quad O=\begin{bmatrix}0\\0\\0\end{bmatrix},\quad A+O=O+A=A
>

For $B=[\sqrt7]$ the additive identity is $O_1=[0]$.

### Additive inverse

The **additive inverse** (negative) of a matrix $A$ is the matrix $-A$ which, when added to $A$, gives the additive identity matrix of the same order: $A+(-A)=O$. To find $-A$, change the sign of every element.

> **Key fact**
> Matrices
>
> A
>
> and
>
> B
>
> are additive inverses (negatives) of each other if
>
> A+B=O
>
> . The additive inverse of a matrix has the same order as the matrix.
>

#### Example 3

(a) If $X=\begin{bmatrix}5&0\\-9&4\end{bmatrix}$, find $-X$. (b) Find $T$ from $5\times\begin{bmatrix}3&2\\1&0\end{bmatrix}-2T=\begin{bmatrix}5&4\\3&2\end{bmatrix}$.

#### (a)

1. Change the sign of every element of $X$. $-X=\begin{bmatrix}-5&0\\9&-4\end{bmatrix}$

#### (b)

1. Multiply the first matrix by the scalar 5. $5\times\begin{bmatrix}3&2\\1&0\end{bmatrix}=\begin{bmatrix}15&10\\5&0\end{bmatrix}$
2. Substitute and isolate the term $-2T$ by subtracting the known matrix from both sides. $\begin{bmatrix}15&10\\5&0\end{bmatrix}-2T=\begin{bmatrix}5&4\\3&2\end{bmatrix}\;\Longrightarrow\;-2T=\begin{bmatrix}5&4\\3&2\end{bmatrix}-\begin{bmatrix}15&10\\5&0\end{bmatrix}$
3. Subtract element by element. $-2T=\begin{bmatrix}5-15&4-10\\3-5&2-0\end{bmatrix}=\begin{bmatrix}-10&-6\\-2&2\end{bmatrix}$
4. Multiply both sides by $-\tfrac12$ (divide every element by $-2$). $T=-\dfrac12\begin{bmatrix}-10&-6\\-2&2\end{bmatrix}=\begin{bmatrix}5&3\\1&-1\end{bmatrix}$
5. Check: $5\times\begin{bmatrix}3&2\\1&0\end{bmatrix}-2\begin{bmatrix}5&3\\1&-1\end{bmatrix}=$ $\begin{bmatrix}15&10\\5&0\end{bmatrix}-\begin{bmatrix}10&6\\2&-2\end{bmatrix}=\begin{bmatrix}5&4\\3&2\end{bmatrix}\;\checkmark$

T=\begin{bmatrix}5&3\\1&-1\end{bmatrix}

#### Check point: the scalar laws

Taking matrices $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$ and $B=\begin{bmatrix}e&f\\g&q\end{bmatrix}$ of the same order and constants $h$ and $k$, verify (i) $k(A+B)=kA+kB$, (ii) $(h+k)A=hA+kA$, (iii) $(hk)B=h(kB)$.

The book uses the constants $h$ and $k$. The fourth element of $B$ is written $q$ here so that it is not confused with the constant $h$.

#### (i)

1. Add inside the bracket first, then multiply by $k$. $k(A+B)=k\begin{bmatrix}a+e&b+f\\c+g&d+q\end{bmatrix}=\begin{bmatrix}ka+ke&kb+kf\\kc+kg&kd+kq\end{bmatrix}$
2. Split the sum of each element and write it as the sum of two matrices. $=\begin{bmatrix}ka&kb\\kc&kd\end{bmatrix}+\begin{bmatrix}ke&kf\\kg&kq\end{bmatrix}=kA+kB$

#### (ii)

1. Multiply $A$ by $(h+k)$, then split each element. $(h+k)A=\begin{bmatrix}(h+k)a&(h+k)b\\(h+k)c&(h+k)d\end{bmatrix}=\begin{bmatrix}ha+ka&hb+kb\\hc+kc&hd+kd\end{bmatrix}$
2. Write the result as a sum. $=\begin{bmatrix}ha&hb\\hc&hd\end{bmatrix}+\begin{bmatrix}ka&kb\\kc&kd\end{bmatrix}=hA+kA$

#### (iii)

1. The element in each position of $(hk)B$ is $(hk)$ times the element of $B$, and $(hk)e=p(ke)$. $(hk)B=\begin{bmatrix}hke&hkf\\hkg&hkq\end{bmatrix}=h\begin{bmatrix}ke&kf\\kg&kq\end{bmatrix}=h(kB)$

All three laws hold for any matrices of the same order and any constants.

> **In the exam**
> Verification questions (commutative, associative,
>
> A^t+B^t=(A+B)^t
>
> ) are typical for this exercise: show the left side and the right side separately, then state that they are equal.
>

## 3.2 Multiplication of matrices · Often examined

Two matrices $A$ and $B$ are **conformable for the product $AB$** if the number of columns of $A$ equals the number of rows of $B$.

#### Example 1

If $A=\begin{bmatrix}5&3\\1&-2\end{bmatrix}$ and $B=\begin{bmatrix}6\\4\end{bmatrix}$, find $AB$ and $BA$, if possible.

#### Finding AB

The number of columns of $A$ is 2 and the number of rows of $B$ is 2. They are equal, so $AB$ is possible. Each element of $AB$ is the sum of the products of the elements of a **row of $A$**with the matching elements of a**column of $B$**.


![Two panels. In each the matrix A with entries 5, 3, 1, minus 2 and the column matrix B with entries 6 and 4 are drawn. In the first panel row 1 of A is outlined and its sum of products 5 times 6 plus 3 times 4 equals 42 is written. In the second panel row 2 is outlined and 1 times 6 plus minus 2 times 4 equals minus 2 is written.](images/unit-3-matrices-and-determinants-fig03.svg)

*Figure 3.3: how AB is built. Row 1 of A with column 1 of B gives the first element, and row 2 of A with column 1 of B gives the second element.*


1. Multiply row 1 of $A$ with column 1 of $B$ (first element of the product) and row 2 of $A$ with column 1 of $B$ (second element). $AB=\begin{bmatrix}5&3\\1&-2\end{bmatrix}\begin{bmatrix}6\\4\end{bmatrix}=\begin{bmatrix}5\times6+3\times4\\1\times6+(-2)\times4\end{bmatrix}$
2. Simplify. $=\begin{bmatrix}30+12\\6-8\end{bmatrix}=\begin{bmatrix}42\\-2\end{bmatrix}$

#### Finding BA

The number of columns of $B$ is 1, but the number of rows of $A$ is 2. They are not equal, so $BA$ is **not possible**.

> **Key fact**
> In the product, the first matrix contributes its number of rows and the second matrix contributes its number of columns. If
>
> A
>
> is of order
>
> m
>
> -by-
>
> n
>
> and
>
> B
>
> is of order
>
> n
>
> -by-
>
> p
>
> , then
>
> AB
>
> is of order
>
> m
>
> -by-
>
> p
>
> . If
>
> AB
>
> is possible,
>
> BA
>
> is not necessarily possible.
>

#### Example 2

Check whether the pairs are conformable for multiplication. Give the order of the product if possible. (i) $A=\begin{bmatrix}5\\3\end{bmatrix}$ and $B=\begin{bmatrix}9\\3\end{bmatrix}$ (ii) $E=\begin{bmatrix}6\\3\end{bmatrix}^{t}$ and $F=\begin{bmatrix}6\\3\end{bmatrix}$.

#### (i)

1. $A$ has 2 rows and 1 column, and so has $B$. Columns of $A$ are 1, rows of $B$ are 2. $1\neq2$

So the product $AB$ is not possible.

#### (ii)

1. First write $E$ as a row matrix. $E=\begin{bmatrix}6\\3\end{bmatrix}^{t}=[6\;\;3]\quad(1\times2),\qquad F=\begin{bmatrix}6\\3\end{bmatrix}\quad(2\times1)$
2. Columns of $E$ are 2 and rows of $F$ are 2, so $EF$ is possible. Its order is (rows of $E$)-by-(columns of $F$). $1\times1$

So $EF$ is possible and is of order 1-by-1.

#### Example 3

If $A=\begin{bmatrix}5&3\\2&6\end{bmatrix}$ and $B=\begin{bmatrix}7&2\\4&9\end{bmatrix}$, find $AB$ and $BA$. Is $AB=BA$? What do you conclude?

1. Both are $2\times2$, so both products exist. Row-by-column for $AB$. $AB=\begin{bmatrix}(5\times7)+(3\times4)&(5\times2)+(3\times9)\\(2\times7)+(6\times4)&(2\times2)+(6\times9)\end{bmatrix}$
2. Simplify. $=\begin{bmatrix}35+12&10+27\\14+24&4+54\end{bmatrix}=\begin{bmatrix}47&37\\38&58\end{bmatrix}$
3. Now $BA$, the rows of $B$ with the columns of $A$. $BA=\begin{bmatrix}7\times5+2\times2&7\times3+2\times6\\4\times5+9\times2&4\times3+9\times6\end{bmatrix}$
4. Simplify. $=\begin{bmatrix}35+4&21+12\\20+18&12+54\end{bmatrix}=\begin{bmatrix}39&33\\38&66\end{bmatrix}$
5. Compare. $AB\neq BA$

**Conclusion:** the commutative property does not hold in matrix multiplication in general.

> **Key fact**
> If
>
> A
>
> and
>
> B
>
> are diagonal matrices, then
>
> AB
>
> is also a diagonal matrix.
>

> **Common mistake**
> Do not multiply matrices element by element.
>
> AB
>
> is
>
> not
>
> the matrix of products of corresponding elements. Always multiply a row of the first matrix with a column of the second matrix and add.
>

#### Worked example: order of a product and a full multiplication

Let $A=\begin{bmatrix}2&1&3\\0&-1&4\end{bmatrix}$ and $B=\begin{bmatrix}1&0\\2&-2\\3&1\end{bmatrix}$. State the order of $A$, $B$, $AB$ and $BA$, then find $AB$.

Compare the number of columns of the first matrix with the number of rows of the second.


![Two boxes labelled A, 2 by 3, and B, 3 by 2, multiplied to give a box AB of order 2 by 2. The two inner threes are marked and a note says they must be equal.](images/unit-3-matrices-and-determinants-fig04.svg)

*Figure 3.4: for A of order 2\times3 and B of order 3\times2 , the inner numbers (3 and 3) match, so AB exists, and the outer numbers give its order, 2\times2 .*


1. Orders: $A$ is $2\times3$ and $B$ is $3\times2$. $A:\;2\times3,\qquad B:\;3\times2$
2. $AB$: columns of $A$ (3) equal rows of $B$ (3), so it exists, with order 2-by-2. $BA$: columns of $B$ (2) equal rows of $A$ (2), so it also exists, but with order 3-by-3. $AB:\;2\times2,\qquad BA:\;3\times3$
3. Multiply each row of $A$ with each column of $B$. For example, row 1 with column 1 gives $2(1)+1(2)+3(3)=13$. $AB=\begin{bmatrix}2(1)+1(2)+3(3)&2(0)+1(-2)+3(1)\\0(1)+(-1)(2)+4(3)&0(0)+(-1)(-2)+4(1)\end{bmatrix}$
4. Simplify every sum. $AB=\begin{bmatrix}2+2+9&0-2+3\\0-2+12&0+2+4\end{bmatrix}=\begin{bmatrix}13&1\\10&6\end{bmatrix}$
5. Since $AB$ is $2\times2$ and $BA$ is $3\times3$, they cannot be equal. (Check of one element: row 2, column 2 is $0+2+4=6$.)

AB=\begin{bmatrix}13&1\\10&6\end{bmatrix}

> **In the exam**
> Exercise 3.2 Q9 asks you to give the order of a product first and then to multiply. Always write the orders first: if the inner numbers differ, write "not possible" and stop.
>

## 3.2 Properties of matrix multiplication · Often examined

### Commutative property

Matrix multiplication is **not commutative** in general: $AB\neq BA$ (see Example 3 of the previous topic). It can hold in particular cases, listed at the end of this topic.

### Associative property of matrix multiplication

If $A$, $B$ and $C$ are matrices such that the products $AB$ and $BC$ are possible, then $(AB)C=A(BC)$.

#### Example 1

Verify the associative property of matrix multiplication for $X=\begin{bmatrix}5&3\\2&6\end{bmatrix}$, $Y=\begin{bmatrix}1&-7\\5&4\end{bmatrix}$, $Z=\begin{bmatrix}6\\4\end{bmatrix}$.

The property to verify is $(XY)Z=X(YZ)$.

1. L.H.S.: first find $XY$ (row by column). $XY=\begin{bmatrix}5\times1+3\times5&5\times(-7)+3\times4\\2\times1+6\times5&2\times(-7)+6\times4\end{bmatrix}=\begin{bmatrix}20&-23\\32&10\end{bmatrix}$
2. Multiply the result by $Z$. $(XY)Z=\begin{bmatrix}20&-23\\32&10\end{bmatrix}\begin{bmatrix}6\\4\end{bmatrix}=\begin{bmatrix}20\times6-23\times4\\32\times6+10\times4\end{bmatrix}=\begin{bmatrix}120-92\\192+40\end{bmatrix}=\begin{bmatrix}28\\232\end{bmatrix}$
3. R.H.S.: first find $YZ$. $YZ=\begin{bmatrix}1&-7\\5&4\end{bmatrix}\begin{bmatrix}6\\4\end{bmatrix}=\begin{bmatrix}1\times6+(-7)\times4\\5\times6+4\times4\end{bmatrix}=\begin{bmatrix}6-28\\30+16\end{bmatrix}=\begin{bmatrix}-22\\46\end{bmatrix}$
4. Multiply $X$ by this result. $X(YZ)=\begin{bmatrix}5&3\\2&6\end{bmatrix}\begin{bmatrix}-22\\46\end{bmatrix}=\begin{bmatrix}5\times(-22)+3\times46\\2\times(-22)+6\times46\end{bmatrix}=\begin{bmatrix}-110+138\\-44+276\end{bmatrix}=\begin{bmatrix}28\\232\end{bmatrix}$

L.H.S. $=$ R.H.S., so the associative property is verified.

### Distributive property over addition and subtraction

- A(B+C)=AB+AC (left distributive property over addition)
- A(B-C)=AB-AC (left distributive property over subtraction)

#### Example 2

(a) Verify $A(B+C)=AB+AC$ for $A=[5\;\;2]$, $B=\begin{bmatrix}6\\4\end{bmatrix}$, $C=\begin{bmatrix}1\\2\end{bmatrix}$. (b) Verify $A(B-C)=AB-AC$ if $A=\begin{bmatrix}4\\8\end{bmatrix}$, $B=[5]$, $C=[7]$.

#### (a)

1. L.H.S.: add inside the bracket first. $A(B+C)=[5\;\;2]\left(\begin{bmatrix}6\\4\end{bmatrix}+\begin{bmatrix}1\\2\end{bmatrix}\right)=[5\;\;2]\begin{bmatrix}7\\6\end{bmatrix}$
2. Multiply. $=[5\times7+2\times6]=[35+12]=[47]$
3. R.H.S.: find $AB$ and $AC$ separately and add. $AB+AC=[5\times6+2\times4]+[5\times1+2\times2]=[38]+[9]=[47]$

L.H.S. $=$ R.H.S., so the left distributive property over addition is verified.

#### (b)

1. L.H.S.: $B-C=[5]-[7]=[-2]$. Multiply $A$ by it. $A(B-C)=\begin{bmatrix}4\\8\end{bmatrix}[-2]=\begin{bmatrix}4\times(-2)\\8\times(-2)\end{bmatrix}=\begin{bmatrix}-8\\-16\end{bmatrix}$
2. R.H.S.: find $AB$ and $AC$, then subtract. $AB-AC=\begin{bmatrix}4\times5\\8\times5\end{bmatrix}-\begin{bmatrix}4\times7\\8\times7\end{bmatrix}=\begin{bmatrix}20\\40\end{bmatrix}-\begin{bmatrix}28\\56\end{bmatrix}=\begin{bmatrix}-8\\-16\end{bmatrix}$

L.H.S. $=$ R.H.S., so the left distributive property over subtraction is verified.

> **Key fact**
> Right distributive properties:
>
> (A+B)C=AC+BC
>
> and
>
> (A-B)C=AC-BC
>
> . Because multiplication is not commutative, the left and right forms are different statements and the order of the factors must be kept.
>

### Multiplicative identity

The **multiplicative identity** is a matrix which causes no change in a matrix $A$ when it is multiplied with $A$. It is the unit matrix $I$.

- Multiplicative identity matrices of orders 1, 2, 3, ..., n are written I_1, I_2, I_3,\dots,I_n , or simply I .
- If I is the multiplicative identity of a square matrix S , then IS=SI=S .
- \begin{bmatrix}1&1\\1&1\end{bmatrix} , \begin{bmatrix}1\\1\end{bmatrix} and [1\;\;1] are not multiplicative identities.
- A multiplicative identity can never be a rectangular matrix, so identity matrices exist only for square matrices.
- The commutative property can hold in particular cases: (i) A\times I=I\times A=A (if A and I are conformable for either multiplication); (ii) B\times O=O\times B=O (if O and B are conformable for either multiplication).

> **Common mistake**
> Do not assume
>
> AB=BA
>
> , and do not expand
>
> (A+B)(A-B)
>
> as
>
> A^2-B^2
>
> without checking: the middle terms
>
> -AB+BA
>
> cancel only when
>
> AB=BA
>
> . Exercise 3.2 Q10 (vii) to (ix) tests exactly this.
>

> **Tip**
> To verify a property in an exam, work out the left side completely, then the right side completely, and finish with the sentence "L.H.S.
>
> =
>
> R.H.S., therefore the property is verified".
>

## 3.3 Determinant of a matrix and singular matrices · Often examined

The inverse of a matrix is defined through the determinant, so the determinant comes first. When a matrix has $m$ rows and $n$ columns it is called an $m$-by-$n$ matrix, and $m\times n$ is also called its **dimensions**. If a matrix has the same number of rows and columns it is a square matrix, and with every square matrix a number is associated, called its **determinant**.

- **Determinant of a 2-by-2 matrix** — For $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$ the determinant is written $|A|$ or $\det A$ and is defined by $|A|=\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$. It is the product of the primary diagonal elements minus the product of the secondary diagonal elements.

**Determinant of order 2**

> \begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc
>

#### Example 1

Find $|A|$ when $A=\begin{bmatrix}5&6\\2&3\end{bmatrix}$.

1. Write the determinant with vertical bars and apply $ad-bc$: primary diagonal product minus secondary diagonal product. $|A|=\begin{vmatrix}5&6\\2&3\end{vmatrix}=(5\times3)-(6\times2)$
2. Simplify. $=15-12=3$

|A|=3

> **Key fact**
> Every square matrix has a determinant, which is either zero or non-zero; a determinant is a
>
> number
>
> , not a matrix; determinants can be named
>
> D_1,D_2,D_3,\dots
>
> ; write the elements inside vertical bars
>
> |\;\;|
>
> , not inside square brackets.
>

> **History**
> The theory of determinants is attributed to the German Gottfried Wilhelm Leibniz. His work expanded earlier work of the Japanese mathematician Seki Kowa.
>

#### Example 2

Evaluate $D_1=\begin{vmatrix}-4&8\\1&-2\end{vmatrix}$ and $D_2=\begin{vmatrix}\sqrt5&\sqrt4\\\sqrt1&-\sqrt5\end{vmatrix}$.

1. $D_1$: primary diagonal product minus secondary diagonal product. $D_1=(-4)(-2)-(8)(1)=8-8=0$
2. $D_2$: use $(\sqrt5)(-\sqrt5)=-(\sqrt5)^2=-5$ and $\sqrt1\times\sqrt4=1\times2=2$. $D_2=(\sqrt5)(-\sqrt5)-(\sqrt4)(\sqrt1)=-5-2=-7$

D_1=0,\;D_2=-7

### Singular and non-singular matrices

- **Singular matrix** — A square matrix $A$ is **singular** if $|A|=0$.
- **Non-singular matrix** — A square matrix $A$ is **non-singular** if $|A|\neq0$.

#### Example 3

Check which of $A=\begin{bmatrix}5&10\\3&6\end{bmatrix}$ and $B=\begin{bmatrix}5&5\\3&\sqrt5\end{bmatrix}$ is singular and which is non-singular.

1. Find $|A|$. $|A|=\begin{vmatrix}5&10\\3&6\end{vmatrix}=5\times6-3\times10=30-30=0$
2. $|A|=0$, so $A$ is **singular**.
3. Find $|B|$. $|B|=\begin{vmatrix}5&5\\3&\sqrt5\end{vmatrix}=5\sqrt5-15\neq0$
4. $|B|\neq0$ (since $5\sqrt5\approx11.2$, not 15), so $B$ is **non-singular**.

> **Note**
> The book's working for
>
> B
>
> uses
>
> 7
>
> in the top-left corner (giving
>
> 7\sqrt5-15
>
> ) although the matrix is printed with
>
> 5
>
> . With the printed matrix the determinant is
>
> 5\sqrt5-15
>
> . Either way it is not zero, so
>
> B
>
> is non-singular.
>

> **Remember**
> Check point: only a
>
> square
>
> matrix has a determinant, so a rectangular matrix has no determinant.
>

> **Tip**
> A matrix is singular exactly when its rows are in proportion, as in
>
> \begin{bmatrix}5&10\\3&6\end{bmatrix}
>
> where
>
> 5:10=3:6
>
> . If the determinant is zero, the matrix has no inverse (next topic).
>

## 3.3 Adjoint and multiplicative inverse of a matrix · Often examined

### Adjoint of a matrix

- **Adjoint** — The **adjoint** of a square matrix $A$ of order 2 is the square matrix obtained by (i) interchanging the positions of the primary diagonal elements of $A$ and (ii) changing the signs of the secondary diagonal elements of $A$. It is written $\operatorname{adj}A$.

> A=\begin{bmatrix}a&b\\c&d\end{bmatrix}\;\Longrightarrow\;\operatorname{adj}A=\begin{bmatrix}d&-b\\-c&a\end{bmatrix}
>


![Three matrices in a row. The first is 5, minus 3, 4, minus 2. After swapping the primary diagonal it is minus 2, minus 3, 4, 5. After changing the signs of the secondary diagonal it is minus 2, 3, minus 4, 5, which is adj A.](images/unit-3-matrices-and-determinants-fig05.svg)

*Figure 3.5: finding \operatorname{adj}A . Step 1 swaps the primary diagonal elements 5 and -2 (coloured). Step 2 changes the signs of the secondary diagonal elements -3 and 4 (coloured).*


### Multiplicative inverse of a matrix

- **Inverse of a matrix** — A square matrix $A$ has an **inverse** $A^{-1}$ if and only if $|A|\neq0$, that is, if $A$ is non-singular. Then $AA^{-1}=A^{-1}A=I$.

**Inverse of a 2-by-2 matrix**

> A=\begin{bmatrix}a&b\\c&d\end{bmatrix}\;\Longrightarrow\;A^{-1}=\dfrac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}=\dfrac{1}{|A|}\operatorname{adj}A
>

#### Example 1

If $A=\begin{bmatrix}5&4\\2&6\end{bmatrix}$, find $A^{-1}$.

1. Compute the determinant. $|A|=\begin{vmatrix}5&4\\2&6\end{vmatrix}=5\times6-4\times2=30-8=22$
2. $|A|\neq0$, so $A^{-1}$ exists.
3. Write the adjoint: swap 5 and 6, and change the signs of 4 and 2. $\operatorname{adj}A=\begin{bmatrix}6&-4\\-2&5\end{bmatrix}$
4. Apply $A^{-1}=\dfrac1{|A|}\operatorname{adj}A$. $A^{-1}=\dfrac1{22}\begin{bmatrix}6&-4\\-2&5\end{bmatrix}$
5. Multiply each element by $\tfrac1{22}$ and reduce. $A^{-1}=\begin{bmatrix}\tfrac{6}{22}&\tfrac{-4}{22}\\\tfrac{-2}{22}&\tfrac{5}{22}\end{bmatrix}=\begin{bmatrix}\tfrac{3}{11}&\tfrac{-2}{11}\\\tfrac{-1}{11}&\tfrac{5}{22}\end{bmatrix}$

A^{-1}=\begin{bmatrix}\tfrac{3}{11}&\tfrac{-2}{11}\\\tfrac{-1}{11}&\tfrac{5}{22}\end{bmatrix}

> **Key fact**
> The inverse of a square matrix, if it exists, is
>
> unique
>
> , and
>
> (A^{-1})^{-1}=A
>
> . A matrix is
>
> invertible
>
> if its inverse exists.
>
> A^{-1}A=I
>
> , where
>
> I
>
> is the identity matrix.
>

#### Example 2

If $B=\begin{bmatrix}5&2\\6&3\end{bmatrix}$, find $B^{-1}$ and verify that $BB^{-1}=B^{-1}B=I$.

1. Determinant. $|B|=\begin{vmatrix}5&2\\6&3\end{vmatrix}=5\times3-2\times6=15-12=3\neq0$
2. So $B^{-1}$ exists. Adjoint: swap 5 and 3, change the signs of 2 and 6. $\operatorname{adj}B=\begin{bmatrix}3&-2\\-6&5\end{bmatrix}$
3. Inverse. $B^{-1}=\dfrac13\begin{bmatrix}3&-2\\-6&5\end{bmatrix}=\begin{bmatrix}1&\tfrac{-2}{3}\\-2&\tfrac{5}{3}\end{bmatrix}$
4. Check $B^{-1}B$. $B^{-1}B=\dfrac13\begin{bmatrix}3&-2\\-6&5\end{bmatrix}\begin{bmatrix}5&2\\6&3\end{bmatrix}=\dfrac13\begin{bmatrix}15-12&6-6\\-30+30&-12+15\end{bmatrix}=\dfrac13\begin{bmatrix}3&0\\0&3\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}=I$
5. Check $BB^{-1}$. $BB^{-1}=\dfrac13\begin{bmatrix}5&2\\6&3\end{bmatrix}\begin{bmatrix}3&-2\\-6&5\end{bmatrix}=\dfrac13\begin{bmatrix}15-12&-10+10\\18-18&-12+15\end{bmatrix}=\dfrac13\begin{bmatrix}3&0\\0&3\end{bmatrix}=I$

Both products give $I$, so $BB^{-1}=B^{-1}B=I$ is verified.

> **Key fact**
> If
>
> A
>
> and
>
> B
>
> are square matrices of the same order, then
>
> |AB|=|A|\times|B|
>
> .
>

> **Remember**
> Check point:
>
> AB=I=BA
>
> is
>
> not
>
> always true. It holds only when
>
> B
>
> is the inverse of
>
> A
>
> (and then
>
> A
>
> is the inverse of
>
> B
>
> ). For general matrices
>
> AB\neq BA
>
> and neither equals
>
> I
>
> .
>

#### Check point: $(AB)^{-1}=B^{-1}A^{-1}$

Verify $(AB)^{-1}=B^{-1}A^{-1}$ for the non-singular matrices $A=\begin{bmatrix}2&1\\1&1\end{bmatrix}$ and $B=\begin{bmatrix}1&2\\0&1\end{bmatrix}$.

1. Find $AB$. $AB=\begin{bmatrix}2&1\\1&1\end{bmatrix}\begin{bmatrix}1&2\\0&1\end{bmatrix}=\begin{bmatrix}2+0&4+1\\1+0&2+1\end{bmatrix}=\begin{bmatrix}2&5\\1&3\end{bmatrix}$
2. Inverse of $AB$: $|AB|=6-5=1$, and the adjoint swaps 2 and 3 and changes the signs of 5 and 1. $(AB)^{-1}=\dfrac11\begin{bmatrix}3&-5\\-1&2\end{bmatrix}=\begin{bmatrix}3&-5\\-1&2\end{bmatrix}$
3. Inverses of $A$ and $B$: $|A|=2-1=1$ and $|B|=1-0=1$. $A^{-1}=\begin{bmatrix}1&-1\\-1&2\end{bmatrix},\qquad B^{-1}=\begin{bmatrix}1&-2\\0&1\end{bmatrix}$
4. Multiply in the **reverse** order, $B^{-1}A^{-1}$. $B^{-1}A^{-1}=\begin{bmatrix}1&-2\\0&1\end{bmatrix}\begin{bmatrix}1&-1\\-1&2\end{bmatrix}=\begin{bmatrix}1+2&-1-4\\0-1&0+2\end{bmatrix}=\begin{bmatrix}3&-5\\-1&2\end{bmatrix}$

$(AB)^{-1}=B^{-1}A^{-1}$ is verified. Note the reversed order of the factors.

#### Worked example: find the mistake in an inverse

A student finds the inverse of $A=\begin{bmatrix}3&5\\2&4\end{bmatrix}$ as follows. $|A|=12-10=2$, $\operatorname{adj}A=\begin{bmatrix}4&5\\2&3\end{bmatrix}$, so $A^{-1}=\dfrac12\begin{bmatrix}4&5\\2&3\end{bmatrix}$. Show that this is wrong, find the mistake and give the correct inverse.

1. Test the student's answer: a true inverse must satisfy $AA^{-1}=I$. Multiply $A$ by the student's matrix. $A\left(\dfrac12\begin{bmatrix}4&5\\2&3\end{bmatrix}\right)=\dfrac12\begin{bmatrix}12+10&15+15\\8+8&10+12\end{bmatrix}=\dfrac12\begin{bmatrix}22&30\\16&22\end{bmatrix}=\begin{bmatrix}11&15\\8&11\end{bmatrix}$
2. This is not $I$, so the answer is wrong.
3. Find the mistake. The student swapped the primary diagonal elements (3 and 4) correctly but did **not** change the signs of the secondary diagonal elements 5 and 2.
4. Correct adjoint: swap 3 and 4, and change the signs of 5 and 2. $\operatorname{adj}A=\begin{bmatrix}4&-5\\-2&3\end{bmatrix}$
5. Correct inverse. $A^{-1}=\dfrac12\begin{bmatrix}4&-5\\-2&3\end{bmatrix}=\begin{bmatrix}2&\tfrac{-5}{2}\\-1&\tfrac32\end{bmatrix}$
6. Check by multiplying. $AA^{-1}=\dfrac12\begin{bmatrix}3&5\\2&4\end{bmatrix}\begin{bmatrix}4&-5\\-2&3\end{bmatrix}=\dfrac12\begin{bmatrix}12-10&-15+15\\8-8&-10+12\end{bmatrix}=\dfrac12\begin{bmatrix}2&0\\0&2\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}\;\checkmark$

A^{-1}=\begin{bmatrix}2&\tfrac{-5}{2}\\-1&\tfrac32\end{bmatrix}

> **In the exam**
> In Exercise 3.3 you find inverses, verify
>
> RR^{-1}=R^{-1}R=I
>
> and
>
> (YZ)^{-1}=Z^{-1}Y^{-1}
>
> , and compare
>
> |A|
>
> ,
>
> |A^{-1}|
>
> and
>
> |\operatorname{adj}A|
>
> . Always compute
>
> |A|
>
> first: if it is
>
> 0
>
> , write "inverse does not exist".
>

## 3.3 Matrix form of simultaneous linear equations · Often examined

A large-scale use of matrices, in almost every field, is the solution of simultaneous linear equations. In economics, statistics, medical sciences, engineering and other subjects one has to find the solution of linear equations in two or more variables. This unit covers only simultaneous linear equations in **two variables**.

### Matrix equation into a system of linear equations

The matrix equation $\begin{bmatrix}5&2\\3&10\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}9\\23\end{bmatrix}$ can be written, after multiplying the left side, as $\begin{bmatrix}5x+2y\\3x+10y\end{bmatrix}=\begin{bmatrix}9\\23\end{bmatrix}$. Comparing the corresponding elements of these equal matrices gives the system

> 5x+2y=9,\qquad 3x+10y=23
>

which is a system of two linear equations in the two variables $x$ and $y$.

### System of linear equations into a matrix equation

By the reverse process, the system $5x+2y=9$, $3x+10y=23$ is first written as one matrix of left sides equal to one matrix of right sides, and then the left side is split into a product:

> \begin{bmatrix}5x+2y\\3x+10y\end{bmatrix}=\begin{bmatrix}9\\23\end{bmatrix}\quad\text{or}\quad\begin{bmatrix}5&2\\3&10\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}9\\23\end{bmatrix}\quad\text{or}\quad AX=B
>

- **Coefficient matrix $A$** — The matrix of the coefficients of the variables, taken in the same order as the equations.
- **Variable matrix $X$** — The column matrix of the variables $x$ and $y$.
- **Constant matrix $B$** — The column matrix of the constants on the right-hand sides.

> A=\begin{bmatrix}5&2\\3&10\end{bmatrix},\qquad X=\begin{bmatrix}x\\y\end{bmatrix},\qquad B=\begin{bmatrix}9\\23\end{bmatrix}
>

> **Tip**
> Before writing the matrix equation, arrange every equation in the form
>
> ax+by=c
>
> (variables on the left in the same order, constant on the right). For
>
> 3y=24-9x
>
> first write
>
> 9x+3y=24
>
> .
>

> **Remember**
> Check point:
>
> AB=I=BA
>
> is not always true. It holds only when
>
> B
>
> is the inverse of
>
> A
>
> . In
>
> AX=B
>
> ,
>
> B
>
> is the matrix of constants, not an identity matrix.
>

## 3.3 Solution by the matrix inversion method · Often examined

Two methods are used to solve a system of two linear equations in two variables: (a) the matrix inversion method and (b) Cramer's rule. This topic covers the first.

### (a) Matrix inversion method

Take the system $5x+4y=14$, $3x+7y=13$. Written as a matrix equation it is

> \begin{bmatrix}5&4\\3&7\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}14\\13\end{bmatrix}\qquad\text{(i)}
>

Here $A=\begin{bmatrix}5&4\\3&7\end{bmatrix}$ is the matrix of coefficients, $X=\begin{bmatrix}x\\y\end{bmatrix}$ is the matrix of variables and $B=\begin{bmatrix}14\\13\end{bmatrix}$ is the matrix of constants.

### Derivation Solving $AX=B$ with the inverse

**Aim.** Express $X$ in terms of $A^{-1}$ and $B$.

Assumptions.

- A is non-singular, so A^{-1} exists.

1. Start from the matrix equation. $AX=B$
2. Pre-multiply both sides by $A^{-1}$ (put $A^{-1}$ on the left of each side). The order matters, because matrix multiplication is not commutative. $A^{-1}AX=A^{-1}B$
3. Use $A^{-1}A=I$. $IX=A^{-1}B$
4. Use $IX=X$. $X=A^{-1}B\qquad\text{(ii)}$

Result

X=A^{-1}B

The values of the variables are the elements of the matrix $A^{-1}B$. To use this we first need $A^{-1}$, which exists only when $|A|\neq0$.

#### Example 1

Solve $5x+4y=14$, $3x+7y=13$ by the matrix inversion method.

1. The system is $AX=B$ with the matrices above. Find $|A|$. $|A|=\begin{vmatrix}5&4\\3&7\end{vmatrix}=35-12=23\neq0$
2. So $A^{-1}$ exists. Write the adjoint. $\operatorname{adj}A=\begin{bmatrix}7&-4\\-3&5\end{bmatrix}$
3. Find the inverse. $A^{-1}=\dfrac1{23}\begin{bmatrix}7&-4\\-3&5\end{bmatrix}$
4. Substitute in $X=A^{-1}B$. $X=\begin{bmatrix}x\\y\end{bmatrix}=\dfrac1{23}\begin{bmatrix}7&-4\\-3&5\end{bmatrix}\begin{bmatrix}14\\13\end{bmatrix}=\dfrac1{23}\begin{bmatrix}98-52\\-42+65\end{bmatrix}$
5. Simplify. $=\begin{bmatrix}\tfrac1{23}\times46\\\tfrac1{23}\times23\end{bmatrix}=\begin{bmatrix}2\\1\end{bmatrix}$
6. Compare the corresponding elements. Check in the equations: $5(2)+4(1)=14$ and $3(2)+7(1)=13$. $x=2,\quad y=1$

Solution set $=\{(2,1)\}$.

x=2,\;y=1

#### Example 2

Solve $3y=24-9x$, $2y+6x=10$ by the matrix inversion method, if possible.

1. Arrange the equations as $9x+3y=24$ and $6x+2y=10$ and write $AX=B$. $\begin{bmatrix}9&3\\6&2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}24\\10\end{bmatrix}$
2. Then $X=A^{-1}B$, provided $A^{-1}$ exists. Find $|A|$. $|A|=\begin{vmatrix}9&3\\6&2\end{vmatrix}=9\times2-6\times3=18-18=0$

$A$ is singular, so its inverse does not exist and the solution by this method is **not possible**.

> **Remember**
> If the matrix of coefficients is singular (
>
> |A|=0
>
> ), the matrix inversion method fails, because
>
> A^{-1}
>
> does not exist.
>

#### Worked example: solve by inversion and see the answer on a graph

Solve $x+2y=8$, $3x-y=3$ by the matrix inversion method. Then draw the two lines and show that the solution is their point of intersection.

1. Write the system as $AX=B$. $\begin{bmatrix}1&2\\3&-1\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}8\\3\end{bmatrix}$
2. Find $|A|$. It is not zero, so $A^{-1}$ exists. $|A|=\begin{vmatrix}1&2\\3&-1\end{vmatrix}=(1)(-1)-(2)(3)=-1-6=-7$
3. Adjoint: swap 1 and $-1$, change the signs of 2 and 3. Then the inverse. $\operatorname{adj}A=\begin{bmatrix}-1&-2\\-3&1\end{bmatrix},\qquad A^{-1}=\dfrac1{-7}\begin{bmatrix}-1&-2\\-3&1\end{bmatrix}$
4. Apply $X=A^{-1}B$. $X=\dfrac1{-7}\begin{bmatrix}-1&-2\\-3&1\end{bmatrix}\begin{bmatrix}8\\3\end{bmatrix}=\dfrac1{-7}\begin{bmatrix}-8-6\\-24+3\end{bmatrix}=\dfrac1{-7}\begin{bmatrix}-14\\-21\end{bmatrix}$
5. Divide each element by $-7$. $X=\begin{bmatrix}2\\3\end{bmatrix}\;\Longrightarrow\;x=2,\;y=3$
6. Check in both equations. $2+2(3)=8\;\checkmark\qquad 3(2)-3=3\;\checkmark$

Draw the lines. For $x+2y=8$: points $(0,4)$ and $(8,0)$. For $3x-y=3$: points $(0,-3)$ and $(2,3)$.

![Figure 3.6: the equations $x+2y=8$ and $3x-y=3$ are straight lines. They meet at $(2,3)$, the solution found by the matrix inversion method.](../../images-shared/chart/b4aabfd1249388ae.png) **The two lines meet at the solution**

*Figure 3.6: the equations $x+2y=8$ and $3x-y=3$ are straight lines. They meet at $(2,3)$, the solution found by the matrix inversion method.*

Every point on a line satisfies its equation. The only point on both lines is $(2,3)$, which agrees with the matrix solution.

x=2,\;y=3

> **Tip**
> When
>
> |A|=0
>
> the two lines have the same slope, so they are parallel (or the same line) and there is no single intersection point. This is why no unique solution can be found.
>

## 3.3 Cramer's rule · Often examined

### (b) Cramer's rule

This method is named after Gabriel Cramer (1704 to 1752). It uses determinants to solve a system of linear equations.

Consider $x+2y=6$, $4x-2y=4$, written as $AX=B$:

> \begin{bmatrix}1&2\\4&-2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}6\\4\end{bmatrix}
>

- **Cramer's rule** — For $AX=B$ with $D=|A|\neq0$, the solution is $x=\dfrac{D_x}{D}$ and $y=\dfrac{D_y}{D}$. Here $D_x$ is the determinant obtained from $D$ by replacing the column of $x$ (the first column of $A$) by the constants of $B$, and $D_y$ is obtained by replacing the column of $y$ (the second column of $A$) by the constants of $B$.


![Three determinants side by side. D has rows 1, 2 and 4, minus 2. Dx has first column replaced by 6 and 4, so rows 6, 2 and 4, minus 2. Dy has second column replaced by 6 and 4, so rows 1, 6 and 4, 4.](images/unit-3-matrices-and-determinants-fig06.svg)

*Figure 3.7: for x+2y=6 , 4x-2y=4 . D_x keeps the column of y from A and takes the column of constants from B (coloured). D_y keeps the column of x and takes the constants in place of the column of y (coloured).*


#### Example 1

Solve $x+2y=6$, $4x-2y=4$ by Cramer's rule.

1. Find $D=|A|$, the determinant of the coefficients. $D=\begin{vmatrix}1&2\\4&-2\end{vmatrix}=-2-8=-10\neq0$
2. Find $D_x$: replace the first column (the $x$ column) by the constants 6 and 4. $D_x=\begin{vmatrix}6&2\\4&-2\end{vmatrix}=-12-8=-20$
3. Find $D_y$: replace the second column (the $y$ column) by the constants. $D_y=\begin{vmatrix}1&6\\4&4\end{vmatrix}=4-24=-20$
4. Use the formulae. $x=\dfrac{D_x}{D}=\dfrac{-20}{-10}=2,\qquad y=\dfrac{D_y}{D}=\dfrac{-20}{-10}=2$
5. Check: $2+2(2)=6$ and $4(2)-2(2)=4$.

Solution set $=\{(2,2)\}$.

x=2,\;y=2

> **Remember**
> Cramer's rule needs
>
> D\neq0
>
> . If
>
> D=0
>
> the rule cannot be used (division by zero), just as the inverse does not exist in the matrix inversion method.
>

#### Worked example: a word problem with Cramer's rule

At a tuck shop, 4 samosas and 3 juice boxes cost Rs 270, while 2 samosas and 5 juice boxes cost Rs 310. Find the price of one samosa and of one juice box. Then find the cost of 6 samosas and 1 juice box.

1. Let $x$ be the price of a samosa and $y$ the price of a juice box (in rupees). Translate each purchase into an equation. $4x+3y=270,\qquad 2x+5y=310$
2. Write $AX=B$. $\begin{bmatrix}4&3\\2&5\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}270\\310\end{bmatrix}$
3. Find $D$. $D=\begin{vmatrix}4&3\\2&5\end{vmatrix}=20-6=14$
4. Find $D_x$ (constants replace the $x$ column). $D_x=\begin{vmatrix}270&3\\310&5\end{vmatrix}=1350-930=420$
5. Find $D_y$ (constants replace the $y$ column). $D_y=\begin{vmatrix}4&270\\2&310\end{vmatrix}=1240-540=700$
6. Apply Cramer's rule. $x=\dfrac{420}{14}=30,\qquad y=\dfrac{700}{14}=50$
7. Check in both equations. $4(30)+3(50)=120+150=270\;\checkmark\qquad 2(30)+5(50)=60+250=310\;\checkmark$
8. Cost of 6 samosas and 1 juice box. $6(30)+1(50)=180+50=230$

A samosa costs Rs 30, a juice box costs Rs 50, and 6 samosas with 1 juice box cost Rs 230.

x=\text{Rs }30,\;y=\text{Rs }50

> **In the exam**
> Exercise 3.3 Q7 asks for both methods: use inversion for part (a) and Cramer's rule for part (b), and say "not possible" when
>
> |A|=0
>
> . Q6 (b) asks for the value of
>
> k
>
> that makes the coefficient matrix singular: put
>
> |A|=0
>
> and solve for
>
> k
>
> .
>

## 3.4 Applications of matrices · Often examined

The most difficult part of solving a problem in algebra is almost always translating the problem situation into mathematical language. Once the equations are written, the rest is usually straightforward. Matrices help to solve problems that involve systems of equations and often simplify the process.

#### Example 1

Anas bought 3 cream puffs and 5 pringle packs paying Rs 650. Abid bought 4 cream puffs and 2 pringle packs paying Rs 400. Find the cost of each item. (Either matrix inversion or Cramer's rule can be used.)

1. Let $x$ be the cost of a cream puff and $y$ the cost of a pringle pack. Write an equation for each person's shopping. $3x+5y=650,\qquad 4x+2y=400$
2. Matrix equation $AX=B$. $\begin{bmatrix}3&5\\4&2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}650\\400\end{bmatrix}$
3. Cramer's rule: find $D$, $D_x$, $D_y$. $D=\begin{vmatrix}3&5\\4&2\end{vmatrix}=6-20=-14,\quad D_x=\begin{vmatrix}650&5\\400&2\end{vmatrix}=1300-2000=-700,\quad D_y=\begin{vmatrix}3&650\\4&400\end{vmatrix}=1200-2600=-1400$
4. Apply $x=D_x/D$, $y=D_y/D$. $x=\dfrac{-700}{-14}=50,\qquad y=\dfrac{-1400}{-14}=100$
5. Check: $3(50)+5(100)=650$ and $4(50)+2(100)=400$.

Each cream puff costs Rs 50 and each pringle pack costs Rs 100.

x=\text{Rs }50,\;y=\text{Rs }100

#### Example 2

Naveed, a chemist, needs several batches of 200 ml of a cleaning solution at 48% concentration. He has only 60% and 40% acid solutions. How much of each should he mix to make 200 ml of the 48% solution?

1. Let $x$ ml be the amount of the 60% solution and $y$ ml the amount of the 40% solution. The two amounts must make 200 ml. $x+y=200$
2. The acid in the parts must equal the acid in the mixture: 60% of $x$ plus 40% of $y$ equals 48% of $(x+y)$. $0.60x+0.40y=0.48(x+y)$
3. Multiply by 100 to remove the decimals, then move every term to the left: $60x+40y=48x+48y$. $12x-8y=0$
4. Write the system as a matrix equation $AX=B$. $\begin{bmatrix}1&1\\12&-8\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}200\\0\end{bmatrix}$
5. Find $A^{-1}$: $|A|=-8-12=-20$ and the adjoint swaps 1 and $-8$ and changes the signs of 1 and 12. $\operatorname{adj}A=\begin{bmatrix}-8&-1\\-12&1\end{bmatrix},\qquad A^{-1}=\dfrac1{-20}\begin{bmatrix}-8&-1\\-12&1\end{bmatrix}$
6. Apply $X=A^{-1}B$. $X=\dfrac1{-20}\begin{bmatrix}-8&-1\\-12&1\end{bmatrix}\begin{bmatrix}200\\0\end{bmatrix}=\dfrac1{-20}\begin{bmatrix}-1600\\-2400\end{bmatrix}=\begin{bmatrix}80\\120\end{bmatrix}$
7. Check: $80+120=200$ and $12(80)-8(120)=960-960=0$.

Naveed mixes 80 ml of the 60% solution with 120 ml of the 40% solution.

x=80\text{ ml},\;y=120\text{ ml}

> **Tip**
> To solve a word problem with matrices: (1) name the unknowns, (2) write one equation for each statement in the problem, (3) write
>
> AX=B
>
> , (4) solve by the inverse or Cramer's rule, (5) check in the original words of the problem and give the answer with its unit.
>

> **I have learnt**
> Summary of the unit. A matrix is a rectangular arrangement of numbers; its order is rows by columns. Matrices of the same order are added and subtracted element by element, and a scalar multiplies every element.
>
> AB
>
> exists when columns of
>
> A
>
> equal rows of
>
> B
>
> , and
>
> AB\neq BA
>
> in general. For
>
> A=\begin{bmatrix}a&b\\c&d\end{bmatrix}
>
> :
>
> |A|=ad-bc
>
> ,
>
> \operatorname{adj}A=\begin{bmatrix}d&-b\\-c&a\end{bmatrix}
>
> and
>
> A^{-1}=\dfrac1{|A|}\operatorname{adj}A
>
> when
>
> |A|\neq0
>
> . A system
>
> AX=B
>
> is solved by
>
> X=A^{-1}B
>
> or by Cramer's rule
>
> x=D_x/D
>
> ,
>
> y=D_y/D
>
> .
>

> **In the exam**
> Exercise 3.4 has word problems (angles of a right triangle, quiz marks, prices, ages, trips, alloy and protein mixtures, perimeter). Each becomes two equations in two unknowns: translate carefully, solve by the method named in the question, and check.
>

## Formula sheet

**Order of a matrix**

$$ m\times n $$
A matrix with $m$ rows and $n$ columns has order $m$-by-$n$ (rows first).

**Order of a product**

$$ A_{m\times n}\,B_{n\times p}=(AB)_{m\times p} $$
$AB$ exists only when the columns of $A$ equal the rows of $B$.

**Transpose**

$$ A^{t}\;(n\times m)\ \text{from}\ A\;(m\times n),\qquad (A^{t})^{t}=A $$
Rows of $A$ become columns of $A^{t}$.

**Symmetric and skew-symmetric**

$$ A=A^{t}\ \text{(symmetric)},\qquad A=-A^{t}\ \text{(skew-symmetric)} $$
$A$ is a square matrix.

**Additive inverse**

$$ A+(-A)=O $$
$O$ is the null matrix of the same order as $A$.

**Properties of addition**

$$ A+B=B+A,\qquad (A+B)+C=A+(B+C) $$
$A$, $B$, $C$ of the same order.

**Properties of multiplication**

$$ (AB)C=A(BC),\quad A(B\pm C)=AB\pm AC,\quad (A\pm B)C=AC\pm BC,\quad AI=IA=A $$
The products must be possible; in general $AB\neq BA$.

**Determinant of order 2**

$$ |A|=\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc $$
$A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$; $|A|=0$ means singular, $|A|\neq0$ non-singular.

**Adjoint of order 2**

$$ \operatorname{adj}A=\begin{bmatrix}d&-b\\-c&a\end{bmatrix} $$
Swap the primary diagonal elements, change the signs of the secondary diagonal elements.

**Inverse of order 2**

$$ A^{-1}=\dfrac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}=\dfrac{1}{|A|}\operatorname{adj}A $$
Exists only if $|A|\neq0$; $AA^{-1}=A^{-1}A=I$.

**Determinant of a product**

$$ |AB|=|A|\,|B| $$
$A$, $B$ square matrices of the same order.

**Inverse of a product**

$$ (AB)^{-1}=B^{-1}A^{-1} $$
$A$, $B$ non-singular.

**Matrix form of equations**

$$ AX=B,\quad A=\begin{bmatrix}a&b\\c&d\end{bmatrix},\;X=\begin{bmatrix}x\\y\end{bmatrix},\;B=\begin{bmatrix}p\\q\end{bmatrix} $$
For $ax+by=p$, $cx+dy=q$.

**Matrix inversion method**

$$ X=A^{-1}B $$
Needs $|A|\neq0$.

**Cramer's rule**

$$ x=\dfrac{D_x}{D},\qquad y=\dfrac{D_y}{D} $$
$D=|A|\neq0$; $D_x$ ($D_y$) is $D$ with the $x$ ($y$) column replaced by the constants.

## Key terms

- **Matrix** — A rectangular arrangement of numbers in rows and columns, written inside square brackets.
- **Element (entry)** — One of the numbers in a matrix.
- **Row, column** — A row is a horizontal line of elements; a column is a vertical line of elements.
- **Order** — The size of a matrix, $m$-by-$n$ for $m$ rows and $n$ columns.
- **Equal matrices** — Matrices of the same order whose corresponding elements are equal.
- **Row matrix, column matrix** — A matrix with only one row, or only one column.
- **Rectangular matrix, square matrix** — A matrix with unequal numbers of rows and columns; a matrix with equal numbers of rows and columns.
- **Null (zero) matrix** — A matrix of any order whose elements are all zero; the additive identity.
- **Diagonal matrix** — A square matrix whose elements off the primary diagonal are all zero.
- **Scalar matrix** — A diagonal matrix whose primary diagonal elements are equal and non-zero.
- **Unit (identity) matrix** — A scalar matrix with every primary diagonal element equal to 1; the multiplicative identity $I$.
- **Transpose** — The matrix $A^{t}$ obtained by changing the rows of $A$ into columns.
- **Symmetric, skew-symmetric matrix** — A square matrix with $A=A^{t}$; a square matrix with $A=-A^{t}$.
- **Scalar multiplication** — Multiplying every element of a matrix by a constant.
- **Conformable matrices** — Matrices of the same order are conformable for addition; $A$ and $B$ are conformable for $AB$ when columns of $A$ equal rows of $B$.
- **Additive inverse** — The matrix $-A$ with $A+(-A)=O$.
- **Determinant** — The number $ad-bc$ associated with a 2-by-2 square matrix $\begin{bmatrix}a&b\\c&d\end{bmatrix}$.
- **Singular, non-singular matrix** — A square matrix with $|A|=0$; a square matrix with $|A|\neq0$.
- **Adjoint** — The matrix $\operatorname{adj}A$ got by swapping the primary diagonal elements and changing the signs of the secondary diagonal elements.
- **Multiplicative inverse** — The matrix $A^{-1}$ with $AA^{-1}=A^{-1}A=I$; it exists only for a non-singular matrix.
- **Matrix inversion method** — Solving $AX=B$ by $X=A^{-1}B$.
- **Cramer's rule** — Solving two linear equations by $x=D_x/D$, $y=D_y/D$ using determinants.

## Exercise 3.1p. 60

Read the order of a matrix as rows-by-columns, decide when two matrices are equal (same order and same corresponding elements), name the type of a matrix, and test for symmetric ($A=A^t$) and skew symmetric ($A=-A^t$) matrices.

### Q1

Write the number of rows, columns and order of the given matrices.

**Solution**

**(a) $\begin{bmatrix}1+2&4+5\end{bmatrix}$**

1. Simplify the entries first (not needed for the order, but it shows the matrix clearly). $\begin{bmatrix}1+2&4+5\end{bmatrix}=\begin{bmatrix}3&9\end{bmatrix}$
2. Count the horizontal lines (rows) and vertical lines (columns). Order is rows-by-columns. $\text{rows}=1,\ \text{columns}=2$

\text{1 row, 2 columns, order }1\text{-by-}2

**(b) $\begin{bmatrix}a+s&0\\0&d+s\end{bmatrix}$**

1. Each entry, even a sum such as $a+s$, is one element. There are two lines of entries and two entries in each line. $\text{rows}=2,\ \text{columns}=2$

\text{2 rows, 2 columns, order }2\text{-by-}2

**(c) $\begin{bmatrix}\frac57\end{bmatrix}$**

1. The fraction $\frac57$ is a single number, so the matrix has one entry. $\text{rows}=1,\ \text{columns}=1$

\text{1 row, 1 column, order }1\text{-by-}1

**(d) $\begin{bmatrix}4+2\times1+5\end{bmatrix}$**

1. Only one expression stands inside the brackets. It simplifies to $4+2+5=11$, so the matrix is $[11]$. $\text{rows}=1,\ \text{columns}=1$

\text{1 row, 1 column, order }1\text{-by-}1

**Book answer.** (a) 1, 2, 1-by-2 (b) 2, 2, 2-by-2 (c) 1, 1, 1-by-1 (d) 1, 1, 1-by-1

### Q2

Check whether the following pairs of matrices are equal or not.

**Solution**

**(a) $\begin{bmatrix}1&0\\0&1\end{bmatrix},\ \begin{bmatrix}\sqrt{25}-\sqrt{25}&\frac{\sqrt{25}}{5}\\\frac{\sqrt{16}}{4}&\sqrt{16-16}\end{bmatrix}$**

1. Simplify every entry of the second matrix. $\sqrt{25}-\sqrt{25}=5-5=0,\ \ \dfrac{\sqrt{25}}{5}=\dfrac55=1,\ \ \dfrac{\sqrt{16}}{4}=\dfrac44=1,\ \ \sqrt{16-16}=\sqrt0=0$
2. So the second matrix is the following. Both matrices are 2-by-2, but the corresponding elements differ (1 and 0 in the first place). $\begin{bmatrix}0&1\\1&0\end{bmatrix}\neq\begin{bmatrix}1&0\\0&1\end{bmatrix}$

\text{not equal}

**(b) $[1\ \ 2\ \ 3],\ [1+2+3]$**

1. The first matrix has 3 elements in one row, so its order is 1-by-3. The second has a single element $1+2+3=6$, so its order is 1-by-1.
2. The orders are different, so the matrices cannot be equal.

\text{not equal}

**(c) $\begin{bmatrix}\frac12\end{bmatrix},\ \begin{bmatrix}1\\2\end{bmatrix}$**

1. The first matrix has one element, so its order is 1-by-1. The second has two rows and one column, so its order is 2-by-1.
2. The orders are different, so the matrices are not equal.

\text{not equal}

**(d) $\begin{bmatrix}1+0&0+0\\0\times0&1-0\end{bmatrix},\ \begin{bmatrix}\frac{5\times5}{25}&\frac{3\times0}{7}\\2-17+15&17\times\frac1{17}\end{bmatrix}$**

1. Simplify the first matrix. $\begin{bmatrix}1&0\\0&1\end{bmatrix}$
2. Simplify the second matrix: $\frac{25}{25}=1$, $\frac{0}{7}=0$, $2-17+15=0$, $17\times\frac1{17}=1$. $\begin{bmatrix}1&0\\0&1\end{bmatrix}$
3. Both are of order 2-by-2 and all corresponding elements are the same, so they are equal.

\text{equal}

**Book answer.** (a) not equal (b) not equal (c) not equal (d) equal

### Q3

Hyder, Hassan and Ahmed scored 7 points, 11 points and 10 points respectively in a mathematical quiz. Display the data in a row matrix (R) and a column matrix (C).

**Solution**

1. A row matrix writes the three scores side by side in one row, in the order Hyder, Hassan, Ahmed. $R=\begin{bmatrix}7&11&10\end{bmatrix}\quad(\text{order }1\text{-by-}3)$
2. A column matrix writes the same scores one below the other in one column. $C=\begin{bmatrix}7\\11\\10\end{bmatrix}\quad(\text{order }3\text{-by-}1)$

R=\begin{bmatrix}7&11&10\end{bmatrix},\ C=\begin{bmatrix}7\\11\\10\end{bmatrix}

**Book answer.** R = [7 11 10], C = column (7, 11, 10)

### Q4

Write the most appropriate type of the following matrices.

**Solution**

**(a) $\begin{bmatrix}5&0\\0&5\end{bmatrix}$**

1. It is square, the off-diagonal elements are 0, and both diagonal elements are equal and non-zero (5 and 5).

\text{scalar matrix}

**(b) $\begin{bmatrix}0&0\\0&3+0\end{bmatrix}$**

1. Simplify: $3+0=3$, so the matrix is $\begin{bmatrix}0&0\\0&3\end{bmatrix}$. It is square and every element off the main diagonal is zero.
2. The diagonal elements 0 and 3 are not equal, so it is not a scalar matrix. It is not a null matrix either, because 3 is not zero. The most appropriate name is diagonal matrix.

\text{diagonal matrix}

**(c) $\begin{bmatrix}\frac{15\times3}{9\times5}\end{bmatrix}$**

1. Simplify the single entry. $\dfrac{15\times3}{9\times5}=\dfrac{45}{45}=1$
2. The matrix is $[1]$. It is a scalar matrix whose diagonal element is 1, so it is the unit matrix $I_1$.

\text{unit matrix}

**(d) $\begin{bmatrix}\frac{\sqrt{625}}{25}&17+15-32\\18-19+1&\frac{3}{\sqrt9}\end{bmatrix}$**

1. Simplify each entry. $\dfrac{\sqrt{625}}{25}=\dfrac{25}{25}=1,\ \ 17+15-32=0,\ \ 18-19+1=0,\ \ \dfrac{3}{\sqrt9}=\dfrac33=1$
2. The matrix is $I_2$: diagonal elements 1 and 1, all others 0. $\begin{bmatrix}1&0\\0&1\end{bmatrix}$

\text{unit matrix}

**(e) $\begin{bmatrix}6+2&0\\-3+3&8\end{bmatrix}$**

1. Simplify: $6+2=8$ and $-3+3=0$. $\begin{bmatrix}8&0\\0&8\end{bmatrix}$
2. The off-diagonal elements are 0 and both diagonal elements are equal to 8 (not 1), so it is a scalar matrix.

\text{scalar matrix}

**Book answer.** (a) scalar (b) square (c) unit (d) unit (e) scalar

**Note.** For (b) the book key says "square matrix". That is true, but the matrix is also diagonal, which is the more specific (most appropriate) type, so the answer here is diagonal.

### Q5

Check for symmetric and skew symmetric matrices from the following.

**Solution**

> **Remember**
> A square matrix
>
> A
>
> is symmetric if
>
> A=A^t
>
> and skew symmetric if
>
> A=-A^t
>
> . A skew symmetric matrix always has zeros on its main diagonal.
>

**(a) $\begin{bmatrix}5&2&3\\2&9&6\\3&6&3\end{bmatrix}$**

1. Write the transpose: rows become columns. $A^t=\begin{bmatrix}5&2&3\\2&9&6\\3&6&3\end{bmatrix}$
2. $A^t=A$ (the first row of $A$ equals its first column, and so on), so $A$ is symmetric.

\text{symmetric}

**(b) $\begin{bmatrix}0&9\\-9&0\end{bmatrix}$**

1. Find the transpose. $B^t=\begin{bmatrix}0&-9\\9&0\end{bmatrix}$
2. Compare with $-B$: change the sign of every element of $B$. $-B=\begin{bmatrix}0&-9\\9&0\end{bmatrix}=B^t$
3. $B\neq B^t$ but $B^t=-B$, i.e. $B=-B^t$, so $B$ is skew symmetric.

\text{skew symmetric}

**(c) $\begin{bmatrix}0&-2&-4\\2&0&-2\\4&2&0\end{bmatrix}$**

1. Find the transpose. $C^t=\begin{bmatrix}0&2&4\\-2&0&2\\-4&-2&0\end{bmatrix}$
2. Change the sign of every element of $C^t$. $-C^t=\begin{bmatrix}0&-2&-4\\2&0&-2\\4&2&0\end{bmatrix}=C$
3. $C=-C^t$, so $C$ is skew symmetric.

\text{skew symmetric}

**(d) $\begin{bmatrix}0&-7\\7&0\end{bmatrix}$**

1. Find the transpose. $D^t=\begin{bmatrix}0&7\\-7&0\end{bmatrix}$
2. Compare: $-D^t=\begin{bmatrix}0&-7\\7&0\end{bmatrix}=D$. So $D=-D^t$ and $D\neq D^t$.
3. $D$ is skew symmetric.

\text{skew symmetric}

**(e) $\begin{bmatrix}0&-5\\-5&0\end{bmatrix}$**

1. Find the transpose. $E^t=\begin{bmatrix}0&-5\\-5&0\end{bmatrix}$
2. $E^t=E$, so $E$ is symmetric. It is not skew symmetric, because $-E^t=\begin{bmatrix}0&5\\5&0\end{bmatrix}\neq E$.

\text{symmetric}

**Book answer.** (a) symmetric (b) skew symmetric (c) skew symmetric (d) skew symmetric (e) symmetric

### Q6

Write a symmetric and a skew symmetric matrix of order 3.

**Solution**

Any answer that satisfies the definition is correct. Choose entries so that the pattern about the main diagonal is right.

1. Symmetric: $a_{ij}=a_{ji}$, so the entry in row $i$, column $j$ equals the entry in row $j$, column $i$. Pick the three diagonal entries freely, then copy the entries above the diagonal below it. $S=\begin{bmatrix}1&2&3\\2&4&5\\3&5&6\end{bmatrix}$
2. Check: $S^t=S$ because every row of $S$ equals the column of the same number. $S^t=\begin{bmatrix}1&2&3\\2&4&5\\3&5&6\end{bmatrix}=S$
3. Skew symmetric: $a_{ji}=-a_{ij}$ and the diagonal entries must be 0 (since $a_{ii}=-a_{ii}$). Choose the entries above the diagonal and put their negatives below it. $K=\begin{bmatrix}0&2&-3\\-2&0&4\\3&-4&0\end{bmatrix}$
4. Check: change the signs of every element of $K^t$ and get $K$ back. $K^t=\begin{bmatrix}0&-2&3\\2&0&-4\\-3&4&0\end{bmatrix},\quad -K^t=\begin{bmatrix}0&2&-3\\-2&0&4\\3&-4&0\end{bmatrix}=K$

S=\begin{bmatrix}1&2&3\\2&4&5\\3&5&6\end{bmatrix},\ K=\begin{bmatrix}0&2&-3\\-2&0&4\\3&-4&0\end{bmatrix}

## Exercise 3.2p. 66–67

Matrix equality, addition, subtraction, scalar multiplication, transpose and the product of matrices. Add or subtract only matrices of the same order; multiply a row of the first matrix by a column of the second; remember that $AB\neq BA$ in general.

### Q1

Find $x, y, z$, from the followings, if possible. Mention the reason if not possible.

**Solution**

**(a) $[x\ \ 9]=[2\ \ y]$**

1. Both matrices are 1-by-2. Equal matrices have equal corresponding elements. $x=2,\quad 9=y$

x=2,\ y=9

**(b) $\begin{bmatrix}6&3\\4&x\end{bmatrix}=\begin{bmatrix}7&3\\4&0\end{bmatrix}$**

1. The orders are equal (2-by-2), so compare the corresponding elements. The elements in the first row, first column are $6$ and $7$. $6\neq7$
2. Two matrices are equal only if all corresponding elements are equal. Since $6\neq7$, no value of $x$ can make them equal.

\text{impossible: corresponding elements are not equal}

**(c) $\begin{bmatrix}5x\\2y\end{bmatrix}=[-10\ \ 20]$**

1. The left side is a column matrix of order 2-by-1 and the right side is a row matrix of order 1-by-2.
2. The orders are different, so the matrices cannot be equal and $x,y$ cannot be found.

\text{impossible: the orders are not equal}

**(d) $-\begin{bmatrix}2x&3y\\4z&10\end{bmatrix}=\begin{bmatrix}8&6\\32&-10\end{bmatrix}$**

1. Multiply the left matrix by $-1$ (change every sign). $\begin{bmatrix}-2x&-3y\\-4z&-10\end{bmatrix}=\begin{bmatrix}8&6\\32&-10\end{bmatrix}$
2. Equate corresponding elements. $-2x=8,\quad -3y=6,\quad -4z=32,\quad -10=-10$
3. Solve each. $x=-4,\quad y=-2,\quad z=-8$

x=-4,\ y=-2,\ z=-8

**(e) $\begin{bmatrix}x&-2y\\6&x+y\end{bmatrix}=\begin{bmatrix}3&-6\\6&z\end{bmatrix}$**

1. Equate corresponding elements. $x=3,\quad -2y=-6,\quad 6=6,\quad x+y=z$
2. From $-2y=-6$ we get $y=3$. Then $z=x+y$. $y=3,\quad z=3+3=6$

x=3,\ y=3,\ z=6

**(f) $\begin{bmatrix}5\\6\\7\end{bmatrix}=\begin{bmatrix}5&0\\x&0\\7&0\end{bmatrix}$**

1. The left matrix is 3-by-1 and the right matrix is 3-by-2.
2. The orders are different, so the matrices are not equal.

\text{impossible: the orders are not equal}

**(g) $\begin{bmatrix}x+y\\x-y\end{bmatrix}=\begin{bmatrix}11\\1\end{bmatrix}$**

1. Equate corresponding elements to get two equations. $x+y=11,\quad x-y=1$
2. Add the two equations to eliminate $y$. $2x=12\Rightarrow x=6$
3. Substitute in $x+y=11$. $6+y=11\Rightarrow y=5$

x=6,\ y=5

**(h) $\begin{bmatrix}5&10\\15&x\end{bmatrix}+\begin{bmatrix}5&y\\15&5\end{bmatrix}=\begin{bmatrix}z&15\\30&7\end{bmatrix}$**

1. Add the two matrices on the left, element by element. $\begin{bmatrix}5+5&10+y\\15+15&x+5\end{bmatrix}=\begin{bmatrix}z&15\\30&7\end{bmatrix}$
2. Equate corresponding elements. $10=z,\quad 10+y=15,\quad 30=30,\quad x+5=7$
3. Solve. $z=10,\quad y=5,\quad x=2$

x=2,\ y=5,\ z=10

**(i) $5\begin{bmatrix}x\\3y\end{bmatrix}-\begin{bmatrix}36\\26\end{bmatrix}=2\begin{bmatrix}-2x\\y\end{bmatrix}$**

1. Multiply by the scalars. $\begin{bmatrix}5x\\15y\end{bmatrix}-\begin{bmatrix}36\\26\end{bmatrix}=\begin{bmatrix}-4x\\2y\end{bmatrix}$
2. Subtract on the left and equate corresponding elements. $5x-36=-4x,\quad 15y-26=2y$
3. Collect the terms in each equation. $9x=36\Rightarrow x=4,\quad 13y=26\Rightarrow y=2$

x=4,\ y=2

**(j) $\begin{bmatrix}x&y&z\\-2&-4&5\end{bmatrix}+2\times\begin{bmatrix}5&3&2\\1&6&3\end{bmatrix}=\begin{bmatrix}0&0&0\\0&8&11\end{bmatrix}$**

1. Multiply the second matrix by 2. $2\times\begin{bmatrix}5&3&2\\1&6&3\end{bmatrix}=\begin{bmatrix}10&6&4\\2&12&6\end{bmatrix}$
2. Add and equate corresponding elements. $x+10=0,\quad y+6=0,\quad z+4=0$
3. The second row, $-2+2=0$, $-4+12=8$, $5+6=11$, agrees with the right side. Solve the first row. $x=-10,\quad y=-6,\quad z=-4$

x=-10,\ y=-6,\ z=-4

**Book answer.** (a) x = 2, y = 9 (b) impossible, corresponding elements are not equal (c) impossible; orders are not equal (d) x = -4, y = -2, z = -8 (e) x = 3, y = 3, z = 6 (f) impossible; orders are not equal (g) x = 6, y = 5 (h) x = 2, y = 5, z = 10 (i) x = 4, y = 2 (j) x = -10, y = -6, z = -4

### Q2

Find the additive inverses of the following.

**Solution**

The additive inverse of a matrix $A$ is $-A$: it has the same order and every element has its sign changed, so that $A+(-A)=O$.

1. Change the sign of every element of $R$. $R=\begin{bmatrix}5&0&3\\7&-9&-1\\-8&5&6\end{bmatrix}\Rightarrow -R=\begin{bmatrix}-5&0&-3\\-7&9&1\\8&-5&-6\end{bmatrix}$
2. Change the sign of every element of $S$. $S=\begin{bmatrix}-5&2\\3&-6\\-9&4\end{bmatrix}\Rightarrow -S=\begin{bmatrix}5&-2\\-3&6\\9&-4\end{bmatrix}$
3. Change the sign of every element of $T$. $T=[5\ \ -6\ \ 1]\Rightarrow -T=[-5\ \ 6\ \ -1]$
4. Check for $T$: the sum is the null matrix of the same order. $T+(-T)=[0\ \ 0\ \ 0]$

-R=\begin{bmatrix}-5&0&-3\\-7&9&1\\8&-5&-6\end{bmatrix},\ -S=\begin{bmatrix}5&-2\\-3&6\\9&-4\end{bmatrix},\ -T=[-5\ \ 6\ \ -1]

**Book answer.** -R, -S, -T as above

### Q3

If $A=\begin{bmatrix}5&3\\-2&6\end{bmatrix},\ B=\begin{bmatrix}10&8\\-8&6\end{bmatrix},\ C=\begin{bmatrix}15&6\\0&-12\end{bmatrix}$, then find (i) $2A+\frac12B-\frac13C$ (ii) $A-\frac12B$.

**Solution**

**(i) $2A+\frac12B-\frac13C$**

1. Multiply each matrix by its scalar (every element is multiplied). $2A=\begin{bmatrix}10&6\\-4&12\end{bmatrix},\ \tfrac12B=\begin{bmatrix}5&4\\-4&3\end{bmatrix},\ \tfrac13C=\begin{bmatrix}5&2\\0&-4\end{bmatrix}$
2. Add and subtract the matrices element by element. $2A+\tfrac12B-\tfrac13C=\begin{bmatrix}10+5-5&6+4-2\\-4+(-4)-0&12+3-(-4)\end{bmatrix}$
3. Simplify. $\begin{bmatrix}10&8\\-8&19\end{bmatrix}$

\begin{bmatrix}10&8\\-8&19\end{bmatrix}

**(ii) $A-\frac12B$**

1. Find $\frac12B$. $\tfrac12B=\begin{bmatrix}5&4\\-4&3\end{bmatrix}$
2. Subtract from $A$ element by element. $A-\tfrac12B=\begin{bmatrix}5-5&3-4\\-2-(-4)&6-3\end{bmatrix}$
3. Simplify. $\begin{bmatrix}0&-1\\2&3\end{bmatrix}$

\begin{bmatrix}0&-1\\2&3\end{bmatrix}

**Book answer.** (i) [[20, 12],[-8, 11]] (ii) [[0, -1],[2, 3]]

**Note.** Part (i): working the question as printed gives $\begin{bmatrix}10&8\\-8&19\end{bmatrix}$. The book key $\begin{bmatrix}20&12\\-8&11\end{bmatrix}$ is what you get from $2A+\frac12B+\frac13C$, so the key seems to have used a plus sign for the last term. Check: $2A+\frac12B+\frac13C=\begin{bmatrix}10+5+5&6+4+2\\-4-4+0&12+3-4\end{bmatrix}=\begin{bmatrix}20&12\\-8&11\end{bmatrix}$. Part (ii) agrees with the key.

### Q4

If $A=\begin{bmatrix}1&2\\3&-3\end{bmatrix},\ B=\begin{bmatrix}1&-2\\3&3\end{bmatrix},\ C=\begin{bmatrix}2&0\\6&0\end{bmatrix},\ D=\begin{bmatrix}2\\6\end{bmatrix},\ E=\begin{bmatrix}2&2\\6&6\end{bmatrix}$. Then check whether: (i) $A+B=C$ (ii) $C+D=E$ (iii) $D+D=E$ (iv) $E-D=C$

**Solution**

**(i) $A+B=C$**

1. Both $A$ and $B$ are 2-by-2, so the sum exists. Add corresponding elements. $A+B=\begin{bmatrix}1+1&2+(-2)\\3+3&-3+3\end{bmatrix}=\begin{bmatrix}2&0\\6&0\end{bmatrix}$
2. This is exactly $C$.

\text{yes}

**(ii) $C+D=E$**

1. $C$ is 2-by-2 but $D$ is 2-by-1. Matrices of different orders cannot be added, so $C+D$ is not defined and cannot equal $E$.

\text{no}

**(iii) $D+D=E$**

1. Adding $D$ to itself doubles each element. $D+D=\begin{bmatrix}4\\12\end{bmatrix}\quad(\text{order }2\text{-by-}1)$
2. $E$ is of order 2-by-2, so the two matrices are not equal.

\text{no}

**(iv) $E-D=C$**

1. $E$ is 2-by-2 and $D$ is 2-by-1: the orders differ, so $E-D$ is not defined.

\text{no}

**Book answer.** (i) yes (ii) no (iii) no (iv) no

### Q5

Taking matrices $A$ and $B$ from Q.3, verify commutative property of matrix addition.

**Solution**

We verify $A+B=B+A$ with $A=\begin{bmatrix}5&3\\-2&6\end{bmatrix}$ and $B=\begin{bmatrix}10&8\\-8&6\end{bmatrix}$.

1. L.H.S.: add $A$ and $B$. $A+B=\begin{bmatrix}5+10&3+8\\-2+(-8)&6+6\end{bmatrix}=\begin{bmatrix}15&11\\-10&12\end{bmatrix}$
2. R.H.S.: add $B$ and $A$. $B+A=\begin{bmatrix}10+5&8+3\\-8+(-2)&6+6\end{bmatrix}=\begin{bmatrix}15&11\\-10&12\end{bmatrix}$
3. L.H.S. = R.H.S., so $A+B=B+A$: the commutative property of matrix addition is verified.

### Q6

Taking matrices $A$, $B$ and $C$ from Q. 3, verify associative property of matrix addition.

**Solution**

We verify $(A+B)+C=A+(B+C)$.

1. L.H.S.: first $A+B$ (from Q.5), then add $C$. $(A+B)+C=\begin{bmatrix}15&11\\-10&12\end{bmatrix}+\begin{bmatrix}15&6\\0&-12\end{bmatrix}=\begin{bmatrix}15+15&11+6\\-10+0&12+(-12)\end{bmatrix}=\begin{bmatrix}30&17\\-10&0\end{bmatrix}$
2. R.H.S.: first $B+C$, then add $A$. $B+C=\begin{bmatrix}10+15&8+6\\-8+0&6+(-12)\end{bmatrix}=\begin{bmatrix}25&14\\-8&-6\end{bmatrix}$
3. Now add $A$. $A+(B+C)=\begin{bmatrix}5&3\\-2&6\end{bmatrix}+\begin{bmatrix}25&14\\-8&-6\end{bmatrix}=\begin{bmatrix}5+25&3+14\\-2+(-8)&6+(-6)\end{bmatrix}=\begin{bmatrix}30&17\\-10&0\end{bmatrix}$
4. L.H.S. = R.H.S., so the associative property of matrix addition is verified.

### Q7

Taking matrices $A$ and $B$ from Q. 4, verify that $A^t+B^t=(A+B)^t$.

**Solution**

Here $A=\begin{bmatrix}1&2\\3&-3\end{bmatrix}$ and $B=\begin{bmatrix}1&-2\\3&3\end{bmatrix}$.

1. L.H.S.: write the transposes (rows become columns) and add them. $A^t=\begin{bmatrix}1&3\\2&-3\end{bmatrix},\ B^t=\begin{bmatrix}1&3\\-2&3\end{bmatrix},\ A^t+B^t=\begin{bmatrix}2&6\\0&0\end{bmatrix}$
2. R.H.S.: add $A$ and $B$ first, then transpose. $A+B=\begin{bmatrix}2&0\\6&0\end{bmatrix}\Rightarrow (A+B)^t=\begin{bmatrix}2&6\\0&0\end{bmatrix}$
3. Both sides are $\begin{bmatrix}2&6\\0&0\end{bmatrix}$, so $A^t+B^t=(A+B)^t$ is verified.

### Q8

Find the matrix 'Z' from these equations.

**Solution**

**(i) $4\begin{bmatrix}5\\10\end{bmatrix}-5Z=\sqrt5\begin{bmatrix}\sqrt{45}\\\sqrt5\end{bmatrix}$**

1. Multiply the scalars into the matrices. Note $\sqrt5\times\sqrt{45}=\sqrt{225}=15$ and $\sqrt5\times\sqrt5=5$. $\begin{bmatrix}20\\40\end{bmatrix}-5Z=\begin{bmatrix}15\\5\end{bmatrix}$
2. Isolate $5Z$: subtract the right side from $\begin{bmatrix}20\\40\end{bmatrix}$ and move. $5Z=\begin{bmatrix}20\\40\end{bmatrix}-\begin{bmatrix}15\\5\end{bmatrix}=\begin{bmatrix}5\\35\end{bmatrix}$
3. Divide every element by 5. $Z=\begin{bmatrix}1\\7\end{bmatrix}$

Z=\begin{bmatrix}1\\7\end{bmatrix}

**(ii) $Z+\begin{bmatrix}5\\-7\end{bmatrix}=3Z-\begin{bmatrix}5\\3\end{bmatrix}$**

1. Collect the $Z$ terms on one side and the numerical matrices on the other. $\begin{bmatrix}5\\-7\end{bmatrix}+\begin{bmatrix}5\\3\end{bmatrix}=3Z-Z=2Z$
2. Add the two column matrices. $2Z=\begin{bmatrix}10\\-4\end{bmatrix}$
3. Divide every element by 2. $Z=\begin{bmatrix}5\\-2\end{bmatrix}$
4. Check: $Z+\begin{bmatrix}5\\-7\end{bmatrix}=\begin{bmatrix}10\\-9\end{bmatrix}$ and $3Z-\begin{bmatrix}5\\3\end{bmatrix}=\begin{bmatrix}15-5\\-6-3\end{bmatrix}=\begin{bmatrix}10\\-9\end{bmatrix}$.

Z=\begin{bmatrix}5\\-2\end{bmatrix}

**Book answer.** (i) Z = [1; 7] (ii) Z = [5; -2]

### Q9(a)

Mention the order of the indicated products where possible.

**Solution**

Rule: $A\,B$ exists only when the number of columns of $A$ equals the number of rows of $B$; then $AB$ has (rows of $A$)-by-(columns of $B$).

**(i) $\begin{bmatrix}1&0\\0&1\end{bmatrix}\times\begin{bmatrix}5&3\end{bmatrix}$**

1. First matrix is 2-by-2, second is 1-by-2. Columns of the first (2) differ from rows of the second (1), so the product is not possible.

\text{impossible}

**(ii) $\begin{bmatrix}5&3\end{bmatrix}\times\begin{bmatrix}1&0\\1&0\end{bmatrix}$**

1. First matrix is 1-by-2, second is 2-by-2. Columns of the first (2) equal rows of the second (2), so the product exists, with order 1-by-2.

\text{1-by-2}

**(iii) $\begin{bmatrix}1&1\\0&0\end{bmatrix}\times\begin{bmatrix}5\\3\end{bmatrix}$**

1. First matrix is 2-by-2, second is 2-by-1. Columns of the first (2) equal rows of the second (2), so the product exists, with order 2-by-1.

\text{2-by-1}

**(iv) $\begin{bmatrix}5\\3\end{bmatrix}\times\begin{bmatrix}0&0\\1&0\end{bmatrix}$**

1. First matrix is 2-by-1, second is 2-by-2. Columns of the first (1) differ from rows of the second (2), so the product is not possible.

\text{impossible}

**(v) $\begin{bmatrix}5\end{bmatrix}\times\begin{bmatrix}1&0\\1&0\end{bmatrix}$**

1. First matrix is 1-by-1, second is 2-by-2. Columns of the first (1) differ from rows of the second (2), so the product is not possible.

\text{impossible}

**(vi) $\begin{bmatrix}1&-2\\3&4\end{bmatrix}\times[5]$**

1. First matrix is 2-by-2, second is 1-by-1. Columns of the first (2) differ from rows of the second (1), so the product is not possible.

\text{impossible}

**(vii) $\begin{bmatrix}1\\3\end{bmatrix}\times\begin{bmatrix}5\end{bmatrix}$**

1. First matrix is 2-by-1, second is 1-by-1. Columns of the first (1) equal rows of the second (1), so the product exists, with order 2-by-1.

\text{2-by-1}

**(viii) $\begin{bmatrix}5\end{bmatrix}\times\begin{bmatrix}1\\3\end{bmatrix}$**

1. First matrix is 1-by-1, second is 2-by-1. Columns of the first (1) differ from rows of the second (2), so the product is not possible.

\text{impossible}

**(ix) $\begin{bmatrix}5\end{bmatrix}\times\begin{bmatrix}9&3\end{bmatrix}$**

1. First matrix is 1-by-1, second is 1-by-2. Columns of the first (1) equal rows of the second (1), so the product exists, with order 1-by-2.

\text{1-by-2}

**(x) $\begin{bmatrix}9&-3\end{bmatrix}\times\begin{bmatrix}5\end{bmatrix}$**

1. First matrix is 1-by-2, second is 1-by-1. Columns of the first (2) differ from rows of the second (1), so the product is not possible.

\text{impossible}

**(xi) $\begin{bmatrix}5\end{bmatrix}\times\begin{bmatrix}10\end{bmatrix}$**

1. First matrix is 1-by-1, second is 1-by-1. Columns of the first (1) equal rows of the second (1), so the product exists, with order 1-by-1.

\text{1-by-1}

**(xii) $\begin{bmatrix}5&10\end{bmatrix}\times\begin{bmatrix}-2\\3\end{bmatrix}$**

1. First matrix is 1-by-2, second is 2-by-1. Columns of the first (2) equal rows of the second (2), so the product exists, with order 1-by-1.

\text{1-by-1}

**(xiii) $\begin{bmatrix}2\\3\end{bmatrix}\times\begin{bmatrix}5&10\end{bmatrix}$**

1. First matrix is 2-by-1, second is 1-by-2. Columns of the first (1) equal rows of the second (1), so the product exists, with order 2-by-2.

\text{2-by-2}

**(xiv) $\begin{bmatrix}5&2\\3&4\end{bmatrix}\times\begin{bmatrix}0&1\\1&0\end{bmatrix}$**

1. First matrix is 2-by-2, second is 2-by-2. Columns of the first (2) equal rows of the second (2), so the product exists, with order 2-by-2.

\text{2-by-2}

**(xv) $\begin{bmatrix}5&3\\2&6\end{bmatrix}\times[5\ \ -2]^t$**

1. $[5\ \ -2]^t$ is the column $\begin{bmatrix}5\\-2\end{bmatrix}$, of order 2-by-1, and the first matrix is 2-by-2. Columns of the first (2) equal rows of the second (2), so the product exists, with order 2-by-1.

\text{2-by-1}

**Book answer.** (i) impossible (ii) 1-by-2 (iii) 2-by-1 (iv) impossible (v) impossible (vi) impossible (vii) 2-by-1 (viii) impossible (ix) 1-by-2 (x) impossible (xi) 1-by-1 (xii) 1-by-1 (xiii) 2-by-2 (xiv) 2-by-2 (xv) 2-by-1

### Q9(b)

Perform the indicated products in part (a) where possible.

**Solution**

**(ii) $\begin{bmatrix}5&3\end{bmatrix}\times\begin{bmatrix}1&0\\1&0\end{bmatrix}$**

1. Multiply each row of the first matrix by each column of the second: add the products of corresponding elements. $\begin{bmatrix}5\times1+3\times1&5\times0+3\times0\end{bmatrix}$
2. Simplify. $\begin{bmatrix}8&0\end{bmatrix}$

\begin{bmatrix}8&0\end{bmatrix}

**(iii) $\begin{bmatrix}1&1\\0&0\end{bmatrix}\times\begin{bmatrix}5\\3\end{bmatrix}$**

1. Multiply each row of the first matrix by each column of the second: add the products of corresponding elements. $\begin{bmatrix}1\times5+1\times3\\0\times5+0\times3\end{bmatrix}$
2. Simplify. $\begin{bmatrix}8\\0\end{bmatrix}$

\begin{bmatrix}8\\0\end{bmatrix}

**(vii) $\begin{bmatrix}1\\3\end{bmatrix}\times\begin{bmatrix}5\end{bmatrix}$**

1. Multiply each row of the first matrix by each column of the second: add the products of corresponding elements. $\begin{bmatrix}1\times5\\3\times5\end{bmatrix}$
2. Simplify. $\begin{bmatrix}5\\15\end{bmatrix}$

\begin{bmatrix}5\\15\end{bmatrix}

**(ix) $\begin{bmatrix}5\end{bmatrix}\times\begin{bmatrix}9&3\end{bmatrix}$**

1. Multiply each row of the first matrix by each column of the second: add the products of corresponding elements. $\begin{bmatrix}5\times9&5\times3\end{bmatrix}$
2. Simplify. $\begin{bmatrix}45&15\end{bmatrix}$

\begin{bmatrix}45&15\end{bmatrix}

**(xi) $\begin{bmatrix}5\end{bmatrix}\times\begin{bmatrix}10\end{bmatrix}$**

1. Multiply each row of the first matrix by each column of the second: add the products of corresponding elements. $\begin{bmatrix}5\times10\end{bmatrix}$
2. Simplify. $\begin{bmatrix}50\end{bmatrix}$

\begin{bmatrix}50\end{bmatrix}

**(xii) $\begin{bmatrix}5&10\end{bmatrix}\times\begin{bmatrix}-2\\3\end{bmatrix}$**

1. Multiply each row of the first matrix by each column of the second: add the products of corresponding elements. $\begin{bmatrix}5\times(-2)+10\times3\end{bmatrix}$
2. Simplify. $\begin{bmatrix}20\end{bmatrix}$

\begin{bmatrix}20\end{bmatrix}

**(xiii) $\begin{bmatrix}2\\3\end{bmatrix}\times\begin{bmatrix}5&10\end{bmatrix}$**

1. Multiply each row of the first matrix by each column of the second: add the products of corresponding elements. $\begin{bmatrix}2\times5&2\times10\\3\times5&3\times10\end{bmatrix}$
2. Simplify. $\begin{bmatrix}10&20\\15&30\end{bmatrix}$

\begin{bmatrix}10&20\\15&30\end{bmatrix}

**(xiv) $\begin{bmatrix}5&2\\3&4\end{bmatrix}\times\begin{bmatrix}0&1\\1&0\end{bmatrix}$**

1. Multiply each row of the first matrix by each column of the second: add the products of corresponding elements. $\begin{bmatrix}5\times0+2\times1&5\times1+2\times0\\3\times0+4\times1&3\times1+4\times0\end{bmatrix}$
2. Simplify. $\begin{bmatrix}2&5\\4&3\end{bmatrix}$

\begin{bmatrix}2&5\\4&3\end{bmatrix}

**(xv) $\begin{bmatrix}5&3\\2&6\end{bmatrix}\times[5\ \ -2]^t$**

1. Multiply each row of the first matrix by each column of the second: add the products of corresponding elements. $\begin{bmatrix}5\times5+3\times(-2)\\2\times5+6\times(-2)\end{bmatrix}$
2. Simplify. $\begin{bmatrix}19\\-2\end{bmatrix}$

\begin{bmatrix}19\\-2\end{bmatrix}

**Book answer.** (ii) [8 0] (iii) [8; 0] (vii) [5; 15] (ix) [45 15] (xi) [50] (xii) [20] (xiii) [[10,20],[15,30]] (xiv) [[2,5],[4,3]] (xv) [19; -2]

### Q10

If $A=\begin{bmatrix}1&0\\2&3\end{bmatrix},\ B=\begin{bmatrix}2&1\\0&-3\end{bmatrix}$ and $C=\begin{bmatrix}3&0\\-2&1\end{bmatrix}$ then

**Solution**

**(i) Find $AB$ and $BA$, check whether $AB=BA$ or not.**

1. Multiply the rows of $A$ by the columns of $B$. $AB=\begin{bmatrix}1\times2+0\times0&1\times1+0\times(-3)\\2\times2+3\times0&2\times1+3\times(-3)\end{bmatrix}=\begin{bmatrix}2&1\\4&-7\end{bmatrix}$
2. Multiply the rows of $B$ by the columns of $A$. $BA=\begin{bmatrix}2\times1+1\times2&2\times0+1\times3\\0\times1+(-3)\times2&0\times0+(-3)\times3\end{bmatrix}=\begin{bmatrix}4&3\\-6&-9\end{bmatrix}$
3. The matrices differ (for example the element in row 1, column 1 is 2 in $AB$ and 4 in $BA$). $AB\neq BA$

AB=\begin{bmatrix}2&1\\4&-7\end{bmatrix},\ BA=\begin{bmatrix}4&3\\-6&-9\end{bmatrix},\ AB\neq BA

**(ii) Find $AC$ and $CA$, check whether $AC=CA$ or not.**

1. Compute $AC$. $AC=\begin{bmatrix}1\times3+0\times(-2)&1\times0+0\times1\\2\times3+3\times(-2)&2\times0+3\times1\end{bmatrix}=\begin{bmatrix}3&0\\0&3\end{bmatrix}$
2. Compute $CA$. $CA=\begin{bmatrix}3\times1+0\times2&3\times0+0\times3\\(-2)\times1+1\times2&(-2)\times0+1\times3\end{bmatrix}=\begin{bmatrix}3&0\\0&3\end{bmatrix}$
3. Both equal $3I$, so for these two matrices the order of multiplication does not matter. $AC=CA$

AC=CA=\begin{bmatrix}3&0\\0&3\end{bmatrix}

**(iii) Verify $A(B+C)=AB+AC$.**

1. L.H.S.: add $B$ and $C$ first. $B+C=\begin{bmatrix}5&1\\-2&-2\end{bmatrix}$
2. Multiply $A$ by $B+C$. $A(B+C)=\begin{bmatrix}1\times5+0\times(-2)&1\times1+0\times(-2)\\2\times5+3\times(-2)&2\times1+3\times(-2)\end{bmatrix}=\begin{bmatrix}5&1\\4&-4\end{bmatrix}$
3. R.H.S.: use $AB$ from (i) and $AC$ from (ii). $AB+AC=\begin{bmatrix}2&1\\4&-7\end{bmatrix}+\begin{bmatrix}3&0\\0&3\end{bmatrix}=\begin{bmatrix}5&1\\4&-4\end{bmatrix}$
4. L.H.S. = R.H.S., so the left distributive property is verified.

**(iv) Verify $(A-B)C=AC-BC$.**

1. L.H.S.: subtract first. $A-B=\begin{bmatrix}-1&-1\\2&6\end{bmatrix}$
2. Multiply by $C$. $(A-B)C=\begin{bmatrix}(-1)\times3+(-1)\times(-2)&(-1)\times0+(-1)\times1\\2\times3+6\times(-2)&2\times0+6\times1\end{bmatrix}=\begin{bmatrix}-1&-1\\-6&6\end{bmatrix}$
3. R.H.S.: find $BC$ (and use $AC$ from (ii)). $BC=\begin{bmatrix}2\times3+1\times(-2)&2\times0+1\times1\\0\times3+(-3)\times(-2)&0\times0+(-3)\times1\end{bmatrix}=\begin{bmatrix}4&1\\6&-3\end{bmatrix}$
4. Subtract. $AC-BC=\begin{bmatrix}3&0\\0&3\end{bmatrix}-\begin{bmatrix}4&1\\6&-3\end{bmatrix}=\begin{bmatrix}-1&-1\\-6&6\end{bmatrix}$
5. L.H.S. = R.H.S., so the right distributive property over subtraction is verified.

**(v) Verify the associative property of matrix multiplication.**

1. We verify $(AB)C=A(BC)$.
2. L.H.S.: use $AB$ from (i). $(AB)C=\begin{bmatrix}2\times3+1\times(-2)&2\times0+1\times1\\4\times3+(-7)\times(-2)&4\times0+(-7)\times1\end{bmatrix}=\begin{bmatrix}4&1\\26&-7\end{bmatrix}$
3. R.H.S.: use $BC$ from (iv). $A(BC)=\begin{bmatrix}1\times4+0\times6&1\times1+0\times(-3)\\2\times4+3\times6&2\times1+3\times(-3)\end{bmatrix}=\begin{bmatrix}4&1\\26&-7\end{bmatrix}$
4. L.H.S. = R.H.S., so the associative property is verified.

**(vi) Find $A^2$, $B^2$, $A+B$, $A-B$, $(A+B)(A-B)$, $A^2-B^2$.**

1. $A^2=A\times A$. $A^2=\begin{bmatrix}1\times1+0\times2&1\times0+0\times3\\2\times1+3\times2&2\times0+3\times3\end{bmatrix}=\begin{bmatrix}1&0\\8&9\end{bmatrix}$
2. $B^2=B\times B$. $B^2=\begin{bmatrix}2\times2+1\times0&2\times1+1\times(-3)\\0\times2+(-3)\times0&0\times1+(-3)\times(-3)\end{bmatrix}=\begin{bmatrix}4&-1\\0&9\end{bmatrix}$
3. Add and subtract element by element. $A+B=\begin{bmatrix}3&1\\2&0\end{bmatrix},\quad A-B=\begin{bmatrix}-1&-1\\2&6\end{bmatrix}$
4. Multiply $(A+B)$ by $(A-B)$. $(A+B)(A-B)=\begin{bmatrix}3\times(-1)+1\times2&3\times(-1)+1\times6\\2\times(-1)+0\times2&2\times(-1)+0\times6\end{bmatrix}=\begin{bmatrix}-1&3\\-2&-2\end{bmatrix}$
5. Subtract $B^2$ from $A^2$. $A^2-B^2=\begin{bmatrix}1&0\\8&9\end{bmatrix}-\begin{bmatrix}4&-1\\0&9\end{bmatrix}=\begin{bmatrix}-3&1\\8&0\end{bmatrix}$

A^2=\begin{bmatrix}1&0\\8&9\end{bmatrix},\ B^2=\begin{bmatrix}4&-1\\0&9\end{bmatrix},\ A+B=\begin{bmatrix}3&1\\2&0\end{bmatrix},\ A-B=\begin{bmatrix}-1&-1\\2&6\end{bmatrix},\ (A+B)(A-B)=\begin{bmatrix}-1&3\\-2&-2\end{bmatrix},\ A^2-B^2=\begin{bmatrix}-3&1\\8&0\end{bmatrix}

**(vii) Check whether $(A+B)\times(A-B)=A^2-B^2$ or not?**

1. Use the results of (vi). $(A+B)(A-B)=\begin{bmatrix}-1&3\\-2&-2\end{bmatrix},\quad A^2-B^2=\begin{bmatrix}-3&1\\8&0\end{bmatrix}$
2. The matrices are different, so the identity of ordinary algebra does not hold here. The reason: $(A+B)(A-B)=A^2-AB+BA-B^2$ and $AB\neq BA$.

\text{No}

**(viii) Check whether $(A-B)\times(A+B)=A^2-B^2$ or not?**

1. Multiply in the other order. $(A-B)(A+B)=\begin{bmatrix}(-1)\times3+(-1)\times2&(-1)\times1+(-1)\times0\\2\times3+6\times2&2\times1+6\times0\end{bmatrix}=\begin{bmatrix}-5&-1\\18&2\end{bmatrix}$
2. Compare with $A^2-B^2$ from (vi). $A^2-B^2=\begin{bmatrix}-3&1\\8&0\end{bmatrix}$
3. They are different.

\text{No}

**(ix) Check whether $(A+B)\times(A-B)=(A-B)\times(A+B)$ or not?**

1. From (vi) and (viii). $(A+B)(A-B)=\begin{bmatrix}-1&3\\-2&-2\end{bmatrix},\quad (A-B)(A+B)=\begin{bmatrix}-5&-1\\18&2\end{bmatrix}$
2. They are different, which again shows that matrix multiplication is not commutative.

\text{No}

**(x) Verify that $(AB)^t=B^tA^t$ and $(A^t)^t=A$.**

1. L.H.S.: take the transpose of $AB$ found in (i). $AB=\begin{bmatrix}2&1\\4&-7\end{bmatrix}\Rightarrow (AB)^t=\begin{bmatrix}2&4\\1&-7\end{bmatrix}$
2. R.H.S.: write the transposes of $B$ and $A$, then multiply in the reversed order. $B^t=\begin{bmatrix}2&0\\1&-3\end{bmatrix},\ A^t=\begin{bmatrix}1&2\\0&3\end{bmatrix}$
3. Multiply (rows of $B^t$ by columns of $A^t$). $B^tA^t=\begin{bmatrix}2\times1+0\times0&2\times2+0\times3\\1\times1+(-3)\times0&1\times2+(-3)\times3\end{bmatrix}=\begin{bmatrix}2&4\\1&-7\end{bmatrix}$
4. $(AB)^t=B^tA^t$ is verified.
5. For the second result transpose $A^t$ again: rows become columns once more. $A^t=\begin{bmatrix}1&2\\0&3\end{bmatrix}\Rightarrow (A^t)^t=\begin{bmatrix}1&0\\2&3\end{bmatrix}=A$

**Book answer.** (i) AB=[[2,1],[4,-7]], BA=[[4,3],[-6,-9]], AB != BA (ii) AC=CA=[[3,0],[0,3]] (vi) A^2=[[1,0],[8,9]], B^2=[[4,-1],[0,9]], A+B=[[3,1],[2,0]], A-B=[[-1,-1],[2,6]], (A+B)(A-B)=[[-1,3],[-2,-2]], A^2-B^2=[[-3,1],[8,0]] (vii) no (viii) no (ix) no (x) yes

## Exercise 3.3p. 72–73

Determinant $ad-bc$, singular and non-singular matrices, the inverse $A^{-1}=\dfrac1{|A|}\operatorname{adj}A$, writing systems as $AX=B$, and solving them by matrix inversion ($X=A^{-1}B$) and by Cramer's rule.

### Q1

(a) Mention singular and nonsingular matrices from the followings. (b) If $|P|=9$ and $P=\begin{bmatrix}3&3\\1&4k\end{bmatrix}$, then find $k$. (c) If $|T|=3$ and $\operatorname{adj}T=\begin{bmatrix}5&x\\3&2\end{bmatrix}$, then find $x$.

**Solution**

**(a) Singular or non-singular: $A=\begin{bmatrix}6&4\\2&3\end{bmatrix}$, $B=\begin{bmatrix}-5&7\\-9&4\end{bmatrix}$, $C=\begin{bmatrix}9&18\\2&4\end{bmatrix}$, $D=\begin{bmatrix}a&b+\frac1a\\a&b\end{bmatrix}$, $E=\begin{bmatrix}a&b+c\\a&d+c\end{bmatrix}$ (where $a\neq0$ but $b=d$)**

A square matrix is singular if its determinant is 0 and non-singular if its determinant is not 0. For $\begin{bmatrix}a&b\\c&d\end{bmatrix}$ the determinant is $ad-bc$ (multiply the main diagonal, subtract the product of the other diagonal).

1. $A$: $|A|=6\times3-4\times2=18-8=10\neq0$
2. $B$: $|B|=(-5)(4)-(7)(-9)=-20+63=43\neq0$
3. $C$: $|C|=9\times4-18\times2=36-36=0$
4. $D$: the terms $ab$ cancel. $|D|=a\cdot b-\left(b+\tfrac1a\right)a=ab-ab-1=-1\neq0$
5. $E$: factor $a$, then use $b=d$. $|E|=a(d+c)-a(b+c)=a(d-b)=0\text{ since }b=d$

A,B,D\text{ non-singular};\ C,E\text{ singular}

**(b) If $|P|=9$ and $P=\begin{bmatrix}3&3\\1&4k\end{bmatrix}$, then find $k$.**

1. Write the determinant of $P$. $|P|=3\times4k-3\times1=12k-3$
2. Put it equal to 9 and solve. $12k-3=9\Rightarrow 12k=12\Rightarrow k=1$

k=1

**(c) If $|T|=3$ and $\operatorname{adj}T=\begin{bmatrix}5&x\\3&2\end{bmatrix}$, then find $x$.**

1. Let $T=\begin{bmatrix}a&b\\c&d\end{bmatrix}$. Its adjoint swaps $a,d$ and changes the signs of $b,c$. $\operatorname{adj}T=\begin{bmatrix}d&-b\\-c&a\end{bmatrix}=\begin{bmatrix}5&x\\3&2\end{bmatrix}$
2. Compare elements. $d=5,\quad b=-x,\quad c=-3,\quad a=2$
3. Use $|T|=ad-bc=3$. $(2)(5)-(-x)(-3)=3\Rightarrow 10-3x=3$
4. Solve. $3x=7\Rightarrow x=\dfrac73$

x=\dfrac73

**Book answer.** (a) A non-singular, B non-singular, C singular, D non-singular, E singular (b) k = 1 (c) x = 7/3

### Q2

(a) Find the multiplicative inverses of these matrices if possible. $R=\begin{bmatrix}4&-1\\-6&2\end{bmatrix}$, $S=\begin{bmatrix}5\\3\end{bmatrix}$, $T=\begin{bmatrix}25&2\\50&4\end{bmatrix}$, $U=\begin{bmatrix}x&x+1\\y&y+1\end{bmatrix}$, if $x=y$. (b) If $R=\begin{bmatrix}4&1\\-6&2\end{bmatrix}$ then verify that $RR^{-1}=R^{-1}R=I$.

**Solution**

**(a) Find the multiplicative inverses if possible: $R=\begin{bmatrix}4&-1\\-6&2\end{bmatrix}$, $S=\begin{bmatrix}5\\3\end{bmatrix}$, $T=\begin{bmatrix}25&2\\50&4\end{bmatrix}$, $U=\begin{bmatrix}x&x+1\\y&y+1\end{bmatrix}$ if $x=y$.**

The inverse $A^{-1}=\dfrac{1}{|A|}\operatorname{adj}A$ exists only for a square matrix with $|A|\neq0$.

1. $R$: find the determinant. $|R|=4\times2-(-1)(-6)=8-6=2\neq0$
2. Adjoint: swap the main diagonal elements, change the signs of the other two. $\operatorname{adj}R=\begin{bmatrix}2&1\\6&4\end{bmatrix}$
3. Divide by the determinant. $R^{-1}=\tfrac12\begin{bmatrix}2&1\\6&4\end{bmatrix}=\begin{bmatrix}1&\tfrac12\\3&2\end{bmatrix}$
4. $S$ is 2-by-1, not a square matrix, so it has no determinant and no inverse.
5. $T$: $|T|=25\times4-2\times50=100-100=0$
6. $T$ is singular, so $T^{-1}$ does not exist.
7. $U$: put $y=x$. $U=\begin{bmatrix}x&x+1\\x&x+1\end{bmatrix},\quad |U|=x(x+1)-x(x+1)=0$
8. $U$ is singular, so $U^{-1}$ does not exist.

R^{-1}=\begin{bmatrix}1&\tfrac12\\3&2\end{bmatrix};\ S^{-1},T^{-1},U^{-1}\text{ not possible}

**(b) If $R=\begin{bmatrix}4&1\\-6&2\end{bmatrix}$ then verify that $RR^{-1}=R^{-1}R=I$.**

1. Determinant. $|R|=4\times2-1\times(-6)=8+6=14\neq0$
2. Adjoint and inverse. $\operatorname{adj}R=\begin{bmatrix}2&-1\\6&4\end{bmatrix},\quad R^{-1}=\tfrac1{14}\begin{bmatrix}2&-1\\6&4\end{bmatrix}$
3. Compute $RR^{-1}$. $RR^{-1}=\tfrac1{14}\begin{bmatrix}4\times2+1\times6&4\times(-1)+1\times4\\(-6)\times2+2\times6&(-6)\times(-1)+2\times4\end{bmatrix}=\tfrac1{14}\begin{bmatrix}14&0\\0&14\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}$
4. Compute $R^{-1}R$. $R^{-1}R=\tfrac1{14}\begin{bmatrix}2\times4+(-1)\times(-6)&2\times1+(-1)\times2\\6\times4+4\times(-6)&6\times1+4\times2\end{bmatrix}=\tfrac1{14}\begin{bmatrix}14&0\\0&14\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}$
5. Both products equal $I$, so the result is verified.

**Book answer.** (a) R^-1 = [[1, 1/2],[3, 2]], but S^-1, T^-1 and U^-1 are not possible

**Note.** In (b) the book prints $R$ with $+1$ in the first row, second column, whereas $R$ in (a) has $-1$. Part (b) is worked as printed. The same method verifies it for the matrix of (a): with $R^{-1}=\begin{bmatrix}1&\frac12\\3&2\end{bmatrix}$, $RR^{-1}=\begin{bmatrix}4-3&2-2\\-6+6&-3+4\end{bmatrix}=I$.

### Q3

If $Y=\begin{bmatrix}1&2\\2&3\end{bmatrix}$ and $Z=\begin{bmatrix}2&3\\1&2\end{bmatrix}$, then verify that $(YZ)^{-1}=Z^{-1}Y^{-1}$.

**Solution**

1. L.H.S.: first the product $YZ$. $YZ=\begin{bmatrix}1\times2+2\times1&1\times3+2\times2\\2\times2+3\times1&2\times3+3\times2\end{bmatrix}=\begin{bmatrix}4&7\\7&12\end{bmatrix}$
2. Its determinant. $|YZ|=4\times12-7\times7=48-49=-1$
3. Inverse: swap the diagonal, change the other signs, divide by $-1$. $(YZ)^{-1}=\dfrac1{-1}\begin{bmatrix}12&-7\\-7&4\end{bmatrix}=\begin{bmatrix}-12&7\\7&-4\end{bmatrix}$
4. R.H.S.: find $Y^{-1}$ and $Z^{-1}$. $|Y|=3-4=-1,\ \ Y^{-1}=\dfrac1{-1}\begin{bmatrix}3&-2\\-2&1\end{bmatrix}=\begin{bmatrix}-3&2\\2&-1\end{bmatrix}$
5. $|Z|=4-3=1,\ \ Z^{-1}=\dfrac11\begin{bmatrix}2&-3\\-1&2\end{bmatrix}=\begin{bmatrix}2&-3\\-1&2\end{bmatrix}$
6. Multiply in the reversed order, $Z^{-1}Y^{-1}$. $Z^{-1}Y^{-1}=\begin{bmatrix}2\times(-3)+(-3)\times2&2\times2+(-3)\times(-1)\\(-1)\times(-3)+2\times2&(-1)\times2+2\times(-1)\end{bmatrix}=\begin{bmatrix}-12&7\\7&-4\end{bmatrix}$
7. L.H.S. = R.H.S., so $(YZ)^{-1}=Z^{-1}Y^{-1}$ is verified.

### Q4

What is relation among $|A|$, $|A^{-1}|$ and $|\operatorname{adj}A|$ if $A=\begin{bmatrix}5&7\\2&3\end{bmatrix}$?

**Solution**

1. Determinant of $A$. $|A|=5\times3-7\times2=15-14=1$
2. Adjoint of $A$: swap 5 and 3, change the signs of 7 and 2. $\operatorname{adj}A=\begin{bmatrix}3&-7\\-2&5\end{bmatrix},\quad |\operatorname{adj}A|=15-14=1$
3. Inverse of $A$. $A^{-1}=\dfrac11\begin{bmatrix}3&-7\\-2&5\end{bmatrix},\quad |A^{-1}|=15-14=1$
4. All three determinants are equal to 1. In general, for a 2-by-2 matrix, $|A^{-1}|=\dfrac1{|A|}$ and $|\operatorname{adj}A|=|A|$; here $|A|=1$ so all coincide.

|A|=|A^{-1}|=|\operatorname{adj}A|=1

### Q5

Write these matrix equations into system of linear equations if possible.

**Solution**

**(i) $\begin{bmatrix}4&2\\3&1\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}6\\4\end{bmatrix}$**

1. Multiply the left side (2-by-2 times 2-by-1 gives 2-by-1). $\begin{bmatrix}4x+2y\\3x+y\end{bmatrix}=\begin{bmatrix}6\\4\end{bmatrix}$
2. Equate corresponding elements. $4x+2y=6,\quad 3x+y=4$

4x+2y=6,\ 3x+y=4

**(ii) $\begin{bmatrix}5&0\\0&4\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}10\\20\end{bmatrix}$**

1. Multiply the left side. $\begin{bmatrix}5x+0y\\0x+4y\end{bmatrix}=\begin{bmatrix}10\\20\end{bmatrix}$
2. Equate corresponding elements. $5x=10,\quad 4y=20$

5x=10,\ 4y=20

**(iii) $\begin{bmatrix}0\\3\end{bmatrix}\times\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}12\\24\end{bmatrix}$**

1. Both matrices on the left are 2-by-1. The number of columns of the first (1) is not equal to the number of rows of the second (2), so the product is not defined.
2. So no system of equations can be written.

\text{not possible}

**(iv) $[x\ \ y]\begin{bmatrix}5\\3\end{bmatrix}=[2]$**

1. A 1-by-2 matrix times a 2-by-1 matrix gives a 1-by-1 matrix. $[5x+3y]=[2]$
2. Equate the single elements. $5x+3y=2$

5x+3y=2

**Book answer.** (i) 4x + 2y = 6, 3x + y = 4 (ii) 5x = 10, 4y = 20 (iii) not possible (iv) 5x + 3y = 2

### Q6(a)

Write the systems of linear equations in matrix form.

**Solution**

**(i) $x+y=2,\ x-y=4$**

1. Write the coefficients of $x$ and $y$ in a matrix, the variables in a column, and the constants in a column: $AX=B$. $\begin{bmatrix}1&1\\1&-1\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}2\\4\end{bmatrix}$

\begin{bmatrix}1&1\\1&-1\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}2\\4\end{bmatrix}

**(ii) $2x+y=90,\ 5y-x=10$**

1. Arrange the second equation in the order $x$, $y$: $-x+5y=10$.
2. Matrix form. $\begin{bmatrix}2&1\\-1&5\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}90\\10\end{bmatrix}$

\begin{bmatrix}2&1\\-1&5\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}90\\10\end{bmatrix}

**(iii) $y=3,\ x=4$**

1. Write each equation with both variables: $0x+1y=3$ and $1x+0y=4$.
2. Reorder so $x$ comes first: $1x+0y=4$, $0x+1y=3$. Matrix form: $\begin{bmatrix}1&0\\0&1\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}4\\3\end{bmatrix}$
3. If the equations are taken in the given order, the form is $\begin{bmatrix}0&1\\1&0\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}3\\4\end{bmatrix}$, which is also correct.

\begin{bmatrix}1&0\\0&1\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}4\\3\end{bmatrix}

**(iv) $\frac52x-3y=1,\ \frac12y-4x=2$**

1. Arrange the second equation with $x$ first: $-4x+\frac12y=2$.
2. Matrix form. $\begin{bmatrix}\frac52&-3\\-4&\frac12\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}1\\2\end{bmatrix}$

\begin{bmatrix}\frac52&-3\\-4&\frac12\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}1\\2\end{bmatrix}

**Book answer.** (i) [[1,1],[1,-1]][x;y]=[2;4] (ii) [[2,1],[-1,5]][x;y]=[90;10] (iii) [[0,1],[1,0]][y;x]=[3;4] or [[1,0],[0,1]][x;y]=[4;3] (iv) [[5/2,-3],[-4,1/2]][x;y]=[1;2]

### Q6(b)

If matrix of coefficients of $5x-4y=30$, $10x-ky=60$ is singular then find $k$.

**Solution**

1. The matrix of coefficients is made of the coefficients of $x$ and $y$. $A=\begin{bmatrix}5&-4\\10&-k\end{bmatrix}$
2. A singular matrix has determinant 0. $|A|=5(-k)-(-4)(10)=-5k+40=0$
3. Solve. $5k=40\Rightarrow k=8$
4. Check: with $k=8$ the second equation is $10x-8y=60$, which is exactly twice the first, so the system has no unique solution.

k=8

**Book answer.** k = 8

### Q7(a)

Use Matrix Inversion Method to solve the following systems of linear equations if possible.

**Solution**

**(i) $4x+3y=-6,\ x+2y=1$**

1. Write the system as $AX=B$ with $A$ the matrix of coefficients, $X$ the column of variables and $B$ the column of constants. $\begin{bmatrix}4&3\\1&2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}-6\\1\end{bmatrix}$
2. Find $|A|$. It is not zero, so $A^{-1}$ exists. $|A|=(4)(2)-(3)(1)=5$
3. Adjoint and inverse. $A^{-1}=\tfrac15\begin{bmatrix}2&-3\\-1&4\end{bmatrix}$
4. Use $X=A^{-1}B$. $\begin{bmatrix}x\\y\end{bmatrix}=\tfrac15\begin{bmatrix}2&-3\\-1&4\end{bmatrix}\begin{bmatrix}-6\\1\end{bmatrix}=\tfrac15\begin{bmatrix}-12-3\\6+4\end{bmatrix}=\tfrac15\begin{bmatrix}-15\\10\end{bmatrix}=\begin{bmatrix}-3\\2\end{bmatrix}$
5. Check in $x+2y=1$: $-3+4=1$. Also $4(-3)+3(2)=-6$.

x=-3,\ y=2;\ \text{S.S.}=\{(-3,2)\}

**(ii) $-x+2y=1.5,\ 5x+4y=3$**

1. Write the system as $AX=B$ with $A$ the matrix of coefficients, $X$ the column of variables and $B$ the column of constants. $\begin{bmatrix}-1&2\\5&4\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}1.5\\3\end{bmatrix}$
2. Find $|A|$. It is not zero, so $A^{-1}$ exists. $|A|=(-1)(4)-(2)(5)=-14$
3. Adjoint (swap $-1$ and $4$, change the signs of $2$ and $5$) and inverse. $A^{-1}=\dfrac1{-14}\begin{bmatrix}4&-2\\-5&-1\end{bmatrix}$
4. Use $X=A^{-1}B$. $\begin{bmatrix}x\\y\end{bmatrix}=-\dfrac1{14}\begin{bmatrix}4(1.5)-2(3)\\-5(1.5)-1(3)\end{bmatrix}=-\dfrac1{14}\begin{bmatrix}0\\-10.5\end{bmatrix}=\begin{bmatrix}0\\0.75\end{bmatrix}$
5. Check: $-0+2(0.75)=1.5$ and $5(0)+4(0.75)=3$.

x=0,\ y=\tfrac34;\ \text{S.S.}=\left\{\left(0,\tfrac34\right)\right\}

**(iii) $2y=10-16x,\ 24x=15-3y$**

1. Arrange in the standard form $ax+by=c$. $16x+2y=10,\quad 24x+3y=15$
2. Matrix of coefficients. $A=\begin{bmatrix}16&2\\24&3\end{bmatrix}$
3. Determinant. $|A|=16\times3-2\times24=48-48=0$
4. $A$ is singular, so $A^{-1}$ does not exist and the matrix inversion method cannot be used.
5. The second equation is $1.5$ times the first, so the two equations are the same line: there is no unique solution.

\text{impossible: the matrix of coefficients is singular}

**(iv) $9-x=7y,\ 14y+2x=18$**

1. Arrange in standard form. $x+7y=9,\quad 2x+14y=18$
2. Matrix of coefficients and its determinant. $A=\begin{bmatrix}1&7\\2&14\end{bmatrix},\quad |A|=14-14=0$
3. $A$ is singular, so $A^{-1}$ does not exist. The second equation is twice the first, so there is no unique solution.

\text{impossible: the matrix of coefficients is singular}

**Book answer.** (i) {(-3, 2)} (ii) {(0, 3/4)} (iii) impossible (iv) impossible

### Q7(b)

Use Cramer's rule to solve following systems of linear equations if possible.

**Solution**

Cramer's rule: for $AX=B$ with $D=|A|\neq0$, $x=\dfrac{D_x}{D}$ and $y=\dfrac{D_y}{D}$, where $D_x$ ($D_y$) is $D$ with the column of $x$ ($y$) replaced by the constants.

**(i) $2x+3y=5,\ 5x+10y=10$**

1. The equations are already in standard form.
2. Matrix of coefficients and determinant $D$. $D=\begin{vmatrix}2&3\\5&10\end{vmatrix}=20-15=5$
3. $D_x$: replace the column of $x$ (first column) by the constants. $D_x=\begin{vmatrix}5&3\\10&10\end{vmatrix}=50-30=20$
4. $D_y$: replace the column of $y$ (second column) by the constants. $D_y=\begin{vmatrix}2&5\\5&10\end{vmatrix}=20-25=-5$
5. Apply Cramer's rule. $x=\dfrac{D_x}{D}=\dfrac{20}{5}=4,\quad y=\dfrac{D_y}{D}=\dfrac{-5}{5}=-1$

x=4,\ y=-1

**(ii) $x=\frac23-2y,\ 4y=3-3x$**

1. Arrange in standard form. $x+2y=\tfrac23,\quad 3x+4y=3$
2. Determinant $D$ of the coefficients. $D=\begin{vmatrix}1&2\\3&4\end{vmatrix}=4-6=-2$
3. $D_x$: constants in the first column. $D_x=\begin{vmatrix}\frac23&2\\3&4\end{vmatrix}=\tfrac83-6=-\tfrac{10}3$
4. $D_y$: constants in the second column. $D_y=\begin{vmatrix}1&\frac23\\3&3\end{vmatrix}=3-2=1$
5. Apply Cramer's rule. $x=\dfrac{D_x}{D}=\dfrac{-10/3}{-2}=\dfrac53,\quad y=\dfrac{D_y}{D}=\dfrac{1}{-2}=-\dfrac12$

x=\dfrac53,\ y=-\dfrac12

**(iii) $\frac6{10}x+\frac8{10}y=20,\ \frac8{10}x-\frac6{10}y=10$**

1. Determinant of the coefficients. $D=\begin{vmatrix}\frac6{10}&\frac8{10}\\\frac8{10}&-\frac6{10}\end{vmatrix}=-\dfrac{36}{100}-\dfrac{64}{100}=-1$
2. $D_x$: constants in the first column. $D_x=\begin{vmatrix}20&\frac8{10}\\10&-\frac6{10}\end{vmatrix}=-12-8=-20$
3. $D_y$: constants in the second column. $D_y=\begin{vmatrix}\frac6{10}&20\\\frac8{10}&10\end{vmatrix}=6-16=-10$
4. Apply Cramer's rule. $x=\dfrac{-20}{-1}=20,\quad y=\dfrac{-10}{-1}=10$
5. Check in the first equation: $12+8=20$.

x=20,\ y=10

**(iv) $16x-10+2y=0,\ 15-3y-24x=0$**

1. Arrange in standard form. $16x+2y=10,\quad 24x+3y=15$
2. Determinant. $D=\begin{vmatrix}16&2\\24&3\end{vmatrix}=48-48=0$
3. Cramer's rule needs division by $D$, so it cannot be used when $D=0$. The second equation is $1.5$ times the first, so there is no unique solution.

\text{impossible: }D=0

**Book answer.** (i) {(4, -1)} (ii) {(5/3, -1/2)} (iii) {(20, 10)} (iv) impossible

## Exercise 3.4p. 75

Word problems solved with matrices: form two linear equations in two unknowns, write them as $AX=B$, and solve by Cramer's rule or by $X=A^{-1}B$, then check in the words of the problem.

### Q1

From the two acute angles of a right triangle, one angle is 10 (degrees) less than the other. Find both the acute angles by using Cramer's rule.

**Solution**

1. Let the angles be $x$ and $y$ degrees, with $x$ the larger. The two acute angles of a right triangle add up to $90^\circ$ (the third angle is $90^\circ$ and the three angles sum to $180^\circ$). $x+y=90$
2. One angle is $10^\circ$ less than the other. $x-y=10$
3. Write the system as $AX=B$ and find $D=|A|$. $D=\begin{vmatrix}1&1\\1&-1\end{vmatrix}=-1-1=-2$
4. $D_x$: replace the first column by the constants. $D_x=\begin{vmatrix}90&1\\10&-1\end{vmatrix}=-90-10=-100$
5. $D_y$: replace the second column by the constants. $D_y=\begin{vmatrix}1&90\\1&10\end{vmatrix}=10-90=-80$
6. By Cramer's rule, $x=\dfrac{D_x}{D}$ and $y=\dfrac{D_y}{D}$. $x=\dfrac{-100}{-2}=50,\quad y=\dfrac{-80}{-2}=40$
7. Check: $50+40=90$ and $50-40=10$.

50^\circ\text{ and }40^\circ

**Book answer.** 50 degrees, 40 degrees

### Q2

In a quiz, Abdullah correctly replied 15 out of 20 questions from literature and science, getting Rs.125. If every correct literature reply is credited Rs. 5 and every correct science reply is credited Rs. 10, then find the number of correct replies of literature and science separately.

**Solution**

1. Let $x$ = number of correct literature replies and $y$ = number of correct science replies. He replied 15 questions correctly in all. $x+y=15$
2. Money: Rs.5 for each literature reply and Rs.10 for each science reply gives Rs.125. $5x+10y=125$
3. Write the system as $AX=B$ and find $D=|A|$. $D=\begin{vmatrix}1&1\\5&10\end{vmatrix}=10-5=5$
4. $D_x$: replace the first column by the constants. $D_x=\begin{vmatrix}15&1\\125&10\end{vmatrix}=150-125=25$
5. $D_y$: replace the second column by the constants. $D_y=\begin{vmatrix}1&15\\5&125\end{vmatrix}=125-75=50$
6. By Cramer's rule, $x=\dfrac{D_x}{D}$ and $y=\dfrac{D_y}{D}$. $x=\dfrac{25}{5}=5,\quad y=\dfrac{50}{5}=10$
7. Check: $5+10=15$ and $5(5)+10(10)=25+100=125$.

\text{literature}=5,\ \text{science}=10

**Book answer.** literature = 5, science = 10

### Q3

If Asad bought 3 notebooks and 2 books paying Rs. 600 and Iman bought 4 notebooks and 1 book paying Rs. 550, find the cost of each notebook and book? (Use Cramer's rule).

**Solution**

1. Let a notebook cost Rs.$x$ and a book cost Rs.$y$. Write one equation for each purchase. $3x+2y=600,\quad 4x+y=550$
2. Write the system as $AX=B$ and find $D=|A|$. $D=\begin{vmatrix}3&2\\4&1\end{vmatrix}=3-8=-5$
3. $D_x$: replace the first column by the constants. $D_x=\begin{vmatrix}600&2\\550&1\end{vmatrix}=600-1100=-500$
4. $D_y$: replace the second column by the constants. $D_y=\begin{vmatrix}3&600\\4&550\end{vmatrix}=1650-2400=-750$
5. By Cramer's rule, $x=\dfrac{D_x}{D}$ and $y=\dfrac{D_y}{D}$. $x=\dfrac{-500}{-5}=100,\quad y=\dfrac{-750}{-5}=150$
6. Check: $3(100)+2(150)=600$ and $4(100)+150=550$.

\text{notebook}=\text{Rs.}\,100,\ \text{book}=\text{Rs.}\,150

**Book answer.** Note book = Rs.100, Book = Rs.150

### Q4

Sum of ages of two sisters Sundas and Zenab is 22 years. If Sundas is 1 year older than twice the age of Zenab. Find the ages of both the sisters by using matrix inversion method.

**Solution**

1. Let Sundas be $x$ years and Zenab $y$ years old. $x+y=22$
2. Sundas is 1 year older than twice Zenab's age: $x=2y+1$, which in standard form is the following. $x-2y=1$
3. Matrix form $AX=B$. $\begin{bmatrix}1&1\\1&-2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}22\\1\end{bmatrix}$
4. Determinant (non-zero, so the inverse exists). $|A|=(1)(-2)-(1)(1)=-3$
5. Inverse: swap $1$ and $-2$, change the signs of the other two, divide by $-3$. $A^{-1}=-\tfrac13\begin{bmatrix}-2&-1\\-1&1\end{bmatrix}$
6. $X=A^{-1}B$. $\begin{bmatrix}x\\y\end{bmatrix}=-\tfrac13\begin{bmatrix}-2(22)-1(1)\\-1(22)+1(1)\end{bmatrix}=-\tfrac13\begin{bmatrix}-45\\-21\end{bmatrix}=\begin{bmatrix}15\\7\end{bmatrix}$
7. Check: $15+7=22$ and $2(7)+1=15$.

\text{Sundas}=15\text{ years},\ \text{Zenab}=7\text{ years}

**Book answer.** Sundas = 15 years, Zenab = 7 years

### Q5

Two trucks have capacities of 10 tons and 12 tons. They made a total of 20 round trips to haul 226 tons of sand to the community park. How many round trips did each truck make?

**Solution**

1. Let $x$ = round trips of the 10-ton truck and $y$ = round trips of the 12-ton truck. Total trips: $x+y=20$
2. Total sand: each trip of the first carries 10 tons and each of the second carries 12 tons. $10x+12y=226$
3. Matrix form $AX=B$ (the matrix inversion method; Cramer's rule would give the same answer). $\begin{bmatrix}1&1\\10&12\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}20\\226\end{bmatrix}$
4. Determinant. $|A|=12-10=2$
5. Inverse. $A^{-1}=\tfrac12\begin{bmatrix}12&-1\\-10&1\end{bmatrix}$
6. $X=A^{-1}B$. $\begin{bmatrix}x\\y\end{bmatrix}=\tfrac12\begin{bmatrix}12(20)-226\\-10(20)+226\end{bmatrix}=\tfrac12\begin{bmatrix}14\\26\end{bmatrix}=\begin{bmatrix}7\\13\end{bmatrix}$
7. Check: $7+13=20$ and $70+156=226$.

10\text{-ton truck: }7\text{ trips},\ 12\text{-ton truck: }13\text{ trips}

**Book answer.** first truck (10 tons) 7 round trips; second truck (12 tons) 13 round trips

### Q6

To make 20 kg of aluminum alloy with 70% aluminum, a metallurgist wants to use two metals with 55% and 80% aluminum content. How much of each metal should he use.

**Solution**

1. Let $x$ kg be the metal with 55% aluminum and $y$ kg the metal with 80% aluminum. Total mass: $x+y=20$
2. Aluminum content: 70% of 20 kg is $0.70\times20=14$ kg, and it comes from $0.55x+0.80y$. Multiply by 100 to remove decimals. $55x+80y=1400$
3. Write the system as $AX=B$ and find $D=|A|$. $D=\begin{vmatrix}1&1\\55&80\end{vmatrix}=80-55=25$
4. $D_x$: replace the first column by the constants. $D_x=\begin{vmatrix}20&1\\1400&80\end{vmatrix}=1600-1400=200$
5. $D_y$: replace the second column by the constants. $D_y=\begin{vmatrix}1&20\\55&1400\end{vmatrix}=1400-1100=300$
6. By Cramer's rule, $x=\dfrac{D_x}{D}$ and $y=\dfrac{D_y}{D}$. $x=\dfrac{200}{25}=8,\quad y=\dfrac{300}{25}=12$
7. Check: $8+12=20$ and $0.55(8)+0.80(12)=4.4+9.6=14$.

8\text{ kg of 55\% metal and }12\text{ kg of 80\% metal}

**Book answer.** 8 kg of the metal with 55% and 12 kg of the metal with 80% aluminum content

### Q7

Soybean meal contains 16% protein and corn meal contains 9% protein. How many pounds of each should be mixed together in order to get a 350-lb mixture that is 12% protein?

**Solution**

1. Let $x$ lb be soybean meal and $y$ lb be corn meal. Total weight: $x+y=350$
2. Protein: 12% of 350 lb is $0.12\times350=42$ lb, so $0.16x+0.09y=42$. Multiply by 100. $16x+9y=4200$
3. Write the system as $AX=B$ and find $D=|A|$. $D=\begin{vmatrix}1&1\\16&9\end{vmatrix}=9-16=-7$
4. $D_x$: replace the first column by the constants. $D_x=\begin{vmatrix}350&1\\4200&9\end{vmatrix}=3150-4200=-1050$
5. $D_y$: replace the second column by the constants. $D_y=\begin{vmatrix}1&350\\16&4200\end{vmatrix}=4200-5600=-1400$
6. By Cramer's rule, $x=\dfrac{D_x}{D}$ and $y=\dfrac{D_y}{D}$. $x=\dfrac{-1050}{-7}=150,\quad y=\dfrac{-1400}{-7}=200$
7. Check: $150+200=350$ and $0.16(150)+0.09(200)=24+18=42$.

150\text{ lb soybean meal and }200\text{ lb corn meal}

**Book answer.** 150 pounds of soybean and 200 pounds of cornmeal

### Q8

The perimeter of a lot is 190 m. The width is one fourth of the length. Find the dimensions.

**Solution**

1. Let the length be $l$ m and the width $w$ m. The perimeter of a rectangle is $2(l+w)$. $2(l+w)=190\Rightarrow l+w=95$
2. The width is one fourth of the length: $w=\frac14l$, so $l=4w$, i.e. in standard form: $l-4w=0$
3. Write the system as $AX=B$ and find $D=|A|$. $D=\begin{vmatrix}1&1\\1&-4\end{vmatrix}=-4-1=-5$
4. $D_x$: replace the first column by the constants. $D_x=\begin{vmatrix}95&1\\0&-4\end{vmatrix}=-380-0=-380$
5. $D_y$: replace the second column by the constants. $D_y=\begin{vmatrix}1&95\\1&0\end{vmatrix}=0-95=-95$
6. By Cramer's rule, $l=\dfrac{D_x}{D}$ and $w=\dfrac{D_y}{D}$. $l=\dfrac{-380}{-5}=76,\quad w=\dfrac{-95}{-5}=19$
7. Check: $2(76+19)=190$ and $76\div4=19$.

\text{length}=76\text{ m},\ \text{width}=19\text{ m}

**Book answer.** Length = 76 meters, Width = 19 meters

## Miscellaneous Exercise-3p. 76–77

Mixed questions on the whole unit: orders, transpose, types of matrices, products, determinants, inverses, singular matrices, and solving systems by matrix inversion and Cramer's rule (a singular coefficient matrix means no unique solution).

### Q1(i)

If $\begin{bmatrix}5&3\\2&9\end{bmatrix}^t=\begin{bmatrix}5&\frac x2\\3&9\end{bmatrix}$ then $x=$

- A. 6
- **B. 4** ← correct answer
- C. -6
- D. -4

**Why**

1. Take the transpose of the left matrix: rows become columns. $\begin{bmatrix}5&3\\2&9\end{bmatrix}^t=\begin{bmatrix}5&2\\3&9\end{bmatrix}$
2. Equal matrices have equal corresponding elements, so compare the first row, second column. $\dfrac x2=2\Rightarrow x=4$

### Q1(ii)

If $I_3=\begin{bmatrix}y&0&x\\0&z&0\\x&0&1\end{bmatrix}$ then

- A. $y=x=1$
- B. $x=z=0$
- C. $x=z=1$
- **D. $y=z=1,\ x=0$** ← correct answer

**Why**

The unit matrix $I_3$ has 1 on the main diagonal and 0 everywhere else. The diagonal entries are $y$, $z$ and $1$, so $y=z=1$. The corner entries $x$ are off the diagonal, so $x=0$. Option (b) is wrong because $z$ is on the diagonal and must be 1.

### Q1(iii)

Additive inverse of unit matrix of order 2, is

- A. $\begin{bmatrix}0&0\\0&0\end{bmatrix}$
- **B. $\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$** ← correct answer
- C. $\begin{bmatrix}0&1\\1&0\end{bmatrix}$
- D. $\begin{bmatrix}1&0\\0&-1\end{bmatrix}$

**Why**

The additive inverse of $A$ is $-A$ (change every sign). For $I_2=\begin{bmatrix}1&0\\0&1\end{bmatrix}$ this gives $-I_2=\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$, and $I_2+(-I_2)=O$. Option (a) is the additive identity, not the additive inverse.

### Q1(iv)

Multiplicative inverse of a null matrix of order 2, is

- A. $\begin{bmatrix}0&0\\0&0\end{bmatrix}$
- B. $\begin{bmatrix}0\\0\end{bmatrix}$
- C. $[0\ \ 0]$
- **D. impossible** ← correct answer

**Why**

For the null matrix $O_2$ the determinant is $0\times0-0\times0=0$. A matrix with determinant 0 is singular and has no inverse (also $O\,X=O\neq I$ for every $X$). So the multiplicative inverse is impossible.

### Q1(v)

$A$ is a symmetric matrix if

- A. $A^t\neq A$
- B. $(A^t)^t\neq-A$
- C. $(A^t)^t=-A$
- **D. $(A^t)^t=A^t$** ← correct answer

**Why**

A matrix is symmetric when $A=A^t$. Since $(A^t)^t=A$ always, the statement $(A^t)^t=A^t$ becomes $A=A^t$, which is the definition. Option (c) would say $A=-A$, which only holds for the null matrix.

### Q1(vi)

$\begin{bmatrix}\frac12\end{bmatrix}+\begin{bmatrix}0\\0\end{bmatrix}=$

- A. $\begin{bmatrix}\frac12\end{bmatrix}$
- B. $\begin{bmatrix}1\\2\end{bmatrix}$
- C. $\begin{bmatrix}\frac12&0\\0&0\end{bmatrix}$
- **D. impossible** ← correct answer

**Why**

The first matrix has order 1-by-1 (one entry, the fraction $\frac12$) and the second has order 2-by-1. Matrices can be added only if their orders are the same, so the sum is impossible.

### Q1(vii)

Order of matrix $A$ is 1-by-2 and order of matrix $B$ is 2-by-3 then order of $AB$ is

- **A. 1-by-3** ← correct answer
- B. 3-by-1
- C. 2-by-2
- D. 3-by-2

**Why**

Columns of $A$ (2) equal rows of $B$ (2), so $AB$ exists. Its order is (rows of $A$)-by-(columns of $B$) = 1-by-3.

### Q1(viii)

If $AB=B$, then $A=\dots$

- **A. $I$** ← correct answer
- B. $A^{-1}$
- C. $B$
- D. $B^{-1}$

**Why**

Multiplying a matrix by the identity matrix leaves it unchanged: $IB=B$. So $AB=B$ is satisfied by $A=I$ (when $B$ is non-singular, multiplying both sides by $B^{-1}$ gives $A=I$).

### Q1(ix)

$\begin{bmatrix}15\\25\end{bmatrix}\times[3\ \ 2]=$

- A. $[95]$
- B. $\begin{bmatrix}45\\50\end{bmatrix}$
- C. $[45\ \ 50]$
- **D. $\begin{bmatrix}45&30\\75&50\end{bmatrix}$** ← correct answer

**Why**

1. A 2-by-1 matrix times a 1-by-2 matrix gives a 2-by-2 matrix. Multiply every element of the column by every element of the row. $\begin{bmatrix}15\times3&15\times2\\25\times3&25\times2\end{bmatrix}=\begin{bmatrix}45&30\\75&50\end{bmatrix}$

### Q1(x)

If $|T|=-1$ then $T^{-1}=$

- A. $-T$
- B. $\operatorname{adj}T$
- **C. $-\operatorname{adj}T$** ← correct answer
- D. $T$

**Why**

1. Use $T^{-1}=\dfrac{1}{|T|}\operatorname{adj}T$. $T^{-1}=\dfrac1{-1}\operatorname{adj}T=-\operatorname{adj}T$

### Q1(xi)

Matrix equation for $y+x=144+y$ and $x+2y=x+13$ is

- A. $\begin{bmatrix}1&1\\1&2\end{bmatrix}\times\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}144\\13\end{bmatrix}$
- B. $\begin{bmatrix}1&0\\1&2\end{bmatrix}\times\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}144\\13\end{bmatrix}$
- **C. $\begin{bmatrix}1&0\\0&2\end{bmatrix}\times\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}144\\13\end{bmatrix}$** ← correct answer
- D. $\begin{bmatrix}1&0\\0&2\end{bmatrix}\times\begin{bmatrix}y\\x\end{bmatrix}=\begin{bmatrix}144\\13\end{bmatrix}$

**Why**

1. Simplify each equation by cancelling the same term from both sides. $y+x=144+y\Rightarrow x=144,\qquad x+2y=x+13\Rightarrow 2y=13$
2. In standard form these are $1x+0y=144$ and $0x+2y=13$, so the matrix of coefficients is $\begin{bmatrix}1&0\\0&2\end{bmatrix}$ and the variables are in the order $x,y$. $\begin{bmatrix}1&0\\0&2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}144\\13\end{bmatrix}$

### Q1(xii)

The matrix of coefficients for $x-y=3$, is

- A. $[3]$
- **B. $[1\ \ -1]$** ← correct answer
- C. $\begin{bmatrix}x\\y\end{bmatrix}$
- D. $\begin{bmatrix}1\\-1\end{bmatrix}$

**Why**

The matrix of coefficients lists the coefficients of $x$ and $y$ in the equation $1x+(-1)y=3$. With one equation it is the single row $[1\ \ -1]$. Option (c) is the matrix of variables and (a) is the matrix of constants.

### Q1(xiii)

$[1\ \ 2]\,[3]=$

- A. $[3\ \ 6]$
- B. $\begin{bmatrix}3\\6\end{bmatrix}$
- C. $[5]$
- **D. impossible** ← correct answer

**Why**

$[1\ \ 2]$ is 1-by-2 and $[3]$ is 1-by-1. The number of columns of the first (2) is not equal to the number of rows of the second (1), so the product is impossible.

### Q1(xiv)

If $A$ and $B$ are two matrices, conformable for the product $AB$ then $(AB)^t=$

- A. $A^tB^t$
- B. $(BA)^t$
- **C. $B^tA^t$** ← correct answer
- D. $AB$

**Why**

The transpose of a product reverses the order: $(AB)^t=B^tA^t$ (checked in Exercise 3.2, Q10(x)). Option (a) keeps the order, which is wrong in general (it may not even be defined).

### Q1(xv)

If $\begin{bmatrix}-3&5\\-3&x-1\end{bmatrix}$ is singular matrix, then $x=$

- A. 4
- **B. 6** ← correct answer
- C. -6
- D. -4

**Why**

1. A singular matrix has determinant 0. $\begin{vmatrix}-3&5\\-3&x-1\end{vmatrix}=(-3)(x-1)-5(-3)=-3x+3+15=18-3x=0$
2. Solve. $3x=18\Rightarrow x=6$

### Q1(xvi)

If $\operatorname{adj}A=\begin{bmatrix}5&6\\2&3\end{bmatrix}$ then $|A|=$

- A. $|\operatorname{adj}A|$
- B. $|A^t|$
- C. $|-A|$
- **D. all a, b, c** ← correct answer

**Why**

1. For a 2-by-2 matrix, $\operatorname{adj}A$ has the same determinant as $A$ (the products $ad$ and $bc$ are just rearranged). Here: $|\operatorname{adj}A|=15-12=3=|A|$
2. Also $|A^t|=|A|$ (the transpose keeps $ad-bc$) and $|-A|=(-a)(-d)-(-b)(-c)=ad-bc=|A|$ for order 2. So (a), (b) and (c) are all equal to $|A|$.

### Q2

If $P=\begin{bmatrix}5&-1\\2&-4\end{bmatrix}$, then show that $PP^{-1}=P^{-1}P=I$.

**Solution**

1. Determinant of $P$. $|P|=5(-4)-(-1)(2)=-20+2=-18\neq0$
2. Adjoint: swap $5$ and $-4$, change the signs of $-1$ and $2$. $\operatorname{adj}P=\begin{bmatrix}-4&1\\-2&5\end{bmatrix}$
3. Inverse. $P^{-1}=\dfrac1{-18}\begin{bmatrix}-4&1\\-2&5\end{bmatrix}=\dfrac1{18}\begin{bmatrix}4&-1\\2&-5\end{bmatrix}$
4. Compute $PP^{-1}$. $PP^{-1}=\dfrac1{18}\begin{bmatrix}5\times4+(-1)\times2&5\times(-1)+(-1)\times(-5)\\2\times4+(-4)\times2&2\times(-1)+(-4)\times(-5)\end{bmatrix}=\dfrac1{18}\begin{bmatrix}18&0\\0&18\end{bmatrix}=I$
5. Compute $P^{-1}P$. $P^{-1}P=\dfrac1{18}\begin{bmatrix}4\times5+(-1)\times2&4\times(-1)+(-1)\times(-4)\\2\times5+(-5)\times2&2\times(-1)+(-5)\times(-4)\end{bmatrix}=\dfrac1{18}\begin{bmatrix}18&0\\0&18\end{bmatrix}=I$
6. Hence $PP^{-1}=P^{-1}P=I$.

### Q3

Solve: $5x-4=y$ ; $2y+8=10x$, by Matrix Inversion Method if possible.

**Solution**

1. Arrange both equations in the form $ax+by=c$. $5x-y=4,\quad -10x+2y=-8$
2. Matrix form $AX=B$. $\begin{bmatrix}5&-1\\-10&2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}4\\-8\end{bmatrix}$
3. Find $|A|$. $|A|=5(2)-(-1)(-10)=10-10=0$
4. $A$ is singular, so $A^{-1}$ does not exist and the matrix inversion method cannot be used. (The second equation is $-2$ times the first, so the two equations represent the same line and there is no unique solution.)

\text{impossible: the matrix of coefficients is singular}

**Book answer.** impossible, matrix of coefficient is singular

### Q4

Use Cramer's rule for solution of $5x+2y=19$ and $10x+4y=38$, if possible.

**Solution**

1. Matrix of coefficients and the determinant $D$. $D=\begin{vmatrix}5&2\\10&4\end{vmatrix}=20-20=0$
2. Cramer's rule gives $x=\dfrac{D_x}{D}$ and $y=\dfrac{D_y}{D}$, which needs $D\neq0$. Since $D=0$ the rule cannot be used.
3. The second equation is twice the first, so they are one line and there is no unique solution.

\text{impossible: }D=0

**Book answer.** impossible, matrix of coefficient is singular

### Q5

The daily sum of labour and the material costs of Haani's and Massab's Home Industries are Rs.20,000 and Rs.40,000 respectively. If labour and the material rate, for both the Home Industries is same but Haani's Home Industry has 6 workers who make 80 items and Massab's Home Industry has 12 workers who make 160 items, find the labour and the material cost.

**Solution**

1. Let the labour cost be Rs.$x$ per worker and the material cost Rs.$y$ per item. The daily cost is (workers)$\times x$ + (items)$\times y$.
2. Haani's Home Industry (6 workers, 80 items) and Massab's (12 workers, 160 items). $6x+80y=20000,\quad 12x+160y=40000$
3. Matrix form $AX=B$. $\begin{bmatrix}6&80\\12&160\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}20000\\40000\end{bmatrix}$
4. Determinant. $|A|=6(160)-80(12)=960-960=0$
5. $A$ is singular, so neither the inverse method nor Cramer's rule works. The second equation is exactly twice the first (Massab's industry is just double Haani's), so it gives no new information: there are many pairs $(x,y)$ and the two rates cannot be found separately.

\text{impossible: the matrix of coefficients is singular}

**Book answer.** impossible, matrix of coefficient is singular

## FBISE 2026 questions

Questions from the FBISE SSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### FBISE SSC-II 2026 Annual I, Set B, MCQ 3 · 1 mark

If $A = \begin{bmatrix}1&0\\2&1\end{bmatrix}$ and $B = \begin{bmatrix}3&1\\2&4\end{bmatrix}$, then $AB$ is:

- **A. \begin{bmatrix}3&1\\8&6\end{bmatrix}** ← correct answer
- B. \begin{bmatrix}5&4\\8&6\end{bmatrix}
- C. \begin{bmatrix}3&1\\4&5\end{bmatrix}
- D. \begin{bmatrix}1&3\\2&4\end{bmatrix}

**Why**

1. Multiply row by column: each element of $AB$ is the sum of products of a row of $A$ with a column of $B$. $AB=\begin{bmatrix}1\times3+0\times2&1\times1+0\times4\\2\times3+1\times2&2\times1+1\times4\end{bmatrix}=\begin{bmatrix}3&1\\8&6\end{bmatrix}$

Option C has the right first row but the wrong second row. Its second row $[4\ \ 5]$ does not come from $[2\ \ 1]$ times $B$, which gives $[2\times3+1\times2\ \ \ 2\times1+1\times4]=[8\ \ 6]$.

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (ii) · 4 marks

Find the inverse of the matrix, if possible. $\begin{bmatrix}1&2\\3&4\end{bmatrix}$

**Solution**

The inverse $A^{-1}=\dfrac{1}{|A|}\operatorname{adj}A$ exists only when $A$ is square and $|A|\neq0$.

1. Find the determinant. $|A|=1\times4-2\times3=4-6=-2\neq0$
2. The determinant is not zero, so $A$ is nonsingular and the inverse exists. Find the adjoint: swap the main diagonal elements and change the signs of the other two. $\operatorname{adj}A=\begin{bmatrix}4&-2\\-3&1\end{bmatrix}$
3. Divide the adjoint by the determinant. $A^{-1}=\dfrac{1}{-2}\begin{bmatrix}4&-2\\-3&1\end{bmatrix}=\begin{bmatrix}-2&1\\\tfrac32&-\tfrac12\end{bmatrix}$
4. Check with $AA^{-1}$. $AA^{-1}=\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}-2&1\\\tfrac32&-\tfrac12\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}=I$

A^{-1}=\begin{bmatrix}-2&1\\\tfrac32&-\tfrac12\end{bmatrix}

### FBISE SSC-II 2026 Annual I, Set D, MCQ 3 · 1 mark

If $A$ is a matrix of order $2 \times 3$ and $B$ is a matrix of order $3 \times 2$, then order of $AB$ is:

- **A. $2 \times 2$** ← correct answer
- B. $3 \times 3$
- C. $2 \times 3$
- D. $3 \times 2$

**Why**

The product exists because the columns of $A$ (3) equal the rows of $B$ (3). The order of $AB$ is (rows of $A$) $\times$ (columns of $B$) $=2\times2$.

Option B, $3\times3$, is the order of $BA$, which is a different product because $AB\neq BA$ in general.

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (ii) · 4 marks

Find the inverse of the matrix, if possible. $\begin{bmatrix}3&-1\\2&1\end{bmatrix}$

**Solution**

The inverse $A^{-1}=\dfrac{1}{|A|}\operatorname{adj}A$ exists only when $A$ is square and $|A|\neq0$.

1. Find the determinant. $|A|=3\times1-(-1)\times2=3+2=5\neq0$
2. The determinant is not zero, so $A$ is nonsingular and the inverse exists. Find the adjoint: swap the main diagonal elements and change the signs of the other two. $\operatorname{adj}A=\begin{bmatrix}1&1\\-2&3\end{bmatrix}$
3. Divide the adjoint by the determinant. $A^{-1}=\dfrac15\begin{bmatrix}1&1\\-2&3\end{bmatrix}=\begin{bmatrix}\tfrac15&\tfrac15\\-\tfrac25&\tfrac35\end{bmatrix}$
4. Check with $AA^{-1}$. $AA^{-1}=\dfrac15\begin{bmatrix}3&-1\\2&1\end{bmatrix}\begin{bmatrix}1&1\\-2&3\end{bmatrix}=\dfrac15\begin{bmatrix}5&0\\0&5\end{bmatrix}=I$

A^{-1}=\dfrac15\begin{bmatrix}1&1\\-2&3\end{bmatrix}

### FBISE SSC-II 2026 Annual I, Set M, MCQ 8 · 1 mark

If $A = \begin{bmatrix}2&1\\0&3\end{bmatrix}$ then $AA$ is:

- **A. \begin{bmatrix}4&5\\0&9\end{bmatrix}** ← correct answer
- B. \begin{bmatrix}4&2\\0&6\end{bmatrix}
- C. \begin{bmatrix}2&1\\0&3\end{bmatrix}
- D. \begin{bmatrix}6&1\\0&9\end{bmatrix}

**Why**

1. $AA=A^2$: multiply row by column. $AA=\begin{bmatrix}2\times2+1\times0&2\times1+1\times3\\0\times2+3\times0&0\times1+3\times3\end{bmatrix}=\begin{bmatrix}4&5\\0&9\end{bmatrix}$

Squaring each element separately gives $\begin{bmatrix}4&1\\0&9\end{bmatrix}$, which is not matrix multiplication. Option B is $2A$, the result of adding $A$ to itself.

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (vi) · 4 marks

Find the inverse of the matrix, if possible. $\begin{bmatrix}5&-2\\3&1\end{bmatrix}$

**Solution**

The inverse $A^{-1}=\dfrac{1}{|A|}\operatorname{adj}A$ exists only when $A$ is square and $|A|\neq0$.

1. Find the determinant. $|A|=5\times1-(-2)\times3=5+6=11\neq0$
2. The determinant is not zero, so $A$ is nonsingular and the inverse exists. Find the adjoint: swap the main diagonal elements and change the signs of the other two. $\operatorname{adj}A=\begin{bmatrix}1&2\\-3&5\end{bmatrix}$
3. Divide the adjoint by the determinant. $A^{-1}=\dfrac1{11}\begin{bmatrix}1&2\\-3&5\end{bmatrix}=\begin{bmatrix}\tfrac1{11}&\tfrac2{11}\\-\tfrac3{11}&\tfrac5{11}\end{bmatrix}$
4. Check with $AA^{-1}$. $AA^{-1}=\dfrac1{11}\begin{bmatrix}5&-2\\3&1\end{bmatrix}\begin{bmatrix}1&2\\-3&5\end{bmatrix}=\dfrac1{11}\begin{bmatrix}11&0\\0&11\end{bmatrix}=I$

A^{-1}=\dfrac1{11}\begin{bmatrix}1&2\\-3&5\end{bmatrix}

## Exam focus

1. Find the inverse of a 2-by-2 matrix, if possible: $|A|$, $\operatorname{adj}A$, then $A^{-1}=\dfrac1{|A|}\operatorname{adj}A$. (short) Asked in all three 2026 sets (Set B Q.2 (ii), Set D Q.2 (ii), Set M Q.2 (vi)), 4 marks each. Always check $|A|\neq0$ first and say 'not possible' when it is zero. Go to answer
2. Multiply two 2-by-2 matrices (row by column) and give the order of a product. (mcq) Set B MCQ 3, Set D MCQ 3 and Set M MCQ 8 were all matrix products or the order of a product (1 mark each). Go to answer
3. State when $AB$ exists and write its order: (rows of $A$)-by-(columns of $B$). (mcq) Set D MCQ 3 asked the order of $AB$; the book's review MCQs 1(vii) and 1(xiii) test the same rule. Go to answer
4. Identify singular matrices and find unknowns that make a matrix singular ($|A|=0$). (short) Every inverse question in 2026 begins with the determinant test; the book practises it in Exercise 3.3 Q.1 and Review Q.1(xv). Go to answer
5. Solve two linear equations by the matrix inversion method, writing $AX=B$ and $X=A^{-1}B$. (long) No 2026 question came from this topic in the matrices unit, but it is the main use of the inverse in the book (Exercise 3.3 Q.7 (a)) and a likely long question. Go to answer
6. Solve two linear equations by Cramer's rule. (long) Not asked from unit 3 in 2026 (the Cramer-type questions printed in the papers had complex coefficients). The book gives it in Exercise 3.3 Q.7 (b), so it stays a likely long question. Go to answer
7. Form two equations from a word problem, then solve them with matrices. (problem) Exercise 3.4 carries eight such problems and the unit's last learning outcome is applying matrices to real situations. None was set in 2026, so prepare the method. Go to answer

