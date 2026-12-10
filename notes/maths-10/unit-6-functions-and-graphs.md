# Mathematics, Class 10 — Functions and graphs

*Class 10 Mathematics, unit 6, book pages 115–139*


Part of **[Mathematics, Class 10](https://fbisefold.vercel.app/maths-10)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/maths-10/unit-6-functions-and-graphs>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

A function is a rule that gives exactly one output for every allowed input. This unit starts from the Cartesian product and relations, defines a function and its types (into, onto, one-one, injective and bijective), and shows how to evaluate functions, combine them, compose them and find their inverses. It then draws and reads the graphs of constant, linear, identity, absolute value, quadratic, cubic, square root, reciprocal, exponential and power functions, solves a linear and a quadratic equation together by graphs, finds the gradient of a curve from a tangent, and applies all this to real-life problems.

### Learning outcomes (9)

- Recognise a function as a rule of correspondence and find the domain and range of a function.
- Identify the types of functions (into, onto, one-to-one, injective, surjective and bijective) by using Venn diagrams.
- Determine the value of a function and perform operations on functions.
- Find the inverse of a function.
- Formulate composite functions as fg(x) = f(g(x)) .
- Identify, sketch and interpret graphs of the constant function, identity function, linear and non-linear functions, the absolute valued function and functions of the type y = x^{n} , where n is a positive or negative integer and x > 0 .
- Determine the gradient of a curve through a tangent line.
- Solve a system of one linear and one quadratic equation graphically.
- Solve real-life problems related to functions.

## 6.1 Functions as machines

Every machine needs some input to do its job. At a shop counter the cashier enters the prices of the items into the calculating machine, the machine carries out its work, and it prints a bill. The bill is the **output**. So every output is related to some input.

A calculator is also a machine. You enter some values, it performs a process on them, and it gives the result. In this way a **function** is a rule that turns an input into an output.


![Block diagram: input (independent quantity) goes into a process box and the output (dependent quantity) comes out.](images/unit-6-functions-and-graphs-fig01.svg)

*A machine takes an input, applies a process (the rule) and gives an output. The input is the independent quantity and the output is the dependent quantity.*


- **Independent quantity** — The input that is chosen or entered (it is the x of a function y = f(x)).
- **Dependent quantity** — The output, whose value depends on the input (it is the y of y = f(x)).

> **Intuition**
> Think of the bill at the counter: the total you pay depends on the prices you entered. The prices are the inputs, the rule is adding them up, and the total is the output. The rest of the unit makes this idea exact with sets, arrow diagrams and graphs.
>

## 6.1 Cartesian product and binary relations

To describe a function exactly we first need ordered pairs. An **ordered pair** (x, y) is a pair in which the order matters: x is the first element and y is the second.

- **Cartesian product** — The Cartesian product of two non-empty sets A and B, written A × B (read as “A cross B”), is the set of all ordered pairs (x, y) such that x ∈ A and y ∈ B.

> A × B = {(x, y) ∣ x ∈ A ∧ y ∈ B}
>

**Example.** If A = {a, b} and B = {2}, then every element of A is paired with every element of B:

> A × B = {(a, 2), (b, 2)}
>

All the subsets of A × B are

> R_{1} = { }, R_{2} = {(a, 2)}, R_{3} = {(b, 2)}, R_{4} = {(a, 2), (b, 2)}
>

> **Key fact**
> If
>
> n(A) = p
>
> and
>
> n(B) = q
>
> , then
>
> n(A × B) = pq
>
> . The number of subsets of
>
> A × B
>
> is
>
> 2^{n(A×B)} = 2^{pq}
>
> .
>

In the example p = 2 and q = 1, so A × B has pq = 2 elements and 2^{2} = 4 subsets. These are exactly R_{1}, R_{2}, R_{3}, R_{4}.

- **Binary relation** — Any subset of the Cartesian product A × B is called a binary relation (or simply a relation) from the set A to the set B. A binary relation relates an element of one set to an element of the other set.
- **Domain of a relation** — The domain of a relation R, written dom(R), is the set of the first elements of all the ordered pairs in R.
- **Range of a relation** — The range of a relation R, written ran(R), is the set of the second elements of all the ordered pairs in R.
- **Image and pre-image** — If (a, 2) ∈ R, then 2 is the **image** of a and a is a **pre-image** of 2.

All four subsets R_{1} to R_{4} above are binary relations from A to B. For the relation R_{4} = {(a, 2), (b, 2)}:

> dom(R_{4}) = {a, b}, ran(R_{4}) = {2}
>

In R_{4} the number 2 is the image of a and also the image of b, while a and b are both pre-images of 2.


![Arrow diagram from A = {a, b} to B = {2}: a goes to 2 and b goes to 2.](images/unit-6-functions-and-graphs-fig02.svg)

*Figure 6.1: the relation R 4 from A to B as an arrow diagram. Both a and b are mapped to 2.*


> **In the exam**
> Miscellaneous Exercise 6 asks for the number of binary relations between two sets: if
>
> n(X) = 3
>
> and
>
> n(Y) = 2
>
> , the number of relations from Y to X is
>
> 2^{3×2} = 2^{6}
>
> . Always multiply the numbers of elements first and then raise 2 to that power.
>

> **What you have learnt**
> The Cartesian product of two non-empty sets A and B is the set of all ordered pairs
>
> (x, y)
>
> with
>
> x ∈ A
>
> and
>
> y ∈ B
>
> .
>

## 6.1 Function · Often examined

- **Function** — A function f from a set A to a set B is a relation (a rule or mapping) which maps **each** element of A to a **unique** element of B, so that dom f = A and there is no repetition in the first elements of the ordered pairs of f. It is written f : A → B and read as “f is a function from A to B”.

So a relation from A to B is a function when it passes two tests: (1) every element of A appears as a first element, and (2) no element of A appears as a first element more than once.

**Example (the relation R_{4}).** Take A = {a, b}, B = {2} and R_{4} = {(a, 2), (b, 2)}. Here dom(R_{4}) = {a, b} = A, and no first element is repeated. Therefore R_{4} is a function.


![Arrow diagram from A = {a, b} to B = {2}, a function.](images/unit-6-functions-and-graphs-fig03.svg)

*Figure 6.2: R 4 is a function. Each element of A has exactly one arrow, even though both arrows end at 2.*


- **Pre-image and image** — The first element of an ordered pair in a function is its **pre-image**, and the corresponding second element is its **image**. In (a, 2), a is the pre-image of 2 and 2 is the image of a.
- **Domain of a function** — The set containing the first element of each ordered pair in the function.
- **Range of a function** — The set containing the second element of each ordered pair in the function.

> **Key fact**
> If
>
> f
>
> is a function from A to B, that is
>
> f : A → B
>
> , then B is called the
>
> co-domain
>
> of
>
> f
>
> , and the range of
>
> f
>
> is a subset of the co-domain.
>

> **Check point**
> Every element of A must have an arrow leaving it, and only one. Two arrows may arrive at the same element of B (as in
>
> R_{4}
>
> ), and some elements of B may receive no arrow at all.
>

**Check point: why are R_{1}, R_{2} and R_{3} not functions?** Using the sets of the previous section:

- R_{1} = { } has an empty domain, but A = {a, b} , so dom(R_{1}) = A . No element of A has an image.
- R_{2} = {(a, 2)} has dom(R_{2}) = {a} = A , because b has no image.
- R_{3} = {(b, 2)} has dom(R_{3}) = {b} = A , because a has no image.

> **Thinking corner**
> Every function is a relation, because a function is a subset of
>
> A × B
>
> . But a relation need not be a function, as
>
> R_{1}
>
> ,
>
> R_{2}
>
> and
>
> R_{3}
>
> show. So the converse is not true.
>

#### Example 1

If A = set of the first three natural numbers and B = set of prime factors of 6, is f = {(1, 2), (2, 3), (3, 2)} a function from A to B?

1. List the two sets. A = {1, 2, 3}, B = {2, 3}
2. Check that f is a subset of A × B: every first element is in A and every second element is in B. It is.
3. Check the domain: the first elements are 1, 2, 3. dom f = {1, 2, 3} = A
4. Check repetition: the first elements 1, 2, 3 are all different, so none is repeated.

f is a function from A to B

#### Example 2

Which of the relations indicated by the given figures are functions? 

![Six arrow diagrams f, g, h, t, p and q. f, g and h give every element of the first set one arrow. t has two arrows from 0 and none from 2. p has none from b. q has two arrows from b.](images/unit-6-functions-and-graphs-fig04.svg)

*The six relations of Example 2. In t , p and q the faulty element or arrow is drawn in the accent colour.*


1. **f**: the domain is {0, 2, 4}, which is all of A, and each of 0, 2, 4 has exactly one arrow (0 to 7, 2 to 9, 4 to 7). So f is a function.
2. **g**: every element of C has exactly one arrow (0 to 7, 2 to 7, 4 to 5). So g is a function.
3. **h**: every element of X has exactly one arrow (0 to 7, 2 to 9, 4 to 5). So h is a function.
4. **t**: dom(t) = P because 2 has no image in Q, and 0 is repeated because it is mapped to two elements, 7 and 9 of Q. So t is not a function.
5. **p**: dom(p) = L because b has no image in M. So p is not a function.
6. **q**: although dom(q) = S, the element b is repeated because it is the pre-image of two elements, 2 and 3, of T. So q is not a function.

f, g, h are functions; t, p, q are not

> **Tip**
> To test an arrow diagram, run down the left oval one element at a time. A function needs
>
> exactly one arrow
>
> from every element on the left. No arrow means the domain is too small. Two arrows means a repeated first element.
>

> **What you have learnt**
> A function
>
> f
>
> from a set A to a set B is a relation, rule or mapping which maps each element of A to a unique element of B.
>

## 6.1 Types of functions · Often examined

The **range** of a function is needed to identify its type. For any two non-empty sets A and B, a function f : A → B is one of the following five types.

### Into function

- **Into function** — A function f : A → B is **into** if there is at least one element in B which is not an image of any element of A. That is, range(f) ⊂ B.

In the arrow diagram, f = {(a, 1), (b, 4), (c, 3)} is an into function, because 2 in B has no arrow arriving at it.


![Arrow diagram from A = {a, b, c} to B = {1, 2, 3, 4}: a to 1, b to 4, c to 3. Element 2 receives no arrow.](images/unit-6-functions-and-graphs-fig05.svg)

*Figure 6.3: an into function. The element 2 of B (accent) is not the image of any element of A.*


> **Key fact**
> In an into function,
>
> range f = B
>
> .
>

### Onto function

- **Onto function** — A function f : A → B is **onto** if every element of B is the image of at least one element of A. That is, range(f) = B. An onto function is also called a **surjective** function.

In the arrow diagram, f = {(a, 1), (b, 2), (c, 2)} is an onto function: both 1 and 2 receive an arrow.


![Arrow diagram from A = {a, b, c} to B = {1, 2}: a to 1, b to 2, c to 2.](images/unit-6-functions-and-graphs-fig06.svg)

*Figure 6.4: an onto function. Every element of B receives at least one arrow.*


### One-to-one function

- **One-to-one function** — A function f : A → B is **one-to-one** if distinct elements of A have distinct images in B.

In the arrow diagram, f = {(a, 2), (b, 4), (c, 1)} is a one-to-one function.


![Arrow diagram from A = {a, b, c} to B = {1, 2, 3, 4}: a to 2, b to 4, c to 1.](images/unit-6-functions-and-graphs-fig07.svg)

*Figure 6.5: a one-to-one function. No element of B receives two arrows.*


> **Points to ponder**
> One-to-one is written as
>
> one-one
>
> or simply
>
> 1-1
>
> . There should be no repetition in the second elements of the ordered pairs of a 1-1 function. The range of a one-one function may not be equal to B.
>

### Injective function

- **Injective function** — A function which is **into** as well as **1-1** is called an injective function.

In the diagram of Figure 6.5, f = {(a, 2), (b, 4), (c, 1)} is an injective function (it is one-one, and 3 has no arrow, so it is into).

### Bijective function

- **Bijective function** — A function which is both **onto** and **1-1** is called a bijective function. A bijective function shows a one-one correspondence between the elements of the two sets.

In the arrow diagram, f = {(a, 2), (b, 1), (c, 3)} is a bijective function.


![Arrow diagram from A = {a, b, c} to B = {1, 2, 3}: a to 2, b to 1, c to 3.](images/unit-6-functions-and-graphs-fig08.svg)

*Figure 6.6: a bijective function. Each element of B receives exactly one arrow.*


**The five types of function**

| Type | Test on the arrow diagram | Range |
| --- | --- | --- |
| Into | some element of B receives no arrow | range ⊂ B, range = B |
| Onto (surjective) | every element of B receives an arrow | range = B |
| One-one (1-1) | no element of B receives two arrows | may differ from B |
| Injective | one-one and into | range = B |
| Bijective | one-one and onto | range = B |

#### Example 3

If A = {2, 3, 5} and B = {a, e, i, o, u}, which of the following relations from A to B are functions? Also tell the type of function. (i) R_{1} = {(2, i), (2, o), (5, u), (3, e)} (ii) R_{2} = {(3, i), (2, o), (5, i)} (iii) R_{3} = {(2, u), (5, i), (3, o)}. Is it possible to have a function from A onto B?

#### (i) R_{1}

1. Find the domain. dom(R_{1}) = {2, 3, 5} = A
2. The first element 2 is repeated (it is paired with both i and o). So R_{1} is **not a function**.

#### (ii) R_{2}

1. Find the domain. dom(R_{2}) = {2, 3, 5} = A
2. No first element is repeated, so R_{2} is a function.
3. Find the range. range(R_{2}) = {i, o} ⊂ B
4. The range is a proper subset of B, so R_{2} is an **into function**. (The second element i is repeated, so it is not one-one.)

#### (iii) R_{3}

1. Find the domain. dom(R_{3}) = {2, 3, 5} = A
2. No first element is repeated, so R_{3} is a function.
3. Find the range. range(R_{3}) = {i, o, u} ⊂ B
4. So R_{3} is into. No second element is repeated, so R_{3} is also one-one.
5. A function that is into and one-one is injective. So R_{3} is an **injective function**.

#### Onto function from A to B

n(A) = 3 and n(B) = 5. A function gives at most one image for each element of A, so its range has at most 3 elements. It can never fill the 5 elements of B. Hence a function from A **onto** B is not possible.

R_{1} not a function; R_{2} into; R_{3} injective; no onto function from A to B

#### Worked example: classify a function and find the mistake

Let A = {1, 2, 3, 4}, B = {p, q, r} and f = {(1, p), (2, q), (3, p), (4, r)}. (a) Show that f is a function and name its type. (b) A student says “f is one-one because every element of B receives an arrow”. Find the mistake. (c) Which function g from A^{′} = {1, 2, 3} to B is bijective? 

![Two arrow diagrams. f from {1,2,3,4} to {p,q,r}: 1 to p, 2 to q, 3 to p, 4 to r. g from {1,2,3} to {p,q,r}: 1 to p, 2 to q, 3 to r.](images/unit-6-functions-and-graphs-fig09.svg)

*The function f (left) is onto but not one-one: the two arrows to p are in the accent colour. The function g (right) is bijective.*


#### (a) Is f a function, and of which type?

1. Check the domain and repetition. The first elements are 1, 2, 3, 4, which is all of A, and none is repeated. So f is a function. dom f = {1, 2, 3, 4} = A
2. Find the range and compare it with B. range(f) = {p, q, r} = B
3. The range equals B, so f is onto (surjective).
4. The second element p is repeated, because 1 and 3 both go to p. So f is not one-one, and hence not bijective.

#### (b) The mistake

“Every element of B receives an arrow” tests **onto**, not one-one. To test one-one, check that **no element of B receives two arrows**. Here p receives two arrows (from 1 and from 3), drawn in the accent colour, so f is onto but not one-one.

#### (c) A bijective function

1. A bijective function must be one-one and onto, so each element of B gets exactly one arrow. This needs n(A^{′}) = n(B) = 3, which is true.
2. Pair the elements one by one. g = {(1, p), (2, q), (3, r)}
3. Check: all first elements are different, and the range is {p, q, r} = B.

f is onto but not one-one; g = {(1, p), (2, q), (3, r)} is bijective

> **In the exam**
> To name the type, ask three questions in order. (1) Is it a function at all (one arrow from every element of A)? (2) Is the range equal to B (onto) or smaller (into)? (3) Does any element of B receive two arrows (not one-one)? Bijective needs one-one
>
> and
>
> onto.
>

> **What you have learnt**
> A function
>
> f : A → B
>
> is into if
>
> range(f) ⊂ B
>
> , onto if
>
> range(f) = B
>
> , one-one if unique elements of A have unique images in B, injective if it is both into and one-one, and bijective if it is both onto and one-one. Every bijective function has a one-one correspondence between its elements.
>

## 6.1 Evaluating a function · Often examined

A function is usually written as y = f(x), where y is the **dependent variable** and x is the **independent variable**. It is read as “y is a function of x” or simply “y is equal to f of x”. The value of y depends upon the value of x.

- **Evaluation of a function** — The process of finding the value of the dependent variable by substituting a specific value of the independent variable.

#### Example 4

Find the value of f(x) = −2x^{3} + x^{2} at (i) f(−1) (ii) f(t) (iii) f (−(1)/(2)) (iv) f(x + 2).

**(i)**

1. (i) Substitute x = −1 in f(x) = −2x^{3} + x^{2}. f(−1) = −2(−1)^{3} + (−1)^{2} = −2(−1) + 1 = 3

**(ii)**

1. (ii) Replace x by t in f(x). f(t) = −2(t)^{3} + (t)^{2} = −2t^{3} + t^{2}

**(iii)**

1. (iii) Substitute x = −(1)/(2). f (−(1)/(2)) = −2 (−(1)/(2))^{3} + (−(1)/(2))^{2} = −2 (−(1)/(8)) + (1)/(4) = (1)/(4) + (1)/(4) = (1)/(2)

**(iv)**

1. (iv) Replace x by x + 2 in f(x). f(x + 2) = −2(x + 2)^{3} + (x + 2)^{2}
2. Expand (x + 2)^{3} = x^{3} + 6x^{2} + 12x + 8 and (x + 2)^{2} = x^{2} + 4x + 4. f(x + 2) = −2(x^{3} + 6x^{2} + 12x + 8) + (x^{2} + 4x + 4)
3. Multiply out and collect like terms. f(x + 2) = −2x^{3} − 12x^{2} − 24x − 16 + x^{2} + 4x + 4 = −2x^{3} − 11x^{2} − 20x − 12

f(−1) = 3, f(t) = −2t^{3} + t^{2}, f (−(1)/(2)) = (1)/(2), f(x + 2) = −2x^{3} − 11x^{2} − 20x − 12

> **Misprint**
> In the book's working of part (iv) the first line is printed with a plus sign before
>
> 2(x + 2)^{3}
>
> . It should be
>
> −2(x + 2)^{3}
>
> , as written above. The final answer in the book is correct.
>

#### Example 5

The value of a photocopy machine t years after its purchase is given by V(t) = 9500 − 860t dollars. Find (i) V(5) and tell what it means, (ii) t when V(t) = 6920 and explain what it represents.

#### (i)

1. Put t = 5. V(5) = 9500 − 860 × 5 = 9500 − 4300 = 5200
2. So the value of the machine after 5 years will be 5200 dollars.

#### (ii)

1. Put V(t) = 6920 and solve the equation for t. 6920 = 9500 − 860t
2. Move 860t to the left and 6920 to the right. 860t = 9500 − 6920 = 2580
3. Divide by 860. t = (2580)/(860) = 3
4. So the value of the machine will be 6920 dollars after 3 years.

V(5) = 5200 dollars; t = 3 years

> **Tip**
> Evaluating means **replace every
>
> x
>
> ** by the given input, put brackets round it, and then simplify. In part (iv) the input is the whole expression
>
> x + 2
>
> , so the brackets matter. In a word problem, a given output (
>
> V(t) = 6920
>
> ) gives an equation to solve for the input.
>

> **What you have learnt**
> The process of finding the value of the dependent variable by substituting any specific value of the independent variable is called evaluation of a function.
>

## 6.2 Operations on functions · Often examined

Operations on functions are ways of combining functions to create new functions. Some common operations on two functions $f(x)$ and $g(x)$ are as follows.

### Addition, subtraction, multiplication and division

**The four operations on functions**

| Operation | Rule | Example with the given functions |
| --- | --- | --- |
| Addition | $(f+g)(x)=f(x)+g(x)$ | $f=x^2,\ g=2x$: $(f+g)(x)=x^2+2x$ |
| Subtraction | $(f-g)(x)=f(x)-g(x)$ | $f=2x^2+3x,\ g=x^2-2x$: $(f-g)(x)=(2x^2+3x)-(x^2-2x)=x^2+5x$ |
| Multiplication | $(f\times g)(x)=f(x)\times g(x)$ | $f=x^2,\ g=-2x$: $(f\times g)(x)=x^2\times(-2x)=-2x^3$ |
| Division | $(f\div g)(x)=f(x)\div g(x)$, where $g(x)\ne0$ | $f=x^2,\ g=2x$: $(f\div g)(x)=\dfrac{x^2}{2x}=\dfrac{x}{2}$ |

> **Common mistake**
> In a subtraction such as
>
> (2x^2+3x)-(x^2-2x)
>
> the minus sign changes
>
> every
>
> sign inside the second bracket:
>
> 2x^2+3x-x^2+2x=x^2+5x
>
> . Writing
>
> -x^2-2x
>
> for the second bracket is a common error. In division,
>
> g(x)
>
> must not be zero.
>

### Composition of functions

- **Composition of functions** — The composition of $f(x)$ and $g(x)$ is a function denoted by $f\circ g$ (written “fog”) and defined as $(f\circ g)(x)=f(g(x))$.

In other words, the output of the inner function $g(x)$ becomes the input of the outer function $f(x)$.

> (f\circ g)(x)=f(g(x))
>

**Example.** If $f(x)=x^2$ and $g(x)=2x-1$, then

> (f\circ g)(x)=f(g(x))=f(2x-1)=(2x-1)^2=4x^2-4x+1
>

First $g$ was applied to $x$, which gave $2x-1$, and then applied $f$ to this result, which gave $(2x-1)^2$. Likewise, to find $(g\circ f)(x)$ the function $f(x)$ is the input of the outer function $g$:

> (g\circ f)(x)=g(f(x))=g(x^2)=2x^2-1
>

> **Key fact**
> (f\circ g)(x)
>
> and
>
> (g\circ f)(x)
>
> can simply be written as
>
> fg(x)
>
> and
>
> gf(x)
>
> . Also
>
> f(f(x))=f^2(x)
>
> and
>
> f(f^2(x))=f^3(x)
>
> .
>

> **Common mistake**
> The two compositions are in general
>
> different
>
> . In the example above
>
> (f\circ g)(x)=4x^2-4x+1
>
> but
>
> (g\circ f)(x)=2x^2-1
>
> . Always work from the inside out:
>
> f\circ g
>
> means apply
>
> g
>
> first.
>

#### Example 6

Aahil wants a new bike which costs 24000 rupees but he has only a saving of 12000 rupees. His parents have agreed to give him an additional 1000 rupees per week for doing chores. However, he also spends 500 rupees per week on snacks. How much will Aahil have as his saving after 10 weeks? Also, tell in how many weeks he will be able to save the money for getting the new bike.

1. Let $x$ be the number of weeks. Write his saving function and his spending function. $S(x)=12000+1000x,\qquad T(x)=500x$
2. The money Aahil has after $x$ weeks is the saving minus the spending. $S(x)-T(x)=12000+1000x-500x=12000+500x$
3. After 10 weeks put $x=10$. $12000+500(10)=12000+5000=17000\ \text{rupees}$
4. For the bike set the money equal to 24000 and solve for $x$. $24000=12000+500x\ \Rightarrow\ 500x=12000\ \Rightarrow\ x=\dfrac{12000}{500}=24$
5. So he can save the required amount in 24 weeks.

\text{17000 rupees after 10 weeks; 24 weeks for the bike}

#### Worked example: find the mistake in a composition

Let $f(x)=2x+3$ and $g(x)=x^2$. A student writes $(f\circ g)(x)=(2x+3)^2$. (a) Find the mistake and give the correct $(f\circ g)(x)$ and $(g\circ f)(x)$. (b) Find $(f\circ f)(x)$. (c) Check your answers at $x=1$.

#### (a) Correcting the student

1. $(f\circ g)(x)=f(g(x))$ means that $g$ is applied **first** and $f$ is applied to the result. The student applied $f$ first, which is $(g\circ f)(x)$.
2. Correct $(f\circ g)(x)$: the inner function is $g(x)=x^2$, so replace $x$ in $f$ by $x^2$. $(f\circ g)(x)=f(x^2)=2x^2+3$
3. $(g\circ f)(x)$: the inner function is $f(x)=2x+3$, so replace $x$ in $g$ by $2x+3$. $(g\circ f)(x)=g(2x+3)=(2x+3)^2=4x^2+12x+9$

#### (b) $f\circ f$

1. Put $f(x)$ into $f$ again. $(f\circ f)(x)=f(2x+3)=2(2x+3)+3=4x+9$

#### (c) Check at $x=1$

1. Direct evaluation: $g(1)=1$, so $f(g(1))=f(1)=5$. Also $f(1)=5$, so $g(f(1))=g(5)=25$, and $f(f(1))=f(5)=13$. $(f\circ g)(1)=5,\quad (g\circ f)(1)=25,\quad (f\circ f)(1)=13$
2. Formulas at $x=1$: $2(1)^2+3=5$, $4+12+9=25$ and $4+9=13$. They agree.

(f\circ g)(x)=2x^2+3,\quad (g\circ f)(x)=4x^2+12x+9,\quad (f\circ f)(x)=4x+9

> **In the exam**
> Exercise 6.2 asks you to find
>
> (f\circ g)(x)
>
> and
>
> (g\circ f)(x)
>
> for many pairs, and to find
>
> x
>
> when
>
> (f\circ g)(x)=(g\circ f)(x)
>
> . After each answer, test it with one easy number as above.
>

> **What you have learnt**
> For any two functions
>
> f
>
> and
>
> g
>
> :
>
> (f+g)(x)=f(x)+g(x)
>
> ,
>
> (f-g)(x)=f(x)-g(x)
>
> ,
>
> (f\times g)(x)=f(x)\times g(x)
>
> and
>
> (f\div g)(x)=f(x)\div g(x)
>
> . The composition of
>
> f
>
> and
>
> g
>
> is
>
> (f\circ g)(x)=f(g(x))
>
> .
>

## 6.2 Inverse of a function · Often examined

The inverse of a function $f(x)$ is a function denoted by $f^{-1}(x)$ which **reverses the effect** of $f(x)$. It undoes what $f(x)$ does.

- **Inverse of a function** — If $f:X\to Y$, then $f^{-1}:Y\to X$. So if $y=f(x)$ for all $x\in X$, then $x=f^{-1}(y)$ for all $y\in Y$. The inverse of a function exists only if that function is **bijective** (both one-one and onto).


![Two ovals X and Y with an arrow f from X to Y on top and an arrow f inverse from Y back to X below.](images/unit-6-functions-and-graphs-fig10.svg)

*Figure 6.7: f takes x in X to y in Y, and the inverse f^{-1} (accent) takes y back to x . The domain and range swap roles.*


It is clear from the diagram that

> \text{domain of }f=\text{range of }f^{-1},\qquad \text{range of }f=\text{domain of }f^{-1}
>

> **Key fact**
> f\left(f^{-1}(x)\right)=f^{-1}\left(f(x)\right)=x
>
> and
>
> \left(f^{-1}\right)^{-1}=f
>
> .
>

> **Common mistake**
> f^{-1}(x)
>
> does
>
> not
>
> mean
>
> \dfrac{1}{f(x)}
>
> . The small
>
> -1
>
> names the inverse function, not a power.
>

### Finding the inverse of an algebraic function

If $f(x)$ is an algebraic function, its inverse $f^{-1}(x)$ is found in four steps:

1. Write y=f(x) .
2. Find the value of x in terms of y from the equation of step I, that is, write x in terms of y .
3. Replace x by f^{-1}(y) in the resulting equation of step II.
4. Replace each y by x in the resulting equation of step III to get f^{-1}(x) .

The result of step IV can be verified by showing that $f^{-1}(f(x))=x$.

#### Example 7

If $f:\mathbb{R}\to\mathbb{R}$ is defined by $f(x)=3x+\tfrac12$, find $f^{-1}(x)$.

1. Write $f(x)=y$. $y=3x+\tfrac12$
2. Isolate $x$: subtract $\tfrac12$ and divide by 3. $3x=y-\tfrac12=\dfrac{2y-1}{2}\ \Rightarrow\ x=\dfrac{2y-1}{6}$
3. Replace $x$ by $f^{-1}(y)$. $f^{-1}(y)=\dfrac{2y-1}{6}$
4. Replace each $y$ by $x$. $f^{-1}(x)=\dfrac{2x-1}{6}$
5. Verify: $f^{-1}(f(x))=\dfrac{2\left(3x+\frac12\right)-1}{6}=\dfrac{6x+1-1}{6}=x$.

f^{-1}(x)=\dfrac{2x-1}{6}

#### Worked example: inverse of a fraction function

Find the inverse of $f(x)=\dfrac{3x+1}{x-2}$, where $x\ne2$. Where is $f^{-1}$ undefined? Verify with $x=0$.

1. Write $y=f(x)$. $y=\dfrac{3x+1}{x-2}$
2. Multiply both sides by $x-2$ to remove the fraction. $y(x-2)=3x+1$
3. Expand and bring every term containing $x$ to one side. $yx-2y=3x+1\ \Rightarrow\ yx-3x=2y+1$
4. Take $x$ out as a common factor and divide. $x(y-3)=2y+1\ \Rightarrow\ x=\dfrac{2y+1}{y-3}$
5. Replace $x$ by $f^{-1}(y)$, then each $y$ by $x$. $f^{-1}(x)=\dfrac{2x+1}{x-3}$
6. The denominator is zero when $x=3$, so $f^{-1}$ is undefined at $x=3$. (This matches the range of $f$: $f$ never gives the value 3.)
7. Verify with $x=0$: $f(0)=\dfrac{1}{-2}=-\dfrac12$, and then $f^{-1}\left(-\tfrac12\right)=\dfrac{2\left(-\frac12\right)+1}{-\frac12-3}=\dfrac{0}{-3.5}=0$, which returns the original input.

f^{-1}(x)=\dfrac{2x+1}{x-3},\ x\ne3

> **In the exam**
> Exercise 6.2 Q5 and Q6 and Miscellaneous Exercise Q2 ask for the inverse and then its value or its undefined point. Remember to write the restriction (such as
>
> x\ne3
>
> or
>
> x\ge-5
>
> ) because the domain and the range swap.
>

> **What you have learnt**
> If
>
> y=f(x)
>
> for all
>
> x\in X
>
> , then
>
> x=f^{-1}(y)
>
> for all
>
> y\in Y
>
> . The domain of
>
> f
>
> is the range of
>
> f^{-1}
>
> and the range of
>
> f
>
> is the domain of
>
> f^{-1}
>
> .
>

## 6.3 Polynomial functions: zero and constant functions

- **Polynomial function** — A function $f:\mathbb{R}\to\mathbb{R}$ defined by $f(x)=a_0+a_1x+a_2x^2+a_3x^3+\dots+a_{n-1}x^{n-1}+a_nx^n$, where $a_0,a_1,\dots,a_n$ are real numbers and $n$ (called the **degree** of the polynomial) is a non-negative integer.

For example, $f(x)=2x^3-x^2+x$ is a polynomial function of degree 3 having leading coefficient 2.

> **Key fact**
> The highest exponent of the variable in a polynomial is called its
>
> degree
>
> . The coefficient of the highest-degree term is called the
>
> leading coefficient
>
> .
>

### (i) Zero polynomial function

A polynomial function of no degree is called a zero polynomial function. It has the form $y=f(x)=0$, in which $a_0,a_1,a_2,\dots,a_n$ are all zero.

The graph of $y=0$ is a straight line that lies on the $x$-axis. It shows that the value of $y$ is always zero whatever the value of $x$. It passes through the origin and extends infinitely in both the positive and the negative $x$-directions.

*Figure 6.8: the graph of $y=0$ lies along the $x$-axis.*
```json
{"type":"graph","x":{"min":-3,"max":3,"label":"x","step":1},"y":{"min":-2,"max":2,"label":"y","step":1},"items":[{"kind":"fn","expr":"0","label":"y=0","color":1,"domain":[-3,3]}],"caption":"Figure 6.8: the graph of $y=0$ lies along the $x$-axis."}
```

> **Do you know?**
> A vertical line meets the graph of a function at
>
> only one point
>
> . If a vertical line meets a graph at more than one point, the graph is not the graph of a function. This is called the
>
> vertical line test
>
> .
>

### (ii) Constant function

- **Constant function** — A polynomial function of degree zero. It has the form $y=f(x)=a=ax^0$, where $a$ is any non-zero constant. For example, $y=3$ and $y=-\tfrac12$.

The graph of $y=1$ is a straight line parallel to the $x$-axis.

![Figure 6.9: the graph of the constant function $y=1$ is a horizontal line one unit above the $x$-axis.](../../images-shared/chart/bc06783eda230f24.png)

*Figure 6.9: the graph of the constant function $y=1$ is a horizontal line one unit above the $x$-axis.*

> **Remember**
> The graph of
>
> y=a
>
> is a horizontal line through
>
> (0,a)
>
> . Every input has the same output
>
> a
>
> , so the range is
>
> \{a\}
>
> .
>

## 6.3 Linear function and identity function · Often examined

### (iii) Linear function

- **Linear function** — A polynomial function of degree one. It has the form $y=f(x)=ax+b$, where $a,b\in\mathbb{R}$ and $a\ne0$. For example, $y=2x+3$ and $y=2x$.

The graph of a linear equation is a straight line. To sketch it, first find two points which satisfy the equation. It is convenient to use the **$x$-intercept**and the**$y$-intercept**. To find the $x$-intercept put $y=0$, and to find the $y$-intercept put $x=0$.

> **Enlighten yourself**
> If a graph cuts the
>
> x
>
> -axis at the point
>
> (a,0)
>
> , the
>
> x
>
> -coordinate
>
> a
>
> is called the
>
> x
>
> -intercept and the
>
> y
>
> -coordinate of that point is always zero. Similarly the
>
> y
>
> -coordinate
>
> b
>
> of the point
>
> (0,b)
>
> is called the
>
> y
>
> -intercept, and the
>
> x
>
> -coordinate there is always zero.
>

**Example: graph of $y=2x+3$.**

1. $x$-intercept: put $y=0$. $0=2x+3\ \Rightarrow\ x=-\dfrac32=-1.5$
2. So the graph meets the $x$-axis at $(-1.5,0)$.
3. $y$-intercept: put $x=0$. $y=2(0)+3=3$
4. So the graph meets the $y$-axis at $(0,3)$. Join the two points with a straight line.

![Figure 6.10: the line $y=2x+3$. The $x$-intercept is $(-1.5,0)$ and the $y$-intercept is $(0,3)$.](../../images-shared/chart/0d5ebd6d5f7deee5.png)

*Figure 6.10: the line $y=2x+3$. The $x$-intercept is $(-1.5,0)$ and the $y$-intercept is $(0,3)$.*

The line does not pass through the origin. The coordinates of any point on the line can be found just by taking its distances from the axes.

### (iv) Identity function

- **Identity function** — The function $y=f(x)=x$. It gives the same value as the input. For example, $f(2)=2$ and $f(-3)=-3$.

It is a linear function. Its graph is a straight line through the origin which bisects the first and the third quadrants.

![Figure 6.11: the graph of the identity function $y=x$.](../../images-shared/chart/c3762cba538cc5e0.png)

*Figure 6.11: the graph of the identity function $y=x$.*

> **What you have learnt**
> A polynomial function of no degree is a zero polynomial function, of degree zero a constant function, of degree one a linear function, of degree two a quadratic function and of degree three a cubic function.
>

## 6.3 Absolute valued function · Often examined

### (v) Absolute valued function

The **absolute value** of a real number is its distance from 0 on the number line. For example, the absolute value of 5 is written $|5|=5$ and that of $-5$ is written $|-5|=5$.


![Number line with -5, 0 and 5. Arrows of length 5 from 0 to -5 and from 0 to 5 are labelled |-5| = 5 and |5| = 5.](images/unit-6-functions-and-graphs-fig11.svg)

*Figure 6.12: both 5 and -5 are 5 units from 0, so |5|=|-5|=5 .*


- **Absolute value** — The absolute value of a real number $x$, denoted by $|x|$, is defined as $|x|=x$ if $x\ge0$ and $|x|=-x$ if $x<0$.
- **Absolute valued (modulus) function** — The function defined by $f(x)=|x|$.

> |x|=\begin{cases}x, & x\ge0\\ -x, & x<0\end{cases}
>

The graph of $f(x)=|x|$ is **V-shaped** with its vertex at the origin. For $x>0$ it bisects the first quadrant (it is the line $y=x$), and for $x<0$ it bisects the second quadrant (it is the line $y=-x$). Its domain is the set of all real numbers, but its range is the set of non-negative real numbers.

![Figure 6.13: the graph of $y=|x|$ is a V with its vertex at the origin.](../../images-shared/chart/b5aea271f0f1175c.png)

*Figure 6.13: the graph of $y=|x|$ is a V with its vertex at the origin.*

Absolute valued functions are widely used in real-life problems including distance, displacement, magnitude and the calculation of the energy of a wave.

#### Example 8

The profit (in rupees) of a company is given by $P(x)=|2x-100|$, where $x$ is the number of units sold. If 120 units are sold, what is the profit?

1. Substitute $x=120$ in the profit function. $P(120)=|2\times120-100|=|240-100|$
2. Simplify inside the bars; the number is positive, so the bars change nothing. $P(120)=|140|=140$

\text{profit}=140\text{ rupees}

#### Example 9

A wave's energy $E$ is given by $E(x)=|3\sin x|$, where $x$ is the wave's phase angle in radians. If the phase angle is $30^\circ$, what is the wave's energy?

1. Convert the angle to radians: multiply by $\dfrac{\pi}{180^\circ}$. $30^\circ\times\dfrac{\pi}{180^\circ}=\dfrac{\pi}{6}\ \text{radians}$
2. Substitute $x=\dfrac{\pi}{6}$ and use $\sin\dfrac{\pi}{6}=\dfrac12$. $E\left(\dfrac{\pi}{6}\right)=\left|3\sin\dfrac{\pi}{6}\right|=\left|3\times\dfrac12\right|=\dfrac32$

E=\dfrac32\ \text{units}

> **Common mistake**
> In
>
> |2x-100|
>
> work out the number inside the bars first, and only then take its absolute value. For example, with
>
> x=20
>
> :
>
> |2(20)-100|=|-60|=60
>
> . Writing
>
> -60
>
> is wrong, because an absolute value is never negative.
>

## 6.3 Graphs of y=nx

### (vi) Graphs of the functions of the form $y=nx$, where $n$ is an integer

For the graph of $y=nx$, where $n$ is a positive or negative integer, take different integral values of $n$. Each line passes through the origin, so one other point is enough to draw it. The graphs for $n=-2,-1,1,4$ are drawn below.

![Figure 6.14(a): $y=x$ and $y=4x$ (positive $n$) pass through the first and third quadrants.](../../images-shared/chart/40bc7bfcb92d2789.png)

*Figure 6.14(a): $y=x$ and $y=4x$ (positive $n$) pass through the first and third quadrants.*

![Figure 6.14(b): $y=-x$ and $y=-2x$ (negative $n$) pass through the second and fourth quadrants.](../../images-shared/chart/d2bb97ff832fa458.png)

*Figure 6.14(b): $y=-x$ and $y=-2x$ (negative $n$) pass through the second and fourth quadrants.*

> **Points to ponder**
> All these lines pass through the origin. For positive
>
> n
>
> the line passes through the first and third quadrants. For negative
>
> n
>
> the line passes through the second and fourth quadrants.
>

Similarly, linear graphs can be sketched for fractional values of $n$.

![Figure 6.15: lines $y=nx$ for fractional $n$. All pass through the origin.](../../images-shared/chart/7885e7596f5e5c19.png)

*Figure 6.15: lines $y=nx$ for fractional $n$. All pass through the origin.*

> **Tip**
> To draw
>
> y=nx
>
> quickly, plot the origin and the point
>
> (1,n)
>
> (or
>
> (2,2n)
>
> if
>
> n
>
> is a fraction), and join them. The larger
>
> |n|
>
> is, the steeper the line.
>

## 6.3 Quadratic function and its graph · Often examined

### Identifying, sketching and interpreting graphs of some non-linear functions

### (i) Quadratic function

- **Quadratic function** — A polynomial function of degree two. It has the form $f(x)=ax^2+bx+c$; $a,b,c\in\mathbb{R}$ and $a\ne0$. For example, $y=x^2-2x-3$ and $y=-4x^2+1$ are quadratic functions.

The graph of a quadratic function is a U-shaped curve called a **parabola**. It opens upward if $a>0$ and downward if $a<0$. The turning point of the curve is its **vertex**: the lowest point (where $y$ has its minimum value) when the parabola opens upward, and the highest point (where $y$ has its maximum value) when it opens downward.

![Figure 6.16(a): a parabola that opens upward ($a>0$). Here $y=x^2$.](../../images-shared/chart/9e2783c64322d0fd.png)

*Figure 6.16(a): a parabola that opens upward ($a>0$). Here $y=x^2$.*

![Figure 6.16(b): a parabola that opens downward ($a<0$). Here $y=4-x^2$.](../../images-shared/chart/103c9c761ecd788d.png)

*Figure 6.16(b): a parabola that opens downward ($a<0$). Here $y=4-x^2$.*

The vertical line passing through the vertex is called the **axis of symmetry**, because the graph is symmetrical about it.

To sketch the graph of a quadratic function, follow these steps.

- Step 1. Identify the shape of the graph: whether it opens upward or downward.
- Step 2. Find the x -intercepts and the y -intercept.
- Step 3. Find the vertex of the parabola.

### Derivation Vertex of the parabola $y=ax^2+bx+c$

**Aim.** Show that the graph of $y=ax^2+bx+c$ is a parabola with vertex $(h,k)$, where $h=-\dfrac{b}{2a}$ and $k=c-\dfrac{b^2}{4a}$.

Assumptions.

- a\ne0
- Compare the result with the general form y=a(x-h)^2+k of a parabola

1. Isolate the constant term and take the coefficient of $x^2$ as a common factor from the first two terms. $y=ax^2+bx+c=a\left(x^2+\dfrac{b}{a}x\right)+c$
2. Add and subtract the square of half of the coefficient of $x$ inside the bracket, to complete the square. This does not change the value of $y$. $y=a\left(x^2+\dfrac{b}{a}x+\left(\dfrac{b}{2a}\right)^2-\left(\dfrac{b}{2a}\right)^2\right)+c$
3. The first three terms make a perfect square. Take the subtracted term out of the bracket; it is multiplied by $a$. $y=a\left(x+\dfrac{b}{2a}\right)^2-a\left(\dfrac{b}{2a}\right)^2+c$
4. Simplify $a\left(\dfrac{b}{2a}\right)^2=\dfrac{ab^2}{4a^2}=\dfrac{b^2}{4a}$. $y=a\left(x+\dfrac{b}{2a}\right)^2-\dfrac{b^2}{4a}+c$
5. Collect the constants. Call this equation (i). $y=a\left(x+\dfrac{b}{2a}\right)^2+c-\dfrac{b^2}{4a}\qquad\text{(i)}$
6. Compare (i) with the general form of the curve, equation (ii). $y=a(x-h)^2+k\qquad\text{(ii)}$
7. Matching the two equations gives $h$ and $k$. $h=-\dfrac{b}{2a},\qquad k=c-\dfrac{b^2}{4a}$

Result

\text{Vertex}=(h,k)=\left(-\dfrac{b}{2a},\ c-\dfrac{b^2}{4a}\right),\qquad\text{axis of symmetry: }x=h

The graph of $y=ax^2+bx+c$ is a parabola with vertex at $(h,k)$. The point $(h,k)$ is the turning point of the graph, and the curve is symmetrical about the line $x=h$. To sketch a parabola, draw its vertex, its $x$- and $y$-intercepts and some other points, and join them with a smooth curve.

> **Key fact**
> Vertex:
>
> h=\dfrac{-b}{2a}
>
> and
>
> k=c-\dfrac{b^2}{4a}
>
> . The parabola opens upward when
>
> a>0
>
> and downward when
>
> a<0
>
> .
>

#### Example 10

Sketch the graph of $y=x^2-2x-3$.

1. Compare with $y=ax^2+bx+c$. $a=1,\quad b=-2,\quad c=-3$
2. Here $a=1>0$, so the curve opens upward.
3. Find the vertex $(h,k)$. $h=\dfrac{-b}{2a}=\dfrac{-(-2)}{2(1)}=1,\qquad k=c-\dfrac{b^2}{4a}=-3-\dfrac{(-2)^2}{4(1)}=-4$
4. So the vertex of the parabola is $(1,-4)$.
5. $y$-intercept: put $x=0$. $y=-3$
6. $x$-intercepts: put $y=0$ and factorise. $0=x^2-2x-3=x^2-3x+x-3=x(x-3)+1(x-3)=(x-3)(x+1)$
7. Either $x-3=0$ or $x+1=0$, so $x=3$ or $x=-1$. The graph cuts the $x$-axis at $(3,0)$ and $(-1,0)$.
8. The parabola is symmetrical about the vertical line $x=1$ through the vertex. Plot the points and join them with a smooth curve.

![Figure 6.17: the graph of $y=x^2-2x-3$ with its axis of symmetry $x=1$.](../../images-shared/chart/0e0f5e12cee30a0e.png)

*Figure 6.17: the graph of $y=x^2-2x-3$ with its axis of symmetry $x=1$.*

\text{vertex }(1,-4),\ x\text{-intercepts }(-1,0),(3,0),\ y\text{-intercept }(0,-3)

> **Misprint**
> In the book the axis of symmetry of this example is written as
>
> x=-1
>
> in the last line of the working and in the figure. The vertex is
>
> (1,-4)
>
> , so the axis is
>
> x=1
>
> .
>

#### Worked example: parabola that opens downward, and a sign slip

Sketch the graph of $y=-x^2+4x-3$. A student finds the $x$-coordinate of the vertex as $h=\dfrac{b}{2a}=\dfrac{4}{-2}=-2$. Find the mistake.

1. Compare with $y=ax^2+bx+c$. $a=-1,\quad b=4,\quad c=-3$
2. Here $a=-1<0$, so the parabola opens downward and the vertex is the highest point.
3. The student used $\dfrac{b}{2a}$. The formula has a **minus sign**: $h=\dfrac{-b}{2a}$. $h=\dfrac{-b}{2a}=\dfrac{-4}{2(-1)}=2$
4. Find $k$. $k=c-\dfrac{b^2}{4a}=-3-\dfrac{16}{4(-1)}=-3+4=1$
5. So the vertex is $(2,1)$. Check by substitution: $y(2)=-4+8-3=1$.
6. $y$-intercept: put $x=0$, giving $y=-3$.
7. $x$-intercepts: put $y=0$ and multiply by $-1$. $x^2-4x+3=0\ \Rightarrow\ (x-1)(x-3)=0\ \Rightarrow\ x=1\text{ or }x=3$
8. Table of values, symmetrical about $x=2$. $\begin{array}{c|ccccc} x & 0 & 1 & 2 & 3 & 4 \\ \hline y & -3 & 0 & 1 & 0 & -3 \end{array}$

![The parabola $y=-x^2+4x-3$ opens downward. The student's $h=-2$ would put the vertex on the wrong side of the $y$-axis.](../../images-shared/chart/30bce56be43de9fd.png)

*The parabola $y=-x^2+4x-3$ opens downward. The student's $h=-2$ would put the vertex on the wrong side of the $y$-axis.*

\text{vertex }(2,1)\text{ (maximum)},\ x\text{-intercepts }1,3,\ y\text{-intercept }-3

> **In the exam**
> Exercise 6.3 Q4 asks for the direction of the parabola, the intercepts and a sketch for four functions, and Miscellaneous Exercise Q3 and Q4 ask for a sketch of
>
> y=-x^2-4x
>
> and the equation of a parabola from its intercepts. Always state: direction (
>
> a
>
> ), vertex, both intercepts, and then sketch.
>

> **What you have learnt**
> The graph of
>
> y=ax^2+bx+c
>
> is a parabola with vertex
>
> (h,k)
>
> , where
>
> h=\dfrac{-b}{2a}
>
> and
>
> k=c-\dfrac{b^2}{4a}
>
> . It opens upward when
>
> a>0
>
> and downward when
>
> a<0
>
> .
>

## 6.3 Cubic function

### (ii) Cubic function

- **Cubic function** — A polynomial function of degree three. It has the form $f(x)=ax^3+bx^2+cx+d$; $a,b,c,d\in\mathbb{R}$ and $a\ne0$.

This section covers the graph of the functions $y=ax^3$. To sketch the graph of $y=x^3$ (when $a=1$) you need the shape, the $x$- and $y$-intercepts and the turning point.

- The leading coefficient is 1, which is positive. So the graph is concave up in the first quadrant and concave down in the third quadrant. It goes from the bottom left to the top right.
- For each point (x,y) on the graph the point (-x,-y) is also on the graph. So the graph is symmetric about the origin .
- At x=0 , y=0 , so the graph meets both axes at the origin, and the origin is the turning point.
- The domain and the range of this function are the set of all real numbers.

![Figure 6.18: the graph of $y=x^3$, from bottom left to top right.](../../images-shared/chart/35c1a49da08485b5.png)

*Figure 6.18: the graph of $y=x^3$, from bottom left to top right.*

#### Example 11

Sketch the graph of $y=-2x^3$.Figure 6.19: the graph of $y=-2x^3$, from top left to bottom right.

1. The leading coefficient is $-2$, which is negative. So the graph is concave up in the second quadrant and concave down in the fourth quadrant. It goes from the top left to the bottom right.
2. At $x=0$, $y=0$, so the graph passes through the origin, which is its turning point.
3. For each point $(-x,y)$ on the graph, the point $(x,-y)$ is also on the graph, so the graph is symmetric about the origin. $\text{e.g. }x=1:\ y=-2;\qquad x=-1:\ y=2$
4. The domain and the range are the set of all real numbers.

\text{graph from top left to bottom right, symmetric about the origin}

> **Remember**
> y=ax^3
>
> : if
>
> a>0
>
> the graph runs from bottom left to top right; if
>
> a<0
>
> it runs from top left to bottom right. Both pass through the origin and are symmetric about it.
>

## 6.3 Square root function

### (iii) Square root function

- **Square root function** — The function defined by $f(x)=\sqrt{x}$, where $x\ge0$.

The graph of this function remains in the first quadrant and increases as the value of $x$ increases. The domain and the range of this function are the set of non-negative real numbers.

**Table of values**

| x | 0 | 1 | 4 | 9 |
| --- | --- | --- | --- | --- |
| $\sqrt{x}$ | 0 | 1 | 2 | 3 |

![Figure 6.20: the graph of $y=\sqrt{x}$ starts at the origin and rises slowly.](../../images-shared/chart/9035bdef61aa9473.png)

*Figure 6.20: the graph of $y=\sqrt{x}$ starts at the origin and rises slowly.*

> **Common mistake**
> \sqrt{x}
>
> is not defined for negative
>
> x
>
> in real numbers, so the graph has **no points to the left of the
>
> y
>
> -axis**. A curve that continues for negative
>
> x
>
> is not the graph of
>
> y=\sqrt{x}
>
> .
>

> **What you have learnt**
> The function
>
> f(x)=\sqrt{x}
>
> , where
>
> x\ge0
>
> , is the square root function;
>
> f(x)=|x|
>
> is the absolute valued function.
>

## 6.3 Reciprocal function

### (iv) Reciprocal function

- **Reciprocal function** — A function of the form $f(x)=\dfrac{k}{x}$, where $x\ne0$ and $k\ne0$ is a constant.

The simple example discussed here is $f(x)=\dfrac1x$. The graph of the reciprocal function shows how the function's output decreases as the input increases, which illustrates an inverse relationship.

> **Enlighten yourself**
> The reciprocal of a very large number is a very small number. The reciprocal of a very small number is a very large number. The reciprocal of zero is undefined.
>

First draw the graph of the original function $y=x$, whose reciprocal is to be drawn. The graph of $y=x$ is a straight line through the origin, bisecting the first and third quadrants. The graph of $y=\dfrac1x$ is a curve which is undefined at $x=0$ and is symmetrical about the line $y=x$. As the value of $x$ increases, the value of the function decreases, and vice versa.

**Table of values for y=\dfrac1x**

| x | -4 | -2 | -1 | -\tfrac12 | \tfrac12 | 1 | 2 | 4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\dfrac1x$ | $-\tfrac14$ | $-\tfrac12$ | $-1$ | $-2$ | 2 | 1 | $\tfrac12$ | $\tfrac14$ |

![Figure 6.21: the graph of $y=\dfrac1x$ has two branches. The dashed line $y=x$ is a line of symmetry. The curve never touches either axis.](../../images-shared/chart/d449f8bde974012b.png)

*Figure 6.21: the graph of $y=\dfrac1x$ has two branches. The dashed line $y=x$ is a line of symmetry. The curve never touches either axis.*

This graph never touches the coordinate axes. $y\to\infty$ as $x\to0$, but the curve will never touch the $y$-axis, and $x\to\infty$ as $y\to0$, but it will never touch the $x$-axis. The domain of this curve is all real numbers except zero.

> **Have you noticed?**
> The graph of
>
> f(x)=\dfrac1x
>
> has two branches. It exists in the first and the third quadrants only. As
>
> x\to\infty
>
> ,
>
> f(x)\to0
>
> from above. As
>
> x\to-\infty
>
> ,
>
> f(x)\to0
>
> from below. As
>
> x\to0
>
> from the right,
>
> f(x)\to\infty
>
> . As
>
> x\to0
>
> from the left,
>
> f(x)\to-\infty
>
> .
>

> **Enlighten yourself**
> The symbol
>
> \infty
>
> was first used by John Wallis in 1655. It means unbounded.
>

#### Example 12

Sketch the graph of $y=\dfrac{1}{x-2}$.

1. The function is undefined when the denominator is zero, so $x\ne2$. The vertical line $x=2$ is an asymptote: the curve gets closer to it but never meets it. $x-2=0\ \Rightarrow\ x=2$
2. $y$-intercept: put $x=0$. $y=\dfrac{1}{0-2}=-\dfrac12=-0.5$
3. As $x\to\infty$, $y\to0$, and as $x\to-\infty$, $y\to0$. So the $x$-axis ($y=0$) is a horizontal asymptote.
4. The graph is the graph of $y=\dfrac1x$ moved 2 units to the right. It has two branches, one to the right of $x=2$ (above the $x$-axis) and one to the left (below the $x$-axis).

![Figure 6.22: the graph of $y=\dfrac{1}{x-2}$ with the asymptote $x=2$. It is symmetrical about the dashed line $y=x-2$.](../../images-shared/chart/4f188434008a95ad.png)

*Figure 6.22: the graph of $y=\dfrac{1}{x-2}$ with the asymptote $x=2$. It is symmetrical about the dashed line $y=x-2$.*

\text{two branches, asymptotes }x=2\text{ and }y=0,\ y\text{-intercept }-0.5

#### Example 13

Saim can jog 4 miles downhill in the same time which he takes to jog 2 miles uphill. He jogs downhill at 3 mph faster than he jogs uphill. Find his jogging rate uphill and downhill.

1. Let his uphill rate be $x$ mph. Then his downhill rate is $x+3$ mph. $\text{uphill rate}=x,\qquad\text{downhill rate}=x+3$
2. Time $=\dfrac{\text{distance}}{\text{rate}}$, so the two times are fractions of the reciprocal type. $\text{uphill time}=\dfrac{2}{x},\qquad\text{downhill time}=\dfrac{4}{x+3}$
3. According to the condition, the downhill time equals the uphill time. $\dfrac{4}{x+3}=\dfrac{2}{x}$
4. Cross-multiply. $4x=2(x+3)$
5. Simplify and solve. $4x=2x+6\ \Rightarrow\ 4x-2x=6\ \Rightarrow\ x=3$
6. Check: uphill time $\dfrac23$ hour, downhill time $\dfrac{4}{6}=\dfrac23$ hour. They are equal.

\text{uphill }3\text{ mph, downhill }6\text{ mph}

> **What you have learnt**
> The function
>
> f(x)=\dfrac1x
>
> , where
>
> x\ne0
>
> , is called a reciprocal function.
>

## 6.3 Exponential function

### (v) Exponential function

- **Exponential function** — The simplest exponential function has the form $f(x)=a^x$, where $a>0$ and $a\ne1$. For example, $y=2^x$ is an exponential function.

To sketch the graph of $y=2^x$, find:

- ** y -intercept:** put x=0 , so y=2^0=1 . The graph meets the y -axis at (0,1) .
- Asymptote: the horizontal asymptote is y=0 . As x becomes large and negative, the graph of y=2^x becomes closer to the x -axis but never quite reaches it. It is said that as x approaches -\infty , y approaches 0.
- As x becomes large and positive, y also becomes large and positive. It is said that as x approaches \infty , y also approaches \infty .

**Table of values for y=2^x**

| x | -2 | -1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- |
| $2^x$ | $\tfrac14$ | $\tfrac12$ | 1 | 2 | 4 | 8 |

![Figure 6.23: the graph of $y=2^x$ rises smoothly and has the $x$-axis ($y=0$) as its horizontal asymptote.](../../images-shared/chart/f890140bb3505b78.png)

*Figure 6.23: the graph of $y=2^x$ rises smoothly and has the $x$-axis ($y=0$) as its horizontal asymptote.*

Simple exponential functions have smooth increasing or decreasing graphs. All exponential graphs are similar in shape and have a horizontal asymptote. Exponential functions are used for quantities which increase or decrease exponentially. For example, the population of animals, people and bacteria usually grows in an exponential way.

> **Common mistake**
> y=2^x
>
> is
>
> not
>
> the same as
>
> y=x^2
>
> . In
>
> 2^x
>
> the variable is the exponent and the graph never touches the
>
> x
>
> -axis. In
>
> x^2
>
> the variable is the base and the graph is a parabola touching the
>
> x
>
> -axis at the origin.
>

> **What you have learnt**
> The exponential function is of the form
>
> f(x)=a^x
>
> , where
>
> a>0
>
> and
>
> a\ne1
>
> .
>

## 6.3 The function y=x^n

### (vi) The function $y=x^n$, where $n$ is a positive or negative integer and $x>0$

For the graph of $y=x^n$, where $n$ is a positive or negative integer and $x>0$, take different integral values of $n$. The graphs for $n=-2,-1,0,1,2$ are shown below.

**Values of x^n**

| x | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| $y=x^{-2}$ | 1 | $\tfrac14$ | $\tfrac19$ | $\tfrac1{16}$ |
| $y=x^{-1}$ | 1 | $\tfrac12$ | $\tfrac13$ | $\tfrac14$ |
| $y=x^{0}$ | 1 | 1 | 1 | 1 |
| $y=x^{1}$ | 1 | 2 | 3 | 4 |
| $y=x^{2}$ | 1 | 4 | 9 | 16 |

![Figure 6.24(a): $y=x^0$, $y=x$ and $y=x^2$ for $x>0$. All pass through $(1,1)$.](../../images-shared/chart/6fa5112c763d1b33.png)

*Figure 6.24(a): $y=x^0$, $y=x$ and $y=x^2$ for $x>0$. All pass through $(1,1)$.*

![Figure 6.24(b): $y=x^{-1}$ and $y=x^{-2}$ for $x>0$. Both fall towards the $x$-axis as $x$ grows.](../../images-shared/chart/ea0c7109d8f8c1fa.png)

*Figure 6.24(b): $y=x^{-1}$ and $y=x^{-2}$ for $x>0$. Both fall towards the $x$-axis as $x$ grows.*

> **Enlighten yourself**
> The graph of
>
> y=x^n
>
> (where
>
> n
>
> is a positive or negative integer and
>
> x>0
>
> ) is a horizontal line when
>
> n=0
>
> , bisects the first quadrant when
>
> n=1
>
> , remains in the first quadrant, and passes through
>
> (1,1)
>
> .
>

## 6.3 Solution of a linear and a quadratic equation graphically · Often examined

The graph of a linear equation is a straight line, and the graph of a quadratic equation is a curve (a parabola). The point of intersection of these two graphs is a point where both graphs meet each other, so its coordinates satisfy **both** equations. These points give the solution of the pair.

1. Draw the line from a table of values (two or three points are enough).
2. Draw the parabola using its direction, vertex and a table of values.
3. Read the coordinates of the points where the two graphs meet. These form the solution set.

#### Example 14

Solve $f(x)=2x+1$ and $g(x)=x^2-x+3$ graphically.

1. Table of values for the line $f(x)=2x+1$. $\begin{array}{c|ccccc} x & -2 & -1 & 0 & 1 & 3 \\ \hline f(x) & -3 & -1 & 1 & 3 & 7 \end{array}$
2. For $g(x)=x^2-x+3$ compare with $y=ax^2+bx+c$. $a=1,\quad b=-1,\quad c=3$
3. $a=1>0$, so the curve opens upward. Find the vertex. $h=\dfrac{-b}{2a}=\dfrac{-(-1)}{2(1)}=\dfrac12=0.5,\qquad k=c-\dfrac{b^2}{4a}=3-\dfrac{(-1)^2}{4(1)}=2.75$
4. So the vertex of the parabola is $(0.5,\,2.75)$. Table of values for $g(x)$. $\begin{array}{c|cccccc} x & -1 & 0 & 0.5 & 1 & 2 & 3 \\ \hline g(x) & 5 & 3 & 2.75 & 3 & 7 & 9 \end{array}$
5. Draw both graphs on the same axes. They intersect each other at $(1,3)$ and $(2,5)$.
6. Check by substitution: $f(1)=3=g(1)$ and $f(2)=5=g(2)$.

![Figure 6.25: the line and the parabola meet at $(1,3)$ and $(2,5)$.](../../images-shared/chart/97920c6317d9ed90.png)

*Figure 6.25: the line and the parabola meet at $(1,3)$ and $(2,5)$.*

\text{solution set}=\{(1,3),\ (2,5)\}

> **Note**
> The solution of the pair of equations is the set of
>
> points
>
> where the graphs meet. Write each solution as an ordered pair
>
> (x,y)
>
> and not just as an
>
> x
>
> -value.
>

#### Worked example: line and parabola

Solve $f(x)=2-x$ and $g(x)=x^2-4$ graphically, and check the answer by substitution.

1. The line $f(x)=2-x$: find two or three points. $\begin{array}{c|ccccc} x & -3 & -1 & 0 & 2 & 3 \\ \hline f(x) & 5 & 3 & 2 & 0 & -1 \end{array}$
2. The parabola $g(x)=x^2-4$: $a=1$, $b=0$, $c=-4$, so it opens upward with vertex $h=0$, $k=-4$, that is $(0,-4)$. Its $x$-intercepts come from $x^2-4=0$, so $x=\pm2$. $\begin{array}{c|ccccccc} x & -3 & -2 & -1 & 0 & 1 & 2 & 3 \\ \hline g(x) & 5 & 0 & -3 & -4 & -3 & 0 & 5 \end{array}$
3. From the table both graphs pass through $(-3,5)$ and $(2,0)$, and the graph shows no other meeting point.
4. Check by substitution. At $x=-3$: $f=2-(-3)=5$ and $g=9-4=5$. At $x=2$: $f=2-2=0$ and $g=4-4=0$. Both equal.

![The line $y=2-x$ and the parabola $y=x^2-4$ meet at $(-3,5)$ and $(2,0)$.](../../images-shared/chart/fc119330bc479de5.png)

*The line $y=2-x$ and the parabola $y=x^2-4$ meet at $(-3,5)$ and $(2,0)$.*

\text{solution set}=\{(-3,5),\ (2,0)\}

> **In the exam**
> Exercise 6.3 Q6 and Miscellaneous Exercise Q7 ask you to solve a line and a parabola graphically. Use the same scale on one set of axes, mark the vertex, and write the solution as points. Use the algebra check (put
>
> f(x)=g(x)
>
> ) to make sure your reading of the graph is accurate.
>

> **What you have learnt**
> The point of intersection of two graphs is called their solution point.
>

## 6.3 Determining the gradient of curves through tangents · Often examined

The **gradient** of a curve at a given point is the slope of the tangent line drawn to the curve at that point. It is obtained by drawing the tangent to the curve at that point. The **tangent** to a curve is a line which touches the curve at only one point, externally. The slope of the tangent to the curve is the gradient of the curve.

> \text{slope of the tangent}=\dfrac{\text{change in }y}{\text{change in }x}=\dfrac{\text{rise}}{\text{run}}=\dfrac{y_2-y_1}{x_2-x_1}
>

> **Caution**
> Make sure that the angle of the tangent line with the curve below and above the given point is the same, that is, there is equal space on either side of the point. The gradient of the curve can also be found by taking any two points on the tangent line.
>

#### Example 15

Find the gradient of the curve $y=x^2$ drawn below at (i) $x=1$ (ii) $x=0$ (iii) $x=-1.4$.Figure 6.26: tangents to $y=x^2$ at $x=1$ (through $(1,1)$ and $(2,3)$), at $x=0$ (the $x$-axis, horizontal) and at $x=-1.4$ (through $(-1.4,2)$ and $(-0.8,0.4)$).

**(i) At x = 1**

1. Draw the graph of $y=x^2$ and draw the tangent at $x=1$, with equal space on either side. Take the point $(1,1)$ and another point $(2,3)$ on the tangent line, and form a right triangle.
2. Gradient of the tangent. $\dfrac{y_2-y_1}{x_2-x_1}=\dfrac{\text{change in }y}{\text{change in }x}=\dfrac{3-1}{2-1}=2$
3. So the gradient of the curve at $x=1$ is 2.

**(ii) At x = 0**

1. The tangent at $x=0$ is a horizontal line, so its slope is zero. Hence the gradient of the curve at $x=0$ is 0.

**(iii) At x = -1.4**

1. Draw the tangent at $x=-1.4$. Take the point $(-1.4,\,2)$ and another point $(-0.8,\,0.4)$ on the tangent line.
2. Gradient of the tangent. $\dfrac{y_2-y_1}{x_2-x_1}=\dfrac{0.4-2}{-0.8+1.4}=\dfrac{-1.6}{0.6}\approx-2.7$
3. So the gradient of the curve at $x=-1.4$ is about $-2.7$. The negative sign shows that the tangent comes down from left to right.

\text{gradients }2,\ 0,\ \approx-2.7

> **To be noted**
> If the tangent line comes down from left to right, the slope of the tangent line is
>
> negative
>
> . If the tangent line goes up from left to right, its slope is
>
> positive
>
> .
>

> **Key fact**
> The slope of a vertical line is undefined.
>

#### Example 16

Estimate the gradient of the given curve at $(1,2)$.Figure 6.27: the tangent at $(1,2)$ passes through $(2.5,4)$, so its slope is $\dfrac{4-2}{2.5-1}\approx1.33$.

1. Draw a tangent to the curve at $(1,2)$ with equal space on either side. Then draw a right triangle at the point $(1,2)$ using any other point of the tangent line, here $(2.5,4)$.
2. Gradient of the tangent. $\dfrac{y_2-y_1}{x_2-x_1}=\dfrac{\text{change in }y}{\text{change in }x}=\dfrac{4-2}{2.5-1}=\dfrac{2}{1.5}\approx1.33$
3. Hence the gradient of the curve at $(1,2)$ is estimated as 1.33.

\text{gradient}\approx1.33

#### Worked example: gradient from a tangent, and a common error

The graph of $y=x^3$ is drawn. A tangent is drawn at the point $(1,1)$. It passes through $(0,-2)$ and $(2,4)$. (a) Find the gradient of the curve at $x=1$. (b) A student joins $(1,1)$ to $(2,8)$, both on the curve, and gets a gradient of 7. Find the mistake.The tangent (solid line) at $(1,1)$ has slope 3. The dashed line from $(1,1)$ to $(2,8)$ has slope 7 and is not a tangent.

#### (a) Gradient from the tangent

1. Take two points on the tangent line, $(0,-2)$ and $(2,4)$, and write the rise and the run. $\text{rise}=4-(-2)=6,\qquad\text{run}=2-0=2$
2. Gradient $=\dfrac{y_2-y_1}{x_2-x_1}$. $\dfrac{4-(-2)}{2-0}=\dfrac62=3$
3. Check with the point $(1,1)$: from $(0,-2)$ to $(1,1)$ the rise is 3 and the run is 1, so the slope is again 3. The tangent goes up from left to right, so the positive sign is correct.

#### (b) The mistake

The line from $(1,1)$ to $(2,8)$ joins two points **of the curve**, so it cuts the curve. It is not the tangent, and its slope $\dfrac{8-1}{2-1}=7$ is too steep. The gradient of the curve at $x=1$ must be found from the tangent, which touches the curve only at $(1,1)$ and has equal space on both sides of the point.

\text{gradient at }x=1\text{ is }3\ (\text{not }7)

> **In the exam**
> Exercise 6.3 Q9 asks you to draw the tangent to
>
> y=\tfrac12x^2
>
> at
>
> x=2
>
> and find the gradient. Draw the curve on a large grid, put your ruler so that the line touches the curve with equal space on both sides, then use two points far apart on the line for the rise and the run.
>

## 6.3 Real-life problems related to functions and graphs

Graphs and functions are essential tools in various aspects of daily life. They have wide applications, often unconsciously, in solving many real-life problems, including distance and time, supply and demand, temperature and time, population growth, health and fitness, weather forecasting, financial planning, time management, medical research, environmental monitoring and fitness tracking. By applying graphs and functions to daily-life problems we develop a more analytical approach to decision making and problem solving.

Here are some problems involving functions and their graphs.

#### Example 17

A company's cost function is $C(x)=2x+300$, where $x$ is the number of units produced and the cost is given in dollars. Graph the cost function and find the cost of producing 150 units.

1. The function is linear, so two points are enough, but make a table of values. $\begin{array}{c|cccc} x & 0 & 50 & 100 & 150 \\ \hline C(x) & 300 & 400 & 500 & 600 \end{array}$
2. Plot the points $(0,300)$, $(50,400)$, $(100,500)$, $(150,600)$ and join them. From the graph, at $x=150$ the cost is 600.
3. Check by the formula. $C(150)=2(150)+300=600$

![Figure 6.28: the cost graph. The dashed lines show that 150 units cost 600 dollars.](../../images-shared/chart/a8d336a1e969647b.png)

*Figure 6.28: the cost graph. The dashed lines show that 150 units cost 600 dollars.*

\text{cost of 150 units}=600\text{ dollars}

#### Example 18

A researcher studies the spread of a disease and finds that the number of infected people grows according to a function $f(t)$, where $t$ is the time in days. Determine the number of people infected in the next 6 days.

1. The book's working uses the exponential function $f(t)=20(1.2)^t$. Make a table of values. $\begin{array}{c|cccc} t & 0 & 2 & 4 & 6 \\ \hline f(t) & 20 & 29 & 41 & 60 \end{array}$
2. Each entry is $20(1.2)^t$ rounded to a whole number, for example $f(2)=20\times1.44=28.8\approx29$ and $f(6)=20\times2.986\approx59.7\approx60$.
3. Plot the points and join them with a smooth curve. At $t=6$ the graph reads 60.
4. So the number of infected people after 6 days is 60.

![Figure 6.29: the exponential growth curve. At $t=6$ days the number of infected people is about 60.](../../images-shared/chart/865e5bac5cb1626a.png)

*Figure 6.29: the exponential growth curve. At $t=6$ days the number of infected people is about 60.*

\text{about 60 people}

> **Misprint**
> The book's statement of this example prints
>
> f(t)=10(1.2)^t
>
> , but its table, graph and working use
>
> 20(1.2)^t
>
> (for example 20 people at
>
> t=0
>
> ). The solution above follows the book's working. With 10 as the starting number the answer would be about 30.
>

> **Tip**
> Real-life graph questions follow one pattern: read what
>
> x
>
> and the output stand for, make a table of values from the formula, plot and join the points, and read the answer from the graph. Then check it by substituting into the formula. The units (rupees, dollars, days) belong in the final answer.
>

## Formula sheet

**Number of elements and subsets of a Cartesian product**

$$ n(A\times B)=pq,\qquad \text{number of subsets}=2^{pq} $$
$n(A)=p$ and $n(B)=q$

**Function and its range**

$$ f:A\to B,\qquad \text{range}(f)\subseteq B $$
A is the domain and B the co-domain; the range is the set of images

**Into and onto**

$$ \text{into: range}(f)\subset B,\qquad \text{onto: range}(f)=B $$

**Operations on functions**

$$ (f\pm g)(x)=f(x)\pm g(x),\quad (f\times g)(x)=f(x)g(x),\quad (f\div g)(x)=\dfrac{f(x)}{g(x)},\ g(x)\ne0 $$
$f$ and $g$ are functions of $x$

**Composition of functions**

$$ (f\circ g)(x)=f(g(x)) $$
$g$ is applied first, then $f$; in general $f\circ g\ne g\circ f$

**Inverse function**

$$ f\left(f^{-1}(x)\right)=f^{-1}\left(f(x)\right)=x,\qquad \left(f^{-1}\right)^{-1}=f $$
$f$ must be bijective; domain of $f$ is range of $f^{-1}$ and range of $f$ is domain of $f^{-1}$

**Absolute value**

$$ |x|=\begin{cases}x,&x\ge0\\-x,&x<0\end{cases} $$
The distance of $x$ from 0 on the number line

**Vertex of a parabola**

$$ h=\dfrac{-b}{2a},\qquad k=c-\dfrac{b^2}{4a} $$
The vertex of $y=ax^2+bx+c$ is $(h,k)$ and the axis of symmetry is $x=h$

**Gradient of a tangent**

$$ m=\dfrac{y_2-y_1}{x_2-x_1}=\dfrac{\text{change in }y}{\text{change in }x} $$
$(x_1,y_1)$ and $(x_2,y_2)$ are two points on the tangent line

## Key terms

- **Cartesian product** — The set $A\times B$ of all ordered pairs $(x,y)$ with $x\in A$ and $y\in B$.
- **Binary relation** — Any subset of the Cartesian product $A\times B$.
- **Domain of a relation or function** — The set of the first elements of the ordered pairs.
- **Range of a relation or function** — The set of the second elements of the ordered pairs.
- **Image and pre-image** — In the pair $(x,y)$, $y$ is the image of $x$ and $x$ is the pre-image of $y$.
- **Function** — A relation from A to B which maps each element of A to a unique element of B, so that its domain is A and no first element is repeated.
- **Co-domain** — The set B in a function $f:A\to B$; the range is a subset of it.
- **Into function** — A function with at least one element of B that is not an image, so $\text{range}(f)\subset B$.
- **Onto (surjective) function** — A function in which every element of B is the image of at least one element of A, so $\text{range}(f)=B$.
- **One-to-one (1-1) function** — A function in which distinct elements of A have distinct images in B.
- **Injective function** — A function that is both into and one-one.
- **Bijective function** — A function that is both onto and one-one; it gives a one-one correspondence between the two sets.
- **Evaluation of a function** — Finding the value of the dependent variable by substituting a value of the independent variable.
- **Composition of functions** — $(f\circ g)(x)=f(g(x))$: the output of $g$ is the input of $f$.
- **Inverse of a function** — A function $f^{-1}$ that reverses the effect of $f$; it exists only if $f$ is bijective.
- **Polynomial function** — $f(x)=a_0+a_1x+\dots+a_nx^n$ with real coefficients; $n$ is its degree and $a_n$ its leading coefficient.
- **Constant, linear, quadratic, cubic function** — Polynomial functions of degree zero, one, two and three.
- **$x$-intercept, $y$-intercept** — The $x$-coordinate where a graph meets the $x$-axis (put $y=0$), and the $y$-coordinate where it meets the $y$-axis (put $x=0$).
- **Identity function** — The function $f(x)=x$; its graph bisects the first and third quadrants.
- **Absolute valued (modulus) function** — The function $f(x)=|x|$, whose graph is a V with its vertex at the origin.
- **Parabola, vertex, axis of symmetry** — The U-shaped graph of a quadratic function; its turning point; and the vertical line through the vertex.
- **Square root function** — $f(x)=\sqrt{x}$ with $x\ge0$.
- **Reciprocal function** — $f(x)=\dfrac{k}{x}$ with $x\ne0$; its graph has two branches.
- **Exponential function** — $f(x)=a^x$ with $a>0$ and $a\ne1$.
- **Asymptote** — A line that a graph approaches closer and closer but never meets.
- **Solution point** — The point where two graphs intersect; its coordinates satisfy both equations.
- **Tangent and gradient of a curve** — A line touching the curve at one point; its slope $\dfrac{y_2-y_1}{x_2-x_1}$ is the gradient of the curve at that point.

## Exercise 6.1p. 120–121

Deciding whether a relation is a function (domain is the whole first set, no first element repeated), naming its type (into, onto, one-one, injective, bijective) and evaluating a function by substitution.

### Q1

If $A=\{2,4,6,8\}$ and $B=\{1,3,5\}$, which of the following relations are functions from $A$ to $B$?

> **Remember**
> A relation is a function when every element of the first set has exactly one image: the domain is the whole first set and no first element repeats.
>

**Solution**

**(i) $R_1=\{(2,3),(6,5),(8,3),(4,1)\}$**

1. List the first elements of the ordered pairs. $\text{dom}(R_1)=\{2,6,8,4\}=\{2,4,6,8\}=A$
2. Check for repetition. The first elements $2,6,8,4$ are all different, so no element of $A$ has two images. All second elements $3,5,3,1$ lie in $B$.
3. Both conditions hold, so $R_1$ is a function. (The image 3 is used twice, which is allowed: only repeated first elements are forbidden.)

R_1\text{ is a function}

**(ii) $R_2=\{(2,3),(6,1),(8,3),(6,5)\}$**

1. List the first elements. $\text{dom}(R_2)=\{2,6,8\}$
2. The first element 6 is repeated: it is paired with 1 and with 5. Also 4 has no image, so $\text{dom}(R_2)\neq A$.
3. A function must give each element of $A$ exactly one image, so $R_2$ is not a function.

R_2\text{ is not a function}

**(iii) $R_3=\{(2,3),(6,5),(8,3)\}$**

1. List the first elements. $\text{dom}(R_3)=\{2,6,8\}$
2. The element $4\in A$ does not appear as a first element, so it has no image and $\text{dom}(R_3)\neq A$.
3. Hence $R_3$ is not a function from $A$ to $B$.

R_3\text{ is not a function}

**(iv) $R_4=\{(2,3),(6,3),(8,3),(4,1)\}$**

1. List the first elements. $\text{dom}(R_4)=\{2,6,8,4\}=A$
2. The first elements $2,6,8,4$ are all different, so none is repeated. It does not matter that 3 is the image of three different elements.
3. Both conditions hold, so $R_4$ is a function.

R_4\text{ is a function}

**Book answer.** (i) Yes; (ii) No; (iii) No; (iv) Yes

### Q2

Identify the functions from the following diagrams. Also write their type.

**Solution**

**(i) Diagram of $f:A\to B$ with $A=\{2,3,5\}$ and $B=\{1,3,5\}$.**


![Arrow diagram of f: 2 to 3, 3 to 5, 5 to 1](images/unit-6-functions-and-graphs-fig12.svg)

*Figure for part (i): every element of A has one arrow and every element of B is reached.*


1. Read the pairs from the arrows. $f=\{(2,3),(3,5),(5,1)\}$
2. Each element of $A$ has exactly one arrow, so $\text{dom}\,f=A$ and no first element repeats. Hence $f$ is a function.
3. The images $3,5,1$ are all different, so distinct elements of $A$ have distinct images: $f$ is one-one.
4. The range is $\{3,5,1\}=\{1,3,5\}=B$, so every element of $B$ is an image: $f$ is onto.
5. One-one and onto together make $f$ a bijective function.

f\text{ is a function; it is bijective}

**(ii) Diagram of $g:P\to Q$ with $P=\{0,2,4\}$ and $Q=\{5,7\}$.**


![Arrow diagram of g: 0 to 5, 2 to 7, 4 has no image](images/unit-6-functions-and-graphs-fig13.svg)

*Figure for part (ii): the element 4 has no arrow, so g is not a function.*


1. Read the pairs from the arrows. $g=\{(0,5),(2,7)\}$
2. The element $4\in P$ has no arrow, so $\text{dom}\,g=\{0,2\}\neq P$.
3. Every element of $P$ must have an image, so $g$ is not a function.

g\text{ is not a function}

**(iii) Diagram of $h:X\to Y$ with $X=\{0,2,4\}$ and $Y=\{a,b,c\}$.**


![Arrow diagram of h: 0 to b, 2 to c, 4 to c, a unused](images/unit-6-functions-and-graphs-fig14.svg)

*Figure for part (iii): every element of X has one arrow, but a in Y is not reached.*


1. Read the pairs from the arrows. $h=\{(0,b),(2,c),(4,c)\}$
2. Each element of $X$ has exactly one arrow, so $h$ is a function.
3. The range is $\{b,c\}$. The element $a\in Y$ is not an image of any element of $X$, so range$(h)\subset Y$ and $h$ is an into function.
4. It is not one-one either, because $c$ is the image of both 2 and 4.

h\text{ is a function; it is an into function}

**Book answer.** (i) Yes, bijective; (ii) No; (iii) Yes, into

### Q3

If $f(x)=x^2-\tfrac12x+3$, evaluate the following.

**Solution**

**(i) $f(2)$**

1. Replace $x$ by 2 in $f(x)=x^2-\tfrac12x+3$. $f(2)=(2)^2-\tfrac12(2)+3$
2. Simplify. $=4-1+3=6$

f(2)=6

**(ii) $f(-1)$**

1. Replace $x$ by $-1$. Take care with the signs. $f(-1)=(-1)^2-\tfrac12(-1)+3$
2. Simplify: $(-1)^2=1$ and $-\tfrac12(-1)=+\tfrac12$. $=1+\tfrac12+3=\tfrac92$

f(-1)=\dfrac92

**(iii) $f\left(\tfrac23\right)$**

1. Replace $x$ by $\tfrac23$. $f\left(\tfrac23\right)=\left(\tfrac23\right)^2-\tfrac12\cdot\tfrac23+3$
2. Simplify each term. $=\tfrac49-\tfrac13+3$
3. Write with the common denominator 9. $=\tfrac49-\tfrac39+\tfrac{27}9=\tfrac{28}9$

f\left(\tfrac23\right)=\dfrac{28}9

**(iv) $f(t+1)$**

1. Replace $x$ by $t+1$ everywhere. $f(t+1)=(t+1)^2-\tfrac12(t+1)+3$
2. Expand the bracket and the square. $=t^2+2t+1-\tfrac12t-\tfrac12+3$
3. Collect like terms: $2t-\tfrac12t=\tfrac32t$ and $1-\tfrac12+3=\tfrac72$. $=t^2+\tfrac32t+\tfrac72$
4. Write over a common denominator 2. $=\dfrac{2t^2+3t+7}2$

f(t+1)=\dfrac{2t^2+3t+7}{2}

**Book answer.** (i) 6; (ii) $\frac92$; (iii) $\frac{28}9$; (iv) $\frac12(2t^2+3t+8)$ (misprint, see note)

**Note.** Part (iv): the key prints $\frac12(2t^2+3t+8)$, but the correct result is $\frac12(2t^2+3t+7)$; the check $t=1$ gives $f(2)=6$, which agrees only with 7.

### Q4

If $X=$ set of prime factors of 6 and $Y=$ set of first three non-negative integers, check whether the function defined by $f:X\to Y=\{(x,y)\mid x-y=1\}$ is injective or bijective.

**Solution**

1. The prime factors of 6 are 2 and 3. The first three non-negative integers are 0, 1, 2. $X=\{2,3\},\qquad Y=\{0,1,2\}$
2. The rule is $x-y=1$, that is $y=x-1$. Find the image of each element of $X$. $f(2)=2-1=1,\qquad f(3)=3-1=2$
3. Write $f$ as a set of ordered pairs. $f=\{(2,1),(3,2)\}$
4. Every element of $X$ has exactly one image and all images lie in $Y$, so $f$ is a function.
5. The images 1 and 2 are different, so distinct elements of $X$ have distinct images: $f$ is one-one.
6. The range is $\{1,2\}$ but $Y=\{0,1,2\}$. The element $0\in Y$ is not an image of any element of $X$, so $f$ is into, not onto.
7. An injective function is one that is into as well as one-one. A bijective function must also be onto. Since $f$ is into and one-one but not onto, it is injective and not bijective.


![Arrow diagram of f: 2 to 1 and 3 to 2](images/unit-6-functions-and-graphs-fig15.svg)

*The element 0 of Y is not reached, so f is injective but not bijective.*


f\text{ is injective but not bijective}

**Book answer.** Injective

### Q5

A function $f$ is defined by $f(x)=t-ax$. Find the values of $a$ and $t$ if 0 and 2 are the images of 1 and $-1$ respectively.

**Solution**

1. "0 is the image of 1" means $f(1)=0$. Substitute $x=1$. $t-a(1)=0\;\Rightarrow\;t-a=0\qquad(1)$
2. "2 is the image of $-1$" means $f(-1)=2$. Substitute $x=-1$. $t-a(-1)=2\;\Rightarrow\;t+a=2\qquad(2)$
3. Add equations (1) and (2) to eliminate $a$. $2t=2\;\Rightarrow\;t=1$
4. Put $t=1$ in equation (1). $1-a=0\;\Rightarrow\;a=1$
5. Check: $f(x)=1-x$, so $f(1)=0$ and $f(-1)=2$.

a=1,\quad t=1

**Book answer.** $a=t=1$

### Q6

A function $f$ is defined by $f(x)=mx+c$. Is $f$ bijective? Justify your answer.

**Solution**

Take $f:\mathbb{R}\to\mathbb{R}$ with $m\neq0$, so that $f$ is a genuine linear function. A function is bijective when it is both one-one and onto.

1. One-one: suppose two inputs have the same image, $f(x_1)=f(x_2)$. $mx_1+c=mx_2+c$
2. Subtract $c$ and divide by $m\neq0$. $x_1=x_2$
3. Equal images force equal inputs, so distinct inputs have distinct images: $f$ is one-one.
4. Onto: take any $y\in\mathbb{R}$ and solve $y=mx+c$ for $x$. $x=\dfrac{y-c}{m}$
5. This $x$ is a real number for every $y$ (because $m\neq0$), and $f(x)=y$. So every element of the co-domain is an image: $f$ is onto.
6. $f$ is both one-one and onto, hence bijective.

> **Common mistake**
> If
>
> m=0
>
> the function is the constant
>
> f(x)=c
>
> . All inputs give the same output, so it is neither one-one nor onto. The answer "yes" holds for
>
> m\neq0
>
> .
>

\text{Yes, } f \text{ is bijective (for } m\neq0)

**Book answer.** Yes

**Note.** The book's key says only "Yes". It assumes $m\neq0$, which is the usual meaning of a linear function $mx+c$.

## Exercise 6.2p. 123

Operations on functions: sum, difference, product and quotient; composition $f\circ g$; and finding the inverse of a function by writing $y=f(x)$ and solving for $x$.

### Q1

If $f(x)=4(x-1)$ and $g(x)=x^2-2x+1$, find

**Solution**

Here $f(x)=4(x-1)$ and $g(x)=x^2-2x+1$. Note that $g(x)=(x-1)^2$ is a perfect square, which makes the factoring easy.

**(i) $(f+g)(x)$**

1. Use $(f+g)(x)=f(x)+g(x)$. $(f+g)(x)=4(x-1)+x^2-2x+1$
2. Expand $4(x-1)=4x-4$. $=4x-4+x^2-2x+1$
3. Collect like terms. $=x^2+2x-3$

(f+g)(x)=x^2+2x-3

**(ii) $(f-g)(x)$**

1. Use $(f-g)(x)=f(x)-g(x)$. Put $g(x)$ in a bracket so the minus sign changes every term. $(f-g)(x)=4(x-1)-(x^2-2x+1)$
2. Remove the brackets. $=4x-4-x^2+2x-1$
3. Collect like terms. $=-x^2+6x-5$

(f-g)(x)=-x^2+6x-5

**(iii) $(f\times g)(x)$**

1. Use $(f\times g)(x)=f(x)\times g(x)$ and write $g(x)=(x-1)^2$. $(f\times g)(x)=4(x-1)\cdot(x-1)^2$
2. Combine the powers of $(x-1)$. $=4(x-1)^3$

(f\times g)(x)=4(x-1)^3

**(iv) $(f\div g)(x)$**

1. Use $(f\div g)(x)=\dfrac{f(x)}{g(x)}$, with $g(x)\neq0$. $(f\div g)(x)=\dfrac{4(x-1)}{(x-1)^2}$
2. Cancel one factor $x-1$ (allowed because $x\neq1$, where $g(x)=0$). $=\dfrac4{x-1},\quad x\neq1$

(f\div g)(x)=\dfrac{4}{x-1},\ x\neq1

**Book answer.** (i) $x^2+2x-3$; (ii) $-x^2+6x-5$; (iii) $4(x-1)^3$; (iv) $\frac4{x-1}$

### Q2

If $f(x)=4x$ and $g(x)=x+1$, find

**Solution**

> **Remember**
> In
>
> (f\circ g)(x)=f(g(x))
>
> the inner function
>
> g
>
> acts first and its output becomes the input of the outer function
>
> f
>
> .
>

**(i) $(f\circ g)(x)$**

1. $(f\circ g)(x)=f(g(x))$: put $g(x)=x+1$ into $f$, that is replace $x$ in $f(x)=4x$ by $x+1$. $(f\circ g)(x)=f(x+1)=4(x+1)$

4(x+1)

**(ii) $(g\circ f)(x)$**

1. $(g\circ f)(x)=g(f(x))$: put $f(x)=4x$ into $g$, replacing $x$ in $g(x)=x+1$ by $4x$. $(g\circ f)(x)=g(4x)=4x+1$

4x+1

**(iii) $(f\circ f)(x)$**

1. Apply $f$ twice: replace $x$ in $f(x)=4x$ by $f(x)=4x$. $(f\circ f)(x)=f(4x)=4(4x)=16x$

16x

**(iv) $(g\circ g)(x)$**

1. Apply $g$ twice: replace $x$ in $g(x)=x+1$ by $x+1$. $(g\circ g)(x)=g(x+1)=(x+1)+1=x+2$

x+2

**Book answer.** (i) $4(x+1)$; (ii) $4x+1$; (iii) $16x$; (iv) $x+2$

### Q3

Find $(f\circ g)(x)$ and $(g\circ f)(x)$, if

**Solution**

> **Tip**
> In general
>
> f\circ g\neq g\circ f
>
> . Each part here shows two different answers.
>

**(i) $f(x)=3-2x$ and $g(x)=x+1$**

1. $(f\circ g)(x)=f(g(x))$: replace $x$ in $f$ by $x+1$. $(f\circ g)(x)=f(x+1)=3-2(x+1)$
2. Remove the bracket and simplify. $=3-2x-2=1-2x$
3. $(g\circ f)(x)=g(f(x))$: replace $x$ in $g$ by $3-2x$. $(g\circ f)(x)=g(3-2x)=(3-2x)+1$
4. Simplify. $=4-2x$

(f\circ g)(x)=-2x+1,\quad (g\circ f)(x)=-2x+4

**(ii) $f(x)=\dfrac2x$ and $g(x)=\dfrac{2x}{x-1}$**

1. $(f\circ g)(x)=f(g(x))$: replace $x$ in $f$ by $\dfrac{2x}{x-1}$. $(f\circ g)(x)=\dfrac{2}{\dfrac{2x}{x-1}}$
2. Dividing by a fraction means multiplying by its reciprocal. $=2\times\dfrac{x-1}{2x}=\dfrac{x-1}{x}$
3. $(g\circ f)(x)=g(f(x))$: replace $x$ in $g$ by $\dfrac2x$. $(g\circ f)(x)=\dfrac{2\cdot\dfrac2x}{\dfrac2x-1}=\dfrac{\dfrac4x}{\dfrac{2-x}{x}}$
4. Multiply top and bottom by $x$ (with $x\neq0$). $=\dfrac{4}{2-x}$

(f\circ g)(x)=\dfrac{x-1}{x},\quad (g\circ f)(x)=\dfrac{4}{2-x}

**(iii) $f(x)=3x$ and $g(x)=\dfrac2{\sqrt{x-1}}$**

1. $(f\circ g)(x)=f(g(x))$: replace $x$ in $f(x)=3x$ by $g(x)$. $(f\circ g)(x)=3\cdot\dfrac2{\sqrt{x-1}}=\dfrac6{\sqrt{x-1}}$
2. $(g\circ f)(x)=g(f(x))$: replace $x$ in $g$ by $3x$. $(g\circ f)(x)=\dfrac2{\sqrt{3x-1}}$

(f\circ g)(x)=\dfrac{6}{\sqrt{x-1}},\quad (g\circ f)(x)=\dfrac{2}{\sqrt{3x-1}}

**(iv) $f(x)=x^2-1$ and $g(x)=\sqrt{x-1}$**

1. $(f\circ g)(x)=f(g(x))$: replace $x$ in $f$ by $\sqrt{x-1}$. $(f\circ g)(x)=\left(\sqrt{x-1}\right)^2-1$
2. The square cancels the root (for $x\ge1$). $=(x-1)-1=x-2$
3. $(g\circ f)(x)=g(f(x))$: replace $x$ in $g$ by $x^2-1$. $(g\circ f)(x)=\sqrt{(x^2-1)-1}$
4. Simplify under the root. $=\sqrt{x^2-2}$

(f\circ g)(x)=x-2,\quad (g\circ f)(x)=\sqrt{x^2-2}

**Book answer.** (i) $-2x+1$, $-2x+4$; (ii) $\frac{x-1}x$, $\frac4{2-x}$; (iii) $\frac6{\sqrt{x-1}}$, $\frac2{\sqrt{3x-1}}$; (iv) $x-2$, $\sqrt{x^2-2}$

### Q4

If $f(x)=x^2$ and $g(x)=2x+1$, find the value of $x$ if

**Solution**

**(i) $(f\circ g)(x)=(g\circ f)(x)$**

1. Find both compositions. $(f\circ g)(x)=f(2x+1)=(2x+1)^2=4x^2+4x+1,\qquad (g\circ f)(x)=g(x^2)=2x^2+1$
2. Equate them. $4x^2+4x+1=2x^2+1$
3. Move all terms to the left and simplify. $2x^2+4x=0$
4. Factorise. $2x(x+2)=0$
5. Set each factor equal to zero. $x=0\quad\text{or}\quad x=-2$

> **Tip**
> Check
>
> x=-2
>
> :
>
> (f\circ g)(-2)=(-3)^2=9
>
> and
>
> (g\circ f)(-2)=2(4)+1=9
>
> . They agree.
>

x=0\ \text{or}\ x=-2

**(ii) $f(x)=g(x)$**

1. Equate the two functions. $x^2=2x+1$
2. Write in standard form. $x^2-2x-1=0$
3. It does not factorise, so use the quadratic formula with $a=1,\ b=-2,\ c=-1$. $x=\dfrac{-(-2)\pm\sqrt{(-2)^2-4(1)(-1)}}{2(1)}=\dfrac{2\pm\sqrt{8}}{2}$
4. Simplify $\sqrt8=2\sqrt2$ and divide by 2. $x=1\pm\sqrt2$

x=1\pm\sqrt2

**(iii) $(g\circ f)(x)=9$**

1. Find $(g\circ f)(x)=g(f(x))$. $(g\circ f)(x)=g(x^2)=2x^2+1$
2. Put it equal to 9. $2x^2+1=9$
3. Subtract 1 and divide by 2. $x^2=4$
4. Take the square root, keeping both signs. $x=\pm2$

x=\pm2

**Book answer.** (i) $x=0,-2$; (ii) $x=1\pm\sqrt2$; (iii) $x=\pm2$

### Q5

Find the inverse of the following functions.

**Solution**

**(i) $f(x)=2x-1$**

1. Write $y=f(x)$. $y=2x-1$
2. Solve for $x$ in terms of $y$. Add 1, then divide by 2. $2x=y+1\;\Rightarrow\;x=\dfrac{y+1}2$
3. Replace $x$ by $f^{-1}(y)$. $f^{-1}(y)=\dfrac{y+1}2$
4. Replace $y$ by $x$. $f^{-1}(x)=\dfrac{x+1}2$
5. Verify: $f^{-1}(f(x))=\dfrac{(2x-1)+1}2=x$.

f^{-1}(x)=\dfrac{1+x}{2}

**(ii) $g(x)=\dfrac2{x-3}$, where $x\neq3$**

1. Write $y=g(x)$. $y=\dfrac2{x-3}$
2. Multiply both sides by $x-3$. $y(x-3)=2$
3. Divide by $y$ and then add 3 (note $y\neq0$ because $\dfrac2{x-3}$ is never 0). $x-3=\dfrac2y\;\Rightarrow\;x=3+\dfrac2y=\dfrac{3y+2}y$
4. Replace $x$ by $g^{-1}(y)$ and then $y$ by $x$. $g^{-1}(x)=\dfrac{3x+2}{x}=\dfrac{2+3x}{x}$
5. Verify: $g^{-1}(g(x))=3+\dfrac{2}{\,2/(x-3)\,}=3+(x-3)=x$.

g^{-1}(x)=\dfrac{2+3x}{x}

**(iii) $f(x)=\sqrt{x+5}$, where $x\ge-5$**

1. Write $y=f(x)$. Since a square root is never negative, $y\ge0$. $y=\sqrt{x+5}$
2. Square both sides to remove the root. $y^2=x+5$
3. Subtract 5. $x=y^2-5$
4. Replace $x$ by $f^{-1}(y)$ and then $y$ by $x$. $f^{-1}(x)=x^2-5$
5. The range of $f$ is $[0,\infty)$, which is the domain of $f^{-1}$, so $f^{-1}$ is used for $x\ge0$. Verify: $f^{-1}(f(x))=(\sqrt{x+5})^2-5=x$.

f^{-1}(x)=x^2-5,\ x\ge0

**(iv) $g(x)=(x-3)^2$, where $x\ge3$**

1. Write $y=g(x)$. $y=(x-3)^2$
2. Take square roots. This gives $x-3=\pm\sqrt y$. $x-3=\pm\sqrt y$
3. The domain is $x\ge3$, so $x-3\ge0$. Only the positive root can be used. $x-3=\sqrt y$
4. Add 3. $x=3+\sqrt y$
5. Replace $x$ by $g^{-1}(y)$ and then $y$ by $x$. $g^{-1}(x)=3+\sqrt x,\quad x\ge0$
6. Verify: $g^{-1}(g(x))=3+\sqrt{(x-3)^2}=3+(x-3)=x$ because $x-3\ge0$.

> **Common mistake**
> The domain restriction
>
> x\ge3
>
> is what makes
>
> g
>
> one-one, so that its inverse exists. It removes the second sign: choosing
>
> 3-\sqrt x
>
> would give values below 3, which are outside the domain.
>

g^{-1}(x)=3+\sqrt{x}

**Book answer.** (i) $\frac{1+x}2$; (ii) $\frac{2+3x}x$; (iii) $x^2-5$; (iv) $3\pm\sqrt x$ (the book keeps both signs)

**Note.** In part (iv) only $3+\sqrt x$ is correct for the domain $x\ge3$; the key's $\pm$ is not needed.

### Q6

If $f(x)=\dfrac3{x-5}$ and $g(x)=x+\dfrac32$, find the value of $f^{-1}(1)$ and $g^{-1}\left(\tfrac12\right)$.

**Solution**

**(i) $f^{-1}(1)$ where $f(x)=\dfrac3{x-5}$**

1. Method: $f^{-1}(1)$ is the number $x$ with $f(x)=1$. Set $f(x)=1$. $\dfrac3{x-5}=1$
2. Multiply by $x-5$ and add 5. $3=x-5\;\Rightarrow\;x=8$
3. Check using the inverse formula: from $y=\dfrac3{x-5}$ follows $x=5+\dfrac3y$, so $f^{-1}(y)=5+\dfrac3y$ and $f^{-1}(1)=5+3=8$.

f^{-1}(1)=8

**(ii) $g^{-1}\left(\tfrac12\right)$ where $g(x)=x+\dfrac32$**

1. Find the inverse. Write $y=x+\tfrac32$ and solve for $x$. $x=y-\tfrac32$
2. So $g^{-1}(y)=y-\tfrac32$. Put $y=\tfrac12$. $g^{-1}\left(\tfrac12\right)=\tfrac12-\tfrac32=-1$
3. Check: $g(-1)=-1+\tfrac32=\tfrac12$.

g^{-1}\left(\tfrac12\right)=-1

**Book answer.** $f^{-1}(1)=8$, $g^{-1}(\frac12)=-1$

## Exercise 6.3p. 137

Sketching and reading graphs of linear and non-linear functions (the vertical line test), parabolas through their vertex and intercepts, solving a linear and a quadratic equation graphically, and tangents.

### Q1

Identify the graphs of linear and non-linear functions from the following? Also indicate the graphs which are graphs of functions by applying vertical line test.

**Solution**

> **Remember**
> Vertical line test: a graph is the graph of a function only if every vertical line cuts it at not more than one point. A graph is linear if it is a straight line.
>

**(i) Graph (i): a U-shaped curve opening upwards**

1. The graph is a smooth curve (a parabola), not a straight line. $\text{non-linear}$
2. Apply the vertical line test: any vertical line cuts the curve at only one point.
3. So it is the graph of a function.

\text{Non-linear; it is a function}

**(ii) Graph (ii): a closed oval curve**

1. The graph is a curve, not a straight line. $\text{non-linear}$
2. Draw a vertical line through the oval. It cuts the curve at two points (one above and one below the $x$-axis).
3. One value of $x$ has two values of $y$, so it is not the graph of a function.

![A vertical line meets the closed curve at two points, so it is not the graph of a function.](../../images-shared/chart/fe5b1b93f2bd2ee7.png)

*A vertical line meets the closed curve at two points, so it is not the graph of a function.*

\text{Non-linear; not a function}

**(iii) Graph (iii): a curve rising from bottom left to top right with a flat piece at the origin**

1. The graph bends, so it is not a straight line. It has the shape of $y=x^3$. $\text{non-linear}$
2. Every vertical line cuts it at exactly one point.
3. So it is the graph of a function.

\text{Non-linear; it is a function}

**(iv) Graph (iv): a straight line rising to the right**

1. The graph is a straight line, so it is the graph of a linear function. $\text{linear}$
2. A non-vertical line is cut by every vertical line only once.
3. So it is the graph of a function.

\text{Linear; it is a function}

**(v) Graph (v): a curve opening to the right, above and below the $x$-axis**

1. It is a curve, not a straight line. $\text{non-linear}$
2. It is a parabola lying on its side. A vertical line such as $x=4$ cuts it at two points, one above and one below the $x$-axis.
3. So it is not the graph of a function.

![The vertical line $x=4$ meets the curve at two points.](../../images-shared/chart/a12dcb572ed3dd52.png)

*The vertical line $x=4$ meets the curve at two points.*

\text{Non-linear; not a function}

**(vi) Graph (vi): a V-shaped graph with its vertex at the origin**

1. It is made of two straight pieces joined at a corner, so it is not a single straight line. It has the shape of $y=|x|$. $\text{non-linear}$
2. Every vertical line cuts it at exactly one point.
3. So it is the graph of a function.

\text{Non-linear; it is a function}

**Book answer.** (i), (iii), (iv) and (vi) are graphs of functions

**Note.** The key prints "(i), (iii), (iv) and (iv)"; the last one should be (vi). Only (iv) is linear.

### Q2

Sketch the graph of the following functions and identify the graphs which are linear.

**Solution**

**(i) $y=3x+2$**

1. This has the form $y=ax+b$ with $a=3\neq0$, a linear function, so its graph is a straight line. Two points are enough; find the intercepts.
2. $y$-intercept: put $x=0$. $y=3(0)+2=2\;\Rightarrow\;(0,2)$
3. $x$-intercept: put $y=0$. $0=3x+2\;\Rightarrow\;x=-\tfrac23\;\Rightarrow\;\left(-\tfrac23,0\right)$
4. Check one more point with $x=1$: $y=5$.

| x | -2 | -1 | 0 | 1 |
| --- | --- | --- | --- | --- |
| $y$ | $-4$ | $-1$ | $2$ | $5$ |

![A straight line, so $y=3x+2$ is linear.](../../images-shared/chart/3f6545c96882160c.png)

*A straight line, so $y=3x+2$ is linear.*

\text{Linear (straight line through }(0,2)\text{ and }(-\tfrac23,0))

**(ii) $y=x$**

1. This is the identity function. Every point has equal coordinates, so the line passes through the origin and bisects the first and third quadrants.
2. Take a few points. $(-2,-2),\ (0,0),\ (2,2)$

| x | -2 | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- | --- |
| $y$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |

![A straight line through the origin: linear.](../../images-shared/chart/17890d0cbe700646.png)

*A straight line through the origin: linear.*

\text{Linear (straight line through the origin)}

**(iii) $y=x^2$**

1. This is a quadratic function, so the graph is a parabola that opens upwards ($a=1>0$).
2. Vertex: $h=\dfrac{-b}{2a}=0$, $k=c-\dfrac{b^2}{4a}=0$, so the vertex is $(0,0)$. The curve is symmetric about the $y$-axis. $(h,k)=(0,0)$
3. Table of values.

| x | -3 | -2 | -1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | $9$ | $4$ | $1$ | $0$ | $1$ | $4$ | $9$ |

![A U-shaped curve, not a straight line: non-linear.](../../images-shared/chart/1cb5e66c3712f45a.png)

*A U-shaped curve, not a straight line: non-linear.*

\text{Not linear (a parabola)}

**Book answer.** (i) linear; (ii) linear; (iii) not linear

### Q3 · FBISE SSC-II 2026 Annual I, Set D, Q.2 (iii) · FBISE SSC-II 2026 Annual I, Set D, Q.2 (iv) OR

Sketch the graph of the following functions.

**Solution**

**(i) $y=3^x$**

1. This is an exponential function $a^x$ with $a=3>1$. Its $y$-intercept is $3^0=1$. $y=1\text{ at }x=0$
2. The $x$-axis ($y=0$) is a horizontal asymptote: as $x\to-\infty$, $y\to0$ but never reaches 0. As $x\to\infty$, $y\to\infty$ quickly.
3. Table of values.

| x | -2 | -1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- |
| $y$ | $\tfrac19$ | $\tfrac13$ | $1$ | $3$ | $9$ | $27$ |

![The graph rises steeply and approaches the $x$-axis on the left.](../../images-shared/chart/13ca403c9cf85a51.png)

*The graph rises steeply and approaches the $x$-axis on the left.*

\text{Exponential curve through }(0,1)\text{ with asymptote }y=0

**(ii) $y=|x|$**

1. The absolute value is $|x|=x$ for $x\ge0$ and $|x|=-x$ for $x<0$. The graph is therefore two half lines meeting at the vertex $(0,0)$.
2. Table of values.

| x | -3 | -2 | -1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | $3$ | $2$ | $1$ | $0$ | $1$ | $2$ | $3$ |

![A V-shaped graph with vertex at the origin. The domain is $\mathbb{R}$ and the range is $y\ge0$.](../../images-shared/chart/22598f7d64979166.png)

*A V-shaped graph with vertex at the origin. The domain is $\mathbb{R}$ and the range is $y\ge0$.*

\text{V-shaped graph, vertex }(0,0)

**(iii) $y=x^3$**

1. Leading coefficient is $1>0$, so the graph runs from bottom left to top right. For each point $(x,y)$ the point $(-x,-y)$ is also on the graph, so it is symmetric about the origin, which is its turning point.
2. Table of values.

| x | -2 | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- | --- |
| $y$ | $-8$ | $-1$ | $0$ | $1$ | $8$ |

![The cubic passes through the origin and is symmetric about it.](../../images-shared/chart/417113a8b788fe76.png)

*The cubic passes through the origin and is symmetric about it.*

\text{Cubic curve through the origin}

**(iv) $y=\sqrt{x+2}$**

1. The root needs a non-negative input. $x+2\ge0\;\Rightarrow\;x\ge-2$
2. So the graph begins at $(-2,0)$. It is the graph of $\sqrt x$ moved 2 units to the left.
3. Table of values.

| x | -2 | -1 | 2 | 7 |
| --- | --- | --- | --- | --- |
| $y$ | $0$ | $1$ | $2$ | $3$ |

![The graph starts at $(-2,0)$ and keeps rising slowly. Domain $x\ge-2$, range $y\ge0$.](../../images-shared/chart/a66bc0bf92afbc21.png)

*The graph starts at $(-2,0)$ and keeps rising slowly. Domain $x\ge-2$, range $y\ge0$.*

\text{Half-parabola starting at }(-2,0)

**(v) $y=\dfrac1{x-1}$**

1. The denominator is zero at $x=1$, so $x=1$ is excluded and the line $x=1$ is a vertical asymptote. $x-1=0\;\Rightarrow\;x=1$
2. As $x\to\pm\infty$, $y\to0$, so $y=0$ is a horizontal asymptote.
3. $y$-intercept: put $x=0$. $y=\dfrac1{0-1}=-1$
4. There is no $x$-intercept, because $\dfrac1{x-1}$ is never 0. Table of values.

| x | -1 | 0 | \tfrac12 | \tfrac32 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- |
| $y$ | $-\tfrac12$ | $-1$ | $-2$ | $2$ | $1$ | $\tfrac12$ |

![Two branches, one on each side of the asymptote $x=1$. This is the graph of $\dfrac1x$ moved 1 unit to the right.](../../images-shared/chart/8ca281bda25c01d7.png)

*Two branches, one on each side of the asymptote $x=1$. This is the graph of $\dfrac1x$ moved 1 unit to the right.*

\text{Reciprocal curve with asymptotes }x=1,\ y=0

**Book answer.** Parts (i) and (iv) are shown in the key; (ii), (iii) and (v) are left to the student

### Q4

Check whether the curve (parabola) drawn for the following functions will open upwards or downwards. Also find $x$-intercept, $y$-intercept and sketch the graph of the given functions.

**Solution**

> **Remember**
> For
>
> y=ax^2+bx+c
>
> : opens upwards if
>
> a>0
>
> , downwards if
>
> a<0
>
> . Vertex
>
> (h,k)
>
> with
>
> h=\dfrac{-b}{2a}
>
> ,
>
> k=c-\dfrac{b^2}{4a}
>
> .
>

**(i) $f(x)=(x-1)^2$**

1. Expand to the form $ax^2+bx+c$. $f(x)=x^2-2x+1,\quad a=1,\ b=-2,\ c=1$
2. Direction: $a=1>0$, so the parabola opens upwards.
3. $y$-intercept: put $x=0$. $f(0)=(0-1)^2=1\;\Rightarrow\;(0,1)$
4. $x$-intercept: put $f(x)=0$. $(x-1)^2=0\;\Rightarrow\;x=1\;\Rightarrow\;(1,0)$
5. Vertex: $h=\dfrac{-b}{2a}=\dfrac{2}{2}=1$ and $k=c-\dfrac{b^2}{4a}=1-\dfrac44=0$. $(h,k)=(1,0)$
6. The vertex lies on the $x$-axis, so the parabola touches the axis only once. The line of symmetry is $x=1$.

| x | -1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- |
| $f(x)$ | $4$ | $1$ | $0$ | $1$ | $4$ |

![Upward parabola touching the $x$-axis at its vertex $(1,0)$.](../../images-shared/chart/c7d57061609c4e25.png)

*Upward parabola touching the $x$-axis at its vertex $(1,0)$.*

\text{Opens upwards; }x\text{-intercept }1;\ y\text{-intercept }1

**(ii) $f(x)=-x^2+2$**

1. Here $a=-1,\ b=0,\ c=2$. Since $a<0$, the parabola opens downwards.
2. $y$-intercept: put $x=0$. $f(0)=2\;\Rightarrow\;(0,2)$
3. $x$-intercepts: put $f(x)=0$. $-x^2+2=0\;\Rightarrow\;x^2=2\;\Rightarrow\;x=\pm\sqrt2$
4. Vertex: $h=\dfrac{-b}{2a}=0$ and $k=c-\dfrac{b^2}{4a}=2$. $(h,k)=(0,2)$
5. The line of symmetry is the $y$-axis ($x=0$).

| x | -2 | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- | --- |
| $f(x)$ | $-2$ | $1$ | $2$ | $1$ | $-2$ |

![Downward parabola with vertex $(0,2)$.](../../images-shared/chart/ede0eb02aae1df8d.png)

*Downward parabola with vertex $(0,2)$.*

\text{Opens downwards; }x\text{-intercepts }\pm\sqrt2;\ y\text{-intercept }2

**(iii) $f(x)=3-(x+2)^2$**

1. Expand to standard form. $f(x)=3-(x^2+4x+4)=-x^2-4x-1$
2. So $a=-1,\ b=-4,\ c=-1$. Since $a<0$, the parabola opens downwards.
3. $y$-intercept: put $x=0$. $f(0)=3-(2)^2=3-4=-1\;\Rightarrow\;(0,-1)$
4. $x$-intercepts: put $f(x)=0$. $(x+2)^2=3\;\Rightarrow\;x+2=\pm\sqrt3\;\Rightarrow\;x=-2\pm\sqrt3$
5. Numerically $x\approx-0.27$ and $x\approx-3.73$.
6. Vertex: the form $f(x)=a(x-h)^2+k$ gives it directly, $h=-2,\ k=3$. $(h,k)=(-2,3)$

| x | -4 | -3 | -2 | -1 | 0 |
| --- | --- | --- | --- | --- | --- |
| $f(x)$ | $-1$ | $2$ | $3$ | $2$ | $-1$ |

![Downward parabola with vertex $(-2,3)$ crossing the $x$-axis at $-2\pm\sqrt3$.](../../images-shared/chart/f509d067fd38ec5b.png)

*Downward parabola with vertex $(-2,3)$ crossing the $x$-axis at $-2\pm\sqrt3$.*

\text{Opens downwards; }x\text{-intercepts }-2\pm\sqrt3;\ y\text{-intercept }-1

**(iv) $f(x)=-x^2+2x+3$**

1. Here $a=-1,\ b=2,\ c=3$. Since $a<0$, the parabola opens downwards.
2. $y$-intercept: put $x=0$. $f(0)=3\;\Rightarrow\;(0,3)$
3. $x$-intercepts: put $f(x)=0$ and multiply by $-1$. $x^2-2x-3=0$
4. Factorise. $(x-3)(x+1)=0\;\Rightarrow\;x=3\ \text{or}\ x=-1$
5. Vertex: $h=\dfrac{-b}{2a}=\dfrac{-2}{-2}=1$ and $k=c-\dfrac{b^2}{4a}=3-\dfrac{4}{-4}=4$. $(h,k)=(1,4)$

| x | -2 | -1 | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f(x)$ | $-5$ | $0$ | $3$ | $4$ | $3$ | $0$ | $-5$ |

![Downward parabola with vertex $(1,4)$.](../../images-shared/chart/c3a907daaf6de06e.png)

*Downward parabola with vertex $(1,4)$.*

\text{Opens downwards; }x\text{-intercepts }-1,\,3;\ y\text{-intercept }3

**Book answer.** (i) up, 1, 1; (ii) down, $\pm\sqrt2$, 2; (iii) down, $2\pm\sqrt3$, 2 (misprint); (iv) down, $-1,3$, 3

**Note.** In part (iii) the key's intercepts do not satisfy $f(x)=3-(x+2)^2$: the correct values are $x=-2\pm\sqrt3$ and $y=-1$.

### Q5

Find the values of $h$ and $k$ if $y=hx^2+2x+k$ cuts $x$-axis and $y$-axis at $(-3,0)$ and $(0,2)$ respectively.

**Solution**

1. The curve cuts the $y$-axis at $(0,2)$, so $x=0,\ y=2$ satisfies the equation. $2=h(0)^2+2(0)+k\;\Rightarrow\;k=2$
2. The curve cuts the $x$-axis at $(-3,0)$, so $x=-3,\ y=0$ satisfies it. Substitute $k=2$. $0=h(-3)^2+2(-3)+2$
3. Simplify. $0=9h-6+2\;\Rightarrow\;9h=4$
4. Solve for $h$. $h=\dfrac49$
5. Check: $y=\tfrac49x^2+2x+2$ at $x=-3$ gives $4-6+2=0$.

h=\dfrac49,\quad k=2

**Book answer.** $h=\frac49$, $k=2$

### Q6

Solve the following equations graphically.

**Solution**

> **Remember**
> Draw both graphs on the same axes. The points where they cross satisfy both equations, so their coordinates are the solution.
>

**(i) $f(x)=x+2$, $g(x)=x^2-3x+2$**

1. $f$ is linear, so its graph is a straight line. Table of values.

| x | -1 | 0 | 1 | 2 | 4 |
| --- | --- | --- | --- | --- | --- |
| $f(x)$ | $1$ | $2$ | $3$ | $4$ | $6$ |

1. $g(x)=x^2-3x+2$: $a=1>0$ so it opens upwards. Vertex $h=\dfrac{-b}{2a}=\dfrac32=1.5$ and $k=c-\dfrac{b^2}{4a}=2-\dfrac94=-0.25$. $(h,k)=(1.5,-0.25)$
2. Intercepts: $y$-intercept $g(0)=2$; $x$-intercepts from $(x-1)(x-2)=0$, that is $x=1,2$. Table of values.

| x | -1 | 0 | 1 | 1.5 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $g(x)$ | $6$ | $2$ | $0$ | $-0.25$ | $0$ | $2$ | $6$ |

![The line and the parabola cross at $(0,2)$ and $(4,6)$.](../../images-shared/chart/00454edb77d5c7b9.png)

*The line and the parabola cross at $(0,2)$ and $(4,6)$.*

1. Read the points where the two graphs meet: $(0,2)$ and $(4,6)$.
2. Check by algebra: $x+2=x^2-3x+2\Rightarrow x^2-4x=0\Rightarrow x(x-4)=0$, so $x=0$ or $x=4$, with $y=2$ and $y=6$. $x=0,\ y=2;\qquad x=4,\ y=6$

\text{Solution set}=\{(0,2),(4,6)\}

**(ii) $f(x)=2x+5$, $g(x)=2x^2+1$**

1. $f$ is linear. Table of values.

| x | -2 | -1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- |
| $f(x)$ | $1$ | $3$ | $5$ | $7$ | $9$ | $11$ |

1. $g(x)=2x^2+1$: $a=2>0$ so it opens upwards; vertex $h=0$, $k=1$, so $(0,1)$. It is symmetric about the $y$-axis. Table of values.

| x | -2 | -1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- |
| $g(x)$ | $9$ | $3$ | $1$ | $3$ | $9$ | $19$ |

![The line and the parabola cross at $(-1,3)$ and $(2,9)$.](../../images-shared/chart/c9c94b2b321e02cf.png)

*The line and the parabola cross at $(-1,3)$ and $(2,9)$.*

1. The graphs meet at $(-1,3)$ and $(2,9)$.
2. Check by algebra: $2x+5=2x^2+1\Rightarrow 2x^2-2x-4=0\Rightarrow x^2-x-2=0\Rightarrow(x-2)(x+1)=0$. $x=2\ (y=9)\quad\text{or}\quad x=-1\ (y=3)$

\text{Solution set}=\{(-1,3),(2,9)\}

**Book answer.** Graphs are shown in the key (part (i) is left to the student)

### Q7

If demand function of a product is $D(x)=100-5x$ and supply function is $S(x)=x-200$. Draw graphs of both functions on same graph by using same scale and find the value of $x$ for which the supply will become equal to demand?

**Solution**

1. Both functions are linear, so each graph is a straight line. Make a table for each.

| x | 0 | 20 | 40 | 50 | 60 | 80 |
| --- | --- | --- | --- | --- | --- | --- |
| $D(x)=100-5x$ | $100$ | $0$ | $-100$ | $-150$ | $-200$ | $-300$ |
| $S(x)=x-200$ | $-200$ | $-180$ | $-160$ | $-150$ | $-140$ | $-120$ |

![The demand line falls and the supply line rises; they cross at $x=50$.](../../images-shared/chart/ea369c5cc763f329.png)

*The demand line falls and the supply line rises; they cross at $x=50$.*

1. Supply equals demand where the two graphs meet. Read $x=50$ from the graph.
2. Check by algebra: set $S(x)=D(x)$. $x-200=100-5x$
3. Collect the $x$ terms on the left and numbers on the right. $x+5x=100+200\;\Rightarrow\;6x=300$
4. Divide by 6. $x=50$
5. At this value both functions equal $100-5(50)=-150$.

x=50

**Book answer.** Supply will become equal to demand at $x=50$

**Note.** The common value is $-150$, which is negative; this is a feature of the functions given in the book (the question asks only for $x$).

### Q8

The growth of the population of a town is given by the function, $P(t)=50{,}000(1.05)^t$, where $t$ is the time in years. Draw the graph of this function and find the population growth over 5 years.

**Solution**

This is an exponential function $a^t$-type with growth factor $1.05>1$, so the population rises by 5% each year. Start by making a table of values.

| t (years) | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| $P(t)$ | $50\,000$ | $52\,500$ | $55\,125$ | $57\,881$ | $60\,775$ | $63\,814$ |

![The population curve rises slowly at first and then faster. (The horizontal axis is $t$ in years.)](../../images-shared/chart/cf8bff1b0d52e8f7.png)

*The population curve rises slowly at first and then faster. (The horizontal axis is $t$ in years.)*

1. From the graph, read $P(5)$ at $t=5$.
2. Calculate it exactly. $P(5)=50000(1.05)^5=50000\times1.27628=63814$
3. The increase over 5 years is the final population minus the starting population $P(0)=50000$. $63814-50000=13814$

> **Note**
> The book's answer 63814 is the population after 5 years. The growth (increase) over the 5 years is about 13\,814 people.
>

P(5)\approx63\,814;\ \text{growth}\approx13\,814

**Book answer.** 63814 (approx.)

**Note.** The key's 63814 is the population after 5 years, not the increase. The increase is $63814-50000=13814$.

### Q9

Draw gradient of the curve $y=\tfrac12x^2$ by drawing tangent line at $x=2$.

**Solution**

1. Make a table of values of $y=\tfrac12x^2$.

| x | -2 | -1 | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | $2$ | $0.5$ | $0$ | $0.5$ | $2$ | $4.5$ | $8$ |

1. At $x=2$ the point on the curve is $(2,2)$. Draw the tangent there: a straight line that touches the curve only at $(2,2)$ and has equal space on both sides, so that the curve does not cross it.
2. Pick another point on the tangent line, for example $(4,6)$ (and $(0,-2)$, which also lies on it).

![The tangent touches the parabola at $(2,2)$. The right triangle gives run $=2$ and rise $=4$.](../../images-shared/chart/c8550a4c6df3ff4a.png)

*The tangent touches the parabola at $(2,2)$. The right triangle gives run $=2$ and rise $=4$.*

1. Use the gradient formula with $(x_1,y_1)=(2,2)$ and $(x_2,y_2)=(4,6)$. $\text{gradient}=\dfrac{y_2-y_1}{x_2-x_1}=\dfrac{\text{change in }y}{\text{change in }x}$
2. Substitute. $=\dfrac{6-2}{4-2}=\dfrac42=2$
3. The tangent goes up from left to right, so its slope is positive, as expected.

\text{gradient at }x=2\text{ is }2

**Book answer.** Draw yourself (the key leaves it to the student)

### Q10

A logistics company charges a base fee of 50 dollars and additional charges of 0.5 dollars per mile for transporting goods. If a shipment travels 250 miles, what is the total cost?

**Solution**

1. Let $x$ be the number of miles. The cost is the base fee plus 0.5 dollars for each mile. $C(x)=50+0.5x$
2. Put $x=250$. $C(250)=50+0.5(250)$
3. Simplify. $=50+125=175$

![The cost rises in a straight line from the base fee of 50 dollars; at 250 miles it is 175 dollars.](../../images-shared/chart/d41ba212a10a855b.png)

*The cost rises in a straight line from the base fee of 50 dollars; at 250 miles it is 175 dollars.*

\text{Total cost}=175\text{ dollars}

**Book answer.** 175 dollars

## Miscellaneous Exercise-6p. 138–139

Revision of the whole unit: types of functions, relations, intercepts, inverses, composite functions, parabolas, intersections of graphs and exponential models.

### Q1 (i)

If $A=\{-2,0,2\}$ and $B=\{0,2\}$ and $f:A\to B$ is defined as $f=\{(-2,2),(0,0),(2,0)\}$, what type of function is $f$?

- A. into
- **B. onto** ← correct answer
- C. injective
- D. bijective

**Why**

The range of $f$ is the set of second elements, $\{2,0,0\}=\{0,2\}$. This equals $B$, so every element of $B$ is an image and $f$ is **onto**.

It is not into (the range is not a proper subset of $B$). It is not one-one because $0$ and $2$ both have image 0, so it is neither injective nor bijective.

**Book answer.** (b)

### Q1 (ii)

If number of elements in set $X$ is 3 and number of elements in set $Y$ is 2, how many binary relations are possible from $Y$ to $X$?

- A. 4
- B. 6
- **C. $2^6$** ← correct answer
- D. $2^9$

**Why**

A binary relation from $Y$ to $X$ is a subset of $Y\times X$. This product has $n(Y)\cdot n(X)=2\times3=6$ ordered pairs.

A set of 6 elements has $2^6$ subsets, so there are $2^{6}=64$ relations. (Option (b) is the number of pairs, not the number of subsets.)

**Book answer.** (c)

### Q1 (iii)

What is the domain of the relation $g=\{(1,0),(2,2),(3,4)\}$?

- A. $\{0,1,2,3\}$
- B. $\{0,2,4\}$
- **C. $\{1,2,3\}$** ← correct answer
- D. $\{0,1,2,3,4\}$

**Why**

The domain is the set of first elements of the ordered pairs: $1,2,3$. So $\text{dom}(g)=\{1,2,3\}$.

Option (b) is the range, the set of second elements.

**Book answer.** (c)

### Q1 (iv)

What is the $x$-intercept of every point on $y$-axis?

- **A. 0** ← correct answer
- B. 1
- C. $-1$
- D. undefined

**Why**

Every point on the $y$-axis has $x$-coordinate 0, so its distance from the $y$-axis is 0. The $x$-coordinate of a point is $0$ for all points on the $y$-axis.

**Book answer.** (a)

### Q1 (v)

At what point will the graph of $y=2x^2-1$ cut $y$-axis?

- A. $\left(\pm\dfrac1{\sqrt2},0\right)$
- B. $-1$
- **C. $(0,-1)$** ← correct answer
- D. $(-1,0)$

**Why**

The graph cuts the $y$-axis where $x=0$. Then $y=2(0)^2-1=-1$, so the point is $(0,-1)$.

Option (a) gives the points where the graph cuts the $x$-axis ($y=0$). Option (b) is a number, not a point.

**Book answer.** (c)

### Q1 (vi)

If $y=2x-1$, what is $f^{-1}(x)$?

- A. $\dfrac{1+y}2$
- B. $2y-1$
- **C. $\dfrac{1+x}2$** ← correct answer
- D. $y+1$

**Why**

Solve $y=2x-1$ for $x$: $2x=y+1$, so $x=\dfrac{1+y}2$. Replacing $y$ by $x$ gives $f^{-1}(x)=\dfrac{1+x}2$.

Option (a) is $f^{-1}(y)$, the same rule written with $y$ as the variable, but the question asks for $f^{-1}(x)$.

**Book answer.** (c)

### Q1 (vii)

If $f(x)=\tfrac12x$, what is $f^2(x)$?

- A. $\dfrac1{4x}$
- **B. $\tfrac14x$** ← correct answer
- C. $2x$
- D. $\tfrac14x^2$

**Why**

$f^2(x)$ means $f(f(x))$, the function applied twice (not the square of $f(x)$).

> f^2(x)=f\left(\tfrac12x\right)=\tfrac12\cdot\tfrac12x=\tfrac14x
>

Option (d) is wrong because it squares $x$.

**Book answer.** (b)

### Q1 (viii)

If $y=\dfrac{x}{x-2}$, for what value of $x$ will the function become undefined?

- A. 0
- B. $-2$
- **C. 2** ← correct answer
- D. $\pm2$

**Why**

A fraction is undefined when its denominator is zero: $x-2=0$ gives $x=2$.

At $x=0$ the value is $0$, which is defined. The value $-2$ gives $\frac{-2}{-4}=\frac12$, also defined.

**Book answer.** (c)

### Q1 (ix)

Which of the following is an exponential function?

- A. $\left(\tfrac13\right)^x$
- B. $e^x$
- C. $2^x$
- **D. All of these** ← correct answer

**Why**

An exponential function has the form $f(x)=a^x$ with $a>0$ and $a\neq1$. Here the bases are $\tfrac13$, $e\approx2.718$ and 2. All satisfy the condition, so all three are exponential functions.

**Book answer.** (d)

### Q1 (x)

If $f(x)=\tfrac23x^2-5$, what is the value of $f(-3)$?

- A. 0
- **B. 1** ← correct answer
- C. $-3$
- D. $-1$

**Why**

1. Substitute $x=-3$. $f(-3)=\tfrac23(-3)^2-5$
2. $(-3)^2=9$, so $\tfrac23\times9=6$. $=6-5=1$

**Book answer.** (b)

### Q2

Find inverse of $f(x)=\dfrac{3x}{2x-1}$. At what value of the variable, $f^{-1}(x)$ will be undefined? Also find $f^{-1}(-1)$.

**Solution**

**Inverse**

1. Write $y=f(x)$. $y=\dfrac{3x}{2x-1}$
2. Multiply both sides by $2x-1$ to clear the fraction. $y(2x-1)=3x$
3. Expand the left side. $2xy-y=3x$
4. Collect the terms containing $x$ on one side. $2xy-3x=y$
5. Take $x$ common and divide. $x(2y-3)=y\;\Rightarrow\;x=\dfrac{y}{2y-3}$
6. Replace $x$ by $f^{-1}(y)$, then $y$ by $x$. $f^{-1}(x)=\dfrac{x}{2x-3}$

**Where it is undefined**

1. $f^{-1}(x)$ is undefined when its denominator is zero. $2x-3=0\;\Rightarrow\;x=\dfrac32$

**Value**

1. Put $x=-1$ in $f^{-1}(x)$. $f^{-1}(-1)=\dfrac{-1}{2(-1)-3}=\dfrac{-1}{-5}=\dfrac15$
2. Check: $f\left(\tfrac15\right)=\dfrac{3/5}{2/5-1}=\dfrac{3/5}{-3/5}=-1$.

f^{-1}(x)=\dfrac{x}{2x-3};\ \text{undefined at }x=\tfrac32;\ f^{-1}(-1)=\tfrac15

**Book answer.** $f^{-1}(x)=\frac{x}{2x-3}$, undefined at $x=\frac32$, $f^{-1}(-1)=\frac15$

### Q3

Sketch the graph of the quadratic function $y=-x^2-4x$. Will it open upward or downward?

**Solution**

1. Compare with $y=ax^2+bx+c$. $a=-1,\ b=-4,\ c=0$
2. Since $a=-1<0$, the parabola opens downward.
3. Vertex: $h=\dfrac{-b}{2a}=\dfrac{4}{-2}=-2$ and $k=c-\dfrac{b^2}{4a}=0-\dfrac{16}{-4}=4$. $(h,k)=(-2,4)$
4. $y$-intercept: put $x=0$. $y=0\;\Rightarrow\;(0,0)$
5. $x$-intercepts: put $y=0$ and factorise. $-x(x+4)=0\;\Rightarrow\;x=0\ \text{or}\ x=-4$
6. The line of symmetry is $x=-2$. Table of values.

| x | -5 | -4 | -3 | -2 | -1 | 0 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | $-5$ | $0$ | $3$ | $4$ | $3$ | $0$ | $-5$ |

![A downward parabola with vertex $(-2,4)$ through the origin and $(-4,0)$.](../../images-shared/chart/270916064e5bd22a.png)

*A downward parabola with vertex $(-2,4)$ through the origin and $(-4,0)$.*

\text{Opens downward; vertex }(-2,4)

**Book answer.** Downwards

### Q4

Find the equation in the form of $y=ax^2+bx+c$ which cuts $x$-axis at $(-1,0)$ and $(1,0)$ and $y$-axis at $(0,10)$.

**Solution**

1. The $y$-axis point $(0,10)$ gives $c$ directly: put $x=0$, $y=10$. $10=a(0)^2+b(0)+c\;\Rightarrow\;c=10$
2. Use $(1,0)$: put $x=1$, $y=0$ and $c=10$. $0=a+b+10\qquad(1)$
3. Use $(-1,0)$: put $x=-1$, $y=0$ and $c=10$. $0=a-b+10\qquad(2)$
4. Add (1) and (2) to eliminate $b$. $0=2a+20\;\Rightarrow\;a=-10$
5. Put $a=-10$ in (1). $0=-10+b+10\;\Rightarrow\;b=0$
6. Write the equation. $y=-10x^2+0x+10=-10x^2+10$
7. Check: $y(1)=-10+10=0$, $y(-1)=0$ and $y(0)=10$.

y=-10x^2+10

**Book answer.** $y=-10x^2+10$

### Q5

For the function $f$ defined by $f(x)=x^2-x-6$, find the value of $x$ if $f(x)=f(3)$.

**Solution**

1. Find $f(3)$. $f(3)=3^2-3-6=9-3-6=0$
2. Set $f(x)=f(3)=0$. $x^2-x-6=0$
3. Factorise: two numbers with product $-6$ and sum $-1$ are $-3$ and $2$. $(x-3)(x+2)=0$
4. Set each factor equal to zero. $x=3\quad\text{or}\quad x=-2$

> **Note**
> x=3
>
> is the trivial solution (the same input). The new value that has the same image as 3 is
>
> x=-2
>
> .
>

x=3\ \text{or}\ x=-2

**Book answer.** $x=-2,3$

### Q6

Find the inverse function to convert Celsius to Fahrenheit, if $C=\tfrac59(F-32)$ and use it to convert $25^\circ$C to Celsius graphically.

**Solution**

**Inverse**

1. The given function converts $F$ to $C$. Its inverse converts $C$ to $F$. Write $C=\tfrac59(F-32)$ and solve for $F$.
2. Multiply both sides by $\tfrac95$. $\tfrac95C=F-32$
3. Add 32. $F=\tfrac95C+32$
4. So the inverse function is $F=\tfrac95C+32$.

Now draw the graph of $F=\tfrac95C+32$ and read the value of $F$ for $C=25$. Table of values:

| C | 0 | 10 | 20 | 25 | 30 |
| --- | --- | --- | --- | --- | --- |
| $F$ | $32$ | $50$ | $68$ | $77$ | $86$ |

![Go up from $C=25$ to the line, then across to the $F$-axis: $F=77$.](../../images-shared/chart/a7f951200fc81e87.png)

*Go up from $C=25$ to the line, then across to the $F$-axis: $F=77$.*

**Check**

1. Check by substitution. $F=\tfrac95(25)+32=45+32=77$

F=\tfrac95C+32;\quad 25^\circ\text{C}=77^\circ\text{F}

**Book answer.** $F=\frac95C+32$, $77^\circ$F

**Note.** The question says "convert $25^\circ$C to Celsius", which is a misprint. The inverse function converts Celsius to Fahrenheit, and the key's answer $77^\circ$F is the value for $25^\circ$C.

### Q7

Find the point of intersection of the graphs of $f(x)=x-2$ and $g(x)=x^2-4x+2$.

**Solution**

1. Where the graphs meet, $f(x)=g(x)$. $x-2=x^2-4x+2$
2. Move everything to one side. $x^2-5x+4=0$
3. Factorise: two numbers with product 4 and sum $-5$ are $-1$ and $-4$. $(x-1)(x-4)=0$
4. So $x=1$ or $x=4$. Find $y$ from $f(x)=x-2$. $x=1:\ y=-1;\qquad x=4:\ y=2$

Graphical check. The line $y=x-2$ is straight. The parabola $y=x^2-4x+2$ opens upwards with vertex $h=2,\ k=-2$, and $y$-intercept 2.

| x | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| $f(x)$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| $g(x)$ | $2$ | $-1$ | $-2$ | $-1$ | $2$ |

![The graphs cross at $(1,-1)$ and $(4,2)$.](../../images-shared/chart/ff06b95720dc3ae5.png)

*The graphs cross at $(1,-1)$ and $(4,2)$.*

(1,-1)\ \text{and}\ (4,2)

**Book answer.** $(1,-1)$, $(4,2)$

### Q8

When medication is taken by a patient, it is slowly used by the body. After $n$ hours, the amount of medicine remaining in the body is given by $f(n)=120\times(0.9)^n$ mg. Draw the graph of $f(n)$ against $n$ and use the graph to find when there is 20 mg of the medicine left in the body.

**Solution**

The base $0.9<1$, so this is exponential decay: each hour 10% of the medicine is used up. Table of values:

| n (hours) | 0 | 5 | 10 | 15 | 20 | 25 |
| --- | --- | --- | --- | --- | --- | --- |
| $f(n)$ (mg) | 120 | 70.9 | 41.8 | 24.7 | 14.6 | 8.6 |

![The curve falls towards the $n$-axis. At the height 20 mg the curve is at $n\approx17$.](../../images-shared/chart/5afb320a10b0e6db.png)

*The curve falls towards the $n$-axis. At the height 20 mg the curve is at $n\approx17$.*

1. Draw a horizontal line at $f(n)=20$ and read the $n$-value where it meets the curve: $n\approx17$ hours.
2. Check by calculation: set $120(0.9)^n=20$. $(0.9)^n=\dfrac16$
3. Take logarithms. $n=\dfrac{\log(1/6)}{\log0.9}=\dfrac{-0.7782}{-0.04576}\approx17.0$

n\approx17\text{ hours}

**Book answer.** 17 hrs (approx.)

### Q9

A sound wave's amplitude ($A$) is given by the function, $A(t)=|2\cos(t)|$, where $t$ is time in seconds. If $t=5$ seconds, what is the amplitude?

**Solution**

1. Substitute $t=5$. $A(5)=|2\cos5|$
2. Use the calculator in degree mode, as the key does: $\cos5^\circ=0.9962$. $A(5)=|2\times0.9962|=1.992$
3. Round off. $A\approx2$

> **Note**
> If the 5 is taken as radians (as in the book's wave example, where the angle is changed to radians), then
>
> \cos5=0.2837
>
> and
>
> A=0.567
>
> . The key's value 2 comes from reading
>
> 5
>
> as degrees.
>

A\approx2\text{ units}

**Book answer.** 2 units

**Note.** The key's 2 units uses the calculator in degree mode. With 5 radians the amplitude would be about 0.57.

## FBISE 2026 questions

Questions from the FBISE SSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### FBISE SSC-II 2026 Annual I, Set B, MCQ 4 · 1 mark

If $f(x) = 2x + 1$ and $g(x) = x - 3$, then $(f \circ g)(x)$ is:

- **A. $2x - 5$** ← correct answer
- B. $2x - 1$
- C. $2x + 1$
- D. $2x - 3$

**Why**

$(f\circ g)(x)=f(g(x))$. Put $g(x)=x-3$ into $f$: $f(x-3)=2(x-3)+1=2x-6+1=2x-5$.

Option C, $2x+1$, is just $f(x)$ itself. Subtracting 3 from $f(x)$ instead of putting $x-3$ into $f$ gives $2x-2$, which is $g(f(x))$ and not $f(g(x))$. Check with $x=0$: $g(0)=-3$ and $f(-3)=-5$, which matches $2x-5$.

### FBISE SSC-II 2026 Annual I, Set B, MCQ 13 · 1 mark

Which of the following represents a linear function?

- A. $y = x^2$
- **B. $y = 2x + 3$** ← correct answer
- C. $y = \dfrac{1}{x}$
- D. $y = x^3$

**Why**

A linear function is a polynomial of degree one, $y=ax+b$. Only $y=2x+3$ has this form, and its graph is a straight line.

$y=x^2$ is quadratic (degree two), $y=x^3$ is cubic (degree three) and $y=\dfrac1x$ is a reciprocal function, so none of these is linear.

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (ii) OR · 4 marks

If $f(x) = 2x + 1$ and $g(x) = x - 3$, find $f(g(x))$ and $g(f(x))$.

**Solution**

For $f(g(x))$ replace $x$ in $f$ by $g(x)$. For $g(f(x))$ replace $x$ in $g$ by $f(x)$. The two results are different, because composition is not commutative.

1. Find $f(g(x))$: put $g(x)=x-3$ into $f(x)=2x+1$. $f(g(x))=2(x-3)+1$
2. Expand and simplify. $f(g(x))=2x-6+1=2x-5$
3. Find $g(f(x))$: put $f(x)=2x+1$ into $g(x)=x-3$. $g(f(x))=(2x+1)-3$
4. Simplify. $g(f(x))=2x-2$

Check at $x=1$: $g(1)=-2$, $f(-2)=-3=2(1)-5$; and $f(1)=3$, $g(3)=0=2(1)-2$.

f(g(x))=2x-5,\quad g(f(x))=2x-2

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (iii) · 4 marks

Plot the graph of a linear function $y = 2x - 1$ for $x = -2, -1, 0, 1, 2$.

**Solution**

The graph of a linear function is a straight line. Make a table of values, plot the points, and join them with a straight line.

| x | -2 | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- | --- |
| $y=2x-1$ | $-5$ | $-3$ | $-1$ | $1$ | $3$ |

Intercepts as a check: $x=0$ gives the $y$-intercept $-1$, and $y=0$ gives $2x=1$, so the $x$-intercept is $\tfrac12$.

![The five points lie on one straight line.](../../images-shared/chart/96cdce8ce92d87d3.png)

*The five points lie on one straight line.*

\text{straight line through } (-2,-5),(-1,-3),(0,-1),(1,1),(2,3)

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (iv) OR · 4 marks

Sketch the graph of the quadratic function $y = x^2 - 4$ and identify its vertex.

**Solution**

Compare with $y=ax^2+bx+c$: $a=1,\ b=0,\ c=-4$. Since $a>0$ the parabola opens upward.

1. Vertex: $h=\dfrac{-b}{2a}$. $h=\dfrac{0}{2}=0$
2. Then $k=c-\dfrac{b^2}{4a}$. $k=-4-0=-4$
3. So the vertex is the lowest point. $\text{Vertex}=(0,-4)$
4. $y$-intercept: put $x=0$. $y=-4$
5. $x$-intercepts: put $y=0$. $x^2-4=0\ \Rightarrow\ x=\pm2$

| x | -3 | -2 | -1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $y$ | $5$ | $0$ | $-3$ | $-4$ | $-3$ | $0$ | $5$ |

![The parabola opens upward with vertex $(0,-4)$ and axis of symmetry $x=0$.](../../images-shared/chart/ab17593693f1a4ee.png)

*The parabola opens upward with vertex $(0,-4)$ and axis of symmetry $x=0$.*

\text{Vertex}=(0,-4)

### FBISE SSC-II 2026 Annual I, Set B, Q.5 OR · 8 marks

Draw graphs of the following equations on the same axes and find their points of intersection. $y = x^2 - 1$ $y = -x + 3$ Interpret the solution obtained from the graph.

**Solution**

##### Step 1: the line $y=-x+3$

| x | -3 | -2 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- |
| $y=-x+3$ | $6$ | $5$ | $3$ | $2$ | $1$ | $0$ |

Its intercepts are $(0,3)$ and $(3,0)$, and it is a straight line.

##### Step 2: the parabola $y=x^2-1$

Here $a=1>0$, so it opens upward. The vertex is $(0,-1)$, the $y$-intercept is $-1$ and the $x$-intercepts are $\pm1$.

| x | -3 | -2 | -1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $y=x^2-1$ | $8$ | $3$ | $0$ | $-1$ | $0$ | $3$ | $8$ |

##### Step 3: read the intersections

![The line cuts the parabola at two points, near $(-2.56,5.56)$ and $(1.56,1.44)$.](../../images-shared/chart/ca82d8c2544bc0dc.png)

*The line cuts the parabola at two points, near $(-2.56,5.56)$ and $(1.56,1.44)$.*

The graphs cross at two points, with $x\approx-2.6$ and $x\approx1.6$.

##### Step 4: check by algebra

1. At an intersection both $y$ values are equal. $x^2-1=-x+3$
2. Move everything to one side. $x^2+x-4=0$
3. Use the quadratic formula with $a=1,\ b=1,\ c=-4$. $x=\dfrac{-1\pm\sqrt{1+16}}{2}=\dfrac{-1\pm\sqrt{17}}{2}$
4. Since $\sqrt{17}\approx4.12$, the values of $x$ are about $1.56$ and $-2.56$. $x\approx1.56,\quad x\approx-2.56$
5. Find $y$ from $y=-x+3$. $y\approx1.44,\quad y\approx5.56$

##### Interpretation

The two points of intersection are the common solutions of the two equations: each satisfies both $y=x^2-1$ and $y=-x+3$. The $x$-coordinates are the roots of $x^2+x-4=0$. A line and a parabola can meet in two points, one point or none; here there are two real solutions.

(-2.56,\ 5.56)\ \text{and}\ (1.56,\ 1.44)\ \text{(approximately)}

**Note.** The intersections are not at whole numbers, so the graph gives approximate values; the exact $x$-values are $\dfrac{-1\pm\sqrt{17}}{2}$.

### FBISE SSC-II 2026 Annual I, Set D, MCQ 4 · 1 mark

If $f(x) = x^2$ and $g(x) = x + 1$, then $g(f(x))$ equals:

- **A. $x^2 + 1$** ← correct answer
- B. $(x + 1)^2$
- C. $x^2 + 2x + 1$
- D. $x^2 + x + 1$

**Why**

$g(f(x))$ means: first apply $f$, then $g$. $f(x)=x^2$, so $g(f(x))=g(x^2)=x^2+1$.

Options B and C, $(x+1)^2=x^2+2x+1$, are $f(g(x))$, the composition in the opposite order.

### FBISE SSC-II 2026 Annual I, Set D, MCQ 13 · 1 mark

What is the slope of the line $y = 4x + 1$?

- A. $1$
- B. $-4$
- C. $-1$
- **D. $4$** ← correct answer

**Why**

For a line $y=ax+b$ the slope (gradient) is the coefficient of $x$, which is $a=4$. For every 1 unit step in $x$, $y$ increases by 4.

Option A, 1, is the $y$-intercept, not the slope. Options B and C have the wrong sign: the line rises from left to right, so its slope is positive.

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (ii) OR · 4 marks

If $f(x) = x + 1$ and $g(x) = x - 1$, find $g(f(g(x)))$ and $f(g(x))$.

**Solution**

Work from the inside outwards.

1. Find $f(g(x))$: put $g(x)=x-1$ into $f(x)=x+1$. $f(g(x))=(x-1)+1=x$
2. For $g(f(g(x)))$, the inner part $f(g(x))$ is $x$. Apply $g$ to it. $g(f(g(x)))=g(x)=x-1$

If the first expression is read as $g(f(x))$, the answer is $g(x+1)=(x+1)-1=x$, so it is the same as $f(g(x))$.

g(f(g(x)))=x-1,\quad f(g(x))=x

**Note.** The paper prints $g(f(g(x)))$; this is answered as printed, and the alternative reading $g(f(x))$ is also given.

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (iii) · 4 marks

Draw graph of the absolute value function $y = |x|$ for $-4 \leq x \leq 4$.

**Solution**

The absolute value is $|x|=x$ for $x\ge0$ and $|x|=-x$ for $x<0$, so the graph is V-shaped with its vertex at the origin.

| x | -4 | -3 | -2 | -1 | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $y=\|x\|$ | $4$ | $3$ | $2$ | $1$ | $0$ | $1$ | $2$ | $3$ | $4$ |

![The graph of $y=|x|$ for $-4\le x\le4$: a V with vertex at the origin.](../../images-shared/chart/cdc840ad788f51e6.png)

*The graph of $y=|x|$ for $-4\le x\le4$: a V with vertex at the origin.*

The domain is all real numbers (here $-4\le x\le4$) and the range is $y\ge0$. The graph is symmetrical about the $y$-axis.

\text{V-shaped graph with vertex } (0,0)

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (iv) OR · 4 marks

Draw graph of a cubic function $y = x^3$ for $-2 \leq x \leq 2$.

**Solution**

The coefficient of $x^3$ is positive, so the graph rises from the bottom left to the top right. It passes through the origin, which is its turning (flat) point, and it is symmetrical about the origin.

| x | -2 | -1.5 | -1 | 0 | 1 | 1.5 | 2 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $y=x^3$ | $-8$ | $-3.375$ | $-1$ | $0$ | $1$ | $3.375$ | $8$ |

![The graph of $y=x^3$ for $-2\le x\le2$.](../../images-shared/chart/72c346154be78cb2.png)

*The graph of $y=x^3$ for $-2\le x\le2$.*

\text{S-shaped curve through } (-2,-8),(0,0),(2,8)

### FBISE SSC-II 2026 Annual I, Set D, Q.5 OR · 8 marks

Solve the system of equations graphically. How many solutions exist? Explain their graphical meaning. $y = x^2 - 5x + 6$ $y = x - 2$

**Solution**

##### Step 1: the parabola $y=x^2-5x+6$

Here $a=1>0$, so it opens upward. The vertex has $h=\dfrac{5}{2}=2.5$ and $k=6-\dfrac{25}{4}=-0.25$. The $y$-intercept is 6. The $x$-intercepts come from $(x-2)(x-3)=0$, so they are 2 and 3.

| x | 0 | 1 | 2 | 2.5 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $y=x^2-5x+6$ | $6$ | $2$ | $0$ | $-0.25$ | $0$ | $2$ | $6$ |

##### Step 2: the line $y=x-2$

| x | 0 | 2 | 4 | 5 |
| --- | --- | --- | --- | --- |
| $y=x-2$ | $-2$ | $0$ | $2$ | $3$ |

##### Step 3: read the intersections

![The line meets the parabola at $(2,0)$ and $(4,2)$.](../../images-shared/chart/0bda90da18125bf7.png)

*The line meets the parabola at $(2,0)$ and $(4,2)$.*

##### Step 4: check by algebra

1. At an intersection the $y$ values are equal. $x^2-5x+6=x-2$
2. Move everything to one side. $x^2-6x+8=0$
3. Factorise: two numbers with product 8 and sum $-6$ are $-2$ and $-4$. $(x-2)(x-4)=0$
4. So $x=2$ or $x=4$. Find $y$ from $y=x-2$. $x=2:\ y=0;\qquad x=4:\ y=2$

##### Number of solutions and meaning

There are **two** solutions, $(2,0)$ and $(4,2)$. Each is a point where the line and the parabola meet, so its coordinates satisfy both equations at once. The $x$-values 2 and 4 are the roots of $x^2-6x+8=0$.

(2,0)\ \text{and}\ (4,2)

### FBISE SSC-II 2026 Annual I, Set M, MCQ 3 · 1 mark

The y-intercept of the line $y = -x + 4$ is:

- A. $-1$
- **B. $4$** ← correct answer
- C. $1$
- D. $-4$

**Why**

The $y$-intercept is found by putting $x=0$: $y=-0+4=4$. The line cuts the $y$-axis at $(0,4)$.

Option A, $-1$, is the coefficient of $x$ (the slope), not the intercept. Option D, $-4$, has the wrong sign: the constant term is $+4$.

### FBISE SSC-II 2026 Annual I, Set M, MCQ 9 · 1 mark

If $f(x) = x + 4$ and $g(x) = x^2$, then $f(g(x))$ is:

- **A. $x^2 + 4$** ← correct answer
- B. $(x + 4)^2$
- C. $x^2 + 8$
- D. $x^2 - 4$

**Why**

$f(g(x))=f(x^2)=x^2+4$: replace $x$ in $f$ by $g(x)=x^2$.

Option B, $(x+4)^2$, is $g(f(x))$, which is the composition in the opposite order.

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (vi) OR · 4 marks

Given $f(x) = 4x$ and $g(x) = x^2$, find the composite functions $(f \circ f)(x)$ and $(g \circ g)(x)$.

**Solution**

$(f\circ f)(x)=f(f(x))$ and $(g\circ g)(x)=g(g(x))$: each function is applied twice.

1. Put $f(x)=4x$ into $f$. $(f\circ f)(x)=f(4x)=4(4x)=16x$
2. Put $g(x)=x^2$ into $g$. $(g\circ g)(x)=g(x^2)=(x^2)^2=x^4$

(f\circ f)(x)=16x,\quad (g\circ g)(x)=x^4

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (vii) · 4 marks

Draw the graph of $y = |x - 2|$ for $x = 1, 2, 3, 4$.

**Solution**

Evaluate $|x-2|$ for each value. Work out the number inside the bars first, then take its absolute value.

| x | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| $x-2$ | $-1$ | $0$ | $1$ | $2$ |
| $y=\|x-2\|$ | $1$ | $0$ | $1$ | $2$ |

![The points $(1,1),(2,0),(3,1),(4,2)$ lie on a V with vertex $(2,0)$.](../../images-shared/chart/1bce6937086e3319.png)

*The points $(1,1),(2,0),(3,1),(4,2)$ lie on a V with vertex $(2,0)$.*

The graph is the V of $y=|x|$ moved 2 units to the right, so its vertex is at $(2,0)$.

\text{V-shaped graph with vertex } (2,0)

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (viii) OR · 4 marks

Draw graph of an exponential function $y = 2^x$ for $-2 \leq x \leq 2$.

**Solution**

In $y=2^x$ the variable is the exponent. The graph meets the $y$-axis at $(0,1)$ and never touches the $x$-axis, which is a horizontal asymptote.

| x | -2 | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- | --- |
| $y=2^x$ | $\tfrac14$ | $\tfrac12$ | $1$ | $2$ | $4$ |

![The graph of $y=2^x$ rises steadily and approaches the $x$-axis on the left.](../../images-shared/chart/81a79ab9f1d13058.png)

*The graph of $y=2^x$ rises steadily and approaches the $x$-axis on the left.*

\text{increasing curve through } (-2,\tfrac14),(0,1),(2,4)

### FBISE SSC-II 2026 Annual I, Set M, Q.3 OR · 8 marks

Plot the graphs of the following equations on the same coordinate plane and determine the solutions. Interpret the points of intersection. $y = x^2 - 3x$ $y = 2x - 4$

**Solution**

##### Step 1: the parabola $y=x^2-3x$

Here $a=1>0$, so it opens upward. The vertex has $h=\dfrac32=1.5$ and $k=0-\dfrac94=-2.25$. It passes through the origin (the $y$-intercept is 0) and the $x$-intercepts are 0 and 3.

| x | -1 | 0 | 1 | 1.5 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $y=x^2-3x$ | $4$ | $0$ | $-2$ | $-2.25$ | $-2$ | $0$ | $4$ | $10$ |

##### Step 2: the line $y=2x-4$

| x | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| $y=2x-4$ | $-4$ | $-2$ | $0$ | $2$ | $4$ |

##### Step 3: read the intersections

![The line meets the parabola at $(1,-2)$ and $(4,4)$.](../../images-shared/chart/b3296bdce53cbe3c.png)

*The line meets the parabola at $(1,-2)$ and $(4,4)$.*

##### Step 4: check by algebra

1. At an intersection the $y$ values are equal. $x^2-3x=2x-4$
2. Move everything to one side. $x^2-5x+4=0$
3. Factorise: two numbers with product 4 and sum $-5$ are $-1$ and $-4$. $(x-1)(x-4)=0$
4. So $x=1$ or $x=4$. Find $y$ from $y=2x-4$. $x=1:\ y=-2;\qquad x=4:\ y=4$

##### Interpretation

The solutions are the points $(1,-2)$ and $(4,4)$. At each of these points the line and the parabola have the same $x$ and the same $y$, so both equations are satisfied. The line cuts the parabola in two distinct points, so the pair has two real solutions.

(1,-2)\ \text{and}\ (4,4)

## Exam focus

1. Draw the graph of a linear, quadratic, absolute value, cubic or exponential function from a table of values (for example $y=2x-1$, $y=x^2-4$, $y=|x|$, $y=|x-2|$, $y=x^3$, $y=2^x$). (short) Every set had two 4-mark graph-drawing parts in Q.2: Set B Q.2 (iii) and (iv) OR, Set D Q.2 (iii) and (iv) OR, Set M Q.2 (vii) and (viii) OR. Make a table, plot, join, and label vertex or intercepts. Go to answer
2. Solve a line and a parabola graphically and interpret the points of intersection. (long) The 8-mark Q.5 OR of Set B and Set D and Q.3 OR of Set M: $y=x^2-1$ with $y=-x+3$, $y=x^2-5x+6$ with $y=x-2$, and $y=x^2-3x$ with $y=2x-4$. Draw both graphs on one axes, read the points, check with algebra and say what the intersections mean. Go to answer
3. Sketch a parabola: direction, vertex, intercepts, axis of symmetry. (short) Set B Q.2 (iv) OR asked for the graph of $y=x^2-4$ and its vertex, and every long graph question needs a parabola. Use $h=-b/2a$ and $k=c-b^2/4a$. Go to answer
4. Find $f(g(x))$ and $g(f(x))$ for two given functions. (short) Composition appeared in all three sets: Set B Q.2 (ii) OR, Set D Q.2 (ii) OR and Set M Q.2 (vi) OR (4 marks), and as an MCQ in each (Set B MCQ 4, Set D MCQ 4, Set M MCQ 9). Go to answer
5. Decide the order of composition: $f(g(x))$ means apply $g$ first. (mcq) Set B MCQ 4, Set D MCQ 4 and Set M MCQ 9 are one-line substitutions where the wrong order is a distractor. Go to answer
6. Draw $y=|x|$ and $y=|x-2|$ and state the vertex. (short) Set D Q.2 (iii) and Set M Q.2 (vii) used the absolute value function; the graph is a V, and $|x-2|$ is $|x|$ shifted 2 units right. Go to answer
7. Draw $y=x^3$ and $y=2^x$ and state their key features (origin symmetry, asymptote $y=0$, point $(0,1)$). (short) Set D Q.2 (iv) OR asked for $y=x^3$ and Set M Q.2 (viii) OR for $y=2^x$. Go to answer
8. Name the linear function and read the intercept or slope of $y=ax+b$. (mcq) Set B MCQ 13 (which is linear), Set D MCQ 13 (slope of $y=4x+1$) and Set M MCQ 3 (y-intercept of $y=-x+4$): the slope is the coefficient of $x$, the $y$-intercept is the constant. Go to answer

