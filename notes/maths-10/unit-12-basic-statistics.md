# Mathematics, Class 10 — Basic statistics

*Class 10 Mathematics, unit 12, book pages 245–278*


Part of **[Mathematics, Class 10](https://fbisefold.vercel.app/maths-10)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/maths-10/unit-12-basic-statistics>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

This unit shows how to organise, display and compare data and how to measure chance. Cumulative frequency tables, polygons and ogives give the median, quartiles, deciles, percentiles and the inter quartile range; box and whisker plots and scatter diagrams (with lines of best fit and the correlation coefficient) show how two variables are related. Range, variance, standard deviation and the coefficient of variation measure how scattered data are and compare two data sets. The unit ends with probability of combined events using sample space, possibility, tree and Venn diagrams and the addition and multiplication rules.

### Learning outcomes (12)

- Construct cumulative frequency table, cumulative frequency polygon and cumulative frequency curve i.e. ogive.
- Interpret the quartiles, deciles, percentiles and inter quartile range (IQR) from cumulative frequency curve.
- Interpret and analyse box and whisker plot correlation.
- Construct and interpret data from scatter diagram and also draw lines of best fit.
- Measure correlation using scatter diagram.
- Calculate range, standard deviation and variance for grouped data.
- Use the mean and standard deviation to compare 2 sets of data.
- Solve real life problems involving variance and SD of grouped data.
- Apply concepts from measures of dispersion to solve real life problems.
- Calculate the probability of combined events using (where appropriate): sample space diagram, possibility diagrams, tree diagram and Venn diagram.
- Apply addition law of probability to solve problems involving mutually exclusive events.
- Apply multiplication law of probability to solve problems involving independent and dependent events.

## Frequency distribution and the frequency polygon

In statistics, data must be shown in a manageable way so that it is easy to understand, analyse and draw useful results from. A **grouped frequency distribution** is one of the most important ways of presenting quantitative data. In earlier classes, two types of data are studied:

1. raw data (ungrouped data), the values exactly as collected;
2. grouped data (a frequency distribution), where the values are sorted into classes and the number of values in each class is counted.

This unit builds the **cumulative frequency distribution** by first revising the frequency polygon.

### Frequency polygon

A polygon is a many-sided closed figure. To draw a **frequency polygon**, the mid-points of the classes (the **class marks**) are marked on the horizontal axis and the frequencies on the vertical axis. A point is plotted for each class, using its class mark and its frequency, and neighbouring points are joined by straight line segments.

**Drawing a frequency polygon**

1. Find the class mark of every class: class mark = (lower boundary+upper boundary)/(2). Mark them on the horizontal axis. class mark = (lower+upper)/(2)
2. Plot the point (class mark, frequency) for each class.
3. To close the polygon, add one extra class at each end with frequency 0. This gives two extra points on the horizontal axis, one on each side.
4. Join the points in order by straight line segments. Join each end point to its nearer plotted point. The result is the frequency polygon.


![Frequency polygon of the marks of 35 students. The points are (class mark, frequency). The two extra classes at the ends have frequency 0, so the polygon closes on the horizontal axis at $-4.5$ and $75.5$.](images/unit-12-basic-statistics-fig01.svg)

*Frequency polygon of the marks of 35 students. The points are (class mark, frequency). The two extra classes at the ends have frequency 0, so the polygon closes on the horizontal axis at − 4.5 and 75.5 .*


> **Check on the figure**
> The classes of the marks table used in the next section are
>
> 1
>
> –
>
> 10
>
> ,
>
> 11
>
> –
>
> 20
>
> , and so on, with class boundaries
>
> 0.5
>
> –
>
> 10.5
>
> ,
>
> 10.5
>
> –
>
> 20.5
>
> , and so on. The class mark of
>
> 1
>
> –
>
> 10
>
> is
>
> (0.5+10.5)/(2) = 5.5
>
> , and each later class mark is
>
> 10
>
> more.
>

> **Summary**
> A table consisting of values of data along with their frequencies is a
>
> frequency table
>
> . For grouped data, the table of class intervals and their frequencies is a
>
> frequency table
>
> or
>
> frequency distribution
>
> . A
>
> frequency polygon
>
> is the polygon in which class marks are plotted along the
>
> x
>
> -axis and frequencies along the
>
> y
>
> -axis.
>

## Cumulative frequency distribution · Often examined

A table in which the **cumulative frequencies** of the classes are written against the classes is called a **cumulative frequency table**.

- **Cumulative frequency** — The number of values of the data that are less than an upper class boundary is called the cumulative frequency of that boundary. It is found by adding the frequencies of all classes up to and including that class.

A cumulative frequency table is another way to analyse a frequency distribution. The ordinary frequency distribution tells us how many values lie **within** each class interval, while the cumulative frequency tells us how many values are **less than** (or within) each class interval, counted from the start.

**Building the table**

1. Write the classes in order and add a column of **upper class boundaries** (upper limit plus 0.5 when the classes are 1–10, 11–20, ...).
2. Add a first row with an interval of 0 frequency at the top. Its upper boundary is the lower boundary of the first class. It gives the starting point (0.5, 0) of the graph.
3. The first cumulative frequency is the first frequency. Every later cumulative frequency is the previous cumulative frequency plus the frequency of the class.
4. The last cumulative frequency equals the total frequency, which is a check on the additions.

The marks of 35 students, with the extra 0 row and the upper class boundaries, give the following table. The upper class boundary column is needed to construct a cumulative frequency polygon or an ogive.

**The last column is the quick way to find each cumulative frequency: add the new frequency to the one above it.**

| Marks | Marks (upper class boundary) | No. of students | Cumulative frequency | Running sum |
| --- | --- | --- | --- | --- |
| 0 | 0.5 | 0 | 0 | 0 |
| 1–10 | 10.5 | 2 | 2 | 2 |
| 11–20 | 20.5 | 4 | 4 + 2 = 6 | 2 + 4 = 6 |
| 21–30 | 30.5 | 9 | 9 + 4 + 2 = 15 | 6 + 9 = 15 |
| 31–40 | 40.5 | 6 | 6 + 9 + 4 + 2 = 21 | 15 + 6 = 21 |
| 41–50 | 50.5 | 7 | 7 + 6 + 9 + 4 + 2 = 28 | 21 + 7 = 28 |
| 51–60 | 60.5 | 3 | 3 + 7 + 6 + 9 + 4 + 2 = 31 | 28 + 3 = 31 |
| 61–70 | 70.5 | 4 | 4 + 3 + 7 + 6 + 9 + 4 + 2 = 35 | 31 + 4 = 35 |

> **Remember**
> The final cumulative frequency is
>
> 35
>
> , the total number of students. Reading the table:
>
> 21
>
> students scored less than
>
> 40.5
>
> marks, and
>
> 35 − 21 = 14
>
> students scored
>
> 41
>
> or more.
>

> **Common slip**
> Cumulative frequencies go with the
>
> upper
>
> class boundary, not the class mark. '
>
> 15
>
> students scored less than
>
> 30.5
>
> ' is correct; '
>
> 15
>
> students scored
>
> 30.5
>
> ' is not.
>

## Cumulative frequency polygon and cumulative frequency curve (ogive) · Often examined

A frequency distribution can also be shown by a **cumulative frequency polygon** or an **ogive**. They are related, but they are different graphs.

### Cumulative frequency polygon

- **Cumulative frequency polygon** — A frequency polygon made by taking the cumulative frequency on the y-axis. It is drawn to show the cumulative distribution of a variable.

**Drawing a cumulative frequency polygon**

1. Draw the cumulative frequency table with the upper class boundaries and the extra row of 0 frequency.
2. Mark the **class boundaries** on the x-axis and the **cumulative frequencies** on the y-axis.
3. Plot a point for each upper class boundary with its cumulative frequency. The first point is (first lower boundary, 0).
4. Join the points by straight line segments. Complete the polygon by drawing a vertical line segment from the last marked point down to the x-axis.

For the marks of 35 students from the previous section the points are (0.5, 0), (10.5, 2), (20.5, 6), (30.5, 15), (40.5, 21), (50.5, 28), (60.5, 31), (70.5, 35).


![Cumulative frequency polygon of the marks of $35$ students. The points are (upper class boundary, cumulative frequency). The last point is joined to the horizontal axis by a vertical dashed line.](images/unit-12-basic-statistics-fig02.svg)

*Cumulative frequency polygon of the marks of 35 students. The points are (upper class boundary, cumulative frequency). The last point is joined to the horizontal axis by a vertical dashed line.*


#### Book example: fines and the cumulative frequency polygon

Late arrival fines imposed on a player over 4 terms of 4 weeks each are: weeks 1–4: Rs 2000; weeks 5–8: Rs 1000; weeks 9–12: Rs 500; weeks 13–16: Rs 1500. (a) Construct the cumulative frequency table with a column of upper class boundaries, an interval of 0 frequency and a column of cumulative frequencies. (b) How much fine is to be paid after 3 terms? (c) Construct the cumulative frequency polygon.

#### (a) Cumulative frequency table

| Weeks | Upper class boundary | Amount of fine (Rs) | Cumulative frequency |
| --- | --- | --- | --- |
| 0 | less than 0.5 | 0 | 0 |
| 1–4 | less than 4.5 | 2000 | 2000 |
| 5–8 | less than 8.5 | 1000 | 2000 + 1000 = 3000 |
| 9–12 | less than 12.5 | 500 | 3000 + 500 = 3500 |
| 13–16 | less than 16.5 | 1500 | 3500 + 1500 = 5000 |

#### (b) Fine after 3 terms

Three terms are weeks 1 to 12. The cumulative frequency for the boundary 12.5 is 3500.

#### (c) Cumulative frequency polygon

Plot (0.5, 0), (4.5, 2000), (8.5, 3000), (12.5, 3500), (16.5, 5000), join them with straight segments and drop a vertical line from the last point to the x-axis.


![Cumulative frequency polygon of the fines imposed on a player over $4$ terms of $4$ weeks.](images/unit-12-basic-statistics-fig03.svg)

*Cumulative frequency polygon of the fines imposed on a player over 4 terms of 4 weeks.*


(b) Rs 3500

### Cumulative frequency curve (ogive)

- **Cumulative frequency curve (ogive)** — A graph showing the cumulative frequency (or cumulative relative frequency) of a variable as a curve, with the values of the variable on the x-axis and the cumulative frequency on the y-axis. It is also known as the cumulative distribution function (CDF).

> **Key fact**
> An ogive is a
>
> smooth curve
>
> , while a cumulative frequency polygon is a
>
> polygon-shaped
>
> graph (straight segments).
>

#### Book example: masses of cakes

The cumulative frequency distribution of the masses of cakes made at a festival is: x ≤ 400: 0; x ≤ 500: 20; x ≤ 600: 50; x ≤ 700: 70; x ≤ 800: 80; x ≤ 900: 100. (a) Draw the cumulative frequency curve. (b) Estimate from the curve the number of cakes of mass 750 g or less. (c) Taking the class intervals 400 < x ≤ 500, 500 < x ≤ 600, ... construct a frequency distribution.

#### (a) Ogive

Plot the points (400, 0), (500, 20), (600, 50), (700, 70), (800, 80), (900, 100) and join them by a smooth curve. The horizontal axis starts at 400, so the book shows a break in the axis.


![Ogive of the masses of $100$ cakes. The dashed lines show the estimate: from $750\,\mathrm{g}$ on the horizontal axis go up to the curve and across, and read $75$ cakes.](images/unit-12-basic-statistics-fig04.svg)

*Ogive of the masses of 100 cakes. The dashed lines show the estimate: from 750 g on the horizontal axis go up to the curve and across, and read 75 cakes.*


#### (b) Cakes of mass 750 g or less

From 750 on the horizontal axis go up to the curve and across to the vertical axis. The reading is 75, so about 75 cakes have mass 750 g or less.

#### (c) Frequency distribution

The frequency of a class is its cumulative frequency minus the cumulative frequency of the class before it.

| Mass of cakes (x g) | Cumulative frequency | Class | Frequency |
| --- | --- | --- | --- |
| x ≤ 500 | 20 | 400 ≤ x ≤ 500 | 20 |
| x ≤ 600 | 50 | 500 ≤ x ≤ 600 | 50 − 20 = 30 |
| x ≤ 700 | 70 | 600 ≤ x ≤ 700 | 70 − 50 = 20 |
| x ≤ 800 | 80 | 700 ≤ x ≤ 800 | 80 − 70 = 10 |
| x ≤ 900 | 100 | 800 ≤ x ≤ 900 | 100 − 80 = 20 |

75 cakes

> **Note**
> The book titles its cakes figure 'masses of 10 cakes', but the table has
>
> 100
>
> cakes. The vertical axis labels of that figure are also printed out of order. The data used above are those of the table.
>

#### Worked example: build an ogive and read the median

The lengths of 40 leaves were grouped as: 10–20 mm: 4 leaves; 20–30: 10; 30–40: 16; 40–50: 7; 50–60: 3. Draw the ogive, estimate how many leaves are shorter than 35 mm and estimate the median length.

1. Add the frequencies one by one to get the cumulative frequency at each upper boundary. The first point is the lower boundary 10 with 0. (10, 0), (20, 4), (30, 4 + 10 = 14),(40, 14 + 16 = 30), (50, 30 + 7 = 37), (60, 37 + 3 = 40)
2. Check: the last value equals the total number of leaves, 4 + 10 + 16 + 7 + 3 = 40. 40 = 40
3. Plot the points and join them with a smooth curve (the ogive).
4. Leaves shorter than 35 mm: from 35 on the horizontal axis go up to the curve and across. The reading is about 22.
5. Median: the data has n = 40 values, so the median is the (n)/(2) = 20th value. From 20 on the vertical axis go across to the curve and down. The reading is about 33.8 mm. (n)/(2) = (40)/(2) = 20


![Ogive of the leaf lengths. From $55\,\mathrm{mm}$ the curve is at about $39$; from $\tfrac12\times40=20$ on the vertical axis the curve is at about $33.8\,\mathrm{mm}$.](images/unit-12-basic-statistics-fig05.svg)

*Ogive of the leaf lengths. From 55 mm the curve is at about 39 ; from 2 1 × 40 = 20 on the vertical axis the curve is at about 33.8 mm .*


about 39 leaves; median ≈ 34 mm

> **Summary**
> For grouped data, the number of values less than or within the limits of a class is the
>
> cumulative frequency
>
> of that class. A
>
> cumulative frequency polygon
>
> is made by joining the points whose
>
> x
>
> -coordinates are the class boundaries and whose
>
> y
>
> -coordinates are the cumulative frequencies. An
>
> ogive
>
> is a smooth curve, while a cumulative frequency polygon is a polygon-shaped graph made by straight segments.
>

## Measures of distribution: quartiles · Often examined

The **measures of distribution** are used to understand the spread and distribution of the data. They are often used together with the measures of central tendency to get a better understanding of the data set. They are the quartiles, deciles, percentiles and the inter quartile range.

### Quartiles

- **Quartiles** — The three values which divide the whole data (arranged in order) into four equal parts are called quartiles. They are denoted by Q_{1}, Q_{2} and Q_{3}.

- The lower quartile Q_{1} divides the data in the ratio 1 : 3 .
- The middle quartile Q_{2} divides the data in the ratio 1 : 1 . It is nothing different from the median of the data.
- The upper quartile Q_{3} divides the data in the ratio 3 : 1 .

The median is the central or middle-most value of arranged data. In terms of the number of values n:

> Q_{1} = (n)/(4) th value, Q_{2} = (2n)/(4) = (n)/(2) th value = median, Q_{3} = (3n)/(4) th value
>


![A bar divided into four equal parts of 25 percent each by Q1, Q2 (the median) and Q3.](images/unit-12-basic-statistics-fig06.svg)

*Figure 12.1: The three quartiles cut the ordered data into four parts with 25% of the values in each part.*


### Estimating quartiles from a cumulative frequency curve

The quartiles can also be estimated graphically from a cumulative frequency polygon or an ogive.

**Reading a quartile from the graph**

1. To estimate Q_{1} (the lower quartile), mark (n)/(4) on the y-axis. (n)/(4)
2. Draw a line parallel to the x-axis from that point until it meets the cumulative frequency polygon (or curve).
3. Drop a perpendicular from this point of intersection to the x-axis. The value where the perpendicular meets the x-axis is the lower quartile Q_{1}.
4. Similarly Q_{2} and Q_{3} are estimated by marking (n)/(2) and (3n)/(4) on the y-axis and following the same procedure. (n)/(2), (3n)/(4)

#### Book example: percentage above the upper quartile

The scores on a test have the quartiles Q_{1} = 40, Q_{2} (median) = 70, Q_{3} = 90. What percentage of students scored above 90 on the test?

1. Q_{3} divides the data in the ratio 3 : 1, so (3)/(4) of the students scored up to 90. (3)/(4) = 75%
2. The remaining one fourth scored above 90. 100% − 75% = 25%

25%

> **Remember**
> Each quartile marks off a quarter of the data:
>
> 25%
>
> of the values lie below
>
> Q_{1}
>
> ,
>
> 50%
>
> below
>
> Q_{2}
>
> ,
>
> 75%
>
> below
>
> Q_{3}
>
> , and
>
> 25%
>
> above
>
> Q_{3}
>
> .
>

## Deciles · Often examined

- **Deciles** — Deciles divide a data set or a distribution into 10 equal parts, each representing 10% of the data.

The deciles give a sense of the shape of the distribution, including where most of the data points are concentrated and where the outliers lie. The ten deciles are:

- D_{1} : the lowest 10% of the data
- D_{2} : the lowest 20% of the data
- D_{3} : the lowest 30% of the data
- ... and so on up to
- D_{10} : the highest decile, under which 100% of the data lies

> **Key fact**
> Deciles are often used in statistics, economics and social sciences to understand the distribution of a variable, such as income, wealth or exam scores.
>

#### Book example: salaries

A company compiles the salaries of its employees and calculates the deciles: D_{1} = Rs 40 000, D_{5} (median) = Rs 60 000, D_{10} = Rs 80 000. What percentage of employees earn a salary above Rs 60 000 but below Rs 80 000?

1. Salaries above Rs 60 000 and below Rs 80 000 lie between D_{5} (the median) and D_{10} as the book reads them. The book takes Rs 80 000 as the point where the top 10% begins, that is the 90% mark, and the median as the 50% mark. D_{5} → 50%, D_{10} → 90%
2. Subtract the two percentages. 90% − 50% = 40%

40%

> **Note**
> The book answers
>
> 90% − 50% = 40%
>
> , taking Rs
>
> 80 000
>
> as the
>
> 90%
>
> mark (the start of the top
>
> 10%
>
> ), even though it also lists
>
> D_{10}
>
> as the decile under which
>
> 100%
>
> of the data lies. Use the book's answer,
>
> 40%
>
> , for this example.
>

> **Tip**
> To convert:
>
> D_{k}
>
> is the same as the
>
> (10k)
>
> th percentile. For example
>
> D_{5} = P_{50} = Q_{2} =
>
> median, and
>
> D_{7}
>
> is the value below which
>
> 70%
>
> of the data lies.
>

## Percentiles · Often examined

- **Percentiles** — Percentiles divide a data set or a distribution into $100$ equal parts, each representing $1\%$ of the data.

Percentiles are a way to understand the distribution of a variable by looking at the percentage of data points that are below a specific value. Some common percentiles are:

- the 25 th percentile ( Q_1 ): 25\% of the data points are below this value;
- the 50 th percentile ( Q_2 or median): 50\% of the data is below Q_2 ;
- the 75 th percentile ( Q_3 ): 75\% of the data points are below this value;
- the 90 th percentile: 90\% of the data points are below this value;
- the 99 th percentile: 99\% of the data points are below this value.

> **Key fact**
> Percentiles are often used to: understand the distribution of a variable (for example income, scores, masses); identify outliers; compare individual values with the overall distribution; set benchmarks (for example the top
>
> 10\%
>
> ); evaluate performance (for example moving up or down in percentiles).
>

> **Maths Play Ground**
> Design a quiz wheel or a quiz machine to reinforce the measures of distribution.
>

**How the three measures of position match. Each is read from the same ogive: the quartile at \frac n4,\frac n2,\frac{3n}4 , the k th decile at \frac{kn}{10} and the k th percentile at \frac{kn}{100} on the vertical axis.**

| Quartile | Decile | Percentile | Share of the data below it |
| --- | --- | --- | --- |
| $Q_1$ | (between $D_2$ and $D_3$) | $P_{25}$ | $25\%$ |
| $Q_2$ (median) | $D_5$ | $P_{50}$ | $50\%$ |
| $Q_3$ | (between $D_7$ and $D_8$) | $P_{75}$ | $75\%$ |
|  | $D_9$ | $P_{90}$ | $90\%$ |
|  | $D_{10}$ | $P_{100}$ | $100\%$ |

#### Book example: 75th percentile

Uzair scored in the $75$th percentile on a test. Find the percentage of students who scored below him and the percentage who scored above him.

1. A score in the $75$th percentile is higher than $75\%$ of the scores. $P_{75}\Rightarrow75\%\text{ below}$
2. The rest score above him. $100\%-75\%=25\%$

75\%\text{ below him},\ 25\%\text{ above him}

## Inter quartile range (IQR) · Often examined

The **inter quartile range** is the difference between the upper and the lower quartile.

> \text{IQR}=Q_3-Q_1
>

The IQR is the range of values within which the **middle $50\%$** of the data points fall. In other words, it is the spread of the data within the middle half of the distribution. The IQR can describe:

- Spread: a small IQR indicates less scattered data, a large IQR indicates more scattered data.
- Variability: the IQR is a more efficient measure of variability than the range.
- Outliers: the IQR can help identify outliers. Data points beyond 1.5 times the IQR from the quartiles are considered outliers.
- Comparison: the IQR is useful for comparing the spread of different data sets.

> **Remember**
> The range is the largest value minus the smallest value, so one extreme value changes it a lot. The IQR ignores the lowest quarter and the highest quarter of the data, so extreme values do not affect it.
>

#### Book example: IQR from two quartiles

A teacher compiles test scores with first quartile $Q_1=60$ and third quartile $Q_3=95$. (a) What is the inter quartile range? (b) What percentage of students scored between $60$ and $95$ (inclusive)?

1. Use the definition of the IQR. $\text{IQR}=Q_3-Q_1=95-60=35$
2. $Q_3-Q_1$ represents the spread of the middle half of the data set, so $50\%$ of the students scored between $60$ and $95$.

\text{(a) IQR}=35;\ \text{(b) }50\%

#### Book example: quartiles from an ogive

The ogive shows the time (in minutes) spent by $60$ preachers to deliver a single lecture. Find $Q_1$, $Q_2$, $Q_3$ and the inter quartile range.

![Ogive of the time taken by $60$ preachers to deliver one lecture, redrawn through the readings of the example: $Q_1=37$, $Q_2=43.5$, $Q_3=50.5$ minutes at heights $15$, $30$, $45$.](../../images-shared/chart/1607f784d09f3f16.png)

*Ogive of the time taken by $60$ preachers to deliver one lecture, redrawn through the readings of the example: $Q_1=37$, $Q_2=43.5$, $Q_3=50.5$ minutes at heights $15$, $30$, $45$.*

1. The total frequency is $n=60$. The median is the $50$th percentile, the $5$th decile and $Q_2$, so it is at half the total frequency. $Q_2=D_5=P_{50}=\dfrac12\times60=30$
2. From $30$ on the $y$-axis draw a horizontal line to meet the curve, then a vertical line down to the $x$-axis. The median time is $43.5$ minutes. $Q_2=43.5\text{ minutes}$
3. The lower quartile is the $25$th percentile, a quarter of the total frequency. $Q_1=P_{25}=\dfrac14\times60=15$
4. From $15$ on the $y$-axis go across to the curve and down. The lower quartile is $37$ minutes. $Q_1=37\text{ minutes}$
5. The upper quartile is the $75$th percentile, three quarters of the total frequency. $Q_3=P_{75}=\dfrac34\times60=45$
6. From $45$ on the $y$-axis go across to the curve and down. The upper quartile is $50.5$ minutes. $Q_3=50.5\text{ minutes}$
7. Subtract. $\text{IQR}=Q_3-Q_1=50.5-37=13.5$

Q_1=37,\ Q_2=43.5,\ Q_3=50.5,\ \text{IQR}=13.5\text{ minutes}

> **Summary**
> Quartiles divide the data into four equal parts, deciles into
>
> 10
>
> equal parts (each
>
> 10\%
>
> ) and percentiles into
>
> 100
>
> equal parts (each
>
> 1\%
>
> ).
>
> \text{IQR}=Q_3-Q_1
>
> represents the spread of the data within the middle half of the distribution.
>

## The box and whisker plot · Often examined

A **box and whisker plot** (or simply a **box plot**) shows the quartiles of a data set and its range in one picture. A box plot has the following components.

- **Box** — A rectangular box that represents the inter quartile range (IQR). The box is divided into two parts by a line, which represents the median ($Q_2$) of the data.
- **Whiskers** — Two lines that extend from the box to the minimum and the maximum values in the data set, excluding outliers. The whiskers represent the range of the data.
- **Outliers** — Data points that fall beyond $1.5$ times the IQR from the quartiles are considered outliers and are plotted individually.
- **Median** — The line inside the box represents the median ($Q_2$) of the data.
- **Quartiles** — The edges of the box represent the $25$th percentile ($Q_1$) and the $75$th percentile ($Q_3$).

Box plots are useful for comparing data sets, identifying outliers, visualising the distribution and summarising data.

**Drawing a box plot**

1. Draw a number line that covers the smallest to the largest value.
2. Draw a box from $Q_1$ to $Q_3$ and a line across it at the median $Q_2$.
3. Draw one whisker from $Q_1$ down to the smallest value and one from $Q_3$ up to the largest value (leaving out any outliers).
4. Plot each outlier as a separate mark beyond the whisker.

#### Book example: prices of stationery items

The box and whisker plot shows the prices of the stationery items Hashir purchased yesterday: minimum $50$, $Q_1=160$, $Q_2=300$, $Q_3=800$, maximum $1000$ (rupees). (a) What is the median price of an item? (b) What are the minimum and maximum prices? (c) What is the IQR? (d) What percentage of items is above Rs $800$?


![Horizontal box plot on a scale from 0 to 1000 rupees: whisker from 50 to 160, box from 160 to 800 with the median line at 300, whisker from 800 to 1000, and an arrow below the box marking the IQR of 640.](images/unit-12-basic-statistics-fig07.svg)

*Figure 12.2: The box and whisker plot of the prices (in rupees) of stationery items. The box runs from Q_1 to Q_3 and its width is the IQR; the thick line inside it is the median; the whiskers reach the smallest and the largest value.*


1. (a) The line inside the box is the median. $\text{median}=Q_2=\text{Rs }300$
2. (b) The ends of the whiskers give the smallest and the largest values. $\text{min}=\text{Rs }50,\quad\text{max}=\text{Rs }1000$
3. (c) Subtract the quartiles. $\text{IQR}=Q_3-Q_1=800-160=640$
4. (d) The items between $Q_3$ and the maximum are $25\%$ of the data, so $25\%$ of the items cost more than Rs $800$. $100\%-75\%=25\%$

\text{Rs }300;\ \text{Rs }50\text{ and Rs }1000;\ 640;\ 25\%

#### Worked example: box plot with an outlier

A data set has smallest value $12$, $Q_1=20$, $Q_2=26$, $Q_3=34$, and its two largest values are $36$ and $62$. Decide whether $62$ is an outlier by the $1.5\times\text{IQR}$ rule, and draw the box plot.

1. Find the IQR. $\text{IQR}=Q_3-Q_1=34-20=14$
2. Find $1.5$ times the IQR. $1.5\times14=21$
3. A value is an outlier if it is more than $21$ above $Q_3$ or more than $21$ below $Q_1$. Find the two fences. $\begin{aligned}\text{upper fence}&=34+21=55\\\text{lower fence}&=20-21=-1\end{aligned}$
4. $62>55$, so $62$ is an outlier. $36<55$, so $36$ is not. No value is below $-1$. $62>55$
5. Draw the box from $20$ to $34$ with the median line at $26$. The lower whisker goes to the smallest value $12$. The upper whisker goes to the largest value that is not an outlier, $36$. Plot $62$ separately.


![Horizontal box plot on a scale from 0 to 70: whisker from 12 to 20, box from 20 to 34 with median at 26, whisker from 34 to 36, a dashed fence at 55 and a cross marking the outlier at 62.](images/unit-12-basic-statistics-fig08.svg)

*The box plot of the example. The upper whisker stops at 36 , the largest value inside the fence, and 62 is drawn on its own as an outlier.*


> **Find the mistake**
> The whisker must
>
> not
>
> be drawn up to
>
> 62
>
> . A whisker reaches the largest value that is not an outlier; the outlier is plotted on its own.
>

62\text{ is an outlier (fence }55\text{)}

> **Summary**
> A box and whisker plot is a graphical representation of a data set that displays the distribution of values through
>
> 5
>
> data points: the minimum, the maximum,
>
> Q_1
>
> ,
>
> Q_2
>
> and
>
> Q_3
>
> .
>

## Box and whisker plot correlation

The **box and whisker plot correlation** means the patterns or relationships between the distributions of two or more variables. Box plots of two variables are placed side by side and compared. There are three cases.

- Positive correlation: if the boxes and whiskers of both variables tend to move in the same direction (both increase or decrease together), it may indicate a positive correlation.
- Negative correlation: if the boxes and whiskers of the two variables tend to move in opposite directions (one increases while the other decreases), it may indicate a negative correlation.
- No correlation: if the boxes and whiskers of both variables appear unrelated or do not show a clear pattern, it may indicate no correlation.

> **Key fact**
> Box and whisker plots only provide a visual representation and do not quantify the correlation.
>

#### Book example: volume of a gas and temperature

The volume of a gas is shown in the first box and whisker plot and the temperature in the second. What can be said about the correlation?


![Two horizontal box plots one above the other. Volume has min 30, Q1 40, median 50, Q3 60 and a longer upper whisker. Temperature has min 40, Q1 50, median 60, Q3 70 and max 90.](images/unit-12-basic-statistics-fig09.svg)

*Figure 12.3: Box and whisker plots of the volume of a gas and its temperature. Both boxes and both whiskers sit further to the right for the second variable: the plots move in the same direction.*


1. Compare the two plots. The quartiles of the volume are $40$, $50$, $60$; those of the temperature are $50$, $60$, $70$. The box and whiskers of both variables tend to move in the same direction (both increase together).
2. The boxes and whiskers move the same way, which suggests a positive correlation.

\text{positive correlation}

> **Note**
> The book prints the maximum of the volume plot as
>
> 50
>
> , but
>
> 50
>
> is smaller than
>
> Q_3=60
>
> , so it must be a misprint; the upper whisker of the volume is drawn here without a value.
>

#### Book example: hours of exercise and BMI

The data show two variables for gym members. Hours of exercise: minimum $0$, $Q_1=2$, median $4$, $Q_3=6$, maximum $8$. BMI: minimum $20$, $Q_1=22$, median $25$, $Q_3=28$, maximum $30$. Draw the box and whisker plots, (a) find the type of correlation and (b) comment on it.

**The book's table lists the BMI row as 30 (max), 28 (Q3), 25, 22 (Q1), 20 (min), that is, the same values read from the top.**

| Variable | Min | Q1 | Median | Q3 | Max |
| --- | --- | --- | --- | --- | --- |
| Hours of exercise | 0 | 2 | 4 | 6 | 8 |
| BMI (kg/m²) | 20 | 22 | 25 | 28 | 30 |


![Two vertical box plots. Hours of exercise: min 0, Q1 2, median 4, Q3 6, max 8. BMI in kilograms per square metre: min 20, Q1 22, median 25, Q3 28, max 30.](images/unit-12-basic-statistics-fig10.svg)

*Box plots of the hours of exercise (from 0 to 8 ) and the BMI (from 20 to 30 ) of the gym members. More hours of exercise goes with a lower BMI, so the correlation is negative.*


1. (a) Compare the two variables. As the hours of exercise increase, the BMI tends to decrease. The boxes and whiskers of the two variables move in opposite directions.
2. This indicates a **negative correlation**.
3. (b) The negative correlation suggests that exercise may lead to weight loss, because higher exercise hours are linked with lower BMI values.

\text{negative correlation}

> **Note**
> The BMI row of the book's table lists the values from largest to smallest (maximum,
>
> Q_3
>
> , median,
>
> Q_1
>
> , minimum), and its figure labels
>
> Q_3=22
>
> and
>
> Q_1=2
>
> . These are misprints; the box plot above uses
>
> Q_1=22
>
> and
>
> Q_3=28
>
> .
>

## Construction of a scatter diagram · Often examined

A **scatter diagram** shows the relationship between two variables. Its construction consists of:

1. plotting the data points on a coordinate plane;
2. representing each data point by a mark (for example a dot, a circle or a cross).

**Drawing a scatter diagram**

1. Choose the variable to put on the horizontal axis ($x$) and the other for the vertical axis ($y$). Choose scales that cover all values. If the values start far from $0$, begin the axis at a convenient number and show a break.
2. For each pair of values $(x,y)$ in the table, put a mark at that point. Do not join the points.
3. Label the axes with the variable and the unit, and give the diagram a title.

#### Book example: heights and masses of boys

The table shows the heights and the masses of boys. Height (cm): $167,165,184,153,180,170,179,174,160,176,157,177$. Mass (kg): $60,54,69,48,64,58,68,64,51,67,46,63$. (a) Draw a scatter diagram. (b) What type of correlation is observed? (c) Draw a line of best fit. (d) Use the line to estimate the mass of a boy whose height is $150\,\mathrm{cm}$.

#### (a) Scatter diagram

Plot the twelve points $(167,60)$, $(165,54)$, $(184,69)$, $(153,48)$, $(180,64)$, $(170,58)$, $(179,68)$, $(174,64)$, $(160,51)$, $(176,67)$, $(157,46)$, $(177,63)$. The axes start at $145$ and $35$, so the book shows a break in each axis.

![Scatter diagram of the heights and masses of the boys. The points rise from left to right: strong positive correlation.](../../images-shared/chart/5b5be602462cb62d.png)

*Scatter diagram of the heights and masses of the boys. The points rise from left to right: strong positive correlation.*

#### (b) Type of correlation

The points go up from the lower left to the upper right. There is a strong **positive correlation** between the masses and the heights of the boys: the more the height, the more the mass.

#### (c) Line of best fit

Draw a straight line through the pattern so that almost half of the data points lie on each side of it.

#### (d) Estimated mass at 150 cm

From $150$ on the height axis go up to the line and read across on the mass axis.

![The line of best fit has about half of the points on either side. Reading up from $150\,\mathrm{cm}$ to the line (continued downwards) gives about $39\,\mathrm{kg}$.](../../images-shared/chart/5a2ce60a2d08e669.png)

*The line of best fit has about half of the points on either side. Reading up from $150\,\mathrm{cm}$ to the line (continued downwards) gives about $39\,\mathrm{kg}$.*

\text{about }39\,\mathrm{kg}

> **Note**
> A line of best fit is drawn by eye, so another careful line may give a slightly different estimate (a line through the middle of the points gives a mass a little above
>
> 39\,\mathrm{kg}
>
> ). The book's answer is
>
> 39\,\mathrm{kg}
>
> . The book's heading says
>
> 11
>
> boys but the table has
>
> 12
>
> pairs of values.
>

## Interpretation of a scatter diagram · Often examined

When you look at a scatter diagram, check four things.

- **Pattern** — There are three types of patterns: **positive correlation** (as $x$ increases, $y$ also increases), **negative correlation** (as $x$ increases, $y$ decreases) and **no correlation** (no apparent relationship between $x$ and $y$).
- **Strength** — Observe the strength of the relationship. A stronger relationship means the points are closer to a straight line.
- **Outliers** — Identify data points that do not fit the pattern.

**Reading the pattern of a scatter diagram.**

| Pattern | What the points look like | Example from this unit |
| --- | --- | --- |
| Positive correlation | rise from left to right | height and mass of boys |
| Negative correlation | fall from left to right | age and reading time of children |
| No correlation | no clear pattern, scattered everywhere | unrelated variables |

> **How to read it**
> Read a scatter diagram in this order: direction (up or down), strength (close to a line or spread out), and any point far away from the rest.
>

## Drawing lines of best fit · Often examined

A **line of best fit** helps to predict the value of a variable $y$ for a given $x$. It is a line that appears to fit the pattern of the points. It may or may not pass through any data point, but almost an equal number of points should lie on either side of it. The line of best fit can be represented by

> y=mx+c
>

The interpretation of a line of best fit includes the following attributes.

- **Slope ($m$)** — The rate of change of $y$ with respect to $x$.
- **Intercept ($c$)** — The value of $y$ when $x$ is $0$.
- **Prediction** — Use the equation to predict the value of $y$ for a given $x$.

**Drawing the line and using it**

1. Plot the scatter diagram.
2. Draw a straight line through the middle of the pattern, so that the points are balanced on both sides and the line follows the direction of the points.
3. To predict $y$ for a given $x$, go up from $x$ on the horizontal axis to the line, then across to the vertical axis and read $y$.

> **Key fact**
> A line of best fit is not always a perfect fit, and it is essential to consider the strength of the relation and the presence of outliers when interpreting the results.
>

## Measuring correlation using a scatter diagram · Often examined

Measuring correlation with a scatter diagram means analysing the **pattern** and the **strength** of the relationship between two variables. The steps are:

1. Plot the data.
2. Identify the pattern: positive correlation, negative correlation or no correlation.
3. Assess the strength: strong correlation, moderate correlation or weak correlation.
4. **Calculate the correlation coefficient r ** as described below.

### Calculating the correlation coefficient r

1. Identify the data points $(x_i,y_i)$ by the coordinates of each point on the scatter plot.
2. Find the mean of the $x$-values, $\bar x$, and the mean of the $y$-values, $\bar y$. $\bar x=\dfrac{\sum x_i}{n},\qquad\bar y=\dfrac{\sum y_i}{n}$
3. Calculate the deviation from the mean for $x$ and for $y$. $x_i-\bar x,\qquad y_i-\bar y$
4. Multiply the $x$-deviation by the $y$-deviation for each point. $(x_i-\bar x)(y_i-\bar y)$
5. Add up the products for all points. Also add the squared $x$-deviations and the squared $y$-deviations. $\sum(x_i-\bar x)(y_i-\bar y),\quad\sum(x_i-\bar x)^2,\quad\sum(y_i-\bar y)^2$
6. Divide the sum of the products by the square root of the product of the two sums of squares. $r=\dfrac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^2\times\sum(y_i-\bar y)^2}}$

Here $r$ is the **correlation coefficient**. It ranges from $-1$ (perfect negative correlation) to $1$ (perfect positive correlation).

**Interpreting r**

1. A high value of $r$, that is, close to $1$ or $-1$, means a **strong** correlation.
2. A low value of $r$, that is, close to $0$, means a **weak** correlation.
3. The sign of $r$ shows the direction: positive or negative.

#### Book example: reading time and age

The table shows the age and the time taken by $10$ children aged $11$ to $16$ years to win the $50$ pages reading activity in $10$ minutes. Age (years): $13.2,14.9,13.3,15.3,13.6,15.5,14.0,14.3,12.8,14.8$. Time (min): $13.3,12.1,13.9,12.3,13.2,11.6,13.1,12.3,13.9,13.1$. (a) Draw a scatter diagram. (b) What type of correlation is observed? (c) Draw a line of best fit. (d) Estimate the time for a participant aged $14.5$ years. (e) Measure the correlation coefficient. (f) Is the line reliable for a child of age $1$ year?

#### (a), (c) and (d) Scatter diagram, line and estimate

![Scatter diagram of the age and the reading time of $10$ children. The points fall from left to right: negative correlation. The dashed lines read the time for age $14.5$ years.](../../images-shared/chart/73ab6d7c0c54e48a.png)

*Scatter diagram of the age and the reading time of $10$ children. The points fall from left to right: negative correlation. The dashed lines read the time for age $14.5$ years.*

#### (b) Type of correlation

The older the child, the less time is taken (greater speed in the reading activity). The line slopes down from left to right: the correlation is **negative** (and the slope is negative too).

#### (d) Estimate at 14.5 years

From $14.5$ on the age axis go up to the line and across. The expected time is about $12.7$ minutes.

#### (e) Correlation coefficient

The book uses the means rounded to one decimal place.

> \bar x=\dfrac{141.7}{10}\approx14.2,\qquad\bar y=\dfrac{128.8}{10}\approx12.9
>

Next calculate the deviations, their products and the squared deviations.

| Age x | Time y | x-\bar x | y-\bar y | (x-\bar x)(y-\bar y) | (x-\bar x)^2 | (y-\bar y)^2 |
| --- | --- | --- | --- | --- | --- | --- |
| 13.2 | 13.3 | -1.0 | 0.4 | -0.4 | 1.0 | 0.16 |
| 14.9 | 12.1 | 0.7 | -0.8 | -0.56 | 0.49 | 0.64 |
| 13.3 | 13.9 | -0.9 | 1.0 | -0.9 | 0.81 | 1.0 |
| 15.3 | 12.3 | 1.1 | -0.6 | -0.66 | 1.21 | 0.36 |
| 13.6 | 13.2 | -0.6 | 0.3 | -0.18 | 0.36 | 0.09 |
| 15.5 | 11.6 | 1.3 | -1.3 | -1.69 | 1.69 | 1.69 |
| 14.0 | 13.1 | -0.2 | 0.2 | -0.04 | 0.04 | 0.04 |
| 14.3 | 12.3 | 0.1 | -0.6 | -0.06 | 0.01 | 0.36 |
| 12.8 | 13.9 | -1.4 | 1.0 | -1.4 | 1.96 | 1.0 |
| 14.8 | 13.1 | 0.6 | 0.2 | 0.12 | 0.36 | 0.04 |
|  |  |  |  | Σ = −5.77 | Σ = 7.93 | Σ = 5.38 |

1. Substitute the three sums into the formula. $r=\dfrac{-5.77}{\sqrt{7.93\times5.38}}$
2. Evaluate. $7.93\times5.38\approx42.66$ and its square root is about $6.53$. $r=\dfrac{-5.77}{6.53}\approx-0.88$

The correlation coefficient is about $-0.88$: a **strong negative linear relationship** between age and time. As age increases, time tends to decrease.

#### (f) Is the line reliable at age 1 year?

No. It is highly unreliable, because $1$ year lies far outside the range of the data (there are no children below $10$ years).

\text{(d) about }12.7\text{ min; (e) }r\approx-0.88

> **Note**
> The book's solution writes the mean age as
>
> 14.2
>
> and the mean time as
>
> 12.9
>
> (rounded from
>
> 14.17
>
> and
>
> 12.88
>
> ). With the unrounded means,
>
> r\approx-0.885
>
> , which is still a strong negative correlation.
>

> **Remember**
> A line of best fit should be used only for values of
>
> x
>
> inside
>
> the range of the data. Predicting outside the range is not reliable.
>

#### Worked example: correlation coefficient of five pairs

The weekly practice hours $x$ and the scores $y$ of five players are: $(2,3)$, $(4,5)$, $(6,4)$, $(8,8)$, $(10,10)$. Find $r$, say what it shows, draw the scatter diagram with a line of best fit drawn by eye and estimate the score for $7$ hours of practice.

1. Find the means. $\bar x=\dfrac{2+4+6+8+10}{5}=6,\qquad\bar y=\dfrac{3+5+4+8+10}{5}=6$
2. Fill in the table of deviations, products and squares.

| x | y | x-\bar x | y-\bar y | product | (x-\bar x)^2 | (y-\bar y)^2 |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | 3 | -4 | -3 | 12 | 16 | 9 |
| 4 | 5 | -2 | -1 | 2 | 4 | 1 |
| 6 | 4 | 0 | -2 | 0 | 0 | 4 |
| 8 | 8 | 2 | 2 | 4 | 4 | 4 |
| 10 | 10 | 4 | 4 | 16 | 16 | 16 |
| 30 | 30 |  |  | Σ = 34 | Σ = 40 | Σ = 34 |

1. Substitute into the formula. $r=\dfrac{34}{\sqrt{40\times34}}=\dfrac{34}{\sqrt{1360}}$
2. Evaluate. $\sqrt{1360}\approx36.88$. $r\approx\dfrac{34}{36.88}\approx0.92$
3. $r$ is close to $1$ and positive: a strong positive correlation. More practice goes with a higher score.
4. Draw the line of best fit by eye through the middle of the points, so that almost equal numbers of points lie on both sides. The line through $(0,0.9)$ and $(12,11.1)$ does this. $y=0.85x+0.9$
5. Estimate for $7$ hours, which is inside the data range ($2$ to $10$). $y=0.85(7)+0.9=6.85$

![The five points and a line of best fit through the middle of the points. All points lie close to the line, as $r=0.92$ says.](../../images-shared/chart/80f6111ab8c1e2a7.png)

*The five points and a line of best fit through the middle of the points. All points lie close to the line, as $r=0.92$ says.*

> **Find the mistake**
> An answer such as
>
> r=1.4
>
> or
>
> r=-2.3
>
> must be wrong:
>
> r
>
> always lies between
>
> -1
>
> and
>
> 1
>
> . Check the squares in the denominator; they must be added, not subtracted, and are never negative.
>

r\approx0.92;\ \text{score}\approx6.85

## Measures of dispersion: range, variance and standard deviation · Often examined

The single value which can represent a data set is known as an average or **measure of central tendency**. In class 9 different averages, such as the mean, median and mode, were studied. Consider the scores of five participants of a maths quiz. Each has the same arithmetic mean.

**Five data sets with the same mean but very different scatter.**

| Participant | Scores | Mean \bar x=\dfrac{\sum x}{n} |
| --- | --- | --- |
| V (Bilal) | 5, 5, 5, 5, 5 | $\dfrac{25}{5}=5$ |
| W (Umer) | 1, 3, 5, 8, 8 | $\dfrac{25}{5}=5$ |
| X (Usman) | 2, 4, 5, 6, 8 | $\dfrac{25}{5}=5$ |
| Y (Hassan) | −10, 0, 10, 12, 13 | $\dfrac{25}{5}=5$ |
| Z (Abdullah) | −15, −5, 10, 15, 20 | $\dfrac{25}{5}=5$ |

All five data sets have the same measure of central tendency (the arithmetic mean), but they vary in different ways: the values are scattered away from the average differently. It is a confusing situation, because the data cannot be compared on the basis of their average alone. The average of a data set is not very significant unless the scattering of the values around the average is also measured.

- **Measures of dispersion** — The techniques or formulas which are used to measure how the values of a data set are scattered around its central value are called measures of dispersion.

### Types of measures of dispersion

#### (a) Range

The **range** is the difference between the maximum and the minimum values of the data.

> R=x_m-x_o
>

where $x_m$ is the maximum value and $x_o$ is the minimum value.

#### (b) Variance

The **variance** is the mean of the squared deviations taken from the mean. It is usually denoted by $S^2$. The formula for the variance of grouped data is:

> S^2=\dfrac{\sum f(x_i-\bar x)^2}{\sum f}
>

Proper mean formula

> S^2=\dfrac{\sum fx^2}{\sum f}-\left(\dfrac{\sum fx}{\sum f}\right)^2
>

Direct formula

### Derivation Why the direct formula equals the proper mean formula

**Aim.** Show that $\dfrac{\sum f(x-\bar x)^2}{\sum f}=\dfrac{\sum fx^2}{\sum f}-\bar x^2$ where $\bar x=\dfrac{\sum fx}{\sum f}$.

1. Expand the square inside the sum. $\sum f(x-\bar x)^2=\sum fx^2-2\bar x\sum fx+\bar x^2\sum f$
2. Replace $\sum fx$ by $\bar x\sum f$, because $\bar x=\dfrac{\sum fx}{\sum f}$. $=\sum fx^2-2\bar x^2\sum f+\bar x^2\sum f=\sum fx^2-\bar x^2\sum f$
3. Divide both sides by $\sum f$. $\dfrac{\sum f(x-\bar x)^2}{\sum f}=\dfrac{\sum fx^2}{\sum f}-\bar x^2$

Result

S^2=\dfrac{\sum fx^2}{\sum f}-\left(\dfrac{\sum fx}{\sum f}\right)^2

The direct formula needs only the columns $fx$ and $fx^2$, so no deviations have to be calculated. Both formulas give the same answer.

#### (c) Standard deviation

The **standard deviation** is the positive square root of the variance. It is denoted by $S$ and given by:

> S=\sqrt{\dfrac{\sum f(x_i-\bar x)^2}{\sum f}}
>

Proper mean formula

> S=\sqrt{\dfrac{\sum fx^2}{\sum f}-\left(\dfrac{\sum fx}{\sum f}\right)^2}
>

Direct formula

**Variance and standard deviation of grouped data**

1. Find the class mark $x$ of every class (class limits are $41$–$50$, so the class mark is $45.5$).
2. Find $x^2$, $fx$ and $fx^2$ for each class and add the columns to get $\sum f$, $\sum fx$, $\sum fx^2$.
3. Mean $\bar x=\dfrac{\sum fx}{\sum f}$. Variance $S^2=\dfrac{\sum fx^2}{\sum f}-\bar x^2$. Standard deviation $S=\sqrt{S^2}$.

#### Book example: scores in a Hifz Quran test

The scores of Huffaz in a Hifz Quran test are grouped as: $41$–$50$: $3$; $51$–$60$: $17$; $61$–$70$: $20$; $71$–$80$: $30$; $81$–$90$: $18$; $91$–$100$: $2$. Find the range, the variance and the standard deviation.

1. Range is the largest value minus the smallest value, read from the first and last class limits. $R=x_m-x_o=100-41=59$
2. Make the table of class marks $x$ with the columns $x^2$, $f$, $fx$ and $fx^2$.

| Scores | x | x^2 | f | fx | fx^2 |
| --- | --- | --- | --- | --- | --- |
| 41–50 | 45.5 | 2070.25 | 3 | 136.5 | 6210.75 |
| 51–60 | 55.5 | 3080.25 | 17 | 943.5 | 52364.25 |
| 61–70 | 65.5 | 4290.25 | 20 | 1310 | 85805 |
| 71–80 | 75.5 | 5700.25 | 30 | 2265 | 171007.5 |
| 81–90 | 85.5 | 7310.25 | 18 | 1539 | 131584.5 |
| 91–100 | 95.5 | 9120.25 | 2 | 191 | 18240.5 |
|  |  |  | Σf = 90 | Σfx = 6385 | Σfx² = 465212.5 |

1. Use the direct formula for the variance. $S^2=\dfrac{\sum fx^2}{\sum f}-\left(\dfrac{\sum fx}{\sum f}\right)^2=\dfrac{465212.5}{90}-\left(\dfrac{6385}{90}\right)^2$
2. Evaluate: $\dfrac{465212.5}{90}\approx5169.03$ and $\left(\dfrac{6385}{90}\right)^2\approx70.94^2\approx5033.12$. $S^2\approx5169.03-5033.12\approx135.9$
3. The standard deviation is the positive square root. $S=\sqrt{135.9}\approx11.6$

R=59,\ S^2\approx135.9,\ S\approx11.6

#### Worked example: variance and SD of waiting times

The waiting times (in minutes) of $20$ patients at a clinic are grouped as: $0$–$10$: $4$ patients; $10$–$20$: $8$; $20$–$30$: $5$; $30$–$40$: $3$. Find the mean, the variance and the standard deviation.

1. Find the class marks (the middle of each class). $x=5,\ 15,\ 25,\ 35$
2. Make the columns $fx$ and $fx^2$. $\begin{aligned}\sum f&=4+8+5+3=20\\\sum fx&=20+120+125+105=370\\\sum fx^2&=100+1800+3125+3675=8700\end{aligned}$
3. Find the mean. $\bar x=\dfrac{\sum fx}{\sum f}=\dfrac{370}{20}=18.5$
4. Use the direct formula for the variance. $S^2=\dfrac{8700}{20}-(18.5)^2=435-342.25=92.75$
5. Take the positive square root. $S=\sqrt{92.75}\approx9.63$

![Frequency polygon of the waiting times. The dashed line marks the mean $18.5$ minutes. The values are spread about $9.6$ minutes (one standard deviation) around it.](../../images-shared/chart/3a1a67e3e02a9f66.png)

*Frequency polygon of the waiting times. The dashed line marks the mean $18.5$ minutes. The values are spread about $9.6$ minutes (one standard deviation) around it.*

> **Find the mistake**
> A common slip is to subtract
>
> \dfrac{\sum fx}{\sum f}
>
> without squaring it:
>
> 435-18.5=416.5
>
> . The mean must be
>
> squared
>
> before it is subtracted, because
>
> \sum fx^2
>
> is a sum of squares. A variance can never be negative; if you get a negative value, check this step.
>

\bar x=18.5\text{ min},\ S^2=92.75,\ S\approx9.63\text{ min}

> **Summary**
> A single value which can represent the whole data is a
>
> measure of central tendency
>
> ,
>
> measure of location
>
> or
>
> average
>
> . The middle-most value of arranged data is the
>
> median
>
> . The measures which tell how the values of data are scattered around their average are
>
> measures of dispersion
>
> . Range is the difference of the largest and smallest values. Variance is the ratio between the sum of squares of deviations from the mean and the number of values. Standard deviation is the positive square root of the variance.
>

## Coefficient of variation · Often examined

- **Coefficient of variation (C.V.)** — The percentage ratio between the standard deviation and the mean of a data set is called the coefficient of variation.

> \text{C.V.}=\dfrac{\text{SD}}{\text{Mean}}\times100
>

#### Book example: C.V. of the Hifz Quran scores

Find the coefficient of variation of the Hifz Quran test scores (standard deviation $11.6$, $\sum fx=6385$, $\sum f=90$).

1. Find the mean. $\bar x=\dfrac{\sum fx}{\sum f}=\dfrac{6385}{90}\approx70.9$
2. Substitute into the formula. $\text{C.V.}=\dfrac{11.6}{70.9}\times100\approx16.4$

\text{C.V.}\approx16.4\%

> **Note**
> The book writes the mean as
>
> 70.5
>
> in this step, but
>
> \dfrac{6385}{90}=70.9
>
> . The book's answer
>
> 16.4
>
> is correct for the mean
>
> 70.9
>
> .
>

> **Key fact**
> C.V. is used to compare the dispersion of different data which differ in their means and units. It is also used as a criterion for consistent performance. The data having the smaller C.V. is more consistent than the data having the larger C.V.
>

> **Why a ratio?**
> Standard deviation has the units of the data, so two data sets with different units (or very different means) cannot be compared by SD alone. C.V. is a percentage, so it has no units and can be compared.
>

> **Summary**
> The percentage ratio between the standard deviation and the mean of a data set is the coefficient of variation:
>
> \text{C.V.}=\dfrac{\text{SD}}{\text{Mean}}\times100
>
> .
>

## Comparison of two data sets using mean and standard deviation · Often examined

To compare two data sets using the mean and the standard deviation, follow these steps.

**Comparing two data sets**

1. Calculate the arithmetic mean of each data set.
2. Calculate the standard deviation of each data set.
3. Compare the means, which indicate a difference in the central tendency of the two data sets.
4. Compare the standard deviations, which indicate a difference in the variability or spread of the two data sets.

#### Book example: Teal and Orchid sections

The scores of two girl sections, Teal and Orchid, in a maths quiz are given. Teal: $41$–$50$: $3$; $51$–$60$: $8$; $61$–$70$: $6$; $71$–$80$: $7$; $81$–$90$: $4$; $91$–$100$: $2$. Orchid: $41$–$50$: $3$; $51$–$60$: $6$; $61$–$70$: $4$; $71$–$80$: $9$; $81$–$90$: $1$; $91$–$100$: $7$. (i) Calculate the arithmetic mean of each data set. (ii) Calculate the standard deviation of each. (iii) Compare the means. (iv) Compare the standard deviations. (v) Calculate the C.V. of both.

Use the class marks $45.5$, $55.5$, $65.5$, $75.5$, $85.5$, $95.5$ and the direct formula. Both sections have $30$ students.

#### Teal section

| x | f | fx | fx^2 |
| --- | --- | --- | --- |
| 45.5 | 3 | 136.5 | 6210.75 |
| 55.5 | 8 | 444 | 24642 |
| 65.5 | 6 | 393 | 25741.5 |
| 75.5 | 7 | 528.5 | 39901.75 |
| 85.5 | 4 | 342 | 29241 |
| 95.5 | 2 | 191 | 18240.5 |
|  | Σf = 30 | Σfx = 2035 | Σfx² = 143977.5 |

1. Mean. $\bar x=\dfrac{2035}{30}\approx67.83$
2. Variance, then standard deviation. $S^2=\dfrac{143977.5}{30}-(67.83)^2\approx197.89,\qquad S\approx14.07$

#### Orchid section

| x | f | fx | fx^2 |
| --- | --- | --- | --- |
| 45.5 | 3 | 136.5 | 6210.75 |
| 55.5 | 6 | 333 | 18481.5 |
| 65.5 | 4 | 262 | 17161 |
| 75.5 | 9 | 679.5 | 51302.25 |
| 85.5 | 1 | 85.5 | 7310.25 |
| 95.5 | 7 | 668.5 | 63841.75 |
|  | Σf = 30 | Σfx = 2165 | Σfx² = 164307.5 |

1. Mean. $\bar y=\dfrac{2165}{30}\approx72.17$
2. Variance, then standard deviation. $S^2=\dfrac{164307.5}{30}-(72.17)^2\approx268.89,\qquad S\approx16.4$

#### (iii) Comparing the means

The mean score of Orchid ($72.17$) is higher than the mean score of Teal ($67.83$). The average performance of Orchid is better than that of Teal.

#### (iv) Comparing the standard deviations

The standard deviation of Orchid ($16.4$) is greater than that of Teal ($14.07$). The performance of the students in Teal is more consistent and less spread out than in Orchid. Such performance is more reliable.

#### (v) Coefficients of variation

> \text{C.V.}_{\text{Teal}}=\dfrac{14.07}{67.83}\times100\approx20.74,\qquad\text{C.V.}_{\text{Orchid}}=\dfrac{16.4}{72.17}\times100\approx22.72
>

Teal has the smaller C.V., so Teal is the more consistent section; Orchid has the higher average but is less consistent.

\text{Orchid: higher mean, larger SD; Teal: more consistent (smaller C.V.)}

> **Note**
> The book's working table for Teal uses frequencies
>
> 4,6,6,8,4,2
>
> (instead of the
>
> 3,8,6,7,4,2
>
> of its question) and the class marks
>
> 45
>
> and
>
> 55
>
> for the first two classes. It gets means
>
> 68.0
>
> and
>
> 72.0
>
> , standard deviations
>
> 14.6
>
> and
>
> 16.6
>
> , and C.V.
>
> 21.47
>
> and
>
> 24.41
>
> (the last should be
>
> \dfrac{16.6}{72}\times100\approx23.06
>
> ). The values above use the data as stated in the question. The conclusions are the same: Orchid has the higher mean and the larger SD, so Teal is more consistent.
>

## Real life application of variance and standard deviation

Variance and standard deviation have numerous real life uses in various fields, for example:

- Finance
- Quality control
- Healthcare
- Sports
- Education
- Environmental science
- Engineering

In each field, the mean says where the data are centred, and the variance or standard deviation says how reliable or consistent they are. A small standard deviation means the values stay close to the mean; a large one means they are widely scattered. This is why the exercise questions on salaries, water supply, blood pressure and temperature ask for both the mean and the SD (or C.V.) and for a comment.

## Probability and its types

**Probability** is a measure of the likelihood of an event occurring. It is a number between $0$ and $1$ (both inclusive) that represents the chance of an event happening. The key concepts are:

- **Experiment** — An action or process that can produce a set of outcomes.
- **Outcome** — A specific result of an experiment.
- **Sample space** — The set of all possible outcomes of an experiment.
- **Event** — A set of one or more outcomes of an experiment.
- **Probability of an event** — A number between $0$ and $1$ (both inclusive) that represents the likelihood of an event.

> 0\le P(E)\le1
>

> **Check every answer**
> P(E)=0
>
> means the event cannot happen and
>
> P(E)=1
>
> means it is certain to happen. A probability can never be negative or greater than
>
> 1
>
> .
>

### Types of probability

There are several types of probability:

- **Theoretical probability** — The number of favourable outcomes divided by the total number of possible outcomes.
- **Experimental probability** — Based on the results of repeated trials of an experiment.
- **Conditional probability** — The probability of an event occurring given that another event has occurred.
- **Dependent probability** — The probability of two or more events occurring dependently on each other.
- **Mutually exclusive probability** — The probability of two or more events that cannot occur simultaneously.
- **Joint probability** — The probability of two or more events occurring together.

> P(E)=\dfrac{\text{number of favourable outcomes}}{\text{total number of possible outcomes}}
>

Theoretical probability

> **Summary**
> Probability is a measure of the likelihood of an event occurring.
>

## Probability of combined events · Often examined

The probability of combined events depends on whether the events are independent, dependent or mutually exclusive.

### Probability of independent events

The probability of two or more independent events occurring is the **product** of their individual probabilities.

> P(A\text{ and }B)=P(A)\times P(B)
>

### Probability of dependent events

The probability of two or more dependent events occurring is the product of their individual probabilities, taking into account the conditional probability of each event.

> P(A\text{ and }B)=P(A)\times P(B\mid A)
>

### Probability of mutually exclusive events

The probability of two or more mutually exclusive events is the **sum** of their individual probabilities.

> P(A\text{ or }B)=P(A)+P(B)
>

### Conditional probability

The probability of an event occurring given that another event has occurred is called a conditional probability. $P(A\mid B)$ is read 'the probability of $A$ given $B$'.

> P(A\mid B)=\dfrac{P(A\text{ and }B)}{P(B)}
>

For example:

#### Book example: two Kings from a pack of 52 cards

Find the probability of drawing two Kings (a) with replacement and (b) without replacement.

1. With replacement the first card is put back, so the two draws are independent. There are $4$ Kings among $52$ cards each time. $P(\text{King})\times P(\text{King})=\dfrac{1}{13}\times\dfrac{1}{13}=\dfrac{1}{169}\approx0.006\ (0.6\%)$
2. Without replacement the second draw depends on the first. After a King is taken there are $3$ Kings among $51$ cards. $P(\text{King})\times P(\text{King})=\dfrac{4}{52}\times\dfrac{3}{51}=\dfrac{3}{663}\approx0.0045\ (0.45\%)$

\dfrac1{169}\ \text{(with)},\ \dfrac3{663}\ \text{(without)}

#### Book example: two sixes

Find the probability of rolling two sixes with a fair dice.

1. The two rolls are independent, and $P(6)=\dfrac16$ each time. $P(6)\times P(6)=\dfrac16\times\dfrac16=\dfrac1{36}$

\dfrac1{36}

#### Book example: a King and then a Queen

Find the probability of drawing a King and then a Queen from a pack of $52$ cards (no replacement).

1. The first card is a King: $4$ Kings among $52$ cards. $P(\text{King})=\dfrac{4}{52}$
2. Given that a King has been drawn, $51$ cards remain and $4$ of them are Queens. $P(\text{Queen}\mid\text{King})=\dfrac{4}{51}$
3. Multiply (dependent events). $\dfrac{4}{52}\times\dfrac{4}{51}=\dfrac{16}{2652}$

\dfrac{16}{2652}

> **Tip**
> Remember to consider the type of events and their relationships when calculating the probability of combined events. Ask: does the first result change the chances of the second (dependent), or not (independent)? Can the two things happen at the same time (not mutually exclusive), or not (mutually exclusive)?
>

## Probability of combined events using sample space diagrams

A **sample space diagram** is a visual representation of all possible outcomes of an experiment. It can be used to calculate the probability of combined events by identifying the favourable outcomes and dividing them by the total number of possible outcomes.

**Method**

1. Draw a sample space diagram showing all possible outcomes of the experiment.
2. Identify the favourable outcomes that meet the conditions of the combined event.
3. Count the number of favourable outcomes.
4. Divide the number of favourable outcomes by the total number of possible outcomes in the sample space. $P=\dfrac{\text{favourable outcomes}}{\text{total outcomes}}$

#### Book example: two coins

What is the probability that both coin A and coin B land heads up if both coins are flipped simultaneously?

List every outcome in a table. Coin $1$ gives the columns (H or T) and coin $2$ gives the rows (h or t).

| Sample space diagram | Coin 1: H | Coin 1: T |
| --- | --- | --- |
| Coin 2: h | hH | hT |
| Coin 2: t | tH | tT |

1. Favourable outcome: both coins land heads up, which is the cell hH.
2. Number of favourable outcomes: $1$. Total number of possible outcomes: $4$. $n(E)=1,\quad n(S)=4$
3. Divide. $P=\dfrac14=0.25=25\%$

This means the probability of both coins landing heads up is $\dfrac14$ or $25\%$.

\dfrac14

## Probability of combined events using diagrams: possibility diagram · Often examined

An appropriate sample space diagram makes it easy to visualise and calculate the probability of combined events. This method is especially helpful for complicated experiments and multiple events. There are several types of sample space diagram:

- possibility diagrams;
- tree diagrams;
- Venn diagrams.

### (a) Probability of combined events using a possibility diagram

- **Possibility diagram** — A graphical representation of all possible outcomes of an experiment.

#### Book example: Raabi and Jerry hopping on colours

Raabi and Jerry hop on play circles of four sectors each, painted red, green, yellow and blue. Find the probability that they will jump on (a) the same colour, (b) different colours.

Use the ordered pair $(x,y)$, where $x$ is the hop of Raabi and $y$ the hop of Jerry. For example (blue, green) means Raabi lands on blue while Jerry lands on green. The sample space is:

> S=\{(\text{red},\text{red}),(\text{red},\text{green}),(\text{red},\text{yellow}),(\text{red},\text{blue}),(\text{green},\text{red}),\dots,(\text{blue},\text{blue})\}
>

Writing the sample space like this is complicated and takes time for bigger problems. A possibility diagram shows it systematically: each dot is one outcome.

![Possibility diagram of the hops of Raabi (horizontal) and Jerry (vertical). The $4$ dots on the dashed diagonal are the outcomes with the same colour. The other $12$ dots are the outcomes with different colours.](../../images-shared/chart/10fe4ea5720ca6a8.png)

*Possibility diagram of the hops of Raabi (horizontal) and Jerry (vertical). The $4$ dots on the dashed diagonal are the outcomes with the same colour. The other $12$ dots are the outcomes with different colours.*

1. Count the dots: there are $16$ dots, one for each outcome. $n(S)=16$
2. Let $E_1$ be the event that both girls jump on the same colour. The loop on the diagonal encloses $4$ dots. $n(E_1)=4,\quad P(E_1)=\dfrac4{16}=\dfrac14$
3. Let $E_2$ be the event that they jump on different colours. The dots not on the diagonal ($6$ above and $6$ below it) are its outcomes. $n(E_2)=12,\quad P(E_2)=\dfrac{12}{16}=\dfrac34$

A possibility diagram is especially helpful for sequential experiments and conditional probability.

\text{(a) }\dfrac14;\ \text{(b) }\dfrac34

#### Worked example: sum of two dice on a possibility diagram

Two fair dice are thrown. Draw the possibility diagram and find the probability that (a) the sum is $7$, (b) the sum is more than $9$, (c) both dice show the same number.

1. There are $6$ outcomes on each dice, so the diagram has $6\times6=36$ dots. $n(S)=36$
2. (a) The sum is $7$ for $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$: the $6$ dots on the line $x+y=7$. $P(\text{sum }7)=\dfrac6{36}=\dfrac16$
3. (b) A sum of more than $9$ means $10$, $11$ or $12$: $(4,6),(5,5),(6,4)$ for $10$, $(5,6),(6,5)$ for $11$ and $(6,6)$ for $12$, which is $3+2+1=6$ dots. $P(\text{sum}>9)=\dfrac6{36}=\dfrac16$
4. (c) Both dice show the same number: the $6$ dots $(1,1),(2,2),\dots,(6,6)$ on the diagonal. $P(\text{same})=\dfrac6{36}=\dfrac16$

![Possibility diagram of two dice. The $6$ dots on the dashed line $x+y=7$ are the outcomes with sum $7$.](../../images-shared/chart/25ce05d54f13b23c.png)

*Possibility diagram of two dice. The $6$ dots on the dashed line $x+y=7$ are the outcomes with sum $7$.*

> **Find the mistake**
> Do not use only
>
> 11
>
> outcomes (the sums
>
> 2
>
> to
>
> 12
>
> ) as the sample space. The sums are not equally likely:
>
> 7
>
> can happen in
>
> 6
>
> ways but
>
> 12
>
> in only
>
> 1
>
> way. Count the
>
> 36
>
> equally likely pairs of dots.
>

\dfrac16,\ \dfrac16,\ \dfrac16

## Probability of combined events using a tree diagram · Often examined

### (b) Probability of combined events using a tree diagram

- **Tree diagram** — A graphical representation of a sequence of events or decisions, showing the possible outcomes and their probabilities.

A tree diagram is made of:

- a root node (the starting point);
- branches (representing possible outcomes or decisions);
- leaf nodes (representing the final outcomes).

Tree diagrams are used to visualise probability problems, identify possible outcomes, calculate probabilities, analyse decision-making processes and show conditional probability.

**Drawing and using a tree diagram**

1. Draw the root and one branch for every possible result of the first step.
2. From the end of every branch draw one branch for every possible result of the second step, and continue for further steps.
3. Write the probability of each branch on it (if the results are equally likely this is $\frac1{\text{number of branches}}$).
4. Multiply the probabilities along a path to get the probability of that final outcome. Add the probabilities of the paths that make up the event.

#### Book example: Maria and Haleema toss coins

Maria and Haleema toss two coins, Haleema after Maria. (a) Draw the tree diagram. Using the tree diagram find the probability of (b) both tails up, (c) Maria's coin head up and Haleema's coin tail up.

#### (a) Tree diagram


![Tree diagram: a root with two branches H and T for Maria's coin, each with two branches H and T for Haleema's coin, giving outcomes HH, HT, TH, TT.](images/unit-12-basic-statistics-fig11.svg)

*Figure 12.4: Tree diagram of two coins tossed one after the other. The first pair of branches is Maria's coin, the second pair is Haleema's coin. The four leaves are the four equally likely outcomes; the highlighted path is HH.*


#### (b) Both tails up

There is only one such outcome, TT, among the $4$ equally likely outcomes. (The book works out the case HH, $E_1=\{HH\}$, which has the same probability.)

> P(E_1)=\dfrac14
>

#### (c) Maria's coin head up and Haleema's coin tail up

There is only one such outcome, HT, among the total of $4$ outcomes.

> E_2=\{HT\},\qquad P(E_2)=\dfrac14
>

\text{(b) }\dfrac14;\ \text{(c) }\dfrac14

## Probability of combined events using a Venn diagram · Often examined

### (c) Probability of combined events using a Venn diagram

- **Venn diagram** — A pictorial representation of sets and their relationships, using overlapping or disjoint circles to represent the intersection of sets.

A Venn diagram can be used to calculate the probability of combined events by identifying the regions that represent the favourable outcomes and calculating their probabilities.

#### Book example: books on a library shelf

Zainab randomly picks a book from a library shelf containing $50$ books, as shown in the figure. Find the probability that (a) it is a grade 7 book, (b) it is an English book (given that it is a grade 7 book), (c) it is an English book of grade 7.


![Venn diagram: a rectangle of 50 books containing two overlapping circles, Grade 7 with 3 books only, Grade 8 with 5 books only, an overlap labelled English with 2 books, and 40 books outside the circles.](images/unit-12-basic-statistics-fig12.svg)

*Figure 12.5: Venn diagram of the 50 books on the shelf. The two circles are the grade 7 and grade 8 books; the overlap holds the 2 English books; 40 books are outside both circles.*


1. (a) The grade 7 books are the $3$ books only in grade 7 and the $2$ in the overlap, so there are $5$ of them among $50$. $P(\text{grade 7})=\dfrac5{50}=\dfrac1{10}$
2. (b) Given that the book is of grade 7 there are $5$ possibilities, and $2$ of them are English. $P(\text{English}\mid\text{grade 7})=\dfrac25$
3. (c) A book that is both a grade 7 book and an English book: multiply the two probabilities. $P(E)=\dfrac1{10}\times\dfrac25=\dfrac1{25}$
4. Check with the diagram: $2$ English books out of $50$. $\dfrac2{50}=\dfrac1{25}=4\%$

So the probability of picking a grade 7 English book at random from the $50$ books is $\dfrac1{25}$ or $4\%$.

\dfrac1{10},\ \dfrac25,\ \dfrac1{25}

> **Note**
> In part (b) the book's question reads 'an English book' but its working finds the probability of an English book
>
> given
>
> that the book is grade 7,
>
> \dfrac25
>
> . Part (c) then multiplies
>
> \dfrac1{10}\times\dfrac25
>
> .
>

A Venn diagram makes it easy to visualise and calculate the probability of combined events. This method is especially helpful when dealing with multiple events and their intersections.

## Probability rules: the addition rule · Often examined

There are three basic probability rules.

- **Addition rule** — The probability of two mutually exclusive events is the sum of their individual probabilities.
- **Multiplication rule** — The probability of two or more events occurring independently is the product of their individual probabilities.
- **Complement rule** — The probability of an event not occurring is $1$ minus the probability of the event occurring.

> P(\text{not }A)=1-P(A)
>

Complement rule

### Addition rule of probability for mutually exclusive events

The addition rule of probability states that the probability of two or more **mutually exclusive** events occurring is the sum of their individual probabilities.

> P(A\text{ or }B)=P(A)+P(B),\qquad A\text{ and }B\text{ mutually exclusive}
>

> **Before you add**
> Check first that the events cannot happen together (a roll cannot be both even and odd). Only then add the probabilities.
>

#### Applying the addition rule: rolling an even or an odd number on a dice

The addition rule can be applied to problems involving even and odd numbers rolled on a dice by treating the outcomes as mutually exclusive events.

#### Book example: even or odd on a dice

Hajrah rolled a fair cubical dice once. Find the probability of rolling an even or an odd number.

1. On a fair cubical dice there are $3$ even numbers ($2,4,6$) and $3$ odd numbers ($1,3,5$). The total number of possible outcomes is $6$.
2. Find each probability. $P(\text{Even})=\dfrac36=\dfrac12,\qquad P(\text{Odd})=\dfrac36=\dfrac12$
3. A roll cannot be both even and odd, so the events are mutually exclusive and their probabilities can be added. $P(\text{Even or Odd})=\dfrac12+\dfrac12=1$

1

#### Applying the addition rule: left and right turns

#### Book example: Mr Bilal's turns

Mr Bilal makes either a left turn (L) or a right turn (R) at an intersection on his journey to Tiri Mengal. $P(L)=0.3$ ($30\%$) and $P(R)=0.7$ ($70\%$). Find the probability of making either a left or a right turn.

1. He cannot make both turns at the same time, so the events are mutually exclusive.
2. Apply the addition rule. $P(L\text{ or }R)=P(L)+P(R)=0.3+0.7=1$

1

#### Applying the addition rule: tossing a coin

#### Book example: head or tail

Sunayna tossed a fair coin. $P(H)=0.5$ ($50\%$) and $P(T)=0.5$ ($50\%$). Find the probability of getting either a head or a tail.

1. The coin cannot land on both at the same time, so the events are mutually exclusive.
2. Apply the addition rule. $P(H\text{ or }T)=P(H)+P(T)=0.5+0.5=1$

1

#### Applying the addition rule: winning or losing

#### Book example: winning or losing a game

Affan played a game with two possible outcomes, $L$ and $W$, such that $P(W)=0.4$ ($40\%$) and $P(L)=0.6$ ($60\%$). Find the probability of either winning or losing the game.

1. He cannot both win and lose, so the events are mutually exclusive.
2. Apply the addition rule. $P(W\text{ or }L)=P(W)+P(L)=0.4+0.6=1$

1

> **Remember**
> In each of these examples the events cover all the possible outcomes, so the sum is
>
> 1
>
> . This is also why the complement rule works:
>
> P(A)+P(\text{not }A)=1
>
> .
>

> **Exercise 12.4**
> Some exercise questions ask for the probability of 'either A or B' for independent events (for example two tests or two job offers). The book's answer key adds the two probabilities, as in the addition rule above. Independent events are not mutually exclusive, because both can happen, so see the note with those solutions.
>

## Probability rules: the multiplication rule · Often examined

### Multiplication rule of probability for independent and dependent events

The multiplication rule of probability states that the probability of two or more events occurring is the product of their individual probabilities.

- For independent events: P(A\text{ and }B)=P(A)\times P(B) .
- For dependent events: P(A\text{ and }B)=P(A)\times P(B\mid A) , where P(B\mid A) is the conditional probability of B given A .

#### Book example (independent events): two heads

Haneen flipped a fair coin twice. What is the probability of getting heads both times?

1. Find each probability. $P(\text{heads on first flip})=\dfrac12,\quad P(\text{heads on second flip})=\dfrac12$
2. The flips are independent, so multiply. $P(\text{heads on both flips})=\dfrac12\times\dfrac12=\dfrac14$

\dfrac14

#### Book example (dependent events): two spades

Zeemal drew $2$ cards from a standard deck of cards. What is the probability of drawing two spades in a row?

1. There are $13$ spades among $52$ cards. $P(\text{first card is a spade})=\dfrac{13}{52}=\dfrac14$
2. If the first card is a spade, $12$ spades remain among $51$ cards. $P(\text{second is a spade}\mid\text{first is a spade})=\dfrac{12}{51}$
3. The events are dependent, so multiply with the conditional probability. $P(\text{two spades})=\dfrac14\times\dfrac{12}{51}=\dfrac3{51}$

\dfrac3{51}=\dfrac1{17}

#### Multiplication rule involving trade

The multiplication rule can be applied to problems involving trade by treating the outcomes as independent events.

#### Book example: Mahmil's trades

Mahmil made $2$ trades: Trade $1$, buying mangoes (BM), and Trade $2$, selling berries (SB), with $P(BM)=0.6$ and $P(SB)=0.7$. Find the probability of both trades being successful.

1. The outcome of one trade does not affect the other, so the trades are independent.
2. Multiply. $P(BM\text{ and }SB)=P(BM)\times P(SB)=0.6\times0.7=0.42$

There is a $42\%$ chance of both trades being successful.

0.42

#### Multiplication rule involving flipping a coin

#### Book example: a biased coin

Azkaa flipped a biased coin twice with $P(H)=0.7$ and $P(T)=0.3$. Find the probability of (i) both heads, (ii) first head then tail, (iii) first tail then head, (iv) both tails.

1. The two flips are independent (the result of one flip does not affect the other), so multiply along each case.
2. (i) $P(HH)=P(H)\times P(H)=0.7\times0.7=0.49$
3. (ii) $P(HT)=P(H)\times P(T)=0.7\times0.3=0.21$
4. (iii) $P(TH)=P(T)\times P(H)=0.3\times0.7=0.21$
5. (iv) $P(TT)=P(T)\times P(T)=0.3\times0.3=0.09$
6. Check: the four cases are all the outcomes, so their probabilities add to $1$. $0.49+0.21+0.21+0.09=1$

0.49,\ 0.21,\ 0.21,\ 0.09

#### Multiplication rule for drawing cards with replacement

The multiplication rule can be applied to problems involving drawing $2$ cards **with replacement** by treating the outcomes as independent events.

#### Book example: Romaisa draws two cards with replacement

Romaisa draws $2$ cards from a standard deck with replacement: the first draw is any card ($52$ possibilities) and the second draw is any card ($52$ possibilities, since the first card is replaced). Find the probability of (i) both black cards, (ii) both hearts, (iii) first a spade then a heart, (iv) first the Queen of Spades then the King of Hearts.

1. The draws are independent because the second draw does not depend on the first. Multiply for each case.
2. (i) There are $26$ black cards. $P(\text{both black})=\dfrac{26}{52}\times\dfrac{26}{52}=\dfrac14$
3. (ii) There are $13$ hearts. $P(\text{both hearts})=\dfrac{13}{52}\times\dfrac{13}{52}=\dfrac1{16}$
4. (iii) $13$ spades, then $13$ hearts. $P(\text{spade then heart})=\dfrac{13}{52}\times\dfrac{13}{52}=\dfrac1{16}$
5. (iv) Only one Queen of Spades and one King of Hearts. $P=\dfrac1{52}\times\dfrac1{52}=\dfrac1{2704}$

\dfrac14,\ \dfrac1{16},\ \dfrac1{16},\ \dfrac1{2704}

> **Note**
> The book prints the last answer as
>
> \dfrac1{1704}
>
> , but
>
> 52\times52=2704
>
> , so the answer is
>
> \dfrac1{2704}
>
> .
>

#### Multiplication rule for drawing cards without replacement

The multiplication rule can be applied to problems involving drawing $2$ cards **without replacement** by treating the outcomes as dependent events.

#### Book example: Sundas draws two cards without replacement

Sundas draws $2$ cards one after the other from a standard pack: any card first ($52$ possibilities) and any card second ($51$ possibilities, since one card has already been drawn). Find the probability of (i) both black cards, (ii) both hearts, (iii) first a spade then a heart, (iv) first the Queen of Spades then the King of Hearts.

1. The events are dependent, so multiply with the conditional probability for the second card.
2. (i) $26$ black cards, then $25$ black cards among $51$. $P(\text{both black})=\dfrac{26}{52}\times\dfrac{25}{51}=\dfrac{25}{102}$
3. (ii) $13$ hearts, then $12$ among $51$. $P(\text{both hearts})=\dfrac{13}{52}\times\dfrac{12}{51}=\dfrac3{51}$
4. (iii) $13$ spades, then $13$ hearts among $51$ (no heart was removed). $P(\text{spade then heart})=\dfrac{13}{52}\times\dfrac{13}{51}=\dfrac{13}{204}$
5. (iv) Queen of Spades, then the King of Hearts among the $51$ left. $P=\dfrac1{52}\times\dfrac1{51}=\dfrac1{2652}$

\dfrac{25}{102},\ \dfrac3{51},\ \dfrac{13}{204},\ \dfrac1{2652}

#### Worked example: marbles without replacement on a tree diagram

A bag has $3$ red (R) and $2$ blue (B) marbles. Two marbles are drawn one after the other without replacement. Draw the tree diagram and find the probability of (a) both red, (b) one of each colour, (c) at least one red marble.

1. The first draw: $3$ of the $5$ marbles are red and $2$ are blue. $P(R)=\dfrac35,\quad P(B)=\dfrac25$
2. The second draw depends on the first, because only $4$ marbles are left. After a red marble: $2$ red and $2$ blue. After a blue marble: $3$ red and $1$ blue. $P(R\mid R)=\dfrac24,\ P(B\mid R)=\dfrac24,\ P(R\mid B)=\dfrac34,\ P(B\mid B)=\dfrac14$


![Tree diagram: first draw R with probability 3/5 or B with 2/5. After R, second draw R 2/4 or B 2/4; after B, second draw R 3/4 or B 1/4. Leaf probabilities 3/10, 3/10, 3/10 and 1/10.](images/unit-12-basic-statistics-fig13.svg)

*Tree diagram for drawing two marbles without replacement from 3 red (R) and 2 blue (B). The probability of a leaf is the product of the probabilities along its path; the highlighted path is RR.*


1. (a) Multiply along the path RR. $P(RR)=\dfrac35\times\dfrac24=\dfrac3{10}$
2. (b) One of each colour is RB or BR. These paths are mutually exclusive, so multiply along each path and then add. $P(RB)+P(BR)=\dfrac35\times\dfrac24+\dfrac25\times\dfrac34=\dfrac3{10}+\dfrac3{10}=\dfrac35$
3. (c) At least one red is the opposite of 'both blue', so use the complement rule. $P(BB)=\dfrac25\times\dfrac14=\dfrac1{10},\qquad P(\text{at least one R})=1-\dfrac1{10}=\dfrac9{10}$
4. Check: the four leaves add to $1$. $\dfrac3{10}+\dfrac3{10}+\dfrac3{10}+\dfrac1{10}=1$

> **Find the mistake**
> Using
>
> \dfrac35\times\dfrac35
>
> for 'both red' is wrong here. The marble is
>
> not
>
> replaced, so the second probability is
>
> \dfrac24
>
> , not
>
> \dfrac35
>
> .
>

\dfrac3{10},\ \dfrac35,\ \dfrac9{10}

> **Maths Play Ground**
> Make a colour wheel or a number wheel and perform trials of moving the wheel to record the outcomes. Then ask different related questions of probability.
>

## Formula sheet

**Class mark**

$$ \text{class mark}=\dfrac{\text{lower boundary}+\text{upper boundary}}{2} $$
lower and upper class boundaries of the class

**Quartiles**

$$ Q_1=\dfrac n4\text{ th value},\quad Q_2=\dfrac n2\text{ th value},\quad Q_3=\dfrac{3n}{4}\text{ th value} $$
$n$: total frequency; read the value on the $x$-axis of the ogive at these heights

**Inter quartile range**

$$ \text{IQR}=Q_3-Q_1 $$
$Q_1$: lower quartile; $Q_3$: upper quartile

**Outlier rule**

$$ \text{outlier if beyond }1.5\times\text{IQR from the quartiles} $$
IQR: inter quartile range

**Line of best fit**

$$ y=mx+c $$
$m$: slope (rate of change of $y$ with $x$); $c$: value of $y$ when $x=0$

**Correlation coefficient**

$$ r=\dfrac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^2\times\sum(y_i-\bar y)^2}} $$
$-1\le r\le1$; near $\pm1$ is strong, near $0$ is weak

**Range**

$$ R=x_m-x_o $$
$x_m$: maximum value; $x_o$: minimum value

**Variance (proper mean formula)**

$$ S^2=\dfrac{\sum f(x_i-\bar x)^2}{\sum f} $$
$f$: class frequency; $x_i$: class mark; $\bar x$: mean

**Variance (direct formula)**

$$ S^2=\dfrac{\sum fx^2}{\sum f}-\left(\dfrac{\sum fx}{\sum f}\right)^2 $$
same symbols; needs only the columns $fx$ and $fx^2$

**Standard deviation**

$$ S=\sqrt{S^2}=\sqrt{\dfrac{\sum fx^2}{\sum f}-\left(\dfrac{\sum fx}{\sum f}\right)^2} $$
positive square root of the variance

**Coefficient of variation**

$$ \text{C.V.}=\dfrac{\text{SD}}{\text{Mean}}\times100 $$
smaller C.V. means more consistent data

**Theoretical probability**

$$ P(E)=\dfrac{\text{favourable outcomes}}{\text{total outcomes}},\quad 0\le P(E)\le1 $$

**Conditional probability**

$$ P(A\mid B)=\dfrac{P(A\text{ and }B)}{P(B)} $$
probability of $A$ given that $B$ has occurred

**Addition rule (mutually exclusive events)**

$$ P(A\text{ or }B)=P(A)+P(B) $$
$A$ and $B$ cannot occur together

**Complement rule**

$$ P(\text{not }A)=1-P(A) $$

**Multiplication rule (independent events)**

$$ P(A\text{ and }B)=P(A)\times P(B) $$

**Multiplication rule (dependent events)**

$$ P(A\text{ and }B)=P(A)\times P(B\mid A) $$
$P(B\mid A)$: probability of $B$ given $A$

## Key terms

- **Frequency distribution** — A table of class intervals and their frequencies for grouped data.
- **Class mark** — The mid-point of a class, $\dfrac{\text{lower boundary}+\text{upper boundary}}2$.
- **Frequency polygon** — A polygon drawn by plotting class marks on the $x$-axis and frequencies on the $y$-axis and joining the points by straight segments.
- **Cumulative frequency** — The number of values less than an upper class boundary (less than or within the limits of a class).
- **Cumulative frequency polygon** — A polygon made by joining the points (upper class boundary, cumulative frequency) by straight line segments.
- **Ogive** — The smooth cumulative frequency curve; also called the cumulative distribution function (CDF).
- **Quartiles** — Three values $Q_1$, $Q_2$, $Q_3$ that divide the ordered data into four equal parts; $Q_2$ is the median.
- **Deciles** — Nine values $D_1$ to $D_9$ (with $D_{10}$ the highest) that divide the data into $10$ equal parts of $10\%$ each.
- **Percentiles** — Values that divide the data into $100$ equal parts of $1\%$ each.
- **Inter quartile range (IQR)** — $Q_3-Q_1$, the spread of the middle half of the data.
- **Box and whisker plot** — A graph showing the minimum, $Q_1$, the median, $Q_3$ and the maximum, with a box from $Q_1$ to $Q_3$ and whiskers to the extremes.
- **Outlier** — A data point beyond $1.5$ times the IQR from the quartiles.
- **Scatter diagram** — A graph of data points $(x,y)$ on a coordinate plane that shows the relationship between two variables.
- **Positive correlation** — As $x$ increases, $y$ also increases.
- **Negative correlation** — As $x$ increases, $y$ decreases.
- **Line of best fit** — A line $y=mx+c$ that follows the pattern of a scatter diagram, with almost equal numbers of points on either side.
- **Correlation coefficient** — The number $r$, from $-1$ to $1$, that measures the strength and direction of a linear relationship.
- **Measures of dispersion** — Techniques or formulas that measure how the values of data are scattered around their central value.
- **Range** — The difference between the largest and smallest values of the data.
- **Variance** — The mean of the squared deviations from the mean, $S^2=\dfrac{\sum f(x_i-\bar x)^2}{\sum f}$.
- **Standard deviation** — The positive square root of the variance, $S$.
- **Coefficient of variation** — $\dfrac{\text{SD}}{\text{Mean}}\times100$, used to compare the consistency of data sets.
- **Probability** — A number between $0$ and $1$ that measures the likelihood of an event occurring.
- **Sample space** — The set of all possible outcomes of an experiment.
- **Event** — A set of one or more outcomes of an experiment.
- **Independent events** — Events where the result of one does not affect the other.
- **Dependent events** — Events where the result of one changes the probability of the other.
- **Mutually exclusive events** — Events that cannot occur at the same time.
- **Conditional probability** — The probability of an event given that another event has occurred, $P(A\mid B)$.
- **Possibility diagram** — A graphical representation of all possible outcomes, with one dot for each outcome.
- **Tree diagram** — A diagram of a sequence of events with a root node, branches and leaf nodes.
- **Venn diagram** — A picture of sets and their relationships by overlapping or separate circles.

## Exercise 12.1p. 253–254

Cumulative frequency tables, cumulative frequency polygons and ogives, and reading quartiles, deciles and percentiles from them. For $n$ values, $Q_1$, $Q_2$, $Q_3$ are read at heights $\tfrac n4$, $\tfrac n2$, $\tfrac{3n}4$; the $k^{\text{th}}$ percentile at $\tfrac{k}{100}n$.

### Q1

Construct cumulative frequency column for the following frequency table and give answers. Class interval: 1 – 10, 11 – 20, 21 – 30, 31 – 40, 41 – 50, 51 – 60; Frequency: 3, 4, 7, 9, 5, 2. (i) What is the total number of items in the data? (ii) In which class interval does the 8th item of the data lie? (iii) What is the number of items having worth less than 21? (iv) Which group contains the highest number of items? (v) What is the lower boundary of the last class?

**Solution**

1. Add the frequencies one class at a time. Each cumulative frequency is the frequency of the class plus the cumulative frequency of the class before it. $3,\ 3+4=7,\ 7+7=14,\ 14+9=23,\ 23+5=28,\ 28+2=30$
2. Write the upper class boundary against each class (the classes are $1$–$10$, $11$–$20$, ..., so the boundaries lie half a unit from the limits).

| Class interval | Frequency | Upper class boundary | Cumulative frequency |
| --- | --- | --- | --- |
| 1 – 10 | 3 | less than 10.5 | 3 |
| 11 – 20 | 4 | less than 20.5 | 7 |
| 21 – 30 | 7 | less than 30.5 | 14 |
| 31 – 40 | 9 | less than 40.5 | 23 |
| 41 – 50 | 5 | less than 50.5 | 28 |
| 51 – 60 | 2 | less than 60.5 | 30 |

**(i) What is the total number of items in the data?**

1. The last cumulative frequency is the total of all the frequencies. $\sum f=30$

30

**(ii) In which class interval does the $8^{\text{th}}$ item of the data lie?**

1. The first class holds items 1 to 3 and the first two classes hold items 1 to 7 (cumulative frequency 7). $3<8,\quad 7<8$
2. The first three classes hold items 1 to 14, and $7<8\le14$, so the $8^{\text{th}}$ item is in the third class.

21 – 30

**(iii) What is the number of items having worth less than $21$?**

1. The class $11$–$20$ has upper boundary $20.5$. Items worth less than $21$ are those in the first two classes, so read the cumulative frequency of the second class. $3+4=7$

7

**(iv) Which group contains the highest number of items?**

1. Look for the largest frequency. $\max f=9$

31 – 40

**(v) What is the lower boundary of the last class?**

1. The last class is $51$–$60$. Its lower limit is $51$ and the class before it ends at $50$, so the boundary lies half way between $50$ and $51$. $\dfrac{50+51}{2}=50.5$

50.5

**Book answer.** (i) 30 (ii) 21 – 30 (iii) 7 (iv) 31 – 40 (v) 50.5

### Q2

The mass gained by a newly born baby is given below. Age in months: 1, 2, 3, 4, 5, 6; No. of kg gained: 4, 3, 2, 3, 2, 1. Draw a cumulative frequency polygon (not ogive) to represent the data. Also find from the graph, how much he/she weighed at the age of 4 and half months?

**Solution**

##### Cumulative frequency table

| Age in months | Upper class boundary | Kg gained | Cumulative frequency |
| --- | --- | --- | --- |
| 0 | 0.5 | 0 | 0 |
| 1 | 1.5 | 4 | 4 |
| 2 | 2.5 | 3 | 7 |
| 3 | 3.5 | 2 | 9 |
| 4 | 4.5 | 3 | 12 |
| 5 | 5.5 | 2 | 14 |
| 6 | 6.5 | 1 | 15 |

1. Each age is a class of width one month, so the age $1$ month means $0.5$ to $1.5$ months. Its upper class boundary is $1.5$. The first row (boundary $0.5$, cumulative frequency $0$) is the zero-frequency start of the polygon.
2. Plot each point (upper class boundary, cumulative frequency) and join the points by straight line segments (a polygon, not a smooth curve). $(0.5,0),(1.5,4),(2.5,7),(3.5,9),(4.5,12),(5.5,14),(6.5,15)$
3. To find the mass at $4\tfrac12$ months, go up from $4.5$ on the horizontal axis to the polygon, then across to the vertical axis. The point is $(4.5,12)$.

![Cumulative frequency polygon of the mass gained. Reading up from $4.5$ months and across gives $12$ kg.](../../images-shared/chart/e8bdae733c8c3b16.png)

*Cumulative frequency polygon of the mass gained. Reading up from $4.5$ months and across gives $12$ kg.*

12\,\mathrm{kg}

**Book answer.** 12 kg approx.

### Q3

The ages of refugees in Ghaza camp were recorded as below. Ages in years: 20 – 24, 25 – 29, 30 – 34, 35 – 39, 40 – 44, 45 – 49; No. of refugees: 5, 16, 12, 10, 8, 4. Draw an ogive (not polygon) to represent the data and find a) First quartile b) 7th decile c) 60th percentile.

**Solution**

##### Cumulative frequency table

1. The class limits $20$–$24$, $25$–$29$, ... leave a gap of one unit, so the class boundaries are $19.5$, $24.5$, $29.5$, ... . The upper boundaries are used for the ogive.

| Age (years) | No. of refugees | Upper class boundary | Cumulative frequency |
| --- | --- | --- | --- |
| Before the first class | 0 | 19.5 | 0 |
| 20 – 24 | 5 | 24.5 | 5 |
| 25 – 29 | 16 | 29.5 | 21 |
| 30 – 34 | 12 | 34.5 | 33 |
| 35 – 39 | 10 | 39.5 | 43 |
| 40 – 44 | 8 | 44.5 | 51 |
| 45 – 49 | 4 | 49.5 | 55 |

1. Plot (upper class boundary, cumulative frequency) and join the points by a smooth curve, starting at $(19.5,0)$.

![Ogive of the ages. The dashed lines read off $Q_1$ (at height $13.75$), $D_7$ (at $38.5$) and $P_{60}$ (at $33$).](../../images-shared/chart/45622d1cbc22ef2e.png)

*Ogive of the ages. The dashed lines read off $Q_1$ (at height $13.75$), $D_7$ (at $38.5$) and $P_{60}$ (at $33$).*

##### Reading the ogive

**(a) First quartile.**

1. The total frequency is $n=55$. The first quartile $Q_1$ is the $\dfrac n4$-th value. $\dfrac{n}{4}=\dfrac{55}{4}=13.75$
2. Mark $13.75$ on the vertical axis, draw a line parallel to the horizontal axis to meet the ogive, then drop a perpendicular to the horizontal axis. It meets the axis at about $27$ years. $Q_1\approx27$

Q_1\approx27\ \text{years}

**(b) $7^{\text{th}}$ decile.**

1. $D_7$ has $\dfrac{7}{10}$ of the data below it. $\dfrac{7}{10}\times55=38.5$
2. Mark $38.5$ on the vertical axis and follow the same procedure. The perpendicular meets the horizontal axis at about $37$. $D_7\approx37$

D_7\approx37\ \text{years}

**(c) $60^{\text{th}}$ percentile.**

1. $P_{60}$ has $60\%$ of the data below it. $\dfrac{60}{100}\times55=33$
2. The point of the ogive at height $33$ is the corner $(34.5,33)$ of the table, so the reading is exactly $34.5$. $P_{60}=34.5$

P_{60}=34.5\ \text{years}

**Book answer.** a. 26.5 approx, b. 37 approx, c. 34.5 approx (the key also prints 33, which is the cumulative frequency of the class 30 – 34)

**Note.** Readings from a hand-drawn ogive are estimates: $Q_1$ comes out between $26.5$ and $27.3$ depending on the curve, so $26.5$ in the key and $27$ here agree within reading error. Interpolating along the polygon gives $27.2$.

### Q4

Scores of a Hifz e Quran test were grouped into the following frequency distribution. Scores: 41 – 50, 51 – 60, 61 – 70, 71 – 80, 81 – 90, 91 – 100; f: 3, 17, 20, 30, 18, 2. Draw a cumulative frequency table and cumulative frequency curve (ogive) and tell: a) How many boys appeared in the test? b) What is median score? c) How many boys scored under median? d) How many boys fell in first decile? e) How many boys fell in 30th percentile? f) If excellence award is to be given to boys falling in 100th percentile, how many boys got excellence award?

**Solution**

##### Cumulative frequency table and ogive

| Scores | f | Upper class boundary | Cumulative frequency |
| --- | --- | --- | --- |
| Before the first class | 0 | 40.5 | 0 |
| 41 – 50 | 3 | 50.5 | 3 |
| 51 – 60 | 17 | 60.5 | 20 |
| 61 – 70 | 20 | 70.5 | 40 |
| 71 – 80 | 30 | 80.5 | 70 |
| 81 – 90 | 18 | 90.5 | 88 |
| 91 – 100 | 2 | 100.5 | 90 |

1. Plot (upper class boundary, cumulative frequency) and join the points by a smooth curve.

![Ogive of the Hifz-e-Quran scores. The median is read at height $45$.](../../images-shared/chart/2b060a281b985445.png)

*Ogive of the Hifz-e-Quran scores. The median is read at height $45$.*

**a) How many boys appeared in the test?**

1. The last cumulative frequency is the total. $\sum f=3+17+20+30+18+2=90$

90

**b) What is the median score?**

1. The median is the $\dfrac n2$-th value. $\dfrac{90}{2}=45$
2. Mark $45$ on the vertical axis, go across to the ogive and down to the horizontal axis. The reading is about $72$. Check: the point lies between $(70.5,40)$ and $(80.5,70)$, and $70.5+\dfrac{5}{30}\times10\approx72.2$. $\text{median}\approx72$

\approx72

**c) How many boys scored under the median?**

1. Half of the data lies below the median. $\dfrac{90}{2}=45$

45

**d) How many boys fell in the first decile?**

1. The first decile $D_1$ is the value with $\dfrac1{10}$ of the data below it, so the first decile contains $10\%$ of the boys. $\dfrac{10}{100}\times90=9$

9

**e) How many boys fell in the $30^{\text{th}}$ percentile?**

1. The $30^{\text{th}}$ percentile has $30\%$ of the data at or below it. $\dfrac{30}{100}\times90=27$

27

**f) If an excellence award is to be given to boys falling in the $100^{\text{th}}$ percentile, how many boys got the excellence award?**

1. The $100^{\text{th}}$ percentile is the highest value, the top of the data. Only the boy with the highest score reaches it.

1

**Book answer.** a. 90, b. 72.5, c. 45, d. 9, e. 27, f. 1

**Note.** The key's $72.5$ and the $72$ given here are both readings of the same ogive; the straight-line interpolation gives $72.2$.

### Q5

The masses measured to the nearest kg of 50 cubs are shown below. Mass (kg): 60 – 64, 65 – 69, 70 – 74, 75 – 79, 80 – 84, 85 – 89; f: 2, 6, 12, 14, 10, 6. (i) Construct a cumulative frequency table (ii) Construct a cumulative frequency polygon and estimate number of cubs above 77 kg. (iii) Construct a cumulative frequency curve and estimate number of cubs above 77 kg. (iv) Compare the results of (ii) & (iii)

**Solution**

**(i) Construct a cumulative frequency table.**

1. The classes $60$–$64$, $65$–$69$, ... have boundaries $59.5$, $64.5$, ... . Add the frequencies down the column. $2,\ 2+6=8,\ 8+12=20,\ 20+14=34,\ 34+10=44,\ 44+6=50$

| Mass (kg) | f | Upper class boundary | Cumulative frequency |
| --- | --- | --- | --- |
| Before the first class | 0 | 59.5 | 0 |
| 60 – 64 | 2 | 64.5 | 2 |
| 65 – 69 | 6 | 69.5 | 8 |
| 70 – 74 | 12 | 74.5 | 20 |
| 75 – 79 | 14 | 79.5 | 34 |
| 80 – 84 | 10 | 84.5 | 44 |
| 85 – 89 | 6 | 89.5 | 50 |

**(ii) Construct a cumulative frequency polygon and estimate the number of cubs above $77$ kg.**

1. Plot (upper class boundary, cumulative frequency) and join by straight segments, starting at $(59.5,0)$.
2. The value $77$ lies between $74.5$ and $79.5$. Reading up from $77$ to the polygon, the cumulative frequency is found on the segment from $(74.5,20)$ to $(79.5,34)$. $20+\dfrac{77-74.5}{79.5-74.5}\times(34-20)=20+0.5\times14=27$
3. So $27$ cubs have mass at most $77$ kg. The others are above $77$ kg. $50-27=23$

![Cumulative frequency polygon. At $77$ kg the height is $27$.](../../images-shared/chart/9498b1ba6ed1441c.png)

*Cumulative frequency polygon. At $77$ kg the height is $27$.*

23\ \text{cubs}

**(iii) Construct a cumulative frequency curve and estimate the number of cubs above $77$ kg.**

1. Draw a smooth curve through the same points.
2. Reading the curve at $77$ kg gives a cumulative frequency of about $27$.
3. Cubs above $77$ kg: $50-27=23$

![Cumulative frequency curve (ogive). At $77$ kg the height is about $27$.](../../images-shared/chart/4b747c75aefe4184.png)

*Cumulative frequency curve (ogive). At $77$ kg the height is about $27$.*

\approx23\ \text{cubs}

**(iv) Compare the results of (ii) and (iii).**

1. Both methods estimate the same quantity. The polygon joins the points by straight lines, which assumes the cubs are spread evenly inside each class, so it gives $23$. The curve follows the smooth shape of the data and gives about $23$.
2. The two results are very close, and neither is exact: the table does not say where inside the class $75$–$79$ the masses lie.

**Book answer.** Do yourself (no printed answer)

### Q6

Study the adjoining curve showing heights (m) of 100 buildings in a megacity carefully and find: a) Number of buildings with heights less than 50 m. b) % age of buildings higher than 40 m. c) Ratio of the number of buildings less than 50m and more than 50m. d) No. of Buildings falling in first quartile. e) Maximum height of buildings falling under 8th decile. f) Maximum height of buildings not falling under 30th percentile.

**Solution**

1. The curve is an ogive of $100$ buildings, so the vertical axis reads the number of buildings (also the percentage). Each answer is read as: choose the value on one axis, go to the curve, then across or down to the other axis.

![The curve of the question, redrawn from the values read off it, with the reading lines for 25 and 80 buildings.](../../images-shared/chart/a7a6e51fabd95de2.png)

*The curve of the question, redrawn from the values read off it, with the reading lines for 25 and 80 buildings.*

**a) Number of buildings with heights less than $50$ m.**

1. Go up from $50$ on the horizontal axis to the curve, then across to the vertical axis. The reading is about $75$ to $78$.

\approx75

**b) Percentage of buildings higher than $40$ m.**

1. From $40$ m the curve reads about $46$ (roughly $45$ to $55$ buildings are lower than $40$ m).
2. Buildings of height $40$ m or more: $100-46=54$
3. There are $100$ buildings, so the number is already the percentage. $54\%$

\approx54\%

**c) Ratio of the number of buildings less than $50$ m and more than $50$ m.**

1. Below $50$ m: about $75$. Above $50$ m: $100-75=25$.
2. Ratio $75:25=3:1$

3:1

**d) Number of buildings falling in the first quartile.**

1. The first quartile group is the lowest quarter of the $100$ buildings. $\dfrac{100}{4}=25$

25

**e) Maximum height of buildings falling under the $8^{\text{th}}$ decile.**

1. The $8^{\text{th}}$ decile corresponds to $\dfrac{8}{10}\times100=80$ buildings. Go across from $80$ on the vertical axis to the curve and down: about $55$ m.

\approx55\ \text{m}

**f) Maximum height of buildings not falling under the $30^{\text{th}}$ percentile.**

1. The $30^{\text{th}}$ percentile corresponds to $30$ buildings. The buildings not falling under it are the other $70$, the taller ones.
2. The tallest of them is the tallest building of all, where the curve reaches $100$: about $80$ m (the curve ends at about $77$ m).

\approx80\ \text{m}

**Book answer.** a. 75 app, b. 45% app, c. 3 : 1 app, d. 25, e. 55 m app, f. 80 m app

**Note.** The key gives $45\%$ for (b). The curve at $40$ m reads about $46$ buildings below it, so about $54\%$ are higher; $45\%$ looks like the digits swapped. All the other answers agree with the key within reading error.

### Q7

Mr. Rashid wants to analyze the salaries of his employees. The first quartile (Q1) is of Rs.50,000 a second quartile (Q2) of Rs.70,000, a third quartile (Q3) of Rs.90,000 and maximum and minimum salaries are of Rs.25,000 & Rs.150,000 respectively. Find range and inter quartile range of the data.

**Solution**

1. The question lists the maximum and minimum in the wrong order: the maximum salary is Rs. $150{,}000$ and the minimum is Rs. $25{,}000$.
2. Range is the largest value minus the smallest value. $\text{Range}=150000-25000=125000$
3. The inter quartile range is $Q_3-Q_1$. $\text{IQR}=90000-50000=40000$

\text{Range}=\text{Rs. }125{,}000,\quad \text{IQR}=\text{Rs. }40{,}000

**Book answer.** Range = Rs. 125,000 and IQR = Rs. 40,000

**Note.** The question says maximum and minimum are Rs. 25,000 and Rs. 150,000 'respectively', which reverses them. Taking the larger value as the maximum gives the key's answer.

### Q8

Khadeeja scored 85 on a test, and the teacher reported that her score was in the 75th percentile. What does this information indicate about status of Khadeeja in her class?

**Solution**

1. The $75^{\text{th}}$ percentile is the value with $75\%$ of the scores below it (it is also the third quartile $Q_3$).
2. So her score of $85$ is higher than the scores of $75\%$ of the students, and only $25\%$ of the students scored higher than her.

\text{She scored above 75\% of her class (about 25\% scored higher).}

**Book answer.** She performed above 75% of her class

### Q9

Uzair wants to price his house based on the prices of similar houses in the area. The prices have a Q1 of Rs. 20,000,000, Q2 of Rs. 25,000,000, Q3 of Rs. 30,000,000, and a maximum price of Rs. 35,000,000. What is the possible price of the house if it is in the third quartile? Also find IQR of the data.

**Solution**

1. The quartiles divide the prices into four equal groups. The third quartile group lies between the median $Q_2$ and the upper quartile $Q_3$ (the third quarter of the data). $Q_2=25{,}000{,}000,\quad Q_3=30{,}000{,}000$
2. So the price lies between Rs. $25{,}000{,}000$ and Rs. $30{,}000{,}000$.
3. The inter quartile range is $\text{IQR}=Q_3-Q_1=30{,}000{,}000-20{,}000{,}000=10{,}000{,}000$

\text{Between Rs. }25{,}000{,}000\text{ and Rs. }30{,}000{,}000;\quad \text{IQR}=\text{Rs. }10{,}000{,}000

**Book answer.** Between Rs. 25,000,000 and Rs. 30,000,000

### Q10

The adjoining cumulative frequency curve shows the number of faulty items in a shipment of 100 items produced by Khani's Collection. Estimate i. The median ii. Lower quartile iii. Upper quartile iv. IQR v. 7th decile vi. 30th percentile

**Solution**

1. The vertical axis is the cumulative frequency out of $100$ items, so a percentile or quartile is read at the same number on the vertical axis. Each value is found by going across from the height to the curve, then down to the horizontal axis.

![The curve of the question redrawn from the values read off it, with the reading lines for $P_{30}$, $Q_1$, the median, $D_7$ and $Q_3$.](../../images-shared/chart/ab8bbfa84419f939.png)

*The curve of the question redrawn from the values read off it, with the reading lines for $P_{30}$, $Q_1$, the median, $D_7$ and $Q_3$.*

**i. The median**

1. The shipment has $100$ items, so the median is the value at height $\dfrac{100}{2}=50$. Across from $50$ to the curve and down gives about $31$.

\approx31

**ii. Lower quartile**

1. $\dfrac{100}{4}=25$. Across from $25$ to the curve and down gives about $24$.

Q_1\approx24

**iii. Upper quartile**

1. $\dfrac{3\times100}{4}=75$. Across from $75$ to the curve and down gives about $41$.

Q_3\approx41

**iv. IQR**

1. Subtract the two quartiles. $\text{IQR}=Q_3-Q_1\approx41-24=17$

\approx17

**v. $7^{\text{th}}$ decile**

1. $\dfrac{7}{10}\times100=70$. Across from $70$ and down gives about $39$.

D_7\approx39

**vi. $30^{\text{th}}$ percentile**

1. $\dfrac{30}{100}\times100=30$. Across from $30$ and down gives about $25$.

P_{30}\approx25

**Book answer.** i. 38 app, ii. 30 app, iii. 50 app, iv. 20 app, v. 48 app, vi. 32 app

**Note.** Reading the printed curve with its axis marks gives the values above, which are all lower than the key's by $6$ to $9$ except the IQR (about $17$ against $20$). A hand reading of this curve is only good to about $\pm3$; the key's readings seem to have been taken from a differently scaled copy of the graph. The method is the point: height $25$, $50$, $75$, $70$, $30$, then across and down.

## Exercise 12.2p. 260–261

Box and whisker plots, scatter diagrams, lines of best fit and correlation. The box runs from $Q_1$ to $Q_3$ (length $\text{IQR}=Q_3-Q_1$) with the median inside; the whiskers reach the minimum and maximum. A scatter diagram is read for its direction (positive, negative or none) and strength.

### Q1

A mechanical engineer wants to analyze the relationship between the mass of a car and its fuel efficiency. Show the data by box and whisker plots. Variables: Mass (kg): Min/Max 1100, Q1 1200, median 1500, Q3 1700, Min/Max 2000; Fuel efficiency (Km/l): Min/Max 24, Q1 20, median 14, Q3 12, Min/Max 10. a. Find IQR b. What is type of correlation? c. What conclusion can be drawn from this?

**Solution**

##### Box and whisker plots

1. A box and whisker plot needs five numbers in increasing order: minimum, $Q_1$, median, $Q_3$, maximum. The mass row is already in that order.
2. In the fuel efficiency row the table lists the values from the larger end (24, 20, 14, 12, 10), so in increasing order they are $10$, $12$, $14$, $20$, $24$ km/l: minimum $10$, $Q_1=12$, median $14$, $Q_3=20$, maximum $24$.
3. Draw a scale, a box from $Q_1$ to $Q_3$, a line across the box at the median, and whiskers from the box to the minimum and maximum.


![Box and whisker plot of the mass of cars from 1100 to 2000 kilograms with Q1 1200, median 1500, Q3 1700.](images/unit-12-basic-statistics-fig14.svg)

*Mass of cars: the box runs from 1200 to 1700 kg and the highlighted line is the median 1500 kg.*

  

![Box and whisker plot of fuel efficiency from 10 to 24 kilometres per litre with Q1 12, median 14, Q3 20.](images/unit-12-basic-statistics-fig15.svg)

*Fuel efficiency: the box runs from 12 to 20 km/l and the highlighted line is the median 14 km/l.*


**a. Find IQR**

1. $\text{IQR}=Q_3-Q_1$ for each variable.
2. Mass: $1700-1200=500\ \text{kg}$
3. Fuel efficiency (the larger quartile minus the smaller): $20-12=8\ \text{km/l}$

\text{IQR}_{\text{mass}}=500\ \text{kg},\ \text{IQR}_{\text{fuel}}=8\ \text{km/l}

**b. What is type of correlation?**

1. Along the table, as the mass of the car rises ($1100\to2000$ kg) the fuel efficiency falls ($24\to10$ km/l). The two plots move in opposite directions, so the correlation is negative.

\text{negative}

**c. What conclusion can be drawn from this?**

1. A negative correlation between mass and fuel efficiency means heavier cars cover fewer kilometres on a litre of fuel, so lighter cars are more fuel efficient.

\text{Lighter cars are more fuel efficient.}

**Book answer.** IQR1 = 500, IQR2 = 8; negative; lighter vehicles are more fuel efficient

### Q2

Adjoining box & whisker plot shows wages for part time and full-time employees (Hourly rate for Full and Part-time employees, plots F and P). a) What is the amount of median wages paid to full time employees? b) What are minimum and maximum wages paid to part time employees? c) What is IQR for the dataset of fulltime employees? d) What is IQR for the dataset of part time employees? e) What type of correlation is observed in both datasets?

**Solution**

1. In a box and whisker plot the box runs from $Q_1$ to $Q_3$ with the median line inside it, and the whiskers reach the minimum and the maximum. $\text{IQR}=Q_3-Q_1$ is the length of the box. Read each quantity from the horizontal scale.

**a) What is the amount of median wages paid to full time employees?**

1. Find the line inside the box of the plot marked F and read its position on the scale. Following the book's answer, the median hourly rate of the full time employees is Rs. $500$.

\text{Rs. }500

**b) What are minimum and maximum wages paid to part time employees?**

1. In the plot marked P, the left end of the left whisker is the minimum and the right end of the right whisker is the maximum. Following the book's answer these are Rs. $0$ and Rs. $700$.

\text{Rs. }0\ \text{and Rs. }700

**c) What is IQR for the dataset of fulltime employees?**

1. The IQR is the length of the box, $Q_3-Q_1$. For F the book's answer is $\text{IQR}=\text{Rs. }400$

\text{Rs. }400

**d) What is IQR for the dataset of part time employees?**

1. The box of P gives $\text{IQR}=Q_3-Q_1=\text{Rs. }300$

\text{Rs. }300

**e) What type of correlation is observed in both datasets?**

1. Both boxes and whiskers lie in the same region of the scale, and their positions move in the same direction, so the correlation is positive.

\text{positive}

**Book answer.** a. Rs. 500, b. 0 & 700, c. Rs. 400, d. Rs. 300, e. positive

**Note.** The printed figure is blurred and its scale is misprinted (the mark after $900$ reads $100$ instead of $1000$, and the whisker ends do not sit on the numbers). Read literally, the part time plot runs from about $200$ to $1000$ with a box about $360$ wide, and the full time box is about $330$ wide with no median line drawn. These do not agree with the key, so the answers above are the key's values.

### Q3

Maryam wants to investigate the relationship between the amount of rainfall and the number of flowers blooming in her garden. Draw the scatter diagram. Rain (inch): 2, 4, 6, 8, 10; No. of flowers: 10, 22, 55, 70, 80. a. Draw a line of best fit. b. Comment on type of correlation

**Solution**

##### Scatter diagram

1. Take rain on the horizontal axis and the number of flowers on the vertical axis. Plot the five points and mark each with a cross. $(2,10),(4,22),(6,55),(8,70),(10,80)$

##### (a) Line of best fit

1. A line of best fit passes through the middle of the points with about as many points on each side. It passes through the point of the two means. $\bar x=\dfrac{2+4+6+8+10}{5}=6,\quad \bar y=\dfrac{10+22+55+70+80}{5}=47.4$
2. Using the points of the data, the line that fits best has gradient $9.4$ (flowers per inch of rain), found from $\dfrac{\sum(x-\bar x)(y-\bar y)}{\sum(x-\bar x)^2}=\dfrac{376}{40}$. Then $c=\bar y-m\bar x$. $y=9.4x-9$
3. Draw this line through $(2,9.8)$ and $(10,85)$ on the scatter diagram.

![Scatter diagram of flowers against rain with the line of best fit passing through the mean point $(6,\,47.4)$.](../../images-shared/chart/8824d6a9c19da102.png)

*Scatter diagram of flowers against rain with the line of best fit passing through the mean point $(6,\,47.4)$.*

##### (b) Type of correlation

1. The points rise from left to right, close to the line: as rain increases the number of flowers increases. The correlation is strong and positive. The correlation coefficient is $r=\dfrac{376}{\sqrt{40\times3675.2}}\approx0.98$.

\text{Strong positive correlation; line }y=9.4x-9

**Book answer.** Positive correlation indicates increase in number of flowers with increased rain quantity.

### Q4

Given scatter diagram is showing relation between practice time and marks obtained in math's test. a. Find type of correlation. b. Draw line of best fit.

**Solution**

1. (a) Read the pattern of the points. As the time spent on practice increases from about $1$ to $7$, the marks increase from about $26$ to over $100$. The points rise from left to right and lie close to a straight line: a strong positive correlation. More practice goes with higher marks.
2. (b) Draw a straight line through the middle of the points so that about the same number of points lie on each side. The mean point of the plotted points is about $(4.3,\,67)$; the line through it with gradient about $11$ marks per unit of time is $y\approx11.3x+18$

![The scatter diagram of the question (points read from the figure) with a line of best fit.](../../images-shared/chart/88aa537f8ceb54ca.png)

*The scatter diagram of the question (points read from the figure) with a line of best fit.*

\text{Positive correlation}

**Book answer.** a. Positive correlation indicates higher score with more practice time. b. draw yourself

**Note.** The scatter diagram in the book has no printed table, so the points are read from the figure; the line depends on that reading and is only an estimate.

### Q5

Draw the scatter diagram for the data showing the relationship between amount of pollution (measured in Air Quality Index (AQI)) and number of sick days reported by a locality. AQI (Pollution Level): 20, 40, 60, 80, 100, 120, 10, 30, 50, 70; No. of Sick Days: 5, 18, 25, 40, 60, 80, 3, 15, 20, 27. Find correlation and what does this suggest?

**Solution**

##### Scatter diagram

1. Plot AQI on the horizontal axis and the number of sick days on the vertical axis. $(20,5),(40,18),\ \ldots,(70,27)$

![Scatter diagram of sick days against AQI, with the line of best fit.](../../images-shared/chart/3d445ba88d2e70e6.png)

*Scatter diagram of sick days against AQI, with the line of best fit.*

##### Correlation coefficient

1. Find the means. $\bar x=\dfrac{580}{10}=58,\quad \bar y=\dfrac{293}{10}=29.3$
2. Make a table of the deviations from the means, their products and their squares.

| AQI x | Sick days y | x-\bar x | y-\bar y | (x-\bar x)(y-\bar y) | (x-\bar x)^2 | (y-\bar y)^2 |
| --- | --- | --- | --- | --- | --- | --- |
| 20 | 5 | -38 | -24.3 | 923.4 | 1444 | 590.49 |
| 40 | 18 | -18 | -11.3 | 203.4 | 324 | 127.69 |
| 60 | 25 | 2 | -4.3 | -8.6 | 4 | 18.49 |
| 80 | 40 | 22 | 10.7 | 235.4 | 484 | 114.49 |
| 100 | 60 | 42 | 30.7 | 1289.4 | 1764 | 942.49 |
| 120 | 80 | 62 | 50.7 | 3143.4 | 3844 | 2570.49 |
| 10 | 3 | -48 | -26.3 | 1262.4 | 2304 | 691.69 |
| 30 | 15 | -28 | -14.3 | 400.4 | 784 | 204.49 |
| 50 | 20 | -8 | -9.3 | 74.4 | 64 | 86.49 |
| 70 | 27 | 12 | -2.3 | -27.6 | 144 | 5.29 |
|  |  |  |  | 7496 | 11160 | 5352.10 |

1. Apply the formula for the correlation coefficient. $r=\dfrac{\sum(x-\bar x)(y-\bar y)}{\sqrt{\sum(x-\bar x)^2\times\sum(y-\bar y)^2}}=\dfrac{7496}{\sqrt{11160\times5352.1}}$
2. Evaluate. $r\approx0.97$
3. $r$ is close to $+1$, so there is a strong positive correlation: when the pollution level (AQI) is higher, more sick days are reported. The suggestion is that greater pollution goes with more sickness (a link in the data, which by itself does not prove the cause).

r\approx0.97\ \text{(strong positive correlation)}

**Book answer.** Do yourself (no printed answer)

### Q6

A teacher wants to analyze the test scores of her students. Draw box and whisker plot to show a median score of 75, a first quartile of 60, and a third quartile of 85. Find: a. What percentage of students scored above 85? b. IQR

**Solution**

1. The question gives the median $75$, $Q_1=60$ and $Q_3=85$ but not the smallest and largest scores. To complete the picture the whiskers are drawn to $40$ and $100$; these two ends are chosen only for the drawing and do not affect the answers.
2. Draw the box from $60$ to $85$, a line across it at $75$, and the whiskers.


![Box and whisker plot with Q1 60, median 75 and Q3 85.](images/unit-12-basic-statistics-fig16.svg)

*Box and whisker plot: the box runs from Q_1=60 to Q_3=85 and the highlighted line is the median 75 .*


1. (a) $Q_3=85$ is the value with $75\%$ of the scores below it, so $25\%$ of the students scored above $85$.
2. (b) The inter quartile range is $\text{IQR}=Q_3-Q_1=85-60=25$

25\%,\ \text{IQR}=25

**Book answer.** No printed answer

## Exercise 12.3p. 265–266

Range, variance, standard deviation and coefficient of variation of grouped data. Use class marks $x$, then $S^2=\dfrac{\sum fx^2}{\sum f}-\left(\dfrac{\sum fx}{\sum f}\right)^2$, $S=\sqrt{S^2}$ and $\text{C.V.}=\dfrac{S}{\bar x}\times100$.

### Q1

What is dispersion? Write names and formulae of 3 measures of dispersion.

**Solution**

##### Dispersion

1. The scattering (spread) of the values of a data around its average (central value) is called dispersion. Averages alone cannot compare data sets that have the same mean but different spreads, so the spread is measured too. The techniques or formulas used to measure it are the **measures of dispersion**.

##### Three measures of dispersion

| Measure | Meaning | Formula |
| --- | --- | --- |
| Range | difference between the largest and smallest values | $R=x_m-x_o$, where $x_m$ is the maximum and $x_o$ the minimum value |
| Variance | mean of the squared deviations from the mean | $S^2=\dfrac{\sum f(x-\bar x)^2}{\sum f}$ or $S^2=\dfrac{\sum fx^2}{\sum f}-\left(\dfrac{\sum fx}{\sum f}\right)^2$ |
| Standard deviation | positive square root of the variance | $S=\sqrt{\dfrac{\sum f(x-\bar x)^2}{\sum f}}$ or $S=\sqrt{\dfrac{\sum fx^2}{\sum f}-\left(\dfrac{\sum fx}{\sum f}\right)^2}$ |

**Book answer.** Measure of spread of data; Range, Variance, Standard deviation

### Q2

The energy consumption for a month is given below for Rabee's home. Units consumed: 101-200, 201-300, 301-400, 401-500, 501-600, 601-700; No. of months: 2, 1, 3, 1, 3, 2. Find Range and variance of the energy consumption.

**Solution**

##### Range

1. The range is the largest value minus the smallest value. The largest limit is $700$ and the smallest limit is $101$. $R=x_m-x_o=700-101=599$

##### Variance

1. Find the class marks $x$ (the mid-point of each class), then $fx$ and $fx^2$.

| Class | Class mark x | f | fx | fx^2 |
| --- | --- | --- | --- | --- |
| 101 – 200 | 150.5 | 2 | 301 | 45300.5 |
| 201 – 300 | 250.5 | 1 | 250.5 | 62750.25 |
| 301 – 400 | 350.5 | 3 | 1051.5 | 368550.75 |
| 401 – 500 | 450.5 | 1 | 450.5 | 202950.25 |
| 501 – 600 | 550.5 | 3 | 1651.5 | 909150.75 |
| 601 – 700 | 650.5 | 2 | 1301 | 846300.5 |
| Total |  | 12 | 5006 | 2435003 |

1. From the totals, $\sum f=12$, $\sum fx=5{,}006$, $\sum fx^2=2{,}435{,}003$.
2. The mean is $\bar x=\dfrac{\sum fx}{\sum f}=\dfrac{5{,}006}{12}=417.17$
3. Use the direct formula for the variance. $S^2=\dfrac{\sum fx^2}{\sum f}-\left(\dfrac{\sum fx}{\sum f}\right)^2=\dfrac{2{,}435{,}003}{12}-(417.17)^2$
4. Evaluate. $S^2=202{,}916.92-174{,}028.03=28{,}888.9$

R=599,\quad S^2\approx28{,}889

**Book answer.** range = 599, Variance = 28886 app

**Note.** The key prints $28886$; the exact value is $28888.9$ (the key's value comes from rounding the mean).

### Q3

Maria wants to analyze the water supply in her area, given in the data as shown: Water supply (gallons): 501-700, 701-900, 901-1100, 1101-1300; No. of hours: 4, 5, 2, 1. Find i. mean supply of water in the area. ii. Variance of the supply of water. iii. SD of the supply of water. iv. CV of the supply of water.

**Solution**

1. Find the class marks, then $fx$ and $fx^2$.

| Class | Class mark x | f | fx | fx^2 |
| --- | --- | --- | --- | --- |
| 501 – 700 | 600.5 | 4 | 2402 | 1442401 |
| 701 – 900 | 800.5 | 5 | 4002.5 | 3204001.25 |
| 901 – 1100 | 1000.5 | 2 | 2001 | 2002000.5 |
| 1101 – 1300 | 1200.5 | 1 | 1200.5 | 1441200.25 |
| Total |  | 12 | 9606 | 8089603 |

1. $\sum f=12$, $\sum fx=9{,}606$, $\sum fx^2=8{,}089{,}603$.
2. **(i) Mean supply.** $\bar x=\dfrac{\sum fx}{\sum f}=\dfrac{9{,}606}{12}=800.5\ \text{gallons}$
3. **(ii) Variance.** Use $S^2=\dfrac{\sum fx^2}{\sum f}-\bar x^2$. $S^2=\dfrac{8{,}089{,}603}{12}-(800.5)^2=674{,}133.58-640{,}800.25=33{,}333.3$
4. **(iii) Standard deviation.** Take the positive square root. $S=\sqrt{33{,}333.3}=182.57$
5. **(iv) Coefficient of variation.** $\text{C.V.}=\dfrac{S}{\bar x}\times100=\dfrac{182.57}{800.5}\times100=22.81\%$

\bar x=800.5,\ S^2\approx33{,}333.3,\ S\approx182.57,\ \text{C.V.}\approx22.81\%

**Book answer.** i. 758.8 ii. 19097 iii. 138.19 iv. 18.2

**Note.** The key does not agree. Checking by substitution: the class marks are $600.5$, $800.5$, $1000.5$, $1200.5$ with frequencies $4$, $5$, $2$, $1$, so $\sum fx=9606$ and the mean is $800.5$, not $758.8$. The key's values (mean $758.8$, SD $138.19$, C.V. $18.2$) cannot be obtained from the data as printed, so the working above follows the printed data.

### Q4

An organization wants to analyze salaries, grouped by department as shown below: Elementary 40,000 - 60,000, 10 employees; Secondary 60,000 - 80,000, 12 employees; Higher secondary 80,000 - 100,000, 8 employees. Find the range, variance and standard deviation of the salaries across all departments. Also calculate CV of the data.

**Solution**

##### Range

1. Smallest salary limit $40{,}000$ and largest $100{,}000$ over all departments. $R=100000-40000=60000$

##### Variance, standard deviation and C.V.

1. Take each salary range as a class and find its class mark $x$, then $fx$ and $fx^2$.

| Department | Salary range (Rs.) | Class mark x | f | fx | fx^2 |
| --- | --- | --- | --- | --- | --- |
| Elementary | 40,000 – 60,000 | 50000 | 10 | 500000 | 25000000000 |
| Secondary | 60,000 – 80,000 | 70000 | 12 | 840000 | 58800000000 |
| Higher secondary | 80,000 – 100,000 | 90000 | 8 | 720000 | 64800000000 |
| Total |  |  | 30 | 2060000 | 148600000000 |

1. The mean salary is $\bar x=\dfrac{2060000}{30}=68666.67$
2. Variance by the direct formula. $S^2=\dfrac{\sum fx^2}{\sum f}-\bar x^2=\dfrac{148600000000}{30}-(68666.67)^2=4953333333.3-4715111111.1=238{,}222{,}222$
3. Standard deviation. $S=\sqrt{238{,}222{,}222}\approx15{,}434.4$
4. Coefficient of variation. $\text{C.V.}=\dfrac{S}{\bar x}\times100=\dfrac{15{,}434.4}{68666.67}\times100\approx22.48\%$

R=60000,\ S^2\approx238{,}222{,}222,\ S\approx15{,}434.4,\ \text{C.V.}\approx22.48\%

**Book answer.** range = Rs. 60,000, Variance = 246437000 app, SD = 15698.3, CV = 22861.5

**Note.** The key's variance $246{,}437{,}000$ equals $238{,}222{,}222\times\dfrac{30}{29}$, which is the variance with $\sum f-1$ in the denominator. The book defines the variance of grouped data with $\sum f$ (see the formula and the worked example, $S^2=135.9$), so the answer here divides by $\sum f=30$. The key's C.V. $22861.5$ is also misprinted: $15698.3\div68666.7\times100$ is $22.86$, not $22861.5$.

### Q5

A teacher wants to analyze the scores of students in different sections of class 10 as shown: 10 Mauve, 70 - 80, 15 students; 10 teal, 60 - 70, 12 students; 10 hazel, 50 - 60, 10 students. Find the variance and standard deviation of the grades of all sections.

**Solution**

1. Treat each section's range as a class and find the class marks, $fx$ and $fx^2$.

| Class | Scores range | Class mark x | f | fx | fx^2 |
| --- | --- | --- | --- | --- | --- |
| 10 Mauve | 70 – 80 | 75 | 15 | 1125 | 84375 |
| 10 teal | 60 – 70 | 65 | 12 | 780 | 50700 |
| 10 hazel | 50 – 60 | 55 | 10 | 550 | 30250 |
| Total |  |  | 37 | 2455 | 165325 |

1. Mean score. $\bar x=\dfrac{2455}{37}=66.351$
2. Variance by the direct formula. $S^2=\dfrac{165325}{37}-(66.351)^2=4468.24-4402.50=65.74$
3. Standard deviation. $S=\sqrt{65.74}\approx8.11$

S^2\approx65.74,\quad S\approx8.11

**Book answer.** mean = 66.35, Variance = 67.57, SD = 8.22

**Note.** The mean $66.35$ agrees with the key. The key's variance $67.57$ equals $65.74\times\dfrac{37}{36}$, the variance with $\sum f-1$ in the denominator, and its SD $8.22$ follows from that. With the book's formula (divide by $\sum f$) the answers are $65.74$ and $8.11$.

### Q6

Mutahhir wants to analyze the purchases made by customers, grouped by age as shown: kids, Rs. 0 - 500, 20 customers; juniors, 500 - 1000, 30 customers; seniors, 1000 - 2000, 25 customers. Find the range, variance and standard deviation of the purchases across all age groups.

**Solution**

##### Range

1. Largest limit $2000$, smallest limit $0$. $R=2000-0=2000$

##### Variance and standard deviation

| Age group | Purchase (Rs.) | Class mark x | f | fx | fx^2 |
| --- | --- | --- | --- | --- | --- |
| kids | 0 – 500 | 250 | 20 | 5000 | 1250000 |
| juniors | 500 – 1000 | 750 | 30 | 22500 | 16875000 |
| seniors | 1000 – 2000 | 1500 | 25 | 37500 | 56250000 |
| Total |  |  | 75 | 65000 | 74375000 |

1. Mean. $\bar x=\dfrac{65000}{75}=866.67$
2. Variance. $S^2=\dfrac{74375000}{75}-(866.67)^2=991666.67-751111.11=240{,}555.6$
3. Standard deviation. $S=\sqrt{240{,}555.6}\approx490.5$

R=2000,\ S^2\approx240{,}555.6,\ S\approx490.5

**Book answer.** range = 2,000, Variance = 243806 app, SD = 493.8

**Note.** The key's $243806$ is the variance with $\sum f-1=74$ in the denominator ($240555.6\times\dfrac{75}{74}$). Dividing by $\sum f=75$, as the book's formula does, gives $240555.6$ and $S=490.5$.

### Q7

Namra wants to analyze blood pressure of patients in OT & OPD grouped by age as shown. BP: 100-110, 110-120, 120-130, 130-140, 140-150, 150-160. Patients in OT: 3, 8, 6, 7, 4, 2. Patients in OPD: 9, 1, 5, 7, 6, 2. Find the Range, Mean, variance and standard deviation of the blood pressure of both datasets. Also find CV and comment on results.

**Solution**

##### Range (both groups)

1. Largest limit $160$, smallest limit $100$ in both tables. $R=160-100=60$

##### Patients in OT

| Class | Class mark x | f | fx | fx^2 |
| --- | --- | --- | --- | --- |
| 100 – 110 | 105 | 3 | 315 | 33075 |
| 110 – 120 | 115 | 8 | 920 | 105800 |
| 120 – 130 | 125 | 6 | 750 | 93750 |
| 130 – 140 | 135 | 7 | 945 | 127575 |
| 140 – 150 | 145 | 4 | 580 | 84100 |
| 150 – 160 | 155 | 2 | 310 | 48050 |
| Total |  | 30 | 3820 | 492350 |

1. Mean. $\bar x=\dfrac{3{,}820}{30}=127.33$
2. Variance. $S^2=\dfrac{492{,}350}{30}-(127.33)^2=16{,}411.67-16{,}213.78=197.9$
3. Standard deviation. $S=\sqrt{197.9}=14.07$
4. Coefficient of variation. $\text{C.V.}=\dfrac{14.07}{127.33}\times100=11.05\%$

##### Patients in OPD

| Class | Class mark x | f | fx | fx^2 |
| --- | --- | --- | --- | --- |
| 100 – 110 | 105 | 9 | 945 | 99225 |
| 110 – 120 | 115 | 1 | 115 | 13225 |
| 120 – 130 | 125 | 5 | 625 | 78125 |
| 130 – 140 | 135 | 7 | 945 | 127575 |
| 140 – 150 | 145 | 6 | 870 | 126150 |
| 150 – 160 | 155 | 2 | 310 | 48050 |
| Total |  | 30 | 3810 | 492350 |

1. Mean. $\bar x=\dfrac{3{,}810}{30}=127.00$
2. Variance. $S^2=\dfrac{492{,}350}{30}-(127.00)^2=16{,}411.67-16{,}129.00=282.7$
3. Standard deviation. $S=\sqrt{282.7}=16.81$
4. Coefficient of variation. $\text{C.V.}=\dfrac{16.81}{127.00}\times100=13.24\%$

##### Comment

1. The means are almost the same ($127.33$ and $127.00$) but the OPD patients have the larger standard deviation and the larger C.V. ($13.24\%$ against $11.05\%$), so the blood pressure of the patients in OPD varies more. The blood pressure of the OT patients is more consistent.

\begin{aligned}\text{OT: }&R=60,\ \bar x=127.33,\ S^2\approx197.9,\ S\approx14.07,\ \text{C.V.}\approx11.05\%\\ \text{OPD: }&R=60,\ \bar x=127,\ S^2\approx282.7,\ S\approx16.81,\ \text{C.V.}\approx13.24\%\end{aligned}

**Book answer.** OT: range = 60, mean = 127.3, Variance = 204.7 app, SD = 14.31, CV = 11.24; OPD: range = 60, mean = 127, Variance = 292.4 app, SD = 17.1, CV = 13.46. OPD patients BP data have more variation.

**Note.** The ranges, the means and the comment agree with the key. The key's variances ($204.7$ and $292.4$) are the book's values multiplied by $\dfrac{30}{29}$ (dividing by $\sum f-1$); dividing by $\sum f=30$, as the book's formula does, gives $197.9$ and $282.7$, and the SD and C.V. follow.

### Q8

Khola wants to forecast the temperature for the next week for Jhelum and Indiana. She has the history of a week for both of the cities as given. Jhelum, Temperature (F): 96-100, 101-105, 106-110, 111-115; No. of days: 2, 3, 1, 1. Indiana, Temperature (F): 51-60, 61-70, 71-80, 81-90; No. of days: 3, 1, 2, 1. Help her to find: i. Mean of both data sets. ii. Variance of both datasets. Also comment on the possible predictions for next week temperature for both cities.

**Solution**

##### Jhelum

| Class | Class mark x | f | fx | fx^2 |
| --- | --- | --- | --- | --- |
| 96 – 100 | 98 | 2 | 196 | 19208 |
| 101 – 105 | 103 | 3 | 309 | 31827 |
| 106 – 110 | 108 | 1 | 108 | 11664 |
| 111 – 115 | 113 | 1 | 113 | 12769 |
| Total |  | 7 | 726 | 75468 |

1. Mean. $\bar x=\dfrac{726}{7}=103.71$
2. Variance. $S^2=\dfrac{75{,}468}{7}-(103.71)^2=10{,}781.14-10{,}756.65=24.49$

##### Indiana

| Class | Class mark x | f | fx | fx^2 |
| --- | --- | --- | --- | --- |
| 51 – 60 | 55.5 | 3 | 166.5 | 9240.75 |
| 61 – 70 | 65.5 | 1 | 65.5 | 4290.25 |
| 71 – 80 | 75.5 | 2 | 151 | 11400.5 |
| 81 – 90 | 85.5 | 1 | 85.5 | 7310.25 |
| Total |  | 7 | 468.5 | 32241.75 |

1. Mean. $\bar x=\dfrac{468.5}{7}=66.93$
2. Variance. $S^2=\dfrac{32{,}241.75}{7}-(66.93)^2=4605.96-4479.43=126.53$

##### Comment on the forecast

1. Jhelum: the mean is about $103.7\,^\circ$F and the variance is small ($24.5$, standard deviation about $4.9\,^\circ$F), so the temperatures stay close to the average and the temperature of next week can be predicted fairly well at about $104\,^\circ$F.
2. Indiana: the mean is about $66.9\,^\circ$F but the variance is large ($126.5$, standard deviation about $11.2\,^\circ$F), so the temperatures are widely spread and it is harder to predict the exact temperature. The forecast of about $67\,^\circ$F is much less certain.

\text{Jhelum: }\bar x\approx103.71,\ S^2\approx24.49;\quad \text{Indiana: }\bar x\approx66.93,\ S^2\approx126.53

**Book answer.** Mean: 103, 66.9; Variance: 33.3, 147.6. Next week average temp seems to be 103 F app in Jhelum and 147.6 F app in Indiana.

**Note.** Indiana's mean $66.9$ agrees with the key, and its variance $147.6$ is $126.53\times\dfrac{7}{6}$ (dividing by $\sum f-1$). For Jhelum, the class marks $98$, $103$, $108$, $113$ with frequencies $2$, $3$, $1$, $1$ give mean $103.71$ and variance $24.49$ ($28.57$ with $\sum f-1$); the key's $103$ and $33.3$ cannot be obtained from the printed data. The key's forecast '$147.6$ F' for Indiana is clearly the variance mistaken for a temperature; the forecast should be about $67\,^\circ$F.

## Exercise 12.4p. 274–275

Probability of combined events using possibility diagrams, tree diagrams and Venn diagrams, and the addition and multiplication rules. Mutually exclusive: $P(A\text{ or }B)=P(A)+P(B)$. Independent: $P(A\text{ and }B)=P(A)\times P(B)$.

### Q1

Musaab picked a card randomly from a box containing cards bearing numbers 1, 2 and 3. He then replaced and picked another after well shuffling. He found product of two numbers he got in 2 trials. Draw the possibility diagram of this experiment and find probability of getting an even product.

**Solution**

1. The card is replaced, so both picks are from $\{1,2,3\}$. An outcome is an ordered pair (first pick, second pick), and each pair can happen with equal chance.
2. Draw a possibility diagram: first pick on the horizontal axis, second pick on the vertical axis, one dot for each outcome. There are $3\times3$ dots. $n(S)=9$
3. Write the product beside each dot. The even products are $2,2,4,6,6$ (the ringed dots): the outcomes $(1,2)$, $(2,1)$, $(2,2)$, $(2,3)$, $(3,2)$. A product is even if at least one of the numbers is $2$. $n(E)=5$
4. Divide the favourable outcomes by all the outcomes. $P(\text{even product})=\dfrac{n(E)}{n(S)}=\dfrac59$


![Possibility diagram of two picks from cards 1, 2, 3 with the product shown at each of nine dots; five dots with even product are ringed.](images/unit-12-basic-statistics-fig17.svg)

*Possibility diagram: the ringed dots are the five outcomes with an even product.*


**Product of the two numbers for each of the nine outcomes.**

| Second pick \ First pick | 1 | 2 | 3 |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 3 |
| 2 | 2 | 4 | 6 |
| 3 | 3 | 6 | 9 |

\dfrac59

**Book answer.** P(Even) = 5/9

### Q2

Ashas flipped a coin thrice. Draw tree diagram to find the probability of getting three Tails?

**Solution**

1. Each toss has two outcomes, $H$ or $T$, so each toss splits every branch into two. Draw the tree for three tosses.
2. Reading along each path from the root gives the $2\times2\times2=8$ outcomes: HHH, HHT, HTH, HTT, THH, THT, TTH, TTT. All are equally likely. $n(S)=8$
3. Only one path gives three tails (the highlighted path TTT). $n(E)=1$
4. Probability. $P(TTT)=\dfrac{1}{8}$
5. Check with the multiplication rule for independent events: each toss gives a tail with probability $\dfrac12$. $P(TTT)=\dfrac12\times\dfrac12\times\dfrac12=\dfrac18$


![Tree diagram of three coin tosses with eight outcomes, the path TTT highlighted.](images/unit-12-basic-statistics-fig18.svg)

*Tree diagram of three tosses of a coin: the highlighted path is the only one with three tails.*


\dfrac18

**Book answer.** Tree diagram (8 outcomes); no printed value

### Q3

A survey of 100 students shows that 40 like pizza, 45 like burgers. Draw venn diagram and find probability of students like either pizza or burgers, assuming none like both?

**Solution**

1. Nobody likes both, so the circles for pizza and burgers do not overlap (they are disjoint sets). Write the number in each region: $40$ like pizza, $45$ like burgers.
2. The two circles together hold the students who like pizza or burgers. $40+45=85$
3. The remaining students lie outside both circles. $100-85=15$
4. Probability of liking either pizza or burgers. $P(\text{pizza or burgers})=\dfrac{40+45}{100}=\dfrac{85}{100}=0.85$
5. This is the addition rule for mutually exclusive events: $P(A\text{ or }B)=P(A)+P(B)$. $0.40+0.45=0.85$


![Venn diagram with two separate circles, pizza 40 and burgers 45, and 15 outside in a universal set of 100.](images/unit-12-basic-statistics-fig19.svg)

*Venn diagram: the circles do not overlap, and 15 students are outside both.*


0.85

**Book answer.** 0.85

### Q4

What is the probability of a patient testing positive for a disease with either Test A or Test B, given that the probability of testing positive with Test A is 0.3 and the probability of testing positive with Test B is 0.4, and the tests are independent?

**Solution**

1. Let $A$ be 'positive with Test A' and $B$ be 'positive with Test B'. Both can happen together, so $A$ and $B$ are not mutually exclusive. $P(A)=0.3$, $P(B)=0.4$.
2. The tests are independent, so the multiplication rule gives the chance of both being positive. $P(A\text{ and }B)=0.3\times0.4=0.12$
3. 'Either A or B' counts the patients positive on at least one test. Adding $P(A)$ and $P(B)$ counts the patients positive on both tests twice, so subtract that once. $P(A\text{ or }B)=0.3+0.4-0.12=0.58$
4. Check by the complement: the chance of negative on both tests is $0.7\times0.6=0.42$, and $1-0.42=0.58$.

0.58

**Book answer.** 0.7

**Note.** The key's $0.7$ comes from only adding $0.3+0.4$, which is the addition rule for mutually exclusive events. Independent tests can both be positive, so that sum counts the overlap twice and the correct value is $0.58$. If an examiner follows the key, the addition-only answer is $0.7$.

### Q5

What is the probability of getting either Job A or Job B, given that the probability of getting Job A is 0.5 and the probability of getting Job B is 0.4 and the offers are independent?

**Solution**

1. Both offers can be received, so the events are not mutually exclusive. $P(A)=0.5$, $P(B)=0.4$.
2. Independent offers: multiply to find both. $P(A\text{ and }B)=0.5\times0.4=0.2$
3. Subtract the overlap from the sum. $P(A\text{ or }B)=0.5+0.4-0.2=0.7$
4. Check by the complement: no offer at all has probability $0.5\times0.6=0.3$, and $1-0.3=0.7$.

0.7

**Book answer.** 0.9

**Note.** The key's $0.9$ is the plain sum $0.5+0.4$, which ignores the chance of getting both jobs. For independent offers the correct value is $0.7$ (the same reasoning as question 4).

### Q6

What is the probability of taking either Volvo bus or Bedford bus to work, given that the probability of taking Volvo bus is 1/2 and the probability of taking Bedford bus is 1/3, and the buses are to be chosen independently?

**Solution**

1. A person takes one bus to work, so taking the Volvo bus and taking the Bedford bus cannot both happen on the same journey: they are mutually exclusive. $P(V)=\dfrac12$, $P(B)=\dfrac13$.
2. Use the addition rule for mutually exclusive events. $P(V\text{ or }B)=P(V)+P(B)=\dfrac12+\dfrac13=\dfrac{3+2}{6}=\dfrac56$

\dfrac56

**Book answer.** 5/6

**Note.** The words 'chosen independently' are loose. If both buses could be taken, independence would give $\dfrac12+\dfrac13-\dfrac16=\dfrac23$. The key's $\dfrac56$ treats the two choices as exclusive, which is the natural reading for one journey.

### Q7

What is the probability of either Team Sudaisee or Team Huzaifee winning the championship, given that the probability of Team Sudaisee winning is 12/27 and the probability of Huzaifee team winning is 13/27, and the teams play independently?

**Solution**

1. Only one team can win the championship, so the two events are mutually exclusive. $P(S)=\dfrac{12}{27}$, $P(H)=\dfrac{13}{27}$.
2. Addition rule. $P(S\text{ or }H)=\dfrac{12}{27}+\dfrac{13}{27}=\dfrac{25}{27}$

\dfrac{25}{27}

**Book answer.** 25/27

### Q8

HJ produces party abayaas. In the products, probability of colour damage is 0.1 and the probability of bad stitching is 0.2. Find the probability of a product having either colour damage or bad stitching.

**Solution**

1. A product can have both faults, so the events are not mutually exclusive. Let $C$ be colour damage and $B$ bad stitching: $P(C)=0.1$, $P(B)=0.2$. The faults are taken as independent.
2. Both faults together. $P(C\text{ and }B)=0.1\times0.2=0.02$
3. Either fault. $P(C\text{ or }B)=0.1+0.2-0.02=0.28$
4. Check by the complement: no fault has probability $0.9\times0.8=0.72$, and $1-0.72=0.28$.

0.28

**Book answer.** 0.28

### Q9

Fakeha is tested for a disease with Test A and Test B and the probability of testing positive with A is 0.9 and the probability of testing positive with B is 0.7. Find the probability of Fakehaa for testing positive with both Test A and Test B, when the tests are independent?

**Solution**

1. The tests are independent, so use the multiplication rule $P(A\text{ and }B)=P(A)\times P(B)$. $P(A\text{ and }B)=0.9\times0.7=0.63$

0.63

**Book answer.** 0.63

### Q10

Cocobakes produces festive cakes. The quality control department performs 2 quality checks A and B on an item. Find the probability of a product passing both Quality Control Test A and Quality Control Test B, given that the probability of passing Test A is 0.9 and the probability of passing Test B is 0.8, and the tests are independent?

**Solution**

1. The tests are independent, so multiply. $P(\text{pass A and pass B})=0.9\times0.8=0.72$

0.72

**Book answer.** 0.72

## Miscellaneous Exercise 12p. 276–277

Mixed practice on the whole unit: the measures of distribution, box and whisker plots, dispersion (variance, SD, C.V.) and the rules of probability.

### Q1.i

Which of the following is not measure of dispersion?

- A. variance
- B. standard deviation
- C. range
- **D. arithematic mean** ← correct answer

**Why**

Variance, standard deviation and range all measure how far the values are scattered. The arithmetic mean is an average, a measure of central tendency, so it is the one that is not a measure of dispersion.

**Book answer.** (d)

### Q1.ii

What is median of the data 4, 3, 0, 2, 1?

- A. 0
- **B. 2** ← correct answer
- C. 3
- D. 4

**Why**

Arrange the data in order: $0,1,2,3,4$. There are $5$ values, so the median is the $\dfrac{5+1}{2}=3^{\text{rd}}$ value, which is $2$. (The unsorted middle value $0$ in the list as printed is the tempting wrong choice.)

**Book answer.** (b)

### Q1.iii

Which of the following is measure of dispersion?

- A. arithmetic mean
- **B. range** ← correct answer
- C. quartile
- D. median

**Why**

The range $x_m-x_o$ is a measure of dispersion. The mean and median are averages, and a quartile is a measure of position.

**Book answer.** (b)

### Q1.iv

Which of the following is used to compare the consistency of two data?

- A. arithmetic mean
- B. standard deviation
- **C. C.V.** ← correct answer
- D. G.M.

**Why**

The coefficient of variation $\dfrac{SD}{\text{Mean}}\times100$ compares the spread of data with different means or units; the data with the smaller C.V. is more consistent. The standard deviation alone does not account for the size of the mean.

**Book answer.** (c)

### Q1.v

What is sum of deviations taken from arithmetic mean?

- A. $\sum f$
- B. $\sum x$
- C. $n$
- **D. 0** ← correct answer

**Why**

The deviations above the mean and below it cancel exactly: $\sum(x-\bar x)=\sum x-n\bar x=0$.

**Book answer.** (d)

### Q1.vi

What is variance of five values 4, 4, 4, 4, 4?

- A. does not exist
- B. 4
- C. 5
- **D. 0** ← correct answer

**Why**

All the values equal the mean $4$, so every deviation is $0$ and the variance $\dfrac{\sum(x-\bar x)^2}{n}=0$.

**Book answer.** (d)

### Q1.vii

Which of the following divides the data into four equal parts?

- A. decile
- **B. quartile** ← correct answer
- C. percentile
- D. median

**Why**

Quartiles $Q_1,Q_2,Q_3$ divide the data into four equal parts.

**Book answer.** (b)

### Q1.viii

Which of the following divides the data into ten equal parts?

- **A. decile** ← correct answer
- B. quartile
- C. percentile
- D. median

**Why**

Deciles $D_1,\dots,D_9$ divide the data into $10$ equal parts of $10\%$ each.

**Book answer.** (a)

### Q1.ix

Which of the following divides the data into two equal parts?

- A. decile
- B. quartile
- C. percentile
- **D. median** ← correct answer

**Why**

The median is the middle value, with half of the data on each side.

**Book answer.** (d)

### Q1.x

Which of the following divides the data into hundred equal parts?

- A. decile
- B. quartile
- **C. percentile** ← correct answer
- D. median

**Why**

Percentiles divide the data into $100$ equal parts of $1\%$ each.

**Book answer.** (c)

### Q1.xi

line of best fit is given by the equation:

- A. $y=x^2$
- B. $y=mx+c$
- **C. $y=mx^2+c$** ← correct answer
- D. $x=y^2$

**Why**

A line of best fit is a straight line, $y=mx+c$, with slope $m$ and intercept $c$. The other options are parabolas.

**Book answer.** (c)

### Q1.xii

CV is given by the formula:

- A. $\dfrac{SD}{100}\times\text{mean}$
- B. $\dfrac{SD}{\text{range}}\times100$
- C. $\dfrac{\text{mean}}{SD}\times100$
- **D. $\dfrac{100}{\text{mean}}\times SD$** ← correct answer

**Why**

$\text{C.V.}=\dfrac{SD}{\text{Mean}}\times100=\dfrac{100}{\text{Mean}}\times SD$. Option (c) has the mean and the standard deviation the wrong way round.

**Book answer.** (d)

### Q1.xiii

Probability of drawing a king in one draw is -------- than probability of drawing 2 kings in 2 draws.

- **A. greater** ← correct answer
- B. smaller
- C. equal
- D. no relation

**Why**

$P(\text{one king})=\dfrac{4}{52}=\dfrac1{13}\approx0.077$. Two kings in two draws needs a second king as well, so it is smaller: $\dfrac{1}{13}\times\dfrac{3}{51}\approx0.0045$ without replacement, or $\dfrac1{169}\approx0.006$ with replacement. So the first is greater.

**Book answer.** (a)

### Q1.xiv

Probability of drawing 2 aces in 2 draws with replacement is -------- than probability of drawing 2 jacks in 2 draws without replacement.

- **A. greater** ← correct answer
- B. smaller
- C. equal
- D. no relation

**Why**

With replacement: $\dfrac{4}{52}\times\dfrac{4}{52}=\dfrac1{169}\approx0.0059$. Without replacement: $\dfrac{4}{52}\times\dfrac{3}{51}=\dfrac1{221}\approx0.0045$. The first is greater.

**Book answer.** (a)

### Q1.xv

Probability of rolling a standard cubical dice for an even number in 2 attempts is -------- than probability of rolling an odd numbers in 2 attempts.

- A. greater
- B. smaller
- **C. equal** ← correct answer
- D. no relation

**Why**

A die has $3$ even and $3$ odd faces, so $P(\text{even})=P(\text{odd})=\dfrac12$. Two even numbers in two rolls: $\dfrac12\times\dfrac12=\dfrac14$. Two odd numbers: also $\dfrac14$. They are equal.

**Book answer.** (c)

### Q2

For the following data, draw cumulative frequency polygon, then estimate 3 quartiles graphically. Also find variance and standard deviation of the data. x: 5, 10, 15, 20, 25, 30, 35, 40; f: 2, 4, 6, 8, 10, 7, 5, 3.

**Solution**

##### Cumulative frequency polygon

1. Add the frequencies to get the cumulative frequency at each value of $x$. A zero-frequency point $(0,0)$ is added at the start, as in the book's tables.

| x | f | Cumulative frequency |
| --- | --- | --- |
| 0 (start) | 0 | 0 |
| 5 | 2 | 2 |
| 10 | 4 | 6 |
| 15 | 6 | 12 |
| 20 | 8 | 20 |
| 25 | 10 | 30 |
| 30 | 7 | 37 |
| 35 | 5 | 42 |
| 40 | 3 | 45 |

1. Plot the points $(x,\text{cum. frequency})$ and join them by straight line segments.

![Cumulative frequency polygon. The dashed lines read off $Q_1$, $Q_2$ and $Q_3$ at heights $11.25$, $22.5$ and $33.75$.](../../images-shared/chart/d0f848752421d76d.png)

*Cumulative frequency polygon. The dashed lines read off $Q_1$, $Q_2$ and $Q_3$ at heights $11.25$, $22.5$ and $33.75$.*

##### Quartiles from the polygon

1. $n=\sum f=45$. $Q_1$ is read at $\dfrac n4=11.25$, $Q_2$ at $\dfrac n2=22.5$ and $Q_3$ at $\dfrac{3n}{4}=33.75$. Go across from each height to the polygon and down to the horizontal axis.
2. Each reading lies on a segment of the polygon. For $Q_1$, the segment from $(10,6)$ to $(15,12)$. $Q_1=10+\dfrac{11.25-6}{12-6}\times5\approx14.4$
3. For $Q_2$, the segment from $(20,20)$ to $(25,30)$. $Q_2=20+\dfrac{22.5-20}{30-20}\times5=21.25$
4. For $Q_3$, the segment from $(25,30)$ to $(30,37)$. $Q_3=25+\dfrac{33.75-30}{37-30}\times5\approx27.7$

##### Variance and standard deviation

| x | f | fx | fx^2 |
| --- | --- | --- | --- |
| 5 | 2 | 10 | 50 |
| 10 | 4 | 40 | 400 |
| 15 | 6 | 90 | 1350 |
| 20 | 8 | 160 | 3200 |
| 25 | 10 | 250 | 6250 |
| 30 | 7 | 210 | 6300 |
| 35 | 5 | 175 | 6125 |
| 40 | 3 | 120 | 4800 |
| Total | 45 | 1055 | 28475 |

1. Mean. $\bar x=\dfrac{\sum fx}{\sum f}=\dfrac{1055}{45}=23.44$
2. Variance by the direct formula. $S^2=\dfrac{\sum fx^2}{\sum f}-\left(\dfrac{\sum fx}{\sum f}\right)^2=\dfrac{28475}{45}-(23.44)^2=632.78-549.64=83.14$
3. Standard deviation. $S=\sqrt{83.14}=9.12$

Q_1\approx14.4,\ Q_2\approx21.3,\ Q_3\approx27.7;\quad S^2\approx83.14,\ S\approx9.12

**Book answer.** Draw the graph yourself, variance = 83.14, SD = 9.12

### Q3

Aatika wants to examine the relationship between the time of exercise of patients and their blood pressure. Show the data by box and whisker plots. Time (min): Min/Max 0, Q1 15, median 30, Q3 45, Min/Max 60; Blood Pressure: 140/90, 130/85, 120/80, 120/75, 115/70. a. Find IQR of both data sets b. What is type of correlation? b. What conclusion can be drawn from this?

**Solution**

##### Box and whisker plots

1. The time row is in increasing order: minimum $0$, $Q_1=15$, median $30$, $Q_3=45$, maximum $60$ minutes.
2. Blood pressure is written as upper/lower reading. The table lists it from the highest value (at $0$ minutes) to the lowest, so in increasing order the upper readings are minimum $115$, $Q_1=120$, median $120$, $Q_3=130$, maximum $140$, and the lower readings are minimum $70$, $Q_1=75$, median $80$, $Q_3=85$, maximum $90$. Draw one plot for each reading.


![Box and whisker plot of exercise time from 0 to 60 minutes.](images/unit-12-basic-statistics-fig20.svg)

*Time of exercise: the box runs from 15 to 45 minutes, the highlighted median is 30 .*

  

![Box and whisker plot of the upper blood pressure reading from 115 to 140.](images/unit-12-basic-statistics-fig21.svg)

*Upper blood pressure reading: the box runs from 120 to 130 and the median is 120 (it coincides with Q_1 ).*

  

![Box and whisker plot of the lower blood pressure reading from 70 to 90.](images/unit-12-basic-statistics-fig22.svg)

*Lower blood pressure reading: the box runs from 75 to 85 , the median is 80 .*


**a. Find IQR of both data sets**

1. Time of exercise. $\text{IQR}_1=Q_3-Q_1=45-15=30\ \text{min}$
2. Blood pressure: take the larger quartile minus the smaller, reading by reading. $\text{IQR}_2=\dfrac{130}{85}-\dfrac{120}{75}=\dfrac{10}{10}$

\text{IQR}_1=30\ \text{min},\ \text{IQR}_2=10/10

**b. What is type of correlation?**

1. As the time of exercise increases from $0$ to $60$ minutes the blood pressure decreases from $140/90$ to $115/70$. The plots move in opposite directions, so the correlation is negative.

\text{negative}

**c. What conclusion can be drawn from this?**

1. Negative correlation: more time spent exercising goes with lower blood pressure. Exercise helps to reduce the blood pressure (the plots show the link, they do not measure its strength).

\text{More exercise time is linked with lower blood pressure.}

**Book answer.** a. IQR1 = 30, IQR2 = 10/10; b. negative; c. more exercise time caused reduction in BP.

### Q4

A sports coach wants to analyze the timed performance of athletes in an event. Draw the box and whisker plot to show a median time of 20 seconds, Q1 of 10 seconds and Q3 of 30 seconds. Find what percentage of athletes could perform in first 10 seconds? Also find IQR?

**Solution**

1. The question gives the median $20$ s, $Q_1=10$ s and $Q_3=30$ s. It does not give the fastest and slowest times, so the whiskers are drawn to $0$ and $40$ only to complete the picture; they do not affect the answers.
2. $Q_1=10$ s is the time with $25\%$ of the athletes below it. So $25\%$ of the athletes performed within the first $10$ seconds.
3. Inter quartile range. $\text{IQR}=Q_3-Q_1=30-10=20\ \text{s}$


![Box and whisker plot with Q1 10, median 20 and Q3 30 seconds.](images/unit-12-basic-statistics-fig23.svg)

*Box and whisker plot: the box runs from 10 to 30 seconds and the highlighted median is 20 s.*


25\%,\ \text{IQR}=20\ \text{s}

**Book answer.** 25%, IQR = 20

### Q5

Given box and whisker plots show the marks of 4 boys of mauve section and 4 boys of hazel section in math test. a) Find Median scores of both sections b) Find IQR of scores of both sections

**Solution**

1. Read the plots against the scale. The median is the line inside each box, the box runs from $Q_1$ to $Q_3$ and the whiskers end at the smallest and largest marks.
2. **Hazel:** the box runs from about $59$ to $68$ and the median line is at about $64$. The whiskers end at about $47$ and $85$.
3. **Mauve:** the box runs from $64$ to $80$ and the median line is at $70$. The whiskers end at about $45$ and $90$.
4. The IQR is the length of the box, $Q_3-Q_1$. $\text{Hazel: }68.5-59\approx10,\qquad \text{Mauve: }80-64=16$
5. Mauve has the higher median and the wider box, so its marks are higher and more spread out than Hazel's. Hazel is more concentrated.


![Two box and whisker plots of marks, Hazel from about 47 to 85 and Mauve from about 45 to 90.](images/unit-12-basic-statistics-fig24.svg)

*The two plots redrawn from the book's figure: Hazel box about 59 to 68 with median about 64 ; Mauve box 64 to 80 with median 70 .*


**a) Find Median scores of both sections**

1. Hazel median (line inside the Hazel box). $\approx64$
2. Mauve median. $=70$

\text{Hazel}\approx64,\ \text{Mauve}\approx70

**b) Find IQR of scores of both sections**

1. Hazel. $\text{IQR}=Q_3-Q_1\approx68.5-59\approx10$
2. Mauve. $\text{IQR}=80-64=16$

\text{Hazel}\approx10,\ \text{Mauve}=16

**Book answer.** Hazel: M = 65 app, IQR = 84-48 = 36; Mauve: M = 68 app, IQR = 86-45 = 41

**Note.** The medians agree with the key within reading error ($64$ and $70$ against $65$ and $68$). The key's IQRs are not $Q_3-Q_1$: $84-48$ and $86-45$ are the distances between the two ends of the whiskers (the range of the data), not the length of the box. The inter quartile range is the length of the box, about $10$ for Hazel and $16$ for Mauve.

### Q6

Bareera and Hadiya draw cookie packs, Hadiya after Bareera from a bag of 2 choco cookies and 3 lemon cookies. Find the probability of drawing both lemon cookies

**Solution**

1. There are $2+3=5$ cookies in the bag: $2$ choco and $3$ lemon. Bareera draws first and Hadiya draws second, without putting the first cookie back, so the draws are dependent.
2. The first cookie is lemon. $P(L_1)=\dfrac35$
3. Given that the first is lemon, $2$ lemon cookies are left among $4$ cookies. $P(L_2\mid L_1)=\dfrac24=\dfrac12$
4. Multiplication rule for dependent events, $P(A\text{ and }B)=P(A)\times P(B\mid A)$. $P(\text{both lemon})=\dfrac35\times\dfrac12=\dfrac{3}{10}$

\dfrac{3}{10}

**Book answer.** 3/10

### Q7

A company has two machines, A & B, which produce 60% & 40% of the total products, respectively. Machine A produces 20% defective products & Machine B produces 15% defective products. What is the probability that a randomly selected product is defective?

**Solution**

1. A product is defective if it comes from machine $A$ and is defective, or comes from machine $B$ and is defective. These two cases cannot happen together, so their probabilities are added.
2. Machine $A$ makes $60\%$ of the products and $20\%$ of them are defective. $P(A\text{ and defective})=0.6\times0.2=0.12$
3. Machine $B$ makes $40\%$ of the products and $15\%$ of them are defective. $P(B\text{ and defective})=0.4\times0.15=0.06$
4. Add. $P(\text{defective})=0.12+0.06=0.18$

0.18

**Book answer.** 0.18

## FBISE 2026 questions

Questions from the FBISE SSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### FBISE SSC-II 2026 Annual I, Set B, MCQ 11 · 1 mark

Two coins are tossed simultaneously. What is the probability of getting two heads?

- A. $\dfrac{2}{4}$
- B. $\dfrac{3}{4}$
- **C. $\dfrac{1}{4}$** ← correct answer
- D. $\dfrac{4}{4}$

**Why**

Two coins give $2\times2=4$ equally likely outcomes: HH, HT, TH, TT. Only HH gives two heads, so $P=\dfrac14$.

Option A, $\dfrac24$, would count two outcomes, and options B and D count three and four, which are not the number of outcomes with two heads.

### FBISE SSC-II 2026 Annual I, Set B, MCQ 12 · 1 mark

A scatter diagram showing points close to a straight line rising from left to right indicates:

- A. No correlation
- B. Negative correlation
- **C. Positive correlation** ← correct answer
- D. Curved relation

**Why**

When the points of a scatter diagram lie close to a straight line that rises from left to right, $y$ increases as $x$ increases. This is **positive correlation**.

Negative correlation would need the points to fall from left to right, and no correlation would need the points to be scattered with no pattern.

### FBISE SSC-II 2026 Annual I, Set B, Q.2 (viii) · 4 marks

Two balls are drawn one by one with replacement from a bag containing 3 red and 2 blue balls. Find the probability that both balls are red.

**Solution**

The ball is put back after the first draw, so the two draws are **independent** and the bag is the same each time: $3$ red and $2$ blue, $5$ balls.

1. Probability that the first ball is red. $P(R_1)=\dfrac35$
2. The ball is replaced, so the second draw has the same chances. $P(R_2)=\dfrac35$
3. Independent events: multiply. $P(\text{both red})=\dfrac35\times\dfrac35=\dfrac9{25}$

As a decimal this is $0.36$, or $36\%$.

\dfrac{9}{25}

### FBISE SSC-II 2026 Annual I, Set B, Q.4 OR · 8 marks

The following table shows distribution of weights (in kg) of students: Make their cumulative frequency table, and draw a cumulative frequency curve (ogive). CI: 40-45, 45-50, 50-55, 55-60, 60-65 f: 4, 7, 10, 6, 3

**Solution**

There are $5$ classes of weights, and $4+7+10+6+3=30$ students in all.

#### Cumulative frequency table

The classes are continuous, so the class limits are already the class boundaries. Each cumulative frequency is the previous one plus the frequency of the class. A first row of frequency $0$ gives the starting point of the ogive.

| Class interval | Frequency f | Upper class boundary | Cumulative frequency |
| --- | --- | --- | --- |
| below 40 | 0 | 0 | 0 |
| 40–45 | 4 | less than 45 | 4 |
| 45–50 | 7 | less than 50 | 4 + 7 = 11 |
| 50–55 | 10 | less than 55 | 11 + 10 = 21 |
| 55–60 | 6 | less than 60 | 21 + 6 = 27 |
| 60–65 | 3 | less than 65 | 27 + 3 = 30 |

Check: the last cumulative frequency is $30$, which equals the sum of the frequencies, $4+7+10+6+3=30$.

#### Ogive

1. Take the upper class boundaries on the $x$-axis and the cumulative frequencies on the $y$-axis, with a suitable scale on each.
2. Plot the points (upper class boundary, cumulative frequency), starting with the point for the first lower boundary. $(40,0),\ (45,4),\ (50,11),\ (55,21),\ (60,27),\ (65,30)$
3. Join the points with a smooth free-hand curve. It rises from $0$ to $30$ and never goes down.

![Ogive (cumulative frequency curve). Each point is (upper class boundary, cumulative frequency) and the curve joins them smoothly.](../../images-shared/chart/1915147ed8f44f23.png)

*Ogive (cumulative frequency curve). Each point is (upper class boundary, cumulative frequency) and the curve joins them smoothly.*

\text{Cumulative frequencies: }4,\ 11,\ 21,\ 27,\ 30\text{; ogive through the points above}

### FBISE SSC-II 2026 Annual I, Set D, MCQ 11 · 1 mark

From a deck of cards, one card is drawn. What is the probability that it is a king?

- **A. $\dfrac{4}{52}$** ← correct answer
- B. $\dfrac{1}{52}$
- C. $\dfrac{2}{4}$
- D. $\dfrac{1}{4}$

**Why**

A deck has $52$ cards and $4$ of them are kings, so $P(\text{king})=\dfrac4{52}=\dfrac1{13}$.

Option D, $\dfrac14$, is the fraction of the deck that is one suit ($13$ cards), not the kings. Option B, $\dfrac1{52}$, is the chance of one named card, and option C, $\dfrac24$, is not $4$ kings out of $52$ cards.

### FBISE SSC-II 2026 Annual I, Set D, MCQ 12 · 1 mark

If most points in a scatter diagram are widely spread with no clear pattern, it shows:

- A. Strong positive correlation
- B. Strong negative correlation
- **C. No correlation** ← correct answer
- D. Perfect correlation

**Why**

When the points are widely spread and show no clear pattern, $y$ does not change in any steady way as $x$ changes. This is **no correlation**.

Strong positive or negative correlation needs the points to lie close to a rising or falling line, and perfect correlation needs all the points exactly on a line.

### FBISE SSC-II 2026 Annual I, Set D, Q.2 (viii) · 4 marks

Two cards are drawn successively without replacement from a deck of 52 cards. Find the probability that both are Kings.

**Solution**

The cards are not put back, so the draws are **dependent**: after one king is drawn only $3$ kings remain among $51$ cards.

1. First card a king: $4$ kings among $52$ cards. $P(K_1)=\dfrac4{52}$
2. Second card a king, given the first was a king: $3$ kings among $51$ cards. $P(K_2\mid K_1)=\dfrac3{51}$
3. Dependent events: multiply with the conditional probability. $P(\text{both kings})=\dfrac4{52}\times\dfrac3{51}=\dfrac{12}{2652}=\dfrac1{221}$

\dfrac1{221}

### FBISE SSC-II 2026 Annual I, Set D, Q.4 OR · 8 marks

The following frequency table represents number of books read by students: CI: 0-5, 5-10, 10-15, 15-20 f: 6, 9, 5, 2 (a) Construct cumulative frequency table. (b) Draw the ogive.

**Solution**

There are $4$ classes, and $6+9+5+2=22$ students in all. The question has two parts: (a) the cumulative frequency table and (b) the ogive.

#### Cumulative frequency table

The classes are continuous, so the class limits are already the class boundaries. Each cumulative frequency is the previous one plus the frequency of the class. A first row of frequency $0$ gives the starting point of the ogive.

| Class interval | Frequency f | Upper class boundary | Cumulative frequency |
| --- | --- | --- | --- |
| below 0 | 0 | 0 | 0 |
| 0–5 | 6 | less than 5 | 6 |
| 5–10 | 9 | less than 10 | 6 + 9 = 15 |
| 10–15 | 5 | less than 15 | 15 + 5 = 20 |
| 15–20 | 2 | less than 20 | 20 + 2 = 22 |

Check: the last cumulative frequency is $22$, which equals the sum of the frequencies, $6+9+5+2=22$.

#### Ogive

1. Take the upper class boundaries on the $x$-axis and the cumulative frequencies on the $y$-axis, with a suitable scale on each.
2. Plot the points (upper class boundary, cumulative frequency), starting with the point for the first lower boundary. $(0,0),\ (5,6),\ (10,15),\ (15,20),\ (20,22)$
3. Join the points with a smooth free-hand curve. It rises from $0$ to $22$ and never goes down.

![Ogive (cumulative frequency curve). Each point is (upper class boundary, cumulative frequency) and the curve joins them smoothly.](../../images-shared/chart/1b2da1172ef28988.png)

*Ogive (cumulative frequency curve). Each point is (upper class boundary, cumulative frequency) and the curve joins them smoothly.*

\text{Cumulative frequencies: }6,\ 15,\ 20,\ 22\text{; ogive through the points above}

### FBISE SSC-II 2026 Annual I, Set M, MCQ 1 · 1 mark

Two fair dice are thrown. What is the probability that the sum is 7?

- A. $\dfrac{3}{36}$
- B. $\dfrac{1}{36}$
- **C. $\dfrac{6}{36}$** ← correct answer
- D. $\dfrac{5}{36}$

**Why**

Two dice give $6\times6=36$ equally likely outcomes. The outcomes with sum $7$ are $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$, which are $6$ outcomes.

So $P(\text{sum }7)=\dfrac6{36}=\dfrac16$. Option A counts only three of the pairs, forgetting that $(1,6)$ and $(6,1)$ are different outcomes.

### FBISE SSC-II 2026 Annual I, Set M, MCQ 2 · 1 mark

In a scatter diagram, a downward sloping line of best fit shows:

- A. Positive correlation
- **B. Negative correlation** ← correct answer
- C. No correlation
- D. Perfect correlation

**Why**

A line of best fit that slopes downward means that $y$ decreases as $x$ increases. This is **negative correlation**.

Positive correlation has a line rising from left to right, and with no correlation the points show no steady rise or fall, so no sloping line fits them.

### FBISE SSC-II 2026 Annual I, Set M, Q.2 (iii) · 4 marks

From a bag containing 4 white and 6 black balls, two balls are drawn one after the other without replacement. Find the probability that both balls are black.

**Solution**

The balls are not replaced, so the draws are **dependent**. The bag holds $4+6=10$ balls, of which $6$ are black.

1. First ball black. $P(B_1)=\dfrac6{10}$
2. If the first ball was black, $5$ black balls remain among $9$ balls. $P(B_2\mid B_1)=\dfrac59$
3. Multiply. $P(\text{both black})=\dfrac6{10}\times\dfrac59=\dfrac{30}{90}=\dfrac13$

\dfrac13

### FBISE SSC-II 2026 Annual I, Set M, Q.5 OR · 8 marks

The following grouped data shows the daily wages (in Rs) of workers: Construct a cumulative frequency table and draw the ogive. CI: 200-250, 250-300, 300-350, 350-400 f: 5, 9, 7, 4

**Solution**

There are $4$ classes of daily wages, and $5+9+7+4=25$ workers in all.

#### Cumulative frequency table

The classes are continuous, so the class limits are already the class boundaries. Each cumulative frequency is the previous one plus the frequency of the class. A first row of frequency $0$ gives the starting point of the ogive.

| Class interval | Frequency f | Upper class boundary | Cumulative frequency |
| --- | --- | --- | --- |
| below 200 | 0 | 0 | 0 |
| 200–250 | 5 | less than 250 | 5 |
| 250–300 | 9 | less than 300 | 5 + 9 = 14 |
| 300–350 | 7 | less than 350 | 14 + 7 = 21 |
| 350–400 | 4 | less than 400 | 21 + 4 = 25 |

Check: the last cumulative frequency is $25$, which equals the sum of the frequencies, $5+9+7+4=25$.

#### Ogive

1. Take the upper class boundaries on the $x$-axis and the cumulative frequencies on the $y$-axis, with a suitable scale on each.
2. Plot the points (upper class boundary, cumulative frequency), starting with the point for the first lower boundary. $(200,0),\ (250,5),\ (300,14),\ (350,21),\ (400,25)$
3. Join the points with a smooth free-hand curve. It rises from $0$ to $25$ and never goes down.

![Ogive (cumulative frequency curve). Each point is (upper class boundary, cumulative frequency) and the curve joins them smoothly.](../../images-shared/chart/5aae77379d974e72.png)

*Ogive (cumulative frequency curve). Each point is (upper class boundary, cumulative frequency) and the curve joins them smoothly.*

\text{Cumulative frequencies: }5,\ 14,\ 21,\ 25\text{; ogive through the points above}

## Exam focus

1. Make a cumulative frequency table for grouped data (continuous classes) and draw the ogive. (long) The 8 mark OR question in all three 2026 sets: Q.4 OR in Set B (weights) and Set D (books read), Q.5 OR in Set M (daily wages). Book exercise 12.1 practises the same table and curve. Go to answer
2. Add a first row of frequency $0$, write the upper class boundaries and the running cumulative frequencies, and check that the last one equals the total. (short) This table is the first half of every ogive question (2026 Q.4 OR in Sets B and D, Q.5 OR in Set M) and carries most of the marks. Go to answer
3. Find the probability of two events in a row, with and without replacement. (short) Q.2 (viii) in Sets B and D (balls with replacement, kings without replacement) and Q.2 (iii) in Set M (black balls without replacement), 4 marks each. Check whether the second draw has the same total. Go to answer
4. Use a tree diagram to list the outcomes of repeated draws or flips and multiply along the branches. (problem) Helps with the 2026 two-draw questions and with exercise 12.4 question 2 (a coin flipped three times). Go to answer
5. Read a scatter diagram: name positive, negative or no correlation from the pattern of the points or the slope of the line of best fit. (mcq) One MCQ in each set of 2026: MCQ 12 in Sets B and D, MCQ 2 in Set M. Quick marks if the three cases are clear. Go to answer
6. Find the probability of a simple event: two coins, a card from a deck, the sum of two dice. (mcq) MCQ 11 in Sets B and D (two heads, a king) and MCQ 1 in Set M (sum $7$ with two dice). Count favourable outcomes over all outcomes. Go to answer
7. Read the quartiles, median and percentiles from an ogive, and find the inter quartile range. (problem) Not asked in 2026 beyond drawing the ogive, but it is the next step in exercise 12.1 and a likely part of a future ogive question. Go to answer
8. Calculate the range, variance, standard deviation and coefficient of variation for grouped data. (problem) No question on dispersion was asked in 2026; it is in the unit SLOs and in exercise 12.3, so keep it as a secondary topic. Go to answer

