# Computer Science, Class 12 — complete notes

Every unit of cs-12 from fbisefold.vercel.app, in one file.

# Computer Science, Class 12 — Computer systems

*Class 12 Computer Science, unit 1, book pages 7–39*


Part of **[Computer Science, Class 12](https://fbisefold.vercel.app/cs-12)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/cs-12/unit-1-computer-systems>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

This unit is about how people use computer systems and how to make those systems easy to use (usability), safe (security) and usable by everyone, including people with disabilities (accessibility). It introduces Human-Computer Interaction (HCI): its elements, the components of usability, common problems, methods of improvement, and the ethical, social, economic and environmental effects of technology. It ends with the trade-offs between usability and security and how to recommend cybersecurity measures by weighing efficiency, cost, privacy and ethics.

### Learning outcomes (4)

- Explain the usability, security and accessibility of devices and the systems they are integrated with.
- Explain human interaction with computer systems in terms of usability, common problems, methods for improvement, and ethical, social, economic and environmental implications.
- Identify and explain trade-offs between the usability and security of computing systems.
- Recommend cybersecurity measures by considering factors such as efficiency, cost, privacy and ethics.

## 1.1 Usability, security and accessibility: the big picture

Every day we use smartphones, websites, ATMs and smart devices. Whether we enjoy using them or give up in frustration depends on how they were designed. Three ideas decide the quality of any device or system: **usability**, **security** and **accessibility**.

- **Usability** — How easily, quickly and pleasantly users can use a device or system to reach their goals. Without it, even advanced technology becomes frustrating and ineffective.
- **Security** — The protection of data and systems from unauthorised access, use, change or destruction. It protects our information in a world of growing cyber threats.
- **Accessibility** — Designing technology so that everyone can use it, including people with visual, hearing, motor or cognitive disabilities, so that no one is left behind.


![Three overlapping circles labelled usability, security and accessibility, with good design in the middle](images/unit-1-computer-systems-fig01.svg)

*A well-designed system sits where all three ideas overlap: easy to use, safe, and usable by everyone.*


These three goals support each other most of the time, but they can also conflict. For example, extra security steps (such as a code sent to your phone) make a system safer but slower to use. Section 1.3 studies these **trade-offs**.

> **Remember**
> Usability = easy to use. Security = safe from threats. Accessibility = usable by everyone, including people with disabilities. HCI (Section 1.2) is the field that studies how people and computers interact.
>

## 1.1.1 Device and system usability · Often examined

**Usability** is a key factor in the success of any device or system. It refers to how easily and efficiently users can interact with technology, and it directly affects their satisfaction and productivity. A system with high usability is easy to learn, simple to use and works the way users expect. It lets users reach their goals effectively, efficiently and with minimal effort.

### Key aspects of usability

- **Effectiveness** — The degree to which users can successfully complete their tasks using the device or system. Example: a student manages to submit an online admission form without help.
- **Efficiency** — The speed and minimal effort with which tasks can be done. Example: a payment app lets you send money in three taps instead of ten.
- **Satisfaction** — The user's sense of comfort and positive experience while using the system. Example: users enjoy a clean, well-organised app and keep coming back to it.

> **In the exam**
> FBISE 2026 (Set B) asked:
>
> Write down the three key aspects of usability in system design.
>
> The answer is effectiveness, efficiency and satisfaction, each with a one-line meaning. Do not confuse these with the six
>
> principles
>
> of usability below.
>

### Principles of usability

Six principles guide the design of user-friendly systems: simplicity, consistency, feedback, error prevention, learnability and accessibility.

**The six principles of usability**

| Principle | Meaning | Book example |
| --- | --- | --- |
| 1. Simplicity | Keep the design as straightforward as possible. Remove unnecessary complexity and focus on the core functions. | Apple iPod click-wheel with few buttons; Google homepage showing only a search box. |
| 2. Consistency | Keep the same design across all parts of a system, so users can predict how it behaves. This reduces cognitive load (mental effort). | Microsoft Word, Excel and PowerPoint share similar menus and toolbars. |
| 3. Feedback | Give clear and immediate responses to user actions, so users know whether their input worked and what the system is doing. | Amazon shows a pop-up when an item is added to the cart; a progress bar shows installation time remaining. |
| 4. Error prevention | Stop errors before they happen and offer easy ways to correct them. | Microsoft Word asks "Want to save your changes?" before closing an unsaved document. |
| 5. Learnability | New users should become skilled quickly with little training. | Mobile apps show a tutorial or walkthrough to first-time users. |
| 6. Accessibility | Everyone, including people with disabilities, should be able to use the system comfortably. | VoiceOver on phones reads screen text aloud; TV remotes with large, high-contrast buttons for elderly users. |

#### Explaining the principles

**Simplicity.** A simple design does one job well. The Apple iPod let users move through music and videos with one click-wheel instead of many extra buttons. Google's homepage is famous for showing almost nothing except the search box, so users are not overwhelmed.

**Consistency.** When the same button or menu appears in the same place and works the same way everywhere, users learn it once and use it everywhere. A student who knows the Home tab in Word can find the same tools in Excel and PowerPoint.

**Feedback.** Users should never wonder "Did it work?". Messages, sounds, colour changes, ticks and progress bars tell users what is happening. Without feedback, a user may click a Pay button twice and be charged twice.

**Error prevention.** It is better to prevent a mistake than to fix it later. Confirmation dialogs, greyed-out buttons, date pickers and warnings ("Want to save your changes?") stop common errors such as losing work.

**Learnability.** First-time users should be able to do basic tasks without a manual. Tutorials, tooltips and familiar icons make a system easy to learn.

**Accessibility.** The system must be inclusive. The VoiceOver feature lets blind or low-vision users navigate apps, read messages and even use the camera through spoken guidance. Remotes with large buttons and high-contrast colours help users with weak eyesight or poor dexterity (skill in using the hands).

> **Common mistake**
> Feedback and error prevention are different. Feedback
>
> reports
>
> what has happened ("Item added to cart"). Error prevention
>
> stops
>
> a mistake before it happens ("Are you sure you want to delete?").
>

> **In real life**
> In Pakistan, apps such as JazzCash and Easypaisa show a confirmation screen with the receiver's name before money is sent (error prevention) and a success message with a transaction ID afterwards (feedback).
>

## 1.1.2 Usability testing · Often examined

**Usability testing** is a method of evaluating how user-friendly and effective a system or device is by watching real users perform real tasks. It finds problems before the product is released. There are several types, each with its own focus.

### 1. Moderated usability testing

A **facilitator (moderator)** is present, either in the same room or online. The moderator guides users through tasks, asks questions and observes their behaviour in real time. The moderator can also clarify instructions or probe deeper into a problem.


![Four boxes in a row: planning and preparation, participant recruitment, task design, moderator guides and observes](images/unit-1-computer-systems-fig02.svg)

*Stages of moderated usability testing (book Fig. 1.9).*


**Example:** A company developing a new software application invites participants to a lab. The moderator asks them to navigate the app's features or complete a transaction, watches how easily they do it, and asks about their experience.

### 2. Unmoderated usability testing

Users complete tasks **on their own**, without a moderator. It is often done remotely in the user's natural environment, and the sessions are **recorded** for later analysis.

**Example:** An e-commerce website sends tasks to users at home: search for a product, add it to the cart and check out. The recordings are reviewed to find pain points and confusing areas.

### 3. Qualitative usability testing

Focuses on understanding the user's **experience, thoughts and feelings** while using the system. It collects in-depth, descriptive insights: what users find easy (intuitive) or difficult, and why.

**Example:** A mobile app developer interviews users after they use the app, asking open-ended questions about what they liked, disliked and found challenging.

### 4. Quantitative usability testing

Collects **numerical data** such as task completion time, error rate and success rate. It is useful for comparing versions of a system or setting usability benchmarks (target values).

**Example:** A company times users as they find information using two versions of a navigation menu and counts their errors. The data shows which menu is more efficient.

### 5. Remote usability testing

Users test the system **from their own location on their own devices**. It can be moderated (observed live through screen sharing) or unmoderated. It reaches a wider audience and shows how people use the product in their natural environment.

**Example:** A global software company tests a new feature with users in different countries through screen-sharing, without bringing anyone to a lab.

### 6. A/B testing (split testing)

Two versions of a system (A and B) are shown **randomly** to different users, and their performance is compared. It is common in web design and online services.


![Visitors split into Version A and Version B, results compared and the better version kept](images/unit-1-computer-systems-fig03.svg)

*A/B testing: visitors are split randomly between two versions and the results are compared.*


**Example:** An online retailer creates two homepage layouts and shows each to a random half of the visitors. By comparing sales and engagement, it finds which layout works better.

#### Comparison of testing methods

**Types of usability testing at a glance**

| Method | Who is present | Type of data | Best used when |
| --- | --- | --- | --- |
| Moderated | Moderator guides and observes live | Observations, answers to questions | You want to ask why users struggle and watch reactions |
| Unmoderated | No moderator; sessions recorded | Recordings, task results | You need many users quickly and cheaply |
| Qualitative | Usually an interviewer | Opinions, feelings, comments (words) | You want deep reasons behind behaviour |
| Quantitative | Not necessary | Numbers: time, errors, success rate | You want to measure and compare versions |
| Remote | Either (online) | Either | Users are spread over a wide area |
| A/B testing | No moderator | Numbers: sales, clicks, engagement | Choosing between two designs |

> **Tip**
> Qualitative asks
>
> why
>
> (words and feelings). Quantitative asks
>
> how much
>
> or
>
> how fast
>
> (numbers). Moderated versus unmoderated is about
>
> whether a moderator is present
>
> ; remote is about
>
> where
>
> the user is.
>

## 1.1.3 Common usability issues and how to avoid them · Often examined

Usability issues make users frustrated, cause errors, and may make them abandon a product altogether. Knowing the common issues and their solutions is essential for designing user-friendly systems.

**Four common usability issues**

| Issue | What goes wrong | Solution | Example |
| --- | --- | --- | --- |
| 1. Complex interfaces | Too much information, too many options or complicated layouts; users make mistakes, take longer and feel frustrated. | Focus on simplicity: keep core functions, remove unnecessary features, give a clear path for the main tasks. | A banking app with dozens of features on one screen; PayPal simplified its app to show sending money and checking the balance on the main screen. |
| 2. Inconsistent navigation | Menus and buttons change position or behaviour between sections; users feel lost. | Keep navigation menus, buttons and other elements uniform on every page, so users form a mental model. | A "Contact Us" button at the top on some pages and at the bottom on others. Amazon keeps its search bar and menu in the same place. |
| 3. Poor error messages | Messages are unclear, overly technical or give no guidance. | Write clear, concise, helpful messages in plain language with steps to fix the problem. | "Error 150: Invalid input" versus "Please enter the date in the format MM/DD/YYYY". |
| 4. Lack of accessibility | The system ignores users with visual, hearing or motor disabilities and excludes them. | Add screen reader support, keyboard navigation, alt text, adjustable text size and colour contrast. | A website with small, low-contrast text; Apple's website offers a high-contrast mode and screen reader support. |

> **Intuition**
> Each issue breaks one usability principle: complex interfaces break
>
> simplicity
>
> , inconsistent navigation breaks
>
> consistency
>
> , poor error messages break
>
> feedback and error prevention
>
> , and lack of accessibility breaks
>
> accessibility
>
> .
>

#### Improving an error message

A user types 31-2-2025 in a date field and sees "Error 150: Invalid input". Rewrite the message so it follows good usability.

A good error message says what went wrong, in plain words, and how to fix it.

"The date is not valid. Please enter the date in the format DD/MM/YYYY, for example 28/02/2025."

## 1.1.4 Device and system security · Often examined

**Security** in devices and systems means the measures and controls used to protect information and systems from unauthorised access, use, disclosure, disruption, modification or destruction. It aims to keep data safe and to make sure systems work as intended.

### Key objectives and the CIA triad

Secure systems are built on three foundational principles, together called the **CIA triad**: Confidentiality, Integrity and Availability.


![Triangle with confidentiality at the top, integrity at bottom left and availability at bottom right](images/unit-1-computer-systems-fig04.svg)

*The CIA triad: the three principles of security (book Fig. 1.18).*


**The CIA triad**

| Principle | Meaning | How it is achieved | Book example |
| --- | --- | --- | --- |
| Confidentiality | Sensitive information is accessible only to authorised users. | Encryption, passwords, access permissions | A company encrypts customers' credit card numbers in its database, so a hacker who breaks in cannot read them without the decryption key. |
| Integrity | Data stays accurate and consistent; it is not altered during storage, transmission or processing except by authorised people. | Digital signatures, checksums, access control | A contract sent by email is digitally signed; a valid signature proves the content was not changed after sending. |
| Availability | Systems and data are accessible and usable when needed, even during or after a disruption. | Backup servers, redundant storage, quick recovery | A business uses more than one server; if one fails, another takes over immediately. |

> **Remember**
> C = can only the right people
>
> see
>
> it? I = has anyone
>
> changed
>
> it? A = can I
>
> use
>
> it when I need it?
>

### Security policies and best practices

- **Data protection policies** — Guidelines for handling, storing and transmitting sensitive information to prevent unauthorised access or disclosure. Example: a company rule that all sensitive customer data must be encrypted before transmission.
- **Regular security audits** — Thorough assessments of systems and networks to find vulnerabilities (weak points) and check compliance with security standards. Example: quarterly security audits to find gaps in defences.
- **Employee training and awareness** — Teaching employees about security risks and good practice, because human error is a common cause of security breaches.
- **Incident response planning** — A ready plan to respond quickly and effectively to a security incident, so that damage is kept to a minimum.

### Case study: the Target data breach of 2013

In December 2013, Target Corporation, a major U.S. retail chain, suffered a data breach that exposed the personal and financial information of millions of customers.

**Key facts of the Target breach**

| Point | Details |
| --- | --- |
| How it happened | Hackers entered Target's network through a third-party vendor (supplier) using stolen credentials. |
| Data compromised | About 40 million credit and debit card accounts, and personal information of 70 million customers. |
| Financial impact | About US$162 million in legal fees, settlements and security upgrades. |
| Reputation damage | Customer trust and sales declined. |
| Regulatory response | Target paid US$18.5 million in a settlement with 47 states and brought in stricter security measures. |

- Strengthen cybersecurity , especially the access given to third-party vendors.
- Train employees regularly to recognise cyber threats.
- Have an incident response plan to limit damage.
- Conduct regular audits to find and fix vulnerabilities.

> **Assignment**
> The book's assignment asks you to research two more data breaches (background, date, data compromised, financial losses, reasons, remedies). Well-known examples are the Yahoo breach (2013 to 2014, about 3 billion accounts) and the Equifax breach (2017, about 147 million people, caused by an unpatched web server).
>

## 1.1.4 Common security threats

> **Note**
> The book lists these threats only in the unit summary (page 34) and uses phishing in MCQ 5, so they are explained briefly here. They are covered in detail in Unit 6.
>

**Threats named in the unit summary**

| Threat | Meaning | Example |
| --- | --- | --- |
| Malware | Malicious software designed to harm, spy on or take control of a system (viruses, worms, trojans, spyware, ransomware). | A pirated game that secretly installs a program to steal passwords. |
| Phishing | A deceptive message that pretends to come from a trusted source to trick users into giving sensitive information. | An email that looks like it is from your bank and asks for your login details. |
| Man-in-the-middle (MitM) attack | An attacker secretly intercepts, and may alter, communication between two parties. | An attacker on a fake public Wi-Fi hotspot reads unencrypted messages. |
| Denial of service (DoS) attack | Flooding a system with requests so that it becomes unavailable to real users (an attack on availability). | A website crashes because millions of fake requests arrive at once. |
| Insider threat | A security risk from people inside the organisation, such as employees misusing their access. | An unhappy employee copies customer data before leaving the job. |

> **Tip**
> Link each threat to the CIA triad: phishing and MitM mostly break
>
> confidentiality
>
> , altering messages in MitM breaks
>
> integrity
>
> , and DoS breaks
>
> availability
>
> .
>

## 1.1.5 Device and system accessibility · Often examined

**Accessibility** is the design of devices, systems and services so that people with a wide range of abilities and disabilities can use them. It makes technology usable by everyone, including people with visual, auditory (hearing), physical, cognitive (thinking and learning) or other impairments.

### Key aspects of accessibility

- **Inclusivity** — Making technology accessible to the widest possible audience.
- **Adaptability** — Letting users customise how they interact with the system to suit their needs, for example changing text size, colours or input method.
- **Compliance** — Following accessibility standards and legal requirements so that products are accessible.

### Principles of accessibility (POUR)

Four principles guide the design of accessible systems. An easy way to remember them is the word **POUR**: Perceivable, Operable, Understandable, Robust.

**The four principles of accessibility**

| Principle | Meaning | Examples from the book |
| --- | --- | --- |
| Perceivability | All users must be able to perceive (see, hear or feel) the information and interface components, whatever their sensory abilities. | Alt text for images, e.g. "Red wool sweater with V-neck and ribbed cuffs" read by a screen reader; captions and transcripts for videos, e.g. a YouTube cooking tutorial with captions. |
| Operability | All users must be able to navigate and use the interface, whatever their physical or motor abilities. | Full keyboard navigation without a mouse; voice commands to control smart-home lights and thermostat hands-free. |
| Understandability | Information and operation of the interface must be easy for all users to understand. | FBR website (www.fbr.gov.pk) explains tax filing in simple language; a registration form highlights required fields and gives real-time feedback on mistakes. |
| Robustness | Content must work on a wide range of devices, including assistive technologies, and keep working as technology changes. | An educational website tested on Chrome, Firefox, Safari and Edge (cross-browser compatibility); a computer supporting voice, touch, keyboard and mouse input. |

> **Common mistake**
> Accessibility is not only for blind users. It covers visual, hearing, motor and cognitive impairments, and it also helps elderly users, people with temporary injuries, and anyone using a device in bright sunlight or a noisy place.
>

> **In the exam**
> When a question asks for accessibility
>
> principles
>
> , write the four POUR principles. When it asks for accessibility
>
> aspects
>
> , write inclusivity, adaptability and compliance.
>

## 1.1.6 Types of disabilities and accessibility solutions · Often examined

Inclusive design starts by understanding the challenge each type of disability creates and then providing a solution tailored to it.

### Visual impairments

Visual impairments include blindness, low vision and colour blindness. Solutions make content perceivable through other means, such as sound, touch or larger and clearer display.

- **Screen readers** — Software that converts text and other visual elements into speech or braille. They work best with semantic HTML and ARIA (Accessible Rich Internet Applications) roles. Examples: JAWS (Job Access With Speech) and NVDA (NonVisual Desktop Access).
- **High contrast modes** — Themes with strongly contrasting text and background colours that improve readability. Windows and macOS have high contrast themes; websites such as BBC offer high contrast modes.
- **Zoom functions** — Magnify text and images on the screen for low-vision users. Google Chrome and Mozilla Firefox have built-in zoom.

### Hearing impairments

Hearing impairments range from partial hearing loss to complete deafness. Solutions provide information through visual and text means.

- **Closed captions** — On-screen text of spoken dialogue, sound effects and other audio cues in videos. Example: YouTube closed captions.
- **Transcripts** — Written versions of audio content that users can read instead of listening. Example: TED Talks transcripts.
- **Sign language interpretation** — Videos or interpreters that translate speech into sign language. Examples: Microsoft Teams allows sign language interpreters in calls; PTV News shows a sign language interpreter in a side video.

### Motor impairments

Motor impairments affect a person's ability to use traditional input devices such as a mouse or keyboard. Solutions give alternative ways to interact.

- **Voice recognition software** — Lets users control the device and dictate text by voice. Example: Dragon NaturallySpeaking.
- **Alternative input devices** — Specialised hardware such as adaptive keyboards, eye-tracking systems and adaptive mice.
- **On-screen keyboards** — Virtual keyboards shown on the screen that can be used with a mouse, touch screen or other adaptive device. Example: the Windows On-Screen Keyboard.

**Summary of disabilities and solutions**

| Disability | Main challenge | Solutions |
| --- | --- | --- |
| Visual | Cannot see or read the screen clearly | Screen readers (JAWS, NVDA), high contrast modes, zoom, alt text |
| Hearing | Cannot hear audio or video content | Closed captions, transcripts, sign language interpretation, visual alerts |
| Motor | Cannot use a mouse or keyboard easily | Voice recognition, eye-tracking, adaptive keyboards and mice, on-screen keyboards |

> **In real life**
> Smartphones combine many of these: TalkBack (Android) and VoiceOver (iPhone) are screen readers, Live Caption adds captions to any video, and voice assistants let users with motor impairments make calls hands-free.
>

## 1.2 Human-computer interaction (HCI)

**Human-Computer Interaction (HCI)** is a multidisciplinary field (it combines computer science, psychology, design and other subjects) that studies how people interact with computers, digital devices and software. Its goal is to improve this interaction by making systems more **user-friendly, efficient and accessible**.

Good HCI reduces user frustration, increases productivity and makes sure that technology meets the needs of its users.

**Example:** A smartphone touchscreen is designed with HCI principles: icons are large enough to tap easily, and gestures such as swiping and pinching are built in.

## 1.2.1 Elements of human-computer interaction · Often examined

HCI deals with the design, evaluation and implementation of interactive systems for human use. The success of an interactive system depends on four key elements: **users, tasks, interface and environment**.


![User connected to the computer system through the interface, with tasks below and the environment around everything](images/unit-1-computer-systems-fig05.svg)

*The four elements of HCI: a user performs tasks through an interface, inside an environment.*


**Four elements of HCI**

| Element | Meaning | What designers consider | Book example |
| --- | --- | --- | --- |
| Users | The people who interact with the system. | Needs, abilities, limitations, preferences, age, culture, physical ability, technical skill | A word processor for a professional writer needs strong editing tools, grammar checking, advanced formatting and a distraction-free mode. |
| Tasks | The specific activities users need to perform with the system. | Which tasks are needed and how to make each one straightforward | On an e-commerce site: search products, filter results, read reviews, add to cart, complete the purchase. |
| Interface | The point of interaction between the user and the system, through input and output. | GUI, voice commands, gestures; layout of tools | Video editing software keeps cut, paste and trim easy to reach, has a precise timeline and customisable workspaces. |
| Environment | The physical and social context in which the interaction takes place. | Lighting, noise, space; used alone or in a group | An airport or mall kiosk needs large buttons, clear instructions and a screen at a comfortable height for standing users in a noisy crowd. |

> **In the exam**
> FBISE 2026 (Set B, MCQ 3) asked which HCI element refers to the specific activities users need to perform. The answer is
>
> Tasks
>
> . Budget and cost are
>
> not
>
> elements of HCI.
>

## 1.2.2 Usability in human-computer interaction · Often examined

In HCI, **usability** is the extent to which a system can be used by specific users to achieve specified goals effectively. A system with high usability is easy to learn and easy to use. Usability has five key components: **learnability, efficiency, memorability, error handling and satisfaction**.

**Five components of usability in HCI**

| Component | Meaning | Book example |
| --- | --- | --- |
| Learnability | How easily new users can do basic tasks the first time they meet the system. | A mobile banking app where a new user quickly learns to check the balance, transfer funds and view history; onboarding tutorials help. |
| Efficiency | How quickly users can perform tasks once they have learnt the system. | Adobe Photoshop gives a graphic designer shortcut keys, customisable toolbars and responsive tools. |
| Memorability | How easily users remember how to use a system after a period of not using it. | A tax filing website used once a year: consistent design, clear labels and a logical flow let users recall the steps. |
| Error handling | The system's ability to prevent errors, guide users in correcting them and help them recover. | An airline booking site highlights an invalid date or blank required field in red with a clear message, and offers autofill. |
| Satisfaction | How pleasant and comfortable the system is to use; users like it and want to use it again. | A clean, attractive app that responds quickly and gives clear feedback. |

> **Note**
> The book names satisfaction as the fifth component but does not describe it separately; its meaning is the same as in Section 1.1.1: the user's sense of comfort and positive experience.
>

> **Intuition**
> Learnability is about the
>
> first
>
> visit. Efficiency is about
>
> expert
>
> speed after learning. Memorability is about coming
>
> back
>
> after a long gap. A good system scores well on all three.
>

> **Common mistake**
> Confidentiality is a security principle (CIA triad), not a component of usability. FBISE 2026 (Set D, MCQ 12) tested exactly this.
>

## 1.2.3 Common problems in human-computer interaction · Often examined

Although systems have become more user-friendly, several problems still appear often. They cause frustration, errors, and can even exclude some groups of users.

### 1. Interface issues

Poorly designed interfaces are among the most common problems. The interface is the main way users interact with the system, so an untidy layout or unclear navigation path makes important features hard to find and leads to confusion, inefficiency and more errors.

**Example:** An e-commerce website has a crowded navigation menu with too many options. A user looking for electronics must search through a long list of unrelated categories and becomes frustrated.

### 2. Accessibility challenges

Many systems are not designed with accessibility in mind, because designers do not consider the needs of all potential users. This creates barriers for people with visual, hearing, motor or cognitive impairments.

**Example:** A website without alt text for images is inaccessible to blind users who rely on screen readers; they miss important content. A mobile app that uses only sound for notifications is unusable for people with hearing impairments.

### 3. Performance issues

Slow or unresponsive systems severely reduce usability. Users expect quick responses; delays cause frustration and lower productivity. Causes include poor optimisation, excessive resource use and network latency (delay). Users may abandon the task or switch to another product.

**Example:** An online banking app takes too long to load account information or process a transaction ("Payment failed, retry payment"). Users become impatient, worry about the safety of their money, and stop using the app.

### 4. Poor error handling and feedback

When users make mistakes they need clear, constructive feedback that explains what went wrong and how to fix it. Poor or missing messages leave users confused and frustrated; good error handling helps them recover quickly and confidently.

**Example:** On a form, if the email field is empty or wrong, the system should immediately show "Please enter a valid email address." Without this, the user does not know why the form is rejected and may give up.

**HCI problems and their matching solutions**

| Problem | Effect on users | Fix (Section 1.2.4) |
| --- | --- | --- |
| Interface issues | Confusion, errors, wasted time | Simplify the user interface |
| Accessibility challenges | Some users are excluded | Accessibility enhancements |
| Performance issues | Impatience, loss of trust, abandoned tasks | Improve performance |
| Poor error handling and feedback | Users cannot recover from mistakes | Error prevention and recovery |

> **In the exam**
> FBISE 2026 asked this topic in both sets: Set B Q.3 (two problems with an example of each, 5 marks) and Set D Q.2 (xiv) OR (one problem with an example, 3 marks). Learn each problem as: definition, cause, effect, example.
>

## 1.2.4 Methods for improving human-computer interaction · Often examined

HCI is improved by five main methods: user-centred design, accessibility enhancements, simplifying user interfaces, improving performance, and error prevention and recovery.

### 1. User-centred design (UCD)

**User-Centred Design (UCD)** is a design philosophy that puts the end users at the centre of the design process. It is **iterative**: user feedback is collected and used again and again throughout development, so the final product matches the users' needs, preferences and limitations.


![Cycle of four boxes: understand users, design, build prototype, test with users, with a feedback arrow back to the start](images/unit-1-computer-systems-fig06.svg)

*User-centred design is a repeating cycle driven by user feedback.*


**Example:** While developing educational software for schools, developers involve teachers and students from the start. Early testing shows that students prefer interactive quizzes to static reading material, so the design is changed to improve engagement and learning.

### 2. Accessibility enhancements

Designing systems that are perceivable, operable, understandable and robust so that users with visual, hearing, motor or cognitive impairments can use them. **Example:** an educational platform adds captions and transcripts to all videos (hearing impairments) and supports keyboard navigation and screen readers (motor and visual impairments).

### 3. Simplifying user interfaces

Reducing unnecessary complexity and presenting information clearly. The interface should put essential features first and streamline interactions to reduce user effort and cognitive load. **Example:** a minimalist email app that shows only compose, inbox and search, so users manage email without distraction.

### 4. Improving performance

Optimising the system so that it runs smoothly and responds promptly. **Example:** a large e-commerce website reduces its load time by optimising images, compressing files and using efficient code.

### 5. Error prevention and recovery

Designing systems to prevent errors wherever possible, and to give clear feedback and recovery options when errors happen. **Example:** a spreadsheet asks users to save changes before closing; an online form uses real-time validation to flag required fields before submission.

> **Remember**
> Problems and methods pair up: interface issues with simplifying interfaces; accessibility challenges with accessibility enhancements; performance issues with improving performance; poor error handling with error prevention and recovery. UCD improves all of them.
>

## 1.2.5 Ethical, social, economic and environmental implications of HCI · Often examined

HCI is not only about making systems easy and efficient. Every new system also affects society, so designers must consider its ethical, social, economic and environmental implications to build systems that are responsible and sustainable.

### Ethical implications

Ethical implications concern how technology affects users' **rights, privacy and dignity**. Ethical design makes sure technology is respectful and fair and protects users from harm and misuse.

- **Data privacy** — User data must be collected, stored and used with confidentiality and only for its intended purpose. Users should control their data and be told how it is used. Example: Instagram, Facebook, WhatsApp and Twitter collect huge amounts of personal data, so they must protect it strongly, get explicit consent and give clear privacy settings.
- **User consent** — Users must be informed and must agree before a system collects or uses their data; consent must be clear and informed. Example: an app asking for location or contacts should explain why it needs them and get explicit permission.

### Social implications

Social implications are the ways technology changes **communication, social interaction and access to information**. They can be positive or negative. Smartphones and social media allow instant messaging and video calls across the world, but excessive screen time can weaken face-to-face communication skills and lead to social isolation.

> **For your info**
> Research shows that excessive use of social media can lead to anxiety and depression, especially among young people. Balanced use is key.
>

### Economic implications

Technology creates new economic opportunities and also challenges. **Example 1:** e-commerce platforms such as Amazon have created jobs in technology, logistics and customer service, and helped related industries such as digital marketing and online payments grow. **Example 2:** robotic automation in factories raises production efficiency but can cost assembly-line workers their jobs; training and reskilling programmes reduce this harm.

### Environmental implications

The environmental impact of technology includes **energy consumption, resource use and waste management**. Sustainable HCI reduces the ecological footprint. **Example 1:** Google and Microsoft power their data centres with renewable energy to cut their carbon footprint. **Example 2:** manufacturers run take-back programmes and use recyclable materials to reduce e-waste, as in Apple's recycling programme.

**Four kinds of implications of HCI**

| Implication | Main concern | Positive example | Negative effect or risk |
| --- | --- | --- | --- |
| Ethical | Rights, privacy, dignity, consent | Clear privacy settings and explicit consent | Collecting data without permission |
| Social | Communication and relationships | Instant global messaging and video calls | Social isolation, anxiety from overuse |
| Economic | Jobs and industries | E-commerce creates logistics and marketing jobs | Automation replaces factory workers |
| Environmental | Energy, resources, waste | Renewable-powered data centres, recycling | E-waste and high energy use |

## 1.3.1 Trade-offs between usability and security · Often examined

A **trade-off** is a situation where gaining more of one good thing means accepting less of another. **Usability** is about how easy and intuitive a system is; **security** is about protecting it from unauthorised access and attacks. Both are essential, but they often conflict: adding security can reduce usability, and making a system easier can weaken security.


![A horizontal line from more usable to more secure with points for no lock, PIN, strong password, password plus OTP, and 2FA plus biometric](images/unit-1-computer-systems-fig07.svg)

*Moving to the right adds security but also adds steps for the user.*


**Usability and security trade-offs (book table)**

| Aspect | Effect on security | Effect on usability | Example |
| --- | --- | --- | --- |
| Authentication complexity | Extra verification steps such as multi-factor authentication (MFA) make unauthorised access much harder. | Users must enter codes from a phone, which slows access and can cause frustration. | A bank login needs a password and then a code sent to the phone: safer, but access is delayed. |
| Access controls | Restricting user permissions ensures only authorised people can access or modify information. | Users often meet permission errors and must request access, which slows their work. | An employee needs IT's permission again and again to open certain files. |
| Encryption | Converting data into a form readable only with a decryption key protects it even if it is intercepted. | Encryption can slow data access and processing; managing keys is complex and time-consuming. | Encrypted patient records are secure but may be slow to open in an emergency. |
| Regular updates and patches | Updates fix vulnerabilities and protect against new threats. | Updates may need restarts, interrupt work and sometimes cause compatibility problems. | Frequent updates force employees to restart their systems at busy times. |

#### How designers balance the trade-off

- Match security to risk: strong checks for banking, lighter checks for reading news.
- Risk-based (adaptive) authentication: ask for an extra code only on a new device or unusual location.
- Use convenient factors: fingerprint or face unlock is both secure and fast.
- Schedule updates outside working hours and allow users to postpone restarts.
- Role-based access: give each role the permissions it needs from the start, so users rarely have to ask.
- Hardware-accelerated encryption keeps data secure without a noticeable delay.

> **In the exam**
> For any trade-off question, write three things for each aspect: how it
>
> increases security
>
> , how it
>
> reduces usability
>
> , and a
>
> real example
>
> . Finish with how the designer can
>
> balance
>
> it.
>

## 1.3.2 Recommendations for cybersecurity measures · Often examined

When choosing cybersecurity measures, designers must balance security with user experience. Four factors decide how effective and sustainable a security solution will be: **efficiency, cost, privacy and ethics**.

### 1. Efficiency

Efficient cybersecurity protects systems **without significantly hindering user productivity**.

- **Auto-save and backup systems** — Work is saved and files are backed up automatically, so data is not lost in a crash or cyberattack and tasks need not be redone. Example: Google Docs saves in real time to Google Drive.
- **Password managers** — Store and autofill strong, unique passwords for each website, saving time and effort while improving security. Examples: LastPass, Bitwarden.

### 2. Cost

Security must be effective **within budget**. Cost decides the scope and scale of the measures.

- **Freemium security software** — Free basic versions of security products are often enough for home users and small businesses. Example: Avast free antivirus.
- **Cloud-based security services** — Lower upfront cost than on-premises hardware because no expensive infrastructure or maintenance is needed. Example: a small business uses Cloudflare's cloud firewall.
- **Open source solutions** — Free tools and frameworks that give strong security without large investment. Example: OWASP (Open Web Application Security Project) tools for finding web vulnerabilities.

> **Helping tip**
> Consider open-source security tools as a cost-effective alternative to proprietary software, especially for small businesses or personal use.
>

### 3. Privacy

Privacy protection makes sure users' personal data is **handled responsibly and securely**.

- **Private browsing modes** — Incognito mode does not store browsing history, cookies and other data, protecting privacy on shared or public computers such as in a library.
- **Anonymisation and encryption** — Even if unauthorised people access the data, it cannot be traced back to individuals or easily read. Example: hospitals encrypt patient records and anonymise data before sharing it for research.
- **Two-factor authentication (2FA)** — Users give two forms of identification (such as a password and a code sent to their phone), so an account stays safe even if the password is stolen.


![Flow of six boxes: user enters password, server checks it, one-time code sent to phone, user types code, server checks code, access granted](images/unit-1-computer-systems-fig08.svg)

*Two-factor authentication combines something you know (password) with something you have (phone).*


### 4. Ethics

Ethical cybersecurity **respects user rights and maintains trust** through transparent and fair practices.

- **User-friendly privacy settings** — Settings that are easy to understand and change let every user, whatever their technical knowledge, control how their data is used. Example: Facebook's step-by-step Privacy Checkup.
- **Accessibility features for disabled users** — Security measures must be usable by people with disabilities, so they are not excluded from digital services. Example: online banking with voice recognition lets users with physical disabilities log in securely without typing a password.

**Four factors for recommending cybersecurity measures**

| Factor | Question it answers | Solutions |
| --- | --- | --- |
| Efficiency | Does it protect without slowing users down? | Auto-save and backup, password managers |
| Cost | Can we afford it? | Freemium software, cloud-based security, open source tools |
| Privacy | Is personal data kept safe and private? | Private browsing, anonymisation and encryption, 2FA |
| Ethics | Is it fair, transparent and inclusive? | User-friendly privacy settings, accessible security features |

> **Useful link**
> The Usable Security and Privacy Group at Carnegie Mellon University researches how to design systems that are both secure and user-friendly.
>

## Unit activities: what to do

The book ends the unit with five class activities. They are not examined directly, but they practise the ideas that are.

**Summary of the unit activities**

| Activity | Aim | Key points to include |
| --- | --- | --- |
| 1. Usability and accessibility design challenge | Design a mock interface for an app (fitness tracker, e-learning, social media). | Simplicity, consistency, feedback, error prevention, learnability; voice guidance, large buttons, high contrast; wireframes. |
| 2. Security measures evaluation | Research one measure (MFA, encryption, firewall) and its effect on usability. | How it works, its purpose, extra steps or confusion it causes, real examples, ways to reduce the usability cost. |
| 3. Design an inclusive interface | Design a kiosk or health app for one disability group. | Screen readers, high contrast, captions, alternative input methods. |
| 4. Usability testing simulation | Test a website or app with several methods. | Moderated, unmoderated, qualitative interviews, quantitative time and error counts; report and improvements. |
| 5. Evaluate Taleemabad app | Judge the navigation, design and flow of an educational app for children. | Easy navigation for children and parents, engaging colours, not overwhelming, easy start and finish of lessons; suggest one or two user-centred changes such as audio instructions and larger buttons. |

## Key terms

- **Usability** — How easily, efficiently and satisfactorily users can interact with a device or system to achieve their goals.
- **Effectiveness** — The degree to which users can successfully complete tasks using a device or system.
- **Efficiency** — The speed and minimal effort with which tasks can be accomplished, especially after the system has been learnt.
- **Satisfaction** — The user's sense of comfort and positive experience while interacting with a system.
- **Simplicity** — A usability principle: keep the design straightforward, remove unnecessary complexity and focus on core functions.
- **Consistency** — A usability principle: keep the same design across all parts of a system so users can predict how it behaves.
- **Feedback** — A usability principle: give clear, immediate responses to user actions, such as confirmations and progress bars.
- **Error prevention** — A usability principle: stop errors before they occur and offer easy ways to correct them.
- **Learnability** — How easily new users can accomplish basic tasks the first time they use a system.
- **Memorability** — How easily users remember how to use a system after a period of not using it.
- **Error handling** — A system's ability to prevent errors, guide users in correcting them and help them recover from mistakes.
- **Usability testing** — Evaluating how user-friendly and effective a system is by observing real users performing tasks.
- **Moderated usability testing** — Testing in which a moderator guides users, asks questions and observes them in real time.
- **Unmoderated usability testing** — Testing in which users complete tasks on their own, usually remotely, while sessions are recorded.
- **Qualitative usability testing** — Testing that studies users' experiences, thoughts and feelings to gain in-depth insight.
- **Quantitative usability testing** — Testing that collects numerical data such as task time, error rate and success rate.
- **Remote usability testing** — Testing in which users test a system from their own location on their own devices.
- **A/B testing** — Also called split testing: comparing two versions of a system shown randomly to different users to see which performs better.
- **Cognitive load** — The mental effort needed to use a system.
- **Security** — Measures and controls that protect information and systems from unauthorised access, use, disclosure, disruption, modification or destruction.
- **CIA triad** — The three principles of security: confidentiality, integrity and availability.
- **Confidentiality** — Ensuring sensitive information is accessible only to authorised users.
- **Integrity** — Ensuring data remains accurate and is not altered or tampered with by unauthorised people.
- **Availability** — Ensuring systems and data are accessible and usable when needed, even during or after a disruption.
- **Digital signature** — A code attached to a message or document that proves its content has not been altered after it was sent.
- **Encryption** — Converting data into a form that can be read only with a decryption key.
- **Security audit** — A thorough assessment of systems and networks to find vulnerabilities and check compliance with security standards.
- **Incident response plan** — A prepared plan to respond quickly and effectively to a security incident and minimise damage.
- **Phishing** — A deceptive message pretending to come from a trusted source in order to obtain sensitive information.
- **Malware** — Malicious software designed to harm or gain control of a system.
- **Denial of service (DoS) attack** — Overloading a system with requests so that it becomes unavailable to genuine users.
- **Man-in-the-middle (MitM) attack** — Secretly intercepting, and possibly altering, communication between two parties.
- **Insider threat** — A security risk that comes from people within an organisation.
- **Accessibility** — Designing devices, systems and services so that people with a wide range of abilities and disabilities can use them.
- **Inclusivity** — Making technology accessible to the widest possible audience.
- **Adaptability** — Allowing users to customise how they interact with a system to suit their needs.
- **Compliance** — Following accessibility standards and legal requirements.
- **Perceivability** — All users must be able to perceive information and interface components whatever their sensory abilities.
- **Operability** — All users must be able to navigate and use the interface whatever their physical or motor abilities.
- **Understandability** — Information and operation of the interface must be easy for all users to understand.
- **Robustness** — Content can be interpreted by a wide range of devices, including assistive technologies, and stays accessible as technology changes.
- **Screen reader** — Software that converts text and other visual elements into speech or braille, such as JAWS and NVDA.
- **Alt text** — A text alternative for an image that a screen reader reads aloud to visually impaired users.
- **Closed captions** — On-screen text of spoken dialogue, sound effects and other audio cues in a video.
- **Transcript** — A written version of audio content.
- **On-screen keyboard** — A virtual keyboard on the screen used with a mouse, touch screen or other adaptive device.
- **Human-Computer Interaction (HCI)** — A multidisciplinary field that studies how people interact with computers and aims to make systems user-friendly, efficient and accessible.
- **Users (HCI)** — The people who interact with a system, with their needs, abilities, limitations and preferences.
- **Tasks (HCI)** — The specific activities users need to perform using a system.
- **Interface** — The point of interaction between the user and the system, such as a GUI, voice commands or gestures.
- **Environment (HCI)** — The physical and social context in which the interaction between user and system takes place.
- **User-Centred Design (UCD)** — An iterative design philosophy that places end users at the core of the design process and uses their feedback throughout development.
- **Trade-off** — A situation where gaining more of one quality, such as security, means accepting less of another, such as usability.
- **Multi-factor authentication (MFA)** — Verifying a user with two or more kinds of evidence, such as a password and a code sent to a phone.
- **Two-factor authentication (2FA)** — Authentication that requires two forms of identification, such as a password and a one-time code.
- **Access control** — Restricting user permissions so that only authorised people can access or modify information.
- **Patch** — A software update that fixes a vulnerability or bug.
- **Password manager** — Software that stores and autofills strong, unique passwords for different websites.
- **Freemium software** — Software offered free in a basic version, with paid advanced features.
- **Open source** — Software whose source code is freely available, offering low-cost alternatives to proprietary software.
- **Private browsing (incognito)** — A browser mode that does not store browsing history, cookies or other data.
- **Anonymisation** — Removing personal identifiers from data so it cannot be traced back to individuals.
- **E-waste** — Discarded electronic devices and components.

## Multiple choice questionsp. 36–37

### Q1 · 1 mark

A software product receives negative user reviews due to being difficult to use. Which of the following factors is least likely responsible?

- A. Inefficiency
- B. Ineffectiveness
- **C. High satisfaction** ← correct answer
- D. High complexity

**Why**

Negative reviews come from problems such as inefficiency, ineffectiveness and high complexity. High satisfaction is a sign of good usability, so it cannot be the cause of complaints.

### Q2 · 1 mark

A web form alerts the user when an email address is entered incorrectly before submission. Which usability principle does this best represent?

- A. User satisfaction
- **B. Error prevention** ← correct answer
- C. Performance optimization
- D. Feedback mechanism

**Why**

The alert stops wrong data from being submitted, so the mistake is prevented before it causes a problem. This is error prevention.

Feedback (D) is tempting because a message is shown, but the purpose of checking before submission is to prevent the error.

### Q3 · 1 mark

If you want to observe users' emotional reactions and gather verbal feedback while they perform tasks, which usability testing method would be most suitable?

- **A. Moderated Usability Testing** ← correct answer
- B. A/B Testing
- C. Unmoderated Usability Testing
- D. Remote Usability Testing

**Why**

In moderated testing a moderator is present in real time, watches reactions and asks questions, so verbal feedback is collected during the tasks. Unmoderated and A/B testing have no one to ask questions.

### Q4 · 1 mark

Which practice best supports confidentiality in a hospital's patient records system?

- A. Ensuring the system is always online
- **B. Allowing only authorized doctors to access patient data** ← correct answer
- C. Letting patients edit their own files freely
- D. Encrypting data for public access

**Why**

Confidentiality means only authorised people can see sensitive data. Option A is availability, C harms integrity, and D makes no sense because data made for public access is not confidential.

### Q5 · 1 mark

A user receives a seemingly legitimate email from their bank requesting login details. This is an example of:

- **A. Phishing** ← correct answer
- B. Malware
- C. Spyware
- D. Spoofing

**Why**

Phishing is a deceptive message pretending to come from a trusted source to steal sensitive information such as login details. Spoofing (faking the sender) may be used inside phishing, but the attack as a whole is phishing.

### Q6 · 1 mark

A company wants to protect client data during transmission over the internet. Which security method should they apply?

- A. Firewall
- **B. Encryption** ← correct answer
- C. Access Control
- D. Antivirus Software

**Why**

Encryption turns data into an unreadable form, so even if it is intercepted during transmission it cannot be read without the key. A firewall and access control protect the network and files, not the data on its way.

### Q7 · 1 mark

What is the main objective of Human-Computer Interaction (HCI)?

- A. System performance
- **B. User interaction** ← correct answer
- C. Software complexity
- D. Hardware costs

**Why**

HCI studies and improves how people interact with computers, making systems more user-friendly, efficient and accessible.

### Q8 · 1 mark

Which of the following is NOT considered a key element of HCI?

- A. Users
- B. Tasks
- **C. Budget** ← correct answer
- D. Interface

**Why**

The four elements of HCI are users, tasks, interface and environment. Budget is a project concern, not an element of HCI.

### Q9 · 1 mark

Which of the following is a common issue related to accessibility in HCI?

- A. Slow load times
- B. Inadequate error messages
- **C. Lack of alternative text for images** ← correct answer
- D. Complicated authentication processes

**Why**

Without alt text, screen readers cannot describe images to blind users, which is an accessibility challenge. Slow load times are a performance issue and poor messages are an error-handling issue.

### Q10 · 1 mark

Which method involves placing the end users at the core of the design process in HCI?

- A. Performance Optimization
- B. Error Prevention
- **C. User-Centered Design (UCD)** ← correct answer
- D. Simplifying User Interfaces

**Why**

User-Centred Design puts end users at the centre of design and repeatedly uses their feedback throughout development.

### Q11 · 1 mark

What does the term 'interface' refer to in HCI?

- A. The physical device used
- **B. Point where user interacts with system** ← correct answer
- C. The software programming language
- D. The hardware configuration

**Why**

The interface is the point of interaction between the user and the system, such as a GUI, voice commands or gestures.

### Q12 · 1 mark

Why is multi-factor authentication (MFA) often seen as a trade-off between security and usability?

- A. It's expensive to implement
- B. It improves system speed
- **C. It increases security but can slow down user access** ← correct answer
- D. It reduces the need for encryption

**Why**

MFA adds verification steps that make unauthorised access much harder (more security), but the extra steps slow down genuine users (less usability).

### Q13 · 1 mark

Which issue is caused by encryption?

- A. Processing speed
- B. Data access
- **C. Key management** ← correct answer
- D. Interface

**Why**

The book says encryption can slow data access and processing, and that managing encryption keys can be complex and time-consuming. Key management is the problem that exists only because of encryption, so it is the best answer.

Options A and B are also slowed by encryption, so a teacher may accept them; C is the answer most keys give.

**Note.** Three options are mentioned in the book's encryption row; key management is the most specific answer.

### Q14 · 1 mark

How can auto-save improve cybersecurity efficiency?

- **A. Recovery** ← correct answer
- B. Encryption
- C. Complexity
- D. Management

**Why**

Auto-save and backup let users recover their work after a crash or cyberattack, so tasks do not have to be redone.

### Q15 · 1 mark

Which ethical consideration involves transparency in data use?

- A. Efficiency
- B. Cost
- **C. Privacy** ← correct answer
- D. Accessibility

**Why**

Being transparent about how personal data is collected and used is part of privacy (data privacy and user consent). Efficiency and cost are not ethical considerations.

## Short response questions (SRQs)p. 37

### Q1 · 3 marks

What are the key components of usability in HCI?

**Solution**

Usability in HCI is the extent to which specific users can use a system to achieve their goals effectively. It has five key components:

- Learnability: how easily new users can do basic tasks the first time, for example with an onboarding tutorial in a banking app.
- Efficiency: how quickly users can do tasks once they have learnt the system, for example shortcut keys in Photoshop.
- Memorability: how easily users remember the system after a gap, for example a yearly tax filing website.
- Error handling: preventing errors and helping users correct and recover from them.
- Satisfaction: how pleasant and comfortable the system is to use.

### Q2 · 3 marks

List and briefly describe the four key elements of HCI.

**Solution**

1. Users: the people who interact with the system; designers study their needs, abilities, limitations, age and skills.
2. Tasks: the specific activities users perform, such as searching, adding to cart and paying on a shopping site.
3. Interface: the point of interaction between user and system (GUI, voice, gestures) through which input and output happen.
4. Environment: the physical and social context of use, such as lighting, noise, space and whether the system is used alone or in a group, for example a kiosk in a busy airport.

### Q3 · 3 marks

What is the difference between moderated and unmoderated usability testing?

**Solution**

| Moderated testing | Unmoderated testing |
| --- | --- |
| A facilitator (moderator) is present, in person or online. | Users work on their own with no moderator. |
| The moderator guides users, asks questions and observes in real time. | Sessions are recorded and analysed later. |
| Can probe deeper into problems and clarify instructions. | Cannot ask follow-up questions during the test. |
| Usually in a lab; costlier and slower, fewer users. | Usually remote in the natural environment; cheaper, many users. |
| Example: users perform a transaction in a lab while the moderator watches. | Example: users at home search and check out on a shopping site while being recorded. |

### Q4 · 3 marks

What does 'error handling' mean in the context of HCI?

**Solution**

**Error handling** is the system's ability to **prevent errors, guide users in correcting them, and help them recover** from mistakes. It is a key component of usability because it keeps user trust and makes the interaction smooth even when something goes wrong.

**Example:** An online airline booking system highlights an invalid date or a blank required field in red and shows a message explaining what to correct, instead of letting the user continue with faulty data. Autofill and suggestions also prevent typing mistakes in names and addresses.

### Q5 · 3 marks

What is meant by 'User-Centered Design (UCD)' in HCI?

**Solution**

**User-Centred Design (UCD)** is a design philosophy that puts the **end users at the core** of the design process. It is an **iterative** approach: user feedback is collected again and again throughout development and used to improve the design, so the final product matches users' needs, preferences and limitations.

**Example:** Developers of school software involve teachers and students from the beginning. Testing shows students prefer interactive quizzes to static reading, so quizzes are added, improving engagement and learning.

### Q6 · 3 marks

Give three benefits and two drawbacks of using password managers?

**Solution**

A **password manager** stores and autofills strong, unique passwords for different websites (for example LastPass or Bitwarden).

##### Benefits

- Users do not have to remember many complex passwords, which saves time and effort (efficiency).
- It generates strong, unique passwords for every site, so one stolen password does not open other accounts.
- Autofill fills the password only on the genuine website, which helps protect against fake phishing sites.

##### Drawbacks

- All passwords are behind one master password; if it is forgotten or stolen, every account is at risk.
- If the password manager company is hacked or its service is unavailable, users may lose access or data may be exposed.

### Q7 · 3 marks

How does user feedback contribute to effective system design?

**Solution**

User feedback shows designers how real people actually use the system, which is often different from what designers expect. It contributes in these ways:

- It identifies usability problems such as confusing menus, unclear error messages or slow steps.
- It shows what users like and need , so designers keep useful features and remove unnecessary ones.
- In user-centred design it is collected in every iteration, so each version is closer to user needs.
- It increases user satisfaction and acceptance , because users feel the system was built for them.

### Q8 · 3 marks

Provide an example of how user feedback led to a design change.

**Solution**

**Book example:** Developers of new educational software involved teachers and students from the beginning. Early testing showed that students preferred **interactive quizzes over static reading material**. The developers changed the design to include more interactive quizzes, which improved engagement and learning outcomes.

**Another example:** Early versions of the PayPal app had many features crowded on one screen. Users found it hard to do basic tasks, so the app was simplified over several versions to show the core actions, sending money and checking the balance, on the main screen.

### Q9 · 3 marks

Give two considerations for designing accessible systems for users with disabilities.

**Solution**

1. Perceivability (alternative ways to receive information): content must be available through more than one sense. For example, give alt text for images so screen readers can describe them to blind users, and captions or transcripts for videos for deaf users.
2. Operability (alternative ways to control the system): every function should work without a mouse, through keyboard navigation, voice commands or other adaptive input devices, so that users with motor impairments can use it.

Other valid considerations are understandability (simple language, clear error messages) and robustness (working with different browsers and assistive technologies).

### Q10 · 3 marks

Suggest three features that should be included in a new educational software application to enhance accessibility for users with disabilities.

**Solution**

1. Screen reader support with alt text: all buttons, images and diagrams have text labels so blind or low-vision students can hear the content; also high contrast and zoom options.
2. Captions and transcripts for all video lessons: so deaf or hard-of-hearing students can read the dialogue and sound cues.
3. Keyboard navigation and voice commands: so students with motor impairments can move through lessons and answer quizzes without a mouse.

Together these make the software perceivable and operable for students with visual, hearing and motor impairments.

## Extended response questions (ERQs)p. 37–38

### Q1 · 5 marks

Describe how accessibility challenges impact the usability of a digital system and provide examples of improvements that can address these challenges.

**Solution**

#### Accessibility and usability

**Accessibility** is designing a system so that people with visual, hearing, motor or cognitive impairments can use it. **Usability** is how effectively, efficiently and satisfactorily users can reach their goals. A system that is not accessible has **zero usability** for the users it excludes, and often lower usability for everyone else too.

#### How accessibility challenges reduce usability

- Visual impairments: if images have no alt text, text is small or colours have low contrast, blind and low-vision users cannot perceive the content. Their tasks become ineffective (they cannot finish them) and frustrating.
- Hearing impairments: a video without captions, or an app that gives notifications only by sound, hides information from deaf users.
- Motor impairments: if a system can be used only with a mouse or requires fast, precise touches, users who cannot use a mouse cannot operate it.
- Cognitive impairments: complicated language, cluttered layouts and unclear instructions make the system hard to understand, causing errors.
- Overall effect: users are excluded, make more errors, take longer, feel frustrated and may abandon the product; the organisation also loses customers and may break accessibility laws.

#### Improvements that address these challenges

| Challenge | Improvement | Example |
| --- | --- | --- |
| Content cannot be seen | Screen reader support, alt text, high contrast and zoom | JAWS or NVDA reading a web page; an online store describing a product image; BBC's high contrast mode |
| Audio cannot be heard | Closed captions, transcripts, sign language, visual alerts | YouTube captions; TED Talk transcripts; PTV News sign language interpreter |
| Mouse or keyboard cannot be used | Keyboard navigation, voice recognition, eye tracking, on-screen keyboards | Dragon NaturallySpeaking; smart-home voice commands |
| Content is hard to understand | Simple language, clear labels, real-time error messages | FBR tax instructions in simple language; forms that highlight missing fields |
| Works only on one device | Robust, cross-browser design that supports assistive technologies | An educational site tested on Chrome, Firefox, Safari and Edge |

#### Conclusion

Following the POUR principles (perceivable, operable, understandable, robust) removes these barriers. Accessible design improves usability for everyone: captions help people in noisy places, and large buttons help elderly users and anyone in a hurry.

### Q2 · 5 marks

What are the main elements involved in Human-Computer Interaction (HCI) design? Explain each element's role in creating effective interactive systems.

**Solution**

#### Introduction

HCI is the study of how people interact with computers, with the aim of making systems user-friendly, efficient and accessible. The effectiveness of any interactive system depends on four elements: **users, tasks, interface and environment**.


![User connected to the computer system through the interface, with tasks below and the environment around everything](images/unit-1-computer-systems-fig09.svg)

*Users perform tasks through an interface, inside an environment.*


#### 1. Users

Users are the people who interact with the system. Designers study their needs, abilities, limitations and preferences, and consider age, cultural background, physical abilities and technical skill. **Role:** a system designed for its real users fits their skills and goals. **Example:** a word processor for a professional writer needs strong editing tools, grammar checking, advanced formatting and a distraction-free mode.

#### 2. Tasks

Tasks are the specific activities users need to perform with the system. **Role:** identifying tasks tells designers which features to provide and how to make each one straightforward, so users reach their goals efficiently. **Example:** on an e-commerce website the tasks are searching, filtering, reading reviews, adding to the cart and paying; each must be easy.

#### 3. Interface

The interface is the point of interaction between the user and the system, where input is given and output is received. It can be a GUI, voice commands or gestures. **Role:** a clear, well-organised interface makes the system easy to learn and fast to use. **Example:** video editing software keeps cut, paste and trim easy to reach, has a precise timeline and lets users customise the workspace.

#### 4. Environment

The environment is the physical context (lighting, noise, available space) and social context (used alone or with others) in which the system is used. **Role:** the design must suit the conditions of real use. **Example:** an airport or mall kiosk is used standing, in noise and in a hurry, so it needs large buttons, clear instructions and a screen at a comfortable height.

#### Conclusion

An effective interactive system results only when all four elements are considered together: the right users doing the right tasks through a suitable interface in their real environment.

### Q3 · 5 marks

Explain the ethical considerations in Human-Computer Interaction (HCI) with examples. Why are these considerations important in the design and deployment of computing systems?

**Solution**

#### Meaning of ethical considerations

Ethical considerations in HCI deal with how technology affects users' **rights, privacy and dignity**. Ethical design makes sure technology is developed and used in ways that are respectful and fair and that protect users from harm and misuse.

#### Main ethical considerations

- Data privacy: user data must be collected, stored and used confidentially and only for its intended purpose, and users should control it. Example: Instagram, Facebook, WhatsApp and Twitter collect huge amounts of personal data, so they must protect it strongly and give clear privacy settings.
- User consent: users must be informed and must agree before their data is collected or used; consent must be clear. Example: an app that wants location or contacts should explain why and ask for explicit permission.
- Transparency: users should be told honestly what the system does with their data. Example: Facebook's Privacy Checkup explains step by step who can see posts.
- Fairness and inclusion: systems should not exclude people with disabilities. Example: voice recognition login in online banking for users with physical disabilities.
- Protection from harm: design should avoid manipulating users or encouraging overuse, since excessive social media use is linked with anxiety and depression in young people.

#### Why these considerations are important

- They protect users' rights and privacy and prevent misuse of personal data such as identity theft.
- They build trust : users keep using systems they believe are honest and safe.
- They help organisations follow laws and regulations , avoiding fines and legal action.
- They protect reputation : data scandals, like the Target breach, cause loss of customers.
- They make technology inclusive and fair , so benefits reach everyone.

#### Conclusion

An effective system is not enough; it must also be responsible. Ethical HCI makes systems that respect users and society.

### Q4 · 5 marks

You are developing a new software tool for remote team collaboration. What usability and security features would you integrate to support efficient teamwork while protecting sensitive data?

**Solution**

#### Aim

A remote collaboration tool (like a mix of chat, video calls and shared documents) must let team members work together quickly and easily, while keeping company data confidential, accurate and available.

#### Usability features

- Simple, consistent interface: chat, calls, files and tasks always in the same place, with a clean dashboard (simplicity and consistency).
- Real-time collaboration and auto-save: several people edit a document at once and every change is saved automatically, so no work is lost.
- Clear feedback and notifications: "Saved", "Message delivered", typing indicators and mentions keep everyone informed.
- Onboarding tutorial and search: new members learn quickly (learnability) and find old files and messages fast (efficiency).
- Accessibility: captions in video calls, screen reader support, keyboard shortcuts and dark or high contrast mode.

#### Security features

- Two-factor authentication and single sign-on: a password plus a code or fingerprint stops attackers who steal passwords.
- End-to-end encryption: messages, calls and files are encrypted in transit and at rest, so intercepted data cannot be read.
- Role-based access control: members see only the projects and files their role needs; admins can remove access when someone leaves.
- Automatic backups and version history: files can be restored after accidental deletion or ransomware (availability and integrity).
- Audit logs and automatic updates: activity is recorded for security audits, and patches install in the background.

#### Balancing usability and security

To keep security from slowing the team, the tool can remember trusted devices so 2FA is asked only on a new device, use biometric login for speed, give sensible default permissions so users rarely have to request access, and schedule updates outside working hours. In this way the team works efficiently while sensitive data stays protected.

### Q5 · 5 marks

You are tasked with designing an e-commerce website. The site must be both user-friendly and secure. List three features you would include to achieve this balance and explain why.

**Solution**

An e-commerce site handles personal details and payments, so it must be secure; it also competes for customers, so it must be easy to use. These three features give both.

#### 1. Secure but quick login and checkout

Use **two-factor authentication only when needed** (new device or large payment) and allow **guest checkout** and saved addresses for returning users. Payments go through a trusted payment gateway, so the site never stores full card numbers. **Why:** attackers who steal a password still cannot log in, while genuine customers finish checkout in a few steps without frustration.

#### 2. HTTPS encryption with visible trust signals

Encrypt all pages with **HTTPS (SSL/TLS)**, and show clear trust signals such as the padlock, the payment partner logos and a confirmation page with an order number. **Why:** encryption keeps card and address data confidential during transmission, and visible feedback reassures users that their action succeeded and the site is genuine. Encryption on modern servers adds almost no delay, so usability is not reduced.

#### 3. Clear forms with real-time validation and helpful errors

Forms check each field as it is typed ("Please enter a valid email address", "Card number must have 16 digits") and highlight problems in red, with autofill for addresses. Input is also validated on the server. **Why:** users correct mistakes immediately (error prevention and good feedback), and server-side checks block malicious input such as injection attacks, which improves security.

#### Supporting features

- Consistent navigation with the search bar and cart always in the same place (like Amazon).
- Strong password rules with a strength meter, so users choose safe passwords without guessing the rules.
- Accessibility: alt text for product images, keyboard navigation and high contrast mode.

These features balance the trade-off: security works mostly in the background, and extra steps appear only when the risk is high.

**Note.** Questions 5 and 7 are printed identically in the book. Question 7 is answered with a different set of three features so that both answers are useful.

### Q6 · 5 marks

Discuss the trade-offs between usability and security in computing systems. Provide examples of how these trade-offs might manifest in real-world applications.

**Solution**

#### Meaning of the trade-off

**Usability** is how easy and intuitive a system is; **security** is how well it is protected from unauthorised access and attacks. A **trade-off** exists because adding security usually adds steps, delays or restrictions (less usability), while making a system very easy often removes checks (less security).


![A horizontal line from more usable to more secure with points for no lock, PIN, strong password, password plus OTP, and 2FA plus biometric](images/unit-1-computer-systems-fig10.svg)

*More security usually means more steps for the user.*


#### 1. Authentication complexity

Multi-factor authentication (MFA) adds extra verification, making unauthorised access much harder. But users must enter a code from their phone, which slows access and frustrates them. **Real world:** a bank login requires a password and then an SMS code; if the phone has no signal, the user cannot log in.

#### 2. Access controls

Restricting permissions makes sure only authorised people can view or change data. But users who often meet "Access denied" must request permission, which slows their work. **Real world:** an employee waits for IT approval every time a certain file is needed.

#### 3. Encryption

Encryption keeps data unreadable without the key, even if it is intercepted. But it can slow data access and processing, and managing keys is complex. **Real world:** encrypted patient records are safe, but slow access can be a problem in a hospital emergency; a lost key can make data unrecoverable.

#### 4. Regular updates and patches

Updates fix vulnerabilities and protect against new threats. But they need restarts, interrupt work and can cause compatibility problems. **Real world:** a Windows update forces a restart during a busy working day.

#### Other examples

- Automatic screen lock after a short time protects an unattended laptop but annoys a user who is reading.
- Strict password rules (length, symbols, changing every month) lead users to write passwords on paper, which reduces security.

#### Balancing the trade-off

Designers balance the two by matching security to risk, using convenient methods such as fingerprint login and password managers, asking for extra checks only in unusual situations, giving role-based permissions and scheduling updates outside working hours.

### Q7 · 5 marks

You are tasked with designing an e-commerce website. The site must be both user-friendly and secure. List three features you would include to achieve this balance and explain why.

**Solution**

> **Note**
> This question repeats Question 5 in the book. Here a second, equally valid set of three features is given.
>

#### 1. Password manager support and biometric login on the mobile app

Allow browsers and password managers to autofill strong passwords, and let app users log in with a fingerprint or face. **Why:** users no longer type or remember long passwords (usability), yet every account can use a strong, unique password and a biometric factor that cannot be guessed (security).

#### 2. Simple privacy settings and clear consent

Ask for permission clearly before saving cards, sending marketing messages or using location, and give one easy page to change these choices. **Why:** users stay in control of their data, which follows ethical practice and privacy laws, and a simple settings page is easy to understand for everyone.

#### 3. Auto-save cart, secure backups and fast, protected servers

The shopping cart is saved automatically, data is backed up regularly, and a cloud-based firewall (for example Cloudflare) protects the site from attacks such as denial of service. **Why:** the site stays available and fast even under attack (availability), and customers never lose their cart or orders (efficiency and good user experience).

#### Conclusion

Each feature keeps security strong in the background while keeping the customer's steps few and clear, which is the balance a successful e-commerce site needs.

### Q8 · 5 marks

How do security measures like multi-factor authentication (MFA) and encryption impact usability, and how can designers balance these trade-offs?

**Solution**

#### Multi-factor authentication (MFA)

MFA asks the user for two or more kinds of proof: something you know (password), something you have (phone or token) and something you are (fingerprint). It makes unauthorised access much harder, because a stolen password alone is not enough.

##### Impact of MFA on usability

- Extra steps slow down every login.
- Users are frustrated when the code arrives late or the phone is not with them.
- Losing the phone can lock the user out of the account.
- Less technical users may find the process confusing.

#### Encryption

Encryption converts data into an unreadable form that only a holder of the decryption key can read. It protects data at rest and in transmission, even if it is intercepted.

##### Impact of encryption on usability

- Encrypting and decrypting takes processing time, so data access can be slower.
- Managing keys is complex; a lost key can make data permanently unreadable.
- Encrypted systems may be slow when data is urgently needed, for example patient records in an emergency.

#### How designers can balance these trade-offs

- Adaptive (risk-based) MFA: ask for the second factor only on a new device, new location or high-value transaction, and let users mark trusted devices.
- Convenient factors: use push notifications, fingerprint or face recognition instead of typing codes.
- Backup options: recovery codes or a second phone so users are not locked out.
- Transparent encryption: encrypt automatically in the background (HTTPS, full-disk encryption) with hardware acceleration, so users do not notice it.
- Managed key storage: keys handled by the system or a key management service rather than by the user.
- Clear guidance: simple instructions and helpful messages explain why each step is needed.

With these methods, systems keep strong security while the user experience stays fast and simple.

## Important exam questions (not in the exercise)

Likely FBISE short and long questions from this unit that the book exercise does not ask, fully answered.

### QS1 · 3 marks

Explain the usability principle of consistency with an example.

**Solution**

**Consistency** means an interface keeps the same design, layout and behaviour across all parts of a system. When buttons, menus and icons look and work the same everywhere, users can predict how the system will behave, and the cognitive load (mental effort) needed to use it is reduced.

**Example:** Microsoft Word, Excel and PowerPoint use similar ribbons, menus and toolbars, so a user who knows one program moves smoothly to the others. Inconsistent navigation, such as a "Contact Us" button that changes position, confuses users.

### QS2 · 3 marks

What is feedback as a principle of usability? Give two examples.

**Solution**

**Feedback** means the system gives clear and immediate responses to user actions, so users know whether their input was successful and what the system is doing in response. Without feedback, users may repeat actions or think the system has frozen.

- Amazon shows a pop-up or visual confirmation when an item is added to the shopping cart.
- A progress bar during software installation shows that work is going on and how much time remains ("About 6 minutes remaining").

### QS3 · 3 marks

Differentiate between qualitative and quantitative usability testing.

**Solution**

| Qualitative testing | Quantitative testing |
| --- | --- |
| Focuses on users' experience, thoughts and feelings. | Collects numerical data. |
| Answers why users find something easy or hard. | Measures how fast, how often and how many. |
| Uses interviews and open-ended questions. | Measures task time, error rate and success rate. |
| Gives deep insight from a few users. | Compares versions and sets benchmarks. |
| Example: asking users what they liked or disliked about an app. | Example: timing users on two navigation menus and counting errors. |

### QS4 · 3 marks

What is remote usability testing? Why is it useful?

**Solution**

**Remote usability testing** lets users test a system or device **from their own location using their own devices**. It can be moderated (a moderator watches live through screen sharing) or unmoderated (sessions are recorded).

It is useful because it reaches a **wider and more varied audience** (different cities or countries), shows how people use the product in their **natural environment**, and saves the cost of bringing users to a lab. **Example:** a global software company tests a new feature with users in several countries through screen sharing.

### QS5 · 3 marks

What are poor error messages? How can they be improved? Give an example.

**Solution**

**Poor error messages** are unclear, overly technical, or give little or no guidance on how to solve the problem. They leave users confused and frustrated, and users may be unable to continue.

They are improved by writing messages that are **clear, concise and helpful**: explain what went wrong in plain language and give steps to fix it.

**Example:** "Error 150: Invalid input" is poor. "Please enter the date in the format MM/DD/YYYY" is good because the user knows exactly what to do.

### QS6 · 3 marks

Define confidentiality, integrity and availability.

**Solution**

1. Confidentiality: sensitive information is accessible only to authorised users. Example: credit card numbers are encrypted in a database.
2. Integrity: data remains accurate and is not altered or tampered with during storage, transmission or processing, except by authorised people. Example: a digitally signed contract.
3. Availability: systems and data are accessible and usable when needed, even during or after a failure. Example: a backup server takes over when the main server fails.

Together these three principles are called the **CIA triad**, the foundation of security.

### QS7 · 3 marks

How does a digital signature help maintain the integrity of data?

**Solution**

**Integrity** means data is not changed by unauthorised people. A **digital signature** is attached to a message or document by the sender. If even one character of the content is changed after signing, the signature no longer matches and becomes invalid.

**Example:** A user sends a contract by email and digitally signs it. When the receiver finds a valid signature, they can be confident that the content is exactly what the sender wrote and has not been tampered with on the way. A digital signature also shows who sent the document.

### QS8 · 3 marks

Name and briefly explain four security policies and best practices.

**Solution**

1. Data protection policies: rules for handling, storing and transmitting sensitive data, for example encrypting all customer data before sending it.
2. Regular security audits: thorough checks of systems and networks to find vulnerabilities and check compliance, for example quarterly audits.
3. Employee training and awareness: teaching staff about risks such as phishing, because human error causes many breaches.
4. Incident response planning: a ready plan to respond quickly to an attack and minimise damage.

### QS9 · 3 marks

What lessons were learned from the Target data breach of 2013?

**Solution**

In December 2013 hackers entered Target's network through a **third-party vendor using stolen credentials**. About 40 million card accounts and personal data of 70 million customers were affected, costing about US$162 million. The lessons are:

- Strengthen cybersecurity , especially for third-party vendors' access.
- Train employees regularly to recognise cyber threats.
- Keep an incident response plan to limit damage.
- Conduct regular audits to find and fix vulnerabilities.

### QS10 · 3 marks

What is accessibility? State its three key aspects.

**Solution**

**Accessibility** is the design of devices, systems and services so that people with a wide range of abilities and disabilities, including visual, hearing, physical and cognitive impairments, can use them.

1. Inclusivity: making technology accessible to the widest possible audience.
2. Adaptability: letting users customise how they interact, for example text size, colours or input method.
3. Compliance: following accessibility standards and legal requirements.

### QS11 · 3 marks

Explain perceivability and operability with one example each.

**Solution**

**Perceivability:** all users must be able to perceive the information and interface, whatever their sensory abilities. *Example:* alt text for product images lets a screen reader tell a blind user "Red wool sweater with V-neck"; captions let deaf users follow a video.

**Operability:** all users must be able to navigate and use the interface, whatever their physical or motor abilities. *Example:* the whole website can be used with only a keyboard, or a smart home can be controlled by voice commands, so users with mobility impairments can turn on lights without touching a switch.

### QS12 · 3 marks

What is meant by robustness in accessibility? Give two examples.

**Solution**

**Robustness** means content can be interpreted reliably by a wide range of devices, browsers and **assistive technologies** (such as screen readers), and stays accessible as technology changes.

- Cross-browser compatibility: an educational platform tests its website on Chrome, Firefox, Safari and Edge so all students get the same experience.
- Support for multiple input devices: a computer accepts voice commands, touch gestures, keyboard and mouse, so users who cannot use one method can use another.

### QS13 · 3 marks

Describe three accessibility solutions for people with hearing impairments.

**Solution**

1. Closed captions: on-screen text of spoken dialogue, sound effects and other audio cues in videos, as on YouTube.
2. Transcripts: written versions of audio content that users read instead of listening, as provided for TED Talks.
3. Sign language interpretation: an interpreter translates speech into sign language, as in Microsoft Teams calls or the side video on PTV News.

These solutions give the information through visual and text means instead of sound.

### QS14 · 3 marks

How can people with motor impairments use computers? Give three solutions.

**Solution**

Motor impairments make it hard to use a traditional mouse or keyboard. Alternative ways of interacting are provided:

1. Voice recognition software: the user controls the computer and dictates text by voice, for example Dragon NaturallySpeaking.
2. Alternative input devices: adaptive keyboards, adaptive mice and eye-tracking systems that move the pointer with the eyes.
3. On-screen keyboards: a virtual keyboard on the screen used with a mouse, touch screen or other adaptive device.

### QS15 · 3 marks

What is memorability in HCI? Why is it important for systems used occasionally?

**Solution**

**Memorability** is how easily users can remember how to use a system after a period of not using it. A system with high memorability lets users return after weeks or months and perform key tasks without relearning the interface.

It matters most for occasionally used systems. **Example:** a tax filing website is used once a year. Consistent design patterns, clear labels and a logical flow of steps let the user recall how to fill and submit the forms without starting from zero.

### QS16 · 3 marks

Explain the environment element of HCI with an example.

**Solution**

The **environment** is the physical and social context in which the user interacts with the system. The physical side includes lighting, noise level and available space; the social side is whether the system is used alone or with others. It strongly affects how a system is used.

**Example:** a public kiosk in an airport or shopping mall is used in a noisy, crowded place by standing people in a hurry. So it needs a simple interface, large buttons, clear instructions and a screen at a comfortable height and angle.

### QS17 · 3 marks

What are the economic implications of HCI? Give examples.

**Solution**

Technology creates new economic **opportunities** and also **challenges** such as job disruption.

- Positive: e-commerce platforms like Amazon have created jobs in technology, logistics and customer service, and helped related industries such as digital marketing and online payments grow.
- Negative: robotic automation in factories increases production efficiency but can cause job losses for assembly-line workers.
- Response: training and reskilling programmes help workers move into new jobs.

### QS18 · 3 marks

What are the environmental implications of technology? How can they be reduced?

**Solution**

The environmental implications of technology are its effects through **energy consumption, resource use and waste management** (especially e-waste). Sustainable practices reduce this ecological footprint.

- Companies such as Google and Microsoft power their data centres with renewable energy to reduce their carbon footprint.
- Manufacturers run take-back programmes and use recyclable materials, such as Apple's recycling programme, so old devices are recycled properly.
- Energy-saving designs such as sleep modes and efficient software also cut power use.

### QS19 · 3 marks

How do access controls create a trade-off between usability and security?

**Solution**

**Security side:** access controls restrict user permissions so that only authorised people can view or modify information. This protects sensitive data from misuse.

**Usability side:** when users frequently meet permission errors, they must request access and wait, which slows their work and frustrates them.

**Example:** an employee needs permission from the IT department again and again to open certain files, which delays tasks. Role-based access, where each role gets the permissions it needs from the start, reduces this problem.

### QS20 · 3 marks

How do regular updates and patches affect both security and usability?

**Solution**

**Security:** updates and patches fix known vulnerabilities and protect systems against new threats. An unpatched system is an easy target for attackers.

**Usability:** updates may require system restarts, interrupt users' work and sometimes cause compatibility problems with other software.

**Example:** frequent software updates force employees to restart their computers at busy times. Scheduling updates outside working hours and letting users postpone restarts keeps security strong with less disruption.

### QL1 · 5 marks

Explain the principles of usability with examples.

**Solution**

#### Introduction

**Usability** is how easily and efficiently users can interact with a system to reach their goals. Six principles guide the design of user-friendly systems.

#### 1. Simplicity

The design should be as straightforward as possible, removing unnecessary complexity and focusing on core functions. *Example:* the Apple iPod's click-wheel; Google's homepage with only a search box.

#### 2. Consistency

The interface keeps the same design across all parts of the system, so users can predict its behaviour and cognitive load is reduced. *Example:* similar menus and toolbars in Word, Excel and PowerPoint.

#### 3. Feedback

The system gives clear, immediate responses to user actions, showing whether they succeeded and what is happening. *Example:* Amazon's "added to cart" confirmation; an installation progress bar.

#### 4. Error prevention

The design prevents errors before they occur and offers easy ways to correct them. *Example:* Microsoft Word asks "Want to save your changes?" before closing an unsaved file.

#### 5. Learnability

New users should become proficient quickly with minimal training. *Example:* mobile apps show a tutorial or walkthrough to first-time users.

#### 6. Accessibility

Everyone, including people with disabilities, should be able to use the system comfortably. *Example:* VoiceOver reads screen text aloud for blind users; TV remotes with large high-contrast buttons for elderly users.

#### Conclusion

Following these principles produces systems that are effective, efficient and satisfying, the three key aspects of usability.

### QL2 · 5 marks

Describe the different types of usability testing with an example of each.

**Solution**

**Usability testing** evaluates how user-friendly and effective a system is by observing real users performing tasks. The common types are:

#### 1. Moderated testing

A moderator guides users through tasks, asks questions and observes behaviour in real time, and can clarify instructions or probe issues. *Example:* participants use a new app in a lab while the moderator watches and asks about their experience.

#### 2. Unmoderated testing

Users complete tasks on their own, often remotely, and sessions are recorded for later analysis. *Example:* customers at home search for a product and check out while their screens are recorded.

#### 3. Qualitative testing

Focuses on users' experience, thoughts and feelings to gain in-depth insight. *Example:* interviewing users with open-ended questions about what they liked and disliked.

#### 4. Quantitative testing

Collects numbers such as task time, error rate and success rate to compare versions or set benchmarks. *Example:* timing users with two navigation menus and counting errors.

#### 5. Remote testing

Users test from their own location on their own devices, moderated or unmoderated. *Example:* users in several countries test a feature through screen sharing.

#### 6. A/B testing

Two versions are shown randomly to different users and their performance is compared. *Example:* an online retailer compares sales from two homepage layouts.


![Visitors split into Version A and Version B, results compared and the better version kept](images/unit-1-computer-systems-fig11.svg)

*A/B testing compares two versions on randomly split users.*


Choosing the right method depends on whether the team needs reasons (qualitative, moderated) or measurements (quantitative, A/B), and on where the users are (remote).

### QL3 · 5 marks

Explain the CIA triad of security with examples. Also describe security policies and best practices.

**Solution**

#### Security and the CIA triad

**Security** is the set of measures that protect information and systems from unauthorised access, use, disclosure, disruption, modification or destruction. It rests on three principles, the **CIA triad**.


![Triangle with confidentiality at the top, integrity at bottom left and availability at bottom right](images/unit-1-computer-systems-fig12.svg)

*The CIA triad.*


**Confidentiality:** only authorised people can view or use sensitive data. *Example:* a company encrypts credit card numbers, so a hacker who enters the database cannot read them without the key.

**Integrity:** data stays accurate and unaltered during storage, transmission and processing. *Example:* a digitally signed email contract proves the content has not been changed.

**Availability:** systems and data are usable when needed, even during failures or attacks. *Example:* a second server takes over immediately when one server fails.

#### Security policies and best practices

- Data protection policies: rules for handling, storing and transmitting sensitive data, such as encrypting customer data before transmission.
- Regular security audits: assessments to find vulnerabilities and check compliance, such as quarterly audits.
- Employee training and awareness: reduces human error, a common cause of breaches.
- Incident response planning: a plan to respond quickly and minimise damage.

The Target breach of 2013, caused by stolen vendor credentials, shows why these practices matter.

### QL4 · 5 marks

Explain the four principles of accessibility with examples.

**Solution**

**Accessibility** means designing technology so that everyone, including people with disabilities, can use it. Four principles (POUR) guide accessible design.

#### 1. Perceivability

All users must be able to perceive the information and interface components whatever their sensory abilities. *Examples:* alt text for images, read aloud by screen readers; captions and transcripts for audio and video, such as a captioned YouTube cooking tutorial.

#### 2. Operability

All users must be able to navigate and use the interface whatever their physical or motor abilities. *Examples:* complete keyboard navigation without a mouse; voice commands to control smart-home lights and thermostat.

#### 3. Understandability

Information and operation must be easy to understand. *Examples:* the FBR website explains tax filing in simple language; an event registration form highlights required fields and gives real-time instructions to correct mistakes.

#### 4. Robustness

Content must work with a wide range of devices and assistive technologies and remain accessible as technology changes. *Examples:* a website tested on Chrome, Firefox, Safari and Edge; a computer that accepts voice, touch, keyboard and mouse input.

#### Conclusion

Together with the key aspects of inclusivity, adaptability and compliance, these principles make sure no user is left behind.

### QL5 · 5 marks

Describe the types of disabilities and the accessibility solutions for each.

**Solution**

Inclusive technology must understand each type of disability and provide a tailored solution.

#### 1. Visual impairments

Blindness, low vision and colour blindness. Solutions make content perceivable by other means:

- Screen readers (JAWS, NVDA) convert text into speech or braille; they need semantic HTML and ARIA roles.
- High contrast modes in Windows, macOS and websites like BBC.
- Zoom functions in Chrome and Firefox magnify text and images.

#### 2. Hearing impairments

From partial hearing loss to complete deafness. Solutions give information visually or as text:

- Closed captions of dialogue and sound effects, as on YouTube.
- Transcripts of audio content, as for TED Talks.
- Sign language interpretation , as in Microsoft Teams calls and PTV News.

#### 3. Motor impairments

Difficulty using a mouse or keyboard. Solutions give alternative input methods:

- Voice recognition software such as Dragon NaturallySpeaking.
- Alternative input devices: adaptive keyboards, adaptive mice, eye-tracking systems.
- On-screen keyboards controlled by mouse, touch or other adaptive device.

Providing these solutions makes systems usable by everyone and meets accessibility standards.

### QL6 · 5 marks

Explain the factors to consider when recommending cybersecurity measures: efficiency, cost, privacy and ethics.

**Solution**

Cybersecurity measures must balance protection with user experience. Four factors decide whether a solution is effective and sustainable.

#### 1. Efficiency

Protect systems without significantly reducing productivity. *Solutions:* auto-save and backup (Google Docs saves to Drive in real time); password managers (LastPass, Bitwarden) autofill strong passwords.

#### 2. Cost

Get effective security within budget. *Solutions:* freemium software (Avast free antivirus); cloud-based security (Cloudflare firewall, no hardware to buy); open source tools (OWASP).

#### 3. Privacy

Handle personal data responsibly. *Solutions:* private browsing (incognito) on public computers; anonymisation and encryption of patient records; two-factor authentication (password plus phone code).


![Flow of six boxes: user enters password, server checks it, one-time code sent to phone, user types code, server checks code, access granted](images/unit-1-computer-systems-fig13.svg)

*Two-factor authentication.*


#### 4. Ethics

Respect user rights and keep trust through transparency and fairness. *Solutions:* user-friendly privacy settings (Facebook Privacy Checkup); accessible security such as voice recognition login for users with physical disabilities.

A good recommendation considers all four: it is fast to use, affordable, protects privacy and treats every user fairly.

### QL7 · 5 marks

Explain the common usability issues and how they can be avoided.

**Solution**

Usability issues frustrate users, cause errors and may make them abandon a product. Four common issues are:

#### 1. Complex interfaces

Too much information, too many options or complicated layouts. **Avoid:** simplify, prioritise core functions, remove unnecessary features, hide advanced options in menus. *Example:* PayPal simplified its app to show sending money and checking balance on the main screen.

#### 2. Inconsistent navigation

Menus and buttons change from one section to another, so users feel lost. **Avoid:** keep navigation uniform on every page, for example a fixed header or footer. *Example:* Amazon keeps its search bar and menu in the same place.

#### 3. Poor error messages

Unclear or technical messages with no guidance. **Avoid:** write clear, concise messages in plain language with steps to fix the problem. *Example:* "Please enter the date in the format MM/DD/YYYY" instead of "Error 150: Invalid input".

#### 4. Lack of accessibility

Users with visual, hearing or motor disabilities are excluded. **Avoid:** screen reader support, keyboard navigation, alt text and adjustable text size and contrast. *Example:* Apple's website offers high contrast mode and screen reader support.

Avoiding these issues through usability testing and user feedback leads to effective, efficient and satisfying systems.

## FBISE 2026 questions

Questions from the FBISE HSSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### Q2 · 2026 Annual I, Set B, MCQ 2 · 1 mark

Which principle of usability focuses on keeping design straightforward and avoiding unnecessary complexity?

- A. Accessibility
- **B. Simplicity** ← correct answer
- C. Feedback
- D. Learnability

**Why**

Simplicity means the design is as straightforward as possible, removing unnecessary complexity and focusing on core functions, like Google's homepage.

### Q3 · 2026 Annual I, Set B, MCQ 3 · 1 mark

In HCI, which element refers to the specific activities users need to perform using the system?

- A. Users
- B. Environment
- C. Interface
- **D. Tasks** ← correct answer

**Why**

Tasks are the specific activities users perform with the system, such as searching, adding to cart and paying on a shopping site.

### 2026 Annual I, Set B, Q.2 (i) · 1x3 = 3 marks

Write down the three key aspects of usability in system design.

**Solution**

One mark for each aspect with its meaning:

1. Effectiveness: the degree to which users can successfully complete their tasks using the device or system. Example: a user completes an online form without help.
2. Efficiency: the speed and minimal effort with which tasks can be done. Example: sending money in a few taps.
3. Satisfaction: the user's sense of comfort and positive experience while using the system. Example: users enjoy a clean app and return to it.

### 2026 Annual I, Set B, Q.2 (iii) OR · 1x3 = 3 marks

Why is efficiency an important factor when recommending cybersecurity measures? (Any three points)

**Solution**

Efficiency in cybersecurity means protecting systems **without significantly hindering user productivity**. It is important because:

1. Security that slows users down gets bypassed: if a measure is too slow or complicated, users find shortcuts (such as writing passwords on paper), which weakens security.
2. It protects productivity and saves time: auto-save and backup systems (for example Google Docs saving to Drive in real time) mean work is not lost in a crash or cyberattack and tasks need not be redone.
3. It makes strong security easy: password managers such as LastPass or Bitwarden store and autofill strong, unique passwords, so logging in is both quicker and more secure.

### 2026 Annual I, Set B, Q.2 (iv) OR · 3 marks

Why learnability is important in Human-Computer Interaction (HCI)? Briefly discuss.

**Solution**

**Learnability** is how easily new users can accomplish basic tasks the first time they use a system, without extensive guidance or prior experience.

**Why it is important:** many systems (banking apps, government websites, ticket machines) are used by a broad audience with different levels of technical skill. If a system is hard to learn, new users make errors, need training, feel frustrated and may abandon it. A learnable system makes users confident from the first interaction, reduces training and support costs, and increases adoption of the product.

**Example:** a mobile banking app lets a new user quickly learn to check the balance, transfer funds and view transaction history. Onboarding tutorials and interactive guides further improve learnability.

### 2026 Annual I, Set B, Q.2 (vii) · 1.5+1.5 = 3 marks

How two-factor authentication (2FA) enhances privacy and security for users? Briefly discuss.

**Solution**

**Two-factor authentication (2FA)** requires users to prove their identity with two different forms of identification, usually a password (something you know) and a one-time code sent to their phone (something you have).


![Flow of six boxes: user enters password, server checks it, one-time code sent to phone, user types code, server checks code, access granted](images/unit-1-computer-systems-fig14.svg)

*Steps of 2FA login.*


**Security (1.5):** even if an attacker steals or guesses the password, for example through phishing or a data leak, they cannot log in without the second factor on the user's phone. This adds an extra layer of protection against unauthorised access.

**Privacy (1.5):** because only the genuine user can open the account, personal emails, messages, photos and financial details stay private. The user is also alerted by an unexpected code when someone tries to use their password. *Example:* when logging into email, a user enters the password and then a code received by SMS.

### 2026 Annual I, Set B, Q.2 (viii) · 3 marks

What problem can arise when accessibility is ignored in system design?

**Solution**

When accessibility is ignored, the system is not designed for users with visual, hearing, motor or cognitive impairments. The problems are:

- Exclusion of users: a large part of potential users cannot use the system at all. For example, blind users cannot understand images without alt text, and deaf users miss information in videos without captions or in apps that use only sound alerts.
- Poor user experience and more errors: small text and low-contrast colours make reading hard; mouse-only controls stop users with motor impairments.
- Loss for the organisation: fewer customers, damaged reputation and possible legal action for not meeting accessibility standards.

### 2026 Annual I, Set B, Q.2 (x) OR · 3 marks

How can A/B testing improve a website's usability?

**Solution**

**A/B testing (split testing)** compares two versions of a website, A and B, by showing each version randomly to different users and measuring which performs better.


![Visitors split into Version A and Version B, results compared and the better version kept](images/unit-1-computer-systems-fig15.svg)

*A/B testing on a website.*


**How it improves usability:** it measures real users' behaviour, such as task completion, clicks, time taken, errors and sales, instead of relying on guesses. The version that users find easier and more effective is kept, and the process can be repeated for buttons, menus and page layouts, so the site improves step by step based on evidence.

**Example:** an online retailer shows two homepage layouts to random halves of its visitors; by comparing sales and engagement it keeps the layout that is more effective.

### 2026 Annual I, Set B, Q.2 (xiv) OR · 3 marks

Briefly discuss any method for improving Human Computer Interaction (HCI) with example.

**Solution**

**Method: User-Centred Design (UCD).** UCD is a design philosophy that places the end users at the core of the design process. It is iterative: user feedback is continuously gathered and integrated throughout the development cycle (understand users, design, build a prototype, test with users, and repeat). This makes the final product match users' needs, preferences and limitations, giving a more effective and satisfying experience.

**Example:** while developing educational software for schools, developers involve teachers and students from the beginning. Early testing shows that students prefer interactive quizzes over static reading material, so the design is changed, improving engagement and learning.

> **Tip**
> Any one of the five methods earns the marks: UCD, accessibility enhancements, simplifying user interfaces, improving performance, or error prevention and recovery.
>

### 2026 Annual I, Set B, Q.3 · 2.5+2.5 = 5 marks

Explain any two common problems that occur in Human-Computer Interaction (HCI). Also give one example of each.

**Solution**

#### 1. Interface issues (2.5 marks)

Poorly designed interfaces are among the most common HCI problems. The interface is the main way users interact with a system, so untidy layouts and unclear navigation paths make important features hard to find. This leads to confusion, inefficiency and more errors, and users may abandon the system.

**Example:** an e-commerce website has a crowded navigation menu with too many options. A user looking for electronics must search through a long list of unrelated categories and becomes frustrated. **Solution:** simplify the interface and group options into clear categories.

#### 2. Performance issues (2.5 marks)

Slow or unresponsive systems severely reduce usability. Users expect quick responses, and delays cause frustration and lower productivity. Causes include poor system optimisation, excessive resource use and network latency. When content loads slowly, users abandon tasks or switch to alternatives.

**Example:** an online banking app takes too long to load account information or to process a transaction and shows "Payment failed, retry payment". Users become impatient, worry about the safety of their money and stop using the app. **Solution:** optimise images and code and compress files to reduce load time.

> **Note**
> Accessibility challenges (for example missing alt text) and poor error handling and feedback (for example no message when an email field is wrong) are equally valid choices.
>

### Q1 · 2026 Annual I, Set D, MCQ 1 · 1 mark

Which of the following is a key aspect of usability?

- A. Confidentiality
- **B. Effectiveness** ← correct answer
- C. Encryption
- D. Availability

**Why**

The key aspects of usability are effectiveness, efficiency and satisfaction. Confidentiality and availability belong to the CIA triad of security, and encryption is a security method.

### Q2 · 2026 Annual I, Set D, MCQ 2 · 1 mark

Which factor in cybersecurity focuses on protecting personal data and handling it responsibly?

- A. Ethics
- B. Cost
- C. Efficiency
- **D. Privacy** ← correct answer

**Why**

The book defines privacy as ensuring that users' personal data is handled responsibly and securely. Ethics is about respecting user rights through transparent and fair practices.

### Q12 · 2026 Annual I, Set D, MCQ 12 · 1 mark

Which of the following is NOT a key component of usability in HCI?

- A. Learnability
- B. Efficiency
- C. Memorability
- **D. Confidentiality** ← correct answer

**Why**

The components of usability in HCI are learnability, efficiency, memorability, error handling and satisfaction. Confidentiality is a security principle.

### 2026 Annual I, Set D, Q.2 (i) · 3 marks

What is meant by the term "usability" in computing systems?

**Solution**

**Usability** is how easily, efficiently and satisfactorily users can interact with a device or system to achieve their goals. In HCI it is the extent to which a system can be used by specific users to achieve specified goals effectively. A system with high usability is easy to learn, simple to use and matches users' expectations.

It has three key aspects: **effectiveness** (users can complete their tasks), **efficiency** (tasks are done quickly with minimal effort) and **satisfaction** (users feel comfortable and positive).

**Example:** Google's homepage shows only a search box, so anyone can search immediately without confusion.

### 2026 Annual I, Set D, Q.2 (iii) OR · 1.5+1.5 = 3 marks

How encryption enhances security but can reduces usability? Give one example.

**Solution**

**Enhances security:** encryption converts data into a format that can be read only with a decryption key. Even if the data is stolen or intercepted during transmission, the attacker cannot read or misuse it, so confidentiality is protected.

**Reduces usability:** encrypting and decrypting takes processing time, so data access and processing can become slower. Managing encryption keys is complex and time-consuming, and a lost key can make data unreadable.

**Example:** a hospital encrypts patient records. The records are secure, but access may be slow, which can be a problem during an emergency when doctors need information immediately.

### 2026 Annual I, Set D, Q.2 (v) · 3 marks

How does error handling in Human-Computer Interaction (HCI) improve user trust and satisfaction?

**Solution**

**Error handling** is the system's ability to prevent errors, guide users in correcting them and help them recover from mistakes. It improves trust and satisfaction because:

- Prevention: real-time validation, autofill and confirmations ("Save changes before closing?") stop mistakes and data loss, so users feel safe using the system.
- Clear guidance: instead of letting users continue with faulty data, the system highlights the wrong field in red and explains what to fix, for example "Please enter a valid email address". Users are not left confused.
- Easy recovery: undo options and saved progress let users recover quickly and confidently. When things go wrong and the system still helps, users trust it and are satisfied.

**Example:** an airline booking site flags an invalid date or blank required field before payment.

### 2026 Annual I, Set D, Q.2 (vii) · 1x3 = 3 marks

Why is cost an important factor when recommending cybersecurity measures? Provide any three points.

**Solution**

The goal is to implement effective security **within budget**; cost decides the scope and scale of the measures. Three points:

1. Budgets are limited , especially for home users and small businesses. Freemium security software, such as Avast's free antivirus, gives essential protection without high costs.
2. Cloud-based security reduces upfront costs. A small business can use a cloud firewall such as Cloudflare instead of buying and maintaining its own expensive hardware.
3. Open source solutions are cost-effective. Tools such as those from OWASP give robust security features without large financial investment, reducing the need for expensive commercial software.

### 2026 Annual I, Set D, Q.2 (viii) · 1x3 = 3 marks

How can accessibility features improve usability for visually impaired users? Give three points.

**Solution**

1. Screen readers: tools such as JAWS, NVDA or VoiceOver read text and describe images (through alt text) aloud or in braille, so blind users can navigate websites, read messages and use apps independently.
2. High contrast modes: themes in Windows, macOS and websites such as BBC make text stand out against the background, so low-vision and colour-blind users can read easily.
3. Zoom and text enlargement: built-in zoom in Chrome and Firefox magnifies text and images, and large-button designs (such as TV remotes for the elderly) are easier to see and press.

These features make the system perceivable, so visually impaired users complete tasks effectively and with less effort.

### 2026 Annual I, Set D, Q.2 (xiv) OR · 2+1 = 3 marks

Briefly discuss one common problem that occurs in Human-Computer Interaction (HCI) with example.

**Solution**

**Problem: accessibility challenges (2 marks).** Many systems are not designed with accessibility in mind, because designers do not fully consider the needs of all users. As a result, people with visual, hearing, motor or cognitive impairments face barriers: they cannot perceive content, operate controls or understand instructions, so their experience is incomplete or impossible, and they are excluded.

**Example (1 mark):** a website without alternative text for images is inaccessible to blind users who rely on screen readers; they miss the information shown in the images. Similarly, an app that gives notifications only by sound is unusable for people with hearing impairments.

### 2026 Annual I, Set D, Q.3 · 2.5+2.5 = 5 marks

How efficiency and memorability in Human-Computer Interaction (HCI) contribute to creating effective and user-friendly systems? Explain. Provide one example of each as well.

**Solution**

#### Efficiency (2.5 marks)

**Efficiency** is how quickly and effectively users can perform tasks once they have learnt to use the system. An efficient system lets users reach their goals with minimal time and effort.

**Contribution:** efficient systems increase productivity, reduce effort and frustration, and let expert users work at speed. Features such as shortcut keys, customisable toolbars, fewer steps per task and fast response times make the system effective for daily and professional use.

**Example:** a graphic designer using Adobe Photoshop edits images, creates layouts and applies filters quickly through shortcut keys, customisable toolbars and responsive tools.

#### Memorability (2.5 marks)

**Memorability** is how easily users can remember how to use a system after a period of not using it. A memorable system lets returning users perform key tasks without relearning the interface.

**Contribution:** high memorability saves time for occasional users, reduces errors and support requests, and makes users confident to return. It is achieved through consistent design patterns, clear labels and a logical flow of steps.

**Example:** a user who files taxes on a tax website once a year can easily recall how to navigate, fill out the forms and submit them months later, because the design is consistent and clearly labelled.

> **Remember**
> Learnability is about first use, efficiency about speed after learning, and memorability about returning after a gap.
>

## Exam focus

1. Write the three key aspects of usability and explain the six principles of usability with examples. (short) Asked directly in 2026 (Set B Q.2 (i), Set D MCQ 1 and Q.2 (i)); principles also appear in MCQs. Go to answer
2. Explain the common problems in HCI with an example of each. (long) Asked in both 2026 sets: Set B Q.3 (5 marks) and Set D Q.2 (xiv) OR. Go to answer
3. Explain learnability, efficiency, memorability and error handling as components of usability in HCI. (long) Set D Q.3 (efficiency and memorability), Set B Q.2 (iv) OR (learnability) and Set D Q.2 (v) (error handling) in 2026. Go to answer
4. Describe the four elements of HCI: users, tasks, interface and environment. (long) Book ERQ 2 and SRQ 2; Set B MCQ 3 in 2026. Go to answer
5. Explain the methods for improving HCI, especially user-centred design. (short) Set B Q.2 (xiv) OR in 2026; book SRQs 5, 7 and 8. Go to answer
6. Discuss the trade-offs between usability and security (MFA, access control, encryption, updates). (long) Book ERQs 6 and 8; Set D Q.2 (iii) OR (encryption) in 2026. Go to answer
7. Explain efficiency, cost, privacy and ethics as factors when recommending cybersecurity measures. (short) 2026: Set B Q.2 (iii) OR (efficiency), Set D Q.2 (vii) (cost), Set D MCQ 2 (privacy), Set B Q.2 (vii) (2FA). Go to answer
8. Explain the types of usability testing, especially moderated versus unmoderated and A/B testing. (short) Book SRQ 3 and MCQ 3; Set B Q.2 (x) OR (A/B testing) in 2026. Go to answer
9. Explain accessibility, its POUR principles, and solutions for visual, hearing and motor impairments. (long) Set B Q.2 (viii) and Set D Q.2 (viii) in 2026; book ERQ 1 and SRQs 9 and 10. Go to answer
10. Explain the CIA triad with examples. (short) Core security definition; book exercise MCQ 4 tests confidentiality. Go to answer
11. Explain the ethical, social, economic and environmental implications of HCI. (long) Named in the unit's learning outcomes; book ERQ 3. Go to answer



---

# Computer Science, Class 12 — Computational thinking and algorithms

*Class 12 Computer Science, unit 2, book pages 40–58*


Part of **[Computer Science, Class 12](https://fbisefold.vercel.app/cs-12)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/cs-12/unit-2-computational-thinking-and-algorithms>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

This unit joins computational thinking (decomposition, pattern recognition, abstraction, algorithm design) with the data structures that algorithms work on: arrays, linked lists, stacks, queues, graphs and trees, including tree traversals and binary search trees. It then shows how to evaluate a computational solution for correctness, clarity and efficiency, using time and space complexity in Big O notation, with binary search, linear search and case studies as examples.

### Learning outcomes (2)

- Identify and apply complex algorithms on data structures such as trees and binary search.
- Understand and evaluate computational solutions in terms of efficiency, clarity and correctness.

## Intro Computational thinking and its four pillars · Often examined

**Computational thinking (CT)** is a problem-solving process based on the ideas of computer science. It lets us solve a big, complex problem by breaking it into small parts and then dealing with each part in a logical, step-by-step way. CT is not only for programmers. Doctors, engineers, business people and students use the same way of thinking in daily life.

- **Decomposition** — Breaking a problem into smaller, more manageable parts. Example: building a website is split into designing, coding, backend set-up and testing.
- **Pattern recognition** — Finding similarities or trends inside a problem or across similar problems, so that one solution can be reused. Example: noticing that every subject's marks are processed in the same way.
- **Abstraction** — Focusing on the important information and ignoring details that do not matter for the problem. Example: a map of bus routes shows stops and routes, not every building.
- **Algorithm design** — Writing clear, step-by-step instructions that solve the problem. Example: a fixed procedure that sorts numbers from smallest to largest.

#### Applying the four pillars

A school wants a program that prepares report cards from students' marks. Show how each pillar of computational thinking is used.

- Decomposition: split the job into parts: enter marks, calculate total and percentage for each student, assign a grade, print the report card.
- Pattern recognition: the same steps (add, average, grade) repeat for every student and every subject, so one routine can be used in a loop.
- Abstraction: keep only name, roll number and marks; ignore details such as a student's address or seat number, which are not needed for the result.
- Algorithm design: write the steps in order: for each student, total = sum of marks; percentage = total / maximum × 100; if percentage ≥ 80 then grade A+, and so on.

At HSSC-II level, CT is used for two jobs: to **design** algorithms and to **evaluate** them for **correctness**, **clarity** and **efficiency**. The choice of **data structure** strongly affects how well a solution performs, so this unit first studies data structures (2.1) and then how to evaluate solutions (2.2).

> **Remember**
> The four pillars in order: Decomposition, Pattern recognition, Abstraction, Algorithm design. A useful memory aid is
>
> D-P-A-A
>
> .
>

> **In the exam**
> When asked to explain a pillar, give the definition in one line and then a real example. Examiners give one mark for the definition and the rest for a correct, specific example.
>

## 2.1 Data structures · Often examined

A program works with data: marks, names, prices, messages. How that data is arranged in memory decides how quickly we can find, add or remove an item. A **data structure** is a way of organising and storing data so that it can be accessed and modified efficiently.

Data structures give a framework for managing data in programs. They decide how data is arranged in memory and so affect the speed of operations such as **insertion** (adding), **deletion** (removing) and **retrieval** (finding or reading). For example, an array gives quick access to any element by its index, while a linked list makes it easy to add and remove elements. The right choice (array, linked list, stack, queue, tree or graph) depends on the needs of the application and the operations it performs most often.

**Common ways to classify data structures (a helpful summary; the book introduces each structure separately).**

| Type | Meaning | Examples |
| --- | --- | --- |
| Linear | Elements are arranged one after another in a sequence | Array, linked list, stack, queue |
| Non-linear | Elements are arranged in a hierarchy or a network; one element can connect to many | Tree, graph |
| Static | Size is fixed when the structure is created | Array |
| Dynamic | Size can grow or shrink while the program runs | Linked list (and stacks or queues built on it) |

> **Intuition**
> Think of a data structure as the shelf system of a library. Books (data) are the same, but whether they are stacked in a pile, kept in a numbered row or arranged by subject decides how fast a librarian can find one.
>

## 2.1.1 Arrays · Often examined

An **array** is the simplest data structure. It stores a collection of elements of the **same type (and size)** in **contiguous** (side by side) memory locations. Each element is identified by an **index**. In Python and most languages the first index is 0.


![Seven boxes A to G side by side with memory addresses 100 to 106 above and indexes 0 to 6 below.](images/unit-2-computational-thinking-and-algorithms-fig01.svg)

*Fig. 2.1: An array of 7 elements. The elements sit in contiguous memory locations 100 to 106, and each is reached by its index 0 to 6.*


### Why arrays are efficient

- They need no extra data (metadata such as pointers) to store the elements, so no memory is wasted on links.
- Because the locations are contiguous, the address of any element can be calculated directly from its index. So any element can be reached in one step: this is called random (direct) access and takes O(1) time.

> address of A[i] = base address + i × size of one element
>

For Fig. 2.1 with 1 byte per element: address of A[4] = 100 + 4 × 1 = 104, which holds E.

### Limitations of arrays

- Fixed size: the size must be declared at the start. Resizing later is costly, because a new, larger array must be created and all elements shifted (copied) into it.
- Same type only: an array is not a good choice when the elements are of different types.
- Slow insertion and deletion in the middle: to insert at position i , all elements after i must move one place to the right.

### Types of arrays

- **One-dimensional (1-D) array** — Elements of the same type stored in a single row (list). An element is reached with **one** index, for example marks[3].
- **Two-dimensional (2-D) array** — Also called a **matrix**. Elements are stored as a table of rows and columns. An element is reached with **two** indexes, row and column, for example M[2][3].


![Six boxes holding 2, 4, 8, 12, 16, 18 with indexes 0 to 5 below.](images/unit-2-computational-thinking-and-algorithms-fig02.svg)

*Fig. 2.2: A one-dimensional (1-D) array. One index is enough to reach an element, for example marks[3] is 12.*

  

![A 4 by 5 grid holding 1 to 20 with row indexes 0 to 3 on the left and column indexes 0 to 4 on top; the cell at row 2 column 3 (value 14) is shaded.](images/unit-2-computational-thinking-and-algorithms-fig03.svg)

*Fig. 2.3: A two-dimensional (2-D) array (matrix) of 4 rows and 5 columns. Two indexes, row and column, are needed to reach an element.*


### Arrays in Python

Python's built-in **list** is used as an array. A 2-D array is a list of lists. (Python lists can hold mixed types, but for array work we keep one type.)

**Creating and accessing 1-D and 2-D arrays (lists) in Python.**
```python
marks = [2, 4, 8, 12, 16, 18]          # 1-D array
print("marks[3] =", marks[3])          # direct access by index
marks[0] = 5                           # modify an element
print("Updated:", marks)

M = [[1, 2, 3, 4, 5],                  # 2-D array: 4 rows, 5 columns
     [6, 7, 8, 9, 10],
     [11, 12, 13, 14, 15],
     [16, 17, 18, 19, 20]]
print("M[2][3] =", M[2][3])            # row 2, column 3
for row in M:                          # traverse row by row
    print(row)
```

**Output**
```text
marks[3] = 12
Updated: [5, 4, 8, 12, 16, 18]
M[2][3] = 14
[1, 2, 3, 4, 5]
[6, 7, 8, 9, 10]
[11, 12, 13, 14, 15]
[16, 17, 18, 19, 20]
```

> **Common mistake**
> Indexes start at 0, so the 4th element is marks[3], not marks[4]. The last index of an array of
>
> n
>
> elements is
>
> n − 1
>
> . Using index
>
> n
>
> gives an \"index out of range\" error.
>

## 2.1.2 Linked lists · Often examined

In an array the elements sit next to each other. In a **linked list** they can be anywhere in memory; each element remembers where the next one is. A linked list is a data structure in which elements, called **nodes**, are connected using **pointers**. Each node stores a value and a pointer, which is the reference (memory address) of the next node in the sequence. The first node is reached through a pointer called **head**.

### Advantages of linked lists

- Dynamic size: no need to declare the size at the start; the list grows and shrinks as nodes are added or removed.
- Easy insertion and deletion at any position: only a few pointers are changed; no elements are shifted as in an array.
- They can store different types of data, and memory is allocated only when a node is needed.

### Disadvantages

- No random access: to reach the 50th node we must start at head and follow 49 links, so access takes O(n) time.
- Extra memory is used for the pointer(s) in every node.


![Left: a node with boxes data and next. Right: a node with boxes prev, data and next.](images/unit-2-computational-thinking-and-algorithms-fig04.svg)

*Fig. 2.5 and 2.7: A singly linked list node has 2 parts (data, next). A doubly linked list node has 3 parts (prev, data, next).*


### Singly linked list

The basic type. Each node has **two** parts: the **data** to be stored and a reference to the **next** node. The last node's next pointer is **NULL** (in Python, None) because it does not refer to any node. Traversal is possible in one direction only (forward).


![Head arrow into node A, then arrows from A to B to C to D, and from D to the word NULL.](images/unit-2-computational-thinking-and-algorithms-fig05.svg)

*Fig. 2.6: A singly linked list. Each node points to the next one; the last node points to NULL.*


### Doubly linked list

More complex than a singly linked list but more useful. Each node has **three** parts: a reference to the **previous** node, the **data**, and a reference to the **next** node. The major advantage is that the list can be traversed in **both directions**. The prev of the first node and the next of the last node are NULL.


![Three nodes 1, 2, 3 with arrows in both directions between neighbours; NULL at both ends.](images/unit-2-computational-thinking-and-algorithms-fig06.svg)

*Fig. 2.8: A doubly linked list. Each node points forward (next) and backward (prev). The prev of the first node and the next of the last node are NULL.*


### Circular linked list

A linked list in which the nodes form a circle (loop). The last node does not point to NULL; it points back to the **first** node. So a traversal never reaches NULL, and it must stop when it comes back to the starting node. A circular list can be made from either a singly or a doubly linked list. In a **circular doubly linked list**, the next of the last node points to the first node and the prev of the first node points to the last node.


![Three nodes 10, 20, 30 linked left to right, and a long arrow from node 30 back around to node 10.](images/unit-2-computational-thinking-and-algorithms-fig07.svg)

*Fig. 2.9: A circular (singly) linked list. The next pointer of the last node goes back to the first node, so traversal never reaches NULL.*


> **In real life**
> Circular lists suit jobs that repeat in rounds: a music playlist on repeat, or an operating system giving each running program a turn of CPU time (round-robin scheduling).
>

**Comparison of linked list types**

| Point | Singly | Doubly | Circular |
| --- | --- | --- | --- |
| Parts of a node | data, next | prev, data, next | data, next (or prev, data, next) |
| Direction of traversal | Forward only | Forward and backward | Round and round |
| Last node points to | NULL | NULL (next) | The first node |
| Memory per node | Less | More (two pointers) | Same as the type it is built on |

**Array versus linked list**

| Array | Linked list |
| --- | --- |
| Fixed size, declared at the start | Dynamic size, grows and shrinks |
| Contiguous memory | Nodes anywhere in memory, joined by pointers |
| Random access by index in O(1) | Sequential access from head in O(n) |
| Insertion or deletion in the middle needs shifting | Insertion or deletion only changes pointers |
| No extra memory for links | Extra memory for each pointer |

### A singly linked list in Python

**Singly linked list with insertion, deletion and traversal.**
```python
class Node:
    def __init__(self, data):
        self.data = data      # value stored in the node
        self.next = None      # reference to the next node (None = NULL)

class LinkedList:
    def __init__(self):
        self.head = None

    def insert_at_beginning(self, data):
        node = Node(data)
        node.next = self.head     # new node points to old first node
        self.head = node          # head now points to the new node

    def append(self, data):
        node = Node(data)
        if self.head is None:
            self.head = node
            return
        cur = self.head
        while cur.next is not None:   # walk to the last node
            cur = cur.next
        cur.next = node

    def delete(self, value):
        cur, prev = self.head, None
        while cur is not None and cur.data != value:
            prev, cur = cur, cur.next
        if cur is None:
            return                    # value not found
        if prev is None:
            self.head = cur.next      # deleting the first node
        else:
            prev.next = cur.next      # bypass the deleted node

    def display(self):
        cur, items = self.head, []
        while cur is not None:
            items.append(str(cur.data))
            cur = cur.next
        print(" -> ".join(items + ["NULL"]))

ll = LinkedList()
for x in ["B", "C", "D"]:
    ll.append(x)
ll.insert_at_beginning("A")
ll.display()
ll.delete("C")
ll.display()
```

**Output**
```text
A -> B -> C -> D -> NULL
A -> B -> D -> NULL
```

> **Tip**
> Notice that delete(\"C\") only changed one pointer (B's next now points to D). No element was shifted. This is why insertion and deletion are easier in a linked list than in an array.
>

## 2.1.3 Stacks · Often examined

Think of a pile of plates. You put a new plate on the top and you also take a plate from the top. A **stack** is a linear data structure that follows the **LIFO (Last-In, First-Out)** principle: the element added most recently is the first one to be removed. All operations take place at one end, called the **top**. This makes a stack simple, and it is useful for algorithms that must manage tasks in a specific (reverse) order. A stack is memory efficient; its size may be fixed (array based) or dynamic (linked list based), depending on the implementation.

- **Push** — Add a new element at the top of the stack.
- **Pop** — Remove the existing element from the top of the stack (and return it).
- **Top (peek)** — Return the top element without removing it.
- **IsEmpty** — Check whether the stack is empty.
- **IsFull** — Check whether the stack is full (for a fixed-size stack).


![Left stack holds A, B, C with C just pushed on top. Right stack holds A, B after C has been popped out; B is now the top.](images/unit-2-computational-thinking-and-algorithms-fig08.svg)

*Fig. 2.11: Stack operations. push(C) places C on the top; pop() removes the top element C, so B becomes the new top. Both work only at the top (LIFO).*


> **Common mistake**
> Popping from an empty stack is an error called
>
> stack underflow
>
> . Pushing onto a full fixed-size stack is
>
> stack overflow
>
> . That is why IsEmpty is checked before Pop and IsFull before Push.
>

### Stack in Python

**An array (list) based stack with a fixed capacity.**
```python
class Stack:
    def __init__(self, capacity):
        self.items = []
        self.capacity = capacity

    def is_empty(self):
        return len(self.items) == 0

    def is_full(self):
        return len(self.items) == self.capacity

    def push(self, x):
        if self.is_full():
            print("Stack overflow: cannot push", x)
        else:
            self.items.append(x)          # add at the top (end of list)

    def pop(self):
        if self.is_empty():
            print("Stack underflow")
            return None
        return self.items.pop()           # remove from the top

    def top(self):
        return None if self.is_empty() else self.items[-1]

s = Stack(3)
s.push("A"); s.push("B"); s.push("C")
s.push("D")                               # stack is full
print("Stack:", s.items, " top =", s.top())
print("Popped:", s.pop())
print("Stack:", s.items, " top =", s.top())
```

**Output**
```text
Stack overflow: cannot push D
Stack: ['A', 'B', 'C']  top = C
Popped: C
Stack: ['A', 'B']  top = B
```

### Applications of stacks

- Undo in text editors and the back button of a web browser (the last action or page is undone first).
- Function calls and recursion: the computer keeps a call stack; the most recent call finishes first.
- Reversing a word or list, and checking balanced brackets in expressions.
- Depth-first search (DFS) in graphs and trees uses a stack.

## 2.1.4 Queues · Often examined

Think of students standing in a line at the canteen. The student who came first is served first, and new students join at the back. A **queue** is a linear data structure that follows the **FIFO (First-In, First-Out)** principle: the first element added is the first one removed. Unlike a stack, a queue works at **two ends**: new elements are added at the **rear** (back or tail) and elements are removed from the **front** (head). It is useful for tasks that must be processed in the order they arrive.

- **Enqueue** — Add a new element at the end (back, tail or rear) of the queue.
- **Dequeue** — Remove the existing element from the start (front or head) of the queue.
- **Front (peek)** — Return the front element without removing it.
- **IsEmpty** — Check whether the queue is empty.
- **IsFull** — Check whether the queue is full (for a fixed-size queue).


![Row of boxes 3 to 8; element 2 leaving from the front on the left and element 9 joining at the rear on the right.](images/unit-2-computational-thinking-and-algorithms-fig09.svg)

*Fig. 2.12: A queue. New elements join at the rear (enqueue 9); elements leave from the front (dequeue 2). The first in is the first out (FIFO).*


### Queue in Python

Python's collections.deque removes from the front in O(1) time, so it is the usual way to build a queue.

**Queue operations with collections.deque.**
```python
from collections import deque

q = deque()
for job in ["Print A", "Print B", "Print C"]:
    q.append(job)                  # enqueue at the rear
print("Queue:", list(q))
print("Front:", q[0])              # peek at the front
print("Dequeued:", q.popleft())    # dequeue from the front
q.append("Print D")
print("Queue:", list(q))
print("Is empty?", len(q) == 0)
```

**Output**
```text
Queue: ['Print A', 'Print B', 'Print C']
Front: Print A
Dequeued: Print A
Queue: ['Print B', 'Print C', 'Print D']
Is empty? False
```

### Applications of queues

- Scheduling: the CPU and printers serve jobs in the order they arrive (print queue).
- Buffering: keyboard input, video streaming and network packets are held in a queue until they are processed.
- Breadth-first search (BFS) in graphs uses a queue.
- Real life: customers at a bank counter, calls waiting at a call centre.

### Stack versus queue

**Stack versus queue**

| Point | Stack | Queue |
| --- | --- | --- |
| Principle | LIFO: last in, first out | FIFO: first in, first out |
| Ends used | One end (top) for both adding and removing | Two ends: add at rear, remove at front |
| Add operation | Push | Enqueue |
| Remove operation | Pop | Dequeue |
| Peek operation | Top | Front |
| Used in | Undo, back button, recursion, DFS | Scheduling, buffering, print queue, BFS |
| Real-life example | Pile of plates or books | Line of people at a ticket window |

## 2.1.5 Graphs

A road map shows cities joined by roads. A **graph** is a non-linear data structure made of **nodes (vertices)** connected to each other by **edges**. Graphs model complex relationships and networks: friends in a social network, cities and roads, computers in a network. They are used in network analysis, finding **shortest paths** (for example **Dijkstra's algorithm**) and checking connectivity.


![Six numbered circles: 5 joined to 3; 3 joined to 1 and 4; 1 and 4 joined to 2; 2 joined to 6.](images/unit-2-computational-thinking-and-algorithms-fig10.svg)

*Fig. 2.13: A graph with 6 vertices (nodes 1 to 6) joined by 6 edges.*


### Basic operations on a graph

- **Add vertex** — Add a new node to the graph.
- **Add edge** — Create a connection between two nodes.
- **Remove vertex or edge** — Delete a node or an edge from the graph.
- **Traversal** — Visit the nodes of the graph in a specific order, for example breadth-first search (BFS) or depth-first search (DFS).

### Types of graphs

- **Connected graph** — A graph in which at least one path exists between every pair of nodes. Starting from any node you can reach any other node.
- **Directed graph** — A graph whose edges have a direction, shown by arrows. An edge from 1 to 0 lets you go from 1 to 0 but not back, unless there is also an edge from 0 to 1.


![Two five-vertex graphs. The left one has plain lines; the right one has arrows such as 1 to 0, 0 to 3, 3 to 4 and 4 to 0.](images/unit-2-computational-thinking-and-algorithms-fig11.svg)

*Fig. 2.14 and 2.15: (a) a connected graph: every vertex can be reached from every other vertex. (b) a directed graph: each edge has a direction shown by an arrow.*


> **Note**
> The book calls these the two primary types. Strictly, they answer two different questions: a graph is either
>
> connected or disconnected
>
> (can every node be reached?), and either
>
> directed or undirected
>
> (do edges have a direction?). A graph can be both connected and directed. A
>
> weighted graph
>
> also stores a number (distance, cost) on each edge; Dijkstra's algorithm uses weights.
>

### Storing and traversing a graph in Python

A graph is commonly stored as an **adjacency list**: for each vertex, a list of its neighbours. BFS visits nodes level by level using a **queue**; DFS goes as deep as possible first using a **stack** (here, recursion).

**Adjacency list, breadth-first search (queue) and depth-first search (stack) for the graph of Fig. 2.13.**
```python
from collections import deque

graph = {                      # adjacency list of Fig. 2.13
    1: [3, 2],
    2: [1, 4, 6],
    3: [5, 1, 4],
    4: [3, 2],
    5: [3],
    6: [2],
}

def bfs(start):
    visited, order = {start}, []
    q = deque([start])
    while q:
        v = q.popleft()            # dequeue
        order.append(v)
        for n in graph[v]:
            if n not in visited:
                visited.add(n)
                q.append(n)        # enqueue
    return order

def dfs(v, visited=None):
    if visited is None:
        visited = []
    visited.append(v)
    for n in graph[v]:
        if n not in visited:
            dfs(n, visited)        # recursion uses the call stack
    return visited

print("BFS from 5:", bfs(5))
print("DFS from 5:", dfs(5))
```

**Output**
```text
BFS from 5: [5, 3, 1, 4, 2, 6]
DFS from 5: [5, 3, 1, 2, 4, 6]
```

> **In real life**
> Google Maps treats junctions as vertices and roads as weighted edges and runs a shortest-path algorithm such as Dijkstra's. A social network treats people as vertices and friendships as edges.
>

## 2.1.6 Trees and binary search trees · Often examined

A family tree or the folders on your computer have one item at the top that branches into more items below. A **tree** is a non-linear data structure that represents a **hierarchy** of nodes. Each node consists of a **value** and **pointers to its children**.

- **Root** — The topmost node of the tree. It has no parent.
- **Parent and child** — Directly connected nodes form a parent-child relationship: the higher node is the parent and the lower node is the child.
- **Leaf node** — A node that has no child.
- **Edge** — The link (relationship) between two nodes.
- **Siblings** — Nodes that have the same parent.
- **Level** — The distance of a node from the root; the root is at level 0.
- **Subtree** — A node together with all of its descendants; it is itself a tree.
- **Height** — The number of edges on the longest path from the root to a leaf.


![Tree with root A; A has children B and C; B has D and E; C has F, G, H; D has I and J; E has K. Levels 0 to 3 are marked on the right.](images/unit-2-computational-thinking-and-algorithms-fig12.svg)

*Fig. 2.16: Tree terms. A is the root (level 0). D is the parent of I and J, which are its children. F, G and H are siblings. Nodes with no children (I, J, K, F, G, H) are leaves.*


Trees are important for understanding complex relationships between data, and they are the base of many advanced data structures. In computer science, the **directory (folder) structure** of an operating system and the **tag structure of an HTML page** are the best examples of trees.

### Basic operations on trees

- **Insertion** — Add a new node at a specified location in the tree.
- **Deletion** — Remove an existing node.
- **Search** — Find a specific node in the tree.
- **Traversal** — Visit all nodes of the tree in a specific order (in-order, pre-order, post-order).

### Binary tree and binary search tree (BST)

A **binary tree** is a tree in which every node has **at most two** children, called the **left child** and the **right child**. A **binary search tree (BST)** is a binary tree with an ordering rule: for every node, all keys in its **left** subtree are **smaller** than the node's key and all keys in its **right** subtree are **larger**. This rule is what makes searching fast: at each node we compare once and go only left or only right, like binary search on a sorted list.


![BST with root 50; left child 30 (children 20, 40); right child 70 (children 60, 80).](images/unit-2-computational-thinking-and-algorithms-fig13.svg)

*A binary search tree (BST) built by inserting 50, 30, 70, 20, 40, 60, 80. Every left subtree holds smaller keys and every right subtree holds larger keys.*


#### Searching a BST

Search for 60 in the BST above and count the comparisons.

1. Compare 60 with the root 50: 60 > 50, so go right.
2. Compare 60 with 70: 60 < 70, so go left.
3. Compare 60 with 60: equal, so the key is found.

found in 3 comparisons (out of 7 nodes)

**Building a BST and searching it. The result shows (found, number of comparisons).**
```python
class Node:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def insert(root, key):
    if root is None:
        return Node(key)
    if key < root.key:
        root.left = insert(root.left, key)     # smaller keys go left
    else:
        root.right = insert(root.right, key)   # larger keys go right
    return root

def search(root, key):
    steps = 0
    while root is not None:
        steps += 1
        if key == root.key:
            return True, steps
        root = root.left if key < root.key else root.right
    return False, steps

root = None
for k in [50, 30, 70, 20, 40, 60, 80]:
    root = insert(root, k)
print("Search 60:", search(root, 60))
print("Search 45:", search(root, 45))
```

**Output**
```text
Search 60: (True, 3)
Search 45: (False, 3)
```

> **Remember**
> In a balanced BST each comparison discards about half of the remaining nodes, so search takes about
>
> log_{2} n
>
> steps, that is
>
> O(log n)
>
> . If keys are inserted already sorted (10, 20, 30, ...), the tree becomes a straight line and search falls to
>
> O(n)
>
> .
>

## 2.1.6 Tree traversal · Often examined

**Tree traversal** means visiting every node of a tree exactly once in a systematic order. There are several methods and each has a different purpose. For binary trees the three common **depth-first** methods differ only in **when the root is visited**: before, between or after its two subtrees.

**The three depth-first traversals of a binary tree**

| Traversal | Order of operations | Memory aid |
| --- | --- | --- |
| In-order | 1. Traverse the left subtree. 2. Visit the root. 3. Traverse the right subtree. | Left, Root, Right (root in the middle) |
| Pre-order | 1. Visit the root. 2. Traverse the left subtree. 3. Traverse the right subtree. | Root, Left, Right (root first: pre) |
| Post-order | 1. Traverse the left subtree. 2. Traverse the right subtree. 3. Visit the root. | Left, Right, Root (root last: post) |


![Binary tree: 1 has children 2 and 3; 2 has children 4 and 5; 3 has a right child 6. The three traversal orders are listed at the right.](images/unit-2-computational-thinking-and-algorithms-fig14.svg)

*Fig. 2.17 to 2.19: The binary tree used by the book for the three depth-first traversals, with the order in which each traversal visits the nodes.*


### In-order traversal (Fig. 2.17)

Start at root 1 and go down the left side to the leftmost node 4. Visit 4, then its parent 2, then 2's right child 5. The left subtree of 1 is finished, so visit 1, then traverse its right subtree: 3 has no left child, so visit 3, then 6. Order: **4, 2, 5, 1, 3, 6**. In-order is often used with **binary search trees**, because it visits the keys in **ascending (sorted) order**.

### Pre-order traversal (Fig. 2.18)

Visit the root 1 first, then the whole left subtree in pre-order (2, then 4, then 5), then the right subtree (3, then 6). Order: **1, 2, 4, 5, 3, 6**. Pre-order is useful when we must work with a node **before its children**, for example to copy a tree or to print a folder before the files inside it.

### Post-order traversal (Fig. 2.19)

Finish the left subtree (4, 5, then 2), then the right subtree (6, then 3), and visit the root 1 last. Order: **4, 5, 2, 6, 3, 1**. Post-order is used for **deleting nodes or freeing memory**, because it processes the children before their parent; it is also used to find the total size of a folder.


![Binary tree: 1 has children 2 and 3; 2 has 4 and 5; 3 has 6 and 7. The three traversal orders are listed at the right.](images/unit-2-computational-thinking-and-algorithms-fig15.svg)

*Fig. 2.20: A complete binary tree of 7 nodes and its in-order, pre-order and post-order traversals.*


#### Fig. 2.20: a tree of 7 nodes

Write the in-order, pre-order and post-order traversals of the tree in Fig. 2.20.

1. In-order (L, Root, R): left subtree of 1 gives 4, 2, 5; then 1; right subtree gives 6, 3, 7. Result: 4, 2, 5, 1, 6, 3, 7.
2. Pre-order (Root, L, R): 1; then 2, 4, 5; then 3, 6, 7. Result: 1, 2, 4, 5, 3, 6, 7.
3. Post-order (L, R, Root): 4, 5, 2; then 6, 7, 3; then 1. Result: 4, 5, 2, 6, 7, 3, 1.

### Traversals in Python

**Recursive in-order, pre-order and post-order traversals of the book's tree.**
```python
class Node:
    def __init__(self, key, left=None, right=None):
        self.key, self.left, self.right = key, left, right

def inorder(n):
    if n:
        inorder(n.left); print(n.key, end=" "); inorder(n.right)

def preorder(n):
    if n:
        print(n.key, end=" "); preorder(n.left); preorder(n.right)

def postorder(n):
    if n:
        postorder(n.left); postorder(n.right); print(n.key, end=" ")

# tree of Fig. 2.17 to 2.19
root = Node(1, Node(2, Node(4), Node(5)), Node(3, None, Node(6)))
print("In-order:  ", end=" "); inorder(root); print()
print("Pre-order: ", end=" "); preorder(root); print()
print("Post-order:", end=" "); postorder(root); print()
```

**Output**
```text
In-order:   4 2 5 1 3 6
Pre-order:  1 2 4 5 3 6
Post-order: 4 5 2 6 3 1
```

> **Tip**
> A quick check: in pre-order the
>
> first
>
> node is always the root; in post-order the
>
> last
>
> node is always the root; in in-order the root sits
>
> between
>
> its left and right subtrees.
>

> **Note**
> Besides these depth-first methods there is
>
> level-order (breadth-first)
>
> traversal, which visits the tree level by level (1, 2, 3, 4, 5, 6 for Fig. 2.17) using a queue.
>

## 2.1 How data structures support computational thinking

- Problem decomposition: different data structures help break a problem into manageable parts, which makes algorithms easier to design and implement.
- Efficiency considerations: they show trade-offs between operations, for example fast access (array) versus fast insertion (linked list), which helps us choose the most suitable structure for a problem.
- Algorithmic thinking: understanding these structures helps in developing and analysing algorithms, and improves problem solving by choosing the right tool for each task.

So data structures are not just containers for data; they shape the way we think about a problem and design its algorithm.

**Choosing a data structure**

| Need of the problem | Suitable structure | Reason |
| --- | --- | --- |
| Fast access to the ith item | Array | Direct access by index |
| Frequent insertion and deletion, unknown size | Linked list | Only pointers change; dynamic size |
| Undo, back button, reversing | Stack | LIFO order |
| Serve requests in arrival order | Queue | FIFO order |
| Hierarchy (folders, HTML tags), fast search | Tree or BST | Parent-child structure; search in O(log n) when balanced |
| Networks, routes, friendships | Graph | Any node can connect to any other |

## 2.2, 2.2.1 Evaluating computational solutions: correctness · Often examined

There is usually more than one algorithm for a problem. To decide which one is better we evaluate it against three criteria: **correctness** (does it give the right answer?), **clarity** (is it easy to understand?) and **efficiency** (does it use little time and memory?).

### Correctness

An algorithm is **correct** if it produces the expected output for **all valid inputs**. To check correctness we run it on many **test cases** that cover different situations, including **edge cases**: unusual or boundary inputs such as an empty list, a list with one element, repeated values, negative numbers or zero.

#### Example 1: bubble sort

Check the correctness of bubble sort. Test case: the unsorted array [5, 2, 9, 1, 5, 6] should become [1, 2, 5, 5, 6, 9].

**Bubble sort** repeatedly compares neighbouring elements and swaps them if they are in the wrong order. After each pass the largest remaining element \"bubbles\" to its correct place at the end.

**Bubble sort tested on the book's case and on edge cases.**
```python
def bubble_sort(arr):
    a = arr[:]                          # work on a copy
    n = len(a)
    for i in range(n - 1):              # passes
        for j in range(n - 1 - i):      # compare neighbours
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]   # swap
    return a

tests = [
    ([5, 2, 9, 1, 5, 6], [1, 2, 5, 5, 6, 9]),   # book's test case
    ([], []),                                   # edge case: empty
    ([7], [7]),                                 # edge case: one element
    ([3, 2, 1], [1, 2, 3]),                     # reverse order
    ([-4, 0, -9, 2], [-9, -4, 0, 2]),           # negative numbers
]
for data, expected in tests:
    result = bubble_sort(data)
    print(data, "->", result, "PASS" if result == expected else "FAIL")
```

**Output**
```text
[5, 2, 9, 1, 5, 6] -> [1, 2, 5, 5, 6, 9] PASS
[] -> [] PASS
[7] -> [7] PASS
[3, 2, 1] -> [1, 2, 3] PASS
[-4, 0, -9, 2] -> [-9, -4, 0, 2] PASS
```

Because it gives the sorted array for all these cases, including the edge cases, bubble sort can be considered correct.

#### Example 2: binary search

Given the sorted array [1, 2, 3, 4, 5] and the search key 3, binary search should return index 2 (zero-based indexing). How do we verify its correctness?

Test it with keys that exist (first, middle and last positions), keys that do not exist (smaller than all, larger than all, in between), and arrays of different sizes including an empty array. The full program and its tests are in the binary search section below.

> **In the exam**
> For \"What is correctness? Give an example\": define correctness (expected output for all valid inputs), mention test cases and edge cases, then give one example with a concrete input and expected output, such as bubble sort on [5, 2, 9, 1, 5, 6] giving [1, 2, 5, 5, 6, 9].
>

## 2.2.2 Clarity

An algorithm is **clear** if its steps are logically structured and easy to understand. Clear code is easier to check, debug, modify and share with other programmers.

### How to make an algorithm clear

- Use descriptive names for variables and functions (total_marks, not tm).
- Order the steps logically , one task per step.
- Add documentation and comments that explain what the code does.
- Use proper indentation and simple, standard constructs instead of clever one-line tricks.

Example: two Python functions that calculate the factorial of a number.

**Both functions are correct, but the first is clearer.**
```python
# Case 1: clear code
def factorial(n):
    if n == 0:
        return 1
    else:
        return n * factorial(n - 1)

# Case 2: less clear code
def fct(n):
    return 1 if n == 0 else n * fct(n - 1)

print(factorial(5), fct(5))
```

**Output**
```text
120 120
```

Both give 120 for 5!, so both are correct. The first case is easier to read: the name factorial tells what the function does and the condition if n == 0 is written clearly on its own line. The second case uses a short name (fct) and a **ternary operator** on one line; it is valid but less understandable for someone new to the code.

> **Remember**
> Clarity does not change the output or the speed. It affects how easily
>
> people
>
> can read, check and maintain the algorithm.
>

## 2.2.3 Efficiency: time complexity, space complexity and Big O · Often examined

**Efficiency** refers to how well an algorithm uses computer resources, mainly **time** and **memory**. It is usually expressed using **Big O notation**, for example O(n), O(log n), O(n^{2}). Here n is the **input size**: the size of the problem, such as the number of items in a list.

- **Time complexity** — A measure of the execution time of an algorithm with respect to the size of its input. It is estimated by counting the basic steps (comparisons, assignments) the algorithm performs as n grows, not by using a stopwatch, because real time depends on the computer.
- **Space complexity** — A measure of the amount of memory an algorithm uses with respect to the size of its input (extra variables, arrays, recursion stack).
- **Worst case** — The input that makes the algorithm do the most work. For searching an array one by one, the worst case is when the item is at the last index or not present.
- **Big O notation** — A notation that gives an upper bound of an algorithm's running time or space as the input grows. It describes the efficiency under the most challenging (worst-case) conditions and ignores constants and smaller terms.

**Time complexity versus space complexity**

| Point | Time complexity | Space complexity |
| --- | --- | --- |
| Measures | Running time (number of steps) | Memory used |
| Depends on | Loops, comparisons, recursive calls | Extra variables, data structures, recursion depth |
| Linear search | O(n) | O(1) |
| Binary search (recursive) | O(log n) | O(log n) |
| Aim | Fewer steps | Less memory |

### Common Big O notations

**Common Big O classes, from fastest to slowest**

| Notation | Name | Meaning | Example |
| --- | --- | --- | --- |
| O(1) | Constant time | Time does not change with input size | Accessing an array element by index, push or pop on a stack |
| O(log n) | Logarithmic time | Time grows very slowly; each step halves the search space | Binary search, looking up a word in a dictionary |
| O(n) | Linear time | Time grows in proportion to n; double the input, double the time | A loop over every element, linear search |
| O(n log n) | Linearithmic time | Linear times logarithmic growth; the problem is split into parts and each part processed | Merge sort, quick sort (average) |
| O(n^{2}) | Quadratic time | Nested loops compare each element with every other; double the input, four times the time | Bubble sort, selection sort |

> **Note**
> The book's example for
>
> O(1)
>
> says that \"finding a given member in a list\" takes the same time for 10 or 10,000 entries. That is not correct: searching a list for a value needs
>
> O(n)
>
> time. The correct
>
> O(1)
>
> example is
>
> accessing an element by its index
>
> (for example marks[3]), which takes the same time whatever the list size.
>


![Growth of common running times](images/unit-2-computational-thinking-and-algorithms-fig16.svg)

*Number of steps against input size n . O ( 1 ) (dashed line) stays flat, O ( lo g n ) grows very slowly, O ( n ) grows in a straight line, while O ( n lo g n ) and O ( n 2 ) rise steeply.*


**How the number of steps grows with n for each class.**
```python
import math
print(f"{'n':>6} {'log2 n':>7} {'n log2 n':>9} {'n^2':>10}")
for n in [10, 100, 1000, 10000]:
    print(f"{n:>6} {math.log2(n):>7.1f} {n * math.log2(n):>9.0f} {n * n:>10}")
```

**Output**
```text
     n  log2 n  n log2 n        n^2
    10     3.3        33        100
   100     6.6       664      10000
  1000    10.0      9966    1000000
 10000    13.3    132877  100000000
```

The table shows why efficiency matters for large inputs: for 10,000 items an O(log n) algorithm needs about 13 steps, an O(n) algorithm 10,000 steps and an O(n^{2}) algorithm 100 million steps.

> **Common mistake**
> Do not confuse \"efficient\" with \"fast on my computer\". Big O compares how the work
>
> grows
>
> with
>
> n
>
> ; an
>
> O(n^{2})
>
> algorithm may be quick for 10 items but becomes impractical for a million.
>

## 2.2.3 Example 1: binary search · Often examined

**Binary search** locates a target value in a **sorted** array by repeatedly dividing the search interval in half. It is a **divide and conquer** algorithm.

### Algorithm steps

1. Start by examining the number in the centre (middle) of the list.
2. Check whether this middle number equals the one we are looking for.
3. If it matches, we have located the number.
4. If the target is smaller (on the left part of the list), repeat the process on the left half, ignoring the right half.
5. If the target is larger (in the right half), ignore the left half and repeat the process on the right half.
6. Continue until the number is found or the remaining part of the list is empty (the number is not in the list).

### Trace

Search for 23 in the sorted list [2, 5, 8, 12, 16, 23, 38, 56, 72, 91] (indexes 0 to 9). low and high mark the ends of the current range; mid = (low + high) // 2.

**Binary search trace: 3 comparisons for 10 elements**

| Step | low | high | mid | A[mid] | Decision |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 9 | 4 | 16 | 23 > 16, search right half: low = 5 |
| 2 | 5 | 9 | 7 | 56 | 23 < 56, search left half: high = 6 |
| 3 | 5 | 6 | 5 | 23 | Found at index 5 |

**Iterative binary search with correctness tests, including the book's test case.**
```python
def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2        # middle index
        if arr[mid] == target:
            return mid                 # found
        elif target < arr[mid]:
            high = mid - 1             # search left half
        else:
            low = mid + 1              # search right half
    return -1                          # not found

data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print("23 at index", binary_search(data, 23))
print("50 at index", binary_search(data, 50))

# correctness tests (book: key 3 in [1, 2, 3, 4, 5] gives index 2)
tests = [([1, 2, 3, 4, 5], 3, 2), ([1, 2, 3, 4, 5], 1, 0),
         ([1, 2, 3, 4, 5], 5, 4), ([1, 2, 3, 4, 5], 6, -1),
         ([], 3, -1), ([7], 7, 0)]
for arr, key, expected in tests:
    r = binary_search(arr, key)
    print(arr, key, "->", r, "PASS" if r == expected else "FAIL")
```

**Output**
```text
23 at index 5
50 at index -1
[1, 2, 3, 4, 5] 3 -> 2 PASS
[1, 2, 3, 4, 5] 1 -> 0 PASS
[1, 2, 3, 4, 5] 5 -> 4 PASS
[1, 2, 3, 4, 5] 6 -> -1 PASS
[] 3 -> -1 PASS
[7] 7 -> 0 PASS
```

### Derivation Time complexity of binary search

**Aim.** Show that binary search needs about log_{2} n steps, so its time complexity is O(log n).

Assumptions.

- The array has n elements and is sorted.
- Worst case: the target is found only when one element is left, or is not present.

1. Each comparison with the middle element discards half of the current range. n → (n)/(2) → (n)/(4) → ⋯
2. So after k steps the number of elements left is (n)/(2k)
3. The search stops when one element is left. (n)/(2k) = 1 ⇒ 2^{k} = n
4. Take logarithm to base 2 of both sides to find the number of steps. k = log_{2} n

Result

T(n) = O(log n)

Doubling the input adds only one more step. For n = 1024 at most about log_{2} 1024 = 10 halvings (11 comparisons) are needed, compared with up to 1024 comparisons in linear search.

### Space complexity

The book gives the space complexity of binary search as O(log n) (logarithmic space). This is for the **recursive** version: each recursive call adds a new frame to the call **stack**, and in the worst case the number of recursive calls equals the number of times n can be halved, log_{2} n.

**Recursive binary search: the recursion depth (stack frames) grows like log2 n.**
```python
def binary_search_rec(arr, target, low, high, depth=1):
    if low > high:
        return -1, depth
    mid = (low + high) // 2
    if arr[mid] == target:
        return mid, depth
    if target < arr[mid]:
        return binary_search_rec(arr, target, low, mid - 1, depth + 1)
    return binary_search_rec(arr, target, mid + 1, high, depth + 1)

arr = list(range(1, 1025))           # 1024 sorted numbers
print("(index, recursion depth):", binary_search_rec(arr, 1024, 0, len(arr) - 1))
```

**Output**
```text
(index, recursion depth): (1023, 11)
```

> **Note**
> The
>
> iterative
>
> version above uses only the variables low, high and mid, so its space complexity is
>
> O(1)
>
> . For MCQs that follow the book (Exercise MCQ 11), the expected answer is
>
> O(log n)
>
> , the recursive case.
>

## 2.2.3 Example 2: linear search · Often examined

In **linear (sequential) search** each element of the array is examined one by one until the target value is found or the end of the array is reached. It works on **unsorted** as well as sorted data.

### Algorithm steps

1. Start at the beginning of the array and examine each element one by one.
2. Compare the target value with each element of the array.
3. The search is completed when the target value matches an element.
4. If the array ends and no match is found, conclude that the target is not in the array.

**Linear search on an unsorted list.**
```python
def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i          # found at index i
    return -1                 # not found

items = [34, 7, 23, 32, 5, 62]
print("23 at index", linear_search(items, 23))
print("62 at index", linear_search(items, 62), "(worst case: last element)")
print("10 at index", linear_search(items, 10))
```

**Output**
```text
23 at index 2
62 at index 5 (worst case: last element)
10 at index -1
```

### Time complexity: O(n)

The number of operations grows linearly with the input size. For an array of n elements we may check the first, second, and so on up to the nth element. In the **worst case** (target at the last index or not present) every one of the n elements is examined, so the time complexity is O(n). (Best case: target at the first index, 1 comparison.)

### Space complexity: O(1)

Linear search uses a fixed amount of extra memory whatever the size of the input: only a few variables for the current index and the target. So its space complexity is constant, O(1).

**Linear search versus binary search**

| Point | Linear search | Binary search |
| --- | --- | --- |
| Data must be sorted? | No | Yes |
| Method | Check elements one by one | Compare with the middle, discard half |
| Time complexity (worst) | O(n) | O(log n) |
| Space complexity | O(1) | O(log n) recursive, O(1) iterative |
| Comparisons for 1,000,000 items (worst) | 1,000,000 | about 20 |
| Best for | Small or unsorted lists | Large sorted lists |

## 2.2.1, 2.2.3 Sorting algorithms: bubble sort and merge sort

**Sorting algorithms** arrange data in a particular order, for example ascending. The book uses bubble sort to explain correctness and names merge sort and quick sort as O(n log n) algorithms. Comparing them is a good exercise in evaluating solutions.

### Bubble sort

Compare each pair of neighbouring elements and swap them if they are in the wrong order. One pass moves the largest element to the end; repeat n − 1 passes. It uses two **nested loops**, so it makes about n(n − 1)/2 comparisons: time complexity O(n^{2}). It sorts in place, so extra space is O(1). It is very easy to understand and code (high clarity) but slow for large lists.

### Merge sort

A **divide and conquer** algorithm: (1) divide the list into two halves, (2) sort each half by merge sort (recursively), (3) **merge** the two sorted halves into one sorted list. The list can be halved log_{2} n times and each level of merging handles all n elements, so the time complexity is O(n log n). It needs an extra list for merging, so space is O(n). It is harder to understand than bubble sort because of recursion.

**Merge sort on numbers and on names.**
```python
def merge_sort(a):
    if len(a) <= 1:
        return a                          # a list of 0 or 1 items is sorted
    mid = len(a) // 2
    left = merge_sort(a[:mid])            # divide and sort each half
    right = merge_sort(a[mid:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):   # merge two sorted halves
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:]

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))
print(merge_sort(["Zara", "Ali", "Hina", "Bilal"]))
```

**Output**
```text
[3, 9, 10, 27, 38, 43, 82]
['Ali', 'Bilal', 'Hina', 'Zara']
```

### Quick sort

Quick sort picks a **pivot** element, places smaller elements to its left and larger ones to its right (partition), then sorts the two parts recursively. Its average time is O(n log n) (worst case O(n^{2}) with bad pivots).

**Bubble sort versus merge sort**

| Point | Bubble sort | Merge sort |
| --- | --- | --- |
| Idea | Swap neighbours repeatedly | Divide, sort halves, merge |
| Time complexity | O(n^{2}) | O(n log n) |
| Extra space | O(1) | O(n) |
| Clarity | Very simple | Needs recursion; more complex |
| Best use | Small or nearly sorted lists, teaching | Large lists |

## 2.2.4 Case studies: evaluating two algorithms · Often examined

The book evaluates complete solutions under four headings: **algorithm**, **efficiency** (time and space complexity), **clarity** and **correctness**. The exercise asks you to do the same, so learn this pattern.

### Problem 1: greatest common divisor (GCD)

**Problem statement:** given two integers, find their greatest common divisor. **Solution:** the Euclidean algorithm.

**Algorithm**

1. Take two integers a and b where a ≥ b.
2. While b is not zero: set a to b, and b to a%b (the remainder of the old a divided by the old b). Both assignments are done together.
3. When b becomes zero, a contains the GCD.

**Euclidean algorithm with a trace of each step for gcd(48, 18).**
```python
def gcd(a, b):
    while b != 0:
        print(f"a = {a}, b = {b}, a % b = {a % b}")
        a, b = b, a % b        # both updated at the same time
    return a

print("GCD =", gcd(48, 18))
```

**Output**
```text
a = 48, b = 18, a % b = 12
a = 18, b = 12, a % b = 6
a = 12, b = 6, a % b = 0
GCD = 6
```

- Efficiency: time complexity O(log min(a, b)) , because the remainder shrinks quickly (it at least halves every two steps); space complexity O(1) , as only a few variables are used.
- Clarity: the algorithm is elegant and clear: a simple loop with one assignment.
- Correctness: it is based on the mathematical fact gcd(a, b) = gcd(b, a mod b) and gcd(a, 0) = a , so it always gives the right GCD.

### Problem 2: count the vowels in a string

**Problem statement:** for an input string, count the number of vowels. **Solution:** simple iteration.

**Algorithm**

1. Initialise a counter to zero.
2. Iterate through each character in the string.
3. For each character, check whether it is a vowel (one of a, e, i, o, u).
4. If it is a vowel, increment the counter. After the loop, the counter holds the number of vowels.

**Counting vowels.**
```python
def count_vowels(text):
    count = 0
    for ch in text.lower():          # lower() also counts capital vowels
        if ch in "aeiou":
            count += 1
    return count

print(count_vowels("Computational Thinking"))
print(count_vowels(""))              # edge case: empty string
```

**Output**
```text
8
0
```

- Efficiency: time complexity O(n) , where n is the length of the string (each character is checked once); space complexity O(1) , as only a counter is used.
- Clarity: simple and clear: basic iteration and a conditional check.
- Correctness: it counts the vowels correctly by examining every character; converting to lower case makes capital vowels count too.

## Summary Types of algorithms (unit summary)

The unit summary lists the main families of algorithms. Know one example of each for MCQs.

**Families of algorithms**

| Type | Idea | Examples |
| --- | --- | --- |
| Sorting algorithms | Arrange data in a particular order | Quick sort, bubble sort, merge sort |
| Searching algorithms | Find a specific item in data | Linear search, binary search |
| Graph algorithms | Work with nodes and edges | Dijkstra's algorithm, depth-first search (DFS), BFS |
| Dynamic programming | Break a problem into smaller overlapping subproblems and store (reuse) their solutions | Fibonacci numbers |
| Greedy algorithms | Make the best (locally optimal) choice at each step, hoping for an overall optimum | Huffman coding |
| Backtracking algorithms | Try a choice, and undo it (backtrack) when it leads to a dead end | N-Queens problem, Sudoku solver |

**Dynamic programming: each Fibonacci number is built from two stored earlier answers, so it takes O(n) time instead of exponential time.**
```python
def fibonacci(n):
    fib = [0, 1]                         # store solutions of subproblems
    for i in range(2, n + 1):
        fib.append(fib[i - 1] + fib[i - 2])   # reuse stored answers
    return fib[n]

print([fibonacci(i) for i in range(10)])
```

**Output**
```text
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

> **Remember**
> Stacks are used in depth-first search; queues are used in breadth-first search. Lists and arrays store elements in sequence with random access by index and are central to loops and iteration.
>

## Formula sheet

**Address of an array element**

$$ Address ( A [ i ]) = B + i × w $$
B is the base address (address of A[0]), i the index, w the size of one element in bytes.

**Elements left after k steps of binary search**

$$ remaining = 2 k n $$
n is the number of elements, k the number of halving steps.

**Worst-case steps of binary search**

$$ k ≈ lo g 2 n ⇒ O ( lo g n ) $$
n is the size of the sorted array.

**Worst-case comparisons of linear search**

$$ C = n ⇒ O ( n ) $$
n is the number of elements.

**Comparisons in bubble sort**

$$ C = 2 n ( n − 1 ) ⇒ O ( n 2 ) $$
n is the number of elements; n − 1 passes with nested loops.

**Merge sort**

$$ levels = lo g 2 n , work ≈ n lo g 2 n ⇒ O ( n lo g n ) $$
Each of the log_{2} n levels merges all n elements.

**Order of growth**

$$ O ( 1 ) < O ( lo g n ) < O ( n ) < O ( n lo g n ) < O ( n 2 ) $$
Constant, logarithmic, linear, linearithmic, quadratic.

**Euclidean algorithm**

$$ g cd ( a , b ) = g cd ( b , a mod b ) , g cd ( a , 0 ) = a $$
a ≥ b are integers; a mod b is the remainder (Python: a % b).

## Key terms

- **Computational thinking** — A problem-solving process based on computer science principles: decomposition, pattern recognition, abstraction and algorithm design.
- **Decomposition** — Breaking a problem into smaller, manageable parts.
- **Pattern recognition** — Identifying similarities or trends to simplify a problem.
- **Abstraction** — Focusing on important information and ignoring irrelevant details.
- **Algorithm** — A finite set of clear, step-by-step instructions to solve a problem.
- **Data structure** — A way of organising and storing data so that it can be accessed and modified efficiently.
- **Array** — A collection of elements of the same type in contiguous memory locations, each reached by an index.
- **Index** — The position number of an element in an array, starting from 0.
- **2-D array (matrix)** — An array arranged in rows and columns; an element needs two indexes.
- **Linked list** — A linear data structure of nodes joined by pointers; each node holds data and the address of the next node.
- **Node** — One element of a linked list, tree or graph, holding data and link(s).
- **Pointer (reference)** — A value that holds the memory address of another node.
- **Head** — The pointer to the first node of a linked list.
- **NULL** — A special value meaning a pointer refers to no node.
- **Singly linked list** — A linked list whose nodes have data and a next pointer; traversal is forward only.
- **Doubly linked list** — A linked list whose nodes have prev, data and next; traversal in both directions.
- **Circular linked list** — A linked list in which the last node points back to the first node.
- **Stack** — A LIFO data structure where insertion and deletion happen at the top.
- **LIFO** — Last-In, First-Out: the element added last is removed first.
- **Push / Pop** — Add an element to / remove an element from the top of a stack.
- **Stack overflow / underflow** — Pushing onto a full stack / popping from an empty stack.
- **Queue** — A FIFO data structure where elements join at the rear and leave from the front.
- **FIFO** — First-In, First-Out: the element added first is removed first.
- **Enqueue / Dequeue** — Add an element at the rear / remove an element from the front of a queue.
- **Graph** — A non-linear data structure of vertices (nodes) connected by edges.
- **Vertex / Edge** — A node of a graph / a connection between two nodes.
- **Connected graph** — A graph with at least one path between every pair of vertices.
- **Directed graph** — A graph whose edges have a direction.
- **Tree** — A non-linear hierarchical data structure of nodes with a single root.
- **Root** — The topmost node of a tree.
- **Leaf node** — A tree node with no children.
- **Siblings** — Nodes with the same parent.
- **Subtree** — A node together with all its descendants.
- **Binary tree** — A tree in which each node has at most two children.
- **Binary search tree (BST)** — A binary tree where left-subtree keys are smaller and right-subtree keys are larger than the node.
- **Tree traversal** — Visiting every node of a tree once in a systematic order.
- **In-order traversal** — Left subtree, root, right subtree.
- **Pre-order traversal** — Root, left subtree, right subtree.
- **Post-order traversal** — Left subtree, right subtree, root.
- **BFS / DFS** — Breadth-first search (level by level, uses a queue) / depth-first search (as deep as possible, uses a stack).
- **Correctness** — An algorithm's ability to give the expected output for all valid inputs.
- **Edge case** — An unusual or boundary input, such as an empty list or a single element.
- **Clarity** — How logically structured and easy to understand an algorithm is.
- **Efficiency** — How well an algorithm uses resources such as time and memory.
- **Time complexity** — How the running time of an algorithm grows with input size.
- **Space complexity** — How the memory used by an algorithm grows with input size.
- **Big O notation** — Notation giving an upper bound (usually worst case) on the growth of time or space with input size.
- **Worst case** — The input that makes an algorithm do the most work.
- **Binary search** — Searching a sorted array by repeatedly halving the search range; $O(\log n)$.
- **Linear search** — Checking elements one by one; $O(n)$.
- **Divide and conquer** — Solving a problem by splitting it into smaller parts, solving them and combining the results (binary search, merge sort).
- **Greedy algorithm** — An algorithm that makes the best choice at each step (Huffman coding).
- **Dynamic programming** — Solving overlapping subproblems once and storing their answers (Fibonacci numbers).
- **Backtracking** — Trying choices and undoing them at dead ends (N-Queens, Sudoku).

## Multiple choice questionsp. 56–57

### Q1

Which of the following best defines a data structure?

- A. A method of communication
- **B. A way to store and organize data in memory** ← correct answer
- C. A system for internet access
- D. A graphical interface design

**Why**

A data structure is a way of organising and storing data in memory so that it can be accessed and modified efficiently. The other options describe networking or interface design.

### Q2

Which data structure allows dynamic memory allocation and easy insertion/deletion?

- A. Array
- B. Stack
- **C. Linked List** ← correct answer
- D. Queue

**Why**

A linked list grows and shrinks at run time (nodes are created when needed) and insertion or deletion only changes pointers. An array has a fixed size and needs shifting.

### Q3

In a singly linked list, each node contains:

- A. Data and address of previous node
- B. Only data
- **C. Data and address of next node** ← correct answer
- D. Index value and data

**Why**

A singly linked list node has two parts: the data and the reference (address) of the next node. The address of the previous node is kept only in a doubly linked list.

### Q4

The main advantage of a doubly linked list over a singly linked list is:

- A. Random access
- B. Uses less memory
- **C. Allows traversal in both directions** ← correct answer
- D. Faster arithmetic operations

**Why**

Each node of a doubly linked list stores both prev and next pointers, so the list can be traversed forward and backward. It actually uses more memory, and neither list gives random access.

### Q5 · 2026 Annual I, Set D, MCQ 3

What type of linked list connects the last node back to the first?

- A. Doubly linked list
- **B. Circular linked list** ← correct answer
- C. Singly linked list
- D. Linear linked list

**Why**

In a circular linked list the last node points to the first node instead of NULL, forming a loop.

### Q6

Which operation removes the top element from a stack?

- A. Enqueue
- B. Dequeue
- **C. Pop** ← correct answer
- D. Top

**Why**

Pop removes the top element. Top only reads it without removing it; enqueue and dequeue are queue operations.

### Q7 · 2026 Annual I, Set B, MCQ 5

Which node in a tree does not have any children?

- A. Root node
- **B. Leaf node** ← correct answer
- C. Sibling node
- D. Parent node

**Why**

A leaf node has no child. The root has no parent, and a parent by definition has at least one child.

### Q8 · 2026 Annual I, Set B, MCQ 4

Which data structure operates on a Last-In, First-Out (LIFO) principle?

- A. Array
- **B. Stack** ← correct answer
- C. Queue
- D. Tree

**Why**

A stack adds and removes elements at the top, so the last element pushed is the first popped (LIFO). A queue is FIFO.

### Q9

Which algorithm is used for sorting data?

- **A. Quick Sort** ← correct answer
- B. Binary Search
- C. Depth-First Search
- D. Euclidean Algorithm

**Why**

Quick sort arranges data in order. Binary search finds an item, depth-first search traverses a graph and the Euclidean algorithm finds a GCD.

### Q10

Which algorithm is an example of a Greedy Algorithm?

- A. Bubble Sort
- **B. Huffman Coding** ← correct answer
- C. Depth-First Search
- D. Binary Search

**Why**

Huffman coding repeatedly joins the two least frequent symbols, the best choice at each step, which is the greedy approach.

### Q11

What is the space complexity of the Binary Search algorithm?

- A. $O(1)$
- B. $O(n)$
- **C. $O(\log n)$** ← correct answer
- D. $O(n^2)$

**Why**

The book takes the recursive version: each recursive call adds a stack frame and there are at most $\log_2 n$ calls, so space is $O(\log n)$. (An iterative version needs only $O(1)$, but the book's expected answer is $O(\log n)$.)

### Q12

Which data structure allows random access to elements by index?

- A. Stack
- B. Queue
- **C. Array** ← correct answer
- D. Tree

**Why**

Array elements are stored in contiguous memory, so any element's address is calculated from its index and reached in one step.

### Q13

A school wants to automate the process of generating student report cards based on input marks. Which step of computational thinking would most likely involve identifying how to separate marks by subject, calculate averages, and assign grades?

- **A. Decomposition** ← correct answer
- B. Pattern Recognition
- C. Abstraction
- D. Algorithm Design

**Why**

Separating the whole job into smaller tasks (marks by subject, averages, grades) is decomposition. Algorithm design comes later, when the exact steps of each task are written.

### Q14

What is the time complexity of Linear Search?

- A. $O(1)$
- B. $O(\log n)$
- **C. $O(n)$** ← correct answer
- D. $O(n^2)$

**Why**

In the worst case linear search checks all $n$ elements one by one, so its time grows linearly: $O(n)$.

### Q15

During an inter-school tech competition, students were asked to develop a solution for managing traffic signals based on traffic density. Which approach best shows their use of computational thinking?

- A. They memorized how traffic lights work in real life.
- **B. They created a flowchart outlining how traffic signal timing changes with vehicle count.** ← correct answer
- C. They guessed a solution based on their intuition.
- D. They programmed a random timer for each signal.

**Why**

A flowchart that links signal timing to vehicle count shows decomposition, abstraction and a step-by-step algorithm. Memorising, guessing or random timers involve no logical problem solving.

## Short response questions (SRQs)p. 57–58

Problems 1 to 5 follow the case-study pattern of 2.2.4: algorithm, efficiency (time and space complexity), clarity and correctness. Every program was run and its output is shown.

### Q1 · 2026 Annual I, Set D, Q.2 (xi) · 3 marks

Problem 1: Finding the sum of digits. Problem statement: Given an integer, calculate the sum of its digits. Solution: Digit extraction and summation. Give answer of the following: (a) algorithm, (b) efficiency (time complexity and space complexity), (c) clarity, (d) correctness.

**Solution**

**(a) Algorithm**

1. Take the integer $n$; if it is negative, use its absolute value. Set sum = 0.
2. While $n > 0$: add the last digit $n \% 10$ to sum, then remove that digit with $n = n // 10$ (integer division).
3. When $n$ becomes 0, sum holds the sum of the digits. Output sum.

```python
def sum_of_digits(n):
    n = abs(n)                 # handle negative numbers
    total = 0
    while n > 0:
        total += n % 10        # last digit
        n //= 10               # remove last digit
    return total

for x in [4096, 7, 0, -123]:
    print(x, "->", sum_of_digits(x))
```

**Output**
```text
4096 -> 19
7 -> 7
0 -> 0
-123 -> 6
```

**(b) Efficiency**

- Time complexity: O(d) , where d is the number of digits, because the loop runs once per digit. Since d \approx \log_{10} n , this is also O(\log n) .
- Space complexity: O(1) , because only two variables (n and total) are used, whatever the size of the number.

**(c) Clarity**

The algorithm is clear: one loop with two simple arithmetic steps. Descriptive names (sum_of_digits, total) and a comment for each step make its purpose obvious to any reader.

**(d) Correctness**

Each pass adds exactly one digit ($n \% 10$) and removes it ($n // 10$), so every digit is added once. It gives 4 + 0 + 9 + 6 = 19 for 4096 and handles edge cases: 0 gives 0, a single digit gives itself, and a negative number is made positive first.

### Q2 · 3 marks

Problem 2: Finding the factorial of a number. Problem statement: Compute the factorial of a non-negative integer $n$ (i.e., $n!$). Solution: Iterative approach. Give answer of the following: (a) algorithm, (b) efficiency (time complexity and space complexity), (c) clarity, (d) correctness.

**Solution**

**(a) Algorithm**

1. Input a non-negative integer $n$. Set result = 1.
2. For $i$ = 2, 3, ..., $n$: multiply result by $i$.
3. Output result. (For $n$ = 0 or 1 the loop does not run and result stays 1.)

```python
def factorial(n):
    if n < 0:
        return None            # factorial is not defined for negatives
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

for x in [0, 1, 5, 10]:
    print(f"{x}! =", factorial(x))
```

**Output**
```text
0! = 1
1! = 1
5! = 120
10! = 3628800
```

**(b) Efficiency**

- Time complexity: O(n) , because the loop performs about n multiplications.
- Space complexity: O(1) , because only result and the loop variable are stored. (A recursive version would need O(n) stack space, which is why the iterative approach is preferred.)

**(c) Clarity**

The iterative method is simple and clear: one loop that multiplies the numbers from 2 to $n$. It follows the definition $n! = 1 \times 2 \times \cdots \times n$ directly, and the name factorial with the variable result shows what the code does.

**(d) Correctness**

It multiplies every integer from 2 to $n$ exactly once, which is the definition of $n!$. It gives $5! = 120$ and $10! = 3628800$, and it handles the edge cases $0! = 1$ and $1! = 1$ correctly; negative input is rejected.

### Q3 · 3 marks

Problem 3: Finding the largest number in a list. Problem statement: Given a list of integers, find the largest number in the list. Solution: Linear scan. Give answer of the following: (a) algorithm, (b) efficiency (time complexity and space complexity), (c) clarity, (d) correctness.

**Solution**

**(a) Algorithm**

1. If the list is empty, report that there is no largest number.
2. Set largest = the first element of the list.
3. Scan the remaining elements one by one; if an element is greater than largest, set largest to that element.
4. After the scan, output largest.

```python
def find_largest(nums):
    if len(nums) == 0:
        return None                # edge case: empty list
    largest = nums[0]
    for x in nums[1:]:
        if x > largest:
            largest = x
    return largest

print(find_largest([12, 45, 7, 89, 23]))
print(find_largest([-5, -2, -9]))
print(find_largest([42]))
print(find_largest([]))
```

**Output**
```text
89
-2
42
None
```

**(b) Efficiency**

- Time complexity: O(n) : each of the n elements is compared once ( n - 1 comparisons).
- Space complexity: O(1) : only the variable largest (and the loop variable) is needed.

**(c) Clarity**

The linear scan is simple and clear: one loop and one comparison. A meaningful name such as largest and a separate check for the empty list make the logic easy to follow and to test.

**(d) Correctness**

After checking element $k$, largest is the maximum of the first $k$ elements; after the last element it is the maximum of the whole list. Starting with the first element (not 0) makes it correct for all-negative lists such as [-5, -2, -9], which gives -2.

### Q4 · 3 marks

Problem 4: Checking for prime numbers. Problem statement: Determine if a given integer $n$ is a prime number (i.e., it has no divisors other than 1 and itself). Solution: Simple divisibility test. Give answer of the following: (a) algorithm, (b) efficiency (time complexity and space complexity), (c) clarity, (d) correctness.

**Solution**

**(a) Algorithm**

1. If $n < 2$, it is not prime.
2. For each $i$ from 2 up to $\sqrt{n}$: if $n \% i = 0$, then $i$ divides $n$, so $n$ is not prime; stop.
3. If no divisor is found, $n$ is prime.

```python
def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:          # test divisors up to sqrt(n)
        if n % i == 0:
            return False
        i += 1
    return True

print([x for x in range(1, 30) if is_prime(x)])
print(97, is_prime(97), "|", 91, is_prime(91))
```

**Output**
```text
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
97 True | 91 False
```

**(b) Efficiency**

- Time complexity: O(\sqrt{n}) , because at most about \sqrt{n} divisors are tested. (Testing all numbers from 2 to n-1 would be O(n) ; stopping at \sqrt{n} is enough because if n = a \times b , one factor is at most \sqrt{n} .)
- Space complexity: O(1) : only n and the counter i are stored.

**(c) Clarity**

The test is short and clear: one loop that checks divisibility with the remainder operator. The function name is_prime and a comment explaining the $\sqrt{n}$ limit make the idea easy to understand.

**(d) Correctness**

A number is prime exactly when no integer from 2 to $\sqrt{n}$ divides it, so the test is mathematically correct. Edge cases are handled: 0 and 1 are not prime, 2 and 3 are prime, and 91 = 7 × 13 is correctly rejected while 97 is accepted.

### Q5 · 3 marks

Problem 5: Finding the average of a list. Problem statement: Calculate the average value of a list of numbers. Solution: Summation and division. Give answer of the following: (a) algorithm, (b) efficiency (time complexity and space complexity), (c) clarity, (d) correctness.

**Solution**

**(a) Algorithm**

1. If the list is empty, report that the average cannot be calculated (avoid division by zero).
2. Set total = 0 and add every number of the list to total.
3. Average = total ÷ (number of elements). Output the average.

```python
def average(nums):
    if len(nums) == 0:
        return None                  # avoid division by zero
    total = 0
    for x in nums:
        total += x
    return total / len(nums)

print(average([70, 85, 90, 65]))
print(average([5]))
print(average([]))
```

**Output**
```text
77.5
5.0
None
```

**(b) Efficiency**

- Time complexity: O(n) : each element is added once, then one division is done.
- Space complexity: O(1) : only total (and the loop variable) is stored.

**(c) Clarity**

The method is simple and clear: sum the numbers, then divide by the count. It matches the everyday meaning of average, and the names total and average make the code readable.

**(d) Correctness**

The average is defined as the sum of the values divided by their number, which is exactly what the algorithm computes: (70 + 85 + 90 + 65) ÷ 4 = 77.5. The empty-list edge case is checked first so the program never divides by zero.

### Q6 · 3 marks

How can abstraction help a student create a simple timetable app for school?

**Solution**

**Abstraction** means focusing on the important details of a problem and ignoring the unnecessary ones. For a timetable app, the student keeps only the information the timetable really needs: days, periods (start and end times), subjects, teachers and rooms.

Details such as the colour of the classroom, the teacher's address or the number of chairs are ignored. This makes the problem smaller, so the student can model it simply, for example as a 2-D array with days as rows and periods as columns, and write the app faster with fewer errors.

### Q7 · 3 marks

A shopkeeper wants to use a program to quickly find a product in a long list. Which type of algorithm should they use and why?

**Solution**

The shopkeeper should use a **searching algorithm**, and for a long list the best one is **binary search**, after sorting the product list (for example by name or code).

Binary search compares the target with the middle item and discards half the list at each step, so it takes $O(\log n)$ time. For 10,000 products it needs about 14 comparisons, while **linear search** ($O(n)$) may need all 10,000. Linear search is suitable only if the list is short or cannot be kept sorted.

## Extended response questions (ERQs)p. 58

### Q1 · 8 marks

Compare and evaluate the efficiency of Bubble Sort and Merge Sort in sorting a list of 1,000 student names. Discuss in terms of time complexity and clarity. Which is more suitable and why?

**Solution**

#### Bubble sort

Bubble sort compares neighbouring names and swaps them if they are out of alphabetical order. After each pass the largest remaining name moves to the end. It needs $n-1$ passes with nested loops.

- Time complexity: O(n^2) . The number of comparisons is \dfrac{n(n-1)}{2} . For n = 1000 : \dfrac{1000 \times 999}{2} = 499{,}500 comparisons.
- Space complexity: O(1) ; it sorts in place.
- Clarity: very high. The idea (swap neighbours) is easy to understand, code and trace by hand.

#### Merge sort

Merge sort uses divide and conquer: split the list of names into two halves, sort each half recursively, then merge the two sorted halves.

- Time complexity: O(n\log n) . The list can be halved \log_2 1000 \approx 10 times and each level merges all 1000 names, so at most about 1000 \times 10 = 10{,}000 comparisons.
- Space complexity: O(n) for the temporary lists used while merging.
- Clarity: lower than bubble sort, because it uses recursion and a separate merge step, but it is still well structured.

#### Measured comparison

**Counting comparisons for 1,000 random names.**
```python
import random
random.seed(1)
names = ["".join(random.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(6))
         for _ in range(1000)]

def bubble_sort(a):
    a, count = a[:], 0
    for i in range(len(a) - 1):
        for j in range(len(a) - 1 - i):
            count += 1
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
    return a, count

def merge_sort(a):
    if len(a) <= 1:
        return a, 0
    mid = len(a) // 2
    left, c1 = merge_sort(a[:mid])
    right, c2 = merge_sort(a[mid:])
    merged, i, j, c = [], 0, 0, c1 + c2
    while i < len(left) and j < len(right):
        c += 1
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:], c

b, cb = bubble_sort(names)
m, cm = merge_sort(names)
print("Same sorted result:", b == m == sorted(names))
print("Bubble sort comparisons:", cb)
print("Merge sort comparisons: ", cm)
```

**Output**
```text
Same sorted result: True
Bubble sort comparisons: 499500
Merge sort comparisons:  8743
```

**Evaluation for n = 1000**

| Criterion | Bubble sort | Merge sort |
| --- | --- | --- |
| Time complexity | $O(n^2)$ | $O(n\log n)$ |
| Comparisons for 1,000 names | 499,500 | under 10,000 |
| Extra memory | $O(1)$ | $O(n)$ |
| Clarity | Very simple | Moderate (recursion) |

#### Conclusion

Both algorithms are correct. **Merge sort is more suitable** for 1,000 student names: it needs about 50 times fewer comparisons, and the gap grows quickly as the list gets longer (for 10,000 names bubble sort needs about 50 million comparisons). The small extra memory for 1,000 names is not a problem. Bubble sort is acceptable only for very small or nearly sorted lists, or for teaching, where its clarity is an advantage.

### Q2 · 2026 Annual I, Set B, Q.2 (ii) · 8 marks

Describe the difference between Stack and Queue. How does their operation affect algorithm design? Provide one real-life example for each data structure.

**Solution**

#### Stack

A **stack** is a linear data structure that follows **LIFO (Last-In, First-Out)**. Elements are added and removed at one end, the **top**. Operations: push (add at top), pop (remove from top), top/peek, IsEmpty, IsFull.

#### Queue

A **queue** is a linear data structure that follows **FIFO (First-In, First-Out)**. Elements are added at the **rear** and removed from the **front**. Operations: enqueue (add at rear), dequeue (remove from front), front/peek, IsEmpty, IsFull.


![Left stack holds A, B, C with C just pushed on top. Right stack holds A, B after C has been popped out; B is now the top.](images/unit-2-computational-thinking-and-algorithms-fig17.svg)

*Fig. 2.11: Stack operations. push(C) places C on the top; pop() removes the top element C, so B becomes the new top. Both work only at the top (LIFO).*

  

![Row of boxes 3 to 8; element 2 leaving from the front on the left and element 9 joining at the rear on the right.](images/unit-2-computational-thinking-and-algorithms-fig18.svg)

*Fig. 2.12: A queue. New elements join at the rear (enqueue 9); elements leave from the front (dequeue 2). The first in is the first out (FIFO).*


**Stack versus queue**

| Point | Stack | Queue |
| --- | --- | --- |
| Principle | LIFO | FIFO |
| Ends used | One end (top) | Two ends (rear for insertion, front for deletion) |
| Insert / delete | Push / pop | Enqueue / dequeue |
| Order of output | Reverse of input order | Same as input order |
| Algorithms | DFS, recursion, undo, expression evaluation | BFS, scheduling, buffering |

#### Effect on algorithm design

- The data structure fixes the order in which items are processed. If the most recent item must be handled first (going back, undoing, nested function calls), the algorithm is designed around a stack. If items must be handled fairly in arrival order, it is designed around a queue.
- Traversal strategy depends on it: using a stack in graph traversal gives depth-first search (go deep, then backtrack); using a queue gives breadth-first search (visit level by level, which finds the shortest path in an unweighted graph).
- Both allow O(1) insertion and deletion at their ends, so algorithms built on them are efficient, but neither allows fast access to middle elements; if that is needed another structure must be chosen.

**Same input, opposite output order.**
```python
from collections import deque
items = ["Page 1", "Page 2", "Page 3"]

stack = []
for p in items: stack.append(p)          # push
print("Stack pops:  ", [stack.pop() for _ in range(3)])

queue = deque()
for p in items: queue.append(p)          # enqueue
print("Queue serves:", [queue.popleft() for _ in range(3)])
```

**Output**
```text
Stack pops:   ['Page 3', 'Page 2', 'Page 1']
Queue serves: ['Page 1', 'Page 2', 'Page 3']
```

#### Real-life examples

- Stack: a pile of plates or books; the plate placed last is taken first. In computing, the browser back button returns to the most recently visited page.
- Queue: people standing in line at a bank counter or ticket window; the first person in line is served first. In computing, a printer prints documents in the order they were sent.

### Q3 · 2026 Annual I, Set B, Q.4 OR · 2026 Annual I, Set D, Q.3 OR · 8 marks

Explain the importance of tree traversal techniques. Compare in-order, pre-order, and post-order traversal with examples and their use cases.

**Solution**

#### Importance of tree traversal

Unlike an array, a tree has no single natural order, so we need a systematic method to visit **every node exactly once**. Traversal is the basis of almost every tree operation: searching, printing, copying, evaluating expressions, and deleting a tree. The order chosen decides what the result means, for example sorted output from a BST or a correct copy of a folder structure.

#### The three traversals

**Comparison**

| Traversal | Order | Use case |
| --- | --- | --- |
| In-order | Left subtree, Root, Right subtree | Gives keys of a BST in ascending (sorted) order |
| Pre-order | Root, Left subtree, Right subtree | Copying a tree; processing a node before its children (printing a folder before its contents) |
| Post-order | Left subtree, Right subtree, Root | Deleting a tree or freeing memory; children are processed before the parent (folder size) |

#### Example


![Binary tree: 1 has children 2 and 3; 2 has children 4 and 5; 3 has a right child 6. The three traversal orders are listed at the right.](images/unit-2-computational-thinking-and-algorithms-fig19.svg)

*Fig. 2.17 to 2.19: The binary tree used by the book for the three depth-first traversals, with the order in which each traversal visits the nodes.*


1. **In-order:** go to leftmost node 4, then 2, then 5; then root 1; then right subtree 3, 6. Result: 4, 2, 5, 1, 3, 6.
2. **Pre-order:** root 1 first, then 2, 4, 5, then 3, 6. Result: 1, 2, 4, 5, 3, 6.
3. **Post-order:** 4, 5, then 2; then 6, then 3; root 1 last. Result: 4, 5, 2, 6, 3, 1.

**The three traversals, and in-order on a BST giving sorted keys.**
```python
class Node:
    def __init__(self, key, left=None, right=None):
        self.key, self.left, self.right = key, left, right

def inorder(n):   return inorder(n.left) + [n.key] + inorder(n.right) if n else []
def preorder(n):  return [n.key] + preorder(n.left) + preorder(n.right) if n else []
def postorder(n): return postorder(n.left) + postorder(n.right) + [n.key] if n else []

root = Node(1, Node(2, Node(4), Node(5)), Node(3, None, Node(6)))
print("In-order:  ", inorder(root))
print("Pre-order: ", preorder(root))
print("Post-order:", postorder(root))

bst = Node(50, Node(30, Node(20), Node(40)), Node(70, Node(60), Node(80)))
print("In-order of a BST:", inorder(bst))
```

**Output**
```text
In-order:   [4, 2, 5, 1, 3, 6]
Pre-order:  [1, 2, 4, 5, 3, 6]
Post-order: [4, 5, 2, 6, 3, 1]
In-order of a BST: [20, 30, 40, 50, 60, 70, 80]
```

#### Use cases compared

- In-order on the BST (50, 30, 70, 20, 40, 60, 80) prints 20, 30, 40, 50, 60, 70, 80, so it is used to list records in sorted order.
- Pre-order visits the root first, so saving a tree in pre-order and rebuilding it in the same order reproduces the same shape (copying or serialising a tree).
- Post-order visits the root last, so every child is deleted before its parent and no node is lost; operating systems compute a folder's total size this way.

> **Remember**
> All three have time complexity
>
> O(n)
>
> because every node is visited once.
>

## Important exam questions (not in the exercise)

Likely FBISE short (3-mark) and long (5-mark) questions from this unit that are not in the book's exercise. Every program was run and its output is shown.

### QS1 · 3 marks

What is computational thinking? Name its four pillars.

**Solution**

**Computational thinking (CT)** is a problem-solving process based on computer science principles. It solves a complex problem by breaking it into manageable parts and approaching them logically and systematically, so that a computer (or a person) can carry out the solution.

- Decomposition: breaking a problem into smaller parts.
- Pattern recognition: finding similarities or trends.
- Abstraction: keeping the important details and ignoring the rest.
- Algorithm design: writing clear step-by-step instructions.

### QS2 · 3 marks

What is pattern recognition in computational thinking? Give an example.

**Solution**

**Pattern recognition** is identifying similarities or trends within a problem or across similar problems, so that a solution found once can be reused. It saves time and simplifies complex tasks.

Example: while writing a result program, we notice that the steps for every student are the same (add marks, find percentage, assign grade). So one routine is written and repeated in a loop for all students. In data analysis, recognising users' behaviour patterns helps improve a product's design.

### QS3 · 3 marks

Give three differences between an array and a linked list.

**Solution**

| Array | Linked list |
| --- | --- |
| Fixed size, declared at the start | Dynamic size; grows and shrinks at run time |
| Elements in contiguous memory, reached directly by index in $O(1)$ | Nodes anywhere in memory joined by pointers; reached one by one from head in $O(n)$ |
| Insertion or deletion in the middle needs shifting of elements | Insertion or deletion only changes pointers |

An array also needs no extra memory for links, while every linked list node stores at least one pointer.

### QS4 · 3 marks

What is a circular linked list? Give one advantage and one use.

**Solution**

A **circular linked list** is a linked list in which the last node does not point to NULL; it points back to the **first** node, so the nodes form a loop. It can be built from a singly or a doubly linked list.

**Advantage:** from any node we can reach every other node by moving forward, and there is no NULL at the end, so repeated rounds are easy. **Use:** round-robin CPU scheduling, where each program gets a turn and then the turn returns to the first program; a music playlist on repeat.

### QS5 · 3 marks

What are stack overflow and stack underflow? How are they prevented?

**Solution**

**Stack overflow** occurs when we try to push an element onto a stack that is already full (a fixed-size stack). **Stack underflow** occurs when we try to pop an element from an empty stack.

They are prevented by checking before each operation: call **IsFull** before Push and **IsEmpty** before Pop. If the check is true, the operation is refused and a message is shown instead of the program crashing or corrupting memory.

### QS6 · 3 marks

Trace the following stack operations and give the final contents of the stack and the value returned by the last Top: Push(5), Push(8), Pop(), Push(3), Push(9), Pop(), Push(1), Top().

**Solution**

| Operation | Stack (bottom to top) | Returned |
| --- | --- | --- |
| Push(5) | 5 |  |
| Push(8) | 5, 8 |  |
| Pop() | 5 | 8 |
| Push(3) | 5, 3 |  |
| Push(9) | 5, 3, 9 |  |
| Pop() | 5, 3 | 9 |
| Push(1) | 5, 3, 1 |  |
| Top() | 5, 3, 1 | 1 |

Final stack (bottom to top): 5, 3, 1. The last Top() returns 1 without removing it. Each Pop removed the most recently pushed element, which shows the LIFO principle.

### QS7 · 3 marks

Define a graph. Differentiate between a directed and an undirected graph.

**Solution**

A **graph** is a non-linear data structure consisting of **vertices (nodes)** connected by **edges**. It models networks and relationships such as roads between cities or friendships in a social network.

In a **directed graph** every edge has a direction (shown by an arrow): an edge from A to B allows movement from A to B only, as in one-way roads or Twitter/X followers. In an **undirected graph** edges have no direction: an edge between A and B can be used both ways, as in two-way roads or Facebook friendships.

### QS8 · 3 marks

Define the following tree terms: root, leaf, siblings, level, subtree.

**Solution**

- **Root** — The topmost node of a tree; it has no parent.
- **Leaf** — A node with no children.
- **Siblings** — Nodes that share the same parent.
- **Level** — Distance of a node from the root; the root is at level 0, its children at level 1.
- **Subtree** — A node together with all its descendants; it forms a smaller tree inside the tree.

### QS9 · 3 marks

What is a binary search tree (BST)? Why is searching in a BST fast?

**Solution**

A **binary search tree** is a binary tree (each node has at most two children) in which, for every node, all keys in the **left subtree are smaller** and all keys in the **right subtree are larger** than the node's key.

Searching is fast because at each node one comparison tells us to go only left or only right, so about half of the remaining tree is discarded each time. In a balanced BST the search takes about $\log_2 n$ steps, $O(\log n)$. For example, 60 is found in 3 comparisons in a 7-node BST with root 50.

### QS10 · 3 marks

What are edge cases? Why are they important in checking the correctness of an algorithm?

**Solution**

**Edge cases** are unusual or boundary inputs at the limits of what an algorithm must handle, such as an empty list, a list of one element, repeated values, zero, negative numbers or the largest allowed value.

An algorithm is correct only if it gives the expected output for **all** valid inputs. Many errors appear only at the edges, for example dividing by zero when averaging an empty list, or starting a maximum search at 0 for a list of negative numbers. Testing edge cases therefore reveals hidden errors.

### QS11 · 3 marks

What is Big O notation? Why do we usually consider the worst case?

**Solution**

**Big O notation** describes the efficiency of an algorithm by giving an **upper bound** on how its running time or memory grows with the input size $n$, ignoring constants and smaller terms. Examples: $O(1)$, $O(\log n)$, $O(n)$, $O(n^2)$.

We consider the **worst case** because it guarantees that the algorithm will never take longer than this bound, whatever the input. For example, linear search is $O(n)$ because in the worst case the item is last or missing and all $n$ elements are checked.

### QS12 · 3 marks

Arrange the following in order of increasing growth rate and name each: $O(n^2)$, $O(1)$, $O(n\log n)$, $O(\log n)$, $O(n)$.

**Solution**

> O(1) < O(\log n) < O(n) < O(n\log n) < O(n^2)
>

- O(1) constant: array access by index.
- O(\log n) logarithmic: binary search.
- O(n) linear: linear search.
- O(n\log n) linearithmic: merge sort.
- O(n^2) quadratic: bubble sort (nested loops).

For $n = 1000$ these are roughly 1, 10, 1000, 10,000 and 1,000,000 steps. So an algorithm further to the left in this order is more efficient, and the difference becomes very large as the input grows.

### QS13 · 3 marks

Why does binary search require the list to be sorted?

**Solution**

Binary search compares the target with the **middle** element and then throws away one half. This is only valid if the list is sorted: then every element on the left is smaller and every element on the right is larger than the middle one, so the discarded half cannot contain the target.

In an unsorted list this fails. Example: search for 9 in [2, 9, 5, 1, 7]. The middle element is 5; since 9 > 5, binary search discards the left half and looks in [1, 7], so it reports 9 as missing although 9 is at index 1. For unsorted data linear search must be used, or the data must be sorted first.

### QS14 · 3 marks

Trace the Euclidean algorithm to find GCD(84, 36).

**Solution**

| a | b | a % b |
| --- | --- | --- |
| 84 | 36 | 12 |
| 36 | 12 | 0 |
| 12 | 0 | stop |

Each step replaces $(a, b)$ by $(b,\ a \bmod b)$: $(84, 36) \to (36, 12) \to (12, 0)$. When $b$ becomes 0, $a$ holds the answer, so **GCD(84, 36) = 12**. Only 2 divisions were needed, showing why its time complexity is $O(\log \min(a,b))$ and space $O(1)$.

### QS15 · 3 marks

Differentiate between greedy algorithms and dynamic programming with one example each.

**Solution**

A **greedy algorithm** makes the best-looking (locally optimal) choice at each step and never reconsiders it, hoping to reach an overall optimum. Example: **Huffman coding**, which always joins the two least frequent symbols; also giving change with the largest coin first.

**Dynamic programming** breaks a problem into smaller overlapping subproblems, solves each once and **stores** the answers for reuse. Example: **Fibonacci numbers**, where each $F(n) = F(n-1) + F(n-2)$ is computed from stored values, reducing exponential time to $O(n)$.

### QS16 · 3 marks

How do data structures support computational thinking?

**Solution**

- Problem decomposition: each data structure models one part of a problem (a queue of customers, a tree of folders), which helps break the problem into manageable components.
- Efficiency considerations: they show trade-offs such as access time versus insertion time (array versus linked list), helping to pick the best structure.
- Algorithmic thinking: knowing them helps design and analyse algorithms, for example using a stack for undo or a queue for scheduling.

### QL1 · 5 marks

Explain the binary search algorithm. Write a Python program for it, trace it for a given list, and derive its time complexity.

**Solution**

#### Definition and steps

**Binary search** finds a target in a **sorted** array by repeatedly halving the search range. Keep two indexes low and high. Find mid = (low + high) // 2. If A[mid] equals the target, stop. If the target is smaller, set high = mid - 1 (search the left half); if larger, set low = mid + 1 (search the right half). If low passes high, the target is not present.

#### Program

**Binary search with a printed trace, searching for 66.**
```python
def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    step = 0
    while low <= high:
        step += 1
        mid = (low + high) // 2
        print(f"step {step}: low={low} high={high} mid={mid} A[mid]={arr[mid]}")
        if arr[mid] == target:
            return mid
        if target < arr[mid]:
            high = mid - 1
        else:
            low = mid + 1
    return -1

A = [3, 8, 15, 21, 30, 42, 57, 66, 79]
print("Index of 66:", binary_search(A, 66))
```

**Output**
```text
step 1: low=0 high=8 mid=4 A[mid]=30
step 2: low=5 high=8 mid=6 A[mid]=57
step 3: low=7 high=8 mid=7 A[mid]=66
Index of 66: 7
```

#### Trace

Step 1: the middle element (index 4) is 30; 66 > 30, so low = 5. Step 2: mid = 6 holds 57; 66 > 57, so low = 7. Step 3: mid = 7 holds 66, so the target is found at index 7. Only 3 comparisons were needed for 9 elements, while linear search would need 8.

#### Time complexity

1. After each comparison the range halves: $n,\ n/2,\ n/4,\ \ldots,\ n/2^k$.
2. The search ends when one element remains: $\frac{n}{2^k} = 1 \Rightarrow k = \log_2 n$
3. So the worst-case time complexity is $O(\log n)$. Space is $O(1)$ for this iterative version ($O(\log n)$ for the recursive version, because of the call stack).

### QL2 · 5 marks

What is a linked list? Explain its types with diagrams and write a Python program to create and display a singly linked list.

**Solution**

#### Definition

A **linked list** is a linear, dynamic data structure made of **nodes**. Each node stores data and a **pointer** (reference) to the next node. The first node is reached through **head**. It grows and shrinks at run time and allows insertion and deletion by changing pointers only.

#### Types

- Singly linked list: each node has data and next; the last node points to NULL; traversal is forward only.
- Doubly linked list: each node has prev, data and next; traversal in both directions; uses more memory.
- Circular linked list: the last node points back to the first node; traversal never reaches NULL.


![Head arrow into node A, then arrows from A to B to C to D, and from D to the word NULL.](images/unit-2-computational-thinking-and-algorithms-fig20.svg)

*Fig. 2.6: A singly linked list. Each node points to the next one; the last node points to NULL.*

  

![Three nodes 1, 2, 3 with arrows in both directions between neighbours; NULL at both ends.](images/unit-2-computational-thinking-and-algorithms-fig21.svg)

*Fig. 2.8: A doubly linked list. Each node points forward (next) and backward (prev). The prev of the first node and the next of the last node are NULL.*

  

![Three nodes 10, 20, 30 linked left to right, and a long arrow from node 30 back around to node 10.](images/unit-2-computational-thinking-and-algorithms-fig22.svg)

*Fig. 2.9: A circular (singly) linked list. The next pointer of the last node goes back to the first node, so traversal never reaches NULL.*


#### Program

**Creating a singly linked list by inserting at the beginning, then traversing it.**
```python
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

head = None
for value in [40, 30, 20, 10]:     # insert each at the beginning
    node = Node(value)
    node.next = head
    head = node

cur = head
while cur:                          # traverse from head to NULL
    print(cur.data, end=" -> ")
    cur = cur.next
print("NULL")
```

**Output**
```text
10 -> 20 -> 30 -> 40 -> NULL
```

### QL3 · 5 marks

Explain Big O notation. Describe the common complexity classes with examples and show how they grow with input size.

**Solution**

#### Big O notation

**Big O notation** expresses the efficiency of an algorithm as an **upper bound** on the growth of its running time (time complexity) or memory use (space complexity) as the input size $n$ increases. It usually describes the **worst case** and ignores constants: $3n + 5$ steps is written $O(n)$.

#### Common classes

| Class | Name | Example | Steps for n = 1024 |
| --- | --- | --- | --- |
| $O(1)$ | Constant | Access A[i]; push or pop | 1 |
| $O(\log n)$ | Logarithmic | Binary search | 10 |
| $O(n)$ | Linear | Linear search, sum of a list | 1024 |
| $O(n\log n)$ | Linearithmic | Merge sort, quick sort (average) | 10,240 |
| $O(n^2)$ | Quadratic | Bubble sort (nested loops) | 1,048,576 |

#### Growth

![Steps against input size $n$ for the main classes; the dashed line is $O(1)$.](../../images-shared/chart/31f096fde9661133.png) **Growth of running time**

*Steps against input size $n$ for the main classes; the dashed line is $O(1)$.*

**Counting loop steps: (logarithmic, linear, quadratic) for n = 8, 64, 512.**
```python
def count_steps(n):
    linear = sum(1 for i in range(n))                          # one loop
    quadratic = sum(1 for i in range(n) for j in range(n))     # nested loops
    halving, m = 0, n
    while m > 1:                                               # halving loop
        m //= 2
        halving += 1
    return halving, linear, quadratic

for n in [8, 64, 512]:
    print(n, count_steps(n))
```

**Output**
```text
8 (3, 8, 64)
64 (6, 64, 4096)
512 (9, 512, 262144)
```

When $n$ is multiplied by 8, the halving loop adds only 3 steps, the single loop does 8 times more work, and the nested loops do 64 times more work. This is why algorithms with lower Big O are preferred for large data.

### QL4 · 5 marks

Write a Python program that implements a queue with enqueue, dequeue, front, is_empty and is_full operations. Explain each operation and give two applications of queues.

**Solution**

#### Operations

- **Enqueue** — Add an element at the rear; refused if the queue is full.
- **Dequeue** — Remove and return the element at the front; refused if the queue is empty.
- **Front** — Return the front element without removing it.
- **IsEmpty / IsFull** — Check whether the queue has no elements, or has reached its capacity.

#### Program

**A fixed-capacity queue. (pop(0) is simple to read; collections.deque is faster for large queues.)**
```python
class Queue:
    def __init__(self, capacity):
        self.items = []
        self.capacity = capacity

    def is_empty(self):
        return len(self.items) == 0

    def is_full(self):
        return len(self.items) == self.capacity

    def enqueue(self, x):
        if self.is_full():
            print("Queue is full, cannot add", x)
        else:
            self.items.append(x)         # add at rear

    def dequeue(self):
        if self.is_empty():
            print("Queue is empty")
            return None
        return self.items.pop(0)         # remove from front

    def front(self):
        return None if self.is_empty() else self.items[0]

q = Queue(3)
for c in ["Ali", "Sara", "Omar", "Hina"]:
    q.enqueue(c)
print("Queue:", q.items, "front =", q.front())
print("Served:", q.dequeue())
q.enqueue("Hina")
print("Queue:", q.items)
```

**Output**
```text
Queue is full, cannot add Hina
Queue: ['Ali', 'Sara', 'Omar'] front = Ali
Served: Ali
Queue: ['Sara', 'Omar', 'Hina']
```

#### Applications

- CPU and printer scheduling: jobs are served in the order they arrive.
- Buffering and BFS: keyboard buffers, video streaming and breadth-first search of graphs process items in FIFO order.

### QL5 · 5 marks

Insert the keys 45, 25, 65, 15, 35, 55, 75 into an empty binary search tree. Draw the tree and write its in-order, pre-order and post-order traversals.

**Solution**

#### Building the BST

1. 45 becomes the root.
2. 25 < 45: left child of 45. 65 > 45: right child of 45.
3. 15 < 45, 15 < 25: left child of 25. 35 < 45, 35 > 25: right child of 25.
4. 55 > 45, 55 < 65: left child of 65. 75 > 45, 75 > 65: right child of 65.


![BST with root 45; left child 25 with children 15 and 35; right child 65 with children 55 and 75.](images/unit-2-computational-thinking-and-algorithms-fig23.svg)

*The BST after inserting 45, 25, 65, 15, 35, 55, 75.*


#### Traversals

```python
class Node:
    def __init__(self, k):
        self.key, self.left, self.right = k, None, None

def insert(r, k):
    if r is None:
        return Node(k)
    if k < r.key:
        r.left = insert(r.left, k)
    else:
        r.right = insert(r.right, k)
    return r

def inorder(n):   return inorder(n.left) + [n.key] + inorder(n.right) if n else []
def preorder(n):  return [n.key] + preorder(n.left) + preorder(n.right) if n else []
def postorder(n): return postorder(n.left) + postorder(n.right) + [n.key] if n else []

root = None
for k in [45, 25, 65, 15, 35, 55, 75]:
    root = insert(root, k)
print("In-order:  ", inorder(root))
print("Pre-order: ", preorder(root))
print("Post-order:", postorder(root))
```

**Output**
```text
In-order:   [15, 25, 35, 45, 55, 65, 75]
Pre-order:  [45, 25, 15, 35, 65, 55, 75]
Post-order: [15, 35, 25, 55, 75, 65, 45]
```

The in-order result is in ascending order, as expected for a BST. Pre-order starts with the root 45 and post-order ends with it.

### QL6 · 5 marks

Explain the three criteria for evaluating a computational solution (correctness, clarity, efficiency), using the linear search algorithm as an example.

**Solution**

#### Correctness

A solution is **correct** if it gives the expected output for all valid inputs. It is checked with test cases, including edge cases. Linear search must return the right index when the item is first, in the middle or last, and $-1$ when the item is absent or the list is empty.

**Linear search checked with normal and edge-case tests.**
```python
def linear_search(items, target):
    """Return the index of target in items, or -1 if it is absent."""
    for index in range(len(items)):
        if items[index] == target:
            return index
    return -1

tests = [([4, 9, 2], 4, 0), ([4, 9, 2], 2, 2), ([4, 9, 2], 7, -1), ([], 7, -1)]
for items, target, expected in tests:
    got = linear_search(items, target)
    print(items, target, "->", got, "PASS" if got == expected else "FAIL")
```

**Output**
```text
[4, 9, 2] 4 -> 0 PASS
[4, 9, 2] 2 -> 2 PASS
[4, 9, 2] 7 -> -1 PASS
[] 7 -> -1 PASS
```

#### Clarity

A solution is **clear** if its steps are logical and easy to follow. The function above uses descriptive names (linear_search, items, target, index), a docstring explaining its purpose and a single simple loop, so any reader can understand and maintain it.

#### Efficiency

**Efficiency** is how well the solution uses time and memory. Linear search checks up to $n$ elements, so its time complexity is $O(n)$; it uses only a loop variable, so its space complexity is $O(1)$. It is efficient enough for short or unsorted lists; for a large sorted list binary search ($O(\log n)$) is more efficient.

> **In the exam**
> In such answers write each criterion as a heading, define it in one line and then apply it to the example.
>

## FBISE 2026 questions

Questions from the FBISE HSSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### 2026 Annual I, Set B, MCQ 4 · 1 mark

Which data structure uses the LIFO (Last-In, First-Out) principle?

- A. Linked List
- B. Queue
- **C. Stack** ← correct answer
- D. Array

**Why**

A stack adds (push) and removes (pop) elements only at its top, so the last element added is the first removed. A queue is FIFO.

### 2026 Annual I, Set B, MCQ 5 · 1 mark

Which node in a tree has no children?

- **A. Leaf** ← correct answer
- B. Root
- C. Parent
- D. Subtree

**Why**

A leaf node has no child. The root is the node with no parent; a parent has at least one child; a subtree is a part of a tree, not a node.

### 2026 Annual I, Set B, Q.2 (ii) · 1.5+1.5 = 3 marks

Differentiate between stack and queue with real life examples.

**Solution**

| Stack | Queue |
| --- | --- |
| Follows LIFO: the last element added is removed first. | Follows FIFO: the first element added is removed first. |
| Insertion and deletion at one end, the top. | Insertion at the rear, deletion at the front. |
| Operations: push, pop, top. | Operations: enqueue, dequeue, front. |
| Used in undo, back button, recursion, DFS. | Used in scheduling, buffering, print queue, BFS. |

**Real-life example of a stack:** a pile of plates in a cafeteria; the plate put on last is taken first. **Real-life example of a queue:** students standing in line at a canteen or bank counter; the person who came first is served first.

### 2026 Annual I, Set B, Q.2 (iii) · 1+2 = 3 marks

What is 'linked list'? Also write down its advantages.

**Solution**

**Linked list:** a linear data structure in which elements, called **nodes**, are connected by **pointers**. Each node stores the data and the reference (memory address) of the next node; the last node points to NULL. The first node is reached through head.

##### Advantages

- Dynamic size: it can grow or shrink during execution; no size is declared at the start, so memory is not wasted.
- Easy insertion and deletion at any position: only pointers are changed; no shifting of elements as in an array.
- It can store different types of data, and a doubly linked list can be traversed in both directions.

### 2026 Annual I, Set B, Q.2 (vi) OR · 1.5+1.5 = 3 marks

What is the difference between time complexity and space complexity in evaluating computational solutions?

**Solution**

**Time complexity** measures how the execution time of an algorithm grows with the size of its input $n$. It is found by counting the basic steps (comparisons, assignments) and is written in Big O notation. Example: linear search is $O(n)$, binary search is $O(\log n)$.

**Space complexity** measures how much memory an algorithm uses with respect to the input size: extra variables, arrays and the recursion stack. Example: linear search needs only a few variables, $O(1)$; recursive binary search uses $O(\log n)$ stack space.

So time complexity judges a solution by **speed**, and space complexity by **memory**; a good solution keeps both low, and sometimes one is traded for the other (merge sort is faster than bubble sort but uses $O(n)$ extra memory).

### 2026 Annual I, Set B, Q.2 (viii) OR · 3 marks

Write down the purpose of Enqueue, Dequeue and Front operations of Queue.

**Solution**

A queue is a FIFO (First-In, First-Out) data structure with two ends, front and rear.

- **Enqueue** — Adds a new element at the end (rear, back or tail) of the queue. Before adding, the queue is checked with IsFull.
- **Dequeue** — Removes the existing element from the start (front or head) of the queue, that is, the element that has waited longest. Before removing, IsEmpty is checked.
- **Front** — Returns the element at the front of the queue without removing it, so we can see which item will be served next.

Example: queue [3, 4, 5]; enqueue(6) gives [3, 4, 5, 6]; dequeue() removes 3; front() now returns 4.

### 2026 Annual I, Set B, Q.2 (ix) · 1+2 = 3 marks

What is the advantage of using arrays? Write its two types.

**Solution**

**Advantage:** array elements are stored in contiguous memory locations and identified by indexes, so any element can be reached directly (random access) in $O(1)$ time. Arrays also need no extra memory (metadata or pointers) to store the elements, so they are efficient.

##### Types of arrays

- One-dimensional (1-D) array: elements of the same type stored in a single row; one index reaches an element, for example marks = [2, 4, 8, 12], marks[2] is 8.
- Two-dimensional (2-D) array: also called a matrix; elements stored in rows and columns; two indexes (row, column) reach an element, for example M[1][2].

### 2026 Annual I, Set B, Q.4 OR · 2.5+2.5 = 5 marks

Explain the following tree traversal methods: Pre-order and Post-order. Describe their order of operations with one example each.

**Solution**

**Tree traversal** means visiting every node of a tree exactly once in a systematic order. For a binary tree the methods differ in when the root is visited.


![Binary tree: 1 has children 2 and 3; 2 has children 4 and 5; 3 has a right child 6. The three traversal orders are listed at the right.](images/unit-2-computational-thinking-and-algorithms-fig24.svg)

*Fig. 2.17 to 2.19: The binary tree used by the book for the three depth-first traversals, with the order in which each traversal visits the nodes.*


#### Pre-order traversal (2.5 marks)

- 1. Visit the root node.
- 2. Traverse the left subtree in pre-order.
- 3. Traverse the right subtree in pre-order.

**Example:** for the tree shown, visit root 1, then the left subtree (2, then its children 4 and 5), then the right subtree (3, then 6). Order: **1, 2, 4, 5, 3, 6**. **Use:** processing a node before its children, such as copying a tree or printing a folder before its contents.

#### Post-order traversal (2.5 marks)

- 1. Traverse the left subtree in post-order.
- 2. Traverse the right subtree in post-order.
- 3. Visit the root node.

**Example:** for the same tree, finish the left subtree (4, 5, then 2), then the right subtree (6, then 3), and visit the root 1 last. Order: **4, 5, 2, 6, 3, 1**. **Use:** deleting nodes or freeing memory, because children are processed before their parent.

**Checking both orders in Python.**
```python
class Node:
    def __init__(self, key, left=None, right=None):
        self.key, self.left, self.right = key, left, right

def preorder(n):  return [n.key] + preorder(n.left) + preorder(n.right) if n else []
def postorder(n): return postorder(n.left) + postorder(n.right) + [n.key] if n else []

root = Node(1, Node(2, Node(4), Node(5)), Node(3, None, Node(6)))
print("Pre-order: ", preorder(root))
print("Post-order:", postorder(root))
```

**Output**
```text
Pre-order:  [1, 2, 4, 5, 3, 6]
Post-order: [4, 5, 2, 6, 3, 1]
```

> **In the exam**
> Remember: in pre-order the root comes
>
> first
>
> , in post-order the root comes
>
> last
>
> . Always draw the tree and write the order of operations as numbered steps.
>

### 2026 Annual I, Set D, MCQ 3 · 1 mark

In a circular linked list, the last node points to:

- **A. The first node** ← correct answer
- B. NULL
- C. The previous node
- D. The middle node

**Why**

In a circular linked list the last node's next pointer goes back to the first node, forming a loop; only non-circular lists end with NULL.

### 2026 Annual I, Set D, MCQ 4 · 1 mark

Which tree traversal visits the left subtree first, then the root, and finally the right subtree?

- A. Level-order
- B. Post-order
- **C. In-order** ← correct answer
- D. Pre-order

**Why**

Left, Root, Right is in-order traversal. Pre-order is Root, Left, Right and post-order is Left, Right, Root; level-order visits level by level.

### 2026 Annual I, Set D, Q.2 (i) OR · 1x3 = 3 marks

Write down any three operations of Queue.

**Solution**

A queue is a FIFO (First-In, First-Out) data structure: elements join at the rear and leave from the front. Three of its operations are:

- **Enqueue** — Adds a new element at the end (rear) of the queue, for example enqueue(9) on [3, 4, 5] gives [3, 4, 5, 9].
- **Dequeue** — Removes the element at the start (front) of the queue; on [3, 4, 5, 9] it removes 3.
- **Front** — Returns the front element without removing it.

Other operations are **IsEmpty** (checks whether the queue has no elements) and **IsFull** (checks whether a fixed-size queue is full).

### 2026 Annual I, Set D, Q.2 (ii) · 2+1 = 3 marks

What is an array? Explain with an example.

**Solution**

An **array** is the simplest data structure: a collection of elements of the **same type** stored in **contiguous memory locations**. Each element is identified by an **index** (starting from 0), so any element can be accessed directly. Its size is fixed when it is declared.

**Example:** marks = [2, 4, 8, 12, 16, 18] is a 1-D array of 6 integers. marks[0] is 2 and marks[3] is 12. If the array starts at address 100 and each element takes 1 unit, marks[3] is at address 100 + 3 = 103. A 2-D array (matrix) such as M[4][5] needs two indexes, row and column.

### 2026 Annual I, Set D, Q.2 (viii) OR · 2+1 = 3 marks

What is the concept of correctness in algorithm? Give an example.

**Solution**

An algorithm is **correct** if it produces the expected output for **all valid inputs**. Correctness is checked by running the algorithm on many **test cases** covering different situations, including **edge cases** such as an empty list, a single element, repeated values or negative numbers. If it always gives the expected result, it is considered correct.

**Example:** bubble sort on the unsorted array [5, 2, 9, 1, 5, 6] must give [1, 2, 5, 5, 6, 9], and it must also work for [] and [7]. Similarly, binary search on the sorted array [1, 2, 3, 4, 5] with key 3 must return index 2, and $-1$ for a missing key such as 6.

### 2026 Annual I, Set D, Q.2 (ix) · 1.5+1.5 = 3 marks

How does a doubly linked list differ from a singly linked list? Give example.

**Solution**

| Singly linked list | Doubly linked list |
| --- | --- |
| Each node has 2 parts: data and next. | Each node has 3 parts: prev, data and next. |
| Traversal in one direction only (forward). | Traversal in both directions (forward and backward). |
| Less memory per node (one pointer). | More memory per node (two pointers). |
| Last node's next is NULL. | First node's prev and last node's next are NULL. |

**Example:** singly: head → [A|next] → [B|next] → [C|NULL]. Doubly: NULL ← [prev|1|next] ⇄ [prev|2|next] ⇄ [prev|3|next] → NULL. A browser's back and forward buttons suit a doubly linked list, since we move both ways.

### 2026 Annual I, Set D, Q.2 (x) OR · 1x3 = 3 marks

Write down the purpose of push, pop and top operations of stack.

**Solution**

A stack is a LIFO (Last-In, First-Out) structure in which all operations take place at the **top**.

- **Push** — Adds a new element at the top of the stack (after checking IsFull to avoid overflow).
- **Pop** — Removes the existing element from the top of the stack and returns it (after checking IsEmpty to avoid underflow).
- **Top** — Returns the top element without removing it, so we can see the most recently added item.

Example: push(A), push(B), push(C) gives [A, B, C]; top() returns C; pop() removes C, leaving [A, B].

### 2026 Annual I, Set D, Q.2 (xi) · 3 marks

What will be the time and space complexity of finding the sum of digits in a list?

**Solution**

To find the sum of the numbers (digits) in a list of $n$ elements, we set total = 0 and add each element once in a loop.

```python
digits = [4, 0, 9, 6]
total = 0
for d in digits:        # the loop runs n times
    total += d
print("Sum =", total)
```

**Output**
```text
Sum = 19
```

- **Time complexity: O(n) .** Each of the n elements is visited and added once, so the number of steps grows linearly with the length of the list.
- **Space complexity: O(1) .** Only one extra variable (total) and a loop variable are used, whatever the size of the list.

(For the book's version, the sum of the digits of one integer with $d$ digits, time is $O(d)$, that is $O(\log n)$ for the number $n$, and space is again $O(1)$.)

### 2026 Annual I, Set D, Q.3 OR · 2.5+2.5 = 5 marks

Explain the following tree traversal methods: In-order and Pre-order. Describe their order of operations with one example each.

**Solution**

**Tree traversal** is the systematic visiting of every node of a tree exactly once. In a binary tree each node has a left and a right subtree, and the traversal methods differ in when the root is visited.


![Binary tree: 1 has children 2 and 3; 2 has 4 and 5; 3 has 6 and 7. The three traversal orders are listed at the right.](images/unit-2-computational-thinking-and-algorithms-fig25.svg)

*Fig. 2.20: A complete binary tree of 7 nodes and its in-order, pre-order and post-order traversals.*


#### In-order traversal (2.5 marks)

- 1. Traverse the left subtree in in-order.
- 2. Visit the root node.
- 3. Traverse the right subtree in in-order.

**Example:** in the tree shown, first go to the leftmost node 4, then its parent 2, then 5; the left subtree is done, so visit root 1; then the right subtree gives 6, 3, 7. Order: **4, 2, 5, 1, 6, 3, 7**. **Use:** in a binary search tree, in-order visits the keys in ascending (sorted) order.

#### Pre-order traversal (2.5 marks)

- 1. Visit the root node.
- 2. Traverse the left subtree in pre-order.
- 3. Traverse the right subtree in pre-order.

**Example:** visit root 1, then the left subtree (2, 4, 5), then the right subtree (3, 6, 7). Order: **1, 2, 4, 5, 3, 6, 7**. **Use:** when a node must be processed before its children, for example copying a tree or listing a folder before the files inside it.

**Checking both orders in Python.**
```python
class Node:
    def __init__(self, key, left=None, right=None):
        self.key, self.left, self.right = key, left, right

def inorder(n):  return inorder(n.left) + [n.key] + inorder(n.right) if n else []
def preorder(n): return [n.key] + preorder(n.left) + preorder(n.right) if n else []

root = Node(1, Node(2, Node(4), Node(5)), Node(3, Node(6), Node(7)))
print("In-order: ", inorder(root))
print("Pre-order:", preorder(root))
```

**Output**
```text
In-order:  [4, 2, 5, 1, 6, 3, 7]
Pre-order: [1, 2, 4, 5, 3, 6, 7]
```

> **In the exam**
> In-order: root in the
>
> middle
>
> (L, Root, R). Pre-order: root
>
> first
>
> (Root, L, R). Draw the tree and number the steps for full marks.
>

## Exam focus

1. Tree traversals: in-order, pre-order and post-order with the order of operations and an example tree. (long) Came as the 5-mark Section C question in both 2026 sets (Set B Q.4 OR, Set D Q.3 OR) and as an MCQ. Go to answer
2. Differentiate between stack and queue with real-life examples; purposes of push, pop, top and enqueue, dequeue, front. (short) Four 2026 short questions and an MCQ came from stacks and queues. Go to answer
3. What is a linked list? Advantages; singly versus doubly; circular linked list. (short) Asked in both 2026 sets (Set B Q.2 (iii), Set D Q.2 (ix)) and as an MCQ. Go to answer
4. What is an array? Advantages and its two types (1-D and 2-D). (short) Asked in both 2026 sets (Set B Q.2 (ix), Set D Q.2 (ii)). Go to answer
5. Difference between time complexity and space complexity; Big O classes with examples. (short) Set B Q.2 (vi) OR; Big O is the core of evaluating efficiency. Go to answer
6. Correctness of an algorithm with an example (test cases and edge cases). (short) Set D Q.2 (viii) OR; correctness, clarity and efficiency are the unit's second SLO. Go to answer
7. Time and space complexity of case-study problems (sum of digits, factorial, largest, prime, average, GCD, vowels). (short) Set D Q.2 (xi) asked exactly this type; the book's SRQs follow the same pattern. Go to answer
8. Binary search: steps, program, trace and derivation of $O(\log n)$; compare with linear search. (long) The key algorithm of the unit; MCQs on its complexity are common. Go to answer
9. Bubble sort versus merge sort for a large list. (long) Book ERQ 1; tests time complexity and clarity together. Go to answer
10. Tree terms (root, leaf, parent, child, siblings, level) and the BST property. (mcq) Leaf node was a 2026 MCQ; BSTs are named in the SLOs. Go to answer
11. Four pillars of computational thinking with examples. (short) Opening topic of the unit and a source of scenario MCQs. Go to answer



---

# Computer Science, Class 12 — Programming fundamentals

*Class 12 Computer Science, unit 3, book pages 59–99*


Part of **[Computer Science, Class 12](https://fbisefold.vercel.app/cs-12)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/cs-12/unit-3-programming-fundamentals>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

This unit moves from writing small Python programs to organising larger ones. It compares the functional and object-oriented programming paradigms, then uses Python's data structures (lists, tuples, sets, dictionaries and nested lists), files, GUIs with Tkinter and Pygame, and SQLite databases to solve real problems. It ends with the techniques that make programs correct: debugging with print statements, breakpoints and watchpoints, and unit testing.

### Learning outcomes (4)

- Understand and evaluate applications of various programming paradigms.
- Use more advanced programming constructs such as data structures (lists and so on), file handling (disk I/O to write to storage) and databases in Python.
- Implement complex algorithms that use lists and other data structures in Python.
- Use more advanced techniques (unit tests, breakpoints, watches) for testing and debugging code in Python.

## 3.1 Programming paradigm · Often examined

A **programming paradigm** is a style or method of writing and organising program code. It decides how the code is structured, how control flows from one statement to the next, and how data is managed. In other words, it is a particular methodology for using a programming language to solve a problem.

A programmer may create his own functions and structures inside a language, but these are not a paradigm. The paradigm comes from the language itself: the language gives guidelines, tools and features that tell the programmer *what* to build and *how* to build it. For example, Python supports both the functional and the object-oriented paradigms, while SQL follows the declarative (query) style.

### Why paradigms are important

- Complexity reduction: a paradigm breaks a big, complex problem into smaller parts (functions or objects) that are easier to understand and solve.
- Structure: code, program flow and data are organised in a standard, predictable way, so the program is easier to read, test and maintain.
- Standard tools: each paradigm comes with well-known techniques that many programmers already use, so a team can work together more easily.
- Focus: the developer concentrates on the task in hand instead of reinventing a way to organise the program.

**Common programming paradigms (the book studies the functional and object-oriented paradigms)**

| Paradigm | Main idea | Unit of the program | Example languages |
| --- | --- | --- | --- |
| Procedural (imperative) | A sequence of steps that change variables | Procedure / block of statements | C, Pascal, Python |
| Functional | Solve by calling functions; avoid changing state | Function | Haskell, Lisp, Python |
| Object-oriented | Model the problem as objects that hold data and behaviour | Class and object | Java, C++, Python |
| Declarative (query) | State *what* result is wanted, not how | Query / rule | SQL |

> **In the exam**
> A 3-mark definition answer: definition (a style or methodology of organising code), what it controls (structure, flow, data) and one benefit (complexity reduction) with a named example (functional, OOP).
>

## 3.1.1 Functional programming · Often examined

**Functional programming** is a paradigm in which the program is divided into functions according to their functionality. The solution of the problem is broken into segments and each segment is handled by a function. Every step of the solution is mapped to a group of functions.

In functional programming the developer focuses on ***what*** is to be achieved rather than ***how*** to achieve it. Functions take inputs and return outputs and, ideally, do not change any value outside themselves (they have no side effects and do not change the program's state). This is why the MCQ phrase "uses functions without changing state" means functional programming.

- **Pure function** — A function whose result depends only on its inputs and which does not change any variable outside itself. Calling it twice with the same input always gives the same output.
- **Higher-order function** — A function that takes another function as an argument or returns a function, for example Python's map() and filter().
- **Lambda** — A small nameless function written in one line, such as lambda n: n * 2.

**Table 3.1: Pros and cons of functional programming**

| Pros | Cons |
| --- | --- |
| Simpler code. | Not easy for beginners; needs practice. |
| Code is easier to track for logic and to debug. | May involve overhead, especially when handling large data structures. |
| Functions are easier to test and run. | Complex algorithms may be harder to express, often requiring higher-order functions. |
| Naturally supports parallel and concurrent programming. | Requires careful handling of data sharing and synchronisation for efficient execution. |
| Emphasises what to compute rather than how, hence more concise code. | May be less efficient in performance-critical scenarios. |

If the flow of the solution is clear, functional programming makes the work easier. Updating the code for any change is simple, because only the particular function that is affected needs to be modified; the whole program does not need to be read and understood again.

#### Functional style in Python

Use small pure functions with map(), filter() and a lambda to process a list of marks.

**Functional style: data flows through functions**
```python
# Functional style: small pure functions, no global state is changed
def square(n):
    return n * n

def is_even(n):
    return n % 2 == 0

marks = [3, 8, 5, 10, 6]

squares = list(map(square, marks))           # apply square() to every item
evens = list(filter(is_even, marks))          # keep only the even items
total = sum(map(lambda n: n * 2, marks))      # lambda = small nameless function

print("Original list:", marks)
print("Squares:", squares)
print("Even marks:", evens)
print("Sum of doubled marks:", total)
```

**Output**
```text
Original list: [3, 8, 5, 10, 6]
Squares: [9, 64, 25, 100, 36]
Even marks: [8, 10, 6]
Sum of doubled marks: 64
```

- Lines 2 to 6 define two pure functions. Each one only returns a value; neither changes the list.
- Line 10: map(square, marks) applies square() to every element; list() collects the results.
- Line 11: filter(is_even, marks) keeps only the elements for which is_even() returns True.
- Line 12: a lambda doubles each mark and sum() adds them: 6 + 16 + 10 + 20 + 12 = 64 .
- The original list marks is unchanged at the end, which is the functional idea of not changing state.

For comparison, the same total written in the ordinary step-by-step (imperative) style changes the variable total in every pass of the loop:

**Imperative style: state changes inside a loop**
```python
# Imperative (procedural) style: a variable is changed step by step
marks = [3, 8, 5, 10, 6]
total = 0
for m in marks:
    total = total + m * 2      # state (total) changes in every pass
print("Sum of doubled marks:", total)
```

**Output**
```text
Sum of doubled marks: 64
```

> **Remember**
> Functional programming = program made of functions, focus on
>
> what
>
> not
>
> how
>
> , no change of state. Typical uses: small applications, data processing, parallel tasks.
>

## 3.1.2 Object oriented programming · Often examined

**Object oriented programming (OOP)** is a software development paradigm based on data and objects. An object contains **attributes** (data that describe its properties) and **methods** (functions that define its behaviour). Programs are built around objects that copy real-world things, such as a car, a fruit or a bank account, so developers understand the problem more naturally.

The main advantage of OOP is that the emphasis in problem solving is on **objects and not on the logic**. OOP is implemented through **classes**: first a class defines the object and its functions, and later actual instances (objects) are created when they are needed in the program. OOP limits direct access to data, which gives safety and reliability of data and programs. It is very useful for complex systems in which developers map real objects and their relationships.

**Table 3.2: Pros and cons of object oriented programming**

| Pros | Cons |
| --- | --- |
| Simplifies complex systems by breaking them into smaller reusable components. | May result in complex designs if not implemented thoughtfully. |
| Hides implementation details, hence improving code maintainability and security. | At times code is harder to understand and debug due to encapsulation. |
| Establishes hierarchical relationships between classes. | Rigid design due to inheritance may reduce flexibility. |
| Objects of different types are treated as if they were of the same type. | Polymorphism increases complexity, making code harder to understand and reason about. |
| Represents real-world objects and their relationships effectively. | May not be well-suited for certain problems, such as computationally intensive tasks. |

### Key concepts: class and object

- **Class** — An object creation stencil or template. It specifies the attributes (variables or properties) and methods (functions) that its objects will hold.
- **Object** — An instance of a class that denotes a real thing, such as a person, a car or a bank account. Every object has its own attribute values but uses the methods defined in the class.
- **Instance** — Creating an object from a class is called instantiation; the object is an instance of that class.

A class is like the map of a house; each house (object) built from that map has particular properties such as size, colour or number of rooms. All objects share the basic structure defined by the class but have their own values. In the book's example the class StationaryItem is the stencil for every stationery item in a bookshop:

**One class, two objects with different attribute values**

| Class: StationaryItem | Object 1: a blue XYZ pen | Object 2: a red ABC pencil |
| --- | --- | --- |
| name | "Pen" | "Pencil" |
| price | 200 | 100 |
| color | "Blue" | "Red" |
| brand | "XYZ" | "ABC" |
| methods | get_price(), set_price() | same methods |

#### The StationaryItem class in Python

Write the class with a constructor and the methods get_price() and set_price(), then create the two objects of the table.

**Class, objects, attributes and methods**
```python
class StationaryItem:
    def __init__(self, name, price, color, brand):   # constructor: runs when an object is made
        self.name = name          # attributes (data)
        self.price = price
        self.color = color
        self.brand = brand

    def get_price(self):          # method (behaviour)
        return self.price

    def set_price(self, new_price):
        self.price = new_price

pen = StationaryItem("Pen", 200, "Blue", "XYZ")        # object 1
pencil = StationaryItem("Pencil", 100, "Red", "ABC")   # object 2

print(pen.name, pen.color, pen.get_price())
print(pencil.name, pencil.color, pencil.get_price())
pencil.set_price(120)
print("New price of pencil:", pencil.get_price())
```

**Output**
```text
Pen Blue 200
Pencil Red 100
New price of pencil: 120
```

- Line 1: class starts the definition of the template.
- Line 2: __init__ is the constructor. It runs automatically when an object is created and stores the four attribute values. self means "this object".
- Lines 8 to 12: two methods read and change the price, so other code does not touch the attribute directly.
- Lines 14 and 15 create two objects (instances) from the same class.
- Line 19 changes only the pencil's price; the pen is not affected because each object keeps its own data.

### Encapsulation

**Encapsulation** is information hiding: the data (attributes) and the methods that operate on the data are combined into a single unit, the class. Direct access to some components is not allowed; they are reached only through designated methods. The internal working of the object stays hidden. Encapsulation protects data from unwanted access or changes and makes code modular and easier to read.

In a bank, the holder's name, account number and balance are critical. Instead of changing the balance directly, deposit(amount) adds to it, withdraw(amount) subtracts from it and get_balance() reads it without changing it.

#### Encapsulation: a bank account

Hide the balance so that it can be changed only through methods.

**Encapsulation with a private attribute**
```python
class BankAccount:
    def __init__(self, holder, balance):
        self.holder = holder
        self.__balance = balance          # two underscores: hidden (private) attribute

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount

    def withdraw(self, amount):
        if amount <= self.__balance:
            self.__balance -= amount
        else:
            print("Insufficient balance")

    def get_balance(self):
        return self.__balance

acc = BankAccount("Ayesha", 5000)
acc.deposit(1500)
acc.withdraw(10000)
acc.withdraw(2000)
print("Balance:", acc.get_balance())
try:
    print(acc.__balance)                  # direct access is blocked
except AttributeError:
    print("Direct access to __balance is not allowed")
```

**Output**
```text
Insufficient balance
Balance: 4500
Direct access to __balance is not allowed
```

The name __balance (two leading underscores) makes the attribute private: code outside the class cannot read it as acc.__balance. The withdrawal of 10000 is refused by the method's check, which protects the data. Final balance: 5000 + 1500 − 2000 = 4500.

### Abstraction

**Abstraction** shows only the necessary information and hides the background details or implementation. A driver uses start, stop and accelerate, but how the engine burns fuel and how gears shift are hidden. In code, the user of a class only needs to know the names of its methods, not how they are written.

> **Tip**
> Encapsulation is
>
> how
>
> data is hidden (bundling data with methods and restricting access). Abstraction is
>
> what
>
> is shown to the user (only the essential features).
>

### Inheritance

**Inheritance** lets you create new classes (subclasses or derived classes) from existing parent classes. A subclass inherits the attributes and methods of its parent, which reduces repetition of code and extends existing structures efficiently. A Vehicle has speed, colour, wheels and the operations accelerate() and brake(). A Car is a type of vehicle, so it inherits all these and adds its own, such as seatingCapacity and openSunroof().

#### Inheritance: Vehicle and Car

Create Car as a child class of Vehicle.

**Car reuses everything in Vehicle**
```python
class Vehicle:                          # parent (base) class
    def __init__(self, color, wheels):
        self.color = color
        self.wheels = wheels
        self.speed = 0

    def accelerate(self, amount):
        self.speed += amount

    def brake(self):
        self.speed = 0

class Car(Vehicle):                     # child (derived) class inherits Vehicle
    def __init__(self, color, seating_capacity):
        super().__init__(color, 4)      # reuse the parent constructor
        self.seating_capacity = seating_capacity

    def open_sunroof(self):             # extra behaviour only a Car has
        return "Sunroof opened"

c = Car("White", 5)
c.accelerate(60)                        # inherited method
print("Colour:", c.color, "| Wheels:", c.wheels, "| Speed:", c.speed)
print("Seats:", c.seating_capacity, "|", c.open_sunroof())
c.brake()
print("Speed after brake:", c.speed)
```

**Output**
```text
Colour: White | Wheels: 4 | Speed: 60
Seats: 5 | Sunroof opened
Speed after brake: 0
```

Writing class Car(Vehicle) makes Car a child of Vehicle. super().__init__() calls the parent constructor, so colour, wheels and speed are set without rewriting code. accelerate() and brake() are used by the Car object although they are written only in Vehicle.

### Polymorphism

**Polymorphism** ("many forms") allows objects of different classes to be treated as instances of a common type, although each class implements the common operation in its own way. It allows generic code that works with many kinds of objects. A triangle, a rectangle and a circle are all shapes, but the area of a triangle needs base and height, a rectangle needs length and width, and a circle needs the radius. Instead of three differently named methods, each class has an area() method and the same instruction gives the correct result for each object.

#### Polymorphism: one method name, many shapes

Call area() on a triangle, a rectangle and a circle in one loop.

**Polymorphism through method overriding**
```python
import math

class Shape:
    def area(self):
        return 0

class Triangle(Shape):
    def __init__(self, base, height):
        self.base, self.height = base, height
    def area(self):                       # same method name, own formula
        return 0.5 * self.base * self.height

class Rectangle(Shape):
    def __init__(self, length, width):
        self.length, self.width = length, width
    def area(self):
        return self.length * self.width

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius
    def area(self):
        return round(math.pi * self.radius ** 2, 2)

shapes = [Triangle(6, 4), Rectangle(5, 3), Circle(2)]
for s in shapes:                          # one instruction, three behaviours
    print(type(s).__name__, "area =", s.area())
```

**Output**
```text
Triangle area = 12.0
Rectangle area = 15
Circle area = 12.57
```

The loop does not check the type of s. Python calls the area() that belongs to each object's own class: (1)/(2) × 6 × 4 = 12, 5 × 3 = 15 and π × 2^{2} ≈ 12.57.

> **In the exam**
> The four pillars of OOP are encapsulation, abstraction, inheritance and polymorphism (2026 Set D MCQ: "Encapsulation, Abstraction, Inheritance"). Inheritance is the concept that creates new classes from existing ones to reduce code repetition (2026 Set B MCQ).
>

## 3.2 Python building blocks (revision)

Unit 3 uses Python constructs from Grade 11 in every program. This short revision collects them so that the programs in the rest of the unit are easy to follow.

### Data types and operators

**Built-in data types used in this unit**

| Type | Example | Mutable? |
| --- | --- | --- |
| int | 17 | no |
| float | 5.6 | no |
| str | "Hina" | no |
| bool | True | no |
| list | [1, 2, 3] | yes |
| tuple | (1, 2, 3) | no |
| set | {1, 2, 3} | yes |
| dict | {"a": 1} | yes |

**Python operators**

| Operator group | Operators | Example and result |
| --- | --- | --- |
| Arithmetic | + − ∗ / // % ∗ ∗ | 7 // 2 gives 3, 7 % 2 gives 1 |
| Relational | == ! = < > <= >= | 5 >= 3 gives True |
| Logical | and, or, not | True and False gives False |
| Assignment | = + = − = ∗ = | x += 1 adds 1 to x |
| Membership | in, not in | 2 in [1, 2] gives True |

**Data types and operators**
```python
age = 17                 # int: whole number
height = 5.6             # float: number with a decimal point
name = "Hina"            # str: text
passed = True            # bool: True or False
print(type(age), type(height), type(name), type(passed))
print(7 / 2, 7 // 2, 7 % 2, 2 ** 5)       # division, floor division, remainder, power
print(10 > 3 and 2 > 5, not passed)       # logical operators
print("Py" + "thon", "ab" * 3)            # string joining and repetition
```

**Output**
```text
<class 'int'> <class 'float'> <class 'str'> <class 'bool'>
3.5 3 1 32
False False
Python ababab
```

### Control structures

**Selection** (if, elif, else) chooses one path. **Repetition** (for, while) repeats statements. break leaves a loop and continue skips to the next pass. Python marks a block by indentation (4 spaces), not by braces.

**Selection and loops**
```python
marks = [45, 78, 91, 33]
for m in marks:                     # for loop: repeats once for each item
    if m >= 80:                     # if-elif-else: choose one path
        grade = "A"
    elif m >= 50:
        grade = "B"
    elif m >= 40:
        grade = "C"
    else:
        grade = "Fail"
    print(m, grade)

n = 1
while n <= 16:                      # while loop: repeats while the condition is True
    print(n, end=" ")
    n = n * 2
print()
for i in range(1, 10):
    if i == 4:
        continue                    # skip the rest of this pass
    if i == 7:
        break                       # leave the loop completely
    print(i, end=" ")
```

**Output**
```text
45 C
78 B
91 A
33 Fail
1 2 4 8 16
1 2 3 5 6
```

### Functions

A **function** is a named block of code that does one job. It is defined with def, receives values through **parameters**, and sends a result back with return. Functions let us reuse code and split a big problem into small parts, which is the basis of complexity reduction.

**Defining and calling functions**
```python
def area_of_rectangle(length, width=1):     # width has a default value
    """Return the area of a rectangle."""
    return length * width

def describe(n):
    if n % 2 == 0:
        return "even"
    return "odd"

a = area_of_rectangle(4, 5)     # arguments 4 and 5 go to length and width
b = area_of_rectangle(7)        # width uses its default value 1
print(a, b)
print(9, "is", describe(9))
```

**Output**
```text
20 7
9 is odd
```

### Strings

A **string** is a sequence of characters. Characters are numbered from index 0; a negative index counts from the end. Strings are immutable, so methods such as upper() return a new string.

**Common string operations**
```python
s = "Programming Fundamentals"
print(len(s))               # number of characters
print(s[0], s[-1])          # first and last character (index starts at 0)
print(s[0:11])              # slicing: characters 0 to 10
print(s.upper())
print(s.lower().count("a"))
print(s.split())            # break into a list of words
print(s.replace("Fundamentals", "Basics"))
print("gram" in s)
```

**Output**
```text
24
P s
Programming
PROGRAMMING FUNDAMENTALS
3
['Programming', 'Fundamentals']
Programming Basics
True
```

> **Common mistake**
> Indexes start at 0, so the third element is at index 2. A slice
>
> s[a:b]
>
> stops
>
> before
>
> index
>
> b
>
> .
>

## 3.2.1 List · Often examined

A **list** is a basic data structure in Python that holds a group of elements in a sequence. It is written in square brackets, for example [85, 92, 78]. Lists are flexible: one list may hold elements of different data types (integers, strings, booleans and so on).

- Ordered: the order in which items are added is kept. Index 0 holds the first item, index 1 the second, and so on. This lets us retrieve an item by its position.
- Mutable and dynamic: items can be added, changed or removed at any time, so the size of a list changes as needed.
- Duplicates allowed: the same value may appear more than once.

**Common list operations**

| Function / method | What it does | Example |
| --- | --- | --- |
| insert(i, x) | puts x at index i and shifts later items right | g.insert(2, 90) |
| append(x) | adds x at the end | g.append(100) |
| remove(x) | deletes the first item equal to x (error if x is absent) | g.remove(78) |
| pop(i) | deletes and returns the item at index i (last item if i is omitted) | g.pop(2) |
| len(g), sum(g) | number of items, total of the items | sum(g) / len(g) |
| x in g | True if x is in the list | 88 in g |

#### Fig. 3.2: add and remove items from a list

A list stores 5 grades of a student. Insert, append, remove and pop grades, then find the average without a loop.

**Fig. 3.2 (numbered from line 1)**
```python
student_grades = [85, 92, 78, 95, 82]

student_grades.insert(2, 90)
print("Grades after adding a new grade:", student_grades)
student_grades.append(100)
print("Grades after adding another new grade:", student_grades)

student_grades.remove(78)
print("Grades after removing a grade:", student_grades)
lowest_grade = student_grades.pop(2)
print("Grades after removing the grade on index 2:", student_grades)

if 88 in student_grades:
    student_grades.remove(88)
else:
    print("Grade 88 not found in the list")

average_grade = sum(student_grades) / len(student_grades)
print("Average grade:", {average_grade})
```

**Output**
```text
Grades after adding a new grade: [85, 92, 90, 78, 95, 82]
Grades after adding another new grade: [85, 92, 90, 78, 95, 82, 100]
Grades after removing a grade: [85, 92, 90, 95, 82, 100]
Grades after removing the grade on index 2: [85, 92, 95, 82, 100]
Grade 88 not found in the list
Average grade: {90.8}
```

#### Line-by-line explanation

- Line 1 creates the list student_grades with 5 elements.
- Line 3: insert(2, 90) places 90 at index 2; 78, 95 and 82 move one place right.
- Line 5: append(100) adds 100 at the end.
- Line 8: remove(78) deletes the value 78 (we know the value).
- Line 10: pop(2) deletes the element at index 2, which is now 90 (we know the position). The removed value is kept in lowest_grade .
- Lines 13 to 16: 88 is removed only if it is in the list. Without this if-else, remove(88) would stop the program with a ValueError.
- Line 18: sum() and len() give the average 454/5 = 90.8 without writing a loop.

> **Note**
> Line 19 is printed exactly as in the book. The curly brackets around
>
> average_grade
>
> turn it into a set, which is why the output shows {90.8}. Write
>
> print("Average grade:", average_grade)
>
> to print just 90.8.
>

#### Activity 1: remove all odd numbers

Extend the program of Fig. 3.2 to search for all odd numbers in the list and remove them.

```python
student_grades = [85, 92, 78, 95, 82]
student_grades.insert(2, 90)
student_grades.append(100)
print("List before:", student_grades)

odd_numbers = [g for g in student_grades if g % 2 != 0]   # find the odd items
print("Odd numbers found:", odd_numbers)
for g in odd_numbers:
    student_grades.remove(g)                              # remove each one
print("List after removing odd numbers:", student_grades)
```

**Output**
```text
List before: [85, 92, 90, 78, 95, 82, 100]
Odd numbers found: [85, 95]
List after removing odd numbers: [92, 90, 78, 82, 100]
```

The odd numbers are first collected in a separate list (a value is odd when g % 2 != 0). They are then removed one by one. Removing items from a list while looping over the *same* list skips elements, so the separate list is the safe method.

> **Common mistake**
> remove()
>
> takes a
>
> value
>
> ,
>
> pop()
>
> takes an
>
> index
>
> .
>
> append()
>
> takes exactly one item:
>
> append(4, 5)
>
> is a TypeError.
>

## 3.2.2 Tuples

A **tuple** is written with round brackets, for example (85, 92, 78). It is a special type of list with one feature: it is **immutable**, so its contents cannot be updated once it is created. We can read the items and their arrangement but cannot add, remove or rearrange them. Tuples are used when a set of values must stay in order and unchanged throughout the program, for example the days of the week or geographical coordinates (latitude, longitude).

#### Fig. 3.3: tuples

Create a tuple of grades, access items by index, test membership, count a value and join two tuples.

**Fig. 3.3**
```python
grades = (85, 92, 78, 92, 85, 95)
print(grades)
print("First grade:", grades[0])
print("Third grade:", grades[2])
if 92 in grades:
    print("Student got 92")
print(grades.count(92))
new_grades = grades + (88, 90)
print(new_grades)
```

**Output**
```text
(85, 92, 78, 92, 85, 95)
First grade: 85
Third grade: 78
Student got 92
2
(85, 92, 78, 92, 85, 95, 88, 90)
```

- Line 1 creates the tuple; line 2 prints it, showing that duplicates (85 and 92) are allowed.
- Lines 3 and 4 access items by index (index starts at 0), so grades[2] is the third grade, 78.
- Line 5 uses the in operator to check whether 92 is present.
- Line 7: count(92) returns how many times 92 appears (2).
- Line 8: the + operator joins two tuples into a new tuple; the original is not changed.

> **Note**
> The book's printed output shows "88. 90" in the last line; the correct output is "88, 90" as shown above.
>

Trying to change a tuple stops the program with an error:

```python
days = ("Monday", "Tuesday", "Wednesday")
days[0] = "Sunday"
```

**Output**
```text
Traceback (most recent call last):
  File "prog.py", line 2, in <module>
    days[0] = "Sunday"
    ~~~~^^^
TypeError: 'tuple' object does not support item assignment
```

**List versus tuple**

| List | Tuple |
| --- | --- |
| Square brackets [ ] | Round brackets ( ) |
| Mutable: items can be added, changed, removed | Immutable: cannot be changed after creation |
| Methods such as append(), insert(), remove(), pop() | Only count() and index() |
| Used for data that changes | Used for fixed data (days, coordinates) |

## 3.2.3 Sets

A **set** is written with curly brackets, for example {85, 92, 78}. It is a collection of **unique** and **unordered** elements: a set cannot hold duplicate values, and if the same value is added twice only one copy is kept. Because it is unordered, a set has no index. Sets are used to store unique usernames, product IDs and so on, and the in operator checks very quickly whether an element is present.

#### Fig. 3.4: sets

Create a set of grades containing duplicates, add a grade and check membership.

**Fig. 3.4**
```python
grades = {85, 92, 78, 92, 85, 95}
print(grades)
grades.add(88)
print(grades)
if 92 in grades:
    print("Student has 92 among the grades.")
```

**Output**
```text
{92, 85, 78, 95}
{78, 85, 88, 92, 95}
Student has 92 among the grades.
```

- Line 1: the duplicates 85 and 92 are removed automatically, so the set keeps 4 values.
- Line 3: add(88) inserts a new element.
- Line 5: in checks whether 92 exists and line 6 prints the message.

> **Note**
> A set has no fixed order. The order in which Python prints the elements is decided internally (it may even change after an add()), so never rely on the position of an element in a set.
>

Sets also support the mathematical operations union, intersection and difference:

**Set operations**
```python
a = {1, 2, 3, 4}
b = {3, 4, 5}
print(a | b)        # union: items in either set
print(a & b)        # intersection: items in both sets
print(a - b)        # difference: items in a but not in b
a.discard(1)        # remove an item (no error if missing)
print(a, len(a))
```

**Output**
```text
{1, 2, 3, 4, 5}
{3, 4}
{1, 2}
{2, 3, 4} 3
```

## 3.2.4 Dictionary · Often examined

A **dictionary** stores data as **key-value pairs**, written as {key: value}. Each key is linked with one value, just like a phone book where the person's name (key) is linked with the phone number (value). A list is searched by index, while a dictionary is searched by its key.

- Keys must be unique and unchangeable (immutable) types such as strings, integers or tuples. A duplicate key is not created; assigning to an existing key updates its value.
- Values can be any type : text, numbers, lists and even other dictionaries.
- Dictionaries keep the link between keys and values (for example usernames and passwords) and, in Python 3.7 and later, remember the order in which keys were inserted.

**Dictionary operations**

| Operation | Syntax |
| --- | --- |
| Create | d = {’Amir’: 90} |
| Read a value | d[’Amir’] |
| Add or update | d[’Zaid’] = 88 |
| Delete | del d[’Amir’] |
| Check a key | ’Amir’ in d |
| Loop over pairs | for k, v in d.items(): |

#### Fig. 3.5: dictionary of student grades

Create a dictionary of three students, add Zaid, update Bilal, delete Dilawar and confirm the deletion.

**Fig. 3.5 (line 13 deletes Dilawar)**
```python
student_grades = {
    'Amir': 90,
    'Bilal': 85,
    'Dilawar': 92
}

for student, grade in student_grades.items():
    print(f"{student}: {grade}")

student_grades['Zaid'] = 88
student_grades['Bilal'] = 87

del student_grades['Dilawar']

if 'Dilawar' in student_grades:
    print(f"\n Dilawar's grade:", student_grades['Dilawar'], "\n")
else:
    print("Student Dilawar not found \n")

for student, grade in student_grades.items():
    print(f"{student}: {grade}")
```

**Output with line 13**
```text
Amir: 90
Bilal: 85
Dilawar: 92
Student Dilawar not found

Amir: 90
Bilal: 87
Zaid: 88
```

- Lines 1 to 5 create the dictionary: names are keys and marks are values.
- Lines 7 and 8: items() gives each key-value pair, which the loop prints.
- Line 10 adds a new key 'Zaid' at the end. Line 11 uses an existing key 'Bilal', so its value is updated from 85 to 87, not duplicated.
- Line 13: del removes the key 'Dilawar' and its value.
- Lines 15 to 18 check whether 'Dilawar' is still a key; lines 20 and 21 print the final dictionary for confirmation.

If line 13 is commented out (# del student_grades[’Dilawar’]), Dilawar is not deleted:

**Output without line 13**
```text
Amir: 90
Bilal: 85
Dilawar: 92

 Dilawar's grade: 92

Amir: 90
Bilal: 87
Dilawar: 92
Zaid: 88
```

#### Fig. 3.6: search an entry in a dictionary

Start with an empty dictionary, take student names and test numbers from the user until 'q' is entered, then search for a student.

**Fig. 3.6**
```python
student_test_number = {}
while True:
    name = input("Enter student name (or 'q' to quit): ")
    if name.lower() == 'q':
        break
    grade = float(input("Enter Test-Number for {}: ".format(name)))
    student_test_number[name] = grade

name = input("Enter student name to view test-number: ")
if name in student_test_number:
    print(f"{name}'s test-number: {student_test_number[name]}")
else:
    print(f"Student '{name}' not found.")
```

**Sample run (user input shown after each prompt)**
```text
Enter student name (or 'q' to quit): Amir
Enter Test-Number for Amir: 90
Enter student name (or 'q' to quit): Bilal
Enter Test-Number for Bilal: 87
Enter student name (or 'q' to quit): Dilawar
Enter Test-Number for Dilawar: 92
Enter student name (or 'q' to quit): Zaid
Enter Test-Number for Zaid: 88
Enter student name (or 'q' to quit): q
Enter student name to view test-number: Bilal
Bilal's test-number: 87.0
```

- Line 1 creates an empty dictionary. Line 2 starts an endless loop that stops only at break .
- Line 4: lower() accepts both 'q' and 'Q' to quit.
- Line 6 converts the typed test number to float (so 87 is stored as 87.0) and line 7 stores it under the student's name.
- Lines 9 to 13 search the dictionary with in and print the value or a 'not found' message.

### Finding a value in a dictionary versus a list

Searching a dictionary takes much less time than searching a list. To find a value in a list, Python checks the items one by one (linear search), so the time grows with the size of the list. A dictionary uses the key to jump directly to the value (hashing), so the time stays almost the same however large it is. The book tested this with 1 lakh (100 000) random 4-character entries; the program below repeats the experiment.

**Timing a search in a list and in a dictionary**
```python
import random, string, time

# 1 lakh (100000) random 4-letter strings in a list, and the same strings as dictionary keys
words = [''.join(random.choices(string.ascii_lowercase, k=4)) for i in range(100000)]
table = {w: n for n, w in enumerate(words)}
target = words[-1]                      # worst case for the list: the last item

start = time.perf_counter()
found_in_list = target in words         # list: checks items one by one
list_time = (time.perf_counter() - start) * 1000

start = time.perf_counter()
found_in_dict = target in table         # dictionary: jumps straight to the key
dict_time = (time.perf_counter() - start) * 1000

print("Searching for:", target, found_in_list, found_in_dict)
print(f"List search time: {list_time:.4f} msec")
print(f"Dictionary search time: {dict_time:.4f} msec")
print("Dictionary is faster:", dict_time < list_time)
```

**One run (the times change from run to run and from computer to computer)**
```text
Searching for: nyss True True
List search time: 0.7784 msec
Dictionary search time: 0.0014 msec
Dictionary is faster: True
```

#### Activity 2: add a missing student

Extend Fig. 3.5 so that if the searched name is not found, the user is asked whether to add it; on 'y' the key and its value are taken as input and added.

```python
student_grades = {'Amir': 90, 'Bilal': 85, 'Dilawar': 92}

name = input("Enter student name to search: ")
if name in student_grades:
    print(f"{name}'s grade: {student_grades[name]}")
else:
    choice = input(f"{name} not found. Add this student? (y/n): ")
    if choice.lower() == 'y':
        grade = int(input(f"Enter grade for {name}: "))
        student_grades[name] = grade
        print(f"{name} added.")

for student, grade in student_grades.items():
    print(f"{student}: {grade}")
```

**Sample run**
```text
Enter student name to search: Sana
Sana not found. Add this student? (y/n): y
Enter grade for Sana: 77
Sana added.
Amir: 90
Bilal: 85
Dilawar: 92
Sana: 77
```

> **In the exam**
> Reading a key that does not exist, such as
>
> d["c"]
>
> , raises
>
> KeyError
>
> . Check with
>
> in
>
> first or use
>
> d.get("c")
>
> , which returns None instead of an error.
>

## 3.2.5 Nested list · Often examined

A **nested list** is a list of lists: its elements (inner lists or sub-lists) are themselves lists, which may contain further lists. Nested lists are very useful for complex data such as **matrices**, where each inner list holds one row. The element in row r and column c is reached with two indexes: matrix[r][c].

#### Fig. 3.8: printing a matrix using a nested list

Create a 3 × 3 matrix and print it in three ways.

**Fig. 3.8**
```python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]
print(matrix)

for i in matrix:
    print(i)

for row in range(len(matrix)):
    for col in range(len(matrix)):
        print(matrix[row][col], end=', ')
```

**Output**
```text
[[1, 2, 3], [4, 5, 6], [7, 8, 9]]
[1, 2, 3]
[4, 5, 6]
[7, 8, 9]
1, 2, 3, 4, 5, 6, 7, 8, 9,
```

- Lines 1 to 5 define the matrix; each inner list is one row.
- Line 6 prints the whole nested list in one line.
- Lines 8 and 9: the loop runs 3 times (once per inner list) and prints one row per line, so the output looks like a matrix.
- Lines 11 to 13: a nested loop. The outer index row selects a row and the inner index col visits every column of that row. end=’, ’ keeps all 9 numbers on one line.

To print the elements in matrix form with the nested loop (the book leaves this as an activity), print a new line after each row:

**Nested loop printing in matrix form**
```python
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
for row in range(len(matrix)):
    for col in range(len(matrix[row])):
        print(matrix[row][col], end="  ")
    print()                  # new line after each row
```

**Output**
```text
1  2  3
4  5  6
7  8  9
```

### Transpose of a matrix

The **transpose** of a matrix swaps rows and columns: the element at row r, column c moves to row c, column r. So in the program the indexes of the transpose are reversed: trans[col][row] = matrix[row][col].

#### Fig. 3.9: program to create the transpose of a matrix

Find and print the transpose of a 3 × 3 matrix.

**Fig. 3.9**
```python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
print('Matrix is: ', matrix)
for i in matrix:
    print(i)

trans = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
]

for row in range(len(matrix)):
    for col in range(len(matrix)):
        trans[col][row] = matrix[row][col]

print('Transpose of the Matrix is: ', trans)
for j in trans:
    print(j)
```

**Output**
```text
Matrix is:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
[1, 2, 3]
[4, 5, 6]
[7, 8, 9]
Transpose of the Matrix is:  [[1, 4, 7], [2, 5, 8], [3, 6, 9]]
[1, 4, 7]
[2, 5, 8]
[3, 6, 9]
```

- Lines 10 to 14 create trans , a 3 × 3 matrix of zeros to hold the result.
- Lines 16 and 17: the nested loop visits every element of matrix .
- Line 18 copies each element to the swapped position, so row 1 of the matrix becomes column 1 of the transpose.
- Lines 20 to 22 print the result.

Be careful with the indexes. If they are not swapped, the program only copies the matrix:

```python
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
trans = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
for row in range(len(matrix)):
    for col in range(len(matrix)):
        trans[row][col] = matrix[row][col]     # indices NOT swapped: a copy, not a transpose
print('Transpose of the Matrix is: ', trans)
```

**Output: the original matrix, not the transpose**
```text
Transpose of the Matrix is:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
```

> **Note**
> The paragraph printed in the book just above Fig. 3.9 ("line 7 initialises an empty list ... line 13 appends each new row") describes a different transpose program, the one used later in Fig. 3.27. The explanation here follows the code actually printed in Fig. 3.9.
>

**Trace table of the nested loop in Fig. 3.9**

| row | col | matrix[row][col] | stored in | trans after step |
| --- | --- | --- | --- | --- |
| 0 | 0 | 1 | trans[0][0] | [[1,0,0],[0,0,0],[0,0,0]] |
| 0 | 1 | 2 | trans[1][0] | [[1,0,0],[2,0,0],[0,0,0]] |
| 0 | 2 | 3 | trans[2][0] | [[1,0,0],[2,0,0],[3,0,0]] |
| 1 | 0 | 4 | trans[0][1] | [[1,4,0],[2,0,0],[3,0,0]] |
| 1 | 1 | 5 | trans[1][1] | [[1,4,0],[2,5,0],[3,0,0]] |
| 1 | 2 | 6 | trans[2][1] | [[1,4,0],[2,5,0],[3,6,0]] |
| 2 | 0 | 7 | trans[0][2] | [[1,4,7],[2,5,0],[3,6,0]] |
| 2 | 1 | 8 | trans[1][2] | [[1,4,7],[2,5,8],[3,6,0]] |
| 2 | 2 | 9 | trans[2][2] | [[1,4,7],[2,5,8],[3,6,9]] |

#### Activity 3: change odd and even values

Tailor the code of Fig. 3.8 so that for all odd values of the matrix the sign is inverted, while all even values are multiplied by 2.

```python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
for row in range(len(matrix)):
    for col in range(len(matrix[row])):
        if matrix[row][col] % 2 != 0:          # odd value: invert the sign
            matrix[row][col] = -matrix[row][col]
        else:                                  # even value: multiply by 2
            matrix[row][col] = matrix[row][col] * 2

for r in matrix:
    print(r)
```

**Output**
```text
[-1, 4, -3]
[8, -5, 12]
[-7, 16, -9]
```

#### Activity 4: symmetric matrix

A matrix X is symmetric if X equals the transpose of X. Write code to determine whether a given matrix is symmetric.

```python
def transpose(m):
    n = len(m)
    t = [[0] * n for i in range(n)]
    for row in range(n):
        for col in range(n):
            t[col][row] = m[row][col]
    return t

def is_symmetric(m):
    return m == transpose(m)          # symmetric if X equals its transpose

X = [[1, 7, 3],
     [7, 4, 5],
     [3, 5, 6]]
Y = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 9]]
print("X is symmetric:", is_symmetric(X))
print("Y is symmetric:", is_symmetric(Y))
```

**Output**
```text
X is symmetric: True
Y is symmetric: False
```

Two nested lists are equal (==) when all their elements are equal in the same positions, so comparing X with its transpose answers the question directly.

## 3.2.6 List as a value in dictionary

A dictionary holds one value per key, but that value can be a **list**, so several values can be stored under a single key. For example, each student's record can be stored with the student's name as the key and a list holding the registration number and marks as the value.

#### Fig. 3.10: a dictionary with a list

Store each student's registration number and three subject marks in a list under the student's name; read, insert, update and print the records.

**Fig. 3.10**
```python
students = {
    "Sara": ["345", 85, 90, 78],
    "Jamal": ["678", 75, 88, 92],
    "Zaid": ["912", 80, 79, 95]
}

sara_reg_num = students["Sara"][0]
print("Sara's Reg. No.: ", sara_reg_num)
jamal_marks = students["Jamal"][1]
print("Jamal's Marks for first subject are: ", jamal_marks)

students["Azra"] = ["234", 78, 85, 90]
print(students, "\n")

student_name = "Azra"
subject_index = 2
new_mark = 100
if student_name in students:
    students[student_name][subject_index] = new_mark
    print(f"*** Marks updated for {student_name} at index {subject_index} \n")
else:
    print("Student not found \n")

for name, details in students.items():
    print(f"Name: {name}")
    print(f"Registration Number: ", {details[0]})
    print(f"Marks: [", end='')
    print(details[1], ',', details[2], ',', details[3], "]\n")
```

**Output**
```text
Sara's Reg. No.:  345
Jamal's Marks for first subject are:  75
{'Sara': ['345', 85, 90, 78], 'Jamal': ['678', 75, 88, 92], 'Zaid': ['912', 80, 79, 95], 'Azra': ['234', 78, 85, 90]}

*** Marks updated for Azra at index 2

Name: Sara
Registration Number:  {'345'}
Marks: [85 , 90 , 78 ]

Name: Jamal
Registration Number:  {'678'}
Marks: [75 , 88 , 92 ]

Name: Zaid
Registration Number:  {'912'}
Marks: [80 , 79 , 95 ]

Name: Azra
Registration Number:  {'234'}
Marks: [78 , 100 , 90 ]
```

- Lines 1 to 5: each value is a list; index 0 is the registration number and indexes 1 to 3 are marks.
- Line 7 reads Sara's registration number with two indexes: the key, then the list index [0] .
- Line 9 selects Jamal's first-subject marks with [1] .
- Line 12 inserts a new record for Azra and line 13 prints the whole dictionary.
- Lines 15 to 22 update Azra's second-subject marks: students[’Azra’][2] = 100 , but only if the key exists.
- Lines 24 to 28 loop over the key-value pairs and print every record.

> **Note**
> The book prints the registration number as
>
> {details[0]}
>
> outside the f-string, which makes a set, so the output shows {'345'}. Inside the f-string,
>
> f"Registration Number: {details[0]}"
>
> would print just 345.
>

#### Activity 5: teachers of each class

A primary school has subject teachers such that a teacher teaches only 2 subjects to a class. Each class studies 8 subjects. Write a program using a list as a value in a dictionary, so that the class is the key and its teachers are stored as the value.

```python
# Each class studies 8 subjects and each teacher teaches 2 of them,
# so every class has 8 / 2 = 4 teachers stored in a list.
school = {
    "Class 1": ["Ms. Amna", "Mr. Bilal", "Ms. Sadia", "Mr. Kamran"],
    "Class 2": ["Ms. Hina", "Mr. Tariq", "Ms. Nida", "Mr. Usman"],
}
school["Class 3"] = ["Ms. Rabia", "Mr. Faisal", "Ms. Sana", "Mr. Imran"]   # add a class
school["Class 2"][1] = "Mr. Waqas"                                       # replace one teacher

for cls, teachers in school.items():
    print(cls, "->", ", ".join(teachers), f"({len(teachers)} teachers)")
```

**Output**
```text
Class 1 -> Ms. Amna, Mr. Bilal, Ms. Sadia, Mr. Kamran (4 teachers)
Class 2 -> Ms. Hina, Mr. Waqas, Ms. Nida, Mr. Usman (4 teachers)
Class 3 -> Ms. Rabia, Mr. Faisal, Ms. Sana, Mr. Imran (4 teachers)
```

## 3.2.7 Files in Python · Often examined

### Importance of disk I/O

**Disk input/output (disk I/O)** means reading data from, and writing data to, a storage device such as a hard disk (HDD) or SSD. Disk I/O is the bridge between the CPU and the disk: relevant data is passed from the disk to the CPU for processing and is later stored back on permanent storage. Almost every computer operation depends on this continuous exchange: launching programs, opening files and saving the changes made by the user. Fast, efficient disk I/O is therefore vital for good system performance.

Variables live in RAM and are lost when a program ends. A **file** stores data permanently on the disk, so a program can save results and read them again later. Reading a file from the hard disk is an example of disk I/O; storing a value in a variable is not.

### Types of files

**Text files versus binary files**

| Text file | Binary file |
| --- | --- |
| Stores data as readable characters. | Stores data as a combination of 0s and 1s (binary data). |
| Each line ends with a special End Of Line (EOL) marker, usually \n, so Python knows a new line starts. | No line structure or EOL marker; data is a stream of bytes. |
| Can be opened and read by humans in any text editor. | Not meant for humans; read by other programs. |
| Examples: .txt, .csv | Examples: images (.jpg, .png), audio (.mp3), video (.mp4), programs (.exe) |
| Opened with modes "r", "w", "a" | Opened with modes "rb", "wb", "ab" |

### File handling methods and operations

Data in a file is brought from the storage device into RAM, where the file can be created, read, updated and closed. Python's file handling methods are:

- open() gives access to a file. It takes 2 arguments: the file name (with the complete path if it is in another folder) and the mode of operation (reading, writing, appending and so on). It returns a file handler (file object) that is used for every later operation.
- read() extracts the contents of a file opened in read mode; the complete contents are returned as one string. readline() reads one line and readlines() returns a list of lines.
- write() adds new material to a file opened in write or append mode.
- close() closes the file when work is finished. This guarantees data integrity (all data is really saved) and releases the system memory used by the file.

**File modes in Python**

| Mode | Meaning | If the file does not exist | If the file exists |
| --- | --- | --- | --- |
| "r" | read (default) | FileNotFoundError | reads from the start |
| "w" | write | creates it | old contents are erased |
| "a" | append | creates it | new data is added at the end |
| "x" | create | creates it | FileExistsError |
| "r+" | read and write | FileNotFoundError | reads and writes |
| "rb", "wb", "ab" | the same modes for binary files | as above | as above |

> **Note**
> The book says new data is appended "using the add() technique". There is no add() method for files: in append mode ("a") new data is written with
>
> write()
>
> , as MCQ 7 of the exercise also states.
>

#### Fig. 3.11: create a file and write text in it

Create the file abc.txt and write one sentence in it.

**Fig. 3.11**
```python
new_file = open("abc.txt", "w")
new_file.write("The quick brown fox jumps over the lazy dog !!!")

print("File created and written to successfully!")
new_file.close()
```

**Output**
```text
File created and written to successfully!
```

**Contents of abc.txt (opened in Notepad)**
```text
The quick brown fox jumps over the lazy dog !!!
```

- Line 1: open("abc.txt", "w") creates abc.txt (if it does not already exist) and returns the file handler new_file .
- Line 2: write() writes the sentence through the file handler.
- Line 4 tells the user that the file can now be opened and checked.
- Line 5: every opened file must be closed explicitly before the program ends; this is generally the last line.

#### Fig. 3.12: opening a file with the 'with' keyword

Write the same sentence (without '!!!') using with.

**Fig. 3.12**
```python
with open("abc.txt", "w") as file:
    file.write("The quick brown fox jumps over the lazy dog")

print("File created and written to successfully!")
```

**Output**
```text
File created and written to successfully!
```

**Contents of abc.txt: the new text has replaced the old**
```text
The quick brown fox jumps over the lazy dog
```

The benefit of the with keyword is that the file does **not** need to be closed explicitly: it is closed automatically when the indented block ends, **even if an error occurs** inside the block. Because mode "w" was used, the old sentence with '!!!' is overwritten.

#### Fig. 3.13: read an existing file

Open abc.txt in read mode and print it character by character.

**Fig. 3.13**
```python
with open("abc.txt", "r") as file:
    for char in file.read():
        print(char, end="")
print("\nFile read character by character successfully!")
```

**Output**
```text
The quick brown fox jumps over the lazy dog
File read character by character successfully!
```

Line 1 opens the file in read mode (an error occurs if the file is missing). Line 2: file.read() returns the whole text as a string and the for loop takes it one character at a time. Line 3 prints each character with end="" so no new line is added after each character. Line 4 prints the confirmation on a new line (\n).

### Handling file errors with try-except

Errors may arise while working with files, for example opening a file that does not exist, reading from a file, or problems when writing data. Such an error normally ends the program abnormally. To avoid this, file operations are placed in a **try** block and particular exceptions such as FileNotFoundError, PermissionError or IOError are handled in **except** blocks.

#### Fig. 3.14: try-except block

Read abc.txt safely.

**Fig. 3.14**
```python
try:
    with open("abc.txt", "r") as file:
        for char in file.read():
            print(char, end="")
    print("\nFile read successfully")
except FileNotFoundError:
    print("Error: The file does not exist.")
except IOError:
    print("Error: An issue occurred while reading the file.")
```

**Output when abc.txt exists**
```text
The quick brown fox jumps over the lazy dog
File read successfully
```

**Output when abc.txt does not exist**
```text
Error: The file does not exist.
```

If the file is missing, Python jumps from line 2 straight to the matching except FileNotFoundError block, prints a friendly message and the program ends normally instead of crashing.

### Appending and reading line by line

**Modes w, a and r with readline() and readlines()**
```python
with open("notes.txt", "w") as f:            # "w" creates the file (or empties it)
    f.write("Line 1: Lists\n")
with open("notes.txt", "a") as f:            # "a" adds at the end, old text is kept
    f.write("Line 2: Files\n")
    f.write("Line 3: Databases\n")

with open("notes.txt", "r") as f:
    print(f.readline(), end="")              # readline(): one line
    rest = f.readlines()                     # readlines(): list of the remaining lines
print(rest)
```

**Output**
```text
Line 1: Lists
['Line 2: Files\n', 'Line 3: Databases\n']
```

A binary file is opened with a "b" in the mode, and Python reads and writes **bytes** instead of text:

**Writing and reading a binary file**
```python
data = bytes([72, 105, 33, 0, 255])          # five raw byte values 0 to 255
with open("data.bin", "wb") as f:            # "wb": write binary
    f.write(data)
with open("data.bin", "rb") as f:            # "rb": read binary
    content = f.read()
print(content)
print(list(content), len(content), "bytes")
```

**Output**
```text
b'Hi!\x00\xff'
[72, 105, 33, 0, 255] 5 bytes
```

#### Activity 6: copy a file character by character

Open abc.txt in read mode, create another file xyz.txt and write the contents of abc.txt into it by reading character by character.

```python
try:
    with open("abc.txt", "r") as source, open("xyz.txt", "w") as target:
        count = 0
        for char in source.read():       # read character by character
            target.write(char)           # write each character to xyz.txt
            count += 1
    print(count, "characters copied from abc.txt to xyz.txt")
    with open("xyz.txt", "r") as check:
        print("xyz.txt contains:", check.read())
except FileNotFoundError:
    print("Error: abc.txt does not exist.")
```

**Output**
```text
43 characters copied from abc.txt to xyz.txt
xyz.txt contains: The quick brown fox jumps over the lazy dog
```

> **In the exam**
> "How is a file opened and closed in Python?" (2026 Set B):
>
> f = open("name.txt", "mode")
>
> opens and returns a file object;
>
> f.close()
>
> closes it; or use
>
> with open(...) as f:
>
> which closes automatically.
>

## 3.2.8 GUI in Python

A **graphical user interface (GUI)** lets the user work with a program through windows, menus, text fields and buttons, instead of typing commands as in a **command-line interface (CLI)**. A GUI improves usability and accessibility.

**Tkinter** is Python's built-in library for creating GUIs. It handles common tasks such as taking user input and deciding what happens when a button is clicked. With Tkinter programmers build desktop applications (word processors, media players, basic utilities) and simple 2D games. The arrangement of GUI components and the logic behind them are generally kept separate in the code.

- **Widget** — A basic component of the interface: labels, buttons, text boxes (Entry), check boxes. Widgets are arranged and modified to get the required layout.
- **Event handling** — Writing code that responds to events such as mouse clicks, key presses and window resizing. A Button's command names the function to run when it is clicked.
- **Main loop** — mainloop() keeps the window open, waiting for and handling events. Without it the window would just flash and disappear.

**Main Tkinter functions used in the unit**

| Tkinter item | Purpose |
| --- | --- |
| tk.Tk() | creates the main window that holds all components |
| title() | sets the window title |
| tk.Label() | shows text |
| tk.Entry() | a one-line text box for input; get() reads it, delete(0, tk.END) clears it |
| tk.Button(text=..., command=f) | a button that calls function f when clicked |
| grid(row, column) / pack() | place a widget in a row and column of a grid, or one below another |
| config() | changes a widget's option (for example its text or colour) while the program runs |

### Simple number adder with GUI

Steps to create an adder that takes two numbers and shows their sum when the Add button is pressed:

1. Import the library: import tkinter as tk .
2. Define add_numbers() : read both boxes with get() , convert them to numbers and show the sum in the result label; if the user types letters, a ValueError is caught and an error message is shown.
3. Define clear_fields() : delete the text of both boxes from position 0 to the end and reset the label.
4. Create the main window: root = tk.Tk() and root.title("Simple Adder") .
5. Create two Entry boxes, 10 characters wide, in row 0 (columns 0 and 1) with 5 pixels of padding ( padx , pady ).
6. Add the buttons in row 1: "Add" calls add_numbers and "Clear" calls clear_fields .
7. Add the result label in row 2, spread across both columns with columnspan=2 .
8. Run the GUI with root.mainloop() .

**Fig. 3.15: the complete Simple Adder**
```python
import tkinter as tk

def add_numbers():
    try:
        num1 = float(entry1.get())
        num2 = float(entry2.get())
        result_label.config(text=f"Sum: {int(num1 + num2)}")
    except ValueError:
        result_label.config(text="Invalid input. Please enter numbers.")

def clear_fields():
    entry1.delete(0, tk.END)
    entry2.delete(0, tk.END)
    result_label.config(text="Result will be displayed here.")

root = tk.Tk()
root.title("Simple Adder")

entry1 = tk.Entry(root, width=10)
entry1.grid(row=0, column=0, padx=5, pady=5)

entry2 = tk.Entry(root, width=10)
entry2.grid(row=0, column=1, padx=5, pady=5)

add_button = tk.Button(root, text="Add", command=add_numbers)
add_button.grid(row=1, column=0, padx=5, pady=5)

clear_button = tk.Button(root, text="Clear", command=clear_fields)
clear_button.grid(row=1, column=1, padx=5, pady=5)

result_label = tk.Label(root, text="Result will be displayed here.")
result_label.grid(row=2, column=0, columnspan=2, padx=5, pady=5)

root.mainloop()
```


![A window titled Simple Adder with two text boxes containing 1234 and 4321, Add and Clear buttons, and the label Sum: 5555, arranged in rows 0 to 2 and columns 0 and 1](images/unit-3-programming-fundamentals-fig01.svg)

*Output: the Simple Adder window after typing 1234 and 4321 and clicking Add.*


> **Note**
> The book's step 5 shows
>
> entry1.grid(row=0, column=0)
>
> but its complete code (Fig. 3.15, line 20) prints
>
> column=1
>
> , which would put both boxes in the same cell. Column 0 is correct and is used above.
>

### Developing a game using tkinter: the colour game

The word shown is the name of one colour, but it is displayed in a different (random) colour to confuse the player. The player must type the colour of the **text**, spelled correctly. Only a correct colour increases the score.

1. Create a Python file and import tkinter and random .
2. Set a list of colours.
3. Game logic: set score = 0 . new_round() picks a random word color_to_guess and a random display colour random_color , shows the word in that colour and clears the entry. check_answer() compares the player's input with random_color ; if correct the score increases, otherwise "(Incorrect)" is shown; then a new round starts.
4. GUI: main window titled "Color Game", a label for the word, an entry for the answer, a Check button and a score label.
5. Start: call new_round() for the first round, then window.mainloop() .

**Fig. 3.16: the colour game**
```python
import tkinter as tk
import random

window = tk.Tk()
window.title("Color Game")
score = 0
colors = ["red", "blue", "green", "yellow", "pink", "black",
          "orange", "purple", "brown"]

def new_round():
    global score
    global color_to_guess, random_color
    color_to_guess = random.choice(colors)
    random_color = random.choice(colors)
    label.config(text=color_to_guess, fg=random_color)
    entry.delete(0, tk.END)

def check_answer():
    global score
    user_input = entry.get().lower()
    if user_input == random_color:
        score += 1
        score_label.config(text="Score: " + str(score))
    else:
        score_label.config(text="Score: " + str(score) + " (Incorrect)")
    new_round()

label = tk.Label(window, font=("Arial", 24))
label.pack(pady=20)

entry = tk.Entry(window, font=("Arial", 18))
entry.pack()

check_button = tk.Button(window, text="Check", command=check_answer)
check_button.pack(pady=10)

score_label = tk.Label(window, text="Score: 0")
score_label.pack()

new_round()
window.mainloop()
```

Output: a window titled "Color Game" shows a colour name (for example "pink") written in another colour, an entry box, a Check button and the score line, such as "Score: 1 (Incorrect)" after a wrong answer. The keyword global is needed because the functions change variables created outside them.

### Pygame

**Pygame** is a Python library (installed with pip install pygame) mainly used for 2D games. It opens a window, draws shapes and images, and reads keyboard and mouse events inside a **game loop** that runs many times per second. The steps for a Pygame GUI program are: import and initialise (pygame.init()), create the window (pygame.display.set_mode()), run the game loop (handle events, update, draw), refresh the screen (pygame.display.flip()) and finally pygame.quit(). A complete Pygame program is given in the answers to ERQ 7 and Mini project 1.

> **Remember**
> Tkinter: built-in, best for forms and desktop apps, event-driven with mainloop(). Pygame: installed separately, best for games, you write the game loop yourself.
>

## 3.2.9 Databases · Often examined

A **database** is a set of data organised in a systematic manner, usually in a computer system. It stores, retrieves and handles a large number of records for multiple users, and lets users find specific information quickly and accurately. A database is the central source of data for almost every software program: when a user logs in, shops online or makes a transaction, the database saves the relevant data (login time, items purchased, account used) so it can be retrieved later.

### Why databases are used

- They remove the redundancy (repetition) and inconsistency that are common in manual record keeping.
- They ensure the reliability of data.
- They allow concurrent access : several users can work on the same data at the same time.
- They provide security measures to protect sensitive information from unwanted access.
- They give effective information retrieval and help in data analysis.

### Types of databases

**Most databases are relational**

| Relational database | NoSQL database |
| --- | --- |
| Organises data into tables of rows and columns; each table represents one entity (customers, items). | Does not have a fixed table structure. |
| Fixed schema; tables linked by keys. | Flexible; handles vast amounts of unstructured or semi-structured data. |
| Queried with SQL. Examples: MySQL, SQLite, PostgreSQL, MS Access. | Examples: MongoDB (documents), Redis (key-value). |

### Key concepts

- **Table** — The fundamental structure of a relational database, made of rows and columns. Each row is a record and each column is a field.
- **Record** — A single row of a table holding information about one entity; for example a client record with name, address and telephone number.
- **Field** — A piece of data within a record that defines the information placed in one column; for example a Name field stores text and an Age field stores a number.
- **Data integrity** — The accuracy and consistency of data in a database, so that the data is correct, dependable and fit for use.

### Primary and secondary keys

Keys uniquely identify records and create links among tables. The most common keys used in normalization are:

- **Primary key** — A minimal set of attributes that uniquely identifies each record of a table. It can be one attribute or a combination of attributes. It cannot be empty (NULL) or repeated. Example: C_ID in the Customer table.
- **Candidate key** — A single attribute or set of attributes that can identify a record uniquely. A table may have several candidate keys; one is chosen as the primary key and the rest are called **secondary (alternate) keys**. Example: in a Student table both RollNo and CNIC are candidate keys.
- **Foreign key** — A field in one table that refers to the primary key of another table, creating a relationship between them. Example: C_ID in the Order table refers to the Customer table.
- **Composite key** — A key made of two or more attributes that together identify a row uniquely. Example: (OrderID, L_ID) when one order can contain several laptops.

> **In the exam**
> "Write the concept of primary key. Give an example" (2026 Set D, 2+1): definition (unique, minimal, not NULL, not repeated) for 2 marks, and a table with the key named for 1 mark.
>

### Data normalization

**Data normalization** is a database design technique that organises data into smaller, inter-linked tables to reduce **redundancy** (duplicate storage of the same data) and **dependency**. Redundant data causes problems in keeping data consistent and increases the chance of mistakes during updates. For example, if a customer's address is stored in many rows, every address change must be made in many places; missing one leaves the data inconsistent. Normalization stores the address once, in a Customer table, linked to other tables by a key such as the customer ID. Every table then represents one entity and keys define the relationships.

**Normalization steps**

| Normal form | Rule |
| --- | --- |
| First normal form (1NF) | Every cell holds a single (atomic) value; repeating groups and multi-valued cells are removed. |
| Second normal form (2NF) | The table is in 1NF and every non-key attribute depends on the **whole** primary key (no partial dependency on part of a composite key). |
| Third normal form (3NF) | The table is in 2NF and no non-key attribute depends on another non-key attribute (no transitive dependency). |

### Worked example: a laptop shop database

**Step 1: identify the entities and their attributes.** Customer: C_ID, C_Name, C_Address, C_Phone. Laptop: L_ID, L_Name, L_Price, L_Brand. Order: OrderID, OrderDate, C_ID, L_ID, Quantity.

**Step 2: the unnormalized data in one table.** Customer and laptop details repeat in every order:

**One table for everything: Qamar's and Mahtab's details, and the Dell and MacBook details, are stored twice**

| OrderID | OrderDate | C_ID | C_Name | C_Address | C_Phone | L_ID | L_Name | L_Price | L_Brand | Qty |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 20-11-2024 | C1 | Qamar | House: 123 | 123-4567 | L1 | Dell XPS 13 | 100000 | Dell | 1 |
| 2 | 21-11-2024 | C2 | Mahtab | House: 456 | 987-6543 | L2 | MacBook Air | 90000 | Apple | 2 |
| 3 | 22-11-2024 | C1 | Qamar | House: 123 | 123-4567 | L3 | HP Spectre x360 | 120000 | HP | 1 |
| 4 | 23-11-2024 | C2 | Mahtab | House: 456 | 987-6543 | L1 | Dell XPS 13 | 100000 | Dell | 1 |
| 5 | 24-11-2024 | C3 | Chaand | House: 789 | 543-2109 | L2 | MacBook Air | 90000 | Apple | 2 |

> **Note**
> In the book's single table the repeated customers and laptops are given new IDs (C4, C5, L4, L5) although they are the same people and products. That contradicts the later tables, so the same customer or laptop keeps the same ID here.
>

**Step 3: 1NF.** The repeating groups are the customer information and the laptop information repeated for each order. They are moved to separate tables: Customer(C_ID, C_Name, C_Address, C_Phone), Laptop(L_ID, L_Name, L_Price, L_Brand) and Order(OrderID, OrderDate, C_ID, L_ID, Quantity).

**Customer**

| C_ID | C_Name | C_Address | C_Phone |
| --- | --- | --- | --- |
| C1 | Qamar | House: 123 | 123-4567 |
| C2 | Mahtab | House: 456 | 987-6543 |
| C3 | Chaand | House: 789 | 543-2109 |

**Laptop**

| L_ID | L_Name | L_Price | L_Brand |
| --- | --- | --- | --- |
| L1 | Dell XPS 13 | 100000 | Dell |
| L2 | MacBook Air | 90000 | Apple |
| L3 | HP Spectre x360 | 120000 | HP |

**Step 4: 2NF.** An order may contain several laptops, so a row of the Order table is identified by the composite key (OrderID, L_ID). OrderDate depends only on OrderID, which is *part* of the key: a partial dependency. It is moved to a new table OrderDetails(OrderID, OrderDate), and the Order table keeps (OrderID, C_ID, L_ID, Quantity).

**OrderDetails**

| OrderID | OrderDate |
| --- | --- |
| 1 | 20-11-2024 |
| 2 | 21-11-2024 |
| 3 | 22-11-2024 |
| 4 | 23-11-2024 |
| 5 | 24-11-2024 |

**Order**

| OrderID | C_ID | L_ID | Quantity |
| --- | --- | --- | --- |
| 1 | C1 | L1 | 1 |
| 2 | C2 | L2 | 2 |
| 3 | C1 | L3 | 1 |
| 4 | C2 | L1 | 1 |
| 5 | C3 | L2 | 2 |

**Step 5: 3NF.** In the original table, L_Name, L_Price and L_Brand depend on L_ID, and L_ID depends on the order: a transitive dependency (OrderID → L_ID → L_Price). The same is true of the customer details through C_ID. In the tables above the Order table only *references* L_ID and C_ID (foreign keys) and every laptop or customer detail is stored once, so the four tables Customer, Laptop, Order and OrderDetails are in 3NF.

> **Note**
> The book's explanation is reversed in places: it says "OrderID depends on OrderDate" (it is OrderDate that depends on OrderID) and "L_ID depends on L_Name, L_Price and L_Brand" (they depend on L_ID). In its 3NF figure the titles Customer and Order are swapped, and the Laptop table on page 84 labels L_Name as C_Name. The tables here are corrected.
>

### Database tools

**Two popular database tools**

| Microsoft Access | SQLite |
| --- | --- |
| Part of the MS Office suite; simple to install and easy to use with a drag-and-drop interface. | A lightweight database system that stores the whole database in a single file. |
| Used by individuals and small organisations for inventory, project management and event planning. | Ideal for applications needing local storage, widely used in mobile apps and where no large database server is needed. |
| Integrates with Excel and Project. | Simple, efficient and easy to use; built into Python as the sqlite3 module. |

**Advantages of SQLite:** it occupies little space, so it suits applications with limited resources; it is easily integrated into applications, so it is easy to use and deploy; it has a **serverless** architecture that removes unnecessary dependencies; and the complete database is saved in a single file.

## 3.2.10 Create a database with SQLite · Often examined

### 1. Installation of SQLite

Download SQLite (DB Browser for SQLite) for your Windows version from the official website (https://sqlitebrowser.org/dl/). The download is a compressed (ZIP) file: right-click it and choose "Extract All" to get a folder of ready-to-use files. To check the installation, open the Command Prompt (type cmd in the Windows search bar), move to the extracted folder with the cd command (for example cd C:\Downloads\sqlite\), type sqlite3 and press Enter. If SQLite's own prompt appears, it is installed.

### 2. Database creation

Open the terminal, type sqlite3 and press Enter to enter the SQLite shell. The command .open NBF.db creates a new database file NBF.db in the current folder (or opens it if it exists).

**Creating the database NBF.db from the SQLite command-line interface**
```text
C:\Downloads\sqlite> sqlite3
sqlite> .open NBF.db
```

### 3. Creating a table

CREATE TABLE takes the table name, the column names and their data types. The table Laptop has four columns: L_ID (text, primary key), L_Name (text), L_Price (integer) and L_Brand (text). NOT NULL means the column cannot be left empty. At this stage only the **schema** (structure) exists; the table has no records.

**Fig. 3.19: creating a table**
```sql
CREATE TABLE Laptop (
    L_ID TEXT PRIMARY KEY,
    L_Name TEXT NOT NULL,
    L_Price INTEGER NOT NULL,
    L_Brand TEXT NOT NULL
);
```

### 4. Adding records

INSERT INTO adds a row. It needs the table name, the column names and the values, in the same sequence as the columns.

**Fig. 3.20: adding a single record**
```sql
INSERT INTO Laptop (L_ID, L_Name, L_Price, L_Brand)
VALUES ('L1', 'Dell XPS 13', 100000, 'Dell');
```

Several records can be added with a single INSERT INTO command:

**Fig. 3.21: adding multiple records**
```sql
INSERT INTO Laptop (L_ID, L_Name, L_Price, L_Brand)
VALUES
    ('L2', 'MacBook Air', 90000, 'Apple'),
    ('L3', 'HP Spectre x360', 120000, 'HP');
```

**The Laptop table now holds three records**
```text
L_ID  L_Name           L_Price  L_Brand
----  ---------------  -------  -------
L1    Dell XPS 13      100000   Dell
L2    MacBook Air      90000    Apple
L3    HP Spectre x360  120000   HP
```

#### Activity 7: populate the Customer, Order and OrderDetails tables

Create and fill the tables Customer, Order and OrderDetails of the laptop shop (3NF design).

**Creating and populating the three tables**
```sql
CREATE TABLE Customer (C_ID TEXT PRIMARY KEY, C_Name TEXT NOT NULL, C_Address TEXT, C_Phone TEXT);
CREATE TABLE OrderDetails (OrderID INTEGER PRIMARY KEY, OrderDate TEXT NOT NULL);
CREATE TABLE "Order" (OrderID INTEGER, C_ID TEXT, L_ID TEXT, Quantity INTEGER,
    PRIMARY KEY (OrderID, L_ID),
    FOREIGN KEY (OrderID) REFERENCES OrderDetails(OrderID),
    FOREIGN KEY (C_ID) REFERENCES Customer(C_ID));

INSERT INTO Customer VALUES
    ('C1', 'Qamar', 'House: 123', '123-4567'),
    ('C2', 'Mahtab', 'House: 456', '987-6543'),
    ('C3', 'Chaand', 'House: 789', '543-2109');
INSERT INTO OrderDetails VALUES
    (1, '20-11-2024'), (2, '21-11-2024'), (3, '22-11-2024'), (4, '23-11-2024'), (5, '24-11-2024');
INSERT INTO "Order" VALUES
    (1, 'C1', 'L1', 1), (2, 'C2', 'L2', 2), (3, 'C1', 'L3', 1), (4, 'C2', 'L1', 1), (5, 'C3', 'L2', 2);
```

To check that the tables are linked correctly, a query can join them through their keys:

```sql
SELECT o.OrderID, d.OrderDate, c.C_Name, o.L_ID, o.Quantity
FROM "Order" o
JOIN OrderDetails d ON o.OrderID = d.OrderID
JOIN Customer c ON o.C_ID = c.C_ID;
```

**Output**
```text
OrderID  OrderDate   C_Name  L_ID  Quantity
-------  ----------  ------  ----  --------
1        20-11-2024  Qamar   L1    1
2        21-11-2024  Mahtab  L2    2
3        22-11-2024  Qamar   L3    1
4        23-11-2024  Mahtab  L1    1
5        24-11-2024  Chaand  L2    2
```

OrderDetails has OrderID as its primary key. In Order the composite key is (OrderID, L_ID), and OrderID and C_ID are foreign keys that point to OrderDetails and Customer.

### 5. Querying records with SELECT

SELECT is the most used query. * means all columns; alternatively list the column names to show only those columns. A WHERE clause adds a condition, so only the matching record(s) are fetched.

**Fig. 3.22: select all records**
```sql
SELECT * FROM Customer;
```

**Output**
```text
C_ID  C_Name  C_Address   C_Phone
----  ------  ----------  --------
C1    Qamar   House: 123  123-4567
C2    Mahtab  House: 456  987-6543
C3    Chaand  House: 789  543-2109
```

**Fig. 3.23: select with a condition**
```sql
SELECT * FROM Customer
WHERE C_ID = 'C2';
```

**Output**
```text
C_ID  C_Name  C_Address   C_Phone
----  ------  ----------  --------
C2    Mahtab  House: 456  987-6543
```

**Selecting chosen columns**
```sql
SELECT L_Name, L_Price FROM Laptop
WHERE L_Price >= 100000;
```

**Output**
```text
L_Name           L_Price
---------------  -------
Dell XPS 13      100000
HP Spectre x360  120000
```

### 6. Update record

UPDATE ... SET ... WHERE changes a record or a column. Good practice: first run a SELECT with the same WHERE clause to see which record will change, then run the UPDATE. Without WHERE, every row would be updated.

**Fig. 3.24: update record**
```sql
UPDATE Customer
SET C_Address = 'New Address'
WHERE C_ID = 'C1';
```

**Customer table after the update**
```text
C_ID  C_Name  C_Address    C_Phone
----  ------  -----------  --------
C1    Qamar   New Address  123-4567
C2    Mahtab  House: 456   987-6543
C3    Chaand  House: 789   543-2109
```

### 7. Use of ORDER BY clause

ORDER BY displays the result in sorted order, ascending by default. The keyword DESC sorts in descending order.

**Fig. 3.25 (a): ascending order**
```sql
SELECT * FROM Customer
ORDER BY C_Name;
```

**Output**
```text
C_ID  C_Name  C_Address    C_Phone
----  ------  -----------  --------
C3    Chaand  House: 789   543-2109
C2    Mahtab  House: 456   987-6543
C1    Qamar   New Address  123-4567
```

**Fig. 3.25 (b): descending order**
```sql
SELECT * FROM Customer
ORDER BY C_Name DESC;
```

**Output**
```text
C_ID  C_Name  C_Address    C_Phone
----  ------  -----------  --------
C1    Qamar   New Address  123-4567
C2    Mahtab  House: 456   987-6543
C3    Chaand  House: 789   543-2109
```

### 8. Deletion of records

DELETE FROM removes one or more records. The table structure stays in the database. Like SELECT, it works on all records if there is no WHERE clause, and only on the selected records with a WHERE clause. IN matches any value in a list. The name Order is written in quotes because ORDER is an SQL keyword.

**Fig. 3.26: deletion of records**
```sql
DELETE FROM "Order" WHERE L_ID IN ('L1', 'L2', 'L3');
```

**The Order table is now empty, but it still exists**
```text
OrderID  C_ID  L_ID  Quantity
-------  ----  ----  --------
(no rows)
```

> **Remember**
> SQL command summary: CREATE TABLE (structure), INSERT INTO (add), SELECT ... WHERE (read), UPDATE ... SET (change), DELETE FROM (remove rows), ORDER BY ... DESC (sort).
>

### Connecting Python to a database

Python's built-in sqlite3 module lets a program use a database directly. The steps are: connect, create a cursor, execute SQL, commit the changes, fetch results and close the connection. The ? placeholders pass values safely into the SQL command.

**Using SQLite from Python**
```python
import sqlite3

conn = sqlite3.connect("school.db")          # 1. connect (creates the file if needed)
cur = conn.cursor()                          # 2. cursor: sends SQL to the database

cur.execute("""CREATE TABLE IF NOT EXISTS Student (
                   RollNo INTEGER PRIMARY KEY,
                   Name TEXT NOT NULL,
                   Marks INTEGER)""")        # 3. run SQL commands
cur.execute("INSERT INTO Student VALUES (?, ?, ?)", (1, "Ali", 78))
cur.execute("INSERT INTO Student VALUES (?, ?, ?)", (2, "Sana", 91))
conn.commit()                                # 4. save the changes permanently

cur.execute("SELECT * FROM Student")
for row in cur.fetchall():                   # 5. fetch the result rows
    print(row)
conn.close()                                 # 6. close the connection
```

**Output**
```text
(1, 'Ali', 78)
(2, 'Sana', 91)
```

> **Tip**
> Database connectivity lets a Python application store data permanently, share it among users and search it with SQL, instead of keeping it only in lists and dictionaries that disappear when the program ends.
>

## 3.3 Techniques for testing and debugging · Often examined

**Testing** checks whether a program gives the correct results; it ensures the correctness of code. **Debugging** is the process of analysing the code to find the bugs (errors) that testing reveals, locating them and fixing them, so that the error-free program runs smoothly and gives the desired results.

**Kinds of errors found by testing and debugging**

| Error type | What happens | Example |
| --- | --- | --- |
| Syntax error | The code breaks Python's grammar rules; the program does not start. | print("Hi" (missing bracket) |
| Runtime error (exception) | The program starts but stops when an illegal operation happens. | 10 / 0, KeyError, FileNotFoundError |
| Logical error | The program runs but gives a wrong answer. Hardest to find; debugging tools are needed. | swapped indexes in a transpose |

## 3.3.1 Debugging · Often examined

### Debugging with print statements

The simplest debugging method is to add print statements to check whether the program is behaving as expected. This does not mean a print after every line. Wherever a formula, an expression or a critical value update occurs, a print statement shows whether that variable, line or block is working as desired. Each print is labelled so we know which one produced the output.

#### Fig. 3.27: debugging with print statements

In the transpose program below a bug has been placed on purpose in line 8: the indexes are switched. When run, the transpose comes out the same as the matrix. Use print statements to find the bug.

**Fig. 3.27 (with the bug)**
```python
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
transpose = []

for col in range(len(matrix[0])):
    new_row = []
    print('Print1-Outer Loop: ', new_row)
    for row in range(len(matrix)):
        new_row.append(matrix[col][row])
        print('Print2-Inner Loop: row: ', row, '- col: ', col)
    print('Print3-Outer Loop: ', new_row)
    transpose.append(new_row)
for row in transpose:
    print(row)
```

**Output**
```text
Print1-Outer Loop:  []
Print2-Inner Loop: row:  0 - col:  0
Print2-Inner Loop: row:  1 - col:  0
Print2-Inner Loop: row:  2 - col:  0
Print3-Outer Loop:  [1, 2, 3]
Print1-Outer Loop:  []
Print2-Inner Loop: row:  0 - col:  1
Print2-Inner Loop: row:  1 - col:  1
Print2-Inner Loop: row:  2 - col:  1
Print3-Outer Loop:  [4, 5, 6]
Print1-Outer Loop:  []
Print2-Inner Loop: row:  0 - col:  2
Print2-Inner Loop: row:  1 - col:  2
Print2-Inner Loop: row:  2 - col:  2
Print3-Outer Loop:  [7, 8, 9]
[1, 2, 3]
[4, 5, 6]
[7, 8, 9]
```

- 'Print1' (line 6) shows that new_row is reset to [ ] each time the outer loop index changes, so this part is correct.
- 'Print2' (line 9) shows the index values inside the inner loop. While col is 0, row goes 0, 1, 2.
- 'Print3' (line 10) shows that the first new row is [1, 2, 3], which is the first row of the matrix, not the first column [1, 4, 7]. So line 8 reads matrix[col][row] (a row) when it should read matrix[row][col] (a column). The bug is found.

**After the fix**
```python
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
transpose = []

for col in range(len(matrix[0])):
    new_row = []
    for row in range(len(matrix)):
        new_row.append(matrix[row][col])     # bug fixed: row first, then col
    transpose.append(new_row)
for row in transpose:
    print(row)
```

**Output: the correct transpose**
```text
[1, 4, 7]
[2, 5, 8]
[3, 6, 9]
```

### Advanced debugging: breakpoints and watchpoints

Advanced debugging uses tools of an IDE (such as Visual Studio, VS Code or the online IDE Replit) instead of print commands:

- **Breakpoint** — A marker placed on a **line of code**. When the program is run in debug mode, it pauses just before that line, so the programmer can inspect the current values of variables and data structures.
- **Watchpoint (watch)** — Set on a **variable, expression or formula**. The debugger shows its current value every time the program pauses, and can flag when it changes or differs from the expected value.
- **Stepping** — Running the paused program one line at a time (step over, step into) to follow its flow.

Several breakpoints and watchpoints can be placed in one program; these methods are especially useful for complex problems. In Fig. 3.28 the transpose code is run in Replit's debugger with a breakpoint on line 7. At each pause the Variables panel shows col, row, new_row, matrix and transpose, which helps analyse the data and the behaviour of the program.

**Debugger commands (IDEs give the same actions as buttons)**

| Command (Python debugger, pdb) | Meaning |
| --- | --- |
| breakpoint() | written in the code: pause here |
| b 7 | set a breakpoint on line 7 |
| c | continue to the next breakpoint |
| n / s | next line (step over) / step into a function |
| p x | print the value of x |
| display x | watch x: show it whenever it changes |
| q | quit the debugger |

> **Tip**
> Print statements suit small programs. Breakpoints and watchpoints suit large programs: no code has to be added or removed later, and every variable can be seen at the pause.
>

## 3.3.2 Python unit test · Often examined

**Unit testing** checks small, isolated parts (units) of a program, such as a single function or method, to see that each works correctly. Instead of running the program by hand and checking values each time (which becomes difficult as the code grows), we write small tests once and run them again whenever the code changes. Python's built-in **unittest** framework supports this.

For a function that performs some operation, we write another function (a **test function**) that calls it with chosen inputs and uses **assertions** to compare the actual output with the expected output. The statement assert condition, message does nothing if the condition is True; if it is False it stops the program with an AssertionError that shows the message.

#### Fig. 3.29: function to add 2 numbers with tests

Test add() with two positive numbers, two zeros and a negative with a positive number.

**Fig. 3.29**
```python
def add(a, b):                  # Function to be tested
    return a + b

def test_add():                 # Test function
    result = add(2, 3)          # Test case 1: Check if 2 + 3 equals 5
    assert result == 5, f"Test failed: Expected 5 but got {result}"

    result = add(0, 0)          # Test case 2: Check if 0 + 0 equals 0
    assert result == 0, f"Test failed: Expected 0 but got {result}"

    result = add(-1, 1)         # Test case 3: Check if -1 + 1 equals 0
    assert result == 0, f"Test failed: Expected 0 but got {result}"

    print("All tests passed!")

test_add()                      # Run the test function
```

**Output**
```text
All tests passed!
```

Line 1 defines add(). The test function on line 4 calls it with three sets of inputs (lines 5, 8 and 11). Each assert checks the result against the expected value. All three pass, so line 14 prints the message.

Now suppose the expected result on line 12 is wrongly written as 2 (the negative value on line 11 was overlooked). The test fails:

**Line 12 changed to expect 2**
```python
def add(a, b):                  # Function to be tested
    return a + b

def test_add():                 # Test function
    result = add(2, 3)          # Test case 1: Check if 2 + 3 equals 5
    assert result == 5, f"Test failed: Expected 5 but got {result}"

    result = add(0, 0)          # Test case 2: Check if 0 + 0 equals 0
    assert result == 0, f"Test failed: Expected 0 but got {result}"

    result = add(-1, 1)         # Test case 3: Check if -1 + 1 equals 0
    assert result == 2, f"Test failed: Expected 2 but got {result}"

    print("All tests passed!")

test_add()                      # Run the test function
```

**Output: test case 3 fails**
```text
Traceback (most recent call last):
  File "prog.py", line 16, in <module>
    test_add()                      # Run the test function
    ^^^^^^^^^^
  File "prog.py", line 12, in test_add
    assert result == 2, f"Test failed: Expected 2 but got {result}"
           ^^^^^^^^^^^
AssertionError: Test failed: Expected 2 but got 0
```

To investigate, the book places **breakpoints** on lines 6, 9 and 12 and adds the variable result as a **watch** (Fig. 3.30). At the first breakpoint the watch shows result = 5 (as expected, Fig. 3.31) and at the second result = 0 (as expected, Fig. 3.32). At the third breakpoint the watch shows result = 0 while line 12 expects 2, so the debugger flags the mismatch and points to the bug (Fig. 3.33).

#### Fig. 3.34: function to multiply 2 numbers with tests

The same code is changed for multiplication and the tests are adjusted. Will all tests pass? If not, which one will fail and why?

**Fig. 3.34**
```python
def multiply(a, b):
    return a * b

def test_multiply():
    result = multiply(2, 3)
    assert result == 6, f"Test failed: Expected 6 but got {result}"

    result = multiply(4, 0)
    assert result == 1, f"Test failed: Expected 1 but got {result}"

    result = multiply(-1, -1)
    assert result == 1, f"Test failed: Expected 1 but got {result}"

    print("All tests passed!")

test_multiply()
```

**Output**
```text
Traceback (most recent call last):
  File "prog.py", line 16, in <module>
    test_multiply()
  File "prog.py", line 9, in test_multiply
    assert result == 1, f"Test failed: Expected 1 but got {result}"
           ^^^^^^^^^^^
AssertionError: Test failed: Expected 1 but got 0
```

Test case 1 passes (2 × 3 = 6). **Test case 2 fails**: 4 × 0 = 0, but line 9 expects 1, so the assertion is False and the program stops with "Test failed: Expected 1 but got 0". Test case 3 is never reached (it would pass, since (−1) × (−1) = 1). The bug is in the **test**, not in the function: line 9 should be assert result == 0. After this change all tests pass.

### The unittest module

The unittest framework groups tests into a class derived from unittest.TestCase. Each method whose name starts with test_ is one test case, and methods such as assertEqual() compare actual and expected results. unittest.main() runs all tests and reports which passed or failed.

**A unit test with the unittest module**
```python
import unittest

def add(a, b):
    return a + b

class TestAdd(unittest.TestCase):          # a group of test cases
    def test_positive(self):
        self.assertEqual(add(2, 3), 5)

    def test_zero(self):
        self.assertEqual(add(0, 0), 0)

    def test_negative(self):
        self.assertEqual(add(-1, 1), 0)

unittest.main(verbosity=2)                 # finds and runs every test_ method
```

**Output (the time may differ slightly)**
```text
test_negative (__main__.TestAdd.test_negative) ... ok
test_positive (__main__.TestAdd.test_positive) ... ok
test_zero (__main__.TestAdd.test_zero) ... ok

----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
```

> **In the exam**
> Why unit testing helps: it catches errors early, at the level of one function, before they spread; tests can be re-run after every change (regression testing); and a failing test points to the exact unit and input that is wrong.
>

## Key terms

- **Programming paradigm** — A style or methodology of writing and organising program code that decides its structure, flow and data management.
- **Complexity reduction** — Breaking a complex problem into simpler parts (functions, objects, modules) that are easier to understand and solve.
- **Functional programming** — A paradigm in which the program is built from functions; it focuses on what to compute and avoids changing state.
- **Object oriented programming (OOP)** — A paradigm based on objects that combine data (attributes) and behaviour (methods), created from classes.
- **Class** — A template or stencil that defines the attributes and methods of its objects.
- **Object** — An instance of a class with its own attribute values, representing a real-world thing.
- **Attribute** — A variable that stores a property (data) of an object.
- **Method** — A function defined inside a class that describes the behaviour of its objects.
- **Encapsulation** — Bundling data and the methods that use it into one class and restricting direct access to the data.
- **Abstraction** — Showing only the essential features of an object and hiding the implementation details.
- **Inheritance** — Creating a new (derived) class from an existing (parent) class so that it reuses the parent's attributes and methods.
- **Polymorphism** — The ability of objects of different classes to respond to the same method call in their own way.
- **List** — An ordered, mutable collection of items written in square brackets and accessed by index.
- **Tuple** — An ordered, immutable collection written in round brackets; it cannot be changed after creation.
- **Set** — An unordered collection of unique elements written in curly brackets; duplicates are removed automatically.
- **Dictionary** — A collection of key-value pairs in which every key is unique and immutable and is used to look up its value.
- **Nested list** — A list whose elements are lists; used to represent matrices and tables.
- **Transpose** — A matrix obtained by swapping the rows and columns of another matrix.
- **Disk I/O** — Reading data from and writing data to a storage disk; the bridge between the CPU and permanent storage.
- **Text file** — A file that stores readable characters, with lines ended by an end-of-line marker.
- **Binary file** — A file that stores raw bytes (0s and 1s), such as images, audio, video and programs.
- **File handler** — The file object returned by open(), used for reading, writing and closing the file.
- **File mode** — The second argument of open() that states the operation: r, w, a, x, r+, or their binary forms rb, wb, ab.
- **Exception** — An error that occurs while a program runs, such as FileNotFoundError; handled with try-except.
- **GUI** — Graphical user interface: interaction through windows, buttons, text fields and menus instead of typed commands.
- **Tkinter** — Python's built-in library for creating GUI applications.
- **Widget** — A basic GUI component such as a label, button, entry box or check box.
- **Pygame** — A Python library used mainly for 2D games; it draws graphics and handles keyboard and mouse events.
- **Database** — An organised collection of data that stores, retrieves and manages many records for multiple users.
- **Relational database** — A database that stores data in tables of rows and columns linked by keys.
- **NoSQL database** — A database without a fixed table structure, for large unstructured or semi-structured data.
- **Table** — The basic structure of a relational database, made of rows (records) and columns (fields).
- **Record** — One row of a table, holding information about one entity.
- **Field** — One column of a table; a single piece of data in a record.
- **Data integrity** — The accuracy and consistency of data in a database.
- **Primary key** — A minimal set of attributes that uniquely identifies each record of a table; never repeated or empty.
- **Candidate key** — An attribute or set of attributes that can uniquely identify a record; one is chosen as the primary key.
- **Secondary key** — A candidate key that was not chosen as the primary key.
- **Foreign key** — A field in one table that refers to the primary key of another table and links the two.
- **Composite key** — A key made of two or more attributes that together identify a row uniquely.
- **Data normalization** — Organising data into smaller related tables to reduce redundancy and dependency.
- **Redundancy** — Unnecessary repetition of the same data in a database.
- **1NF** — First normal form: every cell holds a single atomic value; repeating groups are removed.
- **2NF** — Second normal form: 1NF plus every non-key attribute depends on the whole primary key.
- **3NF** — Third normal form: 2NF plus no non-key attribute depends on another non-key attribute (no transitive dependency).
- **SQLite** — A lightweight, serverless database system that stores the whole database in a single file.
- **SQL** — Structured Query Language, used to create tables and to insert, select, update and delete records.
- **Testing** — Running a program or part of it to check that it gives correct results.
- **Unit test** — A test of one small, isolated unit of code such as a single function or method.
- **Assertion** — A statement (assert) that checks a condition and stops with an AssertionError if it is false.
- **Debugging** — Finding, locating and fixing bugs (errors) in a program.
- **Breakpoint** — A marker on a line of code where the debugger pauses the program.
- **Watchpoint** — A variable or expression whose value the debugger shows and monitors while the program runs.

## Multiple choice questionsp. 54–55

### Q1

Main purpose of the programming paradigm is ______.

- A. Increase code length
- **B. Complexity reduction** ← correct answer
- C. Eliminate bugs
- D. Improve hardware performance

**Why**

A paradigm organises code so that a complex problem is broken into simpler parts (functions or objects). It does not remove all bugs and has nothing to do with hardware.

### Q2

______ programming paradigm emphasizes the use of functions without changing state.

- A. Procedural
- **B. Functional** ← correct answer
- C. Object-oriented
- D. Structural

**Why**

Functional programming builds the program from functions that return values without changing variables outside themselves (no change of state). Procedural code changes state step by step.

### Q3

Object-Oriented Programming primarily revolves around ______ of the following.

- A. Data structures
- B. Functions
- **C. Objects** ← correct answer
- D. Variables

**Why**

OOP models the problem as objects (made from classes) that combine data (attributes) and behaviour (methods).

### Q4

In Python ______ data structure is used to store a collection of items.

- **A. List** ← correct answer
- B. Dictionary
- C. Tuple
- D. Set

**Why**

The list is Python's general-purpose ordered, changeable collection of items (Section 3.2.1). A dictionary stores key-value pairs, a tuple is fixed and a set holds only unique unordered items, so the expected answer is list.

### Q5

A dictionary stores ______ in Python.

- A. Keys only
- B. Values only
- **C. Key-value pairs** ← correct answer
- D. Sequential data

**Why**

Every entry of a dictionary links a unique key to a value, such as {’Amir’: 90}.

### Q6

An example of disk I/O ______.

- A. Storing a variable in memory
- **B. Reading a file from the hard disk** ← correct answer
- C. Defining a function
- D. Looping through a list

**Why**

Disk I/O is data moving between the disk and the CPU/RAM. Variables, functions and loops work only in memory (RAM).

### Q7

To write content to a file in Python ______ method is used.

- **A. file.write()** ← correct answer
- B. file.insert()
- C. file.add()
- D. file.modify()

**Why**

write() writes a string to a file opened in "w" or "a" mode. Python file objects have no insert(), add() or modify() methods.

### Q8

A primary key in a database is ______.

- A. A key that has a default value
- **B. A unique identifier for records** ← correct answer
- C. A key for linking multiple databases
- D. A key used for temporary tables

**Why**

A primary key uniquely identifies each record of a table; it cannot be repeated or empty. Linking tables is the job of a foreign key.

### Q9

A common database normalization goal is ______.

- **A. Reducing redundancy** ← correct answer
- B. Maximizing data size
- C. Increasing the number of tables
- D. Storing duplicate records

**Why**

Normalization removes duplicate (redundant) data so that data stays consistent. More tables are a side effect, not the goal.

### Q10

______ key is used to uniquely identify a record in a related table.

- A. Primary
- B. Secondary
- **C. Foreign** ← correct answer
- D. Unique

**Why**

A foreign key is a field in one table that refers to the primary key of a **related** table, so it identifies exactly one record in that related table (for example C_ID in the Order table points to one customer). A primary key identifies records in its own table.

### Q11

To create a simple GUI in Python, ______ library is used.

- **A. Pygame** ← correct answer
- B. OS
- C. Sys
- D. math

**Why**

Of the options, only Pygame creates windows and graphics (the book's summary names Pygame). OS, sys and math have no GUI features. Tkinter, used in the book's examples, is also a GUI library but is not among the options.

### Q12

A nested list in Python is referred to as ______.

- **A. A list containing another list** ← correct answer
- B. A list of dictionaries
- C. A dictionary of lists
- D. A set containing multiple lists

**Why**

A nested list is a list whose elements are lists, such as [[1, 2], [3, 4]]. A set cannot even contain lists, because lists are mutable.

### Q13

The purpose of unit testing in Python is ______.

- **A. Test individual units of code** ← correct answer
- B. Test the entire program
- C. Debug the entire program
- D. Optimize the code for speed

**Why**

A unit test checks one small isolated unit, such as a single function or method.

### Q14

The primary goal of debugging is ______.

- A. Writing new code
- **B. Fixing errors in the code** ← correct answer
- C. Increasing program speed
- D. Creating a graphical interface

**Why**

Debugging means locating and fixing bugs (errors) so that the program gives the desired results.

### Q15

Python function used to print debugging messages to the console ______.

- **A. print()** ← correct answer
- B. debug()
- C. trace()
- D. log()

**Why**

The simplest debugging technique places labelled $\texttt{print()}$ statements in the code. Python has no built-in debug() or trace() function.

### Q16

Output of the following code will be:

```python
my_dict = {"a": [1, 2], "b": [3, 4]}
print(my_dict["a"][1])
```

- A. 1
- **B. 2** ← correct answer
- C. [1, 2]
- D. [3, 4]

**Why**

$\texttt{my\_dict["a"]}$ is the list [1, 2] and index [1] is its second element, 2.

**Output**
```text
2
```

### Q17

The code will print "Inner" ______ times.

```python
for i in range(3):
    for j in range(2):
        print("Inner")
```

- A. 2
- B. 3
- C. 5
- **D. 6** ← correct answer

**Why**

The outer loop runs 3 times and, for each of them, the inner loop runs 2 times, so the print runs $3\times2=6$ times.

## Short response questions (SRQs)p. 54

### Q1 · 3 marks

Elaborate programming language paradigm and why is it important for software development?

**Solution**

A **programming paradigm** is a style or methodology of writing and organising program code. It decides how the code is structured, how the program flows and how data is managed. Examples are the functional paradigm (program built from functions) and the object-oriented paradigm (program built from objects).

- It reduces complexity by breaking a big problem into smaller functions or objects.
- It gives a standard structure, so programs are easier to read, test, debug and maintain.
- It provides well-known tools and techniques, so teams can work together and focus on the task instead of inventing their own organisation.

### Q2 · 3 marks

How do you interpret the concept of complexity reduction in programming? How does dividing code into modules help manage complexity?

**Solution**

**Complexity reduction** means breaking a large, complicated problem into smaller, simpler parts that are easier to understand and solve one at a time.

Dividing code into modules (functions, classes or separate files) helps because:

- each module does one job, so it can be written, understood and tested separately;
- a change or bug fix is made in one module only, without reading the whole program;
- modules can be reused in other programs, and different programmers can work on different modules at the same time.

For example, a result-card program can have separate functions for reading marks, calculating the percentage and printing the card.

### Q3 · 3 marks

Compare Functional Programming and Object-Oriented Programming (OOP) paradigms. Enlist main differences in their approach to problem-solving.

**Solution**

| Functional programming | Object-oriented programming |
| --- | --- |
| The program is divided into functions. | The program is divided into objects made from classes. |
| Focus on what is to be computed; data flows through functions. | Focus on objects (data plus behaviour) that model real-world things. |
| Avoids changing state; functions have no side effects. | Objects keep state (attribute values) that methods change. |
| Data and functions are separate. | Data and methods are bundled together (encapsulation). |
| Code reused by combining functions. | Code reused through inheritance and polymorphism. |
| Suits small applications, data processing and parallel tasks. | Suits large, complex systems such as banking or games. |

### Q4 · 3 marks

What is Disk I/O and why is it important for system performance?

**Solution**

**Disk I/O (input/output)** is the reading of data from, and writing of data to, a storage disk such as a hard disk or SSD. It is the bridge between the CPU and the disk: data is brought from the disk into RAM for the CPU to process, and results are stored back on the disk permanently.

It is important for performance because almost every operation depends on it: launching programs, opening files and saving the user's changes. The disk is much slower than RAM and the CPU, so slow or excessive disk I/O makes the whole system wait. Efficient disk I/O (for example reading a file once instead of many times) keeps programs fast.

### Q5 · 3 marks

Describe the different modes in file handling in Python.

**Solution**

The mode is the second argument of $\texttt{open(filename, mode)}$ and tells Python what we want to do with the file:

- "r" (read): opens an existing file for reading; the default mode. Error if the file does not exist.
- "w" (write): creates a new file or erases an existing one, then writes to it.
- "a" (append): adds new data at the end of the file without erasing the old contents; creates the file if it does not exist.
- "x" (create): creates a new file; error if it already exists.
- "r+": read and write the same file.
- Adding b ("rb", "wb", "ab") opens a binary file such as an image.

**Appending one line to a file**
```python
f = open("marks.txt", "a")
f.write("Ali 85\n")
f.close()
```

### Q6 · 3 marks

What is the benefit of using the 'with' keyword while working with files in Python?

**Solution**

The $\texttt{with}$ statement opens a file and **closes it automatically** when its indented block ends. We do not need to call $\texttt{close()}$ ourselves.

Benefits: the file is closed even if an error occurs inside the block, so data is saved properly (data integrity) and the memory used by the file is released; the code is shorter and cleaner; and we cannot forget to close the file.

```python
with open("abc.txt", "w") as file:
    file.write("Hello")
# the file is already closed here
```

### Q7 · 3 marks

How can you create a simple GUI application using Pygame? Enlist the steps involved.

**Solution**

1. Install and import the library: \texttt{pip install pygame} , then \texttt{import pygame} .
2. Initialise it: \texttt{pygame.init()} .
3. Create the window: \texttt{screen = pygame.display.set\_mode((400, 300))} and set its title with \texttt{pygame.display.set\_caption()} .
4. Write the main (game) loop: handle events with \texttt{pygame.event.get()} (QUIT, key presses, mouse clicks).
5. Update and draw: fill the background, draw shapes or text (for example \texttt{pygame.draw.rect()} ).
6. Refresh the display with \texttt{pygame.display.flip()} in every pass of the loop.
7. When the loop ends, close the window with \texttt{pygame.quit()} .

A complete example is the answer to ERQ 7.

### Q8 · 3 marks

Describe the use of a nested list in Python and how can it be used to represent a matrix?

**Solution**

A **nested list** is a list whose elements are themselves lists. It stores data in rows and columns, like a table, so it is used for matrices, game boards and marks of several students in several subjects.

To represent a matrix, each inner list is one row. The element in row $r$ and column $c$ is $\texttt{m[r][c]}$ (indexes start at 0), and a nested loop visits every element.

```python
m = [[1, 2, 3],
     [4, 5, 6]]
print(m[1][2])        # row 1, column 2
for row in m:
    print(row)
```

**Output**
```text
6
[1, 2, 3]
[4, 5, 6]
```

### Q9 · 2026 Annual I, Set B, Q.2 (vi) · 3 marks

What is data normalization and why is it used in database management?

**Solution**

**Data normalization** is a database design technique that divides data into smaller, related tables linked by keys, following rules called normal forms (1NF, 2NF, 3NF).

It is used to:

- reduce redundancy , so the same data (such as a customer's address) is stored only once;
- avoid inconsistencies and mistakes during insertion, update and deletion, since a change is made in one place only;
- keep data accurate (data integrity) and make storage efficient and database access faster.

Example: storing customer details in a separate Customer table instead of repeating them in every order.

### Q10 · 3 marks

What is debugging and why is it important in software development?

**Solution**

**Debugging** is the process of analysing a program to find the bugs (errors) in it, locating them and fixing them, so that the program runs smoothly and gives the desired results. Techniques include labelled print statements and debugger tools such as breakpoints and watchpoints.

It is important because even a small logical error can give wrong results (for example a wrong bill or wrong exam result), crash the program or create security problems. Debugging makes software correct and reliable, saves the cost of fixing errors after release, and helps programmers understand how their code actually behaves.

### Q11 · 3 marks

What seems to be the problem in:

```python
Sample_dict = {"a": 1, "b": 2}
print(sample_dict["c"])
```

**Solution**

There are two problems:

- Python is case-sensitive: the dictionary is created as \texttt{Sample\_dict} (capital S) but line 2 uses \texttt{sample\_dict} , which does not exist, so a NameError occurs first.
- Even with the name corrected, the key "c" is not in the dictionary (only "a" and "b"), so reading it raises a KeyError .

**Output as printed**
```text
Traceback (most recent call last):
  File "prog.py", line 2, in <module>
    print(sample_dict["c"])
          ^^^^^^^^^^^
NameError: name 'sample_dict' is not defined. Did you mean: 'Sample_dict'?
```

Correction: use the same name and check the key first, or use get():

```python
sample_dict = {"a": 1, "b": 2}
print(sample_dict.get("c", "Key not found"))
```

**Output**
```text
Key not found
```

### Q12 · 3 marks

Final value of my_list after the following lines would be:

```python
own_list = [1, 2, 3]:
own_list.append(4, 5)
```

**Solution**

The code will not run, so the list never gets a final value:

- Line 1 ends with a colon, which is a SyntaxError ; Python stops before running anything.
- Line 2: \texttt{append()} takes exactly one argument, so \texttt{append(4, 5)} is a TypeError .
- The question names my_list, but the code uses own_list.

**Output as printed**
```text
  File "prog.py", line 1
    own_list = [1, 2, 3]:
                        ^
SyntaxError: invalid syntax
```

If the colon is removed and the two numbers are added with $\texttt{extend([4, 5])}$ (or appended one at a time), the final value is [1, 2, 3, 4, 5]. With $\texttt{append((4, 5))}$ the tuple is added as one item: [1, 2, 3, (4, 5)].

```python
own_list = [1, 2, 3]
own_list.extend([4, 5])
print(own_list)
```

**Output**
```text
[1, 2, 3, 4, 5]
```

## Extended response questions (ERQs)p. 52–53

### Q1 · 8 marks

Write a Python function that calculates the factorial of a given number. Test the function with 5 different inputs.

**Solution**

#### Idea

The factorial of a whole number $n$ is $n!=1\times2\times3\times\dots\times n$, with $0!=1$. It is not defined for negative numbers. A loop multiplies the numbers from 2 to $n$; the same result can be written recursively as $n!=n\times(n-1)!$.

#### Program

**Factorial function tested with 5 inputs**
```python
def factorial(n):
    """Return n! for a whole number n (n >= 0)."""
    if n < 0:
        return "Not defined for negative numbers"
    result = 1
    for i in range(2, n + 1):     # multiply 2 x 3 x ... x n
        result = result * i
    return result

def factorial_recursive(n):       # the same using recursion
    if n == 0:
        return 1
    return n * factorial_recursive(n - 1)

for number in [0, 1, 5, 7, 10]:   # test with 5 different inputs
    print(f"{number}! = {factorial(number)} | recursive: {factorial_recursive(number)}")
print("-3! =", factorial(-3))
```

**Output**
```text
0! = 1 | recursive: 1
1! = 1 | recursive: 1
5! = 120 | recursive: 120
7! = 5040 | recursive: 5040
10! = 3628800 | recursive: 3628800
-3! = Not defined for negative numbers
```

#### Explanation

- Lines 3 and 4 reject negative input.
- Lines 5 to 7: \texttt{result} starts at 1 and is multiplied by every number from 2 to n. For n=0 or 1 the loop does not run, so the answer is 1.
- Lines 10 to 13: the recursive version calls itself with n-1 until it reaches the base case n=0 .
- Lines 15 and 16 test both functions with the 5 inputs 0, 1, 5, 7 and 10; both give the same answers, which checks each other. Line 17 tests the invalid input.

**Trace table for factorial(5)**

| i | result = result * i |
| --- | --- |
| 2 | 1 × 2 = 2 |
| 3 | 2 × 3 = 6 |
| 4 | 6 × 4 = 24 |
| 5 | 24 × 5 = 120 |

### Q2 · 8 marks

Implement a Python class 'Rectangle' with methods to calculate the area and perimeter of a rectangle. Create instances of the class and print the perimeter of rectangle.

**Solution**

#### Program

**Rectangle class with three objects**
```python
class Rectangle:
    def __init__(self, length, width):     # constructor stores the two sides
        self.length = length
        self.width = width

    def area(self):
        return self.length * self.width

    def perimeter(self):
        return 2 * (self.length + self.width)

r1 = Rectangle(5, 3)                       # instances (objects) of the class
r2 = Rectangle(10, 4.5)
r3 = Rectangle(7, 7)

for name, r in [("r1", r1), ("r2", r2), ("r3", r3)]:
    print(f"{name}: {r.length} x {r.width}  area = {r.area()}  perimeter = {r.perimeter()}")
```

**Output**
```text
r1: 5 x 3  area = 15  perimeter = 16
r2: 10 x 4.5  area = 45.0  perimeter = 29.0
r3: 7 x 7  area = 49  perimeter = 28
```

#### Explanation

- Line 1: \texttt{class Rectangle} is the template. Its attributes are \texttt{length} and \texttt{width} .
- Lines 2 to 4: the constructor \texttt{\_\_init\_\_} runs when an object is created and stores the two sides in \texttt{self} , the object itself.
- Lines 6 and 7: \texttt{area()} returns length × width. Lines 9 and 10: \texttt{perimeter()} returns 2(length + width).
- Lines 12 to 14 create three instances; each has its own length and width but shares the methods.
- Lines 16 and 17 call the methods for every object. For r1: area =5\times3=15 and perimeter =2(5+3)=16 .

> **Remember**
> This program uses the OOP ideas of class, object, attributes, methods and encapsulation (the formulas are hidden inside the methods).
>

### Q3 · 8 marks

Write a Python program highlighting the use of functions to simplify a problem. For example, create a program that calculates the average of a list of numbers and by using separate functions to add all numbers, marking repeated values and calculate the average of the list with and without repeating values.

**Solution**

#### How functions simplify the problem

The problem is split into four small jobs, each done by one function: add all numbers, find repeated values, remove repeats, and find the average. Each function is short and easy to test, and $\texttt{average()}$ reuses $\texttt{add\_all()}$ instead of repeating the loop. This is complexity reduction through functions.

#### Program

**Average with and without repeated values**
```python
def add_all(numbers):                  # adds every number
    total = 0
    for n in numbers:
        total += n
    return total

def mark_repeated(numbers):            # finds values that appear more than once
    repeated = []
    for n in numbers:
        if numbers.count(n) > 1 and n not in repeated:
            repeated.append(n)
    return repeated

def remove_repeats(numbers):           # keeps only the first copy of each value
    unique = []
    for n in numbers:
        if n not in unique:
            unique.append(n)
    return unique

def average(numbers):                  # reuses add_all()
    return add_all(numbers) / len(numbers)

data = [4, 7, 4, 9, 7, 5, 10, 4]
print("List:", data)
print("Sum of all numbers:", add_all(data))
print("Repeated values:", mark_repeated(data))
print("Average with repeating values:", round(average(data), 2))
unique = remove_repeats(data)
print("List without repeats:", unique)
print("Average without repeating values:", round(average(unique), 2))
```

**Output**
```text
List: [4, 7, 4, 9, 7, 5, 10, 4]
Sum of all numbers: 50
Repeated values: [4, 7]
Average with repeating values: 6.25
List without repeats: [4, 7, 9, 5, 10]
Average without repeating values: 7.0
```

#### Working

- The list has 8 values with sum 4+7+4+9+7+5+10+4=50 , so the average with repeats is 50/8=6.25 .
- 4 and 7 appear more than once, so they are marked as repeated.
- Without repeats the list is [4, 7, 9, 5, 10]: sum 35, average 35/5=7.0 .

### Q4 · 8 marks

Create a Python dictionary to store student names as keys and their grades as values. Write a program to add new students, update existing students' grades, and remove students from the dictionary.

**Solution**

#### Program

**Menu-driven program on a dictionary**
```python
grades = {"Ali": "B", "Sana": "A", "Hamza": "C"}

def show():
    for name, grade in grades.items():
        print(f"  {name}: {grade}")

while True:
    choice = input("1-Add 2-Update 3-Remove 4-Show 5-Exit: ")
    if choice == "1":
        name = input("Name: ")
        if name in grades:
            print(name, "already exists")
        else:
            grades[name] = input("Grade: ")          # new key-value pair
            print(name, "added")
    elif choice == "2":
        name = input("Name: ")
        if name in grades:
            grades[name] = input("New grade: ")      # existing key: value replaced
            print(name, "updated")
        else:
            print(name, "not found")
    elif choice == "3":
        name = input("Name: ")
        if name in grades:
            del grades[name]                         # remove key and value
            print(name, "removed")
        else:
            print(name, "not found")
    elif choice == "4":
        show()
    elif choice == "5":
        break
```

**Sample run**
```text
1-Add 2-Update 3-Remove 4-Show 5-Exit: 4
  Ali: B
  Sana: A
  Hamza: C
1-Add 2-Update 3-Remove 4-Show 5-Exit: 1
Name: Zara
Grade: A
Zara added
1-Add 2-Update 3-Remove 4-Show 5-Exit: 2
Name: Ali
New grade: A
Ali updated
1-Add 2-Update 3-Remove 4-Show 5-Exit: 3
Name: Hamza
Hamza removed
1-Add 2-Update 3-Remove 4-Show 5-Exit: 3
Name: Omar
Omar not found
1-Add 2-Update 3-Remove 4-Show 5-Exit: 4
  Ali: A
  Sana: A
  Zara: A
1-Add 2-Update 3-Remove 4-Show 5-Exit: 5
```

#### Explanation

- Line 1 creates the dictionary: names are keys, grades are values.
- The while loop shows a menu until the user enters 5 ( \texttt{break} ).
- Add: \texttt{grades[name] = grade} with a new key creates a new pair. The program first checks with \texttt{in} so an existing student is not overwritten by mistake.
- Update: the same assignment with an existing key replaces the old value (Ali's B becomes A).
- Remove: \texttt{del grades[name]} deletes the key and its value; the \texttt{in} check prevents a KeyError for a name that is not present (Omar).
- Show: \texttt{items()} gives every name-grade pair.

### Q5 · 8 marks

Write a Python program to create a file named data.txt, write a string to it and then read the content of the file and display the output.

**Solution**

#### Program

**Write, then read data.txt**
```python
# write mode creates data.txt (or empties it) and writes the string
with open("data.txt", "w") as f:
    f.write("Python makes file handling easy.\nThis is the second line.")
print("data.txt created and written.")

# read mode opens the same file and reads the whole content
with open("data.txt", "r") as f:
    content = f.read()
print("Content of data.txt:")
print(content)
```

**Output**
```text
data.txt created and written.
Content of data.txt:
Python makes file handling easy.
This is the second line.
```

#### Explanation

- Line 2: \texttt{open("data.txt", "w")} creates data.txt in the current folder (or empties it if it exists). \texttt{with} closes it automatically.
- Line 3: \texttt{write()} stores the string. \texttt{\textbackslash n} is the end-of-line marker, so the file has two lines.
- Line 7 opens the same file in read mode; line 8: \texttt{read()} returns the whole content as one string.
- Lines 9 and 10 display the content.

> **Tip**
> Without
>
> \texttt{with}
>
> the same program is
>
> \texttt{f = open(...)}
>
> ,
>
> \texttt{f.write(...)}
>
> ,
>
> \texttt{f.close()}
>
> ; the close() call must not be forgotten.
>

### Q6 · 8 marks

Create a Python program that appends a new line of text to an existing file. If the file does not exist, it should create a new file.

**Solution**

#### Idea

Append mode "a" does both jobs: it adds text at the end of an existing file without erasing it, and it creates the file if it does not exist. The program also reports which case happened using $\texttt{os.path.exists()}$.

#### Program

**Appending with mode "a"**
```python
import os

def add_line(filename, text):
    if os.path.exists(filename):
        print(f"{filename} exists: appending a new line.")
    else:
        print(f"{filename} does not exist: creating it.")
    with open(filename, "a") as f:       # "a" appends, and creates the file if missing
        f.write(text + "\n")

add_line("diary.txt", "Monday: revised lists")        # first call: file is created
add_line("diary.txt", "Tuesday: revised files")       # second call: line is appended

with open("diary.txt") as f:
    print(f.read(), end="")
```

**Output**
```text
diary.txt does not exist: creating it.
diary.txt exists: appending a new line.
Monday: revised lists
Tuesday: revised files
```

#### Explanation

- Line 4 checks whether the file is already on the disk.
- Line 8: mode "a" opens the file for appending (creating it the first time). Line 9 writes the text plus \texttt{\textbackslash n} so each entry is on its own line.
- The first call creates diary.txt; the second finds it and appends. Reading the file shows both lines, proving the old line was kept.
- If mode "w" were used instead, the second call would erase Monday's line.

### Q7 · 8 marks

Write Python code using Pygame that creates a simple window with a button. When the button is clicked, it should display a message on the window.

**Solution**

#### Program

**Pygame window with a clickable button (install first with pip install pygame)**
```python
import pygame

pygame.init()
screen = pygame.display.set_mode((400, 300))           # the window
pygame.display.set_caption("Button Demo")
font = pygame.font.SysFont(None, 32)
button = pygame.Rect(140, 110, 120, 50)                 # x, y, width, height
message = ""

running = True
while running:                                          # main loop
    for event in pygame.event.get():
        if event.type == pygame.QUIT:                   # window closed
            running = False
        elif event.type == pygame.MOUSEBUTTONDOWN and button.collidepoint(event.pos):
            message = "Button clicked!"                 # click inside the button

    screen.fill((255, 255, 255))                        # white background
    pygame.draw.rect(screen, (0, 120, 215), button)     # blue button
    screen.blit(font.render("Click me", True, (255, 255, 255)), (button.x + 14, button.y + 14))
    if message:
        screen.blit(font.render(message, True, (0, 0, 0)), (115, 200))
    pygame.display.flip()                               # show the new frame

pygame.quit()
```

#### Output

A 400 × 300 window titled "Button Demo" opens with a blue button labelled "Click me". When the user clicks inside the button, the text "Button clicked!" appears below it. Closing the window ends the program. (The program was tested by sending a mouse click at the button's centre: the message became "Button clicked!".)

#### Explanation

- Lines 3 to 6: initialise Pygame, create the window, set its title and choose a font.
- Line 7: \texttt{pygame.Rect(140, 110, 120, 50)} is the button's position and size.
- Lines 11 to 16: the main loop reads events. QUIT ends the loop; a MOUSEBUTTONDOWN event whose position lies inside the rectangle ( \texttt{collidepoint} ) sets the message.
- Lines 18 to 22 draw the background, the button, its label and the message; \texttt{render()} turns text into an image and \texttt{blit()} places it.
- Line 23: \texttt{flip()} shows the new frame. Line 25 closes Pygame.

### Q8 · 8 marks

Develop a Python program that calculates and prints the transpose of a 3x3 matrix represented using a nested list.

**Solution**

#### Idea

The transpose swaps rows and columns: element $(r, c)$ moves to $(c, r)$. So column $c$ of the matrix becomes row $c$ of the transpose.

#### Program

**Transpose of a 3 × 3 matrix**
```python
def read_matrix():
    return [[1, 2, 3],
            [4, 5, 6],
            [7, 8, 9]]

def transpose(m):
    result = []
    for col in range(len(m[0])):          # each column of m ...
        new_row = []
        for row in range(len(m)):
            new_row.append(m[row][col])   # ... becomes a row of the result
        result.append(new_row)
    return result

def show(m):
    for row in m:
        print("  ".join(str(x) for x in row))

A = read_matrix()
print("Matrix:")
show(A)
print("Transpose:")
show(transpose(A))
```

**Output**
```text
Matrix:
1  2  3
4  5  6
7  8  9
Transpose:
1  4  7
2  5  8
3  6  9
```

#### Explanation

- Lines 1 to 4: the matrix is a nested list; each inner list is a row.
- Lines 6 to 13: the outer loop takes each column index; the inner loop collects \texttt{m[row][col]} from every row, building one new row which is appended to the result.
- Lines 15 to 17 print each row with the numbers separated by spaces.
- Check: the first column of A is 1, 4, 7, which is the first row of the transpose.

**Trace table**

| col | values collected (row = 0, 1, 2) | new row |
| --- | --- | --- |
| 0 | m[0][0], m[1][0], m[2][0] | [1, 4, 7] |
| 1 | m[0][1], m[1][1], m[2][1] | [2, 5, 8] |
| 2 | m[0][2], m[1][2], m[2][2] | [3, 6, 9] |

### Q9 · 8 marks

Write a Python function that counts the number of occurrences of each letter in a text file and prints the results.

**Solution**

#### Idea

Read the whole file, convert it to lower case so that 'P' and 'p' are counted together, and keep a dictionary in which each letter is a key and its count is the value.

#### Program

**Counting letters in story.txt**
```python
def count_letters(filename):
    counts = {}
    try:
        with open(filename, "r") as f:
            for ch in f.read().lower():        # count 'A' and 'a' together
                if ch.isalpha():               # letters only
                    counts[ch] = counts.get(ch, 0) + 1
    except FileNotFoundError:
        print("File not found:", filename)
    return counts

result = count_letters("story.txt")
for letter in sorted(result):
    print(letter, ":", result[letter])
```

**Output (story.txt contains: "Pakistan is a beautiful country." and "It has high mountains.")**
```text
a : 6
b : 1
c : 1
e : 1
f : 1
g : 1
h : 3
i : 6
k : 1
l : 1
m : 1
n : 4
o : 2
p : 1
r : 1
s : 4
t : 5
u : 4
y : 1
```

#### Explanation

- Line 4 opens the file in read mode inside try, so a missing file gives a message instead of a crash.
- Line 5 reads the text and converts it to lower case; the loop takes one character at a time.
- Line 6: \texttt{isalpha()} skips spaces, full stops and new-line characters.
- Line 7: \texttt{counts.get(ch, 0)} returns the current count (0 the first time) and 1 is added.
- Lines 12 to 14 print the letters in alphabetical order using \texttt{sorted()} .

### Q10 · 8 marks

Write a Python program to connect to a database and demonstrate how to insert, update and retrieve data from the database. Explain the importance of database connectivity in Python applications.

**Solution**

#### Program

**Insert, update and retrieve with sqlite3**
```python
import sqlite3

conn = sqlite3.connect("shop.db")                  # connect (creates shop.db if needed)
cur = conn.cursor()
cur.execute("DROP TABLE IF EXISTS Laptop")
cur.execute("""CREATE TABLE Laptop (
                   L_ID TEXT PRIMARY KEY,
                   L_Name TEXT NOT NULL,
                   L_Price INTEGER NOT NULL)""")

# INSERT: add records
laptops = [("L1", "Dell XPS 13", 100000), ("L2", "MacBook Air", 90000), ("L3", "HP Spectre x360", 120000)]
cur.executemany("INSERT INTO Laptop VALUES (?, ?, ?)", laptops)
conn.commit()

def show(title):
    print(title)
    cur.execute("SELECT * FROM Laptop ORDER BY L_ID")      # RETRIEVE
    for row in cur.fetchall():
        print("  ", row)

show("After insert:")
# UPDATE: change the price of one laptop
cur.execute("UPDATE Laptop SET L_Price = ? WHERE L_ID = ?", (95000, "L2"))
conn.commit()
show("After update:")

cur.execute("SELECT L_Name FROM Laptop WHERE L_Price > ?", (95000,))
print("Laptops above 95000:", [r[0] for r in cur.fetchall()])
conn.close()
```

**Output**
```text
After insert:
   ('L1', 'Dell XPS 13', 100000)
   ('L2', 'MacBook Air', 90000)
   ('L3', 'HP Spectre x360', 120000)
After update:
   ('L1', 'Dell XPS 13', 100000)
   ('L2', 'MacBook Air', 95000)
   ('L3', 'HP Spectre x360', 120000)
Laptops above 95000: ['Dell XPS 13', 'HP Spectre x360']
```

#### Explanation

- Line 3: \texttt{sqlite3.connect()} connects to the database file (created if it does not exist). Line 4 makes a cursor that executes SQL.
- Line 5 removes any old copy of the table and lines 6 to 9 create it. Lines 12 and 13 insert three records; \texttt{?} placeholders pass the values safely. \texttt{commit()} saves them permanently.
- Line 18: \texttt{SELECT} with \texttt{fetchall()} retrieves the rows.
- Line 24 updates the price of L2 with \texttt{UPDATE ... SET ... WHERE} .
- Line 28 retrieves only the rows that satisfy a condition. Line 30 closes the connection.

#### Importance of database connectivity

- Permanent storage: data survives after the program ends, unlike lists and dictionaries in RAM.
- Large data: databases handle thousands of records efficiently and search them quickly with SQL.
- Sharing and concurrency: many users and applications can use the same data at the same time.
- Integrity and security: keys, constraints (such as NOT NULL) and access control keep data correct and safe.
- Real applications: login systems, online shops, school and bank systems all store their data through such connections.

### Q11 · 8 marks

Explain unit testing and its importance in Python programming. How does it help in catching errors early during the development process? Include an example of a unit test for a simple Python function.

**Solution**

#### Unit testing

**Unit testing** is testing the smallest parts (units) of a program, such as single functions or methods, in isolation. For each unit we write test cases that call it with chosen inputs and compare the actual result with the expected result using assertions. Python's built-in **unittest** framework groups test cases in a class derived from $\texttt{unittest.TestCase}$ and reports which pass and which fail.

#### Importance and catching errors early

- Each function is checked as soon as it is written, so a bug is found while the code is small and fresh in the programmer's mind; it is much cheaper to fix than after the whole program is built.
- A failing test points to the exact function and input that is wrong, which narrows down debugging.
- Tests are saved and re-run automatically after every change (regression testing), so a new change that breaks old code is noticed immediately.
- Tests of boundary values (such as 40, 60, 80 marks) catch off-by-one mistakes that manual testing misses.
- Tests also document how a function is supposed to behave.

#### Example

**Unit tests for a grade function**
```python
import unittest

def calculate_grade(marks):
    if marks < 0 or marks > 100:
        return "Invalid"
    if marks >= 80:
        return "A"
    if marks >= 60:
        return "B"
    if marks >= 40:
        return "C"
    return "F"

class TestGrade(unittest.TestCase):
    def test_a_grade(self):
        self.assertEqual(calculate_grade(85), "A")
    def test_boundaries(self):
        self.assertEqual(calculate_grade(80), "A")
        self.assertEqual(calculate_grade(60), "B")
        self.assertEqual(calculate_grade(40), "C")
    def test_fail(self):
        self.assertEqual(calculate_grade(39), "F")
    def test_invalid(self):
        self.assertEqual(calculate_grade(105), "Invalid")

unittest.main(verbosity=2)
```

**Output (the time may differ slightly)**
```text
test_a_grade (__main__.TestGrade.test_a_grade) ... ok
test_boundaries (__main__.TestGrade.test_boundaries) ... ok
test_fail (__main__.TestGrade.test_fail) ... ok
test_invalid (__main__.TestGrade.test_invalid) ... ok

----------------------------------------------------------------------
Ran 4 tests in 0.000s

OK
```

If someone later changes $\texttt{marks >= 80}$ to $\texttt{marks > 80}$ by mistake, test_boundaries fails at once and reports the wrong value, before the error reaches users.

### Q12 · 8 marks

Write a Python code that selects a number between 1 and 10 and the player will try to guess the number in 5 tries. For every incorrect guess, the program provides a hint whether the last guess was on higher or lower side. If the number is successfully guessed then a Congratulating message should be displayed along with in how many attempts the number was guessed correctly. Otherwise another message should be displayed along with the chosen number.

**Solution**

#### Program

**Number guessing game**
```python
import random

name = input("Hello, What's your name? ")
number = random.randint(1, 10)              # secret number from 1 to 10
print(f"Okay {name}, I am guessing a number between 1 and 10:")

guessed = False
for attempt in range(1, 6):                 # at most 5 tries
    guess = int(input(f"Try {attempt}: "))
    if guess < number:
        print("Your guess is too low")
    elif guess > number:
        print("Your guess is too high")
    else:
        guessed = True
        break

if guessed:
    print(f"Congratulations {name}! You guessed the number in {attempt} tries!")
else:
    print(f"You did not guess the number. The number was {number}")
```

**Sample run 1 (the secret number happened to be 7)**
```text
Hello, What's your name? Abrar
Okay Abrar, I am guessing a number between 1 and 10:
Try 1: 5
Your guess is too low
Try 2: 8
Your guess is too high
Try 3: 7
Congratulations Abrar! You guessed the number in 3 tries!
```

**Sample run 2 (the secret number happened to be 9)**
```text
Hello, What's your name? Azam
Okay Azam, I am guessing a number between 1 and 10:
Try 1: 2
Your guess is too low
Try 2: 4
Your guess is too low
Try 3: 6
Your guess is too low
Try 4: 8
Your guess is too low
Try 5: 10
Your guess is too high
You did not guess the number. The number was 9
```

#### Explanation

- Line 4: \texttt{random.randint(1, 10)} chooses the secret number; each run is different.
- Line 8: \texttt{for attempt in range(1, 6)} allows at most 5 tries and counts them.
- Lines 10 to 16 give the hint: too low, too high, or correct. On a correct guess \texttt{guessed} becomes True and \texttt{break} leaves the loop early.
- Lines 18 to 21: after the loop, the congratulation message shows the number of attempts; otherwise the secret number is revealed.

> **Note**
> The book's sample output guesses between 1 and 100 while the question says 1 to 10. The program follows the question; change
>
> \texttt{randint(1, 10)}
>
> to
>
> \texttt{randint(1, 100)}
>
> for the book's version.
>

### Q13 · 8 marks

The following code is supposed to open a file 'abc.txt' and count the number of occurrences of the character 's' and display output like: The letter 's' appears 3 times in the file 'abc.txt'. (Sample text in file 'abc.txt': I scream, you scream, we all scream for ice cream.) However, the code does not execute. Debug and remove any bug(s) from the code.

```python
file_name = 'abc.txt'
target_letter = 'S'
try:
    file = open(file_name, "r")
    text = file.read()
    file.close
except FileNotFoundError:
    print(f"Error: File '{file_name}' not found.")
    exit()
count = 0
for char in text:
    if char = target_letter:
        count += 1
print("The letter '{target_letter}' appears " + count + " times in the file '{file_name}'.")
```

**Solution**

#### Bugs found

**Bugs in the given code**

| Line | Bug | Correction |
| --- | --- | --- |
| 2 | target_letter is 'S' (capital), but the text has lower-case s; the count would be 0. | $\texttt{target\_letter = 's'}$ |
| 6 | $\texttt{file.close}$ without brackets does not call the method, so the file is never closed. | $\texttt{file.close()}$ |
| 12 | $\texttt{if char = target\_letter:}$ uses the assignment operator; this is a SyntaxError, which is why the code does not execute. | $\texttt{if char == target\_letter:}$ |
| 14 | A string and the integer count are joined with +, which is a TypeError; the {target_letter} and {file_name} placeholders are not in an f-string, so they would be printed literally. | use an f-string with {count} |

**Output of the given code**
```text
  File "prog.py", line 12
    if char = target_letter:
       ^^^^^^^^^^^^^^^^^^^^
SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?
```

#### Corrected program

**Debugged code**
```python
file_name = 'abc.txt'
target_letter = 's'                          # 1. lower-case s, as in the sample output
try:
    file = open(file_name, "r")
    text = file.read()
    file.close()                             # 2. brackets added: the method is now called
except FileNotFoundError:
    print(f"Error: File '{file_name}' not found.")
    exit()
count = 0
for char in text:
    if char == target_letter:                # 3. == compares, = assigns
        count += 1
print(f"The letter '{target_letter}' appears {count} times in the file '{file_name}'.")   # 4. f-string
```

**Output**
```text
The letter 's' appears 3 times in the file 'abc.txt'.
```

The word "scream" appears 3 times and each contains one 's'; no other word has an 's', so the count is 3, as in the sample output.

> **Tip**
> A shorter correct way to count is
>
> \texttt{text.count(target\_letter)}
>
> , and
>
> \texttt{with open(...)}
>
> would close the file automatically.
>

## Mini projectsp. 52

Open-ended programming projects at the end of the unit. Pygame and tkinter programs open a window, so their result is described in words.

### Q1

Mini Project 1: Design a game where multiple objects are falling from the top. The objective is to "Catch The Falling Objects" using arrow keys. For every catch, a score increases by 1 point. The game ends whenever an object is missed.

**Solution**

#### Plan

- A basket (rectangle) at the bottom moves left and right with the arrow keys.
- Three objects start at different heights above the window and fall at a fixed speed.
- If an object touches the basket, the score increases by 1 and that object restarts from the top at a random x position.
- If an object passes the bottom of the window, the game is over.

#### Program

**Catch The Falling Objects (Pygame)**
```python
import pygame
import random

pygame.init()
WIDTH, HEIGHT = 480, 600
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Catch The Falling Objects")
clock = pygame.time.Clock()
font = pygame.font.SysFont(None, 36)

basket = pygame.Rect(WIDTH // 2 - 50, HEIGHT - 30, 100, 20)
objects = []                                   # several falling objects
for i in range(3):
    objects.append(pygame.Rect(random.randint(0, WIDTH - 20), -i * 200, 20, 20))
speed = 4
score = 0
game_over = False
running = True

while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False

    if not game_over:
        keys = pygame.key.get_pressed()        # arrow keys move the basket
        if keys[pygame.K_LEFT] and basket.left > 0:
            basket.x -= 8
        if keys[pygame.K_RIGHT] and basket.right < WIDTH:
            basket.x += 8

        for obj in objects:
            obj.y += speed
            if obj.colliderect(basket):        # caught: 1 point, restart at the top
                score += 1
                obj.x = random.randint(0, WIDTH - 20)
                obj.y = -20
            elif obj.top > HEIGHT:             # missed: game ends
                game_over = True

    screen.fill((255, 255, 255))
    pygame.draw.rect(screen, (0, 120, 215), basket)
    for obj in objects:
        pygame.draw.ellipse(screen, (220, 50, 50), obj)
    screen.blit(font.render(f"Score: {score}", True, (0, 0, 0)), (10, 10))
    if game_over:
        screen.blit(font.render("Game Over", True, (0, 0, 0)), (WIDTH // 2 - 60, HEIGHT // 2))
    pygame.display.flip()
    clock.tick(60)                             # 60 frames per second

pygame.quit()
```

#### Output and explanation

A 480 × 600 window shows red balls falling towards a blue basket, with "Score: n" at the top left. $\texttt{colliderect()}$ detects a catch; $\texttt{obj.top > HEIGHT}$ detects a miss and shows "Game Over". $\texttt{clock.tick(60)}$ keeps the speed the same on every computer. The program was run with a test that let the objects fall without moving the basket: the game correctly ended with Game Over once an object was missed.

### Q2

Mini Project 2: Design two textboxes such that the first is for entering text while the second shows the text converted to uppercase. The user can click on the first textbox and type a sentence. As the user types, the second textbox automatically displays the uppercase version. The second textbox is not editable.

**Solution**

#### Plan

A $\texttt{StringVar}$ is linked to the first Entry. $\texttt{trace\_add("write", ...)}$ calls a function every time its text changes, that is, on every key press. The function copies the text in upper case into the second Entry, which is kept in the "readonly" state so the user cannot type in it.

#### Program

**Live uppercase converter (tkinter)**
```python
import tkinter as tk

def update_upper(*args):
    output.config(state="normal")              # unlock to change the text
    output.delete(0, tk.END)
    output.insert(0, text_var.get().upper())   # copy the text in upper case
    output.config(state="readonly")            # lock again: user cannot edit

root = tk.Tk()
root.title("Uppercase Converter")

tk.Label(root, text="Type here:").grid(row=0, column=0, padx=5, pady=5)
text_var = tk.StringVar()
text_var.trace_add("write", update_upper)      # run update_upper on every key press
entry = tk.Entry(root, textvariable=text_var, width=30)
entry.grid(row=0, column=1, padx=5, pady=5)

tk.Label(root, text="Uppercase:").grid(row=1, column=0, padx=5, pady=5)
output = tk.Entry(root, width=30, state="readonly")
output.grid(row=1, column=1, padx=5, pady=5)

root.mainloop()
```

#### Output and explanation

The window "Uppercase Converter" has two labelled boxes. Typing "hello world" in the first box immediately shows "HELLO WORLD" in the second. The second box must be switched to "normal" for a moment so the program itself can change it, then back to "readonly". The program was tested by typing text into the first box automatically; the second box showed the uppercase text and did not accept typing.

## Important exam questions (not in the exercise)

Likely FBISE short and long questions from this unit that are not in the book's exercise, with full answers and tested programs.

### Q1 · 3 marks

Differentiate between a list and a tuple in Python with an example of each.

**Solution**

| List | Tuple |
| --- | --- |
| Written in square brackets: $\texttt{[1, 2]}$ | Written in round brackets: $\texttt{(1, 2)}$ |
| Mutable: items can be added, changed or removed | Immutable: cannot be changed after it is created |
| Has methods append(), insert(), remove(), pop() | Has only count() and index() |
| Used for data that changes, such as a list of marks | Used for fixed data, such as days of the week or coordinates |

Example: $\texttt{marks = [85, 92]}$ then $\texttt{marks.append(78)}$ works; $\texttt{days = ('Mon', 'Tue')}$ then $\texttt{days[0] = 'Sun'}$ gives a TypeError.

### Q2 · 3 marks

What is a set in Python? What happens to duplicate values in a set? Give an example.

**Solution**

A **set** is a collection of unique, unordered elements written in curly brackets. It has no index. Duplicate values are removed automatically: only one copy of each value is kept even if it is added many times. Sets are used for unique data such as usernames and for fast membership tests with $\texttt{in}$.

```python
s = {5, 3, 5, 3, 8}
s.add(8)
print(s, len(s))
```

**Output**
```text
{8, 3, 5} 3
```

### Q3 · 3 marks

Differentiate between insert() and append() methods of a list.

**Solution**

Both add an element to a list, but at different places:

- \texttt{append(x)} takes one argument and adds x at the end of the list.
- \texttt{insert(i, x)} takes two arguments and puts x at index i ; the later elements move one place right. If i is larger than the length, x goes at the end.

```python
a = [10, 20, 30]
a.append(40)
a.insert(1, 15)
print(a)
```

**Output**
```text
[10, 15, 20, 30, 40]
```

### Q4 · 3 marks

Differentiate between remove() and pop() methods of a list.

**Solution**

- \texttt{remove(x)} deletes the first element whose value is x. It returns nothing and raises a ValueError if x is not in the list.
- \texttt{pop(i)} deletes the element at index i and returns it, so the removed value can be used. Without an index it removes the last element. An invalid index raises an IndexError.

Use remove() when the value is known and pop() when the position is known.

```python
g = [85, 92, 78, 95]
g.remove(78)
last = g.pop()
print(g, last)
```

**Output**
```text
[85, 92] 95
```

### Q5 · 3 marks

Write the output of the following code.

```python
nums = [10, 20, 30, 40, 50]
print(nums[1:4])
print(nums[-2])
nums.insert(1, 15)
nums.pop()
print(nums, len(nums))
```

**Solution**

**Output**
```text
[20, 30, 40]
40
[10, 15, 20, 30, 40] 5
```

- \texttt{nums[1:4]} takes indexes 1, 2 and 3 (the slice stops before 4): [20, 30, 40].
- \texttt{nums[-2]} is the second element from the end: 40.
- \texttt{insert(1, 15)} gives [10, 15, 20, 30, 40, 50]; \texttt{pop()} removes the last element 50, leaving 5 elements.

### Q6 · 3 marks

Why must dictionary keys be immutable? Why is searching a dictionary faster than searching a list?

**Solution**

Python stores each key at a position calculated from the key itself (its **hash**). If a key could change after being stored, its position would no longer match and the value could never be found again. So keys must be unchangeable types such as strings, numbers or tuples; a list cannot be a key.

For the same reason, searching a dictionary is fast: Python calculates the key's position and jumps straight to it, so the time hardly grows with the size. Searching a list checks the items one by one (linear search), so a longer list takes longer.

### Q7 · 3 marks

What is encapsulation? Give an example.

**Solution**

**Encapsulation** is information hiding: the data (attributes) and the methods that work on that data are bundled together in one unit, the class, and direct access to the data is restricted. The data can be read or changed only through the object's methods, which protects it from wrong or unwanted changes and hides the internal working.

Example: in a BankAccount class the balance is private ($\texttt{self.\_\_balance}$). It cannot be set directly; $\texttt{deposit()}$ adds money, $\texttt{withdraw()}$ subtracts it only if the balance is enough, and $\texttt{get\_balance()}$ only reads it.

### Q8 · 3 marks

What is polymorphism? Explain with an example.

**Solution**

**Polymorphism** means "many forms". Objects of different classes are treated as objects of a common type, and the same method call behaves differently depending on the class of the object. It allows general code that works with many kinds of objects and makes behaviour easy to extend.

Example: Triangle, Rectangle and Circle are all Shapes and each has an $\texttt{area()}$ method. In $\texttt{for s in shapes: print(s.area())}$ the triangle uses $\frac12bh$, the rectangle $l\times w$ and the circle $\pi r^2$, although the instruction is the same.

### Q9 · 3 marks

Differentiate between abstraction and encapsulation.

**Solution**

| Abstraction | Encapsulation |
| --- | --- |
| Shows only the essential features and hides the implementation details. | Bundles data with the methods that use it and restricts direct access to the data. |
| Deals with *what* an object does. | Deals with *how* the data is protected. |
| Achieved by designing simple method interfaces (start(), stop()). | Achieved with private attributes and getter/setter methods. |
| Example: a driver uses accelerate() without knowing how the engine burns fuel. | Example: a balance changed only through deposit() and withdraw(). |

### Q10 · 3 marks

Explain the read(), readline(), write() and close() file methods.

**Solution**

- \texttt{read()} : reads the whole file (from the current position) and returns it as one string.
- \texttt{readline()} : reads one line, including its end-of-line character; \texttt{readlines()} returns all lines as a list.
- \texttt{write(s)} : writes the string s to a file opened in "w" or "a" mode and returns the number of characters written.
- \texttt{close()} : closes the file, making sure all data is saved and the memory is released.

```python
f = open("abc.txt", "r")
first = f.readline()
rest = f.read()
f.close()
```

### Q11 · 3 marks

What is the difference between the write mode "w" and the append mode "a"?

**Solution**

- "w" (write): creates the file if it does not exist; if it exists, its old contents are erased first and the new data is written from the beginning.
- "a" (append): creates the file if it does not exist; if it exists, the old contents are kept and new data is added at the end.

So "w" is used to make a fresh file (for example a new report) and "a" to add records to an existing file (for example a log or attendance file). Opening an important file in "w" mode by mistake destroys its data.

### Q12 · 3 marks

Why is a try-except block used in file handling? Give an example.

**Solution**

File operations can fail for reasons outside the program: the file may not exist, the user may not have permission, or the disk may give a read or write error. Such an error (exception) would end the program abnormally. A **try** block contains the risky file code, and **except** blocks catch particular errors (FileNotFoundError, PermissionError, IOError) and handle them, for example by printing a clear message, so the program continues or ends normally.

```python
try:
    with open("marks.txt") as f:
        print(f.read())
except FileNotFoundError:
    print("marks.txt not found")
```

**Output when the file is missing**
```text
marks.txt not found
```

### Q13 · 3 marks

Define candidate key, foreign key and composite key with examples.

**Solution**

- Candidate key: any attribute or set of attributes that can uniquely identify a record. One candidate key is chosen as the primary key; the others are secondary keys. Example: RollNo and CNIC in a Student table.
- Foreign key: a field in one table that refers to the primary key of another table and links the two. Example: C_ID in the Order table refers to C_ID in the Customer table.
- Composite key: a key made of two or more attributes that together identify a row uniquely. Example: (OrderID, L_ID) in an order table where one order contains several laptops.

### Q14 · 3 marks

Differentiate between relational and NoSQL databases.

**Solution**

| Relational database | NoSQL database |
| --- | --- |
| Stores data in tables of rows and columns. | Stores data as documents, key-value pairs, graphs and so on. |
| Fixed structure (schema) that must be defined first. | Flexible structure; no fixed table layout. |
| Tables are linked by primary and foreign keys; queried with SQL. | Relations are less strict; each product has its own query method. |
| Best for structured data such as banking and school records. Examples: MySQL, SQLite. | Best for huge unstructured or semi-structured data such as social media posts. Examples: MongoDB, Redis. |

### Q15 · 3 marks

Write SQL queries for a table Customer(C_ID, C_Name, C_Address, C_Phone) to: (a) show all customers sorted by name in descending order, (b) change the phone number of customer C3, (c) delete customer C2.

**Solution**

**(a) sorted list**
```sql
SELECT * FROM Customer ORDER BY C_Name DESC;
```

**(b) update one record**
```sql
UPDATE Customer SET C_Phone = '555-0000' WHERE C_ID = 'C3';
```

**(c) delete one record**
```sql
DELETE FROM Customer WHERE C_ID = 'C2';
```

In (b) and (c) the WHERE clause is essential: without it every customer's phone would be changed, or every record deleted. ORDER BY sorts in ascending order unless DESC is written.

### Q16 · 3 marks

Differentiate between a breakpoint and a watchpoint in debugging.

**Solution**

| Breakpoint | Watchpoint (watch) |
| --- | --- |
| Placed on a line of code. | Set on a variable, expression or formula. |
| The program pauses just before that line in debug mode. | Its current value is shown at every pause, and a change or wrong value is flagged. |
| Answers: has the program reached this point, and in what state? | Answers: what is the value of this variable now? |
| Example: a breakpoint on line 12 of the test function. | Example: watching result, which showed 0 when 2 was expected. |

Both are tools of an IDE's debugger and are used together to locate logical errors without adding print statements.

### Q1 · 8 marks

Write a Python program that reads the marks of n students into a list and displays the highest, lowest and average marks, and the number of students who scored above the average. Use functions.

**Solution**

#### Program

**Marks analysis using a list and functions**
```python
def read_marks(n):
    marks = []
    for i in range(1, n + 1):
        marks.append(int(input(f"Marks of student {i}: ")))
    return marks

def report(marks):
    avg = sum(marks) / len(marks)
    above = [m for m in marks if m > avg]
    print("Highest:", max(marks), "| Lowest:", min(marks))
    print("Average:", round(avg, 2))
    print("Students above average:", len(above))

n = int(input("How many students? "))
report(read_marks(n))
```

**Sample run**
```text
How many students? 5
Marks of student 1: 67
Marks of student 2: 82
Marks of student 3: 45
Marks of student 4: 90
Marks of student 5: 71
Highest: 90 | Lowest: 45
Average: 71.0
Students above average: 2
```

#### Explanation

- \texttt{read\_marks(n)} repeats n times, converts each input to int and appends it to the list.
- \texttt{report()} uses the built-in functions \texttt{sum()} , \texttt{len()} , \texttt{max()} and \texttt{min()} .
- The list comprehension \texttt{[m for m in marks if m > avg]} keeps only the marks above the average.
- Check: total =67+82+45+90+71=355 , average =355/5=71.0 ; 82 and 90 are above it, so the count is 2 (71 is not above 71).

### Q2 · 8 marks

Write a Python program that adds two 3 × 3 matrices stored as nested lists and prints the result in matrix form. Also print the sum of the main diagonal of the first matrix.

**Solution**

#### Program

**Matrix addition with nested lists**
```python
A = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 9]]
B = [[9, 8, 7],
     [6, 5, 4],
     [3, 2, 1]]

C = []                                   # result matrix
for r in range(3):
    row = []
    for c in range(3):
        row.append(A[r][c] + B[r][c])    # add elements in the same position
    C.append(row)

print("Sum of the matrices:")
for row in C:
    for value in row:
        print(value, end="\t")
    print()

total = sum(A[i][i] for i in range(3))   # main diagonal: (0,0), (1,1), (2,2)
print("Sum of main diagonal of A:", total)
```

**Output**
```text
Sum of the matrices:
10	10	10
10	10	10
10	10	10
Sum of main diagonal of A: 15
```

#### Explanation

- Two matrices are added element by element: C[r][c]=A[r][c]+B[r][c] . The outer loop selects the row and the inner loop the column.
- Each completed row is appended to C, building a new nested list.
- The printing loop uses \texttt{end='\textbackslash t'} to keep a row on one line and \texttt{print()} to move to the next row.
- The main diagonal elements have equal row and column indexes, so 1+5+9=15 .

**Part of the trace table (every sum is 10)**

| r | c | A[r][c] + B[r][c] |
| --- | --- | --- |
| 0 | 0 | 1 + 9 = 10 |
| 0 | 1 | 2 + 8 = 10 |
| 1 | 2 | 6 + 4 = 10 |
| 2 | 2 | 9 + 1 = 10 |

### Q3 · 8 marks

Write a Python program that copies the contents of one text file into another and counts the lines, words and characters of the file.

**Solution**

#### Program

**Copy a file and count lines, words and characters**
```python
def copy_and_count(source, target):
    lines = words = chars = 0
    with open(source, "r") as src, open(target, "w") as dst:
        for line in src:                  # a file object gives one line at a time
            dst.write(line)
            lines += 1
            words += len(line.split())
            chars += len(line)
    print(f"Copied {source} to {target}")
    print("Lines:", lines, "| Words:", words, "| Characters:", chars)

copy_and_count("poem.txt", "backup.txt")
with open("backup.txt") as f:
    print(f.read(), end="")
```

**Output (poem.txt holds two lines of a poem)**
```text
Copied poem.txt to backup.txt
Lines: 2 | Words: 10 | Characters: 54
Twinkle twinkle little star
How I wonder what you are
```

#### Explanation

- The source is opened in read mode and the target in write mode in one \texttt{with} statement, so both close automatically.
- Looping over a file object gives one line at a time; each line is written unchanged to the target.
- \texttt{split()} breaks a line into words at spaces, so \texttt{len(line.split())} is the number of words.
- \texttt{len(line)} counts characters including the end-of-line character: 28+26=54 .

### Q4 · 8 marks

Explain the four principles of object oriented programming (encapsulation, abstraction, inheritance and polymorphism) with the help of one Python program.

**Solution**

#### The four principles

- Encapsulation: data and methods are bundled in a class and the data is changed only through methods. Here the balance is changed only by \texttt{deposit()} and \texttt{monthly\_update()} .
- Abstraction: the user sees only what is needed; \texttt{describe()} gives a simple summary and the calculation details stay hidden inside the class.
- Inheritance: SavingsAccount and CurrentAccount are derived from Account, so they get the constructor, \texttt{deposit()} and \texttt{describe()} without rewriting them.
- Polymorphism: both child classes have their own \texttt{monthly\_update()} ; the same call adds profit to a savings account but deducts a charge from a current account.

#### Program

**All four OOP principles in one program**
```python
class Account:                                  # parent class
    def __init__(self, holder, balance=0):
        self.holder = holder
        self._balance = balance                 # protected: use the methods below

    def deposit(self, amount):                  # encapsulation: controlled change
        if amount > 0:
            self._balance += amount

    def get_balance(self):
        return self._balance

    def monthly_update(self):                   # common operation
        pass

    def describe(self):                         # abstraction: user sees a simple summary
        return f"{self.holder}: Rs. {self._balance}"

class SavingsAccount(Account):                  # inheritance
    def monthly_update(self):                   # polymorphism: own version
        self._balance += self._balance * 0.01   # 1% profit

class CurrentAccount(Account):
    def monthly_update(self):
        self._balance -= 100                    # service charge

accounts = [SavingsAccount("Hira", 50000), CurrentAccount("Usman", 20000)]
for acc in accounts:
    acc.deposit(1000)
    acc.monthly_update()                        # same call, different behaviour
    print(type(acc).__name__, "->", acc.describe())
```

**Output**
```text
SavingsAccount -> Hira: Rs. 51510.0
CurrentAccount -> Usman: Rs. 20900
```

#### Working

Hira: $50000+1000=51000$, plus 1% profit $=51510$. Usman: $20000+1000=21000$, minus 100 $=20900$. The loop does not check the account type; each object applies its own rule.

### Q5 · 8 marks

What is data normalization? Explain 1NF, 2NF and 3NF with the help of an example.

**Solution**

#### Definition

**Data normalization** is the process of organising a database into smaller, related tables, following rules called normal forms, so that redundancy (repeated data) and dependency problems are removed. It prevents update, insert and delete anomalies and keeps data consistent.

#### Example: unnormalized table

| RollNo | Name | Class | ClassTeacher | Subjects |
| --- | --- | --- | --- | --- |
| 1 | Ali | 12-A | Mr. Khan | Physics, CS |
| 2 | Sana | 12-A | Mr. Khan | Maths, CS |

#### First normal form (1NF)

Every cell must hold one (atomic) value. The Subjects cell holds two values, so each subject gets its own row. The key becomes (RollNo, Subject).

| RollNo | Subject | Name | Class | ClassTeacher |
| --- | --- | --- | --- | --- |
| 1 | Physics | Ali | 12-A | Mr. Khan |
| 1 | CS | Ali | 12-A | Mr. Khan |
| 2 | Maths | Sana | 12-A | Mr. Khan |
| 2 | CS | Sana | 12-A | Mr. Khan |

#### Second normal form (2NF)

Every non-key attribute must depend on the whole key. Name and Class depend only on RollNo (part of the key), a partial dependency. They move to a Student table; the linking table keeps only (RollNo, Subject).

**Student**

| RollNo | Name | Class | ClassTeacher |
| --- | --- | --- | --- |
| 1 | Ali | 12-A | Mr. Khan |
| 2 | Sana | 12-A | Mr. Khan |

**StudentSubject**

| RollNo | Subject |
| --- | --- |
| 1 | Physics |
| 1 | CS |
| 2 | Maths |
| 2 | CS |

#### Third normal form (3NF)

No non-key attribute may depend on another non-key attribute. ClassTeacher depends on Class, not on RollNo (RollNo $\to$ Class $\to$ ClassTeacher is a transitive dependency). A Class table is created.

**Student**

| RollNo | Name | Class |
| --- | --- | --- |
| 1 | Ali | 12-A |
| 2 | Sana | 12-A |

**Class**

| Class | ClassTeacher |
| --- | --- |
| 12-A | Mr. Khan |

Now if the class teacher changes, only one row is updated instead of every student's row.

### Q6 · 8 marks

Write a Python program using the sqlite3 module to create a table Student, insert four records, display the students who scored above 80 in descending order of marks, and delete a record.

**Solution**

#### Program

**Student table in SQLite**
```python
import sqlite3

conn = sqlite3.connect("college.db")
cur = conn.cursor()
cur.execute("DROP TABLE IF EXISTS Student")
cur.execute("CREATE TABLE Student (RollNo INTEGER PRIMARY KEY, Name TEXT NOT NULL, Marks INTEGER)")
cur.executemany("INSERT INTO Student VALUES (?, ?, ?)",
                [(1, "Ali", 72), (2, "Sana", 91), (3, "Bilal", 85), (4, "Maryam", 64)])
conn.commit()

print("Students with marks above 80 (highest first):")
cur.execute("SELECT Name, Marks FROM Student WHERE Marks > 80 ORDER BY Marks DESC")
for name, marks in cur.fetchall():
    print(" ", name, marks)

cur.execute("DELETE FROM Student WHERE RollNo = ?", (4,))
conn.commit()
cur.execute("SELECT COUNT(*) FROM Student")
print("Records left:", cur.fetchone()[0])
conn.close()
```

**Output**
```text
Students with marks above 80 (highest first):
  Sana 91
  Bilal 85
Records left: 3
```

#### Explanation

- \texttt{connect()} opens (or creates) college.db and the cursor executes SQL. The old table is dropped so the program can be run again.
- \texttt{CREATE TABLE} defines RollNo as the primary key and Name as NOT NULL.
- \texttt{executemany()} inserts four records in one call with ? placeholders; \texttt{commit()} saves them.
- \texttt{WHERE Marks > 80 ORDER BY Marks DESC} selects Sana (91) and Bilal (85), highest first.
- \texttt{DELETE ... WHERE RollNo = 4} removes Maryam's record; \texttt{COUNT(*)} confirms 3 records are left.

### Q7 · 8 marks

Write a Python program with functions to count the vowels in a string, reverse a string and check whether a string is a palindrome.

**Solution**

#### Program

**String functions**
```python
def count_vowels(text):
    return sum(1 for ch in text.lower() if ch in "aeiou")

def reverse(text):
    return text[::-1]                    # slice with step -1 reads backwards

def is_palindrome(text):
    cleaned = "".join(ch.lower() for ch in text if ch.isalnum())
    return cleaned == reverse(cleaned)

for word in ["Level", "Python", "Madam, I'm Adam"]:
    print(f"{word!r}: vowels = {count_vowels(word)}, reversed = {reverse(word)!r}, "
          f"palindrome = {is_palindrome(word)}")
```

**Output**
```text
'Level': vowels = 2, reversed = 'leveL', palindrome = True
'Python': vowels = 1, reversed = 'nohtyP', palindrome = False
"Madam, I'm Adam": vowels = 5, reversed = "madA m'I ,madaM", palindrome = True
```

#### Explanation

- \texttt{count\_vowels()} converts the text to lower case and counts the characters that are in "aeiou".
- \texttt{reverse()} uses the slice \texttt{[::-1]} : start to end with step -1 , which reads the string backwards.
- \texttt{is\_palindrome()} first keeps only letters and digits in lower case ( \texttt{isalnum()} ), so spaces, commas and capital letters do not matter, then compares the cleaned string with its reverse.
- "Madam, I'm Adam" becomes "madamimadam", which reads the same both ways, so it is a palindrome.

## FBISE 2026 questions

Questions from the FBISE HSSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### 2026 Annual I, Set B, Q.1 (6) · 1 mark

Which Object-Oriented Programming (OOP) concept allows creating new classes from existing ones to reduce code repetition?

- A. Encapsulation
- **B. Inheritance** ← correct answer
- C. Abstraction
- D. Polymorphism

**Why**

Inheritance creates a derived (child) class from an existing parent class; the child reuses the parent's attributes and methods, so code is not repeated.

### 2026 Annual I, Set B, Q.2 (vi) · 1+1+1 = 3 marks

What is meant by data normalization? State any two forms of normalization.

**Solution**

#### Data normalization (1 mark)

Data normalization is a database design technique that divides data into smaller, related tables linked by keys, so that **redundancy** (duplicate data) is reduced and inconsistencies during insertion, update and deletion are avoided.

#### Two forms (1 + 1 marks)

- First normal form (1NF): every cell holds a single (atomic) value; repeating groups and multi-valued cells are removed.
- Second normal form (2NF): the table is in 1NF and every non-key attribute depends on the whole primary key (no partial dependency).
- (Also: Third normal form (3NF): the table is in 2NF and no non-key attribute depends on another non-key attribute, that is, no transitive dependency.)

### 2026 Annual I, Set B, Q.2 (ix) OR · 1.5+1.5 = 3 marks

How is a file opened and closed in Python?

**Solution**

#### Opening a file (1.5 marks)

A file is opened with the built-in $\texttt{open()}$ function, which takes the file name (with path if needed) and the mode ("r" read, "w" write, "a" append, "rb"/"wb" binary). It returns a file object (file handler) used for all later operations: $\texttt{f = open("marks.txt", "w")}$.

#### Closing a file (1.5 marks)

The file is closed with $\texttt{f.close()}$, which saves all data to the disk and frees the memory used by the file. Alternatively the $\texttt{with}$ statement opens the file and closes it automatically when the block ends, even if an error occurs.

**Opening and closing both ways**
```python
f = open("marks.txt", "w")      # open: returns a file object
f.write("Ali 85\n")
f.close()                       # close: saves data, frees memory

with open("marks.txt", "r") as f:   # opened here ...
    print(f.read(), end="")
# ... and closed automatically here
```

**Output**
```text
Ali 85
```

### 2026 Annual I, Set B, Q.6 · 1+2+2 = 5 marks

What is Functional Programming? Also write down two pros and two cons of Functional Programming.

**Solution**

#### Functional programming (1 mark)

**Functional programming** is a programming paradigm in which the program is divided into functions according to their functionality. The solution is broken into segments and each segment is handled by a function. The programmer focuses on *what* is to be computed rather than *how*, and functions return results without changing data outside themselves (no change of state, no side effects). Python supports this style with functions, $\texttt{map()}$, $\texttt{filter()}$ and lambda.

```python
def square(n):
    return n * n

print(list(map(square, [1, 2, 3, 4])))
```

**Output**
```text
[1, 4, 9, 16]
```

#### Two pros (2 marks)

- Simpler, concise code that is easy to debug: each function does one job, so its logic is easy to follow and an error is traced to one function; a change affects only that function.
- Easy to test and suited to parallel work: a function's result depends only on its inputs, so it is tested on its own; because state is not shared and changed, functions can run in parallel (concurrently).

#### Two cons (2 marks)

- Not easy for beginners: thinking in functions without changing variables needs practice, and complex algorithms may need higher-order functions that are hard to express.
- Overhead and lower performance: creating new data instead of changing existing data costs extra memory and time, especially with large data structures, so it may be less efficient in performance-critical programs.

### 2026 Annual I, Set D, Q.1 (5) · 1 mark

Which of the following are key concepts of Object-Oriented Programming (OOP)?

- A. Segmentation of code into functions
- **B. Encapsulation, Abstraction, Inheritance** ← correct answer
- C. Emphasis on program flow only
- D. Writing code without using objects

**Why**

Encapsulation, abstraction and inheritance (with polymorphism) are the pillars of OOP. Dividing code into functions is the functional/procedural idea, and OOP is built on objects.

### 2026 Annual I, Set D, Q.2 (vi) · 2+1 = 3 marks

Write down the concept of primary key. Give an example.

**Solution**

#### Concept (2 marks)

A **primary key** is a field, or a minimal set of fields, whose value uniquely identifies each record in a table. Its value can never be repeated and can never be empty (NULL), and each table has only one primary key. It is chosen from the candidate keys, and other tables link to the record through it as a foreign key. It prevents duplicate records and makes searching fast.

#### Example (1 mark)

In the Customer table, $\texttt{C\_ID}$ is the primary key: C1, C2 and C3 each identify exactly one customer, although two customers may have the same name.

| C_ID (primary key) | C_Name | C_Phone |
| --- | --- | --- |
| C1 | Qamar | 123-4567 |
| C2 | Mahtab | 987-6543 |
| C3 | Chaand | 543-2109 |

```sql
CREATE TABLE Customer (C_ID TEXT PRIMARY KEY, C_Name TEXT, C_Phone TEXT);
```

### 2026 Annual I, Set D, Q.2 (ix) OR · 1x3 = 3 marks

Write down three drawbacks of functional programming.

**Solution**

1. Not easy for beginners: it needs practice to solve problems only with functions and without changing variables.
2. Overhead with large data: because data is not changed in place, new copies are created, which uses extra memory and time when handling large data structures; it may be less efficient in performance-critical tasks.
3. Complex algorithms are harder to express: they often need higher-order functions (functions that take or return functions), and sharing data between functions needs careful handling and synchronisation.

### 2026 Annual I, Set D, Q.2 (xi) OR · 1x3 = 3 marks

What is the difference between text and binary files? Any three points.

**Solution**

| Text file | Binary file |
| --- | --- |
| Stores data as readable characters (ASCII/Unicode). | Stores data as raw bytes (0s and 1s), the same form as in memory. |
| Each line ends with an end-of-line marker ($\texttt{\textbackslash n}$); characters may be translated when read or written. | No end-of-line marker and no translation; bytes are stored exactly. |
| Can be read and edited by a person in any text editor. | Cannot be read by a person; needs the program that created it. |
| Usually larger for numbers (12345 needs 5 characters). | Usually smaller and faster to read and write (an int takes 4 bytes). |
| Examples: .txt, .csv, .py | Examples: .jpg, .png, .mp3, .mp4, .exe |

Any three rows earn the three marks. In Python a text file is opened with "r"/"w" and a binary file with "rb"/"wb".

### 2026 Annual I, Set D, Q.6 · 1+2+2 = 5 marks

What is Object-Oriented Programming (OOP)? Also write down two pros and two cons of OOP.

**Solution**

#### Object-oriented programming (1 mark)

**OOP** is a programming paradigm based on objects. A **class** is a template that defines attributes (data) and methods (functions); an **object** is an instance of a class that models a real-world thing such as a car or a bank account. The emphasis in problem solving is on objects rather than logic, and OOP uses encapsulation, abstraction, inheritance and polymorphism.

```python
class Car:
    def __init__(self, color):
        self.color = color
    def start(self):
        return self.color + " car started"

c = Car("Red")
print(c.start())
```

**Output**
```text
Red car started
```

#### Two pros (2 marks)

- Reusability and simpler complex systems: a big system is broken into smaller reusable classes, and inheritance lets new classes reuse existing code.
- Security and maintainability: encapsulation hides implementation details and protects data from direct access, so code is safer and easier to maintain; objects also represent real-world things naturally.

#### Two cons (2 marks)

- Complex design: if not planned carefully, class hierarchies become complex, and inheritance can make the design rigid and less flexible.
- Harder to understand and not always efficient: encapsulation and polymorphism can make code harder to follow and debug, and OOP may not suit computationally intensive tasks.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.1 (3), old syllabus · 1 mark

What will be displayed after executing the following code?

```cpp
int a = 5, b = 10, c;
c = a++ * --b;
cout << c;
```

- **A. 45** ← correct answer
- B. 50
- C. 54
- D. 60

**Why**

$\texttt{a++}$ is post-increment: the old value 5 is used, then a becomes 6. $\texttt{--b}$ is pre-decrement: b becomes 9 before it is used. So $c=5\times9=45$.

```cpp
#include <iostream>
using namespace std;
int main() {
    int a = 5, b = 10, c;
    c = a++ * --b;
    cout << c << endl;
    cout << "a = " << a << ", b = " << b << endl;
    return 0;
}
```

**Output**
```text
45
a = 6, b = 9
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.1 (5), old syllabus · 1 mark

If a = 12; b = a++; what will be the value stored in b?

- A. 13
- B. 0
- **C. 12** ← correct answer
- D. 11

**Why**

Post-increment assigns the old value first (b = 12) and then increases a to 13.

```cpp
#include <iostream>
using namespace std;
int main() {
    int a = 12, b;
    b = a++;
    cout << "b = " << b << ", a = " << a << endl;
    cout << "sizeof(float) = " << sizeof(float) << endl;
    return 0;
}
```

**Output**
```text
b = 12, a = 13
sizeof(float) = 4
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.1 (6), old syllabus · 1 mark

In C++, how many bytes are reserved for a variable of datatype 'float'?

- A. 2
- **B. 4** ← correct answer
- C. 6
- D. 8

**Why**

A float is a single-precision real number stored in 4 bytes (32 bits); a double takes 8 bytes. The program in the previous question prints sizeof(float) = 4.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.1 (7), old syllabus · 1 mark

If x = 5, which one of the following accesses the seventh element stored in an array A?

- A. A[x++]
- B. A[x]
- C. A[7]
- **D. A[++x]** ← correct answer

**Why**

Array indexes start at 0, so the seventh element is A[6]. $\texttt{++x}$ increases x to 6 before it is used, giving A[6]. $\texttt{A[x++]}$ and $\texttt{A[x]}$ use A[5] (sixth element) and A[7] is the eighth element.

```cpp
#include <iostream>
using namespace std;
int main() {
    int A[10] = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};
    int x = 5;
    cout << A[++x] << endl;      // x becomes 6 first: A[6] is the 7th element
    return 0;
}
```

**Output**
```text
70
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.1 (8), old syllabus · 1 mark

How many parameters can be passed to a function at a time?

- A. One parameter
- B. Two parameters
- C. Three parameters
- **D. Any number of parameters** ← correct answer

**Why**

A function may be defined with no parameters or with as many parameters as it needs; there is no fixed limit of one, two or three.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.1 (9), old syllabus · 1 mark

The dereference operator is denoted by:

- **A. *** ← correct answer
- B. &
- C. **
- D. &&

**Why**

$\texttt{*p}$ gives the value stored at the address held in pointer p. $\texttt{\&}$ is the address-of (reference) operator and $\texttt{\&\&}$ is logical AND.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.1 (10), old syllabus · 1 mark

Which one of the following is an arithmetic operator?

- A. &&
- B. <=
- **C. %** ← correct answer
- D. ++

**Why**

% (modulus) gives the remainder of a division and is one of the arithmetic operators + - * / %. && is logical, <= is relational and ++ is the increment (unary) operator.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.1 (11), old syllabus · 1 mark

Which one of the following is the default access specifier of C++ class?

- A. Protected
- B. Public
- **C. Private** ← correct answer
- D. Default

**Why**

Members of a C++ class are private unless a specifier is written, which supports encapsulation. (In a struct the default is public.)

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.1 (12), old syllabus · 1 mark

In C++, Ofstream is classified as a(n):

- A. Command
- **B. Class** ← correct answer
- C. Object
- D. Method

**Why**

ofstream is a class of the fstream library for writing to files; we create an object of it, for example $\texttt{ofstream fout("data.txt");}$.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.1 (13), old syllabus · 1 mark

When writing one character at a time to a file the following function is used:

- A. get()
- B. fputs()
- C. fgets()
- **D. put()** ← correct answer

**Why**

$\texttt{put()}$ writes a single character to an output stream (file). get() reads one character; fputs() and fgets() handle whole strings in C.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (i) OR, old syllabus · 1x3 = 3 marks

Write down the purpose of the following escape sequences: I. $\texttt{\textbackslash a}$ II. $\texttt{\textbackslash b}$ III. $\texttt{\textbackslash n}$

**Solution**

1. \texttt{\textbackslash a} (alert): produces a beep (bell) sound from the computer.
2. \texttt{\textbackslash b} (backspace): moves the cursor one position back, so the next character overwrites the previous one.
3. \texttt{\textbackslash n} (new line): moves the cursor to the beginning of the next line.

```cpp
#include <iostream>
using namespace std;
int main() {
    cout << "Line 1\nLine 2" << endl;     // \n: new line
    cout << "ABC\bD" << endl;             // \b: backspace, D overwrites C on screen
    cout << "\a" << "Beep!" << endl;      // \a: alert (bell sound)
    return 0;
}
```

**Output (the bell is not visible; <BS> marks the backspace character sent to the screen, where D appears over C)**
```text
Line 1
Line 2
ABC<BS>D
Beep!
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (ii), old syllabus · 1+1+1 = 3 marks

Write down the reasons of the following invalid variable names: I. 2a II. S$ III. Int

**Solution**

1. 2a: a variable name cannot start with a digit; it must start with a letter or an underscore.
2. S$: special characters such as $ are not allowed; only letters, digits and the underscore may be used.
3. Int: it looks like the reserved keyword int (data type), and keywords cannot be used as variable names.

> **Note**
> C++ is case-sensitive, so strictly Int (capital I) is not the keyword int and a compiler accepts it. The examiner's expected reason is that int is a reserved word; mention both points.
>

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (ii) OR, old syllabus · 1+2 = 3 marks

Write down the purpose and syntax of break statement.

**Solution**

#### Purpose (1 mark)

The **break** statement immediately ends the loop (for, while, do-while) or switch statement in which it appears; control passes to the first statement after that loop or switch. It is used to leave a loop early when a condition is met, such as when a searched item is found.

#### Syntax and example (2 marks)

```cpp
break;
```

```cpp
#include <iostream>
using namespace std;
int main() {
    for (int i = 1; i <= 10; i++) {
        if (i == 5)
            break;              // leave the loop when i is 5
        cout << i << " ";
    }
    cout << endl << "Loop ended";
    return 0;
}
```

**Output**
```text
1 2 3 4
Loop ended
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (iii), old syllabus · 1x3 = 3 marks

Write down any three differences between text and binary files.

**Solution**

| Text file | Binary file |
| --- | --- |
| Stores data as readable characters (ASCII/Unicode). | Stores data as raw bytes (0s and 1s), the same form as in memory. |
| Each line ends with an end-of-line marker ($\texttt{\textbackslash n}$); characters may be translated when read or written. | No end-of-line marker and no translation; bytes are stored exactly. |
| Can be read and edited by a person in any text editor. | Cannot be read by a person; needs the program that created it. |
| Usually larger for numbers (12345 needs 5 characters). | Usually smaller and faster to read and write (an int takes 4 bytes). |
| Examples: .txt, .csv, .py | Examples: .jpg, .png, .mp3, .mp4, .exe |

Any three rows give the three marks.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (iii) OR, old syllabus · 1x3 = 3 marks

How is Constructor different from Destructor? List down any three differences.

**Solution**

| Constructor | Destructor |
| --- | --- |
| Called automatically when an object is created. | Called automatically when an object is destroyed (goes out of scope). |
| Same name as the class: $\texttt{Demo()}$. | Same name with a tilde: $\texttt{\textasciitilde Demo()}$. |
| Initialises data members; can take parameters and can be overloaded. | Releases resources; takes no parameters and cannot be overloaded (one per class). |

```cpp
#include <iostream>
using namespace std;
class Demo {
public:
    Demo()  { cout << "Constructor called" << endl; }
    ~Demo() { cout << "Destructor called" << endl; }
};
int main() {
    {
        Demo d;                 // object created: constructor runs
        cout << "Inside block" << endl;
    }                           // object goes out of scope: destructor runs
    cout << "After block" << endl;
    return 0;
}
```

**Output**
```text
Constructor called
Inside block
Destructor called
After block
```

In Python the constructor is $\texttt{\_\_init\_\_()}$ and the destructor is $\texttt{\_\_del\_\_()}$.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (iv) OR, old syllabus · 3 marks

If p is the pointer variable, what will be the difference between the following statements?

```cpp
cout<<p;
cout<<*p;
```

**Solution**

- \texttt{cout<<p;} prints the value of the pointer itself , which is a memory address (for example 0x7ffd5c2a), the address of the variable it points to.
- \texttt{cout<<*p;} uses the dereference operator * and prints the value stored at that address , that is, the value of the variable p points to.

```cpp
#include <iostream>
using namespace std;
int main() {
    int n = 25;
    int *p = &n;          // p stores the address of n
    cout << (p == &n) << endl;   // cout << p would print this address, e.g. 0x7ffd...
    cout << *p << endl;          // value stored at that address
    return 0;
}
```

**Output**
```text
1
25
```

Here the first line confirms that p holds the address of n (1 means true; printing p itself shows a different address on every run), and $\texttt{*p}$ gives 25, the value of n.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (v), old syllabus · 3 marks

Write a program to initialize two-dimensional arrays of two different data types.

**Solution**

A two-dimensional array stores values in rows and columns and is initialised with nested braces, one inner pair per row. Below, an int array holds marks of 2 students in 3 subjects and a float array holds temperatures.

```cpp
#include <iostream>
using namespace std;
int main() {
    int marks[2][3] = {{85, 90, 78}, {70, 88, 92}};          // integer 2D array
    float temp[2][2] = {{30.5, 31.2}, {28.4, 29.9}};         // float 2D array

    cout << "Marks:" << endl;
    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 3; c++)
            cout << marks[r][c] << " ";
        cout << endl;
    }
    cout << "Temperatures:" << endl;
    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 2; c++)
            cout << temp[r][c] << " ";
        cout << endl;
    }
    return 0;
}
```

**Output**
```text
Marks:
85 90 78
70 88 92
Temperatures:
30.5 31.2
28.4 29.9
```

The nested for loops visit each row (outer loop) and each column (inner loop), just like a nested list in Python.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (v) OR, old syllabus · 1x3 = 3 marks

Write down the output of the following statements: I. A = (x > 0) && (y < 10) where x = 5, y = 15 II. S = 13 + 21 % 4 III. n *= 2; where n = 10

**Solution**

1. I. x>0 is true (1) but y<10 is false (0); true && false is false, so A = 0 .
2. II. % has higher precedence than +, so 21\,\%\,4=1 and S = 13 + 1 = 14 .
3. III. \texttt{n *= 2} means n=n\times2=10\times2 , so n = 20 .

```cpp
#include <iostream>
using namespace std;
int main() {
    int x = 5, y = 15, n = 10;
    int A = (x > 0) && (y < 10);
    int S = 13 + 21 % 4;
    n *= 2;
    cout << "A = " << A << endl << "S = " << S << endl << "n = " << n << endl;
    return 0;
}
```

**Output**
```text
A = 0
S = 14
n = 20
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (vi), old syllabus · 1+2 = 3 marks

Write down the purpose and syntax of if else statement.

**Solution**

#### Purpose (1 mark)

The **if-else** statement selects one of two blocks of code. If the condition is true, the if block runs; otherwise the else block runs. It is used for two-way decisions such as pass/fail or even/odd.

#### Syntax with example (2 marks)

```cpp
if (condition)
{
    // statements when condition is true
}
else
{
    // statements when condition is false
}
```

```cpp
#include <iostream>
using namespace std;
int main() {
    int marks = 72;
    if (marks >= 40)
        cout << "Pass";
    else
        cout << "Fail";
    return 0;
}
```

**Output**
```text
Pass
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (vi) OR, old syllabus · 3 marks

What is the relationship between a class and an object? Discuss briefly.

**Solution**

A **class** is a template or blueprint that defines the attributes (data members) and methods (member functions) of a type of thing. An **object** is an instance of a class: a real entity created from that template, with its own values of the attributes. The class is only a design and uses no memory for data; memory is allocated when objects are created. One class can create many objects, all with the same structure and functions but different data, just as many houses can be built from one map.

```cpp
#include <iostream>
using namespace std;
class Box {                         // class: the design
public:
    int length;
};
int main() {
    Box b1, b2;                     // objects: real boxes made from the design
    b1.length = 10;
    b2.length = 25;
    cout << b1.length << " " << b2.length << endl;
    return 0;
}
```

**Output**
```text
10 25
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (vii), old syllabus · 1+2 = 3 marks

Why is it important to write comments in a program? Also differentiate its two types.

**Solution**

#### Importance

Comments are notes in the source code that the compiler ignores. They explain what the code does and why, so the program is easier to read, understand, debug and modify later, by the same programmer or by others. They can also switch off a line temporarily during debugging.

#### Two types

| Single-line comment | Multi-line comment |
| --- | --- |
| Starts with // and ends at the end of that line. | Starts with /* and ends with */; may cover several lines. |
| Used for short notes beside a statement. | Used for longer descriptions, such as the purpose of a program or function. |
| $\texttt{x = x + 1; // increase x}$ | $\texttt{/* This program finds the average of marks */}$ |

In Python a single-line comment starts with #.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (vii) OR, old syllabus · 2+1 = 3 marks

Discuss the concept of inheritance with one daily life example.

**Solution**

#### Concept (2 marks)

**Inheritance** is an OOP feature in which a new class (derived or child class) is created from an existing class (base or parent class). The derived class automatically gets the data members and functions of the base class and can add its own. It gives code reusability, reduces repetition and builds a hierarchy of classes (an "is-a" relationship).

#### Daily life example (1 mark)

A car *is a* vehicle. The Vehicle class has wheels and start(); the Car class inherits them and adds its own member, seats. Similarly, a child inherits features from its parents.

```cpp
#include <iostream>
using namespace std;
class Vehicle {                     // base class
public:
    int wheels;
    void start() { cout << "Vehicle started" << endl; }
};
class Car : public Vehicle {        // derived class
public:
    int seats;
};
int main() {
    Car c;
    c.wheels = 4;                   // inherited member
    c.seats = 5;
    c.start();                      // inherited function
    cout << c.wheels << " wheels, " << c.seats << " seats" << endl;
    return 0;
}
```

**Output**
```text
Vehicle started
4 wheels, 5 seats
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (viii), old syllabus · 3 marks

Write down the output of the following program segment:

```cpp
char c = 'A';
do
{
    cout << c << "\t";
    c = c + 2;
}
while (c <= 'K');
```

**Solution**

c starts at 'A'. Each pass prints c followed by a tab and adds 2 to its ASCII code, so the letters are A, C, E, G, I, K. After K, c becomes 'M', which is greater than 'K', so the loop stops.

```cpp
#include <iostream>
using namespace std;
int main() {
    char c = 'A';
    do
    {
        cout << c << "\t";
        c = c + 2;
    } while (c <= 'K');
    return 0;
}
```

**Output**
```text
A	C	E	G	I	K
```

**Trace table**

| Pass | c printed | c after c + 2 | c <= 'K'? |
| --- | --- | --- | --- |
| 1 | A (65) | C (67) | yes |
| 2 | C | E | yes |
| 3 | E | G | yes |
| 4 | G | I | yes |
| 5 | I | K (75) | yes |
| 6 | K | M (77) | no: stop |

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (viii) OR, old syllabus · 3 marks

Write down the output of the following program segment:

```cpp
int x = 5;
do {
    cout << x << " ";
    x++;
} while (x < 8);
```

**Solution**

The do-while loop runs its body first and tests the condition afterwards. x = 5 is printed and becomes 6; 6 < 8, so 6 is printed and x becomes 7; 7 < 8, so 7 is printed and x becomes 8; now 8 < 8 is false and the loop stops. Output: 5 6 7

```cpp
#include <iostream>
using namespace std;
int main() {
    int x = 5;
    do {
        cout << x << " ";
        x++;
    } while (x < 8);
    return 0;
}
```

**Output**
```text
5 6 7
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (ix), old syllabus · 3 marks

Rewrite the following statement using if-else statement:

```cpp
cout<<(((num%2)==0)?"Even\n":"Odd\n");
```

**Solution**

The conditional (ternary) operator $\texttt{condition ? a : b}$ gives a if the condition is true and b otherwise. The same decision with if-else:

```cpp
if ((num % 2) == 0)
    cout << "Even\n";
else
    cout << "Odd\n";
```

Tested with num = 7:

```cpp
#include <iostream>
using namespace std;
int main() {
    int num = 7;
    if ((num % 2) == 0)
        cout << "Even\n";
    else
        cout << "Odd\n";
    return 0;
}
```

**Output**
```text
Odd
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (ix) OR, old syllabus · 2+1 = 3 marks

What is the difference between constant and variable? Give one example.

**Solution**

| Constant | Variable |
| --- | --- |
| A named value that cannot change while the program runs. | A named memory location whose value can change during execution. |
| Declared with const and must be given a value at declaration. | May be given a value at declaration or later, and changed any number of times. |
| $\texttt{const float PI = 3.14159;}$ | $\texttt{int radius = 2; radius = 3;}$ |

```cpp
#include <iostream>
using namespace std;
int main() {
    const float PI = 3.14159;    // constant: cannot be changed
    int radius = 2;              // variable: can be changed
    radius = 3;
    cout << PI * radius * radius << endl;
    return 0;
}
```

**Output**
```text
28.2743
```

Trying $\texttt{PI = 3;}$ gives a compile-time error.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (x), old syllabus · 2+1 = 3 marks

What is the purpose of sizeof() function? Illustrate with example.

**Solution**

#### Purpose (2 marks)

$\texttt{sizeof()}$ is an operator (used like a function) that returns the number of bytes a data type, variable or array occupies in memory. It helps write portable programs, because sizes may differ between computers, and it is used to find the number of elements of an array: $\texttt{sizeof(arr) / sizeof(arr[0])}$.

#### Example (1 mark)

```cpp
#include <iostream>
using namespace std;
int main() {
    int marks[10];
    cout << sizeof(int) << " " << sizeof(char) << " " << sizeof(double) << endl;
    cout << sizeof(marks) << endl;       // 10 elements x 4 bytes
    return 0;
}
```

**Output**
```text
4 1 8
40
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (x) OR, old syllabus · 2+1 = 3 marks

What is reference operator? Give an example.

**Solution**

The **reference (address-of) operator &** gives the memory address of a variable, as in $\texttt{int *p = \&n;}$. The same symbol is used in a declaration to create a **reference variable**, another name (alias) for an existing variable; a change through the reference changes the original. References are used to pass arguments by reference so a function can change them.

```cpp
#include <iostream>
using namespace std;
void addBonus(int &m) {       // m is a reference (another name) for the argument
    m = m + 5;
}
int main() {
    int marks = 70;
    int &r = marks;           // r refers to marks
    r = 80;                   // changes marks
    addBonus(marks);
    cout << marks << endl;
    return 0;
}
```

**Output**
```text
85
```

r = 80 changes marks to 80, and addBonus() adds 5 through its reference parameter, giving 85.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (xi), old syllabus · 1x3 = 3 marks

Compare local and static variables in terms of scope, lifetime, and storage duration.

**Solution**

| Point | Local variable | Static (local) variable |
| --- | --- | --- |
| Scope | Only inside the function or block where it is declared. | Also only inside its function or block. |
| Lifetime | Created when the function is called and destroyed when it returns; the value is lost. | Created once and exists until the program ends; keeps its value between calls. |
| Storage duration / initialisation | Automatic storage (stack); has garbage value unless initialised; initialised on every call. | Static storage; initialised only once (to 0 by default). |

```cpp
#include <iostream>
using namespace std;
void counter() {
    int local = 0;           // created again on every call
    static int total = 0;    // created once, keeps its value between calls
    local++;
    total++;
    cout << "local = " << local << ", static = " << total << endl;
}
int main() {
    counter();
    counter();
    counter();
    return 0;
}
```

**Output**
```text
local = 1, static = 1
local = 1, static = 2
local = 1, static = 3
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (xi) OR, old syllabus · 1x3 = 3 marks

Write down any three differences between actual and formal parameters.

**Solution**

| Actual parameters (arguments) | Formal parameters |
| --- | --- |
| Written in the function call. | Written in the function header (definition). |
| Can be constants, variables or expressions: sum(x, y), sum(4, 6). | Must be variables with data types: int a, int b. |
| Belong to the calling function. | Local to the called function; created when it is called and receive copies (or references) of the actual values. |

```cpp
#include <iostream>
using namespace std;
int sum(int a, int b) {          // a and b: formal parameters
    return a + b;
}
int main() {
    int x = 4, y = 6;
    cout << sum(x, y) << endl;   // x and y: actual parameters (arguments)
    return 0;
}
```

**Output**
```text
10
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (xii), old syllabus · 3 marks

Rewrite the program segment after removing errors:

```cpp
int a (10), i;
cout>>"enter ten numbers";
for(i=0; i<10; i--)
cin << a(i);
```

**Solution**

- \texttt{int a (10)} declares one integer initialised to 10, not an array: use square brackets \texttt{int a[10]} .
- cout uses the insertion operator <<, not >>.
- \texttt{i--} makes i go 0, -1 , -2 , ... so the loop never ends: use \texttt{i++} .
- cin uses the extraction operator >>, and array elements are written with square brackets: \texttt{cin >> a[i];} .

**Corrected segment**
```cpp
int a[10], i;
cout << "enter ten numbers";
for (i = 0; i < 10; i++)
    cin >> a[i];
```

**Tested as a complete program**
```cpp
#include <iostream>
using namespace std;
int main() {
    int a[10], i;
    cout << "enter ten numbers";
    for (i = 0; i < 10; i++)
        cin >> a[i];
    cout << endl << "First: " << a[0] << ", last: " << a[9] << endl;
    return 0;
}
```

**Output with input 1 2 3 4 5 6 7 8 9 10**
```text
enter ten numbers
First: 1, last: 10
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (xiii) OR, old syllabus · 2+1 = 3 marks

Differentiate between string and array with one example of each.

**Solution**

| Array | String |
| --- | --- |
| A collection of elements of the same data type (int, float, char and so on) in consecutive memory. | A sequence of characters used to store text. |
| Has no end marker; its size is fixed when declared. | A C-string is a char array that ends with the null character $\texttt{'\textbackslash 0'}$; the string class manages its own length. |
| Processed element by element with a loop. | Has ready-made operations: length(), joining with +, comparison. |
| $\texttt{int marks[3] = \{80, 75, 90\};}$ | $\texttt{string name = "Ayesha";}$ |

```cpp
#include <iostream>
#include <string>
using namespace std;
int main() {
    int marks[3] = {80, 75, 90};     // array: many values of one type
    string name = "Ayesha";          // string: sequence of characters
    char city[] = "Lahore";          // C-string: char array ending in '\0'
    cout << marks[1] << " " << name.length() << " " << sizeof(city) << endl;
    return 0;
}
```

**Output**
```text
75 6 7
```

sizeof(city) is 7: six letters of Lahore plus the null character.

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (xiv), old syllabus · 3 marks

Define a class Student that contains public data members including function get().

**Solution**

The class has public data members rollNo, name and marks, and the public member function get() that inputs them; show() displays them. Because the members are public, they can also be used directly from main().

```cpp
#include <iostream>
#include <string>
using namespace std;

class Student {
public:                         // public data members
    int rollNo;
    string name;
    float marks;

    void get() {                // member function to input the data
        cin >> rollNo >> name >> marks;
    }
    void show() {
        cout << rollNo << " " << name << " " << marks << endl;
    }
};

int main() {
    Student s;                  // object of class Student
    s.get();
    s.show();
    return 0;
}
```

**Output with input: 12 Hina 88.5**
```text
12 Hina 88.5
```

### 2026 Annual I, Old syllabus (Curriculum 2009), Q.2 (xiv) OR, old syllabus · 1x3 = 3 marks

Write down any three advantages of using function overloading.

**Solution**

**Function overloading** means defining several functions with the same name but different parameter lists (number or types). It is a form of polymorphism.

1. Readability: one meaningful name (area) is used for similar tasks instead of many names (areaSquare, areaRectangle).
2. Flexibility: the same function can be called with different types or numbers of arguments; the compiler picks the right version automatically.
3. Less effort and easier maintenance: the programmer remembers fewer names and related code stays together, which makes the program easier to extend.

```cpp
#include <iostream>
using namespace std;
int area(int side) { return side * side; }                   // square
int area(int l, int w) { return l * w; }                     // rectangle
double area(double r) { return 3.14 * r * r; }               // circle
int main() {
    cout << area(4) << " " << area(5, 3) << " " << area(2.0) << endl;
    return 0;
}
```

**Output**
```text
16 15 12.56
```

## Exam focus

1. What is functional programming? Two pros and two cons (and its drawbacks). (long) Asked in 2026 Set B Section C (5 marks) and Set D Q.2 OR; learn Table 3.1. Go to answer
2. What is OOP? Two pros and two cons; four pillars with examples. (long) 2026 Set D Section C (5 marks) and MCQs on inheritance and OOP concepts in both sets. Go to answer
3. Data normalization and 1NF, 2NF, 3NF with an example. (short) 2026 Set B Q.2 (vi); book SRQ 9; a natural long question. Go to answer
4. Primary, candidate, foreign and composite keys. (short) 2026 Set D Q.2 (vi) and book exercise MCQs 8 and 10. Go to answer
5. Text versus binary files; opening and closing a file; file modes. (short) 2026 Set D Q.2 (xi) OR, Set B Q.2 (ix) OR, old syllabus Q.2 (iii); book SRQs 5 and 6. Go to answer
6. File programs: write then read data.txt, append a line, count letters, copy a file. (long) Book ERQs 5, 6, 9 and 13; the most likely write-a-program questions. Go to answer
7. List, tuple, set and dictionary operations and outputs (insert, append, remove, pop, del, KeyError). (short) Book exercise MCQs 16 and 17 and SRQs 11 and 12 test predicting output. Go to answer
8. Nested lists: matrix printing, transpose, symmetric matrix. (long) Book ERQ 8 and Activities 3 and 4; trace tables earn marks. Go to answer
9. Python sqlite3 program: insert, update, retrieve; SQL commands. (long) Book ERQ 10 and the whole of Section 3.2.10. Go to answer
10. Unit testing with assert and unittest; breakpoints and watchpoints. (long) Book ERQ 11, SRQ 10 and the Fig. 3.34 question on which test fails. Go to answer
11. Class programs such as Rectangle with area and perimeter. (long) Book ERQ 2; old-syllabus paper also asked for a Student class. Go to answer



---

# Computer Science, Class 12 — Data and analysis

*Class 12 Computer Science, unit 4, book pages 101–125*


Part of **[Computer Science, Class 12](https://fbisefold.vercel.app/cs-12)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/cs-12/unit-4-data-and-analysis>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

This unit is about turning data into decisions. It starts with the types of data and how machine learning models learn from data: building a model, splitting data for training and testing, avoiding overfitting and underfitting, and measuring performance with accuracy, precision, recall and F1 score. It then shows how to present data clearly with charts, stories and dashboards, how to summarise it with descriptive statistics, and how to check a claim with hypothesis testing using null and alternative hypotheses, p-values and significance levels.

### Learning outcomes (12)

- Differentiate between machine learning models and rule-based algorithms, with their advantages and limitations.
- Describe the process of model building in machine learning: data collection, preprocessing, feature engineering, training, evaluation and deployment.
- Explain feature engineering, test-train split, training and test data, overfitting and underfitting.
- Differentiate between supervised, unsupervised and reinforcement learning.
- Assess a model using accuracy, precision, recall and F1 score.
- Explain how models learn from data and choose algorithms for structured and unstructured data.
- Differentiate between predictive and causal models and describe applications of machine learning.
- Use data visualization tools, including Python, to present data, and create a simple dashboard.
- Read, critique and create data stories judged by clarity, accuracy, relevance, insight and persuasion.
- Formulate questions, identify relevant data and evaluate data quality.
- Use descriptive statistics (mean, median, mode, range, variance, standard deviation) to summarise data.
- Formulate null and alternative hypotheses and explain p-values, significance testing and the steps of hypothesis testing.

## Intro Introduction: learning from data

You already know that a computer program follows instructions written by a programmer. **Machine learning (ML)** is a different idea: the computer learns from existing data to make new decisions. Nobody writes every rule. Instead, the computer is trained on examples and finds the pattern itself.

The book describes the process like this. Algorithms are designed with the help of raw data, and the data is turned into useful **models**. The models are tested (assessed) on their performance in different situations. During these assessments they learn patterns and improve. Once a model reaches a certain level of accuracy, it can **predict future values** from past data patterns. By studying the results of such models we can also understand **cause-and-effect relationships** in data. In this way data and computers let us look at likely future results based on existing data.

### Example: email spam filter

A spam filter learns from the labels of past emails (spam or not spam). When we mark an email in our inbox as spam, the model learns the keywords used in that email. The next time an email arrives with similar words, the filter automatically sends it to the spam folder. Emails that do not look like spam go to the inbox.


![Flow diagram: incoming emails go into a spam filter which sends them either to the spam folder or to the inbox](images/unit-4-data-and-analysis-fig01.svg)

*Fig. 4.1 redrawn: the spam filter sorts incoming mail using what it learned from emails marked as spam.*


> **Intuition**
> Think of how you learn to recognise a mango. Nobody gives you a written rule. You see many mangoes and slowly learn their colour, shape and smell. A machine learning model learns in the same way: many labelled examples, then it recognises new ones.
>

> **In the exam**
> MCQ favourite: the spam filter
>
> learns from past emails to identify spam
>
> . It does not delete all emails or mark everything as spam.
>

## 4.1 Data types · Often examined

**Data** is a collection of raw facts and figures collected from different sources. In data science and machine learning, data is grouped into types. The type of data decides how we store it, which chart shows it best and which algorithm can learn from it.

**Table 4.1: Data types used in data science and machine learning**

| Data type | Description | Examples |
| --- | --- | --- |
| Numerical | Quantitative data used to represent numerical values (numbers you can measure or count). | Marks, salary, age |
| Categorical | Data that has discrete values (categories or labels). It is divided into nominal data and ordinal data. | Nominal: male, female, colour. Ordinal: rank, high, low, small, large |
| Boolean | Has only two possible values, 0 or 1. | True/False, Yes/No |
| Text data | Contains a sequence of characters. | Description, review, feedback |
| Time series | Collected over a long period of time, one value after another in time order. | Stock price, weather data |
| Image | Represented as pixel values in the image. | X-ray, ultrasound, photographs |
| Audio | In the form of sound waves. | Speech, music |
| Structured | Organised in the form of rows and columns (tables). | Spreadsheet, database |
| Semi-structured | Organised in some specific format, but there is no fixed pattern (schema). | XML, JSON files |
| Unstructured | Has no predefined structure. | Videos, emails, web pages |

### Nominal and ordinal data

- **Nominal data** — Categories that have names only and no natural order, for example gender (male, female) or colour (red, green, blue). We cannot say red is greater than blue.
- **Ordinal data** — Categories that have a natural order or rank, for example small, medium, large or low, high, or position in class (1st, 2nd, 3rd). The order matters, but the gap between two levels is not a fixed number.

> **Common mistake**
> Numbers are not always numerical data. A roll number or a phone number is made of digits, but adding two roll numbers means nothing, so it behaves like a label (categorical data).
>

> **Note**
> The book's table prints the ordinal examples after the word "Categorical:" ("Color Categorical: Rank, High, Low..."). It means "Ordinal: rank, high, low, small, large". The table above corrects this.
>

## 4.1.1 Machine learning and rule-based algorithms · Often examined

### Introduction to machine learning

Before the core ideas of machine learning, we need a few foundation topics: how models are **trained**, **evaluated** and **improved** using data, and the **metrics** (numbers) used to measure how well a model performs. These are the building blocks for the rest of the unit.

### The difference

A **machine learning model** learns from data to make decisions. It adapts and improves over time as it processes more data. A **rule-based algorithm** follows fixed instructions (if this, then that) written by a person. It does not change unless we deliberately update the rules.


![Two flow rows: rules plus data into a program gives answers; data plus answers into a learning algorithm gives a model](images/unit-4-data-and-analysis-fig02.svg)

*In a rule-based system people write the rules. In machine learning the algorithm finds the rules (the model) from data and answers.*


**Machine learning versus rule-based algorithms**

| Point | Machine learning model | Rule-based algorithm |
| --- | --- | --- |
| How it works | Learns patterns from data | Follows fixed rules written by people |
| Change over time | Adapts and improves as it gets more data | Does not change unless rules are updated by hand |
| Problems handled | Complex problems, unexpected situations, unstructured data | Simple, well-defined problems where rules are known |
| Data needed | Large datasets; accuracy depends on dataset size | Works with limited data |
| Behaviour | Flexible and dynamic, can learn new things | Consistent: same input gives same output |
| Explaining decisions | Hard to interpret (complex decision-making) | Easy to follow and explain |
| Resources | Needs significant computing power | Needs fewer resources, easy to implement |
| Example | Spam filter that learns spam words | Rule: if subject contains "lottery", mark as spam |

### Advantages of machine learning

- Handles complex and unstructured data (images, audio, text).
- Automatically learns patterns from data without explicit programming of every rule.
- Does not require expert knowledge or human intervention for every decision.
- Its accuracy improves as the dataset grows (accuracy depends on the size of the dataset).

### Advantages of rule-based algorithms

- Do not require large datasets; work well with limited data because they depend on predefined rules.
- Performance is consistent for the same set of rules.
- Need fewer resources and can be implemented easily.

### Limitations of machine learning

- Does not perform well if the data is too little.
- Its decision-making process is complex and cannot be easily interpreted.
- Requires significant computational resources.
- A model that is too complex can lead to overfitting.
- If the training data is biased, it can give wrong results.

### Limitations of rule-based algorithms

- Limited flexibility: cannot adapt to new data that the rules did not expect.
- Can give wrong results if the data is unstructured or ambiguous.
- Cannot learn from data.
- If too many rules pile up, the system slows down and becomes hard to manage.

### Seeing the difference in Python

The program below compares a fixed rule with a filter that learns spam words from four labelled emails. The new email does not contain the word "lottery", so the fixed rule misses it. The learned filter has seen the words "free" and "prize" in spam before, so it catches it.

**Rule-based check versus a filter that learns from labelled data**
```python
# Rule-based spam check versus a filter that learns spam words from labelled emails
def rule_based(email):
    # fixed rule written by a programmer
    return "spam" if "lottery" in email.lower() else "inbox"

# labelled past emails (the training data)
past = [("Win a free prize now", "spam"),
        ("Claim your free gift", "spam"),
        ("Meeting at 10 am", "inbox"),
        ("Class test on Monday", "inbox")]

spam_words = set()
for text, label in past:
    if label == "spam":
        spam_words.update(text.lower().split())
for text, label in past:
    if label == "inbox":
        spam_words -= set(text.lower().split())   # keep words seen only in spam

def learned(email):
    return "spam" if spam_words & set(email.lower().split()) else "inbox"

new_email = "Free prize waiting for you"
print("Rule-based:", rule_based(new_email))
print("Learned   :", learned(new_email))
```

**Output**
```text
Rule-based: inbox
Learned   : spam
```

> **In the exam**
> For a 5-mark comparison (2.5+2.5), write at least two advantages and two limitations of each side, or use a table of 5 to 6 points. Always add one example such as the spam filter.
>

## 4.1.2 Model building in machine learning · Often examined

**Model building** is the process of creating a mathematical or computational model that represents relationships between variables in data, so that it can make predictions or give insights. It has several key steps.


![Five boxes in a row: collect data, clean data and feature engineering, build model, evaluate model, deploy model](images/unit-4-data-and-analysis-fig03.svg)

*Fig. 4.3 redrawn: the machine learning model building process. If the model is not good enough, we go back, improve and repeat.*


**Steps of model building**

1. **Step 1: Data collection.** Collect data from various sources, for example thousands of labelled images of dogs, cats and horses.
2. **Step 2: Data preprocessing (cleaning) and feature engineering.** Make the data clean and suitable for analysis: normalise values (bring numbers to a similar scale), handle missing data, and encode categorical variables as numbers. Then choose and prepare the useful features.
3. **Step 3: Choose an algorithm and train the model.** Select a suitable ML algorithm for the problem (classification, regression, clustering or another type). The algorithm is trained on the dataset, adjusting its parameters to reduce error and improve accuracy.
4. **Step 4: Evaluate the model.** During training, performance is checked on a separate **validation set** to make sure the model is accurate on new, unseen data. When the model is optimised, it is tested on a final **test dataset**.
5. **Step 5: Deploy the model.** If the results are satisfactory, the model is deployed for real-world use. Otherwise it needs further improvement.

Throughout this process, every time the model reads data and calculates results, the algorithm keeps learning. Repeated refinement and evaluation give a model that performs well and meets the needs of the application.

### Key terms explained with one example

The book uses one real-life problem to explain each term: we want a model that can tell apart **images of dogs, cats and horses**. First we need a reasonable collection of images of all three animals.

- **Feature engineering** — The process of selecting and transforming the most relevant data features to improve a model's performance. For the animal images we list common and distinct features of each animal: size, colour, appearance, shape of eyes, ears, hair, nose and so on. The model keeps data about all possible variations of these features, so that a sitting horse is not confused with a big standing dog.
- **Test-train split** — Dividing the data into two parts: **training data** (the main, larger portion) and **test data** (the smaller portion). In the example a 70:30 split is used. The ratio must be chosen wisely: if we use too much data for training (leaving too little to check it), the model can overfit; if we give too little data for training, the model will underfit.
- **Training data** — The main dataset used to teach a model to make predictions or decisions. If we have 100,000 images, we can give 60,000 to 70,000 images to the model to learn from. In supervised learning each picture carries its label: cat, dog or horse.
- **Test data** — A small portion of data kept aside to evaluate the trained model. These images are not shown to the model during training; they come from the remaining 30 to 40 percent. We check whether the model gives the right answer for them.
- **Model training** — The key step in which the model learns from the training data so that its decisions become accurate and meaningful. Without proper training the machine cannot decide about new data.

> **Note**
> The book says that giving too much data for training makes the model overfit. More precisely, extra training data usually
>
> reduces
>
> overfitting; the real danger of a very large training share is that the test set becomes too small to show whether the model has overfitted. Too little training data does cause underfitting. In the exam, the book's statement (too much: overfit, too little: underfit) is accepted.
>


![Two horizontal bars: one split 70 percent training and 30 percent test, the other 80 percent training, 10 percent validation, 10 percent test](images/unit-4-data-and-analysis-fig04.svg)

*Splitting a dataset. Fig. 4.4 in the book shows the same idea with doughnut charts (80:10:10 and 60:20:20).*


### Test-train split in Python

The scikit-learn function train_test_split does the split. test_size=0.3 keeps 30 percent for testing; random_state fixes the shuffle so the result is the same every time.

**Splitting 10 labelled images in the ratio 70:30**
```python
# 70:30 test-train split of 10 labelled images
from sklearn.model_selection import train_test_split

images = ["img1", "img2", "img3", "img4", "img5",
          "img6", "img7", "img8", "img9", "img10"]
labels = ["cat", "dog", "horse", "cat", "dog",
          "horse", "cat", "dog", "horse", "cat"]

X_train, X_test, y_train, y_test = train_test_split(
    images, labels, test_size=0.3, random_state=1)

print("Training images:", len(X_train))
print("Test images:", len(X_test))
```

**Output**
```text
Training images: 7
Test images: 3
```

### Machine learning and human learning

Fig. 4.5 of the book compares the two. A machine learns from **samples with labels** (this picture: dog; this picture: cat). A human learns from **examples** (seeing dogs), **descriptions or diagrams** (a dog has long ears and a black nose) and **comparisons** (a dog next to a cat). A machine needs many more examples than a human to learn the same thing.

> **Remember**
> Order of the steps: collect, clean and engineer features, choose algorithm and train, evaluate (validation and test), deploy. Mnemonic:
>
> C-C-T-E-D
>
> .
>

## 4.1.2 Supervised, unsupervised and reinforcement learning · Often examined

The book lists three commonly used ways a machine learning model is trained.

- **Supervised learning** — The model is trained using **labelled data**, where the correct output is given for each input. Example algorithm: **Linear Regression**, used to predict continuous values such as prices or temperatures. Labelled animal photos used to train a cat, dog and horse classifier are also supervised learning.
- **Unsupervised learning** — The data is **unlabelled**, and the model tries to find patterns or groupings on its own. Example algorithm: **K-Means Clustering**, which groups similar data points together, for example in customer segmentation.
- **Reinforcement learning** — The model learns by **interacting with an environment** and receiving feedback in the form of **rewards or penalties**. Example algorithm: **Q-Learning**, often used in game playing or robotic navigation, where the model learns to make decisions that maximise its rewards.

**Three types of learning**

| Point | Supervised | Unsupervised | Reinforcement |
| --- | --- | --- | --- |
| Data | Labelled (input with correct output) | Unlabelled | No fixed dataset; experience from the environment |
| Goal | Predict the label or value for new input | Discover hidden groups or patterns | Learn actions that earn the most reward |
| Feedback | Correct answer for every example | None | Reward or penalty after actions |
| Example algorithm | Linear regression, classification | K-Means clustering | Q-Learning |
| Example use | Predict house prices, classify emails | Customer segmentation | Game playing, robot navigation |

### Regression, classification and clustering

- Regression algorithms predict continuous values such as prices or temperatures (supervised).
- Classification algorithms sort data into categories such as cat, dog or horse, or spam and not spam (supervised).
- Clustering algorithms group similar data points together without labels (unsupervised).

> **In the exam**
> 2026 papers asked "Which type of learning uses labelled data?" (answer: supervised) and "Difference between supervised and unsupervised learning" (3 marks). One mark per clear point, plus an example algorithm for each side.
>

## 4.1.2 Overfitting and underfitting · Often examined

- **Overfitting** — Happens when a machine learning model learns the training data **too well**, including its noise and irrelevant details. The model performs very well on the training data but poorly on new, unseen data, because it has become too specific to the training set.
- **Underfitting** — Happens when a model is **too simple** and fails to capture the underlying pattern in the data. It performs poorly on both the training data and new data, because it has not learned enough.


![Three models fitted to the same six points](images/unit-4-data-and-analysis-fig05.svg)

*The flat line is too simple (underfit). The wiggly curve passes through every training point, noise included (overfit), so it will predict badly between and beyond the points. The straight line follows the real trend (good fit).*


| Point | Overfitting | Underfitting |
| --- | --- | --- |
| Cause | Model too complex, or learns noise | Model too simple, or trained too little |
| Training data | Very high accuracy | Low accuracy |
| New (test) data | Low accuracy | Low accuracy |
| Analogy | A student who memorises past papers word for word and fails when the question changes | A student who studied too little and fails both easy and hard questions |
| Remedy | More training data, simpler model, remove irrelevant features | More complex model, better features, train longer |

> **Tip**
> Quick test: compare training accuracy with test accuracy. High on training and low on test means overfitting. Low on both means underfitting.
>

## 4.1.2 Model assessment: accuracy, precision, recall and F1 score · Often examined

**Model assessment** evaluates a model's performance using measures such as **accuracy**, **precision** and **recall**. In the book's example we give the trained model 100 new images of cats, dogs and horses that were not part of its training or test data. If it labels 80 images correctly and 20 wrongly (for example it calls a dog a horse), its accuracy is 80 percent.

### The four outcomes

Take the class "Cat" as the positive class. Every prediction falls into one of four boxes.

| Outcome | Meaning (class: Cat) |
| --- | --- |
| True Positive (TP) | Model predicts "Cat", and the actual animal is a cat. |
| False Positive (FP) | Model predicts "Cat", but the actual animal is a dog or horse. |
| True Negative (TN) | Model predicts "Not Cat", and the actual animal is a dog or horse. |
| False Negative (FN) | Model predicts "Not Cat", but the actual animal is a cat. |

### The four measures

- **Accuracy** — The percentage of all predictions that are correct. It tells how often the model is right overall.
- **Precision** — Out of all the predictions the model made for a class (for example "positive"), how many are actually correct. It is about the quality of the positive predictions.
- **Recall** — How well the model finds all the actual positive cases in the data. It shows the model's ability to find all the relevant instances.
- **F1 score** — The harmonic mean of precision and recall. It balances the trade-off between the two and gives one score. It is very useful when the dataset is imbalanced.

> Accuracy = (Correct predictions)/(Total predictions) = (TP+TN)/(TP+TN+FP+FN)
>

> Precision = (TP)/(TP+FP) Recall = (TP)/(TP+FN)
>

> F1 = 2 ⋅ (Precision⋅Recall)/(Precision+Recall)
>

#### Calculating the four measures

A model is tested on 10 animal images. For the class Cat it gives TP = 4, FP = 2, FN = 1 and TN = 3. Find accuracy, precision, recall and F1 score.

1. Accuracy uses all correct predictions (TP and TN) out of all 10. Accuracy = (4+3)/(10) = 0.70 = 70%
2. Precision looks only at the 6 images the model called Cat. Precision = (4)/(4+2) = 0.67
3. Recall looks only at the 5 images that really are cats. Recall = (4)/(4+1) = 0.80
4. F1 combines the two. F1 = 2 ⋅ (0.667×0.8)/(0.667+0.8) = 0.73

Accuracy = 0.70, Precision = 0.67, Recall = 0.80, F1 = 0.73

The same calculation in Python, starting from the actual and predicted labels:

**Counting TP, FP, FN, TN and computing the measures**
```python
# Accuracy, precision, recall and F1 score for the class "Cat"
actual    = ["Cat", "Cat", "Dog", "Cat", "Horse", "Dog", "Cat", "Horse", "Dog", "Cat"]
predicted = ["Cat", "Dog", "Cat", "Cat", "Horse", "Dog", "Cat", "Cat", "Dog", "Cat"]

tp = fp = fn = tn = 0
for a, p in zip(actual, predicted):
    if p == "Cat" and a == "Cat":
        tp += 1          # said Cat, really Cat
    elif p == "Cat" and a != "Cat":
        fp += 1          # said Cat, but not a Cat
    elif p != "Cat" and a == "Cat":
        fn += 1          # missed a real Cat
    else:
        tn += 1          # said Not Cat, really Not Cat

correct = sum(1 for a, p in zip(actual, predicted) if a == p)
accuracy = correct / len(actual)
precision = tp / (tp + fp)
recall = tp / (tp + fn)
f1 = 2 * precision * recall / (precision + recall)

print("TP =", tp, " FP =", fp, " FN =", fn, " TN =", tn)
print("Accuracy  =", round(accuracy, 2))
print("Precision =", round(precision, 2))
print("Recall    =", round(recall, 2))
print("F1 score  =", round(f1, 2))
```

**Output**
```text
TP = 4  FP = 2  FN = 1  TN = 3
Accuracy  = 0.7
Precision = 0.67
Recall    = 0.8
F1 score  = 0.73
```

> **Accuracy can mislead**
> High accuracy does not always mean a good model. Suppose 1000 patients are tested and only 20 have a disease. A lazy model that says "healthy" for everyone is 98 percent accurate, but its recall for the disease is 0. When the data is
>
> imbalanced
>
> , look at precision, recall and F1, not accuracy alone.
>

> **Remember**
> Precision: "Of those I called positive, how many were right?" Recall: "Of the real positives, how many did I catch?"
>

## 4.1.3 Learning from data

In machine learning, models find **patterns** in data. The more data the model has, the better it can learn. Models improve their performance based on feedback from the data, and learning from data helps them make accurate predictions.

- Different algorithms suit different data. Some algorithms work better with specific types of data.
- Learning means finding trends and patterns. As the model sees more examples, its performance improves.
- Data quality matters. If our dataset has very clear images of cats, dogs and horses, the model will learn well. Blurred, wrongly labelled or biased data teaches wrong patterns ("garbage in, garbage out").
- Continuous learning keeps the model accurate and improves its accuracy over time: the model keeps adapting as new data arrives, so it does not become out of date.
- Good data helps models learn and make better predictions.

Fig. 4.6 of the book shows the idea: a set of labelled images (cat, dog, dog, cat, cat, cat) is used to train the machine learning model. After training, the model receives a new picture and outputs "Cat" or "Dog".

> **In real life**
> A spam filter is a good example of continuous learning. Spammers keep changing their words. Each time users mark new emails as spam, the filter learns the new words and stays accurate.
>

## 4.1.4 Algorithms for different data structures

Choosing the right algorithm for a machine learning model is very important. There are many algorithms, and some guidelines help us pick the one that gives the desired results. The first guideline is the **type (structure) of the data**.

**Algorithm selection according to data type**

| Point | Structured data | Unstructured data |
| --- | --- | --- |
| Meaning | Organised in tables with rows and columns | Unorganised, no specific structure or predefined format |
| Search | Easily searchable and quantifiable | Hard to search directly |
| Examples | Databases, spreadsheets, CSV files | Text, images, audio and video files, social media posts, emails, sensor readings |
| Suitable algorithms | Traditional algorithms such as regression and classification | Advanced algorithms such as neural networks |

### Matching the algorithm to the problem

- Supervised learning uses labelled data to train models.
- Unsupervised learning finds patterns in unlabelled data.
- Regression algorithms predict continuous values like prices.
- Classification algorithms sort data into categories.
- Clustering algorithms group similar data points together.
- Neural networks are used for complex patterns and large data.

For example, a collection of cat images has very complex patterns: colours, shapes, textures, the position of the cat and the angle of the picture. Neural networks can handle such patterns easily. Similarly, a very large dataset, such as all social media posts on COVID-19, has a huge number of items. Neural networks can be trained on many posts in parallel using powerful computers and GPUs (graphics processing units), so they suit such tasks.

> **Remember**
> Choosing the right algorithm depends on the
>
> data type
>
> and the
>
> problem
>
> . Matching algorithms to data structures is the key to effective modelling.
>

## 4.2 Data visualization · Often examined

**Data visualization** is the graphical representation of information and data. Using visual elements such as charts, graphs and maps, visualization tools give an easy way to see and understand **trends, outliers and patterns** in data. It also lets employees and business owners present data to **non-technical audiences** without confusion. (In Grade 11 we visualised the Tips dataset in Python.)

### Tools for visualization

| Tool | What it does |
| --- | --- |
| SQL | A language that helps us get (query) data from databases before we chart it. |
| Python: Matplotlib and Seaborn | Libraries that create charts and graphs from code. |
| Python: Plotly and Dash | Interactive charts and web dashboards (section 4.3.6). |
| R | A special tool that is strong at statistical graphics and visualizations. |

Different tools suit different tasks and skill levels. Some tools let us interact with the data, which makes exploring it easier. The right choice depends on what we want to do with the data. Good visualization helps us **tell a story** with data so that others understand it.

### Common visual elements (Fig. 4.7)

| Visual | Best used for |
| --- | --- |
| KPI (key performance indicator) | One big number showing a target or result, such as 100% or sales this month |
| Table | Exact values in rows and columns |
| Bar chart | Comparing values of different categories |
| Line chart | Change over time (trends) |
| Donut chart | Parts of a whole (shares or percentages) |
| Tree map | Parts of a whole shown as nested rectangles |
| Bullet chart | Progress of one value against a target |
| Scatter plot | Relationship between two numerical variables, and outliers |
| Geo map | Values by location (city, province, country) |
| Radial chart | Comparing several variables around a circle |

> **In the exam**
> "What is the main goal of data visualization?" Answer: to turn data into pictures so that patterns, trends and outliers are seen quickly and the findings are communicated clearly, even to non-technical people.
>

## 4.2.1 Data visualization by using Python

The book's program (Fig. 4.8, run in Google Colab) uses three libraries. **NumPy** stores the numbers in arrays, **Matplotlib (pyplot)** draws the graph, and **scikit-learn** provides the **LinearRegression** model, which draws the best straight line through the points. The data is study hours (input) and marks obtained (output).

**Fig. 4.8: Python code for data visualization**
```python
# Import numpy library and give it a short name 'np'
# We use numpy to create and manage arrays (tables of numbers)
import numpy as np

# Import the 'pyplot' part of matplotlib and give it a short name 'plt'
# We use 'pyplot' to make graphs like scatter plots and lines
import matplotlib.pyplot as plt

# Import the LinearRegression class from sklearn's linear_model module
# We use it to create a machine learning model that can draw a straight line through points
from sklearn.linear_model import LinearRegression

# Step 1: Prepare the data (study hours and marks)
X = np.array([[1], [2], [3], [4], [5]])  # Input: hours studied
y = np.array([10, 20, 30, 40, 50])       # Output: marks obtained

# Step 2: Create and train the Linear Regression model
model = LinearRegression()
model.fit(X, y)

# Step 3: Predict the marks based on study hours
y_pred = model.predict(X)

# Step 4: Plot the actual points and the prediction line
plt.scatter(X, y, color='blue')          # Plot real data points in blue
plt.plot(X, y_pred, color='red')         # Plot the prediction line in red
plt.title('Study Hours vs Marks')        # Title of the graph
plt.xlabel('Hours Studied')              # X-axis label
plt.ylabel('Marks Obtained')             # Y-axis label
plt.show()                               # Show the final graph
```

### How the program works

1. **Import libraries.** numpy as np for arrays, matplotlib.pyplot as plt for graphs, and the LinearRegression class from sklearn.linear_model.
2. **Step 1: prepare the data.** X holds hours as a 2-D array (one column), because scikit-learn expects inputs as rows and columns. y holds the marks.
3. **Step 2: create and train the model.** model.fit(X, y) makes the model learn the relation between hours and marks (supervised learning, since each input has its correct output).
4. **Step 3: predict.** model.predict(X) gives the marks the model expects for each number of hours.
5. **Step 4: plot.** scatter draws the real points in blue, plot draws the prediction line in red, and title, xlabel, ylabel add labels. plt.show() displays the graph.


![Study Hours vs Marks (Fig. 4.9)](images/unit-4-data-and-analysis-fig06.svg)

*Output of the program: the five data points lie exactly on the prediction line, marks = 10 × hours.*


The graph itself cannot be printed as text, so the version below prints what the model learned. The slope 10 means every extra hour adds 10 marks; the intercept 0 means zero hours gives zero marks. The model can now **predict** marks for a new input such as 6 hours.

**Printing the learned line and a new prediction**
```python
# Train a Linear Regression model on study hours and marks, then print its predictions
import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3], [4], [5]])   # input: hours studied
y = np.array([10, 20, 30, 40, 50])        # output: marks obtained

model = LinearRegression()
model.fit(X, y)                           # the model learns the pattern from the data

print("Slope:", round(model.coef_[0], 2))
print("Intercept:", round(model.intercept_, 2))
y_pred = model.predict(X)
for hours, marks in zip(X.ravel(), y_pred):
    print(hours, "hours ->", round(marks, 1), "marks")
print("Predicted marks for 6 hours:", round(model.predict([[6]])[0], 1))
```

**Output**
```text
Slope: 10.0
Intercept: 0.0
1 hours -> 10.0 marks
2 hours -> 20.0 marks
3 hours -> 30.0 marks
4 hours -> 40.0 marks
5 hours -> 50.0 marks
Predicted marks for 6 hours: 60.0
```

## 4.2.2 Data storytelling · Often examined

**Data storytelling** uses visuals to communicate insights from data. It combines charts, graphs and **narrative** (a story in words) to explain findings. A good data story engages the audience and makes data relatable.

- It helps in data-driven decisions by highlighting the key points.
- Clear storytelling simplifies complex data for better understanding.
- It shows the impact of data on real-world issues.
- Effective data stories make information memorable and actionable.
- They give context and meaning to raw data.
- It bridges the gap between data and decision-making, turning data into a compelling narrative.

### Case study: improving school attendance

**Context:** a school wants to improve student attendance.

| Data item | Value |
| --- | --- |
| Average attendance rate | 85% |
| Highest attendance rate | 9th grade (90%) |
| Lowest attendance rate | 12th grade (78%) |
| Average absences per student | 5 days |


![Attendance rate](images/unit-4-data-and-analysis-fig07.svg)

*A simple bar chart for the story: the gap between 9th and 12th grade is the insight.*


**Story:** Meet Jameel, a 12th-grade student who represents the school's attendance challenge. Jameel misses an average of 5 days of school, which puts him at risk of falling behind. But the 9th-grade students show that it is possible to do better, with an impressive 90% attendance rate. If we identify the factors behind their success and apply them to 12th-grade students, we could help Jameel and his fellows stay on track. Let us work together to make attendance a priority.

### Key elements of the story

1. Relatable character: Jameel.
2. Contextual data: attendance rates and absences.
3. Insight: the success of the 9th grade.
4. Call to action: apply these insights to 12th-grade students.

This simple story uses data to paint a picture, create empathy and inspire action. It shows how storytelling makes complex information more engaging and memorable.

## Glossary Reading and critiquing data stories

Reading and critiquing (judging) data stories improves understanding. To judge a data story, look for **clarity** and **accuracy** in the published visuals. The book's glossary and Activity 2 give five criteria.

- **Clarity of purpose** — A good data story has a clear goal or message. The first step is to understand the objective.
- **Data accuracy and source credibility** — The data must be accurate, and its sources must be reliable and credible.
- **Relevance** — The data and the narrative must be directly connected to the main topic or issue.
- **Insight** — The deeper understanding the story gives beyond plain facts: patterns, trends or conclusions that help the audience learn something new or decide better.
- **Persuasion** — How well the story influences or convinces the audience to act or to consider a point of view.

### Common misleading or biased elements

- Truncated axis: a bar chart whose y-axis starts at 70 instead of 0 makes a small difference look huge.
- Cherry-picking: showing only the months or groups that support the message.
- Small or unrepresentative sample: for example asking only 20 students of one school and claiming it is true for the whole country.
- Missing source or date: the reader cannot check the data.
- Correlation shown as causation: two things rising together does not prove one causes the other.
- Loaded words and colours: red for one side only, or emotional headlines not backed by numbers.

### How to reduce bias and improve a story

- Check the source and collection method; prefer official or peer-reviewed data.
- Use a representative and large enough sample, and report its size.
- Start numerical axes at zero for bar charts and label every axis with units.
- Show the full data (all groups and time periods) and mention limitations.
- Get feedback from other people (peer review) and improve the visuals and narrative.

> **Note**
> The book covers critiquing, bias and feedback only in the glossary, Activity 2 and the exercise (SRQ 10, ERQ 6, 9 to 12). This section collects that material in one place.
>

## 4.2.3 Formulating questions and data evaluation

**Formulating questions** guides data exploration and analysis. After asking the questions, we identify the relevant datasets that can answer them, and **evaluate** how well the data addresses the questions. Evaluation also compares new data with previous findings to see whether they agree.

- Questions focus the analysis on specific insights and trends.
- Questions are refined after evaluation to ensure data quality.
- Good-quality questions give accurate results; effective question formulation drives meaningful analysis.
- Data evaluation helps in understanding and interpreting the findings.

### Example: school breakfast programme and attendance

**Topic:** analysing the impact of school breakfast programmes on student attendance.

| Stage | Book example |
| --- | --- |
| Formulating questions | 1. Does taking part in a school breakfast programme improve attendance? 2. Which grade levels benefit most? 3. Do students from low-income families improve more than their peers? |
| Identifying relevant datasets | 1. Student attendance records. 2. Breakfast programme participation data. 3. Demographic data (grade level, family income, etc.) |
| Evaluating data quality | 1. Check for missing or inconsistent data. 2. Make sure attendance records are accurate and up to date. 3. Verify that participation data matches student records. |

This example shows how formulating questions guides data exploration and analysis, leading to meaningful insights and informed decision-making.

> **Tip**
> A good research question is
>
> specific
>
> (clear variables),
>
> measurable
>
> (data exists to answer it) and
>
> relevant
>
> (answers a real need). "Is breakfast good?" is vague; "Does breakfast programme participation raise attendance of grade 12 students?" is specific.
>

## 4.2.4 Descriptive statistics techniques · Often examined

**Descriptive statistics** summarise and describe a dataset with a few numbers and charts. They are frequently used to get true insight and make informed decisions in machine learning. They fall into three groups.


![Tree: descriptive statistics branches into frequency distribution, central tendency (mean, median, mode) and dispersion (range, standard deviation, variance)](images/unit-4-data-and-analysis-fig08.svg)

*Fig. 4.11 redrawn: descriptive statistics techniques.*


> **Note**
> The book's Fig. 4.11 prints "Central Frequency", "Medium", "Dispersion of Variation" and "Devision". The correct terms are
>
> central tendency
>
> ,
>
> median
>
> ,
>
> dispersion (variation)
>
> and
>
> standard deviation
>
> .
>

### Measures of central tendency

- **Mean** — The average value of the dataset: add all values and divide by how many there are.
- **Median** — The middle value when the data is arranged in order. For an even number of values it is the mean of the two middle values.
- **Mode** — The most frequent value in the data.

> xˉ = (x1 +x2 +⋯+xn)/(n) = (∑x)/(n)
>

Here xˉ is the mean, x_{1}, … , x_{n} the values and n the number of values.

### Measures of dispersion (spread)

- **Range** — The difference between the highest and lowest values.
- **Variance** — The average of the squared differences from the mean.
- **Standard deviation** — Measures how spread out the values are around the mean. It is the square root of the variance and has the same unit as the data.

> Range = x_{max} − x_{min} σ^{2} = (∑(x−xˉ)2)/(n) σ = √(σ2)
>

### Frequency distribution

- **Percentile** — A value below which a certain percentage of the data falls. For example, the 90th percentile of marks is the mark below which 90% of students scored.
- **Histogram** — A bar chart that shows the frequency distribution of numerical data: how many values fall in each class (range of values). Bars touch each other.

#### Summarising the marks of 10 students

Marks: 45, 50, 55, 60, 60, 65, 70, 75, 80, 90. Find the mean, median, mode, range, variance and standard deviation.

1. Mean: add the 10 values (sum 650) and divide by 10. xˉ = (650)/(10) = 65
2. Median: the data is already in order; with 10 values the middle two are the 5th and 6th (60 and 65). Median = (60+65)/(2) = 62.5
3. Mode: 60 occurs twice, every other value once. Mode = 60
4. Range: highest minus lowest. 90 − 45 = 45
5. Variance: square each distance from 65 and average them. Squares: 400, 225, 100, 25, 25, 0, 25, 100, 225, 625 (sum 1750). σ^{2} = (1750)/(10) = 175
6. Standard deviation: square root of the variance. σ = √(175) = 13.23

xˉ = 65, Median = 62.5, Mode = 60, Range = 45, σ^{2} = 175, σ ≈ 13.23

**The same results with Python's statistics module**
```python
# Descriptive statistics of the marks of 10 students
import statistics as st

marks = [45, 50, 55, 60, 60, 65, 70, 75, 80, 90]

print("Mean     =", st.mean(marks))
print("Median   =", st.median(marks))
print("Mode     =", st.mode(marks))
print("Range    =", max(marks) - min(marks))
print("Variance =", st.pvariance(marks))
print("Std dev  =", round(st.pstdev(marks), 2))
```

**Output**
```text
Mean     = 65
Median   = 62.5
Mode     = 60
Range    = 45
Variance = 175
Std dev  = 13.23
```


![Histogram of the 10 marks](images/unit-4-data-and-analysis-fig09.svg)

*Classes of width 10 (for example 60 to under 70). Most students scored between 60 and 70; the mean sits there.*


> **Intuition**
> Two classes can have the same mean of 65 but very different spread. If every student scored 65, the standard deviation is 0. If half scored 30 and half 100, it is 35. The mean alone hides this; the standard deviation shows it.
>

## 4.3 Hypothesis formulation and hypothesis testing · Often examined

**Hypothesis formulation** is the process of making an educated guess or assumption about a relationship between variables, based on existing data or prior knowledge. The hypothesis is a starting point for investigating how certain factors might influence an outcome. It gives a framework for testing whether the relationship really exists in the data.

### Example

Hypothesis: "Increased study hours lead to better exam scores for students." This hypothesis proposes a **cause-and-effect relationship** between study hours (the **independent variable**, the cause we change) and exam scores (the **dependent variable**, the effect we measure).

- **Cause-and-effect relationship (causality)** — The connection between two events or factors where one event (the cause) directly influences or leads to another (the effect).
- **Independent variable** — The factor that is changed or chosen, the possible cause (study hours).
- **Dependent variable** — The factor that is measured, the possible effect (exam score).

Once a hypothesis is formulated, **hypothesis testing** is the statistical process of deciding whether the data supports or refutes it. It is a critical tool to validate assumptions, model performance and patterns in data. It uses two key hypotheses, the **null hypothesis** and the **alternative hypothesis**, and statistical tools such as **p-values** and **significance tests** to decide whether to reject the null hypothesis. It tells us whether a result is statistically significant or merely due to chance.

Fig. 4.12 shows hypothesis formulation as a cycle (literature review, theoretical framework, problem statement, hypothesis) and hypothesis testing as a bell-shaped curve with a "fail to reject" region in the middle and "reject" regions beyond the critical values on both sides (drawn in section 4.3.3).

> **In the exam**
> 2026 Set B Q.4 (2+3): "Explain the process of hypothesis formulation. Discuss the role of the null and the alternative hypothesis with suitable example." Learn this section with 4.3.1.
>

## 4.3.1 Null and alternative hypotheses · Often examined

- **Null hypothesis (H_{0})** — States that there is **no effect or relationship** between the variables. It assumes that any observed differences are due to random chance.
- **Alternative hypothesis (H_{1})** — Suggests that there **is a significant effect or relationship** between the variables.

The null hypothesis is the default assumption that has to be challenged. The alternative hypothesis is what the researchers want to prove. Testing aims to confirm or reject the null hypothesis, and the results decide which hypothesis is supported. Clear definitions of both are essential for accurate testing; they give the framework for analysing data and drawing conclusions.

| Point | Null hypothesis H 0 | Alternative hypothesis H 1 |
| --- | --- | --- |
| Statement | No effect, no difference, no relationship | There is an effect, difference or relationship |
| Cause of any difference | Random chance | A real factor |
| Role | Default assumption, the one that is tested | What the researcher wants to prove |
| After the test | Rejected or not rejected | Supported when H_{0} is rejected |
| Coffee example | Coffee has no effect on cognitive function | Coffee improves cognitive function |

### Book example: coffee and cognitive function

1. **Question:** Does drinking coffee improve cognitive function (thinking ability) in students?
2. **H_{0}:** Drinking coffee has no effect on cognitive function in students (any observed difference is due to random chance).
3. **H_{1}:** Drinking coffee improves cognitive function in students (a significant effect exists).
4. **Testing:** researchers collect data on students' cognitive function with and without coffee.
5. **Result:** if the data shows a significant improvement with coffee, H_{0} is rejected and H_{1} is supported.
6. **Conclusion:** drinking coffee has a positive effect on cognitive function in students.

> **Common mistake**
> We never "prove"
>
> H_{0}
>
> . When the evidence is weak we say "fail to reject
>
> H_{0}
>
> ", which means the data is not strong enough to show an effect.
>

## 4.3.2 P-values · Often examined

A **p-value** measures how likely the results are due to chance. More exactly, it is the probability of getting a result at least as extreme as the one observed if the null hypothesis were true.

- A low p-value (such as 0.02) means strong evidence against the null hypothesis: the result is unlikely to be luck.
- A high p-value (such as 0.5) means weak evidence: the result could easily be random.
- Understanding p-values helps us interpret test results and makes sure conclusions are based on reliable evidence.

![If $H_0$ is true, results cluster in the middle. The shaded tail beyond the observed result is the p-value. A result far in the tail gives a small p-value.](../../images-shared/chart/f42b77a19686c018.png) **P-value as a tail area (Fig. 4.14)**

*If $H_0$ is true, results cluster in the middle. The shaded tail beyond the observed result is the p-value. A result far in the tail gives a small p-value.*

### Book examples

**Coin:** if we toss a coin 10 times and get 7 heads and 3 tails, is the coin unfair, or did this happen by chance? The p-value answers this. The program below finds the probability of 7 or more heads from a fair coin.

**P-value for 7 heads in 10 tosses (one-sided)**
```python
# Probability of getting 7 or more heads in 10 tosses of a fair coin
from math import comb

n = 10                      # number of tosses
heads = 7                   # heads we observed
ways = sum(comb(n, k) for k in range(heads, n + 1))
p_value = ways / 2 ** n     # each sequence has probability 1/1024

print("Ways to get 7 or more heads:", ways)
print("P-value =", round(p_value, 3))
if p_value < 0.05:
    print("Reject H0: the coin looks unfair")
else:
    print("Fail to reject H0: the result can happen by chance")
```

**Output**
```text
Ways to get 7 or more heads: 176
P-value = 0.172
Fail to reject H0: the result can happen by chance
```

A p-value of 0.172 is much larger than 0.05, so 7 heads is quite normal for a fair coin. We **fail to reject** $H_0$ (the coin is fair).

**Fertilizer:** plants are divided into two groups; one gets a new fertilizer, the other does not. After a month the fertilized plants are taller. Did the fertilizer really make a difference, or did the plants grow taller by chance? If the p-value is small (like 0.02), taller growth by chance is very unlikely, so the fertilizer probably helped. If the p-value is large (like 0.5), the difference was probably random and the fertilizer might have had no real effect.

> **Note**
> The book says the formulas and tests for calculating p-values are beyond the scope of this grade. The coin program is only for understanding; you will not be asked to calculate a p-value.
>

> **Common mistake**
> A p-value is
>
> not
>
> the probability that
>
> H_0
>
> is true. It is the probability of seeing such data (or more extreme) if
>
> H_0
>
> were true.
>

## 4.3.3 Significance testing · Often examined

**Significance testing** is a statistical method used to decide whether a result is due to chance or is **statistically significant**. Statistically significant means the result is likely due to some real effect or factor. The test compares the **test statistic** with a **critical value**. Setting a **significance level** ($\alpha$) decides the threshold of importance. Significance testing helps in data-driven decisions and is crucial for validating research findings.

![Figs. 4.12 and 4.15: the critical values cut off the rejection regions. A test statistic beyond a critical value is significant; one in the middle is not.](../../images-shared/chart/4a8dc5c4673b7045.png) **Rejection regions for a two-sided test at α = 0.05**

*Figs. 4.12 and 4.15: the critical values cut off the rejection regions. A test statistic beyond a critical value is significant; one in the middle is not.*

### Book example: exercise and blood pressure

1. **Research question:** Can exercising for six weeks help lower blood pressure?
2. **$H_0$:**Exercise does not affect blood pressure.**$H_1$:** Exercise lowers blood pressure.
3. **Data:** people who exercised for six weeks had a reduction in blood pressure of 8 mmHg.
4. **Significance test:** is this result real or a coincidence? A statistical formula gives p-value = 0.005, that is only a 0.5% chance of getting this result by chance.
5. **Decision:** 0.005 is smaller than $\alpha=0.05$, so we reject $H_0$ and accept $H_1$: exercising for six weeks likely lowers blood pressure.

> \text{p-value}\le\alpha\ \Rightarrow\ \text{reject } H_0\ (\text{significant}),\qquad \text{p-value}>\alpha\ \Rightarrow\ \text{fail to reject } H_0
>

## 4.3.4 Hypothesis testing and its terms · Often examined

**Hypothesis testing** evaluates assumptions using statistical methods. It uses a set of procedures and terms. The book explains them with one example.

**Question:** Does drinking coffee improve productivity? $H_0$: coffee has no effect on productivity. $H_1$: coffee improves productivity.

**Terms of hypothesis testing**

| Term | Meaning | Coffee example |
| --- | --- | --- |
| Test statistic | A number that measures how much the data deviates from $H_0$ | Measure productivity of people who drink coffee and those who do not, then calculate (for example) a t-statistic |
| Confidence interval | The range in which the true value likely falls | 95% confidence interval (5, 15): we are 95% confident the true productivity increase is between 5 and 15 |
| Type I error | Rejecting $H_0$ when it is actually true (false alarm) | Concluding coffee improves productivity when it does not |
| Type II error | Failing to reject $H_0$ when it is actually false (missed effect) | Concluding coffee has no effect when it actually does |
| Power | The ability of a test to detect an effect if one exists | Chance of detecting a real productivity increase; a larger sample increases power |
| Significance level ($\alpha$) | The threshold for deciding that results are significant | $\alpha=0.05$: if p-value < 0.05, reject $H_0$ |
| Sample size | Number of observations; it affects the reliability of results | 1000 people give more reliable results than 10 people |

**The four possible outcomes of a test**

|  | H_0 actually true | H_0 actually false |
| --- | --- | --- |
| Reject $H_0$ | Type I error (probability $\alpha$) | Correct decision (power) |
| Fail to reject $H_0$ | Correct decision | Type II error |

### Summary points from the book

- Hypothesis testing evaluates assumptions using statistical methods.
- Test statistic measures deviation from H_0 .
- Confidence interval estimates true values.
- Type I and Type II errors occur from incorrect conclusions.
- Power detects real effects.
- Significance level sets thresholds.
- Sample size impacts reliability.

> **Remember**
> Type
>
> I
>
> =
>
> I
>
> nnocent person convicted (reject a true
>
> H_0
>
> ). Type
>
> II
>
> = guilty person set free (keep a false
>
> H_0
>
> ).
>

## 4.3.5 Steps of simple hypothesis testing · Often examined

Simple hypothesis testing follows a fixed sequence of steps.

1. Formulate the null and alternative hypotheses.
2. Collect data and perform the analysis.
3. Calculate the test statistic from the data.
4. Compare the test statistic with the critical value to draw conclusions.
5. Determine the p-value to assess significance.
6. Decide whether to reject or not reject the null hypothesis.
7. Use the results to make data-driven decisions.
8. Interpret the findings in the context of the research question.
9. Report the results clearly with appropriate visuals.

Hypothesis testing helps us understand basic relationships in data. **Visuals** help in presenting the results: graphs and charts can show the data distributions, test statistics and p-values.

### Why each step matters

| Step | Why it is important |
| --- | --- |
| Hypotheses | Makes the question precise and testable; decides what counts as evidence |
| Collect and analyse data | Evidence must be reliable, relevant and of sufficient size |
| Test statistic | Turns the data into one number showing how far it is from $H_0$ |
| Critical value and p-value | Give an objective rule, so the decision is not based on opinion |
| Decision | Rejecting or not rejecting $H_0$ gives a clear conclusion |
| Interpret and report | Links the numbers back to the real question and lets others check and use the results |

## 4.3.6 Creating dashboards with Python

A **dashboard** is a visual tool that helps us understand data by displaying it as charts, graphs, tables and key numbers on one screen. We can create dashboards in Python. **Dash** is a framework developed by the company **Plotly** for building interactive web dashboards. It combines **Plotly** (interactive charts) with **Dash** (the web page layout).

**Fig. 4.17: Python code to create a simple dashboard**
```python
# Step 1: Import necessary libraries
# (in Google Colab first run: !pip install dash plotly)
import dash
from dash import dcc, html
import plotly.express as px
import pandas as pd

# Step 2: Create sample data (e.g., sales data over months)
data = pd.DataFrame({
    "Month": ["January", "February", "March", "April", "May"],
    "Sales": [100, 200, 150, 300, 250]
})

# Step 3: Create a simple line plot with Plotly
fig = px.line(data, x="Month", y="Sales", title="Sales Over Time")

# Step 4: Initialize the Dash app
app = dash.Dash()

# Step 5: Create the layout for the dashboard
app.layout = html.Div(children=[
    html.H1("Simple Sales Dashboard"),   # Title of the dashboard
    dcc.Graph(
        id="sales-graph",
        figure=fig                       # Display the line plot
    )
])

# Step 6: Run the app
if __name__ == "__main__":
    app.run(debug=True)
```

1. **Step 1: import libraries.** $\texttt{dash}$ for the app, $\texttt{dcc}$ (Dash core components, such as graphs) and $\texttt{html}$ (headings, divisions), $\texttt{plotly.express}$ as $\texttt{px}$ for charts, and $\texttt{pandas}$ as $\texttt{pd}$ for the data table. In Colab the libraries are first installed with $\texttt{!pip install dash plotly}$.
2. **Step 2: sample data.** A pandas DataFrame with two columns, Month and Sales.
3. **Step 3: line plot.** $\texttt{px.line}$ draws Sales against Month with the title "Sales Over Time".
4. **Step 4: initialise the app.** $\texttt{app = dash.Dash()}$ creates the dashboard application.
5. **Step 5: layout.** $\texttt{html.Div}$ holds an $\texttt{H1}$ title and a $\texttt{dcc.Graph}$ that shows the figure.
6. **Step 6: run.** $\texttt{app.run(debug=True)}$ starts a local web server; the dashboard opens in the browser (or inside Colab).

![What the dashboard shows. In the browser the Plotly chart is interactive: hovering shows exact values, and you can zoom.](../../images-shared/chart/7a29b2d449de4424.png) **Simple Sales Dashboard: Sales Over Time (Fig. 4.18)**

*What the dashboard shows. In the browser the Plotly chart is interactive: hovering shows exact values, and you can zoom.*

> **Note**
> The book's listing writes
>
> \texttt{from dash import dcc,}
>
> with the second name hidden; it must be
>
> \texttt{from dash import dcc, html}
>
> , because
>
> \texttt{html.Div}
>
> and
>
> \texttt{html.H1}
>
> are used. The listing above is corrected and was tested with Dash 3 (newer Dash uses
>
> \texttt{app.run}
>
> ; older examples show
>
> \texttt{app.run\_server}
>
> ).
>

> **In real life**
> Activity 4 of the book: a principal wants a dashboard of students' marks and attendance. Data collectors clean the data, designers plan the charts, graph makers build them with Plotly, and app builders assemble them with Dash.
>

## Glossary Predictive models, causal models and uses of machine learning

The book's glossary and ERQ 3 add some ideas that are not explained in the main text. They are collected here.

- **Predictive outcomes (predictive model)** — Forecast future events based on existing data patterns. The model answers "what will happen?" without needing to know why.
- **Causality (causal model)** — Shows cause-and-effect relationships: does changing X actually change Y? The model answers "why does it happen, and what if we change something?"
- **Model interpretation** — Helps us understand how a model makes decisions. It explains why the model gives certain predictions.

| Point | Predictive model | Causal model |
| --- | --- | --- |
| Question answered | What will happen next? | Why does it happen? What happens if we change X? |
| Based on | Patterns and correlations in past data | Cause-and-effect reasoning, experiments, hypothesis testing |
| Example | Predict next month's sales, spam or not spam, tomorrow's temperature | Does a breakfast programme cause higher attendance? Does exercise lower blood pressure? |
| Uses | Forecasting, recommendations, fraud alerts | Policy decisions, medicine, deciding which action to take |
| Limitation | Correlation is not causation; may fail if conditions change; can copy bias in data | Needs careful experiments or controlled data; hard and costly; hidden factors can mislead |

### Applications of machine learning

| Field | Use |
| --- | --- |
| Healthcare | Predicts disease outbreaks and helps diagnose conditions |
| Finance | Detects fraudulent transactions to protect accounts |
| Retail | Personalises shopping experiences for customers |
| Transportation | Optimises delivery routes to save time |
| Agriculture | Monitors crop health for better yields |
| Education | Tailors learning materials to individual needs |
| Entertainment | Recommends movies or songs based on user preferences |

## Formula sheet

**Accuracy**

$$ \text{Accuracy}=\dfrac{\text{Correct predictions}}{\text{Total predictions}}=\dfrac{TP+TN}{TP+TN+FP+FN} $$
TP: true positives, TN: true negatives, FP: false positives, FN: false negatives
Units: a fraction or percentage

**Precision**

$$ \text{Precision}=\dfrac{TP}{TP+FP} $$
Correct positive predictions out of all positive predictions
Units: a fraction or percentage

**Recall**

$$ \text{Recall}=\dfrac{TP}{TP+FN} $$
Correct positive predictions out of all actual positives
Units: a fraction or percentage

**F1 score**

$$ F1=2\cdot\dfrac{\text{Precision}\cdot\text{Recall}}{\text{Precision}+\text{Recall}} $$
Harmonic mean of precision and recall
Unit: a number from 0 to 1

**Mean**

$$ \bar{x}=\dfrac{\sum x}{n} $$
$\sum x$: sum of all values, $n$: number of values
same unit as the data

**Median position**

$$ \text{Median}=\left(\dfrac{n+1}{2}\right)^{\text{th}}\ \text{value of the ordered data} $$
For even $n$, take the mean of the two middle values
same unit as the data

**Range**

$$ \text{Range}=x_{\max}-x_{\min} $$
Highest value minus lowest value
same unit as the data

**Variance**

$$ \sigma^{2}=\dfrac{\sum (x-\bar{x})^{2}}{n} $$
$\bar x$: mean, $n$: number of values
square of the data unit

**Standard deviation**

$$ \sigma=\sqrt{\dfrac{\sum (x-\bar{x})^{2}}{n}} $$
Square root of the variance
same unit as the data

**Decision rule**

$$ \text{p-value}\le\alpha\Rightarrow \text{reject } H_0 $$
$\alpha$: significance level, usually 0.05
Unit: probabilities (0 to 1)

## Key terms

- **Data** — A collection of raw facts and figures collected from different sources.
- **Machine learning** — A method in which computers learn from existing data to make new decisions or predictions.
- **Machine learning model** — A model that learns from data to make decisions and improves as it gets more data.
- **Rule-based algorithm** — An algorithm that follows fixed instructions; it does not change unless someone deliberately updates it.
- **Structured data** — Data organised in tables with rows and columns, such as databases and spreadsheets.
- **Semi-structured data** — Data in a specific format but without a fixed schema, such as XML and JSON files.
- **Unstructured data** — Data without a predefined structure, such as text, images, audio, video and emails.
- **Nominal data** — Categorical data with no natural order, such as colour or gender.
- **Ordinal data** — Categorical data with a natural order, such as small, medium, large.
- **Model building** — Creating a mathematical or computational model that represents relationships between variables in data to make predictions or gain insights.
- **Feature engineering** — Selecting and transforming the most relevant data features to improve a model's performance.
- **Training data** — The main dataset used to teach a model to make predictions or decisions.
- **Test data** — A small portion of data kept aside to evaluate a trained model.
- **Test-train split** — Dividing data into training data (main portion) and test data (smaller portion), for example 70:30.
- **Validation set** — A separate part of the data used during training to check accuracy on unseen data.
- **Supervised learning** — Learning from labelled data where the correct output is given for each input; for example linear regression.
- **Unsupervised learning** — Learning from unlabelled data by finding patterns or groups on its own; for example K-Means clustering.
- **Reinforcement learning** — Learning by interacting with an environment and receiving rewards or penalties; for example Q-Learning.
- **Regression algorithm** — Predicts continuous values such as prices.
- **Classification algorithm** — Sorts data into categories.
- **Clustering algorithm** — Groups similar data points together.
- **Neural network** — An algorithm used for complex patterns and large data such as images and text.
- **Overfitting** — The model learns the training data too well, including noise, so it performs well on training data but poorly on new data.
- **Underfitting** — The model is too simple to capture the pattern, so it performs poorly on both training and new data.
- **Model assessment** — Evaluating a model's performance using measures like accuracy, precision and recall.
- **Accuracy** — The percentage of total predictions that are correct.
- **Precision** — Of the predictions made for a class, the fraction that are actually correct.
- **Recall** — Of all the actual positive cases, the fraction the model correctly identifies.
- **F1 score** — The harmonic mean of precision and recall; useful for imbalanced data.
- **Continuous learning** — The model keeps learning from new data so that it stays accurate over time.
- **Predictive outcomes** — Forecasts of future events based on existing data patterns.
- **Causality** — A cause-and-effect relationship between two events or factors.
- **Model interpretation** — Understanding how a model makes decisions and why it gives certain predictions.
- **Data visualization** — The graphical representation of information and data using charts, graphs and maps.
- **Dashboard** — A visual tool that displays data as charts, graphs and tables on one screen.
- **Dash** — A Python framework by Plotly for building interactive web dashboards.
- **Data storytelling** — Using visuals and narrative to communicate insights from data.
- **Clarity of purpose** — A data story has a clear goal or message.
- **Relevance** — The data and narrative are directly connected to the main topic.
- **Insight** — The deeper understanding a data story gives beyond plain facts.
- **Persuasion** — How well a data story convinces the audience to act or consider a view.
- **Formulating questions** — Asking focused questions that guide data exploration, then identifying and evaluating relevant data.
- **Descriptive statistics** — Techniques such as mean, median, mode, range, variance and standard deviation that summarise data.
- **Mean** — The average value of a dataset.
- **Median** — The middle value when data is ordered.
- **Mode** — The most frequent value in the data.
- **Range** — The difference between the highest and lowest values.
- **Variance** — The average of squared differences from the mean.
- **Standard deviation** — A measure of how spread out values are; the square root of the variance.
- **Percentile** — A value below which a given percentage of the data falls.
- **Histogram** — A chart that displays the frequency distribution of numerical data.
- **Hypothesis formulation** — Making an educated guess about a relationship between variables based on existing data or prior knowledge.
- **Null hypothesis ($H_0$)** — States there is no effect or relationship; differences are due to chance.
- **Alternative hypothesis ($H_1$)** — States there is a significant effect or relationship.
- **P-value** — Measures how likely the results are due to chance; a low value is strong evidence against $H_0$.
- **Significance testing** — A method to decide whether a result is due to chance or is statistically significant.
- **Significance level ($\alpha$)** — The threshold, usually 0.05, below which a p-value is called significant.
- **Test statistic** — A number measuring how much the data deviates from $H_0$.
- **Critical value** — The boundary value of the test statistic beyond which $H_0$ is rejected.
- **Confidence interval** — The range in which the true value likely falls, for example with 95% confidence.
- **Type I error** — Rejecting $H_0$ when it is actually true.
- **Type II error** — Failing to reject $H_0$ when it is actually false.
- **Power** — The ability of a test to detect an effect if one exists.
- **Sample size** — The number of observations; larger samples give more reliable results.

## Multiple choice questionsp. 121–122

### Q1

The spam filter is used to do which of the following tasks:

- A. It helps to delete all emails
- **B. It learns from past emails to identify spam emails** ← correct answer
- C. It increases the email storage capacity
- D. It marks all the emails to spam

**Why**

A spam filter is a machine learning model: it learns from the labels (spam or not spam) of past emails and uses the learned keywords to send similar new emails to the spam folder. It does not delete or mark all emails, and it has nothing to do with storage.

### Q2

Overfitting in a Machine Learning Model leads to:

- A. The model performs poorly on training data
- **B. The model performs well on training data but poorly on new data** ← correct answer
- C. The model performs equally well on all types of data
- D. The model does not generate results at all

**Why**

An overfitted model memorises the training data, including its noise, so it scores well on training data but poorly on new, unseen data. Poor performance on training data (A) is underfitting.

### Q3

The feature engineering involves:

- A. Collecting raw data
- **B. Transforming and selecting relevant data features** ← correct answer
- C. Testing the model's accuracy
- D. Calculating the significance of the model

**Why**

Feature engineering is the process of selecting and transforming the most relevant data features (such as size, colour and ear shape of animals) to improve a model's performance.

### Q4

What is precision in a Machine Learning Model?

- A. The percentage of total correct predictions
- **B. The measure of how many positive predictions are correct** ← correct answer
- C. The measure of how well the model identifies all actual positive cases
- D. The percentage of training data used

**Why**

Precision = TP / (TP + FP): of the predictions made for the positive class, how many are correct. Option A is accuracy and option C is recall.

### Q5

How does continuous learning impact a Machine Learning Model?

- A. It reduces the model's accuracy over time
- **B. It helps the model improve its performance by adapting to new data** ← correct answer
- C. It makes the model slower to process data
- D. It simplifies the model's decision-making process

**Why**

Continuous learning keeps the model learning from new data, so it stays accurate and improves its accuracy over time.

### Q6

How does storytelling enhance the communication of data insights?

- A. By focusing solely on statistical analysis
- **B. By using visuals and narrative to make data relatable and engaging** ← correct answer
- C. By ignoring complex data patterns
- D. By minimizing the use of charts and graphs

**Why**

Data storytelling combines charts and graphs with a narrative, which makes data relatable, engaging and memorable. It uses more visuals, not fewer.

### Q7 · 2026 Annual I, Set B, MCQ 7

Which of the following statements describe a Null hypothesis?

- A. It proposes that there is a significant effect or relationship between variables
- **B. It assumes that observed differences are due to random chance** ← correct answer
- C. It is the hypothesis that researchers want to disprove
- D. It is a statistical method used to measure variability

**Why**

The null hypothesis states there is no effect or relationship and assumes any observed difference is due to random chance. Option A describes the alternative hypothesis. Option C is tempting (researchers often hope to reject $H_0$), but it describes the researcher's aim, not what the null hypothesis states.

### Q8

In hypothesis testing P-Value indicates:

- A. The probability that the null hypothesis is true
- **B. The probability that the results are due to some random chance** ← correct answer
- C. The significance level for the test statistics
- D. The confidence interval for the hypothesis

**Why**

The book defines the p-value as a measure of how likely the results are due to chance. Option A is a common misconception: the p-value is calculated assuming $H_0$ is true, so it cannot be the probability that $H_0$ is true. The significance level ($\alpha$) is chosen before the test.

### Q9

Why is it important to use visuals effectively in hypotheses testing?

- A. To replace the need for statistical analysis
- **B. To present data in a more understandable manner and enhance communication** ← correct answer
- C. To make the data collection process easier
- D. To avoid need of a hypothesis formulation

**Why**

Visuals such as distribution graphs, test statistics and p-value charts help present the results of hypothesis testing clearly. They support the statistics; they do not replace them.

### Q10

In evaluating the credibility of a data story, which factor is least important?

- A. Source of data
- B. Clarity of the visual presentation
- **C. The time of day the data was collected** ← correct answer
- D. Relevance to the topic

**Why**

Credibility depends on the source of the data, its accuracy, clear presentation and relevance. The time of day the data was collected usually has nothing to do with whether the story can be trusted.

### Q11

A model shows 98% accuracy, but precision and recall are both below 60%. What is the most likely issue?

- A. The model is underfitting
- **B. The data is imbalanced** ← correct answer
- C. The model is overfitting
- D. Labels are missing in training data

**Why**

When one class is very common (for example 98% of cases are negative), a model can get high accuracy by mostly predicting the common class while doing badly on the rare class, so precision and recall are low. This is the sign of imbalanced data.

### Q12

A retail analyst wants to segment customers to discover hidden shopping patterns without any labeled categories. Which approach is most appropriate?

- A. Logistic regression
- **B. Clustering** ← correct answer
- C. Decision trees
- D. Linear regression

**Why**

With no labels, the task is unsupervised learning. Clustering (such as K-Means) groups similar customers together; the book gives customer segmentation as its example. The other three are supervised methods that need labels.

## Short response questions (SRQs)p. 122–123

### Q1 · 2026 Annual I, Set B, Q.2 (xi) OR · 3 marks

Explain what 'Feature Engineering' is and give an example related to image classification.

**Solution**

**Feature engineering** is the process of selecting and transforming the most relevant features (measurable properties) of the data so that a machine learning model performs better. Good features make the pattern easier for the model to learn; irrelevant features confuse it.

**Example (image classification):** to classify images of dogs, cats and horses, we list the common and distinct features of each animal, such as body size, colour, shape of the eyes, ears, nose and hair (fur). The model keeps data about the possible variations of these features, so that a sitting horse is not confused with a big standing dog.

### Q2 · 2026 Annual I, Set D, Q.2 (vi) OR · 3 marks

Describe the difference between 'Overfitting' and 'Underfitting' in Machine Learning.

**Solution**

| Overfitting | Underfitting |
| --- | --- |
| The model learns the training data too well, including its noise and irrelevant details. | The model is too simple and fails to capture the underlying pattern. |
| Very good on training data, poor on new, unseen data. | Poor on training data and poor on new data. |
| Cause: model too complex or too specific to the training set. | Cause: model too simple or has not learned enough. |
| Example: a student memorises past papers and fails when questions change. | Example: a student studies too little and fails every question. |

### Q3 · 3 marks

What is the purpose of 'Test Data' in evaluating a Machine Learning model?

**Solution**

**Test data** is a small portion of the dataset kept aside and **not shown to the model during training**. After training, the model is run on the test data and its answers are compared with the correct labels.

Its purpose is to check how well the model works on **new, unseen data**, which is what it will face in real use. It gives a fair measure of accuracy, precision and recall, and it shows problems such as overfitting (high training accuracy but low test accuracy). For example, from 100,000 animal images, 30,000 unseen images can be used as test data.

### Q4 · 3 marks

Define 'Model Assessment' and list two metrics used for it.

**Solution**

**Model assessment** is the evaluation of a trained machine learning model's performance, using measures such as accuracy, precision and recall, on data it has not seen before. It tells us whether the model is good enough to deploy.

- Accuracy: the percentage of all predictions that are correct, \dfrac{\text{correct predictions}}{\text{total predictions}} . If 80 of 100 new images are labelled correctly, accuracy is 80%.
- Precision: of the predictions made for a class, how many are correct, \dfrac{TP}{TP+FP} . (Recall, \dfrac{TP}{TP+FN} , and the F1 score are also used.)

### Q5 · 3 marks

What is the main goal of 'Data Visualization' in data analysis?

**Solution**

The main goal of **data visualization** is to represent data graphically (charts, graphs, maps, dashboards) so that **trends, patterns and outliers** can be seen and understood quickly.

It turns large tables of numbers into pictures the brain reads at a glance, helps the analyst explore the data, and communicates findings clearly to others, including **non-technical audiences**, so that better decisions can be made. For example, a line chart of monthly sales instantly shows in which month sales dropped.

### Q6 · 2026 Annual I, Set D, Q.2 (xiii) OR · 3 marks

What is 'Data Storytelling' and why is it important?

**Solution**

**Data storytelling** is the use of visuals (charts and graphs) together with a **narrative** to communicate insights from data. It usually has a relatable character, context data, an insight and a call to action.

**Importance:** it makes data relatable, engaging and memorable; it simplifies complex data; it highlights the key points for data-driven decisions; it shows the impact of data on real issues; and it bridges the gap between data and decision-making. Example: the story of Jameel, a 12th-grader with 78% class attendance, compared with 9th-graders at 90%, persuades the school to act.

### Q7 · 3 marks

How does continuous learning benefit a Machine Learning model?

**Solution**

**Continuous learning** means the model keeps learning from new data after it is first trained, instead of staying fixed.

- It keeps the model accurate when the real world changes (new trends, new behaviour).
- It improves accuracy over time , because every new example adds to what the model knows.
- It prevents the model from becoming out of date.

Example: a spam filter learns new spam words each time users mark new emails as spam, so it can catch new kinds of spam that did not exist at training time.

### Q8 · 2026 Annual I, Set B, Q.2 (vii) OR · 3 marks

Explain the term 'Test-Train Split' and its importance in model training.

**Solution**

A **test-train split** divides the dataset into two parts: **training data** (the main, larger portion used to teach the model) and **test data** (the smaller portion kept aside to evaluate it). A common ratio is 70:30 or 80:20.

**Importance:** it lets us measure the model on data it has never seen, which gives an honest estimate of real-world performance and exposes overfitting. The ratio must be chosen wisely: too little training data makes the model underfit, and (as the book states) too much training data with too small a test set leads to an overfitted model going unnoticed. Example: 70,000 of 100,000 animal images for training, 30,000 for testing.

### Q9 · 3 marks

How does the significance level affect hypothesis testing?

**Solution**

The **significance level** ($\alpha$) is the threshold, chosen before the test, for deciding whether a result is significant. Usually $\alpha=0.05$. If the p-value $\le\alpha$, we reject $H_0$; otherwise we fail to reject it.

**Effect:** $\alpha$ is also the risk of a Type I error (rejecting a true $H_0$). A smaller $\alpha$ (such as 0.01) makes the test stricter: fewer false alarms but a higher chance of missing a real effect (Type II error). A larger $\alpha$ (such as 0.10) does the opposite. Example: a p-value of 0.03 is significant at $\alpha=0.05$ but not at $\alpha=0.01$.

### Q10 · 3 marks

Describe how you would identify and mitigate bias in a published data story.

**Solution**

**Identify bias** by asking: Is the source named and credible? Is the sample large and representative? Are any groups or time periods left out (cherry-picking)? Does a chart use a truncated axis or loaded colours? Is a correlation presented as a cause?

**Mitigate bias** by using data from reliable sources, using a larger and representative sample, showing the complete data with clear labelled axes starting from zero, stating limitations, separating facts from opinion, and getting feedback from others (peer review) before publishing. Example: a claim based on 20 students of one city should be checked against national data.

### Q11 · 3 marks

What are the key steps in hypothesis testing and why are they important?

**Solution**

1. Formulate H_0 and H_1 .
2. Collect data and analyse it.
3. Calculate the test statistic.
4. Compare it with the critical value and find the p-value.
5. Decide to reject or not reject H_0 .
6. Interpret the findings and report them with visuals.

**Importance:** the steps make the investigation objective and repeatable. Clear hypotheses make the question testable; the test statistic and p-value give a fixed rule instead of opinion; and interpreting and reporting connect the result to the real question so that data-driven decisions can be made and checked by others.

### Q12 · 3 marks

Explain the role of standard deviation in understanding data variability.

**Solution**

**Standard deviation** ($\sigma$) measures how spread out the values are around the mean. It is the square root of the variance: $\sigma=\sqrt{\dfrac{\sum (x-\bar x)^2}{n}}$.

A **small** standard deviation means the values are close to the mean (consistent data); a **large** one means they are widely spread. It has the same unit as the data, so it is easy to interpret. Example: two classes both average 65 marks, but class A has $\sigma=3$ (all students similar) and class B has $\sigma=20$ (very mixed). The mean alone would hide this difference.

### Q13 · 3 marks

How can descriptive statistics be used to summarize a large data set effectively?

**Solution**

**Descriptive statistics** reduce thousands of values to a few meaningful numbers and charts:

- Central tendency (mean, median, mode) gives the typical value.
- Dispersion (range, variance, standard deviation) shows how spread out the values are.
- Frequency distribution (histograms, percentiles) shows the shape of the data and where most values lie.

Example: for the marks of 50,000 FBISE students, the mean, median, standard deviation and a histogram describe overall performance on one page. Such summaries give quick insight and help make informed decisions, including in machine learning models.

### Q14 · 3 marks

How does the concept of statistical significance support or challenge conclusions in experimental research? Explain with an example.

**Solution**

A result is **statistically significant** when it is unlikely to be due to chance (p-value below $\alpha$). Significance **supports** a conclusion by showing the effect is probably real; a non-significant result **challenges** it by showing the difference could be luck.

**Example:** people who exercised for six weeks showed an 8 mmHg drop in blood pressure. The p-value was 0.005, below 0.05, so $H_0$ ("exercise has no effect") is rejected: the conclusion that exercise lowers blood pressure is supported. If the p-value had been 0.4, the claim would be challenged, since such a drop could happen by chance.

### Q15 · 3 marks

How can data visualization bridge the gap between technical analysis and non-technical audiences? Explain with a real-world scenario.

**Solution**

Technical analysis produces tables, statistics and model outputs that non-technical people find hard to read. **Data visualization** turns these into simple charts, maps and dashboards, where a trend or comparison is visible at a glance, so the message is understood without statistics knowledge.

**Scenario:** a hospital analyst finds, using statistics, that dengue cases rise sharply two weeks after heavy rain. Instead of showing regression output, she shows the hospital board a line chart of rainfall and dengue cases over the year, with the peaks marked. The board immediately sees the pattern and approves extra beds and spraying before the monsoon.

## Extended response questions (ERQs)p. 123

### Q1 · 2026 Annual I, Set D, Q.4 · 8 marks

Discuss the differences between Machine Learning models and Rule-based Algorithms, including their advantages and limitations.

**Solution**

#### Machine learning models

A **machine learning model** learns from data to make decisions. It adapts and improves over time as it processes more data. Example: a spam filter that learns spam words from emails users have marked as spam.

#### Rule-based algorithms

A **rule-based algorithm** follows fixed instructions written by a person (if condition, then action). It does not change unless someone deliberately updates the rules. Example: "if the subject contains the word lottery, move the email to spam".

#### Differences

| Point | Machine learning | Rule-based |
| --- | --- | --- |
| Source of rules | Learned from data | Written by people |
| Adaptability | Adapts and improves with more data | Fixed until updated by hand |
| Problems | Complex, unexpected, unstructured | Simple, well-defined |
| Data needed | Large datasets | Little data |
| Transparency | Hard to interpret | Easy to explain |
| Resources | High computing power | Low resources, easy to implement |

#### Advantages of machine learning

- Handles complex and unstructured data such as images and text.
- Learns patterns automatically without explicit programming of every rule.
- Does not need expert knowledge or human intervention for every decision.
- Becomes more accurate as the dataset grows and keeps improving through continuous learning.

#### Limitations of machine learning

- Performs poorly if data is too little.
- Its decision-making is complex and cannot be easily interpreted.
- Needs significant computational resources.
- A too-complex model can overfit.
- Biased training data gives wrong results.

#### Advantages of rule-based algorithms

- Do not need large datasets; work with limited data.
- Consistent performance with the same set of rules.
- Need fewer resources and are easy to implement.

#### Limitations of rule-based algorithms

- Limited flexibility: cannot adapt to new data the rules did not expect.
- Give wrong results for unstructured or ambiguous data.
- Cannot learn from data.
- Many accumulated rules slow the system down.

#### Conclusion

Use a rule-based algorithm when the rules are clear, data is limited and decisions must be explained (for example calculating income tax). Use machine learning when patterns are complex and plenty of data is available (for example recognising faces or filtering spam).

### Q2 · 8 marks

Explain the process of model building in Machine Learning, including data collection, preprocessing, training, and evaluation.

**Solution**

#### Meaning

**Model building** is the process of creating a mathematical or computational model that learns relationships in data so that it can make predictions or decisions. It is done in steps, and the steps are repeated until the model is good enough. Example used throughout: a model that identifies images of dogs, cats and horses.

#### 1. Data collection

Data is collected from various sources: databases, files, sensors, the internet. For our example we gather a large set of animal images (say 100,000), each labelled cat, dog or horse. More and better-quality data lets the model learn better.

#### 2. Data preprocessing and feature engineering

Raw data is usually messy, so it is cleaned to make it suitable for analysis:

- Handling missing data: fill or remove missing values.
- Normalising values: bring numbers to a similar scale, for example pixel values from 0 to 255 to the range 0 to 1.
- Encoding categorical variables: convert labels such as cat, dog and horse into numbers.
- Feature engineering: select and transform the most relevant features, such as size, colour, ear and eye shape.

Then the data is split into training data and test data (for example 70:30), with a validation set used during training.

#### 3. Choosing an algorithm and training

A suitable algorithm is chosen for the problem: classification (our animal example), regression, clustering or another type. The algorithm is **trained** on the training data. During training it adjusts its parameters to reduce error and improve accuracy. Training may be supervised (labelled data), unsupervised or reinforcement learning.

#### 4. Evaluation

During training, performance is checked on a separate **validation set** to be sure the model works on unseen data. After optimisation, it is tested on the final **test dataset** using accuracy, precision, recall and F1 score. For example, if it labels 80 of 100 new images correctly, its accuracy is 80%. Evaluation also detects overfitting (good on training, poor on test) and underfitting (poor on both).

#### 5. Deployment and refinement

If results are satisfactory, the model is deployed for real-world use. If not, we return to earlier steps: collect more data, improve features or choose another algorithm. Every time the model reads data and calculates results, it keeps learning; repeated refinement and evaluation give a model that meets the needs of the application.

### Q3 · 8 marks

Compare and contrast 'Predictive Models' and 'Causal Models,' discussing their uses and limitations.

**Solution**

#### Predictive models

A **predictive model** forecasts future events or unknown values from patterns in existing data. It answers "what will happen?" and does not need to know why.

- Uses: forecasting sales, predicting exam marks from study hours (linear regression), spam detection, weather forecasts, fraud alerts, film and song recommendations.
- Limitations: it relies on correlation, not causation; it can fail when conditions change (for example a pandemic changes buying habits); it can copy bias present in the training data; complex models are hard to interpret.

#### Causal models

A **causal model** explains **cause-and-effect relationships**: whether changing one factor (the cause) actually changes another (the effect). It answers "why does it happen?" and "what will happen if we change X?"

- Uses: deciding policies and actions, for example whether a breakfast programme causes higher attendance, or whether exercise lowers blood pressure; testing medicines; judging the effect of a price change.
- Limitations: needs carefully designed experiments or controlled data and hypothesis testing; can be costly and slow; hidden (confounding) factors can give a false cause; ethical limits on experiments with people.

#### Comparison

| Point | Predictive model | Causal model |
| --- | --- | --- |
| Question | What will happen? | Why, and what if we change something? |
| Based on | Correlations and patterns in past data | Cause-and-effect reasoning and experiments |
| Goal | Accurate forecasts | Understanding and decision-making |
| Example | Ice-cream sales predict sunburn cases | Hot sun causes both ice-cream sales and sunburn |
| Strength | Works with large observational data, fast | Tells which action will change the outcome |
| Weakness | Correlation is not causation | Harder data and experiments needed |

#### Conclusion

Both are needed. A predictive model tells a shop that sales will rise next week; a causal model tells it whether a discount will be the reason. In the book's example, "increased study hours lead to better exam scores" is a causal hypothesis, while predicting marks from hours with linear regression is a predictive model.

### Q4 · 8 marks

Discuss how formulating good research questions influences the quality of data analysis. Provide an example of how a well-formulated question led to meaningful insights in a study.

**Solution**

#### Role of research questions

**Formulating questions** guides data exploration and analysis. A good research question decides what data to collect, which variables to measure, which analysis to use and how to judge the answer. Vague questions produce vague results; specific questions give accurate, useful insights.

#### How good questions improve quality

- Focus: the question points the analysis at specific insights and trends, so time is not wasted on irrelevant data.
- Choosing data: it identifies which datasets are relevant.
- Evaluation: we can check how well the data answers the question and compare new data with previous findings.
- Refinement: questions are refined after evaluation, which improves data quality.
- Testability: a precise question can be turned into null and alternative hypotheses.

#### Example: school breakfast programme

**Topic:** the impact of school breakfast programmes on student attendance.

1. **Questions:** Does taking part in a breakfast programme improve attendance? Which grade levels benefit most? Do students from low-income families improve more than their peers?
2. **Relevant datasets:** student attendance records, breakfast programme participation data, demographic data (grade level, family income).
3. **Evaluating data quality:** check for missing or inconsistent data; make sure attendance records are accurate and up to date; verify that participation data matches student records.
4. **Meaningful insight:** because the third question was specific, the analysis compared low-income participants with non-participants. Suppose it found their attendance rose from 80% to 90% while other students changed little. The school then targets the programme at low-income students, which is an informed, data-driven decision.

#### Conclusion

Effective question formulation drives meaningful analysis: good questions lead to better data, better evaluation and better decisions.

### Q5 · 2026 Annual I, Set B, Q.4 · 8 marks

Examine the process of hypothesis formulation and testing in a real-world context. How do null and alternative hypotheses guide research and decision-making? Illustrate with a relevant example.

**Solution**

#### Hypothesis formulation

**Hypothesis formulation** is making an educated guess about a relationship between variables, based on existing data or prior knowledge. It names an **independent variable** (the cause) and a **dependent variable** (the effect) and proposes how they are related. It is the starting point of an investigation.

#### Null and alternative hypotheses

- **Null hypothesis ( H_0 ):** there is no effect or relationship; any difference is due to random chance. It is the default assumption that must be challenged.
- **Alternative hypothesis ( H_1 ):** there is a significant effect or relationship. It is what the researcher wants to show.

#### How they guide research and decisions

- They turn a vague idea into a precise, testable statement.
- They decide what data must be collected and what counts as evidence.
- The test aims to reject H_0 . If the p-value is below the significance level ( \alpha=0.05 ), H_0 is rejected and H_1 is supported; otherwise we fail to reject H_0 .
- The conclusion leads to a decision: adopt, change or reject a policy or product.

#### Real-world example: exercise and blood pressure

1. **Question:** Can exercising for six weeks lower blood pressure?
2. **Hypotheses:** $H_0$: exercise does not affect blood pressure. $H_1$: exercise lowers blood pressure.
3. **Data:** blood pressure of people before and after six weeks of exercise; the average reduction was 8 mmHg.
4. **Test:** a statistical test gives p-value $=0.005$, only a 0.5% chance of such a drop by luck.
5. **Decision:** $0.005<0.05$, so reject $H_0$ and accept $H_1$.
6. **Use:** a doctor can confidently advise six weeks of exercise to patients with high blood pressure; a health department can start an exercise campaign.

#### Conclusion

Hypothesis formulation gives the question; $H_0$ and $H_1$ give the two possible answers; testing with data decides between them, so decisions are based on evidence rather than opinion.

### Q6 · 8 marks

Critique a published data story for its use of clarity and accuracy. Identify any misleading or biased elements and suggest improvements.

**Solution**

#### A published data story to critique

Suppose a news website publishes: "Online classes destroyed results! Pass rate crashed." It shows a bar chart with two bars, pass rate 78% in 2019 and 72% in 2021, with the y-axis starting at 70%, so the 2021 bar looks one third as tall as the 2019 bar. The data is from "a survey" of 50 students of one college. No source link is given.

#### Checking clarity

- Purpose is clear (online classes and results), but the message is exaggerated.
- The chart has no axis titles or units, and it does not say which exam or which students.

#### Checking accuracy and credibility

- Source is not named, so it cannot be checked.
- Sample of 50 students from one college is small and not representative of the country.
- Only two years are shown; 2020 and 2022 are missing (cherry-picking).

#### Misleading or biased elements

- Truncated y-axis makes a 6-point fall look like a crash.
- Causation claimed from correlation: many other factors changed in 2021 (illness, exam pattern, grading policy).
- Loaded words ("destroyed", "crashed") push the reader's emotions rather than the data.

#### Suggested improvements

- Name the source (for example the board's official results) and give the sample size.
- Use data from several colleges and all years 2018 to 2023 as a line chart.
- Start the y-axis at 0 and label axes with units.
- Use neutral wording: "Pass rate fell from 78% to 72%".
- Mention other possible causes and limitations; say that the data shows a link, not proof of cause.
- Ask peers to review the story before publishing.

After these changes the story scores well on the five criteria: clarity of purpose, accuracy and source credibility, relevance, insight and fair persuasion.

### Q7 · 2026 Annual I, Set B, Q.2 (iv) · 2026 Annual I, Set D, Q.2 (vii) OR · 8 marks

Explore the role of p-values in hypothesis testing. How do they help determine the significance of research findings, and what are their limitations?

**Solution**

#### Meaning of p-value

A **p-value** measures how likely the observed results are due to chance. It is the probability of getting a result at least as extreme as the observed one if the null hypothesis ($H_0$) were true.

#### Role in hypothesis testing

- It measures the strength of evidence against H_0 . A low p-value (such as 0.02) is strong evidence against H_0 ; a high p-value (such as 0.5) is weak evidence.
- It is compared with the significance level \alpha (usually 0.05). If p-value \le\alpha , reject H_0 : the result is statistically significant. If p-value >\alpha , fail to reject H_0 .
- It makes the decision objective, so conclusions rest on reliable evidence rather than opinion.

#### Examples

- Fertilizer: fertilized plants grew taller. A p-value of 0.02 means taller growth by chance is very unlikely, so the fertilizer probably helped. A p-value of 0.5 means the difference could easily be random.
- Coin: 7 heads in 10 tosses gives a p-value of about 0.17 for "7 or more heads", well above 0.05, so we cannot call the coin unfair.
- Exercise: an 8 mmHg drop in blood pressure with p-value 0.005 is significant, so exercise likely lowers blood pressure.

#### Limitations of p-values

- A p-value is not the probability that H_0 is true, and 1-p is not the probability that H_1 is true.
- It does not show the size or importance of an effect: with a huge sample, a tiny, useless effect can be significant.
- The cut-off 0.05 is a convention; 0.049 and 0.051 are almost the same evidence but give opposite decisions.
- It depends on sample size: small samples may miss real effects (Type II error).
- Testing many things and reporting only the significant ones (p-hacking) gives false findings.
- It says nothing about bias or poor data collection.

#### Conclusion

P-values are a useful tool to judge whether findings are significant, but they must be reported with the effect size, confidence interval, sample size and a clear description of the data.

### Q8 · 8 marks

Analyze the steps of simple hypothesis testing and their importance in validating research findings. How does each step contribute to drawing accurate conclusions?

**Solution**

#### Introduction

Simple hypothesis testing checks a claim with data in a fixed sequence of steps. Each step has a job, and skipping one can lead to a wrong conclusion. Example throughout: does drinking coffee improve productivity?

| Step | What is done | How it helps an accurate conclusion |
| --- | --- | --- |
| 1. Formulate hypotheses | $H_0$: coffee has no effect. $H_1$: coffee improves productivity. | Makes the question precise and testable; fixes what would count as evidence. |
| 2. Collect data and analyse | Measure productivity of a sample of coffee drinkers and non-drinkers. | A large, representative sample gives reliable evidence (sample size affects reliability and power). |
| 3. Calculate the test statistic | Compute, for example, a t-statistic. | Summarises how far the data deviates from $H_0$ in one number. |
| 4. Compare with the critical value | Is the statistic beyond the critical value? | Gives an objective boundary for rejecting $H_0$. |
| 5. Determine the p-value | Find the probability of such data if $H_0$ were true. | Measures the strength of evidence; compared with $\alpha=0.05$. |
| 6. Decide | Reject $H_0$ if p $\le 0.05$, otherwise fail to reject. | Gives a clear, rule-based conclusion and controls Type I error. |
| 7. Make data-driven decisions | For example, provide coffee in the office. | Turns the result into action. |
| 8. Interpret in context | Explain what the result means for productivity, including the confidence interval such as (5, 15). | Avoids over-claiming; considers practical importance and errors. |
| 9. Report with visuals | Charts of distributions, test statistic and p-value. | Lets others understand, check and repeat the study. |

#### Importance in validating research

Together the steps protect against the two errors: rejecting a true $H_0$ (Type I) and missing a real effect (Type II). They make research objective, repeatable and transparent, so findings can be trusted and used for decisions.

### Q9 · 8 marks

Discuss the challenges in ensuring data accuracy and relevance in a data story. How can these challenges be addressed to improve the credibility of the data story?

**Solution**

#### Why accuracy and relevance matter

A data story is only as credible as its data. **Accuracy** means the numbers are correct and come from credible sources. **Relevance** means the data and narrative are directly connected to the main topic. If either fails, the audience loses trust and may make wrong decisions.

#### Challenges

- Unreliable sources: data from unknown websites or social media may be wrong.
- Errors in data: missing values, duplicates, typing mistakes, outdated records.
- Sampling bias: a small or one-sided sample that does not represent the population.
- Misleading visuals: truncated axes, wrong chart type, 3-D effects that distort size.
- Cherry-picking and irrelevant data: choosing only data that supports the message, or adding impressive but unrelated numbers.
- Confusing correlation with causation.
- Storyteller bias: the writer's opinion shapes the story.

#### Solutions

- Use official and credible sources and cite them with dates.
- Clean and verify the data: check for missing or inconsistent values; cross-check with a second source.
- Use large, representative samples and state the sample size.
- Choose the right chart, label axes, start bar charts at zero.
- Keep every chart linked to the main question; remove unrelated data.
- State limitations and uncertainty honestly; say "linked to" rather than "caused" unless tested.
- Get peer review and audience feedback before publishing.

#### Example

A story on school attendance that uses current attendance registers (accurate, relevant), states the average 85%, compares grades 9 (90%) and 12 (78%) on a correctly scaled bar chart, and names the school records as its source is far more credible than one using a rumour or old data.

### Q10 · 8 marks

Evaluate how feedback can be used to refine data storytelling techniques. Provide examples of how constructive criticism can lead to more effective data presentations.

**Solution**

#### Role of feedback

**Feedback** is the response of the audience, teachers or peers to a data story. **Constructive criticism** points out specific weaknesses and suggests improvements. Using it, the storyteller refines the visuals, narrative and data until the story is clear, accurate, relevant, insightful and persuasive (the critique criteria of Activity 2).

#### How feedback is used

- Collect feedback through presentations, peer review, short surveys or comments.
- Analyse it: group comments under clarity, accuracy, relevance, insight and persuasion.
- Revise charts, wording and data according to the comments.
- Test again with a new audience and repeat.

#### Examples of constructive criticism leading to improvement

| Feedback received | Improvement made |
| --- | --- |
| "I could not understand what the chart shows." | Added a title, axis labels and units, and one sentence stating the main message. |
| "The bars look very different but the numbers are close." | Started the y-axis at zero, removing the exaggeration. |
| "Where did this data come from?" | Added the source, date and sample size under the chart. |
| "Too many charts, I lost the point." | Kept only the three charts that answer the main question. |
| "So what should we do?" | Added a clear call to action, as in the Jameel attendance story. |
| "A pie chart with 12 slices is hard to read." | Replaced it with a sorted bar chart. |

#### Conclusion

Feedback turns a first draft into an effective data presentation. Stories improved this way are easier to understand, more trustworthy and more likely to lead to action.

### Q11 · 8 marks

Discuss the challenges in ensuring data accuracy and relevance in a data story. How can these challenges be addressed to improve the credibility of the data story?

**Solution**

#### Why accuracy and relevance matter

A data story is only as credible as its data. **Accuracy** means the numbers are correct and come from credible sources. **Relevance** means the data and narrative are directly connected to the main topic. If either fails, the audience loses trust and may make wrong decisions.

#### Challenges

- Unreliable sources: data from unknown websites or social media may be wrong.
- Errors in data: missing values, duplicates, typing mistakes, outdated records.
- Sampling bias: a small or one-sided sample that does not represent the population.
- Misleading visuals: truncated axes, wrong chart type, 3-D effects that distort size.
- Cherry-picking and irrelevant data: choosing only data that supports the message, or adding impressive but unrelated numbers.
- Confusing correlation with causation.
- Storyteller bias: the writer's opinion shapes the story.

#### Solutions

- Use official and credible sources and cite them with dates.
- Clean and verify the data: check for missing or inconsistent values; cross-check with a second source.
- Use large, representative samples and state the sample size.
- Choose the right chart, label axes, start bar charts at zero.
- Keep every chart linked to the main question; remove unrelated data.
- State limitations and uncertainty honestly; say "linked to" rather than "caused" unless tested.
- Get peer review and audience feedback before publishing.

#### Example

A story on school attendance that uses current attendance registers (accurate, relevant), states the average 85%, compares grades 9 (90%) and 12 (78%) on a correctly scaled bar chart, and names the school records as its source is far more credible than one using a rumour or old data.

**Note.** This question is printed twice in the book (it repeats Q.9). The same answer applies.

### Q12 · 8 marks

Evaluate how feedback can be used to refine data storytelling techniques. Provide examples of how constructive criticism can lead to more effective data presentations.

**Solution**

#### Role of feedback

**Feedback** is the response of the audience, teachers or peers to a data story. **Constructive criticism** points out specific weaknesses and suggests improvements. Using it, the storyteller refines the visuals, narrative and data until the story is clear, accurate, relevant, insightful and persuasive (the critique criteria of Activity 2).

#### How feedback is used

- Collect feedback through presentations, peer review, short surveys or comments.
- Analyse it: group comments under clarity, accuracy, relevance, insight and persuasion.
- Revise charts, wording and data according to the comments.
- Test again with a new audience and repeat.

#### Examples of constructive criticism leading to improvement

| Feedback received | Improvement made |
| --- | --- |
| "I could not understand what the chart shows." | Added a title, axis labels and units, and one sentence stating the main message. |
| "The bars look very different but the numbers are close." | Started the y-axis at zero, removing the exaggeration. |
| "Where did this data come from?" | Added the source, date and sample size under the chart. |
| "Too many charts, I lost the point." | Kept only the three charts that answer the main question. |
| "So what should we do?" | Added a clear call to action, as in the Jameel attendance story. |
| "A pie chart with 12 slices is hard to read." | Replaced it with a sorted bar chart. |

#### Conclusion

Feedback turns a first draft into an effective data presentation. Stories improved this way are easier to understand, more trustworthy and more likely to lead to action.

**Note.** This question is printed twice in the book (it repeats Q.10). The same answer applies.

## Important exam questions (not in the exercise)

Likely FBISE questions on this unit that the book's exercise does not ask directly, fully answered.

### Q1 · 3 marks

Define data. Differentiate between structured, semi-structured and unstructured data with examples.

**Solution**

**Data** is a collection of raw facts and figures collected from different sources.

| Structured | Semi-structured | Unstructured |
| --- | --- | --- |
| Organised in rows and columns (tables) | Organised in a specific format but with no fixed schema | No predefined structure |
| Easy to search and count | Partly searchable using tags or keys | Hard to search directly |
| Spreadsheets, databases, CSV files | XML and JSON files | Videos, emails, web pages, images, audio |

### Q2 · 3 marks

Differentiate between nominal and ordinal data with examples.

**Solution**

Both are types of **categorical data** (data with discrete values or labels).

- Nominal data has categories with names only and no natural order . Examples: gender (male, female), colour (red, green, blue), city. We cannot say one category is greater than another.
- Ordinal data has categories with a natural order or rank , although the gaps between levels are not fixed numbers. Examples: small, medium, large; low, high; class position 1st, 2nd, 3rd.

So we can sort ordinal data, but sorting nominal data has no meaning.

### Q3 · 3 marks

What is reinforcement learning? Give one algorithm and one application.

**Solution**

**Reinforcement learning** is a type of machine learning in which a model (an agent) learns by **interacting with an environment**. After each action it receives feedback as a **reward** (for a good action) or a **penalty** (for a bad one), and it gradually learns the actions that give the most reward.

**Algorithm:** Q-Learning. **Applications:** game playing, where a program learns to win by playing many games, and robotic navigation, where a robot learns to reach a goal without hitting obstacles.

### Q4 · 3 marks

A model is tested on 100 images for the class Cat: TP = 40, FP = 10, FN = 20, TN = 30. Calculate its accuracy, precision, recall and F1 score.

**Solution**

1. Accuracy: correct predictions (TP + TN) out of all 100. $\text{Accuracy}=\dfrac{40+30}{100}=0.70=70\%$
2. Precision: correct Cat predictions out of all Cat predictions (40 + 10 = 50). $\text{Precision}=\dfrac{40}{40+10}=0.80$
3. Recall: correct Cat predictions out of all real cats (40 + 20 = 60). $\text{Recall}=\dfrac{40}{40+20}=0.67$
4. F1 score: harmonic mean of precision and recall. $F1=2\cdot\dfrac{0.80\times0.667}{0.80+0.667}=0.73$

The model is right 70% of the time; when it says Cat it is right 80% of the time, but it finds only two thirds of the real cats.

\text{Accuracy}=70\%,\ \text{Precision}=0.80,\ \text{Recall}=0.67,\ F1=0.73

### Q5 · 3 marks

What is the F1 score? Why is it preferred over accuracy for imbalanced data?

**Solution**

The **F1 score** is the harmonic mean of precision and recall: $F1=2\cdot\dfrac{\text{Precision}\cdot\text{Recall}}{\text{Precision}+\text{Recall}}$. It gives one number (0 to 1) that is high only when **both** precision and recall are high.

In **imbalanced data** one class is much larger. If only 20 of 1000 patients have a disease, a model that always says "healthy" is 98% accurate but finds no patient, so its recall and F1 are 0. Accuracy hides the failure; F1 exposes it.

### Q6 · 3 marks

Differentiate between Type I and Type II errors with an example.

**Solution**

| Type I error | Type II error |
| --- | --- |
| Rejecting $H_0$ when it is actually true | Failing to reject $H_0$ when it is actually false |
| A false alarm: we find an effect that is not there | A miss: we fail to find an effect that is there |
| Its probability equals the significance level $\alpha$ | Reduced by increasing the sample size (more power) |
| Coffee example: concluding coffee improves productivity when it does not | Coffee example: concluding coffee has no effect when it actually improves productivity |

### Q7 · 3 marks

What is a confidence interval? Explain with an example.

**Solution**

A **confidence interval** is the range of values in which the true value (for example the true average effect) is likely to fall, together with a confidence level such as 95%. It estimates the true value instead of giving only one number.

**Example:** in the coffee study, the 95% confidence interval for the average productivity increase is (5, 15). This means we are 95% confident that the true increase lies between 5 and 15 units. Because the interval does not include 0, the data suggests coffee does improve productivity. A narrower interval (from a larger sample) gives a more precise estimate.

### Q8 · 3 marks

What is meant by the power of a test? How does sample size affect it?

**Solution**

The **power** of a test is its ability to detect an effect if one really exists, that is, the probability of correctly rejecting a false $H_0$. High power means a low chance of a Type II error.

A **larger sample size** increases power, because random variation averages out and a real effect stands out more clearly. For example, testing coffee on 1000 people is much more likely to detect a real productivity increase than testing it on 10 people, and gives more reliable results.

### Q9 · 3 marks

Define test statistic and critical value. How are they used to reach a decision?

**Solution**

A **test statistic** is a number calculated from the sample data that measures how much the data deviates from the null hypothesis (for example a t-statistic). A **critical value** is the boundary value, set by the significance level $\alpha$, that separates the \"reject $H_0$\" region from the \"fail to reject\" region.

**Decision:** if the test statistic falls beyond the critical value (in the rejection region), the result is significant and $H_0$ is rejected. If it lies between the critical values, we fail to reject $H_0$. For a two-sided test at $\alpha=0.05$ with a normal distribution, the critical values are $\pm1.96$.

### Q10 · 3 marks

Differentiate between independent and dependent variables with the help of a hypothesis.

**Solution**

- Independent variable: the factor that is changed or chosen by the researcher; it is the possible cause .
- Dependent variable: the factor that is measured; it is the possible effect , and its value depends on the independent variable.

**Example hypothesis:** "Increased study hours lead to better exam scores for students." Here **study hours** is the independent variable and **exam score** is the dependent variable. The hypothesis proposes a cause-and-effect relationship between them, which can be checked with hypothesis testing.

### Q11 · 3 marks

Name any three tools used for data visualization and state the use of each.

**Solution**

- Matplotlib (Python library): draws charts such as line, bar and scatter plots from code; used in the study hours vs marks program.
- Seaborn (Python library): makes attractive statistical charts easily on top of Matplotlib.
- Plotly and Dash (Python): Plotly creates interactive charts; Dash builds them into web dashboards.
- R: a language that is especially good at statistical graphics.
- SQL: not a charting tool itself, but used to get the required data from databases before visualising it.

The right tool depends on the task and the skill level of the user.

### Q12 · 3 marks

What is a dashboard? Name the Python framework used to create it.

**Solution**

A **dashboard** is a visual tool that displays data on one screen as charts, graphs, tables and key numbers (KPIs), so that the current situation and trends can be understood at a glance and decisions can be made quickly. Example: a school dashboard showing marks and attendance of each class.

In Python, dashboards are made with **Dash**, a framework developed by **Plotly**. Plotly creates the interactive charts, Dash creates the web page layout ($\texttt{html.Div}$, $\texttt{html.H1}$, $\texttt{dcc.Graph}$), and $\texttt{app.run()}$ starts the dashboard in a browser.

### Q13 · 3 marks

Differentiate between classification, regression and clustering algorithms.

**Solution**

| Classification | Regression | Clustering |
| --- | --- | --- |
| Sorts data into categories (labels) | Predicts a continuous numerical value | Groups similar data points together |
| Supervised (needs labels) | Supervised (needs labels) | Unsupervised (no labels) |
| Example: cat, dog or horse; spam or not spam | Example: house price, temperature, marks from study hours | Example: customer segmentation with K-Means |

### Q14 · 3 marks

Why are neural networks suitable for unstructured data such as images?

**Solution**

**Unstructured data** (images, audio, video, text) has no rows and columns, and its patterns are very complex. In a cat image the model must deal with colours, shapes, textures, the position of the cat and the angle of the picture.

**Neural networks** can learn such complex patterns directly from large amounts of data, without a person listing every rule. They can also be trained on huge datasets (for example millions of social media posts on COVID-19) in parallel using powerful computers and GPUs. Traditional algorithms such as regression suit structured data instead.

### Q15 · 3 marks

Find the range, variance and standard deviation of the data 4, 8, 6, 5, 7.

**Solution**

1. Range: highest minus lowest. $8-4=4$
2. Mean of the 5 values (sum 30). $\bar x=\dfrac{30}{5}=6$
3. Squared differences from the mean: $(4-6)^2=4$, $(8-6)^2=4$, $(6-6)^2=0$, $(5-6)^2=1$, $(7-6)^2=1$; their sum is 10. $\sum (x-\bar x)^2=10$
4. Variance is the average of the squared differences. $\sigma^2=\dfrac{10}{5}=2$
5. Standard deviation is the square root of the variance. $\sigma=\sqrt{2}=1.41$

\text{Range}=4,\ \sigma^2=2,\ \sigma\approx1.41

### Q16 · 3 marks

What are percentiles and histograms? How do they describe data?

**Solution**

A **percentile** is a value below which a given percentage of the data falls. If a student's mark is at the 90th percentile, 90% of students scored below it. Percentiles show a value's position within the whole data (the median is the 50th percentile).

A **histogram** is a bar chart of the **frequency distribution** of numerical data: the x-axis is divided into classes (such as 60 to 70 marks) and each bar's height shows how many values fall in that class. It shows the shape of the data, where most values lie, the spread and any outliers.

### Q17 · 3 marks

How is machine learning different from human learning?

**Solution**

Both learn from experience, but in different ways (Fig. 4.5):

- Machine learning learns from a large number of samples with labels (this image: dog; this image: cat). It needs thousands of examples and finds numerical patterns in them.
- Human learning uses a few examples , descriptions and diagrams (a dog has long ears and a black nose) and comparisons (a dog next to a cat). Humans can learn a new concept from very few examples and use common sense.

A machine can, however, process far more data, much faster and without getting tired.

### Q18 · 8 marks

Explain supervised, unsupervised and reinforcement learning. Give one algorithm and one real-life example of each.

**Solution**

A machine learning model can be trained in three common ways. They differ in the kind of data and feedback the model receives.

#### 1. Supervised learning

The model is trained on **labelled data**: every input comes with the correct output. The model learns the mapping from inputs to outputs and then predicts outputs for new inputs.

- Algorithm: Linear Regression (predicts continuous values); classification algorithms for categories.
- Example: predicting marks from study hours; classifying images as cat, dog or horse; spam filtering from emails labelled spam or not spam.

#### 2. Unsupervised learning

The data is **unlabelled**. The model tries to find patterns, structure or groups in the data on its own.

- Algorithm: K-Means Clustering, which groups similar data points together.
- Example: customer segmentation: a shop groups customers by buying habits (budget buyers, weekend shoppers, big spenders) without being told the groups.

#### 3. Reinforcement learning

The model (agent) learns by **interacting with an environment**. It tries actions and receives **rewards** for good actions and **penalties** for bad ones, and learns the strategy that maximises its total reward.

- Algorithm: Q-Learning.
- Example: a program learning to play a game by playing it many times; a robot learning to move through a room without hitting obstacles.

#### Comparison

| Point | Supervised | Unsupervised | Reinforcement |
| --- | --- | --- | --- |
| Data | Labelled | Unlabelled | Experience from environment |
| Feedback | Correct answer for each example | None | Reward or penalty |
| Goal | Predict label or value | Find groups or patterns | Maximise reward |
| Algorithm | Linear regression | K-Means | Q-Learning |

The choice depends on the problem and the available data: labels available means supervised; no labels means unsupervised; learning by trial and error means reinforcement learning.

### Q19 · 8 marks

Explain accuracy, precision, recall and F1 score with formulas. Write a Python program to calculate them from actual and predicted labels.

**Solution**

#### Four outcomes

For a positive class such as Cat: **TP** (predicted Cat, is a cat), **FP** (predicted Cat, is not a cat), **TN** (predicted Not Cat, is not a cat), **FN** (predicted Not Cat, is a cat).

#### Measures

- Accuracy =\dfrac{TP+TN}{TP+TN+FP+FN} : the percentage of all predictions that are correct; how often the model is right overall.
- Precision =\dfrac{TP}{TP+FP} : of the predictions made for the class, how many are correct (quality of positive predictions).
- Recall =\dfrac{TP}{TP+FN} : of the actual positive cases, how many the model found (ability to find all relevant instances).
- F1 score =2\cdot\dfrac{\text{Precision}\cdot\text{Recall}}{\text{Precision}+\text{Recall}} : harmonic mean of the two; useful for imbalanced data.

#### Program

The program compares 10 actual labels with the model's predictions, counts the four outcomes for Cat with an if-elif chain, and applies the formulas.

```python
# Accuracy, precision, recall and F1 score for the class "Cat"
actual    = ["Cat", "Cat", "Dog", "Cat", "Horse", "Dog", "Cat", "Horse", "Dog", "Cat"]
predicted = ["Cat", "Dog", "Cat", "Cat", "Horse", "Dog", "Cat", "Cat", "Dog", "Cat"]

tp = fp = fn = tn = 0
for a, p in zip(actual, predicted):
    if p == "Cat" and a == "Cat":
        tp += 1          # said Cat, really Cat
    elif p == "Cat" and a != "Cat":
        fp += 1          # said Cat, but not a Cat
    elif p != "Cat" and a == "Cat":
        fn += 1          # missed a real Cat
    else:
        tn += 1          # said Not Cat, really Not Cat

correct = sum(1 for a, p in zip(actual, predicted) if a == p)
accuracy = correct / len(actual)
precision = tp / (tp + fp)
recall = tp / (tp + fn)
f1 = 2 * precision * recall / (precision + recall)

print("TP =", tp, " FP =", fp, " FN =", fn, " TN =", tn)
print("Accuracy  =", round(accuracy, 2))
print("Precision =", round(precision, 2))
print("Recall    =", round(recall, 2))
print("F1 score  =", round(f1, 2))
```

**Output**
```text
TP = 4  FP = 2  FN = 1  TN = 3
Accuracy  = 0.7
Precision = 0.67
Recall    = 0.8
F1 score  = 0.73
```

#### Interpretation

Accuracy 0.7 means 7 of 10 images were labelled correctly. Precision 0.67 means 2 of the 6 "Cat" predictions were wrong. Recall 0.8 means the model found 4 of the 5 real cats. F1 of 0.73 summarises both. Because accuracy can mislead on imbalanced data, all four measures are reported together during model assessment.

### Q20 · 8 marks

Write a Python program to find the mean, median, mode, range, variance and standard deviation of the marks of 10 students. Explain each measure.

**Solution**

#### Program

```python
# Descriptive statistics of the marks of 10 students
import statistics as st

marks = [45, 50, 55, 60, 60, 65, 70, 75, 80, 90]

print("Mean     =", st.mean(marks))
print("Median   =", st.median(marks))
print("Mode     =", st.mode(marks))
print("Range    =", max(marks) - min(marks))
print("Variance =", st.pvariance(marks))
print("Std dev  =", round(st.pstdev(marks), 2))
```

**Output**
```text
Mean     = 65
Median   = 62.5
Mode     = 60
Range    = 45
Variance = 175
Std dev  = 13.23
```

#### Explanation of each measure

- Mean (average): sum of values divided by their number, \bar x=\dfrac{650}{10}=65 . It uses every value but is pulled by extreme values.
- Median: the middle value of the ordered data. With 10 values it is the average of the 5th and 6th values, (60+65)/2=62.5 . It is not affected by extreme values.
- Mode: the most frequent value, 60 (it occurs twice). Useful for categorical data too.
- Range: highest minus lowest, 90-45=45 . Simple, but depends only on two values.
- Variance: average of squared differences from the mean, \sigma^2=\dfrac{1750}{10}=175 . \texttt{pvariance} divides by n , as in the book's definition.
- Standard deviation: square root of the variance, \sqrt{175}=13.23 marks. It shows that marks typically lie about 13 marks from the mean.

#### Notes on the code

- \texttt{import statistics as st} loads Python's built-in statistics module.
- \texttt{max} and \texttt{min} give the highest and lowest values for the range.
- \texttt{round(..., 2)} keeps two decimal places.
- \texttt{st.variance} and \texttt{st.stdev} (sample versions) divide by n-1 and would give 194.44 and 13.94; the population versions match the definitions in this unit.

Together, central tendency (mean, median, mode) and dispersion (range, variance, standard deviation) summarise the whole class in six numbers.

### Q21 · 8 marks

Write and explain the Python code that uses linear regression to visualize study hours against marks. What output does it produce?

**Solution**

#### Code

```python
# Import numpy library and give it a short name 'np'
# We use numpy to create and manage arrays (tables of numbers)
import numpy as np

# Import the 'pyplot' part of matplotlib and give it a short name 'plt'
# We use 'pyplot' to make graphs like scatter plots and lines
import matplotlib.pyplot as plt

# Import the LinearRegression class from sklearn's linear_model module
# We use it to create a machine learning model that can draw a straight line through points
from sklearn.linear_model import LinearRegression

# Step 1: Prepare the data (study hours and marks)
X = np.array([[1], [2], [3], [4], [5]])  # Input: hours studied
y = np.array([10, 20, 30, 40, 50])       # Output: marks obtained

# Step 2: Create and train the Linear Regression model
model = LinearRegression()
model.fit(X, y)

# Step 3: Predict the marks based on study hours
y_pred = model.predict(X)

# Step 4: Plot the actual points and the prediction line
plt.scatter(X, y, color='blue')          # Plot real data points in blue
plt.plot(X, y_pred, color='red')         # Plot the prediction line in red
plt.title('Study Hours vs Marks')        # Title of the graph
plt.xlabel('Hours Studied')              # X-axis label
plt.ylabel('Marks Obtained')             # Y-axis label
plt.show()                               # Show the final graph
```

#### Explanation

- Libraries: NumPy ( \texttt{np} ) creates arrays; Matplotlib's pyplot ( \texttt{plt} ) draws graphs; \texttt{LinearRegression} from scikit-learn is a machine learning model that fits a straight line through points.
- Step 1, data: \texttt{X} holds hours studied (1 to 5) as a column (2-D array, as scikit-learn needs); \texttt{y} holds marks (10 to 50).
- Step 2, training: \texttt{model = LinearRegression()} creates the model and \texttt{model.fit(X, y)} trains it. This is supervised learning because each input has its correct output.
- Step 3, prediction: \texttt{model.predict(X)} returns predicted marks for each input.
- Step 4, plotting: \texttt{scatter} plots actual points (blue), \texttt{plot} draws the prediction line (red), \texttt{title} , \texttt{xlabel} and \texttt{ylabel} label the graph, \texttt{show} displays it.

#### Output

A graph titled "Study Hours vs Marks" with Hours Studied (1 to 5) on the x-axis and Marks Obtained (10 to 50) on the y-axis. The five points lie on a straight rising line: every extra hour adds 10 marks.

![chart](../../images-shared/chart/8b8730a5de88700b.png)

Printing the model's learned values confirms this:

```python
# Train a Linear Regression model on study hours and marks, then print its predictions
import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3], [4], [5]])   # input: hours studied
y = np.array([10, 20, 30, 40, 50])        # output: marks obtained

model = LinearRegression()
model.fit(X, y)                           # the model learns the pattern from the data

print("Slope:", round(model.coef_[0], 2))
print("Intercept:", round(model.intercept_, 2))
y_pred = model.predict(X)
for hours, marks in zip(X.ravel(), y_pred):
    print(hours, "hours ->", round(marks, 1), "marks")
print("Predicted marks for 6 hours:", round(model.predict([[6]])[0], 1))
```

**Output**
```text
Slope: 10.0
Intercept: 0.0
1 hours -> 10.0 marks
2 hours -> 20.0 marks
3 hours -> 30.0 marks
4 hours -> 40.0 marks
5 hours -> 50.0 marks
Predicted marks for 6 hours: 60.0
```

The model has learned marks $=10\times$ hours, so it predicts 60 marks for 6 hours. This shows how machine learning and visualization work together: the model finds the pattern and the graph shows it.

### Q22 · 8 marks

What is a dashboard? Write Python code to create a simple sales dashboard using Dash and Plotly, and explain each step.

**Solution**

#### Dashboard

A **dashboard** is a visual tool that shows data as charts, graphs and tables on one screen, so that users can monitor information and spot trends quickly. **Dash** is a Python framework developed by Plotly for building interactive web dashboards; **Plotly** makes the interactive charts.

#### Code

```python
# Step 1: Import necessary libraries
# (in Google Colab first run: !pip install dash plotly)
import dash
from dash import dcc, html
import plotly.express as px
import pandas as pd

# Step 2: Create sample data (e.g., sales data over months)
data = pd.DataFrame({
    "Month": ["January", "February", "March", "April", "May"],
    "Sales": [100, 200, 150, 300, 250]
})

# Step 3: Create a simple line plot with Plotly
fig = px.line(data, x="Month", y="Sales", title="Sales Over Time")

# Step 4: Initialize the Dash app
app = dash.Dash()

# Step 5: Create the layout for the dashboard
app.layout = html.Div(children=[
    html.H1("Simple Sales Dashboard"),   # Title of the dashboard
    dcc.Graph(
        id="sales-graph",
        figure=fig                       # Display the line plot
    )
])

# Step 6: Run the app
if __name__ == "__main__":
    app.run(debug=True)
```

#### Explanation of the steps

- Step 1: import \texttt{dash} , the components \texttt{dcc} and \texttt{html} , \texttt{plotly.express} as \texttt{px} and \texttt{pandas} as \texttt{pd} . In Colab, install them first with \texttt{!pip install dash plotly} .
- Step 2: create sample data in a pandas DataFrame: months January to May and sales 100, 200, 150, 300, 250.
- Step 3: \texttt{px.line} creates a line chart of Sales against Month titled "Sales Over Time".
- Step 4: \texttt{dash.Dash()} initialises the app.
- Step 5: \texttt{app.layout} is an \texttt{html.Div} containing an \texttt{H1} heading "Simple Sales Dashboard" and a \texttt{dcc.Graph} that displays the chart.
- Step 6: \texttt{app.run(debug=True)} starts a web server; the dashboard appears in the browser. The \texttt{if \_\_name\_\_ == "\_\_main\_\_"} check runs the app only when the file is run directly.

#### Output

A web page headed "Simple Sales Dashboard" with an interactive line chart: sales rise from 100 in January to 200 in February, dip to 150 in March, peak at 300 in April and fall to 250 in May. Hovering shows exact values.

![chart](../../images-shared/chart/7c797b841114211a.png)

### Q23 · 8 marks

Explain the terms test statistic, confidence interval, Type I error, Type II error, power, significance level and sample size used in hypothesis testing, with the help of an example.

**Solution**

#### Example

**Question:** Does drinking coffee improve productivity? $H_0$: coffee has no effect on productivity. $H_1$: coffee improves productivity.

#### Terms

- Test statistic: a number that measures how much the data deviates from H_0 . We measure productivity of people who drink coffee and those who do not, and calculate a statistic such as the t-statistic. The larger it is, the stronger the evidence against H_0 .
- Confidence interval: the range where the true value likely falls. A 95% confidence interval of (5, 15) for the productivity increase means we are 95% confident the true increase is between 5 and 15.
- Type I error: rejecting H_0 when it is actually true, that is concluding coffee improves productivity when it does not.
- Type II error: failing to reject H_0 when it is actually false, that is concluding coffee has no effect when it actually does.
- Power: the ability to detect a real productivity increase if coffee really improves it. A larger sample increases power.
- **Significance level ( \alpha ):** the threshold for significance, set at 0.05. If p-value <0.05 , reject H_0 . It is also the probability of a Type I error we accept.
- Sample size: the number of people studied. 1000 people give more reliable results than 10 people.

| Decision | H_0 true | H_0 false |
| --- | --- | --- |
| Reject $H_0$ | Type I error | Correct (power) |
| Fail to reject $H_0$ | Correct | Type II error |

#### Summary

The test statistic measures deviation from $H_0$; the confidence interval estimates the true value; Type I and II errors come from wrong conclusions; power detects real effects; the significance level sets the threshold; and sample size affects reliability. Understanding these terms leads to accurate hypothesis tests and valid conclusions.

### Q24 · 8 marks

Describe the types of data used in data science and machine learning, with a description and example of each.

**Solution**

**Data** is a collection of raw facts and figures collected from different sources. The type of data decides how it is stored, visualised and which algorithm learns from it.

| Type | Description | Examples |
| --- | --- | --- |
| Numerical | Quantitative values that can be measured or counted | Marks, salary, age |
| Categorical | Discrete values or labels; nominal (no order) or ordinal (ordered) | Nominal: gender, colour. Ordinal: small, medium, large |
| Boolean | Only two values, 0 or 1 | True/False, Yes/No |
| Text | A sequence of characters | Reviews, feedback, descriptions |
| Time series | Values recorded over a long period in time order | Stock prices, weather data |
| Image | Pixel values | X-rays, ultrasound, photographs |
| Audio | Sound waves | Speech, music |
| Structured | Rows and columns (tables) | Spreadsheets, databases |
| Semi-structured | Specific format but no fixed schema | XML, JSON files |
| Unstructured | No predefined structure | Videos, emails, web pages |

#### Why the type matters

- Visualization: numerical data suits histograms and scatter plots; categorical data suits bar and donut charts; time series suits line charts.
- Algorithms: structured data suits traditional algorithms like regression and classification; unstructured data (images, text, audio) needs advanced algorithms such as neural networks.
- Preprocessing: categorical data must be encoded as numbers, numerical data may need normalising, and text must be broken into words before a model can learn from it.

## FBISE 2026 questions

Questions from the FBISE HSSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### 2026 Annual I, Set B, MCQ 7 · 1 mark

Which hypothesis assumes there is **no effect or relationship** between variables?

- **A. Null Hypothesis ($H_0$)** ← correct answer
- B. Cause-and-effect Hypothesis
- C. Alternative Hypothesis ($H_1$)
- D. Research Hypothesis

**Why**

The null hypothesis ($H_0$) states that there is no effect or relationship between the variables and that any observed difference is due to random chance. The alternative hypothesis ($H_1$) claims an effect exists.

### 2026 Annual I, Set B, MCQ 8 · 1 mark

Which type of learning uses labelled data?

- A. Self-Learning
- B. Reinforcement Learning
- C. Unsupervised Learning
- **D. Supervised Learning** ← correct answer

**Why**

In supervised learning the model is trained on labelled data, where the correct output is given for each input. Unsupervised learning uses unlabelled data, and reinforcement learning uses rewards and penalties.

### 2026 Annual I, Set B, Q.2 (i) OR · 1x3 = 3 marks

Write down any three advantages of machine learning.

**Solution**

One mark for each advantage:

- Handles complex and unstructured data: it can work with images, audio, text and large datasets that are too complex for fixed rules.
- Learns patterns automatically: it learns from data without explicit programming of every rule and does not need expert knowledge or human intervention for each decision.
- Improves with more data: it adapts to new data and becomes more accurate over time (continuous learning); for example a spam filter learns new spam words as users mark emails.

### 2026 Annual I, Set B, Q.2 (iv) · 3 marks

Briefly discuss the role of p-values in hypothesis testing.

**Solution**

A **p-value** measures how likely the observed results are due to chance, assuming the null hypothesis $H_0$ is true.

- Evidence: a low p-value (such as 0.02) is strong evidence against H_0 ; a high p-value (such as 0.5) is weak evidence and the result may be random.
- Decision: it is compared with the significance level \alpha=0.05 . If p-value \le 0.05 , H_0 is rejected and the result is statistically significant; otherwise we fail to reject H_0 .
- Example: plants given a new fertilizer grew taller. A p-value of 0.02 shows the extra growth is very unlikely to be chance, so the fertilizer probably works.

### 2026 Annual I, Set B, Q.2 (vii) OR · 3 marks

Briefly discuss the concept of a test-train split in model building.

**Solution**

A **test-train split** divides the dataset into two parts: **training data**, the main (larger) portion used to teach the model, and **test data**, the smaller portion kept aside and not shown during training, used to evaluate the model on unseen data.

A common ratio is 70:30 (or 80:20). For example, from 100,000 labelled images of cats, dogs and horses, 70,000 are used for training and 30,000 for testing. The ratio must be chosen wisely: with too little training data the model underfits, and (as the book states) with too much training data it overfits. The split gives an honest measure of real-world accuracy.

### 2026 Annual I, Set B, Q.2 (xi) OR · 1x3 = 3 marks

Why is feature engineering important in machine learning? Support your answer with three points.

**Solution**

**Feature engineering** is selecting and transforming the most relevant data features to improve a model's performance. It is important because:

- Improves accuracy: relevant features (size, colour, ear and eye shape of animals) make the pattern easy to learn, so predictions are more correct; a sitting horse is not confused with a big standing dog.
- Removes noise and reduces overfitting: dropping irrelevant features stops the model learning useless details.
- Makes training faster and data usable: fewer, cleaner features need less computation, and transforming data (normalising values, encoding categories as numbers) puts it into a form the algorithm can use.

### 2026 Annual I, Set B, Q.2 (xiii) OR · 1x3 = 3 marks

What are mean, median, and mode in descriptive statistics?

**Solution**

They are measures of central tendency, which describe the typical value of a dataset. Example data: 2, 3, 3, 5, 7.

- Mean: the average value: the sum of all values divided by their number, \bar x=\dfrac{\sum x}{n}=\dfrac{20}{5}=4 .
- Median: the middle value when the data is arranged in order. Here the 3rd of 5 values is 3. (For an even number of values, take the average of the two middle values.)
- Mode: the most frequent value in the data. Here 3 occurs twice, so the mode is 3.

### 2026 Annual I, Set B, Q.4 · 2+3 = 5 marks

Explain the process of hypothesis formulation. Discuss the role of the null and the alternative hypothesis with suitable example.

**Solution**

#### Process of hypothesis formulation (2 marks)

**Hypothesis formulation** is making an educated guess or assumption about a relationship between variables, based on existing data or prior knowledge. It is the starting point for investigating how certain factors might influence an outcome.

- Identify the research problem or question from observation or previous studies (literature review).
- Identify the independent variable (possible cause) and the dependent variable (effect).
- State the expected relationship as a clear, testable statement, for example "Increased study hours lead to better exam scores." This proposes a cause-and-effect relationship.
- Write it as a pair: null hypothesis H_0 and alternative hypothesis H_1 , ready for hypothesis testing with data.

#### Role of null and alternative hypotheses (3 marks)

- **Null hypothesis ( H_0 ):** states there is no effect or relationship; any difference is due to random chance. It is the default assumption that is tested and challenged.
- **Alternative hypothesis ( H_1 ):** states there is a significant effect or relationship. It is what the researcher wants to show.
- Role: they make the question testable and define what counts as evidence. Data is collected and a p-value is found. If p-value <\alpha (0.05), H_0 is rejected and H_1 is supported; otherwise we fail to reject H_0 .

#### Example

- Question: Does drinking coffee improve cognitive function in students?
- H_0 : drinking coffee has no effect on cognitive function. H_1 : drinking coffee improves cognitive function.
- Researchers compare students' cognitive function with and without coffee.
- If the data shows a significant improvement, H_0 is rejected and H_1 supported: coffee has a positive effect on cognitive function.

### 2026 Annual I, Set D, MCQ 6 · 1 mark

What does a low p-value indicate?

- **A. Strong evidence against $H_0$** ← correct answer
- B. Weak evidence against $H_0$
- C. Results due to chance
- D. Null hypothesis is always accepted

**Why**

A low p-value means the result is unlikely to be due to chance, which is strong evidence against the null hypothesis $H_0$. A high p-value gives weak evidence.

### 2026 Annual I, Set D, MCQ 7 · 1 mark

Which of the following best describes Machine Learning?

- A. Fixed instructions only
- B. Manual data organizing
- **C. Learn from data to decide** ← correct answer
- D. Store data in databases

**Why**

Machine learning is a method in which computers learn from existing data to make new decisions. Fixed instructions only (A) describes a rule-based algorithm.

### 2026 Annual I, Set D, Q.2 (iii) · 1.5+1.5 = 3 marks

What is the difference between supervised learning and unsupervised learning?

**Solution**

| Supervised learning | Unsupervised learning |
| --- | --- |
| Model is trained on **labelled data**: the correct output is given for each input. | Data is **unlabelled**: no correct outputs are given. |
| Learns to predict the label or value for new inputs. | Finds hidden patterns or groups on its own. |
| Used for classification and regression. | Used for clustering. |
| Example: Linear Regression to predict prices or temperatures; classifying emails as spam. | Example: K-Means Clustering for customer segmentation. |

### 2026 Annual I, Set D, Q.2 (iv) · 1.5+1.5 = 3 marks

What is the difference between a null hypothesis ($H_0$) and an alternative hypothesis ($H_1$)?

**Solution**

| Null hypothesis H_0 | Alternative hypothesis H_1 |
| --- | --- |
| States there is **no effect or relationship** between the variables. | States there **is a significant effect or relationship**. |
| Assumes observed differences are due to random chance. | Assumes differences are due to a real factor. |
| Default assumption that is tested; it is rejected or not rejected. | What the researcher wants to prove; supported when $H_0$ is rejected. |
| Example: drinking coffee has no effect on cognitive function. | Example: drinking coffee improves cognitive function. |

### 2026 Annual I, Set D, Q.2 (vi) OR · 1.5+1.5 = 3 marks

Explain briefly overfitting and underfitting in model building using machine learning?

**Solution**

**Overfitting (1.5):** the model learns the training data too well, including its noise and irrelevant details. It performs very well on training data but poorly on new, unseen data, because it has become too specific to the training set. Example: a student who memorises past papers word for word fails when questions change.

**Underfitting (1.5):** the model is too simple and fails to capture the underlying pattern in the data. It performs poorly on both training data and new data, because it has not learned enough. Example: fitting a flat line to data that clearly rises.

### 2026 Annual I, Set D, Q.2 (vii) OR · 1.5+1.5 = 3 marks

Briefly discuss the role of P-value in hypothesis testing with examples.

**Solution**

**Role (1.5):** the p-value measures how likely the results are due to chance if $H_0$ is true. A low p-value is strong evidence against $H_0$; a high p-value is weak evidence. It is compared with the significance level $\alpha=0.05$: if p-value $\le0.05$, reject $H_0$ (significant result); otherwise fail to reject it.

**Examples (1.5):** (1) Exercise for six weeks reduced blood pressure by 8 mmHg with p-value 0.005, below 0.05, so $H_0$ is rejected: exercise likely lowers blood pressure. (2) Fertilized plants grew taller; a p-value of 0.5 would mean the difference could easily be random, so the fertilizer may have had no real effect.

### 2026 Annual I, Set D, Q.2 (xiii) OR · 2+1 = 3 marks

What is meant by data storytelling? Give one example.

**Solution**

**Data storytelling (2):** the use of visuals (charts, graphs) combined with a narrative to communicate insights from data. It makes data relatable, engaging and memorable, simplifies complex data, highlights key points and bridges the gap between data and decision-making.

**Example (1):** a school's average attendance is 85%, with 9th grade at 90% and 12th grade at 78%. The story of Jameel, a 12th-grader who misses 5 days, shown with a bar chart of the grades, persuades the school to apply the 9th grade's successful practices to the 12th grade.

### 2026 Annual I, Set D, Q.4 · 2.5+2.5 = 5 marks

Explain the advantages and limitations of Machine Learning compared to Rule-Based algorithms. Provide at least two points for each.

**Solution**

A **machine learning model** learns from data to make decisions and improves as it gets more data. A **rule-based algorithm** follows fixed instructions written by people and changes only when the rules are updated.

#### Advantages of machine learning over rule-based algorithms (2.5)

- Handles complex and unstructured data such as images, audio and text, which cannot be described by simple rules.
- Learns patterns automatically without explicit programming of every rule and without expert intervention for each case.
- Adapts and improves as more data arrives (continuous learning), whereas rule-based systems need new rules for every new situation.
- Example: a spam filter learns new spam words; a fixed rule "subject contains lottery" misses new spam.

#### Limitations of machine learning compared with rule-based algorithms (2.5)

- Needs large datasets: it performs poorly when data is too little, while rule-based algorithms work with limited data.
- Hard to interpret: its decision-making is complex, while rules are easy to follow and explain.
- Needs significant computing resources , while rule-based systems are cheap and easy to implement.
- Risk of overfitting and bias: a too-complex model overfits, and biased training data gives wrong results; rule-based output is consistent for the same rules.

## Exam focus

1. Advantages and limitations of machine learning compared with rule-based algorithms. (long) Asked as a 5-mark Section C question (2026 Set D Q.4) and as a short question (Set B Q.2 (i) OR); also book ERQ 1. Go to answer
2. Explain hypothesis formulation and the role of the null and alternative hypotheses with an example. (long) 2026 Set B Q.4 (2+3); the difference between $H_0$ and $H_1$ was also Set D Q.2 (iv) and an MCQ in both sets. Go to answer
3. Role of p-values in hypothesis testing, with examples. (short) Appeared in both 2026 sets (Set B Q.2 (iv), Set D Q.2 (vii) OR) plus an MCQ on what a low p-value means. Go to answer
4. Overfitting and underfitting; test-train split; feature engineering. (short) Each was a 3-mark 2026 question (Set D Q.2 (vi) OR, Set B Q.2 (vii) OR, Set B Q.2 (xi) OR). Go to answer
5. Difference between supervised and unsupervised learning (and reinforcement learning). (short) 2026 Set D Q.2 (iii) and Set B MCQ 8 (labelled data). Go to answer
6. Accuracy, precision, recall and F1 score: definitions, formulas and a small calculation. (short) Two book exercise MCQs and SRQ 4 test these; a numerical from TP, FP, FN, TN is an easy 3 marks. Go to answer
7. Steps of model building in machine learning. (long) Book ERQ 2; the five-step process is the backbone of the machine learning half of the unit. Go to answer
8. Mean, median, mode and standard deviation. (short) 2026 Set B Q.2 (xiii) OR; book SRQs 12 and 13. Go to answer
9. Data storytelling: meaning, importance and an example; critiquing a data story. (short) 2026 Set D Q.2 (xiii) OR; four of the book's ERQs are on data stories. Go to answer
10. Steps of simple hypothesis testing and terms (Type I and II errors, significance level, power). (long) Book ERQ 8 and SRQs 9 and 11; a likely Section C question. Go to answer



---

# Computer Science, Class 12 — Applications of computer science

*Class 12 Computer Science, unit 5, book pages 126–158*


Part of **[Computer Science, Class 12](https://fbisefold.vercel.app/cs-12)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/cs-12/unit-5-applications-of-computer-science>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

This unit shows how new computing technologies can solve real problems of Pakistan. It covers the Internet of Things (IoT) in agriculture, energy, traffic, health, industry, homes and disasters; Blockchain for voting, health, banking and education; and cloud computing in many sectors. It then explains how neural networks and deep learning work and are trained, and ends with data sharing, data privacy and the policies that resolve conflicts between them.

### Learning outcomes (4)

- Design ideas of applications relevant to Pakistan using IoT, cloud computing and Blockchain.
- Describe deep learning and its applications.
- Assess policies that can help protect different stakeholders' interests.
- Evaluate scenarios with data sharing and privacy conflicts and suggest policy decisions that can help achieve acceptable compromises.

## 5.1 Internet of Things (IoT) · Often examined

You already use devices that talk to the Internet: a smartphone, a smart watch or a smart TV. The **Internet of Things (IoT)** takes this idea to ordinary objects. Fans, lights, water meters, cars, farm sensors and hospital beds are fitted with sensors and a network connection, so they can collect data, share it and act on it without a person doing every step.

- **Internet of Things (IoT)** — A network of physical devices having sensors (such as smartphones, smart watches, smart security systems, smart home appliances, smart TVs and smart doors) that are connected through the Internet so that they can communicate with each other.
- **Sensor** — A device that measures a physical quantity (temperature, humidity, gas level, water level, motion, heart rate) and turns it into data.
- **Actuator** — A device that acts on a command, for example a motor, a valve, a relay switch or an alarm.

The book says IoT has a big impact on modern society. In Pakistan it is at an early stage of planning and implementation. Using IoT in homes, offices, industries, the government and the private sector improves **productivity and efficiency**, and lets people do daily activities with convenience and comfort.

### How an IoT system works

Every IoT application, whether for a farm or a hospital, follows the same four-part flow shown below. The sensors collect data, a network carries it, the cloud stores and analyses it, and an application shows the result to people or sends a command back to an actuator.


![Four boxes from left to right: devices, network, cloud, application, with a dashed arrow from application back to devices for control commands.](images/unit-5-applications-of-computer-science-fig01.svg)

*Parts of an IoT system. Data flows from the devices to the application; commands flow back to the actuators.*


1. Devices (perception): sensors collect real-time data; actuators perform actions.
2. Network (connectivity): Wi-Fi, mobile data (4G/5G), Bluetooth or RFID carry the data to a gateway or central hub.
3. Cloud (processing): the data is stored and analysed, often with machine learning, to find patterns, predict events and raise alerts.
4. Application (user): a mobile app or web dashboard shows the results, sends alerts and lets the user control devices remotely.

### Why Pakistan needs IoT

- Enhanced automation: machines and appliances work with little human effort.
- Better control: devices can be monitored and controlled from anywhere.
- Comfort and convenience in homes and offices.
- Economical use of energy: lights, fans and air conditioners run only when needed, which matters in a country with costly electricity.

> **In the exam**
> Start any IoT answer with a one-line definition, then name the sensors used, how data reaches the cloud, and what benefit follows. Examiners give marks for Pakistan-specific benefits (smog in Lahore, floods, load-shedding, traffic in Karachi).
>

## 5.2 Designing IoT-based applications · Often examined

There are billions of Internet-connected devices in the world and the number is rising quickly. IoT connects devices, machines and people through the Internet, and this has produced new ideas in many industries. **Designing an IoT application** means using IoT technology inside an application built for a specific purpose. The book gives two designs that combine three technologies: IoT (to collect data), cloud computing (to store and analyse it) and Blockchain (to keep the records safe and honest).


![Sensors send data to a network hub, then to the cloud platform; the cloud sends results down to a dashboard and records down to a blockchain ledger.](images/unit-5-applications-of-computer-science-fig02.svg)

*The three-stage design used in both examples: IoT sensors, a cloud platform and a Blockchain ledger, joined to a user dashboard.*


### IoT-based air pollution monitoring

Big cities of Pakistan suffer serious air pollution from industrial emission, vehicle emission, brick kilns and seasonal crop burning. It causes respiratory and heart diseases. An IoT system joined with cloud computing and Blockchain works in three stages.

1. IoT-based real-time data collection using sensors. A network of IoT sensors is placed across a polluted region. They measure pollutants such as carbon monoxide ( CO ) and nitrogen dioxide ( NO_{2} ) and conditions such as temperature and humidity. The readings go by wireless communication (for example Wi-Fi) to a central network hub, which sends them to the cloud.
2. Cloud platform for data storage and processing. A cloud platform such as AWS or Google Cloud stores the massive amount of data, including historical data for trends and forecasts. Machine learning and data visualization calculate the Air Quality Index (AQI) in real time. When pollution crosses a set level the platform sends alerts and notifications, and it can predict future air quality from past patterns.
3. Blockchain for transparency and security. A Blockchain ledger stores the readings so they are tamper-proof and cannot be manipulated, which keeps the data honest and authentic.

Finally the three parts are joined by defining data formats, communication protocols and security measures, and a user-friendly web dashboard or mobile app shows air quality, trends and alerts.

### IoT-based flood management

Floods are common in some regions of Pakistan because rivers and lakes overflow after heavy rain. Lives and property are lost. A plan that improves **forecasting, monitoring and quick response** can reduce the damage. Joining IoT, cloud computing and Blockchain gives real-time monitoring, data analysis and secure information sharing, so that flood risk can be judged early, warnings can be given and the response can be planned.

1. IoT-based real-time data collection. Sensors in flood-prone areas monitor water level, rainfall, temperature, humidity, wind speed, wind direction and water temperature. Data is sent wirelessly to the cloud. This real-time collection is the core of the system.
2. Cloud computing for storage and processing. The cloud stores and analyses large volumes of flood data. Machine learning finds patterns and predicts flood risk. Computer vision and image processing make real-time maps of flood zones. When a reading crosses its upper limit, the cloud sends an alarm to the administrator for timely evacuation. Different agencies can coordinate through the same platform.
3. Blockchain for transparency and security. Blockchain keeps an immutable and transparent record of flood events. It can also track the movement of relief materials and the progress of recovery, so that aid reaches the people who need it.

> **Remember**
> Both designs use the same three stages:
>
> sensors collect
>
> (IoT),
>
> cloud analyses and alerts
>
> (cloud computing),
>
> ledger protects the record
>
> (Blockchain). Learn this pattern once and use it for any design question, for example smog, heatwave or dengue monitoring.
>

## 5.3.1–5.3.4 IoT applications in Pakistan: agriculture, smart grid, traffic and healthcare · Often examined

### Application of IoT in agriculture

Agriculture is the backbone of Pakistan's economy. The population is growing, so the demand for food is growing too. We need to move from traditional farming to **smart agriculture** based on IoT.

- Sensors observe real-time weather, so farmers have proper knowledge of the climate.
- Data on temperature, humidity, rainfall and soil condition makes farming more controlled, precise and efficient (for example, water is given only when the soil is dry).
- Drones monitor crop planting and crop health, spray fertilizer and pesticides, and help in irrigation.
- IoT-based farming reduces production cost and contributes to economic development.

### Application of IoT in smart grid

Electricity in Pakistan is costly, often short, and demand keeps rising. The ordinary grid (transmission lines, transformers, substations and power grids) can be turned into a **smart grid**: the same infrastructure, but with IoT devices that communicate with each other and with consumers.

- More reliable supply through better fault detection.
- Less wastage: consumers get feedback on their electricity use.
- It analyses production and predicts when a shortage may occur, so companies can act in advance.
- It can automatically reroute electricity when a fault occurs, avoiding blackout of a whole area, and helps restore power quickly.
- In peak hours the IoT application advises consumers to reduce consumption.
- It generates more accurate bills.

### Application of IoT in traffic management system

Traffic congestion in big cities grows with the population. Rush-hour jams waste fuel and time. A **smart traffic management system** uses IoT.

- Sensors and IoT devices at traffic lights, roads and highways collect real-time traffic data wirelessly and send it to traffic control rooms.
- Traffic flow is optimized, so congestion falls, road safety improves and the risk of accidents drops.
- Drivers and control rooms get real-time information about road conditions, congested areas and road hazards.
- Radio Frequency Identification (RFID) tags on cars open gated entrances automatically and save time.
- Surveillance cameras capture images of traffic rule violators so that authorities can take action.

### Application of IoT in healthcare industry

IoT combined with artificial intelligence (AI) is changing healthcare. This has produced the **Internet of Medical Things (IoMT)**: medical devices and wearables connected to the Internet. Heart problems, cancer and other diseases are increasing in Pakistan, so IoT-based healthcare should be used in all hospitals. It improves the productivity of doctors and the workflow of hospitals.

- Patients' critical data is collected and saved in the cloud; machine learning (ML) algorithms analyse it for patterns to diagnose disease and recommend medicines or tests.
- IoT devices track blood pressure, heart rate and oxygen level in real time.
- Smart wearables (smart watches, wristbands, rings, patches, eyeglasses, footwear, garments) allow remote patient monitoring at home, which saves hospital visits, time and money.
- Smart beds with sensors observe vital signs and alert the nurse or doctor when urgent attention is needed.
- Smart ambulances with sensors send the patient's critical data to the hospital during transport, so diagnosis and treatment can start inside the ambulance.

> **Common mistake**
> Remote patient monitoring at home is done with
>
> smart wearables
>
> , not smart beds. Smart beds are used inside hospitals. The book exercise MCQ tests exactly this.
>

## 5.3.5–5.3.8 IoT applications in Pakistan: manufacturing, homes, air pollution and disasters

### Application of IoT in manufacturing industry

IoT combined with AI is transforming manufacturing. Pakistan's industry can use it to improve efficiency, productivity and worker safety and to reduce production cost.

- Automation and optimization of manufacturing processes.
- A network of sensors communicates wirelessly, collects and shares data and coordinates production.
- Robots increase accuracy and speed; workflow runs with minimal human intervention.
- Robots, sensors, cameras and AI-based machine learning improve product quality and reduce defective products, so customers are more satisfied.
- Fewer workplace accidents, because robots do risky and heavy manual tasks.
- Lower product cost through automation, efficiency, less labour cost and lower energy use by machines.
- IoT combined with Blockchain gives an efficient supply chain of products.

### Application of IoT in homes

**Smart homes** are residences equipped with IoT-enabled home appliances connected to a central hub. The hub receives data from sensors and processes it to take decisions. Appliances such as TVs, ovens, washing machines, refrigerators, lights, fans, air conditioners and security cameras communicate wirelessly with each other and with the owner. Some IT companies in Pakistan already convert ordinary homes into smart homes.

- Convenient control of devices through a smartphone or web interface.
- Remote control and monitoring when the owner is away.
- Lower electricity bills: sensors detect whether a person is in the room and switch the lights or air conditioner on or off.
- Security: smart cameras, smart door locks and motion sensors alert the owner in real time.

### Application of IoT to control air pollution

Air pollution from industries, vehicles and homes is a serious issue in the metropolitan cities of Pakistan. It causes heart disease, lung cancer, eye irritation and allergic reactions of the throat and eyes. An IoT-based monitoring system collects data from many sensors in real time and processes it to forecast pollution, show trends and control it. This allows an intelligent and quick response for the health and safety of the community (for example warning people, closing polluting kilns or diverting traffic).

### Application of IoT in natural disaster management

Earthquakes, thunderstorms, floods and landslides after heavy rain are common in Pakistan. IoT helps to anticipate disasters and gives emergency responders the information they need, so that damage to infrastructure and loss of life are reduced.

- Real-time data collection and processing: IoT devices collect environmental data; the analysed data helps emergency authorities make the right decisions.
- Monitoring infrastructure: sensors embedded in dams, bridges and buildings monitor their condition, so action can be taken to protect them and save lives.
- Search and rescue: IoT with rescue robots and camera drones helps responders find and rescue people quickly after a disaster.

#### Pakistan National Disaster Management Authority (NDMA)

The **NDMA** makes and enforces national disaster policies at the federal and provincial levels. It works with government ministries, the Pakistan Army and United Nations organizations to coordinate disaster management, search and rescue and humanitarian operations in Pakistan and abroad.

The **Pak NDMA Disaster Alert mobile app** gives early warnings and advisories directly on users' phones. Its menu includes Pak NDMA alerts, hazard projections, safety guidelines and public service messages, and it shows alerts such as heatwaves and flash floods for each province. Its aim is to empower individuals and communities with vital information so that they can prepare for and respond to disasters.

> **In real life**
> In May 2024 the app warned users of heatwaves in Punjab and Sindh (shown in the book's Fig. 5.15). Warnings like this give people time to stay indoors, store water or move away from a river.
>

## 5.4 Blockchain · Often examined

Think of a register in which a class records who paid the fee. If one person keeps it, that person could change an entry. If every student keeps an identical copy and a new page can be added only when everyone agrees, cheating becomes almost impossible. This is the idea of **Blockchain**.

- **Blockchain** — A distributed ledger (database) of records or transactions that is shared among many network users. The ledger keeps growing as new records, called **blocks**, are added. Blocks are chained together using cryptography to increase security against fraud and to increase transparency.
- **Blockchain application** — A decentralized application developed on Blockchain technology.
- **Distributed ledger** — A database whose identical copies are kept by many computers (nodes) in a network instead of one central server.
- **Immutability** — The property that once data is recorded on the Blockchain it cannot be changed.

### How blocks are chained

Each block holds some data (for example votes or payments), a time stamp, its own **hash** and the hash of the previous block. A hash is a short code calculated from the block's contents by a cryptographic function; if even one character of the data changes, the hash changes completely.


![Three blocks in a row; each block's hash is linked by an arrow to the previous-hash field of the next block.](images/unit-5-applications-of-computer-science-fig03.svg)

*A chain of blocks. Block 2 stores the hash of Block 1, and Block 3 stores the hash of Block 2.*


Suppose someone changes the data in Block 2. Its hash changes, so it no longer matches the \"previous hash\" stored in Block 3, and the chain is broken. Also, all other nodes still hold the correct copy, so the false copy is rejected. That is why data on a Blockchain is **tamper-proof**.

### Features and benefits

- Decentralized: no single owner controls the records.
- Security: cryptography links the blocks, which protects against data fraud and reduces vulnerability to cyber attacks.
- Transparency: every user of the network can see the same records.
- Immutability: recorded data cannot be changed.
- Reliability: it gives reliable solutions across many industries (voting, health, banking, education, supply chain, land records).

> **Note**
> The idea of a hash and the previous-hash link is not written in the book, but it is the standard explanation of why blocks are \"chained together using cryptography\". It earns marks when a question says \"explain the concept of Blockchain\".
>

## 5.5 Blockchain applications in Pakistan · Often examined

### Application of Blockchain in voting

Pakistan's paper ballot system has faced allegations of rigging and manipulation. Blockchain can make voting secure and accurate. Each vote is recorded as a transaction on the ledger; because the ledger is **transparent and immutable**, no vote can be added, deleted or changed without detection. Voters can be confident that their vote is counted and the result is accurate. Blockchain voting can also be more efficient and cheaper.

### Application of Blockchain in healthcare

Hospitals in Pakistan and worldwide face data security problems. Blockchain can change the way healthcare data is stored. Sensitive medical data, diagnostic images and patient records are protected by **cryptographic algorithms** and **immutability**, which reduces the risk of data loss through unauthorized access and breaches. Patients get more privacy, and authorized doctors get transparent access to the records.

### Application of Blockchain in banking industry

Online banking has made transfers and transactions easy and reduced trips to banks and ATMs, but it has also exposed banks to data breaches and cyber threats. Blockchain integrated with cyber security makes the operation of banks more **secure, transparent, efficient and cost-effective** and helps eliminate financial fraud, because every transaction is recorded permanently on a shared ledger that cannot be secretly altered.

### Application of Blockchain in education

Degrees, diplomas and certificates are kept manually, so verification is slow and difficult and fake credentials are sometimes used. Keeping these records on a distributed ledger makes record-keeping efficient, secure and transparent, eliminates fake degrees and makes verification simple. Students' academic records and administrative processes also become more secure. Students gain complete control over their records, because they are saved on the Blockchain instead of on the servers of institutions.

**Summary of the book's four Blockchain applications**

| Sector | Problem in Pakistan | What Blockchain gives |
| --- | --- | --- |
| Voting | rigging and manipulation of paper ballots | transparent, immutable vote record; trust in result |
| Healthcare | data security and breaches | privacy, protected records, controlled access |
| Banking | data breaches, cyber threats, fraud | secure, transparent, low-cost transactions |
| Education | slow verification, fake degrees | instant verification, student control of records |

## 5.6 Cloud computing · Often examined

When you save photos on Google Drive or watch a film on YouTube, the files are not on your phone. They are on powerful servers owned by a company and reached through the Internet. This is **cloud computing**.

- **Cloud computing** — The use of hosted services such as servers, data storage, databases, networking and software over the Internet. The services are maintained by a **cloud service provider** and are available **on demand**.
- **Pay-as-you-go** — A billing method in which the user pays only for the cloud resources actually used.

Users can save data, files, images, videos and software on the cloud and access them from anywhere with a laptop, desktop, mobile phone or tablet connected to the Internet.

### Areas where cloud computing can be used in Pakistan

**Applications of cloud computing (book sections 5.6.1 to 5.6.8)**

| Area | How cloud computing helps |
| --- | --- |
| Government and public sector (5.6.1) | secure platform for easy storage, access and analysis of vast data; more informed and coordinated decisions; online services improve citizens' interaction with government |
| Banking (5.6.2) | removes the need for expensive on-premise IT infrastructure (cost saving); more personalized, efficient online services; helps prevent fraud and cyber attacks |
| Education (5.6.3) | streamlines enrolment, grade management and attendance; a Learning Management System (LMS) gives course material, assignments, assessments and announcements; online classes and training save cost |
| Businesses (5.6.4) | data and applications reachable from any location; staff stay up to date through mobile access; no need to own and maintain servers; cheaper cyber security |
| Transport (5.6.5) | intelligent transport systems; better fleet management, route planning and freight tracking; e-ticketing; mobile access improves collaboration |
| Healthcare (5.6.6) | doctors view, share and update medical records in real time; better treatment from full history; telemedicine by video conferencing; patients see reports online |
| Media and entertainment (5.6.7) | fast delivery of movies, songs and videos anywhere; platforms such as Netflix, YouTube and Spotify use the cloud |
| Software development (5.6.8) | on-demand storage and processing power; pay-as-you-go saves cost; add or remove resources as needed; real-time collaboration with tools such as Dropbox and Google Drive |

### Advantages of cloud computing (summary)

- Access anywhere, any time with an Internet connection.
- Lower cost: no need to buy and maintain servers; pay only for what is used.
- Scalability: resources can be increased or reduced on demand.
- Collaboration: many people can work on the same files in real time.
- Backup and security are handled by the provider.

> **Note**
> Beyond the book: cloud services are often grouped as
>
> SaaS
>
> (software as a service, for example Gmail),
>
> PaaS
>
> (platform as a service, for developers) and
>
> IaaS
>
> (infrastructure as a service, for example virtual servers on AWS). The main risk of cloud computing is that it needs a reliable Internet connection and the user depends on the provider for privacy.
>

## 5.7 Machine learning: the starting point

Neural networks and deep learning are different, but they are closely related. Both are subsets of **machine learning (ML)**, so we start there.

- **Machine learning (ML)** — A branch of artificial intelligence that teaches computers to learn from data inputs and experience, like humans, without direct (explicit) programming. ML algorithms train on data, recognize patterns in large databases and build models that automate decision-making and produce accurate output.

In ordinary programming a person writes the rules. In machine learning the computer is given many examples (data with the correct answers) and it finds the rules itself. For example, instead of writing rules for spam, we show the computer thousands of emails marked \"spam\" or \"not spam\" and it learns the pattern.

## 5.7.1 Neural networks · Often examined

The human brain has billions of **neurons** connected to each other. Each neuron receives signals, and if the signal is strong enough it passes a signal to the next neurons. A neural network copies this idea in a computer.

- **Neural network** — A simulation of the working of the human brain, based on the functioning of neurons. It is a network of neurons that receive and send information throughout the network to make predictions and solve complex problems in a human-like manner.
- **Neuron (node)** — A computational unit of a neural network.
- **Synapse** — The connection (small gap) between layers of a neural network that allows information to pass from one layer to the next.

### Layers of a neural network

A neural network processes information layer by layer. It has three kinds of layers of neurons (nodes).

- Input layer: one or more neurons. Each neuron receives raw data from the outside world (text, image, video, etc.) and represents one feature of the input data. The data is passed to the hidden layer.
- Hidden layers: one or more layers between the input and output layers. The number of hidden layers and the number of neurons in each depend on the complexity of the problem.
- Output layer: the final layer that produces the output (the final result). It can have one neuron or many. To classify an email as spam or not spam, one output neuron is enough; problems with several outputs need several output neurons.


![A neural network with 3 input neurons, two hidden layers of 4 neurons each, and 2 output neurons; every neuron is connected to every neuron in the next layer.](images/unit-5-applications-of-computer-science-fig04.svg)

*A neural network (book Fig. 5.28). Each line is a synapse connection carrying a weight.*


### What happens inside one neuron


![Three inputs x1, x2, x3 with weights w1, w2, w3 enter a neuron with bias b; the neuron outputs y = f(z).](images/unit-5-applications-of-computer-science-fig05.svg)

*One neuron multiplies each input by its weight, adds the bias, then applies the activation function.*


**Output of one neuron**

> z = w_{1}x_{1} + w_{2}x_{2} + ⋯ + w_{n}x_{n} + b, y = f(z)
>

x_{i}: inputs, w_{i}: weights, b: bias, z: weighted sum, f: activation function, y: output passed to the next layer.

- **Weights** — Numerical values associated with the connections between neurons. A weight decides how much influence one neuron's output has on the next neuron's input. Weights act as **coefficients** that increase or decrease the importance of specific information. They are adjusted during training to reduce the difference between the prediction and the actual output, so that the network makes accurate predictions.
- **Biases** — Numerical constants associated with each neuron and added to the neuron's output. They give **adaptability (flexibility)**: a bias lets a neuron activate even when its input is below the usual threshold, which helps the network learn complex patterns and make better predictions.
- **Activation function** — The function that decides whether a neuron should be activated, that is, whether its input is important for predicting the output. It applies a mathematical operation to the weighted inputs and gives a value. If the value reaches a threshold, the neuron is activated and its output goes to the next layer (or becomes the final output); otherwise the neuron is deactivated and passes nothing on.
- **Loss function** — A function that measures how good the network is: how well the predicted outputs match the true outputs during learning. Training tries to **minimize the loss**, which means reducing the mistakes on the learning data.

> **Intuition**
> Book's bias example: a neuron that looks at the brightness of a pixel fires only when brightness reaches a threshold. A bias shifts that threshold, so the neuron can fire even for a slightly darker pixel. A weight says
>
> how much
>
> an input matters; a bias says
>
> how easily
>
> the neuron fires.
>

**Quick comparison, useful for MCQs**

| Term | Belongs to | Job in one line |
| --- | --- | --- |
| Weight | each connection | sets the importance of an input |
| Bias | each neuron | shifts the threshold, adds flexibility |
| Activation function | each neuron | decides whether the neuron fires |
| Loss function | whole network | measures the error of prediction |

## 5.7.1 How a neural network is trained · Often examined

A neural network is not programmed with rules. It is an AI model that accepts a set of input data and learns to predict the output. It learns through two processes repeated many times: **feedforward propagation** and **backpropagation**.


![A small network with a dashed arrow on top pointing right labelled feedforward, and a dashed arrow at the bottom pointing left labelled backpropagation.](images/unit-5-applications-of-computer-science-fig06.svg)

*Feedforward moves the data forward to make a prediction; backpropagation moves the error backward to correct the weights (book Fig. 5.29).*


### Feedforward propagation

Information moves in the **forward direction**: from the input layer, through the hidden layers, to the output layer. Each neuron takes its inputs, processes them with the activation function, and passes its output to the next layer only if the value is above a certain threshold. Each hidden neuron repeats this until the output layer produces the final result (the prediction).

### Backpropagation

The prediction is compared with the **actual output**. The **loss function** measures the difference. To reduce the loss, the **weights are modified**, working backward from the output layer, through the hidden layers, to the input layer. This makes the network perform better by reducing the difference between the actual and the predicted output.

**Training cycle**

1. Give the network a training example (input and its correct output).
2. **Feedforward:** calculate the predicted output layer by layer.
3. **Loss:** compare the prediction with the correct output using the loss function.
4. **Backpropagation:** adjust weights (and biases) from the output layer back towards the input layer so that the loss becomes smaller.
5. Repeat for many examples, many times, until the loss is very small.
6. The trained network now accepts **new data it has never seen** and predicts the output.

### Training shown in Python

This program trains a single neuron y = wx + b on four examples that follow the rule y = 2x + 1. Each pass (epoch) does a feedforward step, measures the squared-error loss, and moves w and b a little in the direction that reduces the loss. This is backpropagation in its simplest form.

**train.py: one neuron learns w and b**
```python
# Train one neuron y = w*x + b by feedforward and backpropagation
xs = [1, 2, 3, 4]
ys = [3, 5, 7, 9]          # true outputs (the rule is y = 2x + 1)
w, b = 0.0, 0.0            # start with random-like values
rate = 0.05                # learning rate

for epoch in range(1, 201):
    dw = db = loss = 0
    for x, y in zip(xs, ys):
        pred = w * x + b               # feedforward: make a prediction
        err = pred - y
        loss += err ** 2               # squared error
        dw += 2 * err * x              # backpropagation: how the loss
        db += 2 * err                  # changes with w and with b
    w -= rate * dw / len(xs)           # adjust weight and bias
    b -= rate * db / len(xs)           # to reduce the loss
    if epoch in (1, 50, 100, 200):
        print("epoch", epoch, "loss", round(loss / len(xs), 4))

print("w =", round(w, 2), " b =", round(b, 2))
print("prediction for x = 5:", round(w * 5 + b, 2))
```

**Output**
```text
epoch 1 loss 41.0
epoch 50 loss 0.0031
epoch 100 loss 0.0007
epoch 200 loss 0.0
w = 2.0  b = 0.99
prediction for x = 5: 11.01
```

The loss falls from 41 to almost 0, and the neuron discovers w ≈ 2 and b ≈ 1 by itself. Nobody told it the rule; it learned from the data.

> **In the exam**
> For \"How is a neural network trained?\" write: (1) definition of training, (2) feedforward with the direction input to hidden to output, (3) backpropagation with loss function and weight adjustment from output back to input, (4) repeat until loss is minimum. A labelled diagram with the two arrows earns marks.
>

## 5.7.2 Real-life example: predicting the price of a house · Often examined

Many things affect the price of a house. To keep the example simple the book uses four inputs: **area** (square feet), **number of bedrooms**, **distance to city centre** (km) and **house age**. Each input has its own weight, and one output neuron adds the weighted inputs.


![Four inputs, area, bedrooms, distance and age, each with a weight w1 to w4, point to one output neuron that gives the price.](images/unit-5-applications-of-computer-science-fig07.svg)

*Simple neural network to predict the price of a house (book Fig. 5.30).*


**Weighted sum model**

> Price = w_{1}x_{1} + w_{2}x_{2} + w_{3}x_{3} + w_{4}x_{4}
>

Training (feedforward and backpropagation on many houses whose prices are known) finds suitable weights. A large area and more bedrooms raise the price, so their weights are positive. More distance and more age lower the price, so their weights come out negative.

**house.py: one prediction with weights that a trained model might have**
```python
# One neuron: weighted sum model of Fig. 5.30
inputs = [1200, 3, 5, 10]            # area (sq ft), bedrooms, distance (km), age (years)
weights = [4000, 500000, -100000, -50000]   # learned by training (Rs per unit)

price = 0
for x, w in zip(inputs, weights):
    price = price + w * x           # add w1*x1 + w2*x2 + ...
print("Predicted price: Rs", price)
```

**Output**
```text
Predicted price: Rs 5300000
```

Check: 4000(1200) + 500000(3) − 100000(5) − 50000(10) = 4 800 000 + 1 500 000 − 500 000 − 500 000 = 5 300 000 rupees.

> **Tip**
> The same method answers the book's long question on predicting the price of a mobile phone: choose the input features, draw the input, hidden and output layers, write the weighted-sum formula, and explain training.
>

## 5.7.3–5.7.5 Deep learning and its applications · Often examined

### Deep learning and neural networks

Neural networks are the building blocks of machine learning; **deep learning** emphasizes the **depth** of the network, that is, many hidden layers. Deep learning models use the neural network architecture, so they are often called **deep neural networks**. Without neural networks there would be no deep learning.

- **Deep learning (DL)** — An AI technology that uses deep neural networks (networks with multiple hidden layers) to enable computers to autonomously extract hidden patterns and features from huge data sets for making decisions. It gives human-like thinking ability for developing intelligent systems.

- Compared with ordinary machine learning, deep learning needs vast amounts of data , more training time and high-performance computers with a GPU (Graphical Processing Unit), which can process many data sets at the same time.
- Deep learning algorithms improve their decisions over time as more sample data is given.

**Neural network compared with deep learning**

| Point | Neural network | Deep learning |
| --- | --- | --- |
| Meaning | network of neurons in layers that simulates the brain | neural network with many hidden layers (deep neural network) |
| Hidden layers | one or a few | many |
| Data needed | smaller data sets | huge data sets |
| Hardware and time | ordinary computer, shorter training | GPU, long training time |
| Relationship | subset of ML; the building block | specialized form of ML built on neural networks |
| Examples | image recognition, stock market prediction, weather forecasting | language translation, NLP, self-driving car, healthcare diagnostics, chess |

### Applications of deep learning

1. Natural Language Processing (NLP): lets machines understand human language, both text and speech, and give suitable replies. Examples: language translators, sentiment analysis, customer-service chatbots.
2. Healthcare: diagnosis of life-threatening diseases such as cancer and diabetes through medical imaging; acute disease detection, smart health monitoring, drug discovery and medical research.
3. Fraud detection: detects suspicious login attempts and informs the user. PayPal used DL-based predictive analytics to detect and prevent fraud.
4. Self-driving car: an autonomous vehicle that senses its environment with cameras, sensors and geo-mapping, calculates distances, detects traffic lights, recognizes signs and avoids pedestrians. Example: Tesla. Helpful for elderly and physically disabled people.
5. Robotics: robots with sensors, cameras and microphones, controlled by a computer, perform tasks with little or no human help: manufacturing, moving goods in warehouses, hospitality, packaging medicine, surgery, handling hazardous material, working in extreme temperature.
6. Entertainment: DL analyses browsing history, preferences, interests and behaviour to give personalized recommendations. Amazon, YouTube, Netflix and Spotify recommend movies, songs and videos this way.

> **Remember**
> Robots are
>
> trained with deep learning
>
> to perform complex tasks (book exercise MCQ 7). Self-driving cars, NLP and chess-playing programs are also deep learning.
>

## 5.7.6 Relationship between AI, ML, neural network and DL

The four terms are distinct but closely related. Each one sits inside the one before it.


![Four nested ellipses: artificial intelligence outermost, then machine learning, then neural networks, then deep learning innermost, each with examples.](images/unit-5-applications-of-computer-science-fig08.svg)

*AI contains ML, ML contains neural networks, and deep learning is inside neural networks (book Fig. 5.37).*


- Artificial intelligence (AI) is the core idea: creating machines that simulate human intelligence. Examples: robotics, computer vision, virtual assistants.
- Machine learning (ML) is a subset of AI that develops algorithms which learn from training data without explicit programming. Examples: email spam filtering, online fraud detection, product recommendation.
- Neural network is a subset of ML. It simulates the human brain to build algorithms that recognize patterns and make intelligent decisions. Examples: image recognition, stock market prediction, weather forecasting.
- Deep learning is a specialized form of ML that uses neural networks with multiple hidden layers , especially for large data sets. Examples: language translation, NLP, self-driving car, healthcare diagnostics, playing strategic games such as chess.

**Subset relation**

> DL ⊂ Neural networks ⊂ ML ⊂ AI
>

## 5.8.1–5.8.5 Data sharing and data privacy · Often examined

### Data sharing

- **Data sharing** — Making the same data available to multiple users, applications and organizations.

**Benefits of data sharing**

- Efficiency and collaboration within an organization, with business partners and with the wider community. It promotes transparency and research and lets businesses offer better services. For example, sharing health data helps medical research; sharing result data shows institutions' academic achievements.
- Better decision-making by policymakers, managers and teams, which is essential for good organizational performance.
- Customer relationships and marketing: products and services reach the right people with the right offer.
- Public policy: data shared by and among government agencies helps to make public policies, plan the delivery of services and improve citizens' lives.

### Data privacy

- **Data privacy** — The ability of a person to control his personal information and to know when, how and what personal information is shared with others.
- **Personal Identifiable Information (PII)** — Information that identifies a person, such as name, ID (CNIC) number, email or postal address, birth date and contact number.
- **Personal Health Information (PHI)** — Health records of a person, such as diseases, test reports and prescriptions.

Data privacy applies to sensitive data: PII, PHI and the financial information of businesses and organizations. Sensitive data about employees, customers and shareholders is important for the operations and finances of an organization.

> **Common mistake**
> An
>
> employee ID number
>
> is PII because it points to one person. Traffic flow statistics, weather forecasts and company revenue reports are not about an identifiable person, so they are not PII.
>

### Conflict between data sharing and data privacy

With growing Internet use, websites, apps and social media collect and store personal data to provide services, for example when we order food or shop online. Sharing has benefits but also risks. Shared data can face **unauthorized access, misuse and theft**, and it is hard to ensure it is used only for the right purpose. Illegal access can cause invasion of privacy, risk to personal safety and damage to reputation. So **sharing needs openness while privacy needs limits**: the two have conflicting requirements.

### Misuse of personal data

Misuse of personal information can harm individuals, businesses and the whole society. Examples of misuse include identity theft and financial fraud, selling data to advertisers without consent, spam and scam messages, blackmail or harassment, and discrimination. Individuals, organizations and governments must maintain **ethical standards** and follow **data protection regulations** when collecting, sharing and processing personal information. Respecting others' privacy rights builds a trustworthy and safe digital environment.

### Safeguards against information misuse

Governments have made data protection regulations.

- General Data Protection Regulation (GDPR): rules on how personal data of individuals in the European Union (EU) can be collected, stored and processed.
- California Consumer Privacy Act (CCPA): consumers must know what personal data is collected about them and get control over it, such as the right that it is not disclosed or sold to others.

More countries may pass such laws, because many people feel individuals do not have enough control over their personal data.

## 5.8.6 Assessing policies to protect stakeholders in data privacy conflicts · Often examined

A **stakeholder** is any person or group affected by a decision, for example customers, employees, managers, IT teams, legal advisors and the government. The book gives three steps to assess data privacy conflicts among stakeholders and find practical solutions.

### Step 1: Identify the source of the conflict

- Inconsistencies in the organization's data governance policies.
- Conflicting standards and expectations about data quality (accuracy and reliability), security and accessibility between data users and providers.
- Ethical and social issues in collecting, using or sharing personal data.
- Different interpretations of privacy laws, unclear data-handling policies or conflicting interests of stakeholders.
- Misunderstanding of how data is being used.
- Different data protection laws and regulations in different countries and regions.

- **Data governance** — How data is collected, stored and processed, and who can have access to what kind of data.

### Step 2: Negotiate and compromise

- Stakeholders negotiate trade-offs and find common ground for mutual agreement.
- They hold dialogue to understand each party's priorities and limitations.
- They balance data access and usability with data protection and encryption .
- They balance data completeness and accuracy with data minimization and anonymization .

- **Data minimization** — Limiting the collection of personal information to what is necessary to accomplish a specified purpose. Example: a pizza delivery app asks for name, phone and address, but not CNIC or date of birth.
- **Data anonymization** — Altering or removing personally identifiable information from data sets to protect the privacy of individuals while the data can still be used for software testing and analytics. Example: removing house numbers from addresses so that people cannot be identified.

### Step 3: Implement the solutions

- Adopt a data privacy framework that implements all aspects of the data governance strategy.
- Apply data privacy tools such as data encryption, data loss prevention and firewalls to control what is shared.
- Monitor data privacy compliance .
- Run training programs so employees at all levels support the policy.
- Take feedback from all stakeholders to check effectiveness and find areas for improvement.

## 5.8.7 Developing data governance policies to reduce conflicts

Well-structured data governance policies are needed to handle data according to laws and regulations. Conflicting policies cause confusion, inefficiency and even legal problems. The book gives five steps to develop policies for data collection, availability, usability, integrity and security.

1. Assess context: find why and when the conflicting policies were made; check whether any are outdated; identify which parts can be revised and which are fixed by law; study each policy's objectives and compliance needs and how they match the organization's goals; involve stakeholders; assess the risks and benefits of each policy for privacy and security.
2. Identify the stakeholders: those affected by the policies and those with authority to change them (department heads, IT security teams, legal advisors and others). Their views build consensus and balanced policies.
3. Evaluate risks: consider security of sensitive information, the result of non-compliance with regulations and damage to reputation; consult stakeholders and legal advisors; document every decision and communicate it for transparency and accountability.
4. Propose solutions: analyse the strengths and weaknesses of each policy; suggest changing one policy, combining parts of two, or writing a new one; keep solutions specific and actionable, because unclear policies cause confusion.
5. Implement changes: update documents, communicate the changes to everyone, give training if needed, monitor the changes and collect feedback to improve data governance.

> **Remember**
> Five steps in order:
>
> Assess context, Identify stakeholders, Evaluate risks, Propose solutions, Implement changes
>
> . A memory aid: \"A I E P I\".
>

## 5.8.8 OECD principles on data sharing and protection of privacy

The **Organization for Economic Cooperation and Development (OECD)** is an international organization of 37 member countries, established in Paris in 1961. It develops social and economic policies and international standards for better lives and works on trade, environment, technology and education. Pakistan is not a member but is regularly invited to its meetings.

The OECD principles on data sharing and privacy are:

1. Collection limitation: there should be limits to how much personal data is collected.
2. Data quality: personal data should be accurate and relevant to the purpose for which it is used.
3. Purpose specification: the use of personal data should be specified.
4. Use limitation: data should not be used for purposes other than those specified.
5. Security safeguards: data should be kept secure.
6. Openness: collection and use of personal data should not be kept secret from individuals.
7. Individual participation: individuals have the right to know who has their data, to have it communicated to them, to know why a request for their data is denied, and to have it corrected or erased.
8. Accountability: anyone who collects data should be held accountable for following these principles.

> **Note**
> The short names in bold (collection limitation, purpose specification and so on) are the official OECD names. The book lists only the descriptions; writing both makes the answer stronger.
>

## Formula sheet

**Output of one neuron**

$$ z = i = 1 ∑ n w i x i + b , y = f ( z ) $$
x_{i}: inputs (features), w_{i}: weights, b: bias, f: activation function, y: neuron output
no units (depends on the data)

**Weighted sum model (house price)**

$$ Price = w 1 x 1 + w 2 x 2 + w 3 x 3 + w 4 x 4 $$
x_{1}: area, x_{2}: bedrooms, x_{3}: distance to city centre, x_{4}: house age, w_{1} to w_{4}: learned weights
Unit: rupees

**ReLU activation function**

$$ f ( z ) = max ( 0 , z ) $$
passes positive values unchanged and blocks negative values (not in the book; common choice)
Unit: none

**Squared-error loss**

$$ L = N 1 k = 1 ∑ N ( y ^ k − y k ) 2 $$
y^_{k}: predicted output, y_{k}: actual output, N: number of training examples (not in the book; common choice)
square of the output unit

## Key terms

- **Internet of Things (IoT)** — A network of physical devices with sensors (smartphones, smart watches, security systems, home appliances, smart TVs, smart doors) connected through the Internet to communicate with each other.
- **Sensor** — A device that measures a physical quantity and converts it into data.
- **Air Quality Index (AQI)** — A number calculated from pollutant readings that shows how polluted the air is.
- **Smart grid** — An electricity grid that uses IoT devices communicating with each other and with consumers for reliable, efficient supply.
- **RFID (Radio Frequency Identification)** — Tags that are read wirelessly; used on cars to open gated entrances automatically.
- **Internet of Medical Things (IoMT)** — The use of IoT devices and wearables, combined with AI, in healthcare.
- **Smart home** — A residence with IoT-enabled appliances connected to a central hub that receives sensor data and takes decisions.
- **NDMA** — National Disaster Management Authority of Pakistan; formulates and enforces national disaster policies and runs the Pak NDMA Disaster Alert app.
- **Blockchain** — A distributed ledger of records or transactions shared among many network users, in which blocks are chained together using cryptography.
- **Distributed ledger** — A database whose identical copies are kept by many nodes of a network.
- **Immutability** — The property that recorded data cannot be changed.
- **Cloud computing** — The use of hosted services such as servers, storage, databases, networking and software over the Internet, maintained by a provider and available on demand.
- **Learning Management System (LMS)** — A cloud-based platform that provides course material, assignments, assessments and announcements.
- **Telemedicine** — Virtual consultation between patients and healthcare providers through video conferencing.
- **Machine learning (ML)** — A branch of AI that teaches computers to learn from data and experience without direct programming.
- **Neural network** — A simulation of the working of the human brain: a network of neurons that receive and send information to make predictions.
- **Neuron** — A computational unit of a neural network.
- **Input layer** — The layer whose neurons receive raw data; each neuron represents a feature of the input.
- **Hidden layer** — A layer between input and output layers; the number of hidden layers depends on the complexity of the problem.
- **Output layer** — The final layer that produces the output.
- **Synapse** — The connection between layers of a neural network that allows information to pass from one layer to the next.
- **Weights** — Numerical values on the connections between neurons that set the influence of one neuron's output on the next neuron's input.
- **Biases** — Numerical constants associated with each neuron, added to its output to give flexibility.
- **Activation function** — Decides whether a neuron is activated, that is, whether its input is important for predicting the output.
- **Loss function** — Measures how well the network's predicted outputs match the true outputs; training minimizes it.
- **Feedforward propagation** — Passing information forward from the input layer through hidden layers to the output layer.
- **Backpropagation** — Comparing predicted and actual output with the loss function and adjusting weights from the output layer back to the input layer.
- **Deep learning (DL)** — AI technology that uses deep neural networks (many hidden layers) to autonomously extract hidden patterns from huge data sets.
- **GPU** — Graphical Processing Unit; processes many data sets at the same time, used for training deep learning models.
- **Natural Language Processing (NLP)** — A deep learning application that lets machines understand and respond to human language in text and speech.
- **Data sharing** — Making the same data available to multiple users, applications and organizations.
- **Data privacy** — The ability of a person to control his personal information and know when, how and what is shared with others.
- **PII** — Personal Identifiable Information: name, ID number, email or postal address, birth date, contact number.
- **PHI** — Personal Health Information: health records of a person.
- **GDPR** — General Data Protection Regulation: EU rules on collecting, storing and processing personal data.
- **CCPA** — California Consumer Privacy Act: gives consumers knowledge and control of the personal data collected about them.
- **Data governance** — How data is collected, stored and processed and who can access what kind of data.
- **Data quality** — The accuracy and reliability of data.
- **Data minimization** — Limiting the collection of personal information to what is necessary for a specified purpose.
- **Data anonymization** — Altering or removing PII from data sets to protect privacy while allowing use in testing and analytics.
- **OECD** — Organization for Economic Cooperation and Development: 37 member countries, established in Paris in 1961; Pakistan is not a member but is invited to meetings.

## Multiple choice questionsp. 156

### Q1 · 1 mark

Which of the following technologies uses distributed ledger?

- A. Cloud computing
- B. Neural network
- C. IoT
- **D. Blockchain** ← correct answer

**Why**

Blockchain is a distributed ledger (database) of records shared among many network users. Cloud computing stores data on a provider's servers, which is centralized, not a shared ledger.

### Q2 · 1 mark

Which of the following is used for remote patient monitoring?

- A. Smart medical bed
- **B. Smart wearables** ← correct answer
- C. Smart ambulance
- D. Drone

**Why**

Wearables with sensors (smart watches, wristbands, patches) monitor a patient who is at home. Smart beds work inside the hospital, and smart ambulances work during transport.

### Q3 · 2026 Annual I, Set D, MCQ 8 · 1 mark

Which layer feeds the raw data into the neural network?

- A. Hidden layer
- **B. Input layer** ← correct answer
- C. Network layer
- D. Output layer

**Why**

Each neuron of the input layer receives raw data (text, image, video) from the outside world and passes it to the hidden layer. There is no \"network layer\" in a neural network.

### Q4 · 1 mark

Which of the following represents numerical values associated with the connections between neurons?

- **A. Weight** ← correct answer
- B. Biases
- C. Activation function
- D. Loss function

**Why**

Weights belong to the connections and decide how much one neuron's output influences the next neuron. Biases are constants attached to each neuron, not to connections.

### Q5 · 1 mark

Which of the following decides if the input to a neuron is important in predicting the output?

- A. Weight
- B. Biases
- **C. Activation function** ← correct answer
- D. Loss function

**Why**

The activation function decides whether a neuron is activated, that is, whether its input is important for the prediction. The loss function measures the error of the whole network instead.

### Q6 · 1 mark

Ability of a person to control his personal information is known as:

- A. Data protection
- **B. Data privacy** ← correct answer
- C. Data copyright
- D. Data transfer

**Why**

Data privacy is the ability of a person to control his personal information and to know when, how and what is shared. Data protection refers to the rules and tools that secure data.

### Q7 · 1 mark

Which of the following is used for training robots in performing complex tasks?

- A. Artificial intelligence
- B. Machine learning
- C. Neural network
- **D. Deep learning** ← correct answer

**Why**

The book states that deep learning technology is heavily used for building robots that perform specific tasks with little or no human help. AI and ML are broader fields; deep learning is the specific technology.

### Q8 · 1 mark

Which of the following alters personally identifiable information in datasets to protect data privacy?

- A. Data minimization
- **B. Data anonymization** ← correct answer
- C. Machine learning
- D. Deep learning

**Why**

Data anonymization alters or removes PII from data sets. Data minimization only limits how much data is collected; it does not alter data already collected.

### Q9 · 1 mark

The technology used to enhance security against fraud and increase transparency is:

- A. IoT
- B. Cloud computing
- **C. Blockchain** ← correct answer
- D. Neural network

**Why**

In a Blockchain, blocks are chained together using cryptography to enhance security against fraud and increase transparency; these are the words of the book's definition.

### Q10 · 1 mark

Which of the following focus on the development of algorithms to learn from training data?

- A. Robotics
- B. Natural language processing
- **C. Machine learning** ← correct answer
- D. Cloud servers

**Why**

Machine learning is the subset of AI that develops algorithms which learn from training data without explicit programming. Robotics and NLP are applications that use it.

## Short response questionsp. 157

### Q1 · 3 marks

Give three reasons how IoT can reshape traditional agriculture and improve farming in Pakistan?

**Solution**

Agriculture is the backbone of Pakistan's economy and food demand is rising with the population. IoT turns traditional farming into **smart agriculture** in these ways:

1. Weather and climate knowledge: IoT sensors observe real-time weather, so farmers know when to sow, irrigate or protect crops.
2. Precise, controlled farming: sensors measure temperature, humidity, rainfall and soil moisture, so water, fertilizer and pesticide are given only where and when needed. This saves resources and raises yield.
3. Drones and lower cost: drones monitor planting and crop health, spray fertilizer and pesticides and help irrigation. Less waste and labour reduce production cost and support economic development.

### Q2 · 3 marks

Describe three benefits of using IoT in manufacturing industry.

**Solution**

IoT, combined with AI and robots, connects machines and sensors in a factory so they share data and coordinate production. Three benefits are:

1. Automation and higher productivity: processes are automated and optimized; robots work faster and more accurately, and the workflow needs minimal human intervention.
2. Better quality: robotic systems, sensors, cameras and machine learning detect faults, so there are fewer defective products and customers are more satisfied.
3. Safety and lower cost: robots take over risky manual tasks, reducing accidents and injuries; automation, less labour cost and lower energy use reduce the product cost. IoT with Blockchain also gives an efficient supply chain.

### Q3 · 2026 Annual I, Set B, Q.2 (xiv) · 3 marks

Describe how IoT can be helpful in controlling air pollution in Pakistan.

**Solution**

Air pollution from industries, vehicles, brick kilns and crop burning causes heart disease, lung cancer and eye irritation in Pakistan's big cities. IoT helps in three ways:

1. Real-time monitoring: a network of IoT sensors across the city measures pollutants such as CO and NO_{2} and conditions such as temperature and humidity, and sends the readings wirelessly to the cloud.
2. Analysis and forecasting: the cloud uses machine learning to calculate the Air Quality Index (AQI), show trends and predict future pollution.
3. Quick response: when pollution crosses a safe limit, alerts go to citizens and authorities through apps and dashboards, so action can be taken, such as closing polluting units, controlling traffic or warning people to stay indoors. Blockchain can keep the records tamper-proof.

### Q4 · 3 marks

Describe the purpose of National Disaster Management Authority (NDMA) mobile app?

**Solution**

The **Pak NDMA Disaster Alert** mobile app was developed by Pakistan's National Disaster Management Authority. Its purpose is to **give early warnings and advisories directly to users' phones**, so that individuals and communities have vital information to prepare for and respond to disasters.

- It shows NDMA alerts for each province, for example heatwaves and flash floods.
- It gives hazard projections, safety guidelines and public service messages.
- It keeps people informed and safe \"at their fingertips\", giving them time to evacuate, store supplies or avoid danger zones.

### Q5 · 3 marks

Differentiate between neural network and deep learning.

**Solution**

| Neural network | Deep learning |
| --- | --- |
| A network of neurons in layers (input, hidden, output) that simulates the human brain. | A specialized form of ML that uses neural networks with many hidden layers (deep neural networks). |
| The foundational building block of machine learning. | Emphasizes the depth of the network; it cannot exist without neural networks. |
| Can have only one or a few hidden layers; works with smaller data. | Needs vast data, long training time and GPU-based computers. |
| Examples: image recognition, stock market prediction, weather forecasting. | Examples: NLP, language translation, self-driving cars, robotics. |

### Q6 · 3 marks

Briefly describe the applications of deep learning.

**Solution**

Deep learning uses deep neural networks to find hidden patterns in huge data. Its main applications are:

- Natural Language Processing: translators, sentiment analysis and chatbots that understand text and speech.
- Healthcare: diagnosis of cancer and diabetes from medical images, smart health monitoring, drug and medical research.
- Fraud detection: detecting suspicious logins and transactions (for example PayPal).
- Self-driving cars: sensing traffic lights, signs and pedestrians (for example Tesla).
- Robotics: robots for factories, warehouses, surgery and hazardous work.
- Entertainment: personalized recommendations on YouTube, Netflix, Spotify and Amazon.

### Q7 · 3 marks

Describe three benefits of sharing data.

**Solution**

**Data sharing** means making the same data available to multiple users, applications and organizations. Three benefits are:

1. Efficiency and collaboration: teams, partners and the community work together; it promotes transparency and research. For example, shared health data helps medical research and better healthcare.
2. Better decisions: policymakers, managers and teams make informed decisions, which improves organizational performance.
3. Better services and policy: businesses build customer relationships and reach people with the right offer, and government agencies use shared data to plan public policies and services that improve citizens' lives.

### Q8 · 3 marks

Briefly describe how personal data can be misused.

**Solution**

Personal data (name, CNIC number, address, phone, bank and health details) is collected by websites, apps and organizations. If it reaches the wrong hands through unauthorized access, theft or careless sharing, it can be misused:

- Identity theft and fraud: criminals open accounts, take loans or make purchases in the victim's name.
- Selling without consent: data is sold to advertisers or other companies, leading to spam calls and messages.
- Scams, blackmail and harassment: personal photos, contacts or location are used to threaten or stalk a person.
- Discrimination and damage to reputation: health or financial details are used unfairly against a person.

Such misuse invades privacy and puts personal safety at risk, so organizations must follow ethical standards and data protection laws.

### Q9 · 3 marks

What are the benefits of using cloud computing in business sector?

**Solution**

**Cloud computing** is the use of hosted services such as servers, storage, databases and software over the Internet, available on demand. In business it gives these benefits:

- Access from anywhere: data and applications stored on the cloud can be reached from any location.
- Up-to-date staff: mobile access through smartphones keeps employees instantly connected with customers and co-workers.
- Lower operational cost: the business does not need to own, manage and maintain on-premise servers; it pays only for what it uses.
- Cost-effective cyber security: the provider protects the data and applications stored on the cloud.

### Q10 · 3 marks

Differentiate between data anonymization and data minimization with examples.

**Solution**

| Data anonymization | Data minimization |
| --- | --- |
| Altering or removing personally identifiable information from data sets that are already collected. | Limiting the collection of personal information to what is necessary for a specified purpose. |
| Works after collection; data is kept but people cannot be identified. | Works at the time of collection; unnecessary data is never collected. |
| Data can still be used for software testing and analytics. | Reduces the amount of data that could be misused or stolen. |
| Example: removing house numbers from addresses, or replacing names with codes, before giving hospital data to researchers. | Example: an online shop asks only for name, phone and delivery address, not CNIC number or date of birth. |

## Extended response questionsp. 157

### Q1 · 5 marks

Mention two applications of IoT technology applicable to Pakistan that are not presented in the text book. Why they are needed and what improvement they can bring?

**Solution**

The book covers agriculture, smart grid, traffic, healthcare, manufacturing, homes, air pollution and disasters. Two further applications useful for Pakistan are smart water management and smart waste management.

##### Application 1: Smart water management

**Why needed:** Pakistan is a water-stressed country. Large amounts of water are lost through leaking pipes, illegal connections and overuse, and cities such as Karachi and Quetta face shortages. Groundwater levels are falling.

**How IoT works:** flow and pressure sensors in pipelines, level sensors in tanks and reservoirs, and smart water meters at homes send readings through the network to a cloud platform. Software compares the water supplied with the water billed and finds sudden drops in pressure.

- Leaks and illegal connections are detected quickly, reducing water loss.
- Smart meters give accurate bills and show consumers their use, encouraging saving.
- Pumps and valves are controlled remotely, so water is supplied fairly to different areas.
- Data on tube-well use helps protect groundwater.

##### Application 2: Smart waste management

**Why needed:** big cities produce thousands of tonnes of waste every day. Bins overflow, garbage is burnt in the open (adding to smog), and collection vehicles follow fixed routes and waste fuel.

**How IoT works:** fill-level sensors in public bins report how full each bin is. GPS trackers on garbage trucks send their location. A cloud application plans the shortest route to only those bins that are nearly full.

- Bins are emptied on time, so streets are cleaner and disease spreads less.
- Fuel, time and labour are saved through optimized routes.
- Less open burning of waste, so air pollution is reduced.
- Municipal authorities get data to plan recycling and new landfill sites.

> **Tip**
> Other valid answers: smart parking, smart street lights, livestock tracking, cold-chain monitoring of vaccines, smart energy meters for gas. Any two with a clear need and clear improvement earn full marks.
>

### Q2 · 5 marks

Mention two applications of Blockchain technology applicable to Pakistan that are not presented in the text book. Why they are needed and what improvement they can bring?

**Solution**

The book covers voting, healthcare, banking and education. Two more applications useful for Pakistan are land record management and supply chain tracking.

##### Application 1: Land record management

**Why needed:** land ownership disputes fill Pakistan's courts. Paper records (fard, registry) can be forged or changed by corrupt officials, the same plot is sometimes sold twice, and checking ownership takes a long time.

**How Blockchain helps:** every plot and every transfer of ownership is recorded as a transaction on a distributed ledger kept by the revenue department, banks and courts. Each new transfer is added as a new block linked to the previous one by its hash, so the full ownership history is preserved.

- Records are immutable : no one can secretly change the owner's name.
- Fraud such as double selling of plots is prevented.
- Buyers, banks and courts can verify ownership in minutes.
- Transparency reduces corruption and court cases.

##### Application 2: Supply chain tracking (agriculture and medicines)

**Why needed:** farmers get low prices while middlemen take large profits, food exports need proof of quality, and fake or expired medicines are a serious health risk.

**How Blockchain helps:** at each stage (farm, warehouse, factory, distributor, shop) the product's details are recorded on a shared ledger, often with IoT sensors adding temperature and location. A QR code on the pack lets anyone see the full history.

- Consumers and pharmacies can check that a medicine is genuine and was stored correctly.
- Exporters can prove the origin and quality of rice, mangoes or cotton, increasing trust abroad.
- Farmers get fair payment because every transaction is transparent.
- Fake products are removed from the market.

> **Tip**
> Other valid answers: FBR tax records, zakat and welfare fund distribution, digital identity, property rent agreements. Each must state the problem and the improvement.
>

### Q3 · 5 marks

Develop a simple neural network model to predict price of a smart mobile phone based on five specifications such as processor, camera, screen size, battery life, etc.

**Solution**

##### Step 1: Choose the inputs (features)

Five specifications are taken as the input features, one neuron each: x_{1} processor speed (GHz), x_{2} camera (megapixels), x_{3} screen size (inches), x_{4} battery capacity (mAh) and x_{5} RAM (GB). The output is the price of the phone.

##### Step 2: Design the network


![Five input neurons (processor, camera, screen, battery, RAM) connected to three hidden neurons h1 to h3, which connect to one output neuron for price.](images/unit-5-applications-of-computer-science-fig09.svg)

*A simple neural network model for phone price: 5 inputs, 1 hidden layer of 3 neurons, 1 output neuron.*


- Input layer: 5 neurons, one for each specification.
- Hidden layer: 3 neurons that combine the features (for example a \"performance\" neuron from processor and RAM, a \"camera and display\" neuron, a \"battery\" neuron).
- Output layer: 1 neuron, because only one value (the price) is predicted.
- Every connection has a weight w and every neuron has a bias b .

##### Step 3: Working of each neuron (feedforward)

> z = w_{1}x_{1} + w_{2}x_{2} + w_{3}x_{3} + w_{4}x_{4} + w_{5}x_{5} + b, output = f(z)
>

The activation function f decides whether the neuron passes its value on. For price, a ReLU function f(z) = max(0, z) can be used, so the price is never negative.

##### Step 4: Training

1. Collect data on many phones: their five specifications and their actual market prices.
2. Start with random weights and biases.
3. Feedforward: for each phone, compute the predicted price.
4. Loss function: compare predicted and actual price, for example with the squared error (predicted − actual)^{2} .
5. Backpropagation: adjust the weights and biases from the output layer back to the input layer to reduce the loss.
6. Repeat over all phones many times until the loss is minimum. The trained model can now predict the price of a new phone.

##### Step 5: Prediction with trained weights (simplified to one output neuron)

**phone.py: weighted sum model like the book's house example**
```python
# Simple neural network model (one output neuron) for phone price
specs = {"processor_ghz": 2.8, "camera_mp": 50, "screen_inch": 6.5,
         "battery_mah": 5000, "ram_gb": 8}
weights = {"processor_ghz": 12000, "camera_mp": 400, "screen_inch": 5000,
           "battery_mah": 3, "ram_gb": 4000}
bias = -20000

z = bias
for name in specs:
    z = z + weights[name] * specs[name]   # weighted sum of inputs
price = max(0, z)                         # ReLU activation: no negative price
print("Predicted price: Rs", round(price))
```

**Output**
```text
Predicted price: Rs 113100
```

Check: 12000(2.8) + 400(50) + 5000(6.5) + 3(5000) + 4000(8) − 20000 = 33 600 + 20 000 + 32 500 + 15 000 + 32 000 − 20 000 = 113 100 rupees. The weights here are illustrative; a real model learns them from data.

### Q4 · 5 marks

Mention four risks associated with data sharing and privacy in organizations.

**Solution**

Organizations share data with employees, partners and other organizations to work efficiently, but sharing personal and confidential data brings risks. Four main risks are:

1. Unauthorized access and data breaches: shared data travels to more places and people, so hackers or unauthorized staff may reach it. A breach exposes customers' names, CNIC numbers and bank details.
2. Misuse of data for the wrong purpose: data given for one purpose may be used for another, for example customer data sold to advertisers without consent. It is hard to ensure data is used only for the right purpose.
3. Theft and identity fraud: stolen personal data is used for identity theft, financial fraud, scams and blackmail, putting individuals' personal safety at risk.
4. Legal penalties and damage to reputation: invasion of privacy breaks data protection laws (for example GDPR for EU customers), leading to fines; customers lose trust and the organization's reputation is damaged.

Other risks include loss of data quality when data is copied and changed in many places, and conflicts between stakeholders about who may access what. These risks show why data sharing and privacy have **conflicting requirements**, and why organizations need data governance policies, encryption, access control, data minimization and anonymization.

### Q5 · 5 marks

Briefly explain how data governance policies can be helpful in mitigating data sharing and privacy conflict.

**Solution**

**Data governance** means how data is collected, stored and processed, and who can have access to what kind of data. Well-structured data governance policies make sure that data is handled according to laws. Conflicting or unclear policies cause confusion, inefficiency and legal issues, so an organization develops policies in five steps.

1. Assess context: study why the conflicting policies were made, find outdated ones, separate the parts that can be revised from those fixed by law, and check each policy's objectives against the organization's goals and its risks to privacy and security.
2. Identify stakeholders: involve department heads, IT security teams, legal advisors and other affected people. Their views build consensus and balanced policies.
3. Evaluate risks: consider security of sensitive data, penalties for non-compliance and damage to reputation; consult legal advisors; document decisions for transparency and accountability.
4. Propose solutions: change one policy, combine parts of two, or write a new one; keep it specific and actionable.
5. Implement changes: update documents, communicate changes, train staff, monitor and collect feedback.

##### How this mitigates the conflict

- Clear rules on who can access which data allow useful sharing while protecting privacy.
- Balancing data access with encryption , and completeness with data minimization and anonymization , satisfies both sides.
- Compliance with laws avoids legal problems.
- Training and feedback make everyone follow the same policy, so misunderstandings about data use disappear.

### Q6 · 5 marks

Mention five reasons due to which data privacy conflicts can arise among stakeholders in organizations in Pakistan.

**Solution**

Stakeholders (management, employees, customers, IT teams, legal advisors, partners and government) often have different interests in the same data. Data privacy conflicts arise for these reasons:

1. Inconsistent data governance policies: different departments follow different rules on how data is collected, stored and processed and who may access it.
2. Conflicting standards and expectations: data users want easy access and complete data, while data providers want security and protection; they also disagree on data quality (accuracy and reliability).
3. Ethical and social issues: collecting or sharing personal data (for example health or family details) may be legal but seen as unethical by customers.
4. Different interpretations of privacy laws and unclear policies: vague rules and conflicting interests of stakeholders lead to disputes. In Pakistan, data protection law is still developing, which adds to the confusion.
5. Misunderstanding of how data is used: customers or employees may not know why their data is collected, and suspect misuse.

A sixth reason is **different laws in different countries and regions**: a Pakistani company working with European clients must follow GDPR, which may differ from local practice. Identifying these sources is the first step in resolving the conflict.

### Q7 · 5 marks

Which principles should be adapted for data sharing and protection of privacy in Pakistan?

**Solution**

Pakistan is not a member of the **OECD** (Organization for Economic Cooperation and Development, 37 members, founded in Paris in 1961), but it is regularly invited to its meetings. The OECD principles on data sharing and privacy are a good model for Pakistan:

1. Collection limitation: there should be limits to how much personal data is collected.
2. Data quality: collected data should be accurate and relevant to its purpose.
3. Purpose specification: the purpose of using personal data should be stated.
4. Use limitation: data should not be used for any other purpose than the one specified.
5. Security safeguards: data should be kept secure, for example with encryption and access control.
6. Openness: collection and use of data should not be kept secret from individuals.
7. Individual participation: people have the right to know who has their data, to receive it, to know why a request is denied, and to have it corrected or erased.
8. Accountability: whoever collects data is responsible for following these principles.

Adopting these principles, together with practices like data minimization, data anonymization and a clear data governance framework, would protect citizens' privacy in Pakistan while still allowing useful data sharing by government and businesses.

## Important exam questions (not in the exercise)

Likely FBISE short (3-mark) and long (5-mark) questions from this unit that are not in the book exercise.

### Q1 · 3 marks

What is Internet of Things (IoT)? Give three examples of IoT devices.

**Solution**

The **Internet of Things (IoT)** is a network of physical devices fitted with sensors that are connected through the Internet so that they can collect data, communicate with each other and be controlled remotely. It gives automation, comfort and economical use of energy.

**Examples of IoT devices:**

- Smart watch / wearable: measures heart rate and sends it to a phone or doctor.
- Smart home appliances: lights, air conditioners and refrigerators controlled from a smartphone.
- Smart security system: cameras, door locks and motion sensors that alert the owner in real time.

### Q2 · 3 marks

What is a smart grid? Write three benefits of a smart grid for Pakistan.

**Solution**

A **smart grid** uses the same electricity infrastructure as a traditional grid (transmission lines, transformers, substations, power grids) but adds IoT devices that communicate with each other and with consumers. Pakistan faces costly electricity and shortages, so smart grids are needed.

1. Better fault detection gives more reliable supply; electricity is automatically rerouted during a failure, avoiding a blackout of a whole area, and power is restored quickly.
2. Consumers get feedback on their usage and advice to reduce consumption in peak hours, so wastage falls.
3. It predicts shortages in advance and produces more accurate bills.

### Q3 · 3 marks

What is Internet of Medical Things (IoMT)? How do smart beds and smart ambulances help patients?

**Solution**

**IoMT** is the use of IoT in healthcare: medical devices, wearables and hospital equipment with sensors, connected to the Internet and combined with AI, to collect and analyse patients' data.

- Smart beds: sensors observe the vital signs of patients in real time and alert the nurse or doctor to attend the patient urgently when needed.
- Smart ambulances: sensors send the patient's critical data to the hospital during transport, so doctors can guide diagnosis and treatment while the patient is still in the ambulance. In the past many patients died because such support was missing during transport.

### Q4 · 3 marks

What is a smart home? Write any three benefits of IoT in smart homes.

**Solution**

A **smart home** is a residence equipped with IoT-enabled home appliances (TV, oven, washing machine, refrigerator, lights, fans, air conditioner, security cameras) connected to a central hub. The hub receives data from sensors and processes it to take decisions.

1. Convenience and remote control: owners control and monitor devices through a smartphone or web interface, even when away.
2. Energy saving: sensors detect whether someone is in a room and switch lights or air conditioning on or off, reducing electricity bills.
3. Security: smart cameras, door locks and motion sensors alert the owner in real time.

### Q5 · 3 marks

How can IoT help in natural disaster management?

**Solution**

Earthquakes, floods, thunderstorms and landslides are common in Pakistan. IoT helps to anticipate disasters and to reduce loss of life and damage to infrastructure in three ways:

1. Real-time data collection and processing: IoT devices collect environmental data (rainfall, water level, ground movement); analysed data helps emergency authorities take the right decisions.
2. Monitoring infrastructure: sensors in dams, bridges and buildings report cracks, stress or rising water, so action can be taken before failure.
3. Search and rescue: rescue robots and drones with cameras help responders find and rescue trapped people quickly.

### Q6 · 3 marks

What is meant by a distributed ledger? Why is data stored on a Blockchain called tamper-proof?

**Solution**

A **distributed ledger** is a database of records or transactions whose identical copies are shared among many network users (nodes), instead of being kept on one central server. Blockchain is a distributed ledger that grows as new blocks are added.

Data on a Blockchain is **tamper-proof** because:

- Each block stores the cryptographic hash of the previous block. Changing data in one block changes its hash and breaks the link with the next block.
- Every node keeps a copy, so a changed copy does not match the others and is rejected.
- Once recorded, data cannot be changed (immutability), so fraud is detected easily.

### Q7 · 3 marks

How can Blockchain technology improve the voting system of Pakistan?

**Solution**

Pakistan's paper ballot system has faced allegations of rigging and manipulation. Blockchain can transform voting:

- Each vote is recorded as a transaction on a distributed ledger that is transparent and immutable , so votes cannot be added, removed or changed secretly.
- This ensures the accuracy, security and integrity of the voting process and prevents fraudulent activities.
- Voters are confident that their vote is counted and that the result is accurate.
- Counting is faster and the voting process becomes more efficient and less costly.

### Q8 · 3 marks

How can Blockchain protect healthcare data?

**Solution**

Hospitals in Pakistan and worldwide face data security issues. Sensitive medical data, diagnostic images and patient records must be protected. Blockchain helps because:

- Cryptographic algorithms protect the records, so only authorized people can read them.
- Immutability means records cannot be altered, reducing the risk of data loss through unauthorized access and breaches.
- It increases privacy, transparency and accessibility of patient data, so authorized doctors in different hospitals can see a patient's true history.

### Q9 · 3 marks

How is cloud computing useful in the education sector?

**Solution**

**Cloud computing** provides hosted services (storage, software, servers) over the Internet on demand. In education it improves overall institutional efficiency:

- Cloud-based solutions streamline administrative tasks such as student enrolment, grade management and attendance tracking.
- A Learning Management System (LMS) gives easy access to course material, assignments, assessments and announcements, and allows easy interaction with teachers and staff.
- Online classes, workshops and training can be held, saving cost and reaching students anywhere.

### Q10 · 3 marks

Describe the three layers of a neural network.

**Solution**

A neural network processes information layer by layer through three kinds of layers of neurons:

1. Input layer: receives raw data (text, image, video) from the outside world; each neuron represents one feature of the input and passes it to the hidden layer.
2. Hidden layers: one or more layers between input and output that process the data; their number and size depend on the complexity of the problem.
3. Output layer: the final layer that produces the result; it has one neuron (for example spam or not spam) or many neurons when several outputs are needed.

Layers are joined by **synapse** connections, each carrying a weight.

### Q11 · 3 marks

Define weights and biases in a neural network. What is the purpose of each?

**Solution**

- **Weights** — Numerical values associated with the connections between neurons. They decide how much one neuron's output influences the next neuron's input, acting as coefficients that increase or decrease the importance of information. **Purpose:** to fine-tune the network so it makes accurate predictions; they are adjusted during training to reduce error.
- **Biases** — Numerical constants associated with each neuron and added to the neuron's output. **Purpose:** to give adaptability and flexibility, so a neuron can activate even when its input is below the threshold. This helps the network handle complex patterns and make better predictions.

> z = w_{1}x_{1} + w_{2}x_{2} + ⋯ + w_{n}x_{n} + b
>

### Q12 · 3 marks

Differentiate between activation function and loss function.

**Solution**

| Activation function | Loss function |
| --- | --- |
| Works inside each neuron. | Works on the output of the whole network. |
| Decides whether a neuron should be activated, that is, whether its input is important for predicting the output. | Measures how well the predicted outputs match the true outputs. |
| If its value reaches a threshold, the neuron's output passes to the next layer; otherwise nothing is passed. | Its value (the loss) is minimized during training by adjusting the weights. |
| Used in feedforward propagation and to map inputs to the desired output in the last layer. | Used in backpropagation to evaluate and optimize the model. |

### Q13 · 3 marks

Why does deep learning need large data sets and GPUs? Compare it briefly with machine learning.

**Solution**

**Deep learning** uses deep neural networks with many hidden layers. Such networks have a very large number of weights and biases to adjust, so:

- They need vast amounts of data to learn hidden patterns and features correctly without human help.
- Training takes more time , so high-performance computers with a GPU (Graphical Processing Unit) are used; a GPU can process many data sets at the same time.

**Compared with ordinary machine learning:** ML can work with smaller data on ordinary computers and often needs humans to choose features, while deep learning extracts features autonomously and keeps improving its decisions as more data is given.

### Q14 · 3 marks

What is data privacy? Explain Personal Identifiable Information (PII) with examples.

**Solution**

**Data privacy** is the ability of a person to control his personal information and to know when, how and what personal information is shared with others. It applies to sensitive data such as PII, Personal Health Information (PHI) and financial information of businesses.

**Personal Identifiable Information (PII)** is any information that can identify a particular person. Examples: name, CNIC or employee ID number, email or postal address, date of birth and contact number. If PII is leaked it can be used for identity theft or fraud, so it must be protected. Data such as weather forecasts or traffic statistics is not PII because it does not identify a person.

### Q15 · 3 marks

What are GDPR and CCPA? How do they safeguard against misuse of information?

**Solution**

Governments have made data protection regulations to prevent misuse of personal information.

- GDPR (General Data Protection Regulation): rules and regulations on how the personal data of individuals in the European Union (EU) can be collected, stored and processed.
- CCPA (California Consumer Privacy Act): requires that consumers know what personal data is collected about them and gives them control over it, such as the right that it is not disclosed or sold to others.

They safeguard people by limiting how organizations collect and use data, giving individuals rights over their data, and punishing organizations that break the rules. More countries may pass such laws in future.

### Q16 · 3 marks

What is data governance? Why are clear data governance policies important?

**Solution**

**Data governance** refers to how data is collected, stored and processed and who can have access to what kind of data in an organization.

Clear data governance policies are important because:

- They make sure data is handled in compliance with laws and regulations.
- Inconsistent or conflicting policies cause confusion, inefficiency and even legal issues, and are a main source of data privacy conflicts.
- They define data availability, usability, integrity and security, so stakeholders know exactly what may be shared and with whom.

### Q17 · 5 marks

Design an IoT-based air pollution monitoring system for a big city of Pakistan integrated with cloud computing and Blockchain.

**Solution**

Cities such as Lahore and Karachi suffer severe air pollution from industrial and vehicle emissions, brick kilns and crop burning, causing respiratory and heart diseases. The system below works in three stages.


![Sensors send data to a network hub, then to the cloud platform; the cloud sends results down to a dashboard and records down to a blockchain ledger.](images/unit-5-applications-of-computer-science-fig10.svg)

*Design of the monitoring system*


##### Stage 1: IoT-based real-time data collection using sensors

Deploy a network of IoT sensors across the polluted region: on poles, schools, hospitals and near factories. They measure pollutants ($\ce{CO}$, $\ce{NO2}$, particulate matter) and conditions such as temperature and humidity. Readings are sent by wireless communication (Wi-Fi) to a central network hub, which forwards them to the cloud.

##### Stage 2: Cloud platform for data storage and processing

A cloud platform such as AWS or Google Cloud receives and stores the massive data, including historical data. Machine learning and data visualization calculate the **Air Quality Index (AQI)** in real time. When pollution exceeds a set level the platform generates alerts and notifications. Based on history and patterns it predicts future air quality.

##### Stage 3: Blockchain for transparency and security

Readings are recorded on a Blockchain ledger, so they are tamper-proof and authentic. No factory or official can alter the data to hide violations.

##### Integration and user interface

The three parts are joined by defining data formats, communication protocols and security measures. A web dashboard and mobile app show AQI maps, trends and alerts to citizens and the environment department, which can close polluting units, restrict traffic or advise people to stay indoors.

### Q18 · 5 marks

Explain a plan for flood management in Pakistan using IoT, cloud computing and Blockchain.

**Solution**

Floods are common in Pakistan when rivers and lakes overflow after excessive rain, causing loss of life and property. Integrating IoT, cloud computing and Blockchain gives real-time monitoring, analysis and secure information sharing, allowing early warning and efficient response.

##### 1. IoT-based real-time data collection

IoT sensors are installed in flood-prone areas, on rivers, dams and bridges. They monitor water level, rainfall, temperature, humidity, wind speed and direction, and water temperature in real time. Data is sent wirelessly to the cloud. This is the core of the system.

##### 2. Cloud computing for storage and processing

- Stores and analyses large volumes of flood data securely.
- Machine learning identifies patterns and predicts flood risk.
- Computer vision and image processing create real-time maps of flood zones.
- When a reading exceeds its upper limit, an alarm goes to the administrator for timely evacuation and preparedness.
- Different agencies (NDMA, district administration, rescue services) coordinate on one platform.

##### 3. Blockchain for transparency and security

- Keeps an immutable, transparent record of flood events.
- Tracks the movement of relief materials and the progress of recovery.
- Ensures aid reaches the people who need it and prevents corruption.

**Result:** proactive planning, early warnings (for example through the NDMA app), better safety and reduced damage.

### Q19 · 5 marks

Explain the applications of IoT in the smart grid and in agriculture in Pakistan.

**Solution**

##### IoT in smart grid

Electricity in Pakistan is expensive and in short supply. A smart grid adds communicating IoT devices to the ordinary grid (transmission lines, transformers, substations).

- Better fault detection gives reliable supply; power is rerouted automatically in a failure, avoiding area-wide blackouts, and restored quickly.
- Consumers get feedback on usage; in peak hours the app advises them to reduce consumption, so wastage falls.
- Production is analysed to predict shortages, so companies can prepare.
- Bills become more accurate.

##### IoT in agriculture

Agriculture is the backbone of Pakistan's economy, and food demand rises with population. Smart agriculture uses IoT:

- Sensors give real-time weather information to farmers.
- Data on temperature, humidity, rainfall and soil condition makes farming controlled, precise and efficient.
- Drones monitor planting and crop health, spray fertilizer and pesticides and help irrigation.
- Production cost falls and farm income and the economy grow.

**Overall improvement:** both applications use the same IoT pattern: sensors collect real-time data, the network sends it to the cloud for analysis, and the result is used to take automatic or informed decisions. For Pakistan this means less load-shedding and lower bills in the energy sector, and higher crop yield, lower cost and better food security in agriculture.

> **Tip**
> If a question asks for \"any two applications\", choose two, give a one-line need for each, then three or four benefits.
>

### Q20 · 5 marks

Explain the structure of a neural network. Describe the role of weights, biases and the activation function. Draw a labelled diagram.

**Solution**

A **neural network** is a simulation of the working of the human brain: a network of neurons that receive and send information to make predictions and solve complex problems. A **neuron** is its computational unit.

##### Layers

- Input layer: receives raw data; each neuron is one feature.
- Hidden layers: process the data; their number depends on the problem's complexity.
- Output layer: produces the final result.


![Neural network with input, two hidden and output layers.](images/unit-5-applications-of-computer-science-fig11.svg)

*Labelled neural network*


Neurons of one layer pass information to the next through **synapse** connections.

##### Weights, biases and activation function

> z = w_1x_1 + w_2x_2 + \dots + w_nx_n + b,\qquad y=f(z)
>

- **Weights ( w ):** numbers on the connections that set the importance of each input; they are adjusted during training to make predictions accurate.
- **Bias ( b ):** a constant added in each neuron that gives flexibility, letting the neuron activate even below the normal threshold.
- **Activation function ( f ):** decides whether the neuron is activated; if the value reaches the threshold, the output is passed to the next layer, otherwise it is not.

**Example:** in a spam filter, input neurons receive features of an email (number of links, certain words). Weights make important features count more, biases shift how easily hidden neurons fire, and the single output neuron gives \"spam\" or \"not spam\". During training the weights and biases are adjusted until the **loss function** shows the smallest error.

### Q21 · 5 marks

Explain the relationship between Artificial Intelligence, Machine Learning, Neural Networks and Deep Learning with the help of a diagram.

**Solution**

The four terms are distinct but closely related; each is a subset of the one before it.


![Nested ellipses: AI contains ML, which contains neural networks, which contain deep learning.](images/unit-5-applications-of-computer-science-fig12.svg)

*Relationship between AI, ML, NN and DL*


1. Artificial intelligence: the core field that creates machines able to simulate human intelligence. Examples: robotics, computer vision, virtual assistants.
2. Machine learning: a subset of AI that develops algorithms which learn from training data without explicit programming. Examples: email spam filtering, online fraud detection, product recommendation.
3. Neural network: a subset of ML that simulates the human brain to recognize patterns and make intelligent decisions. Examples: image recognition, stock market prediction, weather forecasting.
4. Deep learning: a specialized form of ML that uses neural networks with multiple hidden layers, especially for large data sets. Examples: language translation, NLP, self-driving car, healthcare diagnostics, playing chess.

> \text{DL} \subset \text{NN} \subset \text{ML} \subset \text{AI}
>

##### How they work together: a self-driving car

The **goal** of a self-driving car, to drive like an intelligent human, is AI. The car's software **learns** from millions of recorded driving examples instead of hand-written rules, which is ML. The learning is done by **neural networks** that recognize traffic signs, lanes and pedestrians in camera images. Because the images are complex and the data is huge, the networks have **many hidden layers** and are trained on GPUs, which is deep learning. So every deep learning system is also a neural network, an ML system and an AI system, but not every AI system uses deep learning (for example a simple rule-based chess program).

### Q22 · 5 marks

What is cloud computing? Explain its applications in healthcare, transport and software development.

**Solution**

**Cloud computing** is the use of hosted services such as servers, data storage, databases, networking and software over the Internet. The services are maintained by a cloud service provider and are available on demand, so data can be reached from anywhere with an Internet-connected device.

##### Healthcare

- Doctors view, share and update patients' medical records in real time.
- Complete past history helps better treatment.
- Telemedicine allows virtual consultation by video conferencing for patients who cannot travel.
- Patients access their reports, lab results and doctor's notes online.

##### Transport

- Intelligent transport systems streamline operations and improve collaboration.
- Better fleet management, route planning and freight tracking.
- E-ticketing improves passengers' travelling experience; mobile access helps partners and customers.

##### Software development

- On-demand storage and processing power for developers.
- Pay-as-you-go saves cost; resources are added when needed and removed when unused.
- Real-time collaboration from any location with tools such as Dropbox and Google Drive speeds up development.

**Why it matters for Pakistan:** hospitals, transport companies and software houses do not have to buy and maintain costly servers. They pay only for what they use, can grow quickly and can serve people in remote areas through the Internet, which saves cost and improves services.

### Q23 · 5 marks

How can data privacy conflicts among stakeholders be resolved? Explain negotiation and implementation of solutions.

**Solution**

After the sources of a data privacy conflict are identified, stakeholders resolve it in two further steps.

##### Negotiate and compromise

- Stakeholders negotiate trade-offs between their interests and objectives, and establish common ground for mutual agreement.
- They hold dialogue to understand each party's priorities and limitations.
- They balance the need for data access and usability with the need for data protection and encryption .
- They balance data completeness and accuracy with data minimization (collect only what is necessary) and data anonymization (remove PII, for example house numbers from addresses).

##### Implement the solutions

- Adopt a data privacy framework covering all aspects of the data governance strategy.
- Apply data privacy tools : encryption, data loss prevention, firewalls, to control what is shared.
- Monitor compliance with privacy policies and laws.
- Conduct training programs so employees at all levels understand and support the policy.
- Take feedback from all stakeholders to check effectiveness and improve.

**Example:** a hospital's research team wants complete patient records, while patients want privacy. After dialogue, the hospital shares records only after anonymization (names and CNIC numbers removed), collects only the fields needed for the study, encrypts the data and trains its staff. Researchers still get useful data and patients' identities stay protected.

This approach protects each stakeholder's interest while still allowing useful data sharing, which is the acceptable compromise the curriculum expects.

## FBISE 2026 questions

Questions from the FBISE HSSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### 2026 Annual I, Set B, MCQ 9 · 1 mark

Which layer of a neural network gives the final result?

- A. Processing unit
- B. Input layer
- **C. Output layer** ← correct answer
- D. Hidden layer

**Why**

The output layer is the final layer that produces the output. The input layer only receives raw data, and hidden layers process it in between. \"Processing unit\" is not a layer.

### 2026 Annual I, Set B, MCQ 10 · 1 mark

Which of the following is considered Personal Identifiable Information (PII)?

- A. Traffic flow statistics
- **B. Employee ID number** ← correct answer
- C. Weather forecast data
- D. Company revenue reports

**Why**

PII identifies a particular person: names, ID numbers, addresses, birth dates, contact numbers. An employee ID number points to one person. The other options are general data about traffic, weather or a company.

### 2026 Annual I, Set B, Q.2 (xii) OR · 3 marks

How deep learning works in robotics. Briefly discuss.

**Solution**

**Robotics** is the branch of computer science and engineering that designs, builds and operates robots. Deep learning is heavily used to build robots that perform specific tasks with little or no human intervention.

- Sensing: a robot has sensors, cameras and microphones. Deep neural networks with many hidden layers process these images and sounds to recognize objects, people, speech and obstacles.
- Learning: the network is trained on huge data sets (by feedforward and backpropagation) so the robot learns tasks such as picking, sorting or moving, and improves as more data is given.
- Acting: the computer that controls the robot uses the network's output to decide and act, for example in manufacturing, moving goods in warehouses, packaging medicine, performing operations, handling hazardous material or working in extreme temperature.

### 2026 Annual I, Set B, Q.2 (xiii) · 2+1 = 3 marks

Briefly discuss the concept of block chain. Provide its one application.

**Solution**

##### Concept of Blockchain (2 marks)

**Blockchain** is a distributed ledger (database) of records or transactions shared among many network users. The ledger keeps growing as new records, called **blocks**, are added. Blocks are chained together using **cryptography**: each block stores the hash of the previous block, so changing one block breaks the chain. Once data is recorded it cannot be changed (immutability). This increases security against fraud, increases transparency and reduces vulnerability to cyber attacks.

##### One application (1 mark)

**Voting:** each vote is recorded on the transparent, immutable ledger, so rigging and manipulation are prevented and voters trust that their vote is counted and the result is accurate. (Other acceptable applications: banking, healthcare records, verification of degrees.)

### 2026 Annual I, Set B, Q.2 (xiv) · 1x3 = 3 marks

How IoT can be helpful in controlling air pollution? Give three reasons

**Solution**

Air pollution from industries, vehicles and homes causes heart disease, lung cancer and eye irritation in Pakistan's cities. IoT helps control it for three reasons:

1. Real-time monitoring: IoT sensors across the city measure pollutants such as \ce{CO} and \ce{NO2} plus temperature and humidity, and send the data wirelessly to the cloud.
2. Forecasting and trends: the cloud processes the data with machine learning to calculate the Air Quality Index, show trends and forecast pollution.
3. Quick, intelligent response: when pollution exceeds a limit, alerts reach authorities and citizens, so polluting sources can be controlled and people protected in time.

### 2026 Annual I, Set B, Q.5 · 2.5+2.5 = 5 marks

How the Internet of Things (IoT) can be helpful in the healthcare sector and in traffic management systems. Explain.

**Solution**

##### IoT in the healthcare sector (2.5 marks)

IoT combined with AI has created the **Internet of Medical Things (IoMT)**. It improves doctors' productivity and hospital workflow.

- Patients' data is saved in the cloud, where machine learning finds patterns to diagnose disease and recommend medicines or tests.
- IoT devices track blood pressure, heart rate and oxygen level in real time.
- Smart wearables allow remote patient monitoring at home, saving hospital visits, time and money.
- Smart beds observe vital signs and alert nurses when urgent care is needed.
- Smart ambulances send the patient's critical data to the hospital during transport so treatment starts on the way.

##### IoT in traffic management systems (2.5 marks)

Traffic congestion in big cities wastes fuel and time, so a smart traffic management system is needed.

- Sensors at traffic lights, roads and highways collect real-time traffic data and send it wirelessly to traffic control rooms.
- Traffic flow is optimized, reducing congestion, improving road safety and lowering accident risk.
- Drivers get real-time information about road conditions, congested areas and hazards.
- RFID tags on cars open gated entrances automatically, saving time.
- Surveillance cameras capture images of traffic rule violators for action by authorities.

### 2026 Annual I, Set B, Q.6 OR · 1+2+2 = 5 marks

How is a neural network trained? Explain Feedforward and Backpropagation processes of neural network.

**Solution**

##### How a neural network is trained (1 mark)

A neural network is not given rules. It learns from a set of input data with known correct outputs by repeating two processes, **feedforward propagation** and **backpropagation**, until the difference between predicted and actual output (the loss) is minimum. After training it can predict outputs for new data it has never seen.


![Network with a forward arrow labelled feedforward on top and a backward arrow labelled backpropagation at the bottom.](images/unit-5-applications-of-computer-science-fig13.svg)

*Feedforward and backpropagation*


##### Feedforward propagation (2 marks)

Information moves in the forward direction: from the input layer, through the hidden layers, to the output layer. Each neuron computes the weighted sum of its inputs plus bias and applies the activation function. Only neurons whose output is above a threshold pass their value to the next layer. The output layer finally produces the predicted result.

##### Backpropagation (2 marks)

The predicted output is compared with the actual output using the **loss function**, which tells how well the network is performing. To minimize the loss, the **weights** (and biases) are modified working backward from the output layer, through the hidden layers, to the input layer. This reduces the difference between actual and predicted output, so the network performs better after each cycle.

### 2026 Annual I, Set D, MCQ 8 · 1 mark

Which layer feeds the raw data into the neural network?

- **A. Input layer** ← correct answer
- B. Hidden layer
- C. Network layer
- D. Output layer

**Why**

Each neuron of the input layer receives raw data from the outside world and passes it to the hidden layer. \"Network layer\" is not a layer of a neural network.

### 2026 Annual I, Set D, MCQ 9 · 1 mark

Data sharing and privacy often conflict because:

- A. Both require full transparency
- B. Both demand maximum collection
- C. Neither affects stakeholders
- **D. Sharing needs openness, privacy needs limits** ← correct answer

**Why**

Data sharing needs data to be open and available to many users, while privacy needs limits on who can access personal data and for what purpose. So they have conflicting requirements. The other options are false: neither requires full transparency or maximum collection, and both affect stakeholders.

### 2026 Annual I, Set D, Q.2 (xii) · 3 marks

How IoT can be helpful in healthcare? Briefly discuss

**Solution**

IoT combined with AI has produced the **Internet of Medical Things (IoMT)**, which improves doctors' productivity and hospital workflow:

- Real-time tracking: IoT devices measure blood pressure, heart rate and oxygen level continuously; data saved in the cloud is analysed by machine learning to diagnose disease and suggest treatment.
- Remote patient monitoring: smart wearables let doctors monitor patients at home, saving visits, time and money.
- Smart beds and smart ambulances: smart beds alert nurses when a patient needs urgent attention; smart ambulances send the patient's critical data to the hospital so treatment starts during transport.

### 2026 Annual I, Set D, Q.2 (xii) OR · 3 marks

How a neural network is trained using feedforward propagation?

**Solution**

Neural networks learn from input data through **feedforward propagation** (followed by backpropagation). In feedforward propagation:

1. Training data enters the input layer ; each input neuron represents one feature.
2. Information moves only in the forward direction through the hidden layers. Each neuron computes the weighted sum of its inputs plus its bias and applies the activation function ; only neurons whose value exceeds a threshold pass their output to the next layer.
3. The output layer produces the prediction. This prediction is compared with the actual output by the loss function, and backpropagation then adjusts the weights. Repeating the cycle trains the network.

### 2026 Annual I, Set D, Q.2 (xiv) · 1+2 = 3 marks

What is cloud computing? Give any one application of cloud computing.

**Solution**

##### Cloud computing (1 mark)

**Cloud computing** is the use of hosted services such as servers, data storage, databases, networking and software over the Internet. These services are maintained by a cloud service provider and are available on demand, so users can store data and software on the cloud and access them from anywhere with an Internet-connected device.

##### One application (2 marks)

**Healthcare:** hospitals keep patients' medical records on the cloud, so doctors can view, share and update them in real time and give better treatment based on the complete history. Telemedicine platforms on the cloud allow video consultation with patients who cannot travel, and patients can see their lab reports online. (Other acceptable applications: education through LMS, banking, business, transport e-ticketing, Netflix and YouTube, software development.)

### 2026 Annual I, Set D, Q.4 OR · 1+2+2 = 5 marks

What is Deep Learning? Describe any two applications of Deep Learning.

**Solution**

##### Deep learning (1 mark)

**Deep learning (DL)** is an AI technology, a specialized form of machine learning, that uses **deep neural networks** (neural networks with multiple hidden layers) to enable computers to autonomously extract hidden patterns and features from huge data sets for making decisions. It needs vast data, long training time and GPU-based computers, and its decisions improve as more data is given.

##### Application 1: Natural Language Processing (2 marks)

NLP allows machines to understand human language in the form of text and speech. DL-based NLP teaches computers and robots to give suitable responses to linguistic inputs. Widely used examples are language translators (such as Google Translate), sentiment analysis of reviews and customer-service chatbots.

##### Application 2: Self-driving car (2 marks)

A self-driving car is an autonomous vehicle based on DL that senses its environment and operates without a human driver. It uses data from cameras, sensors and geo-mapping to calculate distances to nearby objects, detect traffic lights, recognize road signs and avoid pedestrians. Tesla is an example. Such cars can help elderly and physically disabled people to travel.

> **Tip**
> Other applications that earn the same marks: healthcare diagnosis from medical images, fraud detection (PayPal), robotics, entertainment recommendations (Netflix, YouTube, Spotify).
>

### 2026 Annual I, Set D, Q.5 · 1+2+2 = 5 marks

What is Blockchain? Explain the applications of Blockchain in the banking industry and in the education sector.

**Solution**

##### Blockchain (1 mark)

**Blockchain** is a distributed ledger (database) of records or transactions shared among many network users. It grows as new records (blocks) are added, and the blocks are chained together using cryptography, which increases security against fraud and increases transparency. Once recorded, data cannot be changed.

##### Blockchain in the banking industry (2 marks)

Online banking has made transfers easy but exposed banks to data breaches and cyber threats, in Pakistan as elsewhere. Blockchain integrated with cyber security solves these problems:

- Every transaction is recorded permanently on a shared ledger that cannot be secretly altered, so financial fraud is eliminated .
- Operations become more secure and transparent .
- Transactions are processed efficiently and at lower cost , without many middle steps.

##### Blockchain in the education sector (2 marks)

Degrees, diplomas and certificates are kept manually, so verification is slow and fake credentials are used.

- Records on a distributed ledger make record-keeping efficient, secure and transparent and eliminate fake degrees .
- Verification by employers and universities becomes simple and quick.
- Students' academic records and administrative processes become more secure, and students get complete control of their certificates because they are saved on the Blockchain, not only on institutions' servers.

## Exam focus

1. How is a neural network trained? Explain feedforward and backpropagation. (long) Asked in both 2026 sets (Set B Q.6 OR as 5 marks, Set D Q.2 (xii) OR as 3 marks). Go to answer
2. What is Blockchain? Explain its applications in banking and education (or give one application). (long) Asked in both 2026 sets (Set D Q.5, Set B Q.2 (xiii)); the definition words also give MCQs. Go to answer
3. How IoT helps in healthcare and in traffic management. (long) Set B Q.5 and Set D Q.2 (xii) in 2026; learn smart wearables, smart beds, smart ambulances, RFID and cameras. Go to answer
4. How IoT can help control air pollution in Pakistan. (short) Book short Q3 was repeated as Set B Q.2 (xiv); the three-stage design can also come as a long question. Go to answer
5. What is deep learning? Describe two applications (NLP, self-driving car, robotics, healthcare). (long) Set D Q.4 OR and Set B Q.2 (xii) OR (robotics) in 2026. Go to answer
6. Cloud computing: definition and applications (business, education, healthcare). (short) Set D Q.2 (xiv) in 2026 and book short Q9. Go to answer
7. Layers of a neural network, weights, biases, activation and loss function. (short) Source of several MCQs (layers in both 2026 sets) and likely short questions. Go to answer
8. Neural network model to predict the price of a house or mobile phone. (long) Book long Q3; tests layers, weighted sum and training together. Go to answer
9. Data privacy, PII, data minimization and anonymization. (short) 2026 MCQs on PII and on why sharing and privacy conflict; book short Q10. Go to answer
10. Reasons for data privacy conflicts and data governance steps to resolve them. (long) Three of the book's seven long questions come from 5.8.6 to 5.8.8. Go to answer
11. OECD principles on data sharing and privacy. (long) Book long Q7; a list of eight principles is easy to score. Go to answer



---

# Computer Science, Class 12 — Impacts of computing

*Class 12 Computer Science, unit 6, book pages 159–182*


Part of **[Computer Science, Class 12](https://fbisefold.vercel.app/cs-12)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/cs-12/unit-6-impacts-of-computing>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

This unit is about using computers and online platforms safely and fairly. It explains security protocols and why they are needed, the risks of sharing private information and how to prevent identity theft, the main cyber-attacks (DDoS, ransomware, spyware, viruses, phishing), security methods such as 2FA and biometric verification, and safe data transmission through cryptography and protocols like TLS, SSH and HTTPS. It ends with troubleshooting and identifying threats, computational perspectives, collaboration in design, resources for equal access to information and common collaborative tools.

### Learning outcomes (3)

- Identify and apply safe practices when collaborating on digital or online platforms.
- Discuss security threats and mitigation such as 2FA, biometric verification, and secure techniques for transmitting data.
- Collaborate on strategies to provide equity and equal access to information.

## Introduction: working safely online

Today students, teachers and office staff work together on **online platforms** such as Google Drive, Microsoft Teams and Zoom. These platforms are useful, but every shared file, message and meeting link can also be misused. This unit teaches how to keep information safe (security protocols, 2FA, biometrics, cryptography), how attackers work, how to find and fix security problems, and how to make information available to **everyone equally**.

#### Safe practices when collaborating on digital platforms

- Strong, unique passwords for every account, kept in a password manager.
- Turn on 2FA / MFA so a stolen password alone cannot open the account.
- Share with the right people only : give view or comment rights when edit rights are not needed, and remove access when a project ends.
- Check links and senders before clicking; report suspicious (phishing) messages.
- Use secure connections (HTTPS websites, a VPN on public Wi-Fi) and keep software updated.
- Do not post private details (CNIC number, address, bank card) in group chats or shared documents.
- Keep backups of important shared work, and lock meetings with a passcode or waiting room.

> **In the exam**
> SLO 1 asks you to
>
> identify and apply
>
> safe practices. In an answer, name the practice and say in one line what danger it prevents (for example, 2FA prevents account takeover after a password leak).
>

## 6.1 Security protocols · Often examined

A **protocol** is a set of agreed rules. A **security protocol** is a set of rules and procedures that protects data and communication from unauthorized access, tampering (changing) and interception (spying while data travels).

- **Security protocol** — A set of rules and procedures used to protect data and communication on networks, so that data stays private, unchanged and reaches only authorized users. Examples: HTTPS, SSL/TLS, SSH, IPsec.

According to the book, security protocols do the following jobs:

- ensure confidentiality through encryption;
- maintain data integrity (data is not changed);
- verify user identity through authentication methods;
- control access and secure data transmission ;
- ensure compliance with laws and regulations;
- protect against malware , support backup and recovery , reduce risks and build trust .

> **In real life**
> When you open your bank's website, the padlock and
>
> https://
>
> in the address bar show that the TLS security protocol is encrypting your password and account number.
>

## 6.1.1 Need of security protocols · Often examined

Security protocols are needed because data is valuable and is attacked in three ways: someone may **read** it (unauthorized access), **change** it (tampering) or **catch it in transit** (interception). Fig. 6.2 of the book lists seven reasons.

**Seven needs of security protocols (book Fig. 6.2)**

| Need | What it means | How protocols achieve it |
| --- | --- | --- |
| Confidentiality | Only authorized people can read the data. | Encryption turns data into a form readable only with the decryption key. |
| Data integrity | Data stays accurate, consistent and unaltered in storage, transmission and processing. | Encryption, hashing and digital signatures detect or prevent unauthorized changes and fraud. |
| Authentication | Verifying the identity of a user or device. | Usernames and passwords, multi-factor authentication, digital certificates. |
| Access control | Deciding who can access, change or send data. | Permissions, roles and access control lists allow only authorized users. |
| Secure transmission | Data travelling on the internet cannot be understood by spies. | SSL/TLS for websites, VPNs for remote connections. |
| Protection against malware and cyberattacks | Keeping viruses, spyware and attackers out. | Firewalls and anti-malware tools that rely on protocols. |
| Data backup and recovery | Lost data can be brought back. | Regular backups and secure storage rules. |

- **Digital certificate** — An electronic document, issued by a trusted authority, that proves the ownership of a public key or website, used for authentication.
- **VPN (Virtual Private Network)** — A service that creates an encrypted tunnel over the internet so a remote user can connect to a network securely.

> **Remember**
> Memory aid for the seven needs:
>
> C-I-A
>
> (confidentiality, integrity, authentication) +
>
> access control
>
> +
>
> transmission
>
> +
>
> malware protection
>
> +
>
> backup
>
> .
>

## 6.1.2 Information usage and collection

Organizations collect a lot of personal data. The main rules for collecting and using data are: **be clear** (transparency), **get permission** (consent) and **follow the law**. Organizations should explain why they collect data, ask for permission when needed, and protect the data well. Breaking these rules causes legal problems and loss of people's trust.

- **Collection** — The process of gathering information from various sources for analysis and decision-making, using methods like surveys, interviews, sensors or software, in forms such as numbers, text or images.
- **Usage** — What the collected data is used for, for example offering services, improving products, customizing content and doing analytics.

#### Examples of data usage

- Understanding customer preferences and improving products or services.
- Tracking student performance and improving learning methods.
- Monitoring patient health and developing treatments.
- Training AI models or improving apps and systems.

> **Tip**
> Before you tap
>
> Allow
>
> on an app, ask: what data is being collected, why, and who will see it. Reading the privacy policy is part of protecting yourself.
>

## 6.2 Risks of sharing private information · Often examined

Private information includes your name, CNIC number, address, phone number, passwords, bank or credit card details and photos. Sharing it carelessly makes **identity theft** more likely.

- **Identity theft** — A crime in which someone uses your personal details, like your name or credit card information, without permission to commit fraud. It can cause loss of money and harm to your reputation.

Thieves usually get personal information through these ways:

**How identity thieves obtain personal information**

| Way | How the information is stolen | Example |
| --- | --- | --- |
| Phishing | Fraudulent emails, texts or messages appear to come from trusted organizations and ask for passwords or financial details. | An SMS saying your bank account is blocked, with a link to a fake bank page. |
| Data breaches | An organization or website is attacked and loses its customers' data; your data is at risk too. | Leaked customer database of an online shop. |
| Lost or stolen items | Wallets, laptops, phones or documents containing personal information are lost or stolen. | A stolen phone with saved passwords and photos of your CNIC. |
| Online scams | Fake websites or advertisements fool people into giving information or paying money to the wrong place. | A fake prize or job advert asking for a registration fee and CNIC copy. |

> **Common mistake**
> Identity theft is not only hacking. A lost wallet or an over-shared social media post can give a thief enough details to open accounts or take loans in your name.
>

## 6.3 Best practices to prevent identity theft · Often examined

Most identity theft can be stopped by careful habits. The book lists these best practices:

1. Be careful about sharing personal information, especially when asked through email, phone or social media.
2. Use strong, unique passwords for each online account, and a password manager to keep track of them.
3. Enable multi-factor authentication (MFA) for extra security.
4. Check financial statements and credit reports regularly for unusual activity.
5. Protect physical items with sensitive information, like IDs, passports and credit cards.
6. Learn about common scams and be cautious with unfamiliar people or organizations.

> **Remember**
> Staying alert reduces the risk of identity theft. A strong password has at least 12 characters and mixes capital and small letters, digits and symbols, for example
>
> Lahore#Rain2026!
>
> , and is never reused.
>

## 6.4, 6.4.1 Cyber-attacks and their types · Often examined

A **cyber-attack** is a deliberate attempt to damage, disrupt or gain unauthorized access to computers, networks or data. Cyber-attacks put both people and organizations at risk by targeting their **security** (systems stop working, data is changed) and their **privacy** (personal data is stolen). Staying informed and using strong cybersecurity measures helps protect against them.

#### Types of cyber-attacks

- **DDoS (Distributed Denial of Service) attack** — Many infected computers (a botnet) work together to flood a website or system with too much traffic. The target is overloaded and becomes slow or completely unavailable to regular users.
- **Ransomware** — Malicious software that locks or encrypts your files so you cannot access them; the attackers then demand money (a ransom) to unlock or decrypt them.
- **Spyware** — Harmful software that secretly collects information about someone without their knowledge. It can record what you type, take screenshots or watch your online activities and send the data to a remote attacker.
- **Virus** — A program that copies itself and infects a computer's files or software. It spreads to other systems when infected files are shared and can corrupt data or crash the system.
- **Phishing** — An attack that deceives people into giving away sensitive details like passwords or credit card numbers by pretending to be a reliable source, usually through fake emails, websites or messages.
- **Malware (malicious software)** — The general name for harmful software such as viruses, spyware, Trojans, worms, ransomware and adware, which can damage computer systems or steal information.


![An attacker controls four infected computers which all send a flood of requests to one target server, overloading it.](images/unit-6-impacts-of-computing-fig01.svg)

*DDoS attack: many infected computers flood one target*


**Comparison of cyber-attacks**

| Attack | How it works | Main harm | Main defence |
| --- | --- | --- | --- |
| DDoS | Botnet floods the target with traffic | Service becomes slow or unavailable (availability lost) | Firewalls, traffic filtering, extra server capacity |
| Ransomware | Encrypts or locks files, then demands a ransom | Data becomes unusable; money is lost | Regular offline backups, updates, not opening unknown attachments |
| Spyware | Hides and secretly records activity and keystrokes | Privacy lost; passwords stolen | Anti-malware scans, installing apps only from trusted sources |
| Virus | Attaches to files and copies itself when files are shared | Corrupted data, system crashes | Antivirus software, scanning shared files |
| Phishing | Fake email, website or message tricks the user | User gives away passwords or card numbers | User awareness, email filters, checking links, 2FA |
| Malware (general) | Any harmful software (virus, worm, Trojan, spyware, ransomware, adware) | Damage to systems or theft of information | Anti-malware tools, firewalls, updates |

> **Common mistake**
> Do not mix up
>
> spyware
>
> and
>
> phishing
>
> . Spyware is
>
> software
>
> that steals information silently without the user doing anything. Phishing is a
>
> trick
>
> : the user is fooled into typing or sending the information personally.
>

> **In the exam**
> FBISE 2026 asked for the difference between spyware and phishing, ransomware and spyware, and a 5-mark explanation of DDoS and ransomware. Learn the table above.
>

## 6.5 Security methods: 2FA and biometric verification · Often examined

A password alone is weak: it can be guessed, stolen by phishing or leaked in a data breach. **Security methods** such as **two-factor authentication (2FA)** and **biometric verification** improve security by requiring more than one form of identity. If one factor is breached, the other still protects the account.

### Two-factor authentication (2FA)

- **Two-factor authentication (2FA)** — A security method that requires two separate forms of identification, from two different categories, to access a system, account or app.

The factors come from three categories:

1. Something you know : a password or PIN.
2. Something you have : a smartphone (one-time code, OTP), a security token or a smart card.
3. Something you are : a fingerprint or facial recognition (biometrics).


![Three factor categories: something you know, something you have, something you are; access is granted only if two different factors match.](images/unit-6-impacts-of-computing-fig02.svg)

*The three authentication factors*


This approach ensures that if one factor (for example a password) is compromised, the attacker still needs the second factor to gain access. **Multi-factor authentication (MFA)** is the general name when two or more factors are used.

> **In real life**
> Logging in to Gmail or a banking app: you type your password (know), then enter the 6-digit code sent to your phone (have). A thief who stole only the password is blocked.
>

> **Common mistake**
> A password plus a security question is
>
> not
>
> true 2FA, because both are
>
> something you know
>
> . The two factors must come from different categories.
>

### Biometric verification

- **Biometric verification** — A method that confirms a person's identity using unique physical or behavioral traits, such as fingerprints, facial features, iris patterns, voice, or typing and walking patterns.

#### Process

1. Enrolment : the person's trait (for example a fingerprint) is scanned once and stored as a template.
2. Sample : to access a system or device, the user provides a biometric sample, such as a fingerprint or face scan.
3. Matching : the system compares the sample with the stored data.
4. Decision : if they match, access is granted; otherwise it is refused.

**Biometric verification**

| Advantages | Disadvantages / privacy concerns |
| --- | --- |
| Convenient: no password or PIN to remember | Biometric data is very sensitive; if stolen it cannot be changed like a password |
| Hard to fake, copy or share | Privacy concerns about how and where the data is stored and used |
| Fast (touch or look) | Special hardware is needed; injuries, dirt or poor light can cause false rejection |

**2FA compared with biometric verification**

| Feature | 2FA | Biometric verification |
| --- | --- | --- |
| Idea | Two different factors must both be correct | Identity checked from a body or behaviour trait |
| Example | Password + OTP code on phone | Fingerprint, face, iris, voice |
| Weakness | Phone may be lost; OTP may be phished | Privacy concerns; traits cannot be changed if leaked |

> **Remember**
> Using both methods together (for example password + fingerprint) gives strong protection for accessing systems and data.
>

## 6.6, 6.6.1, 6.6.2 Safe transmission of data and cryptography · Often examined

**Safe data transmission** means securing information while it moves between locations (for example from your phone to a bank server). The main tool is **cryptography**: readable data is converted into an unreadable form that only authorized users can decode, so data stays private and unchanged. Common methods are symmetric and asymmetric encryption and protocols like SSL/TLS.

- **Cryptography** — The practice of securing communication and data by transforming it into a form that only authorized parties can read.
- **Plaintext** — The original, readable message.
- **Ciphertext** — The encrypted, unreadable message.
- **Encryption** — Converting plaintext to ciphertext.
- **Decryption** — Converting ciphertext back to plaintext.
- **Key** — A secret parameter (value) used by the cipher for encryption and decryption.

### Types of cryptography

**Symmetric cryptography** uses the **same key** to encrypt and decrypt data. It is fast and efficient, ideal for large volumes of data, but the key must be shared securely, because anyone who has it can read the data.

**Asymmetric cryptography** (public-key cryptography) uses **two keys**: a **public key** for encryption and a **private key** for decryption. The public key can be given to anyone; only the owner keeps the private key. This allows secure communication without sharing a secret key. It is slower than symmetric cryptography but gives easy key distribution and **digital signatures** for authentication.


![Top row: plaintext is encrypted and decrypted with the same secret key K. Bottom row: plaintext is encrypted with the receiver's public key and decrypted with the receiver's private key.](images/unit-6-impacts-of-computing-fig03.svg)

*Symmetric (same key) and asymmetric (key pair) cryptography*


**Symmetric versus asymmetric cryptography**

| Point | Symmetric | Asymmetric |
| --- | --- | --- |
| Keys | One shared secret key | Pair: public key and private key |
| Encryption / decryption | Same key for both | Public key encrypts, private key decrypts |
| Speed | Fast and efficient | Slower (heavier mathematics) |
| Best use | Large data volumes, file and disk encryption | Key exchange, digital signatures, secure e-mail |
| Main problem | Key must be shared securely | Slower; needs key management (certificates) |
| Examples | AES, DES | RSA, ECC |

> **Intuition**
> Symmetric: one key that locks and unlocks a box, so both people need a copy. Asymmetric: an open padlock (public key) that anyone can snap shut, but only the owner has the key (private key) that opens it.
>

> **In real life**
> HTTPS uses both: asymmetric cryptography to exchange a session key safely, then fast symmetric encryption with that session key for the rest of the data.
>

## 6.6.3 Popular cipher methods · Often examined

A **cipher** is a method (algorithm) for encryption and decryption. The book describes four classical ciphers.

### Caesar cipher

The **Caesar cipher** is a simple, very old encryption method in which each letter is shifted by a fixed number of positions in the alphabet. With a shift of 3, A becomes D, B becomes E, and so on; X, Y, Z wrap round to A, B, C. It is a basic substitution cipher.


![Letters A to J in the top row map to D to M in the bottom row: each letter moves three places forward.](images/unit-6-impacts-of-computing-fig04.svg)

*Caesar cipher with shift 3*


#### Caesar cipher by hand

Encrypt HELLO WORLD with a Caesar shift of 3.

1. Write each letter's position (A = 0, ..., Z = 25) and add the key 3, taking the remainder after dividing by 26 so that the count wraps round. C = (P + 3) mod 26
2. H(7) → 10 = K, E(4) → 7 = H, L(11) → 14 = O, L → O, O(14) → 17 = R.
3. W(22) → 25 = Z, O → R, R(17) → 20 = U, L → O, D(3) → 6 = G. The space is not changed.
4. Decryption subtracts the key. P = (C − 3) mod 26

HELLO WORLD → KHOOR ZRUOG

**Caesar cipher in Python**
```python
def caesar_encrypt(text, shift):
    result = ""
    for ch in text:
        if ch.isupper():
            result += chr((ord(ch) - 65 + shift) % 26 + 65)
        elif ch.islower():
            result += chr((ord(ch) - 97 + shift) % 26 + 97)
        else:
            result += ch          # spaces and digits stay the same
    return result

def caesar_decrypt(text, shift):
    return caesar_encrypt(text, -shift)

cipher = caesar_encrypt("HELLO WORLD", 3)
print("Ciphertext:", cipher)
print("Plaintext :", caesar_decrypt(cipher, 3))
```

**Output**
```text
Ciphertext: KHOOR ZRUOG
Plaintext : HELLO WORLD
```

### Substitution cipher

A **substitution cipher** replaces each letter of the plaintext with a different letter, using a fixed system called a **substitution alphabet** (the key). The Caesar cipher is one type of substitution cipher, but any mixed alphabet can be used. The book's Fig. 6.29 shows ROT13 (shift 13): HELLO becomes URYYB.

**Substitution with a mixed alphabet: HELLO is encrypted with the key alphabet QWERTY...**
```python
plain_alpha  = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
cipher_alpha = "QWERTYUIOPASDFGHJKLZXCVBNM"   # substitution alphabet (the key)
table = str.maketrans(plain_alpha, cipher_alpha)
print("HELLO".translate(table))
```

**Output**
```text
ITSSG
```

### Transposition cipher

A **transposition cipher** encrypts by **rearranging the positions** of the characters according to a fixed pattern, without changing the characters themselves. For example, in a 2-rail (rail fence) transposition, the letters in odd positions are written first and then the letters in even positions.

**Rail fence transposition of HELLOWORLD**
```python
def rail_fence(text):
    # 2-rail transposition: letters at even positions, then odd positions
    return text[0::2] + text[1::2]

print(rail_fence("HELLOWORLD"))
```

**Output**
```text
HLOOLELWRD
```

### Vigenère cipher

The **Vigenère cipher** uses a **keyword** to decide how much to shift each letter. Each letter of the message is shifted by the matching letter of the keyword (A = 0, B = 1, ...), and the keyword is repeated as needed. Because different letters get different shifts, it is harder to break than the Caesar cipher.

#### Vigenère cipher

Encrypt ATTACKATDAWN with the keyword LEMON.

| Plaintext | A | T | T | A | C | K | A | T | D | A | W | N |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Key letter | L | E | M | O | N | L | E | M | O | N | L | E |
| Shift | 11 | 4 | 12 | 14 | 13 | 11 | 4 | 12 | 14 | 13 | 11 | 4 |
| Ciphertext | L | X | F | O | P | V | E | F | R | N | H | R |

For example T (19) + M (12) = 31, and 31 mod 26 = 5 = F.

ATTACKATDAWN → LXFOPVEFRNHR

**Vigenère cipher in Python**
```python
def vigenere_encrypt(plain, key):
    result = ""
    k = 0                          # position in the keyword
    for ch in plain:
        if ch.isalpha():
            shift = ord(key[k % len(key)]) - 65
            result += chr((ord(ch) - 65 + shift) % 26 + 65)
            k += 1
        else:
            result += ch
    return result

print(vigenere_encrypt("ATTACK AT DAWN", "LEMON"))
```

**Output**
```text
LXFOPV EF RNHR
```

**Comparison of the four classical ciphers**

| Cipher | Type | How it works | Key | Strength |
| --- | --- | --- | --- | --- |
| Caesar | Substitution | Every letter shifted by the same number | A number (1 to 25) | Very weak: only 25 keys to try |
| Substitution | Substitution | Each letter replaced by a letter from a mixed alphabet | The substitution alphabet | Weak: broken by letter frequency |
| Transposition | Transposition | Letters kept, positions rearranged | The pattern (for example number of rails) | Weak alone; stronger when combined |
| Vigenère | Polyalphabetic substitution | Each letter shifted by the matching keyword letter | A keyword | Stronger than Caesar; still breakable |

> **Common mistake**
> Substitution changes the
>
> letters
>
> ; transposition changes only their
>
> order
>
> . In a transposition ciphertext the same letters appear as in the plaintext.
>

## 6.7, 6.7.1 Types of security protocols · Often examined

Security protocols are rules and procedures that protect data and communication on networks. They keep sensitive information, like passwords, private; verify user identities; and make sure data is not changed during transmission. The important protocols are:

- **TLS (Transport Layer Security) / SSL (Secure Sockets Layer)** — Cryptographic protocols that secure internet communication. They provide encryption and authentication so that data between a client and a server stays confidential and unaltered. SSL is the older predecessor; TLS is used today in web browsers, e-mail clients and many online services.
- **IPsec (Internet Protocol Security)** — A set of protocols that secures Internet Protocol (IP) communication by authenticating and encrypting each IP packet. It is often used for VPNs, to create secure channels between networks, remote clients and gateways.
- **SSH (Secure Shell)** — A protocol for secure remote access to servers and network devices, with strong authentication and encrypted communication; essential for secure system administration (normally port 22).
- **Secure file transfer protocols** — Protocols that protect files during transfer: SFTP (SSH File Transfer Protocol) sends files through an encrypted SSH connection; FTPS (FTP over SSL) adds SSL/TLS encryption to FTP.
- **HTTPS (Hypertext Transfer Protocol Secure)** — An extension of HTTP used for secure communication over a computer network. It encrypts data exchanged between a web browser and a website (using TLS), so passwords and payment details are protected from eavesdropping and tampering.

**Comparison of security protocols**

| Protocol | Protects | Main use | Example |
| --- | --- | --- | --- |
| SSL/TLS | Any client-server connection | Web browsing, e-mail, online services | Padlock in the browser |
| IPsec | Every IP packet at the network layer | VPNs, network-to-network links | Office VPN for staff working from home |
| SSH | Remote command sessions | Secure remote login and server administration | Admin logs in to a web server |
| SFTP / FTPS | Files in transit | Uploading and downloading files securely | Uploading website files to a host |
| HTTPS | Web pages and forms | Secure browsing, online banking and shopping | https:// bank website |

**HTTP compared with HTTPS**

| HTTP | HTTPS |
| --- | --- |
| Data sent as plain text | Data encrypted with TLS |
| Port 80 | Port 443 |
| Anyone on the path can read or change data | Protects against eavesdropping and tampering |
| No proof of website identity | Digital certificate proves the website is genuine |

> **Common mistake**
> FTP and HTTP are
>
> not
>
> secure protocols; they send data, even passwords, as plain text. The secure versions are SFTP/FTPS and HTTPS.
>

## 6.8 Troubleshooting security problems · Often examined

**Troubleshooting security problems** means finding and fixing issues to protect systems and applications. It involves understanding the setup, checking logs and running vulnerability tests, and following good practices such as keeping software updated, educating users and planning for incidents. Security is an ongoing process that needs constant assessment and adjustment.


![Seven boxes: identify issue, understand setup, access control, user education, regular backups, document and learn, test and assess, with an arrow back to the start.](images/unit-6-impacts-of-computing-fig05.svg)

*Steps for troubleshooting security problems (book Fig. 6.38)*


1. Identify the issue : clearly define the security problem; gather all information about the symptoms and the systems or applications involved.
2. Understand the environment : learn how the systems and apps are set up, what they need to work and how they are linked in the network, to find weaknesses attackers may use.
3. Access control and permissions : check access control lists, user permissions and roles so only authorized users reach sensitive data and functions.
4. User education : teach users not to click strange emails or websites, to make strong passwords and to report security issues quickly.
5. Regular backups : back up data and check that it can be restored, which is crucial after attacks like ransomware.
6. Document and learn : write down what happened and how it was fixed, so similar problems do not happen again.
7. Regular testing and assessment : continuously test security measures to find and reduce new threats.

> **In real life**
> A school laptop becomes slow and shows pop-ups. Identify: pop-ups started after a free game was installed. Environment: the laptop is on the school network. Access: the student account had admin rights, so remove them. Educate: explain safe downloads. Back up files, remove the malware, document the incident, and scan all lab computers.
>

## 6.9, 6.9.1 Identifying a cybersecurity threat · Often examined

A common cybersecurity threat is a **phishing attack**: tricking people into giving away passwords or personal data through fake emails, websites or messages.

#### Warning signs of a phishing message

- Urgent or threatening language ('your account will be closed today').
- Sender address or link that does not exactly match the real organization (for example hbl-support.xyz ).
- Requests for passwords, OTP codes, PINs or card numbers, which genuine organizations never ask for by message.
- Unexpected attachments, spelling mistakes and offers that are too good to be true.

### Strategies for identifying cybersecurity threats

**Strategies for identifying and reducing threats**

| Strategy | What is done | How it helps |
| --- | --- | --- |
| Employee training and awareness | Regularly train staff to spot phishing; be careful with unexpected emails asking for sensitive information or containing suspicious links or attachments | The user becomes the first line of defence |
| Email filtering and anti-phishing software | Strong filters catch and block phishing emails; software scans emails for threats | Threats are stopped before reaching inboxes |
| Secure communication protocols | Use HTTPS websites and encrypted email; check that websites and senders are genuine | Data cannot be read in transit; fake sites are noticed |
| Web content filtering | Web filters block known phishing sites and harmful content | Users cannot open dangerous sites even by mistake |
| Security updates and patch management | Update all software, operating systems and applications with the latest security patches | Known weaknesses are closed, so attacks are less likely |

> **Remember**
> These strategies lower the risk of phishing and improve overall cybersecurity. Stay informed about new threats and adjust security measures as needed.
>

## 6.10, 6.10.1 Computational perspectives

**Computational perspectives** involve using computers to solve problems by breaking complex tasks into simple steps. This approach helps us create efficient solutions and innovate. Learning these skills improves problem-solving and critical thinking and prepares students for future careers.

#### Significance of computational perspectives

- Future careers : as technology advances, almost every job uses computing, so these skills keep students competitive in a digital world.
- Solving complex problems efficiently : computational thinking (decomposition, patterns, abstraction, algorithms) turns a large problem into manageable steps.
- Innovation : new ideas come from seeing how computing can improve a task.
- Critical thinking and adaptability : students learn to test ideas, judge results and adapt to new technologies, which the job market values.

> **In real life**
> Planning safe bus routes for a school: decompose (list stops), find patterns (students near each other), abstract (map as points and roads) and write an algorithm (shortest route). The same thinking is used in logistics and ride-hailing apps.
>

## 6.11, 6.11.1 Computing applications and the role of collaboration

Good computing applications are rarely made by one person. When **diverse teams** work together, they combine their skills, experiences and perspectives, which leads to more innovative and user-friendly software that meets the needs of a wider audience. Collaboration also allows resource sharing and more effective problem-solving, improving the quality of the final product.

#### Importance of collaboration in enhancing computing application design

| Benefit | Explanation |
| --- | --- |
| Diverse perspectives | People from different backgrounds bring a wider range of ideas, so designs are more creative and appeal to a broader audience. |
| Enhanced innovation | People from different fields combine various technologies and methods, giving groundbreaking innovations. |
| User-centric design | Involving end-users and stakeholders makes the product meet their needs; feedback makes apps more user-friendly and accessible. |
| Resource sharing | Teams share knowledge, tools and money, so work moves faster and the product is better. |
| Problem solving | Different ideas and skills make the team's problem-solving stronger. |

> **In real life**
> An educational app designed with teachers, students, a visually impaired user and an Urdu-language expert will include screen-reader support and a bilingual interface that a single programmer might forget.
>

## 6.12 Resources for equal information accessibility · Often examined

**Equal information accessibility** (equity of access) means that everyone can get and use information, no matter who they are, where they live, how much money they have or whether they have a disability. The gap between people who have access to digital technology and those who do not is called the **digital divide** (digital gap). The book suggests these resources:

**Resources for equal information accessibility**

| Resource | What it is | Who it helps |
| --- | --- | --- |
| Digital libraries | Online libraries with free access to textbooks and articles for anyone with internet | Students who cannot buy books; reduces the digital gap and encourages lifelong learning |
| Accessible learning platforms | E-learning platforms with screen readers, captions and alternative content formats | People with disabilities and different learning needs |
| Community information centers | Centers with computers, internet and learning materials in underserved areas | Rural and poor communities; gives access, skills and social connection |
| Mobile applications | Easy phone apps for healthcare or job help, respectful of cultures, in many languages | People who own only a phone or read only local languages |
| Open Educational Resources (OER) | Free resources that anyone can use, change and share | Teachers and learners who adapt content to their needs |
| Digital literacy programs | Programs that teach wise internet use: finding reliable information, using tools safely, protecting privacy | New internet users, elderly people, communities at risk of scams |
| Partnerships and collaborations | Government, schools, non-profits and businesses working together on access problems | Everyone who lacks access, whatever their money or other problems |

#### Strategies to provide equity in collaboration

- Make sure every participant has the needed device, internet and skills (lend devices, offer offline or low-data options).
- Share material in accessible formats (captions, readable fonts, screen-reader friendly documents) and in languages people understand.
- Record meetings and use shared documents so people in other time zones or with weak connections can still contribute.

> **In real life**
> Examples in Pakistan: the Allama Iqbal Open University and Taleemabad offer free online lessons; telecentres and IT labs in union councils act as community information centers.
>

## 6.13 Collaborative tools · Often examined

**Collaborative tools** are software applications designed to make teamwork and communication easy for people who may be working remotely or in different places. They let team members work on projects together, share information and communicate effectively.

**Well-known collaborative tools**

| Tool | Type | Main features | Typical use |
| --- | --- | --- | --- |
| Google Drive | Cloud storage and file sharing | Save documents, spreadsheets and presentations in the cloud; real-time co-editing, seeing changes as they happen | Group assignment written together |
| Slack | Team messaging | Channels based on topics or projects, direct messages, file sharing, connection with other tools | Daily team communication |
| Trello | Project management | Boards, lists and cards; move cards as tasks progress; comments, attachments and due dates | Tracking who is doing which task |
| Microsoft Teams | Collaboration platform | Chat, video meetings, file storage and app integration in one place | Online classes and office teamwork |
| Zoom | Video conferencing | Virtual meetings, webinars and calls; screen sharing, chat and recording | Remote meetings and lectures |

> **Tip**
> Safe use of collaborative tools: share files with named people (not 'anyone with the link') when data is private, protect meetings with passcodes and waiting rooms, and remove members who leave the project.
>

## Key terms

- **Security protocol** — A set of rules and procedures that protects data and communication from unauthorized access, tampering and interception.
- **Confidentiality** — Keeping data readable only by authorized people, mainly through encryption.
- **Data integrity** — Information remaining accurate, consistent and unaltered during storage, transmission and processing.
- **Authentication** — Verifying the identity of a user or device, for example with passwords, MFA or digital certificates.
- **Access control** — Mechanisms that decide who can access, change or send data.
- **Digital certificate** — An electronic document used to prove ownership of a public key or website.
- **VPN (Virtual Private Network)** — An encrypted tunnel over the internet for secure remote connections.
- **Data collection** — Gathering information from sources such as surveys, interviews, sensors or software for analysis and decision-making.
- **Identity theft** — Use of someone's personal details without permission to commit fraud.
- **Data breach** — An attack in which an organization or website loses its customers' data.
- **Online scam** — A fake website or advertisement that fools people into giving personal information or money.
- **Cyber-attack** — A deliberate attempt to damage, disrupt or gain unauthorized access to systems or data, targeting security and privacy.
- **DDoS attack** — Many infected computers flood a website or system with traffic so it becomes slow or unavailable.
- **Botnet** — A network of infected computers controlled by an attacker, used for example in DDoS attacks.
- **Ransomware** — Malicious software that locks or encrypts files and demands a ransom to unlock them.
- **Spyware** — Harmful software that secretly collects information about a user and sends it to an attacker.
- **Virus** — A program that copies itself, infects files or software and spreads when infected files are shared.
- **Phishing** — Tricking people into giving sensitive details through fake emails, websites or messages that pretend to be from a reliable source.
- **Malware** — Malicious software such as viruses, spyware, Trojans, worms, ransomware and adware.
- **Two-factor authentication (2FA)** — Security method requiring two separate forms of identification from different categories (know, have, are).
- **Multi-factor authentication (MFA)** — Authentication that uses two or more independent factors.
- **Biometric verification** — Confirming identity with unique physical or behavioral traits such as fingerprints, face, iris or voice.
- **Cryptography** — Securing communication and data by transforming it into a form only authorized parties can read.
- **Plaintext / ciphertext** — The original readable message / the encrypted unreadable message.
- **Encryption / decryption** — Converting plaintext to ciphertext / converting ciphertext back to plaintext.
- **Key** — A secret parameter used for encryption and decryption.
- **Symmetric cryptography** — Encryption using the same key for encryption and decryption; fast and efficient.
- **Asymmetric cryptography** — Public-key encryption using a public key to encrypt and a private key to decrypt.
- **Caesar cipher** — Substitution cipher in which every letter is shifted by a fixed number of positions.
- **Substitution cipher** — Cipher that replaces each letter with another according to a substitution alphabet.
- **Transposition cipher** — Cipher that rearranges the positions of characters without changing them.
- **Vigenère cipher** — Cipher that shifts each letter by the matching letter of a repeated keyword.
- **TLS / SSL** — Cryptographic protocols that encrypt and authenticate internet communication; SSL is the predecessor of TLS.
- **IPsec** — Protocol suite that authenticates and encrypts each IP packet; used for VPNs.
- **SSH** — Secure Shell: protocol for secure remote access to servers and network devices.
- **SFTP / FTPS** — Secure file transfer: FTP through SSH / FTP with SSL/TLS encryption.
- **HTTPS** — HTTP secured with TLS, encrypting data between browser and website.
- **Troubleshooting security problems** — Finding and fixing security issues to protect systems and applications.
- **Patch management** — Regularly updating software with the latest security patches.
- **Web content filtering** — Blocking access to known phishing sites and harmful content.
- **Computational perspectives** — Using computers to solve problems by breaking complex tasks into simple steps.
- **Digital divide** — The gap between people who have access to digital technology and information and those who do not.
- **Digital library** — Online repository offering free access to educational materials.
- **Accessible learning platform** — E-learning platform designed for people with disabilities, with screen readers and captions.
- **Community information center** — A center with computers, internet and learning materials for underserved communities.
- **Open Educational Resources (OER)** — Free educational materials that anyone can use, change and share.
- **Digital literacy** — The skill of using the internet and digital tools wisely, safely and critically.
- **Collaborative tools** — Software that helps people work and communicate together remotely, such as Google Drive, Slack, Trello, Microsoft Teams and Zoom.

## Multiple choice questionsp. 179–180

### Q1 · 2026 Annual I, Set D, MCQ 10

What is the primary purpose of security protocols?

- A. To speed up data transmission
- **B. To protect data and prevent unauthorized access** ← correct answer
- C. To lower the cost of data transmission
- D. To improve the appearance of web pages

**Why**

Security protocols are rules and procedures that protect data from unauthorized access, tampering and interception. Speed, cost and appearance are not their purpose; encryption can even make transmission slightly slower.

### Q2

What technique is used by security protocols to maintain confidentiality?

- A. Authentication
- **B. Encryption** ← correct answer
- C. Data backup
- D. Data recovery

**Why**

Encryption changes data into a form that only authorized parties with the decryption key can read, which keeps it confidential. Authentication checks identity; backup and recovery bring back lost data.

### Q3

Which method ensures data integrity during transmission?

- A. Encryption
- **B. Hashing and digital signatures** ← correct answer
- C. Phishing
- D. File sharing

**Why**

A **hash** is a short fingerprint of the data; if even one bit changes on the way, the hash no longer matches. A **digital signature** (an encrypted hash) also proves who sent the data. Together they detect any change, which is exactly what integrity means.

Encryption mainly gives confidentiality, so it is a tempting but weaker choice. Phishing is an attack.

### Q4

Which of the following verifies user or device identity?

- A. Access control
- B. Encryption
- **C. Authentication** ← correct answer
- D. Data recovery

**Why**

Authentication verifies the identity of a user or device, for example with a password, multi-factor authentication or a digital certificate. Access control comes after it and decides what the verified user may do.

### Q5

What do security protocols use to control who can access or modify data?

- A. Authentication
- **B. Access control** ← correct answer
- C. Malware protection
- D. Cryptography

**Why**

Access control mechanisms (permissions, roles, access control lists) decide who can access, change or send data.

### Q6

What type of software protects against malware and viruses?

- A. Digital signatures
- **B. Firewalls and anti-malware tools** ← correct answer
- C. Access control mechanisms
- D. SSL/TLS

**Why**

The book names firewalls and anti-malware tools as security measures that protect against malware, viruses and cyberattacks. SSL/TLS protects data in transit, not the computer from malware.

### Q7

Which of the following is an example of a type of cyberattack mentioned in the text?

- A. Authentication
- **B. Ransomware** ← correct answer
- C. Access Control
- D. Hardware failure

**Why**

Ransomware locks or encrypts files and demands a ransom; it is one of the cyber-attacks in section 6.4.1. Authentication and access control are defences, and hardware failure is an accident, not an attack.

### Q8

What does Two-Factor Authentication (2FA) typically combine?

- A. A password and encryption
- **B. A password and a secondary form of ID** ← correct answer
- C. An IP address and encryption
- D. A virus scan and a firewall

**Why**

2FA combines two different factors, usually a password (something you know) with a second form of identification such as an OTP on a phone (something you have) or a fingerprint (something you are).

### Q9

What is an example of asymmetric cryptography?

- A. Sharing a common key for encryption
- **B. Using public and private keys** ← correct answer
- C. Using the same key for encryption and decryption
- D. Changing data transmission speed

**Why**

Asymmetric (public-key) cryptography uses a key pair: a public key to encrypt and a private key to decrypt. Options A and C describe symmetric cryptography.

### Q10

Which security protocol is commonly used to secure internet communication?

- **A. TLS/SSL** ← correct answer
- B. FTP
- C. UDP
- D. HTTP

**Why**

TLS and its predecessor SSL encrypt and authenticate data between a client and a server. FTP and HTTP send data as plain text, and UDP is a transport protocol with no security.

### Q11

Which cipher shifts each letter by a fixed number in the alphabet?

- A. Vigenère cipher
- B. Transposition cipher
- **C. Caesar cipher** ← correct answer
- D. Substitution cipher

**Why**

The Caesar cipher shifts every letter by the same fixed number, for example 3 (A to D). Vigenère uses a different shift for each letter from a keyword, and transposition only rearranges letters.

### Q12

Which security protocol is used for secure remote access?

- A. Ipsec
- **B. SSH** ← correct answer
- C. HTTP
- D. FTP

**Why**

SSH (Secure Shell) gives secure remote access to servers and network devices with strong authentication and encryption. IPsec is also used for VPNs, but the book names SSH as the protocol for secure remote access and administration.

### Q13

What is phishing?

- A. A type of encryption method
- **B. An attack where fake emails trick users into giving sensitive information** ← correct answer
- C. A method to secure data transmission
- D. A secure file transfer protocol

**Why**

Phishing deceives people into giving away passwords or card numbers by pretending to be a trusted source, usually through fake emails, websites or messages.

### Q14

Which best practice can help prevent identity theft?

- A. Sharing passwords with trusted individuals
- **B. Using strong, unique passwords** ← correct answer
- C. Storing all sensitive information in the cloud
- D. Ignoring financial statements

**Why**

Strong, unique passwords for every account (kept in a password manager) are a best practice from section 6.3. Sharing passwords and ignoring statements increase the risk.

### Q15

What does cryptography protect?

- A. Physical hardware
- **B. Data and communication** ← correct answer
- C. Marketing strategies
- D. System updates

**Why**

Cryptography secures communication and data by transforming them into a form that only authorized parties can read.

### Q16

Which of the following is an example of a security method used to enhance user authentication?

- A. DDoS attack
- B. Spyware
- **C. Biometric verification** ← correct answer
- D. Phishing

**Why**

Biometric verification confirms identity using fingerprints, face or iris, so it strengthens authentication. The other three options are attacks.

### Q17

Which of the following tools is commonly used to support online collaboration in computing projects?

- A. Photoshop
- **B. Google Drive** ← correct answer
- C. Excel
- D. VLC Media Player

**Why**

Google Drive stores files in the cloud and lets several people edit the same document in real time. Photoshop and VLC are single-user applications, and desktop Excel is not a collaboration service by itself.

## Short response questions (SRQs)p. 180–181

### Q1 · 3 marks

Why is it important to apply security measures when using online platforms?

**Solution**

Online platforms (e-mail, cloud drives, video meetings, social media) hold and transmit our personal and project data over the internet, where attackers can reach it. Security measures are important because they:

- protect privacy : passwords, CNIC numbers and bank details are not stolen, which prevents identity theft and fraud;
- stop cyber-attacks such as phishing, malware and ransomware from damaging files or accounts;
- keep shared work accurate and available , so no unauthorized person changes or deletes it, and build trust between collaborators.

Examples of such measures are strong passwords, 2FA, HTTPS connections and limited sharing permissions.

### Q2 · 3 marks

What are the main functions of security protocols in today's digital world?

**Solution**

A security protocol is a set of rules and procedures that protects data and communication on networks. Its main functions are:

- Confidentiality : encrypt data so only authorized people can read it.
- Integrity : make sure data is not changed during storage or transmission.
- Authentication : verify the identity of users and devices (passwords, MFA, digital certificates).
- Access control : allow only authorized users to access or change data.
- Secure transmission : protect data in transit, for example with SSL/TLS and VPNs.
- Protection and recovery : guard against malware and support backup and recovery.

### Q3 · 2026 Annual I, Set B, Q.2 (ii) OR · 3 marks

What are the key reasons for using security protocols to protect data?

**Solution**

Data is attacked by unauthorized access, tampering and interception, so security protocols are used for these key reasons:

- to keep data confidential through encryption;
- to maintain data integrity , so that data stays accurate and unaltered;
- to authenticate users and devices and to control access to data;
- to transmit data securely (SSL/TLS, VPN) so spies cannot read it;
- to protect against malware and allow backup and recovery after an attack or hardware failure;
- to follow laws (compliance), reduce risk and build users' trust.

Example: HTTPS protects a student's login details when an online admission form is submitted.

### Q4 · 3 marks

How can sharing private information lead to identity theft?

**Solution**

**Identity theft** is the use of someone's personal details (name, CNIC, card number) without permission to commit fraud. When we share private information carelessly, thieves can collect it:

- Phishing : a fake message makes us type our password or card details on a false website.
- Data breaches : details we gave to a website are leaked when that website is hacked.
- Over-sharing online and online scams : posts showing date of birth, address or ID photos, or fake prize offers, give thieves enough data.
- Lost or stolen items : a lost phone or wallet exposes documents.

With these details the thief can open accounts, take loans or shop in our name, causing money loss and damage to reputation.

### Q5 · 3 marks

What are the benefits and potential privacy issues of biometric verification?

**Solution**

**Biometric verification** confirms identity using unique physical or behavioral traits such as fingerprints, face, iris or voice.

##### Benefits

- Convenient: no need to remember passwords or PINs.
- Hard to fake, guess or share, so it is secure.
- Fast: a touch or a glance unlocks the device.

##### Privacy issues

- Biometric data is very sensitive; if it is stolen it cannot be changed like a password.
- Users may not know how and where their data is stored, shared or used (for example for tracking).

### Q6 · 3 marks

What does Two-Factor Authentication (2FA) require for user identification?

**Solution**

2FA requires **two separate forms of identification**, taken from two **different** categories, before access is given to a system, account or app. The categories are:

1. something you know , such as a password or PIN;
2. something you have , such as a smartphone receiving a one-time code, a token or a smart card;
3. something you are , such as a fingerprint or face scan.

Example: a bank app asks for the password and then an OTP sent by SMS. If the password is stolen, the attacker still needs the phone.

### Q7 · 3 marks

Name one advantage and one disadvantage of Biometric Verification.

**Solution**

Biometric verification identifies a person by a unique trait such as a fingerprint, face or iris.

##### Advantage

It is **convenient and hard to fake**: the user does not need to remember a password or PIN, and a fingerprint cannot easily be guessed, copied or shared with another person.

##### Disadvantage

It raises **privacy concerns**: biometric data is sensitive, and if the stored template is stolen it cannot be replaced the way a password can be changed. It also needs special hardware and may fail with an injured finger.

### Q8 · 3 marks

What is the primary purpose of cryptography in data transmission?

**Solution**

The primary purpose of cryptography in transmission is to keep data **secure while it moves** between locations. It converts readable **plaintext** into unreadable **ciphertext** using a key, so only an authorized receiver with the correct key can decrypt it.

- Confidentiality : an eavesdropper who intercepts the data sees only meaningless ciphertext.
- Integrity : any change made on the way can be detected (hashes, digital signatures).
- Authentication : digital signatures prove who sent the data.

Example: SSL/TLS encrypts card details between a browser and an online shop.

### Q9 · 2026 Annual I, Set B, Q.2 (xi) · 3 marks

Describe the Caesar Cipher in brief.

**Solution**

The **Caesar cipher** is one of the oldest and simplest encryption methods. It is a **substitution cipher** in which every letter of the plaintext is shifted by a **fixed number** of positions (the key) in the alphabet; the letters wrap round after Z.

> C = (P + k) mod 26, P = (C − k) mod 26
>

Here P is the position of the plain letter (A = 0), k is the shift and C the position of the cipher letter. With k = 3: A becomes D, B becomes E, and HELLO becomes KHOOR. It is easy to break because there are only 25 possible keys.

### Q10 · 3 marks

What protocol is used for secure communication over the internet?

**Solution**

**HTTPS (Hypertext Transfer Protocol Secure)**, which works on top of **TLS/SSL (Transport Layer Security / Secure Sockets Layer)**, is used for secure communication over the internet.

- TLS/SSL encrypts the data and authenticates the server, so data between client and server stays confidential and unaltered.
- HTTPS uses TLS to encrypt everything exchanged between a web browser and a website, such as passwords and payment details.
- It protects against eavesdropping and tampering; the padlock and https:// in the address bar show it is active.

Other secure protocols are SSH for remote access and IPsec for VPNs.

### Q11 · 3 marks

Why is it important to understand how and when your information is collected and used online?

**Solution**

Websites and apps collect data through forms, cookies, sensors and app permissions, and use it for services, advertising and analytics. Understanding this is important because:

- we can give informed consent and refuse permissions an app does not need (for example a torch app asking for contacts);
- we can protect our privacy and reduce the risk of identity theft if the data is leaked or sold;
- we can check that organizations are transparent, ask permission and follow the law , and hold them responsible if they misuse data;
- we can make better choices about which services to trust.

### Q12 · 3 marks

Why is collaboration important in the design of computing technologies, especially when addressing equity in access to information?

**Solution**

Collaboration brings together people with different skills, backgrounds and needs. In design this gives **diverse perspectives, more innovation, user-centric design, resource sharing and stronger problem solving**.

For **equity of access** it is especially important because:

- users with disabilities, rural users and speakers of different languages can tell designers what they need (screen readers, captions, local languages, low-data modes);
- government, schools, non-profits and businesses can share money and infrastructure to reach underserved communities;
- the final product then serves everyone, not only the people who built it.

## Extended response questions (ERQs)p. 181

### Q1 · 5 marks

How do security protocols ensure data protection in today's digital world, and what specific techniques and measures do they employ to maintain confidentiality, integrity, and authentication?

**Solution**

#### Security protocols

A **security protocol** is a set of rules and procedures that protects data and communication from unauthorized access, tampering and interception. Every time we log in, pay online or send a file, protocols such as HTTPS, SSL/TLS, SSH and IPsec work in the background to protect the data.

#### How they ensure data protection

- They encrypt data so it cannot be read by outsiders.
- They verify identities before any data is exchanged.
- They control access so users reach only what they are allowed to.
- They secure transmission over the internet using SSL/TLS and VPNs.
- They support firewalls and anti-malware tools , backup and recovery , and legal compliance , which reduces risk and builds trust.

#### Confidentiality: techniques

Confidentiality means only authorized people can read the data. It is maintained by **encryption**: plaintext is converted into ciphertext with a key.

- Symmetric encryption (one shared key) for fast encryption of large data.
- Asymmetric encryption (public and private keys) for safe key exchange.
- SSL/TLS and HTTPS encrypt data between browser and server; VPNs/IPsec encrypt all traffic of a remote user; SFTP/FTPS encrypt file transfers.

#### Integrity: techniques

Integrity means data stays accurate, consistent and unaltered during storage, transmission and processing.

- Hashing : a hash (fingerprint) of the data is sent with it; a changed message gives a different hash.
- Digital signatures : the sender signs the hash with a private key, so changes and forgery are detected.
- Encryption and access control stop unauthorized changes and fraud; backups restore correct data after damage.

#### Authentication: techniques

Authentication verifies who the user or device is.

- Usernames and passwords (something you know).
- Multi-factor / two-factor authentication such as password plus OTP.
- Biometric verification (fingerprint, face).
- Digital certificates : electronic documents that prove a website or device owns its public key; HTTPS uses them to show the website is genuine.

| Goal | Technique | Protocol example |
| --- | --- | --- |
| Confidentiality | Encryption (symmetric, asymmetric) | HTTPS, TLS, IPsec, SFTP |
| Integrity | Hashing, digital signatures | TLS, IPsec |
| Authentication | Passwords, 2FA, biometrics, digital certificates | TLS certificates, SSH keys |

#### Conclusion

By combining encryption, integrity checks and strong authentication with access control and backups, security protocols keep data private, correct and available in today's digital world.

### Q2 · 2026 Annual I, Set D, Q.2 (iv) OR · 5 marks

What are the primary risks associated with sharing private information online, and how can individuals protect themselves against identity theft?

**Solution**

#### Introduction

Private information includes name, CNIC number, address, phone number, passwords and bank card details. Sharing it online increases the risk of **identity theft**: the use of someone's personal details without permission to commit fraud, which causes money loss and damage to reputation.

#### Primary risks of sharing private information

- Phishing : scammers send fraudulent emails, SMS or messages that look as if they come from a bank or trusted organization and ask for passwords or financial details.
- Data breaches : when an organization or website is attacked, customer data is leaked; anyone who shared data with that site is at risk. Thieves then pretend to be trustworthy to get even more information.
- Lost or stolen items : wallets, laptops, phones or documents with personal data can be lost or stolen and used by identity thieves.
- Online scams : fake websites and advertisements (prizes, jobs, cheap products) fool people into giving personal information or paying money to the wrong place.
- Over-sharing on social media : birthdays, school names and location tags help criminals answer security questions or guess passwords.

#### How to protect yourself against identity theft

1. Be careful about sharing personal information, especially when asked by email, phone or social media; genuine banks never ask for a PIN or OTP.
2. Use strong, unique passwords for every account and a password manager to remember them.
3. Enable multi-factor authentication (MFA/2FA) , so a stolen password alone is useless.
4. Check bank statements and credit reports regularly for unusual activity and report it at once.
5. Protect physical items such as CNIC, passport and cards; lock phones and laptops with a PIN or biometric.
6. Learn about common scams , verify links and senders, use HTTPS websites, and be cautious with unfamiliar people or organizations.
7. Keep devices updated and use antivirus software, so spyware cannot steal data.

#### Conclusion

Most identity theft starts with information that the victim shared or failed to protect. Staying alert and following these practices greatly reduces the risk.

### Q3 · 2026 Annual I, Set B, Q.5 OR · 5 marks

How do different types of cyber-attacks, such as DDoS, ransomware, spyware, viruses, and phishing, threaten the security and privacy of individuals and organizations?

**Solution**

A **cyber-attack** is a deliberate attempt to damage, disrupt or gain unauthorized access to computers, networks or data. Attacks threaten **security** (systems stop working, data is damaged) and **privacy** (personal data is stolen).

#### DDoS (Distributed Denial of Service)

Many infected computers (a botnet) flood a website or system with too much traffic at the same time. The target is overloaded and becomes slow or unavailable. **Threat**: an online bank, e-commerce site or government portal cannot serve real users; organizations lose money and reputation; sometimes the attack hides another break-in.


![Attacker controls infected computers that flood a target server.](images/unit-6-impacts-of-computing-fig06.svg)

*DDoS attack*


#### Ransomware

Malicious software that locks or encrypts files and demands a ransom to unlock them. **Threat**: hospitals, companies and individuals lose access to important data; work stops; paying the ransom does not guarantee recovery, and data may also be leaked.

#### Spyware

Harmful software that secretly records what you type, takes screenshots and watches online activity, then sends the data to an attacker. **Threat**: a serious privacy attack; passwords, bank details, private messages and business secrets are stolen without the victim knowing.

#### Viruses

Programs that copy themselves, infect files and spread when infected files are shared. **Threat**: corrupted or deleted data, crashed systems, and spreading infection across an organization's network.

#### Phishing

Fake emails, websites or messages pretend to be a reliable source and trick people into giving passwords or credit card numbers. **Threat**: account takeover, identity theft and financial fraud for individuals; for organizations, one fooled employee can let attackers into the whole network.

| Attack | Security threat | Privacy threat |
| --- | --- | --- |
| DDoS | Service unavailable | Low (may cover another attack) |
| Ransomware | Files locked, work stops | Data may be stolen and leaked |
| Spyware | Hidden software on system | High: keystrokes and passwords stolen |
| Virus | Corrupts data, crashes system | Can open a backdoor for data theft |
| Phishing | Account takeover | High: user gives away personal data |

#### Protection

Firewalls and anti-malware tools, regular updates, offline backups, 2FA, email filtering and user awareness training reduce these threats.

### Q4 · 5 marks

Discuss the process and benefits of Biometric Verification, as well as the privacy concerns associated with it.

**Solution**

#### Biometric verification

**Biometric verification** is a security method that confirms a person's identity using unique **physical traits** (fingerprints, facial features, iris patterns) or **behavioral traits** (voice, typing pattern, walking pattern). It is *something you are*, so it can also be one factor of 2FA.

#### Process

1. Enrolment : the user's trait is captured once by a sensor (fingerprint scanner, camera) and converted into a digital template that is stored securely.
2. Capture of sample : to access a system or device, the user provides a biometric sample, for example touches the scanner or looks at the camera.
3. Matching : the system extracts features from the new sample and compares them with the stored template.
4. Decision : if the similarity is above a set limit, identity is confirmed and access is granted; otherwise access is refused or another method (PIN) is asked for.

#### Benefits

- Convenience : no passwords or PINs to remember or type.
- Hard to fake : traits are unique and difficult to copy, guess or share.
- Speed : identity is checked in a second, useful for phones, offices and airports.
- Accountability : an action can be linked to a real person (for example biometric attendance or SIM verification by NADRA data).
- Stronger security when combined with a password in 2FA.

#### Privacy concerns

- Biometric data is highly sensitive and permanent ; if a database is breached, a person cannot change a fingerprint as a password can be changed.
- Users may not know how it is stored and used ; data could be shared or used for tracking and surveillance without consent.
- Face recognition can identify people in public without their knowledge.
- Errors (false rejection or false acceptance) and injuries can lock out genuine users.

#### Conclusion

Biometric verification is convenient and strong, but organizations must store biometric data in encrypted form, collect it only with consent and use it only for the stated purpose.

### Q5 · 5 marks

Describe how cryptography ensures the safe transmission of data, detailing the difference between symmetric and asymmetric encryption.

**Solution**

#### Cryptography and safe transmission

**Safe data transmission** means securing information as it moves between locations. **Cryptography** makes this possible by transforming readable **plaintext** into unreadable **ciphertext** using a **key** (encryption). Only an authorized receiver with the right key can convert it back (decryption). If a hacker intercepts the data on the way, only meaningless ciphertext is seen.

- Confidentiality : data stays private in transit.
- Integrity : hashes and digital signatures show if data was changed.
- Authentication : digital signatures and certificates prove who sent the data.
- Protocols such as SSL/TLS, HTTPS, IPsec and SFTP apply cryptography automatically.

#### Symmetric encryption

Uses the **same secret key** to encrypt and decrypt. It is fast and efficient, so it is ideal for large volumes of data, but the key must be shared securely, because anyone who has it can read the data. Examples: AES, DES.

#### Asymmetric encryption

Also called public-key cryptography. It uses **two keys**: a **public key** (shared with everyone) for encryption and a **private key** (kept secret by the owner) for decryption. It allows secure communication without sharing a secret key and gives digital signatures, but it is slower. Examples: RSA, ECC.


![Symmetric uses one key for both steps; asymmetric uses public key to encrypt and private key to decrypt.](images/unit-6-impacts-of-computing-fig07.svg)

*Symmetric and asymmetric encryption*


| Point | Symmetric | Asymmetric |
| --- | --- | --- |
| Number of keys | One shared key | Two keys (public, private) |
| Key used | Same key encrypts and decrypts | Public key encrypts, private key decrypts |
| Speed | Fast | Slower |
| Key distribution | Difficult: secret key must be sent safely | Easy: public key can be published |
| Extra feature | None | Digital signatures for authentication |
| Use | Bulk data, disk and file encryption | Key exchange, e-mail, signatures |

#### Both together

HTTPS/TLS uses asymmetric encryption at the start to agree on a secret session key safely, then uses fast symmetric encryption for the rest of the session. This gives both security and speed.

### Q6 · 5 marks

Compare and contrast the different types of cryptographic methods mentioned, including their use cases and efficiency.

**Solution**

The unit mentions two **types of cryptography** (symmetric and asymmetric) and four **classical cipher methods** (Caesar, substitution, transposition and Vigenère).

#### Symmetric and asymmetric cryptography

| Feature | Symmetric | Asymmetric |
| --- | --- | --- |
| Keys | One shared secret key | Public and private key pair |
| Efficiency | Fast and efficient; low computing power | Slower; heavier calculations |
| Use cases | Encrypting large data, files, disks, the data part of HTTPS | Key exchange, digital signatures, secure e-mail, certificates |
| Weakness | Secure key sharing is difficult | Too slow for bulk data alone |

**Similarity**: both convert plaintext into ciphertext with keys and aim at confidentiality. **Difference**: symmetric trades easy key sharing for speed, asymmetric trades speed for easy key sharing and signatures. Modern systems combine them.

#### Classical cipher methods

- Caesar cipher : shifts every letter by a fixed number (key 3: A to D). Very fast and simple; used for teaching and puzzles; extremely weak because only 25 keys exist.
- Substitution cipher : each letter replaced using a fixed substitution alphabet (Caesar is a special case). Simple; weak because letter frequencies (E is most common) remain.
- Transposition cipher : characters are rearranged according to a pattern; letters are not changed. Simple; hides word shapes but letter counts remain, so it is used with substitution for more strength.
- Vigenère cipher : a keyword gives a different shift for each letter (ATTACK with key LEMON begins LXFOPV). Stronger than Caesar because the same letter can become different letters; still breakable with modern methods.

| Cipher | Changes letters? | Changes order? | Key | Efficiency | Security |
| --- | --- | --- | --- | --- | --- |
| Caesar | Yes | No | Number | Very fast | Very low |
| Substitution | Yes | No | Alphabet | Very fast | Low |
| Transposition | No | Yes | Pattern | Fast | Low |
| Vigenère | Yes | No | Keyword | Fast | Medium (historical) |

#### Conclusion

Classical ciphers are efficient but insecure today, so they are used for learning the ideas. Real data protection uses modern symmetric algorithms for speed and asymmetric algorithms for key exchange and authentication.

### Q7 · 5 marks

Imagine you are developing a new mobile application that stores user data. Explain how you would ensure the security of the data during both storage and transmission.

**Solution**

A mobile app that stores user data (names, phone numbers, passwords, payments) must protect it **at rest** (in storage) and **in transit** (while moving between the phone and the server).

#### Security during storage

- Encrypt stored data on the phone and in the server database using strong symmetric encryption (for example AES), with keys kept in the phone's secure key store.
- Never store plain passwords : store only salted hashes of passwords.
- Access control : role-based permissions on the server so staff see only what they need; least privilege for every account.
- Strong authentication : 2FA (password plus OTP) and optional biometric login (fingerprint or face).
- Collect only needed data with the user's permission, and state it clearly in the privacy policy (lawful collection and usage).
- Regular backups stored securely, so data can be recovered after hardware failure or ransomware.

#### Security during transmission

- Use HTTPS with TLS for every API call, so data between app and server is encrypted and cannot be read or changed.
- Use digital certificates (and certificate pinning) so the app talks only to the genuine server.
- Use SFTP or secure cloud APIs for file uploads, and SSH for administrators managing the server.
- Add integrity checks (hashes or signed tokens) so tampered requests are rejected.

#### Ongoing protection

- Keep the app, libraries and server patched; run vulnerability and penetration tests regularly.
- Monitor logs for unusual activity, have an incident plan, and document and learn from every problem.
- Educate users in the app about phishing and strong passwords.

With encryption at rest and in transit, strong authentication, access control and regular testing, users' data stays confidential, correct and available.

### Q8 · 5 marks

You are working with a diverse team to develop a new educational website. Describe how you would use online collaborative tools and communication strategies to ensure all team members can contribute equally.

**Solution**

A diverse team (designers, programmers, teachers, students, members in different cities, some with disabilities or weak internet) produces a better, more user-friendly website, but only if **everyone can take part equally**.

#### Collaborative tools

| Tool | How the team would use it |
| --- | --- |
| Google Drive | Store the requirements, content and designs in shared folders; co-edit documents in real time; version history shows every contribution |
| Slack or Microsoft Teams | Channels for design, content and coding; direct messages; quick file sharing so no one is left out of discussions |
| Trello | A board with cards for each task, owners and due dates; everyone sees who is doing what, and work is shared fairly |
| Zoom or Microsoft Teams meetings | Weekly video meetings with screen sharing; meetings recorded for those who cannot attend live |

#### Communication strategies for equal contribution

- Clear roles and turn-taking : rotate the meeting leader; every member gives an update, so quiet members are heard.
- Asynchronous work : written updates and recorded meetings let people in different time zones or with weak connections contribute.
- Accessibility : turn on captions, share documents that work with screen readers, allow Urdu and English, and send agendas early.
- Equal access to technology : make sure everyone has the needed device, internet and training on the tools.
- Respectful feedback : comments on shared documents and a rule that ideas are judged on merit.
- User-centric design : invite teachers and students to test prototypes and collect their feedback.

#### Safe collaboration

- Enable 2FA on all tool accounts; give edit rights only to team members and view rights to others.
- Protect meetings with passcodes; do not post private data in channels; remove access when members leave.

By combining the right tools, inclusive communication and safe practices, every member can contribute equally and the website will meet the needs of a wide audience.

## Important exam questions (not in the exercise)

Likely FBISE short and long questions from this unit that are not in the book's exercise, fully answered.

### Q1 · 3 marks

What is data integrity? How do security protocols maintain it?

**Solution**

**Data integrity** means that information remains accurate, consistent and unaltered during storage, transmission and processing. Wrong or changed data (for example a changed bank amount) can be as harmful as stolen data.

Security protocols maintain integrity by:

- hashing : a fingerprint of the data is checked at the receiving end; any change gives a different hash;
- digital signatures , which detect changes and prove the sender;
- encryption and access control , which prevent unauthorized changes and fraud.

### Q2 · 3 marks

What is access control? Give an example.

**Solution**

**Access control** is a security mechanism that decides **who** can access, change or send data, and which systems or places they can reach. It ensures that only authorized users get access, protecting information and privacy from misuse.

It works through user accounts, **permissions**, **roles** and **access control lists** (lists of users and what each is allowed to do).

Example: in a school system, a student can only view his own result, a teacher can enter marks for her class, and only the administrator can change the database settings.

### Q3 · 3 marks

Define plaintext, ciphertext, encryption, decryption and key.

**Solution**

- **Plaintext** — the original, readable message, for example HELLO.
- **Ciphertext** — the encrypted, unreadable form of the message, for example KHOOR.
- **Encryption** — the process of converting plaintext into ciphertext using a cipher and a key.
- **Decryption** — the process of converting ciphertext back into plaintext.
- **Key** — a secret value (parameter) that controls encryption and decryption; without the correct key the ciphertext cannot be read.

Together these are the basic terms of **cryptography**, the practice of protecting data so only authorized parties can read it.

### Q4 · 3 marks

Differentiate between substitution cipher and transposition cipher with one example each.

**Solution**

| Substitution cipher | Transposition cipher |
| --- | --- |
| Replaces each letter with another letter | Rearranges the positions of letters |
| Letters change, order stays the same | Letters stay the same, order changes |
| Key is a substitution alphabet (or a shift) | Key is the rearranging pattern |
| Example: ROT13 changes HELLO to URYYB | Example: 2-rail fence changes HELLOWORLD to HLOOLELWRD |

Both are classical ciphers; the Caesar cipher is a special case of substitution.

### Q5 · 3 marks

Encrypt the message ATTACKATDAWN using the Vigenère cipher with keyword LEMON.

**Solution**

In the Vigenère cipher each letter is shifted by the value of the matching keyword letter (A = 0, B = 1, ..., Z = 25). The keyword is repeated to the length of the message: LEMONLEMONLE.

| P | A | T | T | A | C | K | A | T | D | A | W | N |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| K | L | E | M | O | N | L | E | M | O | N | L | E |
| C | L | X | F | O | P | V | E | F | R | N | H | R |

Rule: C = (P + K) mod 26. For example A(0) + L(11) = 11 = L, and W(22) + L(11) = 33, 33 mod 26 = 7 = H.

Ciphertext: LXFOPVEFRNHR

### Q6 · 3 marks

Differentiate between a virus and malware.

**Solution**

| Malware | Virus |
| --- | --- |
| General name for all harmful (malicious) software | One specific type of malware |
| Includes viruses, worms, Trojans, spyware, ransomware and adware | A program that copies itself and infects files or software |
| May spread in many ways or not spread at all (for example spyware hides quietly) | Spreads to other systems when infected files are shared |
| Can damage systems or steal information | Corrupts data or crashes the system |

So every virus is malware, but not all malware is a virus.

### Q7 · 3 marks

What is SSH? Write its use.

**Solution**

**SSH (Secure Shell)** is a security protocol for **secure remote access** to servers and network devices. It provides **strong authentication** (passwords or SSH keys) and **encrypted communication**, so commands and passwords cannot be read by anyone watching the network. It normally uses port 22.

- Administrators log in to web servers and routers from far away to manage them (secure system administration).
- It is the basis of SFTP , which transfers files through an encrypted SSH connection.
- It replaced insecure remote login protocols such as Telnet.

### Q8 · 3 marks

Differentiate between HTTP and HTTPS.

**Solution**

| HTTP | HTTPS |
| --- | --- |
| Hypertext Transfer Protocol | Hypertext Transfer Protocol Secure, an extension of HTTP |
| Sends data as plain text | Encrypts data with SSL/TLS |
| Passwords and payment details can be read or changed | Protects data from eavesdropping and tampering |
| No proof of website identity | Digital certificate proves the website is genuine (padlock shown) |
| Uses port 80 | Uses port 443 |

HTTPS should be used for all logins, online banking and shopping.

### Q9 · 3 marks

What is IPsec? How is it used in VPNs?

**Solution**

**IPsec (Internet Protocol Security)** is a set of protocols that secures Internet Protocol (IP) communication by **authenticating and encrypting each IP packet**. Because it works at the network layer, it protects all traffic, not just one application.

**Use in VPNs**: a **Virtual Private Network** creates an encrypted tunnel over the public internet. IPsec provides that tunnel, so a remote employee, a branch office and the head office gateway can exchange data as if they were on one private network, while outsiders see only encrypted packets.

### Q10 · 3 marks

Differentiate between SFTP and FTPS.

**Solution**

Both are **secure file transfer protocols** that protect files during transmission, unlike plain FTP, which sends files and passwords as plain text.

| SFTP | FTPS |
| --- | --- |
| SSH File Transfer Protocol | FTP over SSL (FTP Secure) |
| Works through an encrypted SSH connection | Adds SSL/TLS encryption to ordinary FTP |
| Uses one connection, normally port 22 | Uses separate control and data connections (like FTP) |
| Common for server administration | Common where FTP systems already exist |

### Q11 · 3 marks

What is the role of 'document and learn' and 'regular backups' in troubleshooting security problems?

**Solution**

**Document and learn**: after a security problem, write down what happened, how it was found and what was done to fix it. This written record helps the team respond faster next time, stops similar problems from happening again and improves security policies.

**Regular backups**: back up data regularly and check that it can actually be restored. If data is lost or locked by an attack such as ransomware, or by hardware failure, the organization can recover it without paying attackers or losing work.

### Q12 · 3 marks

What are computational perspectives? Why are they significant for students?

**Solution**

**Computational perspectives** mean using computers to solve problems by breaking complex tasks into simple steps, which helps create efficient solutions and innovate.

Significance for students:

- they build problem-solving and critical thinking skills;
- they encourage innovation and adaptability to new technology;
- they prepare students for future careers , since most jobs now use computing, and keep them competitive in a digital world.

### Q13 · 3 marks

What are Open Educational Resources (OER)? How do they support equal access to information?

**Solution**

**Open Educational Resources (OER)** are free teaching and learning materials (books, lessons, videos, tests) that anyone can **use, change and share**.

- They are free, so poor students and schools can use good material without buying books.
- Teachers can adapt them to local needs, for example translate them into Urdu or simplify them.
- They can be shared widely online and in community centers, so more people get knowledge wherever they live.

### Q14 · 3 marks

How do digital libraries and community information centers reduce the digital divide?

**Solution**

The **digital divide** is the gap between people who have access to digital technology and information and those who do not.

- Digital libraries give free online access to textbooks and articles to anyone with internet, so students who cannot afford books or live far from a library can still learn, and lifelong learning is encouraged.
- Community information centers provide computers, internet and learning materials in underserved communities. They give access to information, skill development and social connection, so people can take part fully in the digital era.

### Q15 · 3 marks

Differentiate between Slack and Trello.

**Solution**

Both are collaborative tools, but they serve different purposes.

| Slack | Trello |
| --- | --- |
| Messaging app for team communication | Project management tool |
| Organizes talk into channels by topic or project | Organizes work into boards, lists and cards |
| Direct messages, file sharing, links with other tools | Cards moved as tasks progress; comments, attachments, due dates |
| Answers: what are we discussing? | Answers: who is doing which task and when? |

### Q16 · 3 marks

Compare Microsoft Teams and Zoom as collaborative tools.

**Solution**

| Microsoft Teams | Zoom |
| --- | --- |
| Complete collaboration platform | Mainly a video conferencing platform |
| Integrates chat, video meetings, file storage and other applications | Virtual meetings, webinars and conference calls |
| Team members share files and work together on projects in real time | Screen sharing, chat and recording of meetings |
| Suited to ongoing teamwork in an organization or class | Suited to remote meetings, lectures and large webinars |

Both help remote collaboration; Teams keeps the whole project in one place, while Zoom focuses on meetings.

### Q17 · 3 marks

What are the main rules for collecting and using information? Give two uses of collected data.

**Solution**

The main rules for data **collection** (gathering data through surveys, interviews, sensors or software) and **usage** are:

- Be clear (transparent) : explain why data is collected;
- Get permission (consent) when needed;
- Follow the law and protect the data well.

Breaking these rules leads to legal problems and loss of trust. Uses of collected data: understanding customer preferences to improve products, and tracking student performance to improve learning methods.

### Q1 · 5 marks

Explain the steps for troubleshooting security problems.

**Solution**

**Troubleshooting security problems** means finding and fixing security issues to protect an organization's systems, applications and data. It involves understanding the setup, checking logs and running vulnerability tests. Security is an ongoing process, so the steps are repeated.


![Seven troubleshooting steps in a loop.](images/unit-6-impacts-of-computing-fig08.svg)

*Troubleshooting security problems*


1. Identify the issue : define the problem clearly; gather information about symptoms (pop-ups, slow system, unknown logins) and the systems involved.
2. Understand the environment : learn how the systems and apps are set up, what they need and how they are connected in the network, to find weak points attackers may use.
3. Access control and permissions : check access control lists, user permissions and roles; remove unnecessary rights so only authorized users reach sensitive data.
4. User education : teach users not to click strange emails or websites, to use strong passwords and to report problems quickly.
5. Regular backups : back up data and test restoring it, which is vital after ransomware or hardware failure.
6. Document and learn : record what happened and how it was fixed, to prevent it happening again.
7. Regular testing and assessment : keep testing security measures (vulnerability scans, audits) to find and reduce new threats.

#### Good practices

Keep software updated, check logs, educate users and plan for incidents. Following these steps lowers risk and improves overall security.

### Q2 · 5 marks

What is a phishing attack? Explain the strategies used for identifying cybersecurity threats.

**Solution**

#### Phishing attack

A **phishing attack** is a common cybersecurity threat in which attackers trick people into giving away sensitive information such as passwords or personal data through **fake emails, websites or messages** that appear to come from a trusted source. Signs: urgent language, a sender or link that does not match the real organization, requests for PINs or OTPs, and unexpected attachments.

#### Strategies for identifying cybersecurity threats

- Employee training and awareness : regular training helps staff spot phishing attempts and be careful with unexpected emails asking for sensitive information or containing suspicious links or attachments.
- Email filtering and anti-phishing software : strong filters catch and block phishing emails, and anti-phishing software scans messages before they reach inboxes.
- Secure communication protocols : use HTTPS websites and encrypted email; check that websites and senders are genuine before sharing information.
- Web content filtering : web filters block access to known phishing sites and harmful content.
- Security updates and patch management : update all software, operating systems and applications with the latest patches so known weaknesses cannot be used.

#### Conclusion

These strategies lower the risk of phishing and improve overall cybersecurity. Organizations should stay informed about new threats and adjust their measures as needed.

### Q3 · 5 marks

Explain the following security protocols: TLS/SSL, IPsec, SSH, secure file transfer protocols and HTTPS.

**Solution**

**Security protocols** are rules and procedures that protect data and communication on networks: they keep information private, verify identities and ensure data is not changed in transit.

#### TLS/SSL

Transport Layer Security and its predecessor Secure Sockets Layer are cryptographic protocols that secure internet communication. They provide encryption and authentication so data between a client and server is confidential and unaltered. Used in web browsers, e-mail clients and many online services.

#### IPsec

Internet Protocol Security is a set of protocols that secures IP communication by authenticating and encrypting each packet. It is used for VPNs and secure channels between networks, remote clients and gateways.

#### SSH

Secure Shell provides secure remote access to servers and network devices with strong authentication and encrypted communication; essential for secure system administration.

#### Secure file transfer protocols

**SFTP** (SSH File Transfer Protocol) encrypts file transfers through SSH; **FTPS** (FTP over SSL) adds SSL/TLS encryption to FTP. Both make interception or alteration of files difficult.

#### HTTPS

Hypertext Transfer Protocol Secure is HTTP with TLS encryption. It encrypts data between a browser and website, protecting passwords and payment details from eavesdropping and tampering.

| Protocol | Main use |
| --- | --- |
| TLS/SSL | Secure client-server internet communication |
| IPsec | VPNs; securing every IP packet |
| SSH | Secure remote access and administration |
| SFTP / FTPS | Secure file transfer |
| HTTPS | Secure web browsing, banking, shopping |

### Q4 · 5 marks

Explain the resources that can be created to provide equal information accessibility to everyone.

**Solution**

**Equal information accessibility** means everyone can access information regardless of who they are, where they live, their income or disability. Creating the following resources reduces the digital gap:

- Digital libraries : online libraries with free textbooks and articles, available to anyone with internet; they reduce the digital gap and encourage lifelong learning.
- Accessible learning platforms : e-learning platforms for people with disabilities, with screen readers, captions and alternative content formats, meeting different learning needs.
- Community information centers : centers with computers, internet and learning materials in underserved communities, giving access, skill development and social connections.
- Mobile applications : easy phone apps for services like healthcare or job help, respectful of cultures and available in many languages.
- Open Educational Resources (OER) : free resources that anyone can use, change and share, so teachers and learners can adapt content.
- Digital literacy programs : teach people to use the internet wisely: find reliable information, use tools safely and protect privacy.
- Partnerships and collaborations : government, schools, non-profits and businesses working together on access problems so everyone gets the information needed for school and work.

#### Conclusion

Together these resources give people equal opportunity to learn, work and take part in the digital world.

### Q5 · 5 marks

What are collaborative tools? Explain any five collaborative tools with their features.

**Solution**

**Collaborative tools** are software applications designed to make teamwork and communication easy for people who may be working remotely or in different places. They let members work together on projects, share information and communicate effectively.

#### Google Drive

A cloud service for storing and sharing files. Documents, spreadsheets and presentations are saved online, and several people can edit them together in real time, seeing changes as they happen.

#### Slack

A messaging app in which teams communicate in channels based on topics or projects. It supports direct messages, file sharing and connections with other tools and services.

#### Trello

A project management tool using boards, lists and cards. Each task is a card that is moved as it progresses; team members add comments, attachments and due dates.

#### Microsoft Teams

A collaboration platform that integrates chat, video meetings, file storage and application integration, so users communicate and work together on projects in real time.

#### Zoom

A video conferencing platform for virtual meetings, webinars and conference calls, with screen sharing, chat and recording.

| Tool | Category |
| --- | --- |
| Google Drive | File storage and co-editing |
| Slack | Messaging |
| Trello | Task management |
| Microsoft Teams | All-in-one collaboration |
| Zoom | Video conferencing |

> **Tip**
> Safe use: 2FA on accounts, share with named people, passcodes on meetings.
>

### Q6 · 5 marks

Explain computational perspectives and the importance of collaboration in improving the design of computing applications.

**Solution**

#### Computational perspectives

**Computational perspectives** involve using computers to solve problems by breaking complex tasks into simple steps. This approach creates efficient solutions and supports innovation.

- They help students solve complex problems efficiently as technology advances.
- They promote innovation, critical thinking and adaptability, which are valued in today's job market.
- They prepare students to excel in many fields and stay competitive in a digital world.

#### Collaboration in computing application design

When diverse teams work together they combine skills, experiences and perspectives, producing more innovative and user-friendly software that meets the needs of a wider audience.

- Diverse perspectives : people from different backgrounds give a wider range of ideas and more creative designs.
- Enhanced innovation : combining technologies and methods from different fields leads to new solutions.
- User-centric design : involving end-users and stakeholders ensures the product meets their needs; feedback improves usability and accessibility.
- Resource sharing : sharing knowledge, tools and money makes work faster and the product better.
- Problem solving : different ideas and skills make the team better at solving hard problems.

Example: a health app built by doctors, programmers, designers and patients is safer and easier to use than one built by programmers alone.

## FBISE 2026 questions

Questions from the FBISE HSSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### Q11 · 2026 Annual I, Set B, MCQ 11 · 1 mark

Which security method is best described as 'something you are' (or your part) for authentication?

- A. Security Question
- B. Password
- **C. Biometric** ← correct answer
- D. OTP Code

**Why**

'Something you are' is a physical or behavioral trait of the person, such as a fingerprint or face, which is biometric verification. A password and a security question are *something you know*; an OTP code comes from *something you have* (the phone).

### Q2 (ii) OR · 2026 Annual I, Set B, Q.2 (ii) OR · 2+1 = 3 marks

Why are security protocols important in today's digital world? Give an example.

**Solution**

##### Importance (2 marks)

Security protocols are sets of rules and procedures that protect data and communication from unauthorized access, tampering and interception. They are important because:

- they keep data confidential by encryption and maintain its integrity (data is not changed);
- they authenticate users and devices and control access , so only authorized people use the data;
- they secure transmission over the internet, protect against malware and support backup and recovery, which reduces risk and builds trust in online banking, shopping and learning.

##### Example (1 mark)

**HTTPS** (HTTP with SSL/TLS) encrypts a student's password and card details between the browser and a university fee-payment website, so a hacker on the network cannot read them.

### Q2 (v) · 2026 Annual I, Set B, Q.2 (v) · 1.5+1.5 = 3 marks

Write down the difference between spyware and phishing.

**Solution**

**Spyware** (1.5 marks) is harmful software that secretly installs on a device and collects information about the user without their knowledge: it can record keystrokes, take screenshots and watch online activity, then send the data to a remote attacker.

**Phishing** (1.5 marks) is a trick (social engineering attack) in which fake emails, websites or messages pretend to come from a reliable source and deceive the user into giving away passwords or credit card numbers personally.

| Spyware | Phishing |
| --- | --- |
| A type of malicious software (malware) | A deception technique, not necessarily software |
| Works silently without the user's action | Needs the user to click and type the information |
| Stops with anti-malware tools | Stopped mainly by awareness and email filters |
| Example: a keylogger hidden in a free game | Example: fake bank SMS with a login link |

### Q2 (v) OR · 2026 Annual I, Set B, Q.2 (v) OR · 1.5+1.5 = 3 marks

Differentiate between Symmetric and Asymmetric cryptography.

**Solution**

**Symmetric cryptography** (1.5 marks) uses **one shared secret key** for both encryption and decryption. It is fast and efficient, so it suits large volumes of data, but the key must be shared securely because anyone who has it can read the data. Example: AES.

**Asymmetric cryptography** (1.5 marks), or public-key cryptography, uses a **pair of keys**: a public key to encrypt and a private key to decrypt. No secret key has to be shared, and it provides digital signatures, but it is slower. Example: RSA.

| Symmetric | Asymmetric |
| --- | --- |
| One key | Two keys (public and private) |
| Same key encrypts and decrypts | Public key encrypts, private key decrypts |
| Fast; good for bulk data | Slower; good for key exchange and signatures |
| Key distribution is a problem | Easy key distribution |

### Q2 (vii) · 2026 Annual I, Set B, Q.2 (vii) · 1.5+1.5 = 3 marks

How two-factor authentication (2FA) enhances privacy and security for users? Briefly discuss

**Solution**

**Two-factor authentication (2FA)** requires two separate forms of identification from different categories: something you know (password, PIN), something you have (phone OTP, token, smart card) or something you are (fingerprint, face).

##### Security (1.5 marks)

A password alone can be guessed, phished or leaked in a data breach. With 2FA, if one factor is compromised the attacker still needs the second factor, for example the OTP on the user's own phone, so account takeover and fraud are blocked.

##### Privacy (1.5 marks)

Because only the real owner can log in, personal e-mails, photos, messages and bank details in the account stay private. Many services also alert the user when a login attempt fails the second step, so the user can change the password quickly.

### Q2 (x) · 2026 Annual I, Set B, Q.2 (x) · 2+1 = 3 marks

What is identity theft? Why is it harmful?

**Solution**

##### Identity theft (2 marks)

**Identity theft** happens when someone uses your personal details, such as your name, CNIC number, bank account or credit card information, **without permission to commit fraud**. Thieves get these details through phishing, data breaches, lost or stolen items and online scams.

##### Why it is harmful (1 mark)

The thief can withdraw money, shop, take loans or open accounts and SIMs in the victim's name. This causes **financial loss**, harms the victim's **reputation** and credit record, and can take a long time and legal effort to correct.

### Q2 (xi) · 2026 Annual I, Set B, Q.2 (xi) · 2+1 = 3 marks

Briefly discuss any one cipher method used in cryptography. Give an example.

**Solution**

##### Caesar cipher (2 marks)

The **Caesar cipher** is a simple and very old substitution cipher. Each letter of the plaintext is shifted by a **fixed number** of positions (the key) in the alphabet, wrapping round after Z. To decrypt, the letters are shifted back by the same number.

> C = (P + k) mod 26
>

##### Example (1 mark)

With key k = 3: A becomes D, B becomes E, so **HELLO** is encrypted as **KHOOR**. It is easy to break because there are only 25 possible shifts.

### Q5 OR · 2026 Annual I, Set B, Q.5 OR · 2.5+2.5 = 5 marks

Explain Distributed Denial of Service (DDoS) and Ransomware cyberattacks that threaten the security and privacy of individuals and organizations.

**Solution**

#### DDoS attack (2.5 marks)

In a **Distributed Denial of Service (DDoS)** attack, the attacker takes control of many infected computers (a **botnet**) and makes them all send a flood of traffic or requests to one website or system at the same time. The target's bandwidth and processing power are used up, so it becomes very slow or completely unavailable to regular users.


![Attacker controls four infected computers that flood a target server with requests.](images/unit-6-impacts-of-computing-fig09.svg)

*DDoS: a botnet floods a target server*


- Threat to organizations : online banking, shopping or government portals go offline; the organization loses money, customers and reputation.
- Threat to individuals : users cannot reach services they need; the infected home computers used in the botnet are themselves compromised.
- Protection : firewalls and traffic filtering, extra server capacity and DDoS protection services.

#### Ransomware (2.5 marks)

**Ransomware** is malicious software that **locks or encrypts** the victim's files so they cannot be opened, and then the attackers **demand money (a ransom)**, often in cryptocurrency, to unlock or decrypt them. It usually enters through phishing e-mail attachments, infected downloads or unpatched software.

- Threat to security : important files and whole systems become unusable; hospitals, businesses and schools stop working.
- Threat to privacy : many attackers also steal the data and threaten to publish it.
- Paying the ransom does not guarantee the files will be returned.
- Protection : regular offline backups, updates and patches, anti-malware tools, and not opening unknown attachments.

### Q10 · 2026 Annual I, Set D, MCQ 10 · 1 mark

What is the purpose of security protocol?

- A. To store large data
- B. To compress files
- **C. To secure communication** ← correct answer
- D. To build websites

**Why**

Security protocols are rules and procedures that protect data and communication on networks from unauthorized access, tampering and interception, so their purpose is to secure communication.

### Q2 (ii) OR · 2026 Annual I, Set D, Q.2 (ii) OR · 1.5+1.5 = 3 marks

Write down the difference between Symmetric and Asymmetric cryptography.

**Solution**

**Symmetric cryptography** (1.5 marks) uses **one shared secret key** for both encryption and decryption. It is fast and efficient, so it suits large volumes of data, but the key must be shared securely because anyone who has it can read the data. Example: AES.

**Asymmetric cryptography** (1.5 marks), or public-key cryptography, uses a **pair of keys**: a public key to encrypt and a private key to decrypt. No secret key has to be shared, and it provides digital signatures, but it is slower. Example: RSA.

| Symmetric | Asymmetric |
| --- | --- |
| One key | Two keys (public and private) |
| Same key encrypts and decrypts | Public key encrypts, private key decrypts |
| Fast; good for bulk data | Slower; good for key exchange and signatures |
| Key distribution is a problem | Easy key distribution |

### Q2 (iv) OR · 2026 Annual I, Set D, Q.2 (iv) OR · 1x3 = 3 marks

Write any three primary risks associated with sharing private information online.

**Solution**

Sharing private information online makes **identity theft** (misuse of personal details for fraud) more likely. Three primary risks (1 mark each):

1. Phishing : scammers send fraudulent emails, texts or messages that look as if they come from trusted organizations and ask for passwords or financial details, which are then misused.
2. Data breaches : when an organization or website we shared data with is attacked, our personal data is leaked with its customer records and can be used by identity thieves.
3. Online scams : fake websites or advertisements fool people into giving personal information or paying money to the wrong places.

(Lost or stolen devices and documents containing personal information are a further risk.)

### Q2 (v) OR · 2026 Annual I, Set D, Q.2 (v) OR · 2+1 = 3 marks

What are security protocols? Give one example.

**Solution**

##### Definition (2 marks)

**Security protocols** are sets of rules and procedures used to protect data and communication on networks. They keep sensitive information, such as passwords, private and safe from unauthorized access, verify user identities (authentication) and make sure data remains unchanged during transmission (integrity), mainly by using encryption.

##### Example (1 mark)

**HTTPS** (Hypertext Transfer Protocol Secure) encrypts data between a web browser and a website using SSL/TLS, for example when logging in to online banking. (Other examples: SSL/TLS, SSH, IPsec, SFTP.)

### Q2 (x) · 2026 Annual I, Set D, Q.2 (x) · 1.5+1.5 = 3 marks

Differentiate between ransomware and spyware.

**Solution**

**Ransomware** (1.5 marks) is malicious software that **locks or encrypts the victim's files** so they cannot be accessed, and then demands money (a ransom) to unlock them. It announces itself with a ransom message.

**Spyware** (1.5 marks) is harmful software that **secretly collects information** about the user without their knowledge, such as keystrokes, screenshots and browsing activity, and sends it to a remote attacker. It tries to stay hidden.

| Ransomware | Spyware |
| --- | --- |
| Aim: extort money | Aim: steal information |
| Visible: shows a ransom demand | Hidden: user is unaware |
| Mainly harms availability of data | Mainly harms privacy |
| Defence: offline backups, updates | Defence: anti-malware scans, trusted apps only |

### Q5 OR · 2026 Annual I, Set D, Q.5 OR · 2.5+2.5 = 5 marks

How do Two-Factor Authentication (2FA) and Biometric Verification improve cybersecurity?

**Solution**

#### Two-factor authentication (2.5 marks)

**2FA** requires two separate forms of identification, from two different categories, before access to a system, account or app is given:

1. something you know (password or PIN);
2. something you have (smartphone OTP, token or smart card);
3. something you are (fingerprint or face).


![Three factor categories leading to access granted when two factors match.](images/unit-6-impacts-of-computing-fig10.svg)

*Authentication factors used in 2FA*


**How it improves cybersecurity**: passwords can be guessed, phished or leaked. With 2FA, if one factor is compromised the attacker still needs the second factor, so stolen passwords alone are useless. This blocks account takeover, identity theft and fraud, and alerts the user to login attempts. Example: bank login with password plus SMS code.

#### Biometric verification (2.5 marks)

**Biometric verification** confirms identity using unique physical or behavioral traits such as fingerprints, facial features, iris patterns, voice, or typing and walking patterns. The user gives a sample (fingerprint or face scan), and the system compares it with stored data; access is given only if they match.

- Hard to fake or share : traits are unique, so they cannot easily be guessed or stolen by phishing.
- Convenient : no password to remember, so users do not write passwords down or reuse weak ones.
- Strong second factor : combined with a password, it gives very strong 2FA.
- Limitation : it raises privacy concerns, because biometric data is sensitive and must be stored securely.

Using both methods together provides strong protection for accessing systems and data.

## Exam focus

1. Differentiate between symmetric and asymmetric cryptography. (short) Asked in both new-syllabus sets of 2026 (Set B Q.2 (v) OR, Set D Q.2 (ii) OR). Go to answer
2. Explain DDoS and ransomware attacks (with spyware, virus and phishing). (long) 5-mark Section C question in 2026 Set B; also book ERQ 3. Go to answer
3. How do 2FA and biometric verification improve cybersecurity? (long) 5-mark Section C question in 2026 Set D; 2FA was also a Set B short question. Go to answer
4. Difference between spyware and phishing, and between ransomware and spyware. (short) Both asked in 2026 (Set B Q.2 (v), Set D Q.2 (x)); learn the attack comparison table. Go to answer
5. What are security protocols? Why are they important? Give an example. (short) Asked in both 2026 sets and as an MCQ; the seven needs of protocols are a favourite. Go to answer
6. What is identity theft? Risks of sharing private information and how to prevent it. (short) 2026 Set B Q.2 (x) and Set D Q.2 (iv) OR; book ERQ 2. Go to answer
7. Describe any one cipher (Caesar) with an example; encrypt a word. (short) 2026 Set B Q.2 (xi); easy full marks with a worked example. Go to answer
8. Types of security protocols: TLS/SSL, IPsec, SSH, SFTP/FTPS, HTTPS. (long) Protocol names appear in MCQs (SSH for remote access, TLS for internet communication) and short questions. Go to answer
9. Steps to troubleshoot security problems. (long) A clear seven-step list that suits a 5-mark question. Go to answer
10. Resources for equal information accessibility and collaborative tools. (long) Covers SLO 3; likely in short or long form (OER, digital libraries, Google Drive, Trello). Go to answer



---

# Computer Science, Class 12 — Digital literacy

*Class 12 Computer Science, unit 7, book pages 183–195*


Part of **[Computer Science, Class 12](https://fbisefold.vercel.app/cs-12)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/cs-12/unit-7-digital-literacy>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

This unit teaches you to answer a research question with a digital artefact. You learn to locate credible information quickly with advanced search operators (AND, OR, NOT, quotation marks, site:, filetype:), to structure an artefact as introduction, methodology, findings and conclusion, and to choose digital tools such as Word, PowerPoint, Excel, Tableau and Canva to communicate results. It ends with the five-step process for creating an artefact and with reflection and self-assessment.

### Learning outcomes (1)

- Create an artefact that answers a research question, communicates results and conclusions through digital resources or tools.

## Introduction Research, research questions and digital artefacts · Often examined

You already search the Internet for homework and news. **Research** is the organised version of that habit. It is the process of investigating a specific question or topic by **systematically gathering, analysing and interpreting information**. It helps you solve problems and answer questions effectively.

- **Research** — The process of investigating a specific question or topic by systematically gathering, analysing and interpreting information.
- **Research question** — A clear, focused and specific question that guides the whole investigation. It narrows the scope of the research and gives it direction.
- **Artefact** — Something a person creates to present work, for example a report, slide show, infographic, video, dashboard, website or user manual. A **digital artefact** is one created and shared with digital tools.
- **Digital literacy** — The ability to find, evaluate, create and communicate information safely and effectively with digital technology.

At the core of every research project is the **research question**. A vague question such as "Is social media bad?" gives no direction. A precise question such as "How does daily social media use affect the study hours of Grade 12 students in Islamabad?" tells you exactly which data to collect, from whom, and what to measure.

### What is research? (Fig 7.1)

Fig 7.1 of the book links five ideas to the question "What is research?": its **definition**, its **characteristics**, **quantitative research**, **qualitative research**, and **examples**.

**The kinds of research shown in Fig 7.1**

| Idea | Meaning | Example |
| --- | --- | --- |
| Characteristics | Research is systematic (planned steps), based on evidence, objective (not personal opinion), and its results can be checked by others. | A survey with the same questions for every student |
| Quantitative research | Collects numerical data that can be counted, measured and shown in graphs. | Percentage of students who use social media for more than 3 hours a day |
| Qualitative research | Collects descriptive data (words, opinions, experiences) to understand reasons and feelings. | Interviews on why students feel distracted by their phones |

### Role of digital tools in research

Digital tools have changed how research is done and presented. They let you gather and process data quickly (search engines, online databases, spreadsheets) and communicate findings in creative and engaging ways (slides, infographics, dashboards, videos). A well-crafted artefact does two jobs: it **answers the research question**, and it **communicates the results and conclusions** clearly through digital tools.

> **Remember**
> SLO of this unit: create an artefact that answers a research question and communicates results and conclusions through digital resources or tools. Every topic below is one step towards this outcome.
>


![Four boxes in a row joined by arrows: formulate research question, advanced search for data, organise and present with tools, communicate results and conclusions.](images/unit-7-digital-literacy-fig01.svg)

*The whole unit in one line: question, search, organise, communicate.*


## 7.1 Performing advanced searches to locate information · Often examined

Information is available in books, academic journals, articles, websites and multimedia platforms. A **basic search** is typing a few keywords into a search engine; it returns thousands of mixed results, many of them irrelevant or unreliable. An **advanced search** uses operators and filters to tell the search engine exactly what you want, so you get fewer but more relevant and credible results.

- **Search operator** — A special word or symbol typed with the keywords (for example AND, OR, NOT, quotation marks, -, site:, filetype:, intitle:) that changes how the search engine matches pages.
- **Boolean operators** — The logical operators **AND**, **OR** and **NOT** used to combine or exclude keywords.
- **Academic database** — A searchable collection of scholarly, usually peer-reviewed material, for example **Google Scholar** (all subjects) and **PubMed** (medicine and life sciences).

### Boolean operators

| Operator | Effect | Example | Result |
| --- | --- | --- | --- |
| AND | All keywords must appear. Narrows the search. | social media AND productivity | Pages about both topics only |
| OR | Any one keyword may appear. Broadens the search (useful for synonyms). | teenagers OR adolescents | Pages with either word |
| NOT (or -) | Excludes a keyword. Removes unwanted results. | python NOT snake | Programming pages, not animal pages |


![Three pairs of overlapping circles labelled Digital and Literacy. AND shades only the overlap, OR shades both circles, NOT shades the Digital circle without the overlap.](images/unit-7-digital-literacy-fig02.svg)

*Boolean operators as Venn diagrams. The shaded part is what the search returns.*


> **Intuition**
> AND is a filter: every extra AND word throws away pages, so results shrink. OR is a net: every extra OR word catches more pages, so results grow.
>

### Other advanced techniques

- Quotation marks find an exact phrase: "digital literacy" returns only pages with the two words together in that order.
- Filters narrow results by date (last update), type of source (articles, images, news), language or region.
- Academic databases such as Google Scholar and PubMed give specialised, peer-reviewed material that is more reliable than general web pages.

### Opening Google Advanced Search (Fig 7.2)

Type your search string on the Google home page and press Enter. On the results page click **Tools** (or the settings menu) and choose **Advanced Search**. The Advanced Search window (Fig 7.3) opens. The interface may look slightly different in different browsers and versions. In the **Search for** option you can choose *everything* for general information or *articles* when you want articles on your topic.

### Options in the Advanced Search window (Fig 7.3)

**Google Advanced Search options and their typed shortcuts**

| Field / option | What it does | Typed operator | Example |
| --- | --- | --- | --- |
| All these words | Every word must appear somewhere in the page. | (words, or AND) | digital literacy: pages with both Digital and Literacy |
| This exact word or phrase | The whole phrase must appear exactly, not as separate words. | quotation marks | "digital literacy" |
| Any of these words | Pages with at least one of the words. | OR | Some results with Digital, some with Literacy |
| None of these words | Excludes words. | hyphen - | digital -literacy: Digital but not Literacy |
| Numbers ranging from | Results within a range of numbers (dates, prices). | two dots .. | books Rs500..Rs1500 |
| Language | Only pages in the chosen language. | filter | Urdu content only |
| Region | Only pages published in a chosen country or region. | filter | Pakistan-based websites only |
| Last update | Only pages updated within a time period. | filter | Past year |
| Site or domain | Searches inside one website or domain type. | site: | site:fbise.edu.pk, site:.edu |
| Terms appearing | Where the words must appear (title, text, URL). | intitle: | intitle:HSSC Result 2025 |
| File type | Only files of one format (PDF, Word, PowerPoint). | filetype: | filetype:pdf digital literacy |
| Usage rights | Filters by licence, for example content free to reuse. | filter | Images labelled for reuse |

> **Tip**
> You do not have to open the Advanced Search window. You can type the operators directly in the normal search box and combine them, for example
>
> "climate change" site:.edu filetype:pdf
>
> .
>

#### Practice examples from the book

Write search strings for: (1) articles on machine learning but not deep learning; (2) PDF files about Python programming.

**Search strings**
```text
machine learning -"deep learning"
filetype:pdf python programming
```

In (1) the hyphen excludes pages about deep learning. Putting "deep learning" in quotation marks makes the hyphen remove the whole phrase (the book writes machine learning -deep learning, which only excludes the word deep). In (2) filetype:pdf returns only PDF documents.

#### Combining operators for a research topic

Find recent, credible PDF reports on how social media affects the productivity of students.

```text
"social media" AND productivity AND (students OR learners) site:.edu filetype:pdf
```

Quotation marks keep "social media" together, AND makes both ideas compulsory, OR covers two synonyms, site:.edu keeps only educational institutions, and filetype:pdf returns research papers and reports. Then set **last update** to the past 2 or 3 years so the information is current.

> **Common mistake**
> Do not put a space after the colon in an operator.
>
> site:fbise.edu.pk
>
> works;
>
> site: fbise.edu.pk
>
> may be treated as ordinary words. The book prints a space; leave it out when you actually search.
>

## 7.1 Evaluating credibility and citing sources · Often examined

Finding information is only half the job. The findings of research are only as reliable as its sources. **Credibility** means how far a source can be trusted to be accurate and honest.

### Signs of a credible source

- Peer-reviewed articles: checked by other experts before publication (found through Google Scholar, PubMed and journal websites).
- Trusted domains : .edu (educational institutions), .gov (government, for example .gov.pk ) and .org (organisations).
- Up-to-date information with a clear publication or update date.
- Well-known authors or institutions whose names and qualifications are given.
- Facts that are supported by evidence, data or references, and agree with other reliable sources.

### Bias

A source is **biased** when it presents only one side, or is written to sell, persuade or promote an agenda. A biased source can make a whole artefact misleading. A researcher reduces bias by comparing several independent sources, preferring peer-reviewed data, checking who funds or owns the source, and including sources with different viewpoints.

### Citation management

Every source used must be **cited** (acknowledged) in the final artefact. Citation management tools such as **Zotero** and **Mendeley** save your sources, organise them, and keep track of important references. Tools such as **EasyBib** and Zotero also generate citations in standard styles such as **APA**, **MLA** or **Chicago**.

> **In the exam**
> Why cite? Proper citation (1) gives credit to the original authors and avoids plagiarism, (2) lets readers check the facts, and (3) proves the research is authentic and reliable. Improper citation makes readers question the authenticity of the whole artefact.
>

## 7.1.1 Creating the artefact: data collection

The **first step in creating the artefact is data collection**, done by performing advanced searches to locate credible sources. You use search engines, academic databases and digital libraries to find information related to the research question.

| Method | Meaning | Examples |
| --- | --- | --- |
| Primary data collection | You collect new data yourself, directly from people or events. | Questionnaires, interviews, observation, experiments |
| Secondary data collection | You use data already collected and published by others. | Journal articles, government reports, online databases, books |

You may use any reliable method of data collection (these were covered in earlier grades). The main challenge is the **reliability and accuracy** of the data. So while collecting data you must be able to **verify that the source is valid**: check the author, the date, the domain, and whether other reliable sources report the same facts.

## 7.1.2 Communication of collected data

After the data has been collected and analysed, the next step is to **communicate the findings through digital tools**. Each tool suits a different kind of presentation.

**Matching the tool to the presentation**

| Type of presentation | Suitable tools | Why |
| --- | --- | --- |
| Text-heavy report or research paper | Microsoft Word, Google Docs, LaTeX | Detailed explanations of findings, proper referencing and citations |
| Visual presentation | PowerPoint, Google Slides, Prezi | Engaging slideshows that show key points in an organised way |
| Data visualisation | Excel, Google Sheets, Tableau | Charts, graphs and tables that show trends or patterns in the data |

## 7.1.3 Layout of the digital artefact · Often examined

The artefact must be **structured in a logical way** so that the audience can follow the story from the question to the answer. This applies to any digital artefact, such as a sales report, a software user manual or a presentation.


![Four boxes joined by arrows: Introduction (question, objectives), Methodology (how data was found), Findings (results as visuals), Conclusion (answer, future work), with a dashed box below for references.](images/unit-7-digital-literacy-fig03.svg)

*The logical layout of a research artefact.*


### Introduction

The artefact starts with an **Introduction** that presents the research question and objectives. It gives a brief overview of the task or project, some background information, and the purpose for which the artefact is designed. It is followed by a **methodology** section that explains how the research was conducted (sources searched, survey method, sample).

Example: in an artefact on *the impact of social media on mental health*, the introduction states the question, why the topic matters for young people, and what the artefact will show.

### Findings

The findings (results) must be communicated **clearly and concisely**. Visuals play the key role: well-designed graphs, charts, infographics or videos break complex data into digestible formats. Every visual must be **clearly labelled, accurate and relevant**. Visuals should complement the research, not distract from it.

For example, questionnaire data on how social media affects different age groups can be organised in a table:

**Illustrative findings table (made-up data showing the format, not from the book)**

| Age group | Students surveyed | Report lower study time | Report poor sleep |
| --- | --- | --- | --- |
| 13 to 15 | 40 | 45% | 30% |
| 16 to 18 | 60 | 62% | 48% |
| 19 to 22 | 50 | 54% | 40% |

### Result / conclusion

The artefact ends with a clear **interpretation of the results and their implications**. The conclusion must **directly answer the research question** using the data collected, and should suggest **future research**. Example from the book: a study of a school breakfast programme and attendance might conclude which grade levels or groups improved most, and suggest extending the study to academic performance.

> **Remember**
> Steps in answering a research question with an artefact: (1) formulate a clear question, (2) conduct advanced searches to gather reliable data, (3) use digital tools to organise and present findings, (4) make sure the artefact communicates the results effectively. Digital artefacts can also include interactive elements, multimedia and hyperlinks, which add depth and accessibility.
>

## 7.1.4 Using digital tools to communicate results and conclusions · Often examined

Fig 7.6 of the book shows the digital tools available to students. They fall into six groups:

**Digital tools available to students (Fig 7.6)**

| Purpose | Tools | Typical use |
| --- | --- | --- |
| Text-based reports | Microsoft Word, Google Docs | Detailed research reports with headings, tables and citations |
| Presentations | PowerPoint, Google Slides, Prezi | Visual slide shows for a class or seminar |
| Data and charts | Excel, Google Sheets, Tableau | Graphs, charts and tables of numerical findings; Tableau makes interactive dashboards |
| Infographics | Canva, Piktochart | One-page visual summaries with icons, numbers and short text |
| Collaboration | Google Drive, Trello, Microsoft Teams | Groups share files, divide tasks and work together |
| Citations | Zotero, EasyBib, Mendeley | Store sources and create APA, MLA or Chicago references |

### Choosing the right tool

The choice depends on the **nature of the research** and the **intended audience**. A project with extensive numerical data is better presented with Excel or Tableau. A general presentation suits PowerPoint or Google Slides. Whatever the tool, the artefact should keep the structure introduction, methodology, results with clear visuals, and conclusion, and cite all sources.

### Creating effective visuals

Graphs, charts and infographics clarify and emphasise key points. They must be properly labelled (title, axes, units, legend), directly related to the findings, and simple. Visuals should improve understanding, not overwhelm the audience with unnecessary information.

### Further ideas used in the exercise

- **Infographic** — A single visual that combines icons, charts, numbers and short text to summarise information quickly for a general audience.
- **Static visualisation** — A fixed chart or image (for example a printed bar chart) that shows the same view to every reader.
- **Interactive visualisation** — A digital chart or dashboard (for example in Tableau, Power BI or Google Sheets) that users can filter, zoom, hover over or drill down into to explore the data themselves.
- **Dashboard** — A screen that shows several related charts and key numbers together, often interactive and updated live.
- **Video summary** — A short video of the research findings made with tools such as Canva, Adobe Express (formerly Adobe Spark), PowerPoint (export as video) or a video editor.

> **Note**
> The book names static and interactive visualisations, video summaries and dashboards only in its exercise and in section 7.1.5. They are explained here so the exercise answers have a base.
>

> **Common mistake**
> Poor visuals distort findings: a y-axis that does not start at zero exaggerates small differences, 3D or crowded charts hide values, and missing labels or units leave the reader guessing. Always label and scale charts honestly.
>

## 7.1.5 Creating a research artefact · Often examined

To practise, choose a research question of interest, for example "How does social media affect student productivity?". Apply advanced search techniques to locate credible information, organise the findings, and use a digital tool to create an artefact. Fig 7.7 shows the general process.


![A staircase of five boxes: explicate problem, outline artefact and define requirements, design and develop artefact, demonstrate artefact, evaluate artefact. Arrows between them are labelled explicated problem, requirements, artefact, demonstrated artefact; the final output is the evaluated artefact.](images/unit-7-digital-literacy-fig04.svg)

*Process of creating artefacts (Fig 7.7). The output of each step is the input of the next.*


**The five steps of Fig 7.7 with the book's worked example**

| Step | What you do | Book example (energy use in buildings) |
| --- | --- | --- |
| 1. Explicate the problem | Start from the initial problem, then clarify and refine it into a precise problem statement (the explicated problem). | Initial: How can we reduce energy consumption in commercial buildings? Refined: What are the most effective strategies for reducing energy use in commercial office buildings in urban areas? Final: This artefact will investigate the effectiveness of retrofitting office buildings with energy-efficient lighting and HVAC systems. |
| 2. Outline the artefact and define requirements | Plan the sections and list what the artefact must have and do. | Outline: introduction, literature review, case studies, recommendations, conclusion. Components: interactive dashboard, 3D model, references, presentation. Requirements: visually appealing, easy to navigate, accurate, reliable and relevant content. Technical: interactive elements, works on many devices. |
| 3. Design and develop the artefact | Build it from the outline and requirements. | Interactive dashboard in Power BI, 3D model in SketchUp, written content and references. Product: a dashboard of energy data with 3D models of office buildings. |
| 4. Demonstrate the artefact | Present it to the audience. | Present the dashboard and models to the class. |
| 5. Evaluate the artefact | Assess its effectiveness and quality: clarity, organisation and effectiveness of presentation. | Evaluation shows improvements are needed, such as more interactive elements and clearer recommendations. |

> **Note**
> The book's text calls this diagram Figure 7.2, but it is printed as Fig 7.7 (Fig 7.2 is the Google search screenshot). These notes use Fig 7.7.
>

### Group work and peer feedback

Students can work in groups: each group researches a different question, gathers data and presents findings with Google Slides or Prezi. This builds skill with digital tools as well as teamwork. After presenting, each group receives **peer feedback** on the clarity, organisation and effectiveness of its presentation.

> **In real life**
> Activity 1 of the book: use advanced search techniques to gather information on a research topic and create a digital artefact (report, slides, infographic or dashboard) to present the findings with suitable digital tools.
>

## 7.1.6 Reflection and self-assessment

After finishing the project, **reflect** on the research process. Identify the challenges you met, such as difficulty finding credible sources or presenting complex data, and how you could overcome them. Note what worked well and what you would improve next time.

Also **assess your own skill** with digital tools. A **self-assessment checklist** helps you judge how well you selected tools, organised information, and presented data clearly and engagingly.

**A sample self-assessment checklist**

| Self-assessment question | Yes / Needs work |
| --- | --- |
| Was my research question clear and specific? |  |
| Did I use advanced search operators and credible sources? |  |
| Did I choose the right tool for my data and audience? |  |
| Are all visuals labelled, accurate and relevant? |  |
| Does my conclusion answer the research question? |  |
| Are all sources cited in one style? |  |

Reflection and self-assessment build confidence and improve research and presentation skills over time.

## Key terms

- **Research** — Investigating a specific question or topic by systematically gathering, analysing and interpreting information.
- **Research question** — A clear, focused and specific question that guides the whole investigation and narrows its scope.
- **Artefact** — A product created to present work or answer a question, such as a report, presentation, infographic, video or dashboard.
- **Advanced search** — A search that uses operators and filters (Boolean operators, quotation marks, site:, filetype:, date, language) to get precise, relevant results.
- **Boolean operators** — AND (all words), OR (any word) and NOT (exclude a word) used to combine or exclude keywords.
- **Site operator** — site: limits results to one website or domain, for example site:.edu.
- **Filetype operator** — filetype: returns only files of one format, for example PDF.
- **Hyphen operator** — A minus sign before a word (-word) excludes pages containing that word.
- **Intitle operator** — intitle: returns pages with the keywords in their title.
- **Credible source** — A trustworthy source: peer-reviewed, from a trusted domain (.edu, .gov, .org), up to date and by a known author or institution.
- **Peer review** — Checking of a research article by other experts before it is published.
- **Citation** — A reference that acknowledges the source of information, written in a style such as APA, MLA or Chicago.
- **Citation management tool** — Software such as Zotero, Mendeley or EasyBib that stores sources and generates citations.
- **Primary data** — New data collected directly by the researcher (questionnaires, interviews, observation).
- **Secondary data** — Data already collected and published by others (articles, reports, databases).
- **Data visualisation tool** — Software such as Excel, Google Sheets or Tableau used to make charts, graphs and tables showing trends and patterns.
- **Infographic** — A visual summary combining icons, charts, numbers and short text, made with tools like Canva or Piktochart.
- **Interactive dashboard** — A digital display of several charts that users can filter and explore.
- **Findings** — The part of an artefact that presents the results clearly with labelled visuals.
- **Explicated problem** — The clarified and refined problem statement produced in the first step of creating an artefact.
- **Self-assessment checklist** — A list of questions used to judge one's own skill in choosing tools, organising and presenting information.

## Multiple choice questionsp. 193–194

### Q1 · 1 mark

Which of the following advanced search operators would be used to limit the results to a specific website domain such as .gov, or .edu

- A. Quotation marks (" ")
- B. Filetype
- C. hyphen Operator (-)
- **D. Site Operator** ← correct answer

**Why**

The site: operator restricts results to one website or domain, for example site:.edu. Quotation marks match an exact phrase, filetype limits the file format, and the hyphen excludes words.

### Q2 · 1 mark

What is the primary benefit of using hyphen operators in advanced searches?

- A. It narrows down result to academic articles only
- B. It ensures you only get peer reviewed sources.
- **C. It helps include or excluding specific terms from search results** ← correct answer
- D. It automatically filters irrelevant websites,

**Why**

A hyphen before a word (-literacy) removes pages that contain that word, so it controls which terms are in or out of the results. It does not select academic or peer-reviewed sources.

### Q3 · 1 mark

Which digital tool is the best suited for performing large data of complex numerical data in an interactive format.

- A. Google slides
- **B. Tableau** ← correct answer
- C. Canva
- D. Adobe Spark

**Why**

Tableau is a data visualisation tool that turns large numerical datasets into interactive charts and dashboards. Google Slides is for slide shows, and Canva and Adobe Spark are design tools for graphics and short videos.

### Q4 · 1 mark

What is the first step in creating an artefact?

- A. Data Analysis
- **B. Data Collection** ← correct answer
- C. Communication of Findings
- D. Verification of sources

**Why**

Section 7.1.1 states that the first step in creating the artefact is data collection, by performing advanced searches to locate credible sources. Analysis and communication come later.

### Q5 · 1 mark

What is the purpose of data visualization tools?

- A. To create a visually engaging slide show
- B. To write and format research papers
- **C. To illustrate trends or patterns in research data** ← correct answer
- D. To verify valid sources of data

**Why**

Excel, Google Sheets and Tableau make charts, graphs and tables that illustrate trends or patterns in data. Slide shows are made with presentation tools and papers with word processors.

### Q6 · 1 mark

What is the most effective way to structure a digital research presentation of clarity?

- A. Start with detailed statistics and end with general ideas
- B. Use visuals exclusively without any text
- **C. Begin with the research question, followed by methodology, results, discussion and conclusion.** ← correct answer
- D. Use a random order of topics to keep the audience engaged.

**Why**

A logical order from question to method to results to conclusion lets the audience follow the research from problem to answer. The other orders confuse the audience.

### Q7 · 1 mark

Which of the following would be the best strategy to find peer-reviewed journal articles on a specific research topic?

- A. Use Boolean operator with a file type search
- B. Limit your search to .com sites
- C. Search for your topic using the OR operator to get broader results
- **D. Use "quotation marks" and the site .edu operator.** ← correct answer

**Why**

Quotation marks keep the exact topic phrase together and site:.edu limits results to universities and research institutions, where peer-reviewed work is published. .com sites are commercial, and OR broadens the search instead of focusing it.

In practice an academic database such as Google Scholar is even better, but it is not among the options.

### Q8 · 1 mark

How does the precision of a research question influence data collection methods?

- A. It limits the number of sources used
- **B. It directs the selection of relevant, credible data** ← correct answer
- C. It simplifies data visualization techniques
- D. It eliminates the need for secondary sources

**Why**

A precise question tells the researcher exactly which data, population and variables are needed, so only relevant and credible data is collected. It does not fix the number of sources or remove the need for secondary data.

### Q9 · 1 mark

Why might improper citation damage the effectiveness of a digital artefact?

- A. It keeps the artefact short and brief
- **B. It questions the authenticity and reliability of the research** ← correct answer
- C. It complicates the artifact's structure
- D. It distracts from the visuals used

**Why**

Without proper citations readers cannot check where facts came from, so they doubt the authenticity and reliability of the research, and the work may count as plagiarism.

## Short questionsp. 194

### Q1 · 3 marks

How can Boolean operators enhance the effectiveness of online search?

**Solution**

**Boolean operators** (AND, OR, NOT) combine or exclude keywords so the search engine returns only relevant pages, which saves time and improves quality.

- AND narrows the search: social media AND productivity returns pages about both topics.
- OR broadens it to include synonyms: teenagers OR adolescents .
- NOT (or - ) removes unwanted meanings: python NOT snake removes pages about the animal.

### Q2 · 3 marks

Describe one advantage of using the site operator in advanced search queries.

**Solution**

The site: operator limits the search to one website or domain. Its main advantage is **credibility and focus**: results come only from sources you trust.

For example, site:fbise.edu.pk date sheet returns only pages from the FBISE website, and site:.edu climate change returns only pages from educational institutions. This removes advertisements, blogs and unreliable pages, so the researcher finds authentic information faster.

### Q3 · 3 marks

How can a digital artefact be designed or created?

**Solution**

A digital artefact is created by following a clear process (Fig 7.7):

1. Explicate the problem : turn the research question into a precise problem statement.
2. Outline and define requirements : plan the sections (introduction, methodology, findings, conclusion) and list what it must contain.
3. Design and develop it with suitable digital tools (Word, PowerPoint, Excel, Tableau, Canva) using data from advanced searches.
4. Demonstrate it to the audience and evaluate its clarity, organisation and effectiveness, then improve it.

### Q4 · 3 marks

List all the steps to create an artefact.

**Solution**

The steps to create an artefact (Fig 7.7) are:

1. Explicate the problem : clarify and refine the initial problem into a final problem statement.
2. Outline the artefact and define requirements : sections, components and technical needs.
3. Design and develop the artefact from the outline and requirements.
4. Demonstrate the artefact by presenting it to the audience.
5. Evaluate the artefact for clarity, organisation and effectiveness, and note improvements.

Before designing, data is collected through advanced searches of credible sources.

### Q5 · 3 marks

What is the importance of layout of digital artefacts?

**Solution**

The **layout** is the logical order of the parts of an artefact: introduction, methodology, findings and conclusion. It is important because:

- It lets the audience follow the research from the question to the answer without confusion.
- Each part has a clear job: the introduction states the question, the findings show results with labelled visuals, and the conclusion answers the question.
- A consistent layout makes the artefact look professional and makes the key findings easy to find, which improves understanding and trust.

### Q6 · 3 marks

Why is the structure of a research presentation important when communicating results?

**Solution**

A clear structure (introduction, methodology, results, discussion, conclusion) turns a collection of facts into a logical story.

- The audience first learns what was asked and why , then how data was collected, so they trust the results.
- Results are shown in order with visuals, so the audience understands them step by step.
- The conclusion links back to the research question, so the main message is remembered.
- A poorly structured presentation confuses the audience and hides the important findings.

### Q7 · 3 marks

What is the main benefit of using infographics to present research findings?

**Solution**

An **infographic** combines icons, charts, key numbers and short text in one visual. Its main benefit is that it makes complex findings **quick to understand and easy to remember**.

The audience can see the main message at a glance without reading a long report. For example, one infographic made in Canva or Piktochart can show "62% of students aged 16 to 18 report less study time" with a large number and an icon. Infographics are also easy to share on social media, so the findings reach a wider audience.

### Q8 · 3 marks

Explain how advanced search techniques can save time in the research process.

**Solution**

A basic search returns thousands of mixed results that the researcher must read and reject one by one. Advanced search techniques filter results **before** they are shown:

- Quotation marks and AND return only pages with the exact topic.
- The hyphen or NOT removes unwanted meanings.
- site: and filetype: return only trusted domains or research files such as PDFs.
- Date and language filters remove old or unreadable pages.

So the researcher gets fewer, more relevant and more credible results, and spends less time checking useless sources.

### Q9 · 3 marks

What digital tool would you recommend for creating a video summary of research findings?

**Solution**

I would recommend **Canva** (or Adobe Express, formerly Adobe Spark). It has ready-made video templates, lets you add charts, text, images, voice-over and music, and exports the result as an MP4 video that can be shared online.

Other suitable tools are **PowerPoint** (record the slides with narration and export as a video) and video editors such as Clipchamp. A short video summary is useful for a general audience because it explains the findings visually in 1 to 2 minutes.

### Q10 · 3 marks

How do infographics simplify complex ideas for a general audience?

**Solution**

Infographics simplify complex ideas by replacing long text and large tables with **visual elements** that anyone can read quickly:

- Icons and images show the idea without technical words.
- Large key numbers and simple charts highlight only the most important results.
- A logical flow (top to bottom, with arrows or numbered steps) shows how the ideas connect.
- Short labels remove jargon, so non-experts understand the message.

For example, a statistical report on water use can become one image showing litres used per task.

### Q11 · 3 marks

What is one key difference between static and interactive data visualizations?

**Solution**

| Static visualisation | Interactive visualisation |
| --- | --- |
| A fixed chart or image; every viewer sees the same single view. | The viewer can filter, zoom, hover or drill down to explore the data. |
| Made for print or slides (for example an Excel chart pasted in a report). | Made in tools like Tableau, Power BI or Google Sheets dashboards. |
| Shows only the data the author chose. | Lets each user answer their own questions from the same data. |

The key difference: a static visualisation is **read**, while an interactive visualisation is **explored** by the user.

### Q12 · 3 marks

In what ways can poorly designed visuals distort the intended meaning of research findings in an artefact?

**Solution**

Poorly designed visuals can mislead the audience even when the data is correct:

- Truncated or uneven axes : a y-axis that starts at 50 instead of 0 makes a small difference look huge.
- Missing labels, units or legends : the reader cannot tell what is being measured.
- Wrong chart type : a pie chart for data that does not add up to a whole gives false proportions.
- Clutter, 3D effects or too many colours hide the real trend.
- Selective data : showing only favourable results gives a biased message.

### Q13 · 3 marks

Explain how the alignment between research questions, findings, and conclusions ensures consistency in a research artefact.

**Solution**

**Alignment** means the three parts are linked: the research question decides what data is collected, the findings present exactly that data, and the conclusion answers the same question using those findings.

This keeps the artefact **consistent**: there are no findings that are off-topic and no conclusions that the data does not support. For example, if the question is "How does social media affect student productivity?", the findings must show productivity data and the conclusion must state the effect. The audience can then trace every claim back to evidence, which makes the artefact credible.

## Comprehensive questionsp. 194–195

### Q1 · 5 marks

Explain the role of advanced search techniques in improving the quality of research. Provide examples of specific operators and how they can be applied to a research topic.

**Solution**

#### Role of advanced search in research

The quality of research depends on the quality of its sources. A basic keyword search returns thousands of mixed results, including advertisements, opinion blogs and out-of-date pages. **Advanced search techniques** use operators and filters to return fewer, more relevant and more credible results. They improve research quality in three ways: **relevance** (only pages on the exact topic), **credibility** (trusted domains and peer-reviewed sources) and **currency** (recent information).

#### Specific operators with examples

Research topic: *effect of social media on student productivity*.

| Operator | Use | Applied to the topic |
| --- | --- | --- |
| AND | All words must appear | social media AND productivity |
| OR | Include synonyms | students OR learners |
| NOT / - | Exclude unwanted terms | social media -marketing removes business marketing pages |
| Quotation marks | Exact phrase | "student productivity" |
| site: | Trusted domain or website | site:.edu or site:hec.gov.pk |
| filetype: | Research documents | filetype:pdf returns reports and papers |
| intitle: | Keyword in the page title | intitle:"social media" productivity |
| Range .. | Numbers or years | survey 2020..2025 |

Combined query:

```text
"social media" AND "student productivity" -marketing site:.edu filetype:pdf
```

Filters in the Advanced Search window (last update, language, region, usage rights) and academic databases such as **Google Scholar** and **PubMed** further restrict results to recent, peer-reviewed work.

#### Result

Advanced searching saves time, reduces the risk of using false or biased information, and gives evidence that can be cited properly. This makes the findings and conclusions of the research more accurate and trustworthy.

### Q2 · 5 marks

Analyze the importance of structuring a research presentation effectively. How do introduction, methodology, results, discussion, and conclusion sections contribute to clear communication?

**Solution**

#### Why structure matters

A research presentation must take the audience from a question to an answer. When the parts follow a logical order, the audience understands **what** was studied, **how** it was studied, **what** was found and **what it means**. A random order makes even good data confusing, hides the main message and reduces trust.

#### Contribution of each section

| Section | Contents | Contribution to clear communication |
| --- | --- | --- |
| Introduction | Research question, objectives, background and purpose | Gives context and tells the audience what to look for |
| Methodology | Sources searched, data collection method, sample, tools | Shows the results are based on a sound method, so they can be trusted and repeated |
| Results (findings) | Data in labelled tables, graphs, charts, infographics | Presents evidence clearly and concisely; visuals make patterns obvious |
| Discussion | Interpretation of results, comparison with other sources, limitations | Explains what the numbers mean and why they matter |
| Conclusion | Direct answer to the question, implications, future research | Leaves the audience with one clear message and next steps |

#### Example

For the question "How does social media affect student productivity?", the introduction states the question and why it matters; the methodology describes a questionnaire of 150 students and an advanced search of .edu sources; the results show a bar chart of study hours by daily screen time; the discussion explains why older students were more affected; and the conclusion answers the question and suggests studying the effect on exam results.

> **In the exam**
> Write the five section names in order and give one line on the role of each. A small table like the one above earns full marks.
>

### Q3 · 2026 Annual I, Set B, Q.2 (xii) · 5 marks

How can digital tools be used to engage diverse audiences in understanding complex research topics? Give examples of how visuals, videos, and interactive elements contribute to audience engagement.

**Solution**

#### Engaging diverse audiences

A diverse audience includes experts, teachers, students and the general public, with different reading levels, languages and interests. Digital tools let one piece of research be presented in several forms so that each group can understand it. The researcher chooses the tool according to the nature of the data and the audience.

#### Visuals

Graphs and charts made in **Excel**, **Google Sheets** or **Tableau** turn large tables into clear patterns. **Infographics** made in **Canva** or **Piktochart** combine icons, key numbers and short text so a non-expert understands the main result at a glance. Example: a pie chart showing the share of energy used by lighting, cooling and computers in an office building.

#### Videos

Short videos made with Canva, Adobe Express or PowerPoint (exported as video) explain a process step by step with narration and animation. They help audiences who prefer listening to reading and can be shared on social media. Example: a 2-minute video explaining how retrofitting LED lights reduces electricity bills.

#### Interactive elements

**Interactive dashboards** (Tableau, Power BI), clickable **Prezi** presentations, hyperlinks, quizzes and 3D models let users explore the data themselves. Each user can filter by region, year or age group and find the answer that interests them, which keeps them engaged longer. Example: a Power BI dashboard where users select a city to see its energy consumption.

#### Collaboration and accessibility

Tools such as **Google Drive** and **Microsoft Teams** allow the artefact to be shared, commented on and updated, while captions, simple language and translated versions make it accessible to more people.

Together, visuals simplify, videos explain and interactive elements involve the audience, so complex research is understood by experts and non-experts alike.

### Q4 · 5 marks

Explain how advanced search operators like site:, filetype:, and quotation marks can be used together to locate high-quality academic sources for a research paper. Provide a step-by-step example.

**Solution**

#### The three operators

- Quotation marks match an exact phrase, so the key concept is not split into separate words.
- site: limits results to trusted domains such as .edu , .gov or .org , or to one website.
- filetype: returns a document format; research papers and reports are usually PDFs.

Used together, they return exact-topic documents from credible institutions in a research format, which are usually high-quality academic sources.

#### Step-by-step example

Research paper topic: *impact of air pollution on the health of children in Pakistan*.

1. Identify the key phrase and put it in quotation marks so only pages with the exact phrase appear. "air pollution" children health
2. Add the site operator to keep only educational institutions (universities publish peer-reviewed research).
3. Add the filetype operator to keep only PDF documents (papers, theses, reports).
4. Refine: add a synonym with OR, exclude unwanted pages with a hyphen, and set the last update filter to the past 5 years.
5. Check each result for author, date and references; save good sources in Zotero or Mendeley and cite them in APA style.

**Queries built in steps 1 to 4**
```text
"air pollution" children health site:.edu filetype:pdf
"air pollution" (children OR infants) Pakistan site:.gov.pk filetype:pdf -advertisement
```

The same query can be typed in **Google Scholar** to reach peer-reviewed journal articles directly.

#### Result

Combining these operators gives a short list of relevant, credible and citable documents, which improves the accuracy of the research paper and saves time.

### Q5 · 5 marks

Evaluate the use of data visualization tools like Tableau and Microsoft Excel in presenting research findings. How do these tools help in interpreting and presenting complex datasets?

**Solution**

#### Purpose of data visualisation tools

Research often produces large tables of numbers. Data visualisation tools such as **Microsoft Excel**, **Google Sheets** and **Tableau** turn these numbers into charts, graphs and tables that illustrate **trends and patterns**, so the audience can see the meaning of the data quickly.

#### Microsoft Excel

- Stores data in rows and columns; formulas calculate totals, averages and percentages.
- Makes bar, line, pie and scatter charts in a few clicks; sorting, filtering and pivot tables summarise large data.
- Widely available and familiar, so it suits student projects and reports.
- Limitation: charts are mostly static, and very large or live datasets are harder to handle.

#### Tableau

- Built for large and complex datasets; connects to spreadsheets and databases.
- Creates interactive dashboards : users filter, drill down and hover to see details.
- Maps, trend lines and combined views reveal patterns that a single table hides.
- Limitation: takes more time to learn, and the full version is paid software.

| Aspect | Excel | Tableau |
| --- | --- | --- |
| Best for | Small to medium data, calculations | Large, complex data, dashboards |
| Output | Mainly static charts | Interactive visualisations |
| Ease of use | Easy, familiar | Needs training |

#### How they help interpretation and presentation

Both tools summarise thousands of values into a few visuals, highlight trends (rise or fall over time), comparisons (between groups) and outliers, and reduce errors in calculation. Labelled visuals make findings clear to non-experts. For numerical research (MCQ 3 of this exercise) Tableau is the best choice for interactive presentation, while Excel is ideal for calculating and charting results for a written report.

### Q6 · 5 marks

How do advanced search techniques improve both the accuracy and efficiency of locating information online? Discuss the importance of using the right keywords and operators for specific research tasks.

**Solution**

#### Accuracy

Accuracy means the information found is correct and relevant. Advanced techniques improve it by: site:.edu / site:.gov limiting results to credible domains; academic databases (Google Scholar, PubMed) giving peer-reviewed work; quotation marks returning the exact concept; and date filters removing outdated information.

#### Efficiency

Efficiency means finding the information in less time. AND and quotation marks cut thousands of results to a few relevant ones; the hyphen removes unwanted meanings; filetype:pdf goes straight to reports; and filters (language, region) remove pages that cannot be used. The researcher reads fewer pages and finds useful sources faster.

#### Right keywords

Keywords must be specific and taken from the research question. Vague keywords ("phones bad") return opinions; specific ones ("smartphone use" "sleep quality" teenagers) return studies. Include technical terms and synonyms (joined with OR) so no important source is missed.

#### Right operators for specific tasks

| Research task | Suitable operators |
| --- | --- |
| Find official statistics | site:.gov.pk with filetype:pdf or filetype:xlsx |
| Find an exact definition or quote | quotation marks |
| Search a word with two meanings | hyphen, for example java -coffee |
| Find recent news | last update filter, News tab |
| Find scholarly articles | Google Scholar with quotation marks and AND |
| Find reusable images | usage rights filter |

Choosing the right keywords and operators makes each search match its purpose, so the researcher gets accurate information efficiently.

### Q7 · 5 marks

Analyze the benefits of creating an interactive dashboard for communicating research results. How does this tool differ from traditional static presentations?

**Solution**

#### Interactive dashboard

An **interactive dashboard** is a single screen that shows several related charts, key numbers and maps, which users can filter and explore. It is built with tools such as Tableau, Power BI or Google Sheets / Looker Studio. The book's example is a Power BI dashboard presenting energy consumption data of commercial office buildings.

#### Benefits

- Exploration : users filter by year, region or group and drill down to details, so each person answers their own questions.
- Overview at a glance : related charts are side by side, so relationships and trends are easy to see.
- Handles large data : thousands of records are summarised without long tables.
- Up to date : connected to data sources, it can refresh automatically.
- Engagement : hovering, clicking and animation keep the audience interested and improve understanding.
- Works on many devices and can be shared online with a link.

#### Difference from static presentations

| Interactive dashboard | Traditional static presentation |
| --- | --- |
| User controls what is seen | Presenter decides a fixed sequence |
| Many views of the same data | One chart per slide or page |
| Can update with new data | Must be re-made when data changes |
| Best for exploring complex data | Best for telling one simple story |
| Needs a device and some learning | Easy to print and present |

A dashboard is therefore better for large, changing datasets and varied audiences, while a static presentation is enough for a short, fixed message. Many researchers use both: static slides to tell the story, and a dashboard for detailed exploration.

### Q8 · 5 marks

Propose a strategy for peer-reviewing digital research artefacts in a classroom setting. How can peer feedback improve both content quality and presentation design?

**Solution**

#### Strategy for classroom peer review

1. Set criteria (rubric) : the teacher and class agree on criteria such as clarity of the research question, credibility of sources, accuracy of findings, quality of visuals, organisation, and citations. Each is scored, for example 1 to 4.
2. Form groups : each group presents its artefact (slides, infographic or dashboard) to the class, as described in section 7.1.5.
3. Assign reviewers : two other groups review each artefact using the rubric, so every group both gives and receives feedback.
4. Give written and oral feedback : use the feedback sandwich (a strength, an improvement with a reason, an encouraging suggestion). Comments are about the work, not the person.
5. Share digitally : use Google Docs comments, Google Forms or Microsoft Teams so feedback is recorded.
6. Revise and reflect : groups improve the artefact and write a short reflection on what they changed (self-assessment).

#### How peer feedback improves content quality

- Reviewers spot weak or non-credible sources, missing citations and unsupported conclusions.
- Questions from peers show which parts are unclear or do not answer the research question.

#### How peer feedback improves presentation design

- Peers point out cluttered slides, unlabelled or misleading charts, small fonts and poor colour contrast.
- They suggest better tools or layouts, such as an infographic instead of a text-heavy slide or an interactive chart.

Peer review also teaches critical evaluation, teamwork and communication, which improves every later artefact.

### Q9 · 5 marks

Critically evaluate how the credibility and bias of sources affect the quality of a digital artefact. How can a researcher minimize bias while selecting sources?

**Solution**

#### Effect of credibility

An artefact is only as reliable as its sources. **Credible sources** (peer-reviewed articles, .edu, .gov, .org websites, known authors, recent dates) give accurate data, so the findings and conclusions are trustworthy and can be cited. **Non-credible sources** (anonymous blogs, advertisements, social media posts, outdated pages) may contain errors or false claims. If even one key fact is wrong, the whole conclusion may be wrong, and the audience loses trust in the artefact and the author.

#### Effect of bias

A **biased source** presents only one side, for example a phone company's report on the benefits of screen time, or a website selling a product. Using such sources makes the artefact one-sided: the findings seem stronger than they are, opposite evidence is hidden, and decisions based on the artefact may be poor. Bias can also come from the researcher, who may pick only sources that support what they already believe (confirmation bias).

#### Ways to minimise bias

- Use several independent sources and compare their facts (cross-checking).
- Prefer peer-reviewed research and official statistics found through Google Scholar, PubMed or site:.gov searches.
- Check the author, publisher, funding and purpose of each source; avoid sources that sell or promote something.
- Include sources with different viewpoints and report conflicting evidence honestly.
- Check the date and use current information.
- Separate facts from opinions, and state the limitations of the data in the discussion.
- Cite every source so readers can check it.

By selecting credible and balanced sources, the researcher produces an artefact whose conclusions are accurate, fair and convincing.

## Important exam questions (not in the exercise)

Likely FBISE short and long questions from this unit that are not in the book exercise, fully answered.

### Q1 · 3 marks

Define research and research question. Why should a research question be specific?

**Solution**

**Research** is the process of investigating a specific question or topic by systematically gathering, analysing and interpreting information. A **research question** is a clear, focused and specific question that guides the whole investigation.

It should be specific because it narrows the scope of the research and gives direction: it tells the researcher which data to collect, from whom and what to measure. For example, "How does daily social media use affect the study hours of Grade 12 students?" is better than "Is social media bad?".

### Q2 · 3 marks

What is a digital artefact? Give three examples.

**Solution**

A **digital artefact** is a product created with digital tools to present work, answer a research question or communicate results and conclusions to an audience. It can include text, visuals, multimedia, hyperlinks and interactive elements.

Examples: (1) a research report written in Microsoft Word or Google Docs, (2) a slide presentation in PowerPoint, Google Slides or Prezi, (3) an interactive dashboard in Tableau or Power BI. Other examples are infographics, videos, sales reports and software user manuals.

### Q3 · 3 marks

Differentiate between basic search and advanced search.

**Solution**

| Basic search | Advanced search |
| --- | --- |
| Simple keywords typed into a search engine | Keywords combined with operators and filters |
| Returns a very large number of mixed results | Returns fewer, more relevant results |
| Includes unreliable and outdated pages | Can be limited to credible domains, dates and file types |
| Example: digital literacy | Example: "digital literacy" site:.edu filetype:pdf |

### Q4 · 3 marks

Explain the use of quotation marks and the intitle: operator with examples.

**Solution**

**Quotation marks** search for an exact phrase: the words must appear together and in the same order. Example: "digital literacy" returns pages with the complete phrase, not pages with the two words far apart.

The intitle: operator returns only pages whose **title** contains the keywords, so the page is mainly about that topic. Example: intitle:HSSC Result 2025 returns web pages with "HSSC Result 2025" in their title.

### Q5 · 3 marks

How is the filetype: operator useful? Give an example.

**Solution**

The filetype: operator returns only files of a chosen format, such as PDF, Word (doc, docx), PowerPoint (ppt) or Excel (xlsx).

It is useful because research papers, official reports and theses are usually published as PDFs, and datasets as spreadsheets. So it takes the researcher straight to documents instead of general web pages. Example: filetype:pdf python programming returns only PDF files about Python programming, and filetype:xlsx census site:.gov.pk returns spreadsheet data from government sites.

### Q6 · 3 marks

Describe any three options of the Google Advanced Search window.

**Solution**

- None of these words : excludes words from the results (same as the hyphen). digital -literacy gives pages with Digital but not Literacy.
- Numbers ranging from : finds results within a numeric range such as prices or years. books Rs500..Rs1500 finds books priced between Rs 500 and Rs 1500.
- Site or domain : limits results to one website or domain. site:fbise.edu.pk returns results only from the FBISE website.

Other options include language, region, last update, file type and usage rights.

### Q7 · 3 marks

How can you judge the credibility of an online source? Give three points.

**Solution**

**Credibility** is how far a source can be trusted to be accurate. Check:

- Author and publisher : a known expert or institution (university, government body) is more reliable than an anonymous page.
- Domain and review : .edu , .gov , .org sites and peer-reviewed journals are more trustworthy.
- Currency and evidence : the page is up to date and its claims are supported by data or references that agree with other reliable sources.

### Q8 · 3 marks

What are citation management tools? Name any two.

**Solution**

**Citation management tools** are software that save the details of sources (author, title, date, link), organise them into collections, and automatically create in-text citations and a reference list in styles such as APA, MLA or Chicago.

Examples: **Zotero** and **Mendeley** (also EasyBib). They save time, avoid mistakes in references, and make sure every source used in the artefact is properly cited, which prevents plagiarism.

### Q9 · 3 marks

Differentiate between primary and secondary data collection.

**Solution**

| Primary data | Secondary data |
| --- | --- |
| Collected first-hand by the researcher | Already collected and published by others |
| Methods: questionnaires, interviews, observation, experiments | Sources: journal articles, reports, books, online databases |
| Specific to the research question, but takes time and cost | Quick and cheap, but may not fit the question exactly |

Both must be checked for reliability and accuracy before use.

### Q10 · 3 marks

Name the tools used for (a) text-heavy reports, (b) visual presentations, (c) data visualisation.

**Solution**

- (a) Text-heavy reports : Microsoft Word, Google Docs or LaTeX, for detailed explanations with references and citations.
- (b) Visual presentations : PowerPoint, Google Slides or Prezi, for engaging slide shows of key points.
- (c) Data visualisation : Excel, Google Sheets or Tableau, for charts, graphs and tables that show trends and patterns.

The choice depends on the nature of the research and the audience.

### Q11 · 3 marks

Name two collaboration tools and explain how they help group research.

**Solution**

Collaboration tools include **Google Drive**, **Trello** and **Microsoft Teams**.

- Google Drive stores shared files; members edit the same document or slides at the same time and add comments.
- Trello shows tasks as cards on boards (to do, doing, done), so the group divides work and tracks progress.
- Microsoft Teams provides chat, video meetings and shared files in one place.

They help a group work together efficiently even when members are in different places.

### Q12 · 3 marks

What should be included in the Findings section of a digital artefact?

**Solution**

The **Findings** section presents the results of the research clearly and concisely. It should include:

- The main results in well-designed graphs, charts, tables, infographics or videos.
- Clear labels, titles, units and legends on every visual.
- Only accurate and relevant data that relates to the research question.
- A short explanation of what each visual shows.

Visuals should complement the research, not distract from it.

### Q13 · 3 marks

What should a good conclusion of a research artefact contain?

**Solution**

The conclusion gives a clear interpretation of the results and their implications. It should:

- Directly answer the research question using the data collected.
- State the main findings and what they mean (implications).
- Suggest future research or areas for further investigation.

Example: a study on a school breakfast programme may conclude which grades improved attendance most and suggest studying its effect on academic performance.

### Q14 · 3 marks

Why are reflection and self-assessment important after completing a research project?

**Solution**

**Reflection** means looking back at the research process to identify challenges (such as finding credible sources or presenting complex data), what worked well and what to improve. **Self-assessment** means judging one's own skill with digital tools, often with a checklist.

They are important because they show the researcher's strengths and weaknesses, help avoid the same mistakes in future projects, and build confidence and research and presentation skills over time.

### Q15 · 3 marks

What is the difference between quantitative and qualitative research?

**Solution**

| Quantitative research | Qualitative research |
| --- | --- |
| Collects numerical data | Collects descriptive data (words, opinions, experiences) |
| Answers how many or how much | Answers why and how |
| Tools: surveys with fixed options, measurements; shown in graphs | Tools: interviews, open questions, observation; shown as themes and quotes |
| Example: % of students using social media over 3 hours daily | Example: why students feel distracted by phones |

### Q1 · 5 marks

Describe the layout of a digital artefact. Explain each part using the example of an artefact on the impact of social media on mental health.

**Solution**

A digital artefact (report, presentation, user manual) must be arranged in a logical order so that results and conclusions are communicated effectively.

#### 1. Introduction

Presents the research question and objectives, background and purpose. Example: "How does time spent on social media affect the mental health of students aged 13 to 22?" with a note on rising screen time among youth.

#### 2. Methodology

Explains how the research was done: an online questionnaire to 150 students, and advanced searches ("social media" "mental health" site:.edu filetype:pdf) for published studies.

#### 3. Findings

Presents results clearly with labelled visuals, for example a table and bar chart of the percentage in each age group reporting poor sleep or anxiety. Visuals must be accurate and relevant.

#### 4. Result / conclusion

Interprets the results and answers the question, for example that students aged 16 to 18 were most affected, and suggests future research, such as the effect of screen-time limits.

#### 5. References

All sources cited in APA or MLA style using Zotero or EasyBib.

Digital artefacts may also include hyperlinks, embedded videos and interactive charts, which add depth and accessibility.

### Q2 · 5 marks

Explain the process of creating a research artefact (Fig 7.7) with the example of reducing energy consumption in commercial buildings.

**Solution**


![Five boxes joined by arrows: explicate problem, outline and requirements, design and develop, demonstrate, evaluate.](images/unit-7-digital-literacy-fig05.svg)

*The five steps in order.*


#### Step 1: Explicate the problem

Start with the initial problem and refine it. Initial: How can we reduce energy consumption in commercial buildings? Clarified: What are the most effective strategies for reducing energy consumption in commercial office buildings in urban areas? Explicated (final): This artefact will investigate the effectiveness of retrofitting office buildings with energy-efficient lighting and HVAC systems.

#### Step 2: Outline the artefact and define requirements

Outline: introduction, literature review, case studies, recommendations, conclusion. Components: interactive dashboard, 3D model, references, presentation. Requirements: visually appealing, easy to navigate, accurate, reliable and relevant content; technical requirements: interactive elements and compatibility with multiple devices.

#### Step 3: Design and develop the artefact

Build it from the outline: an interactive dashboard in Power BI showing energy data, a 3D model of an office building in SketchUp, and written content with references. The output is the artefact.

#### Step 4: Demonstrate the artefact

Present it to the audience (class, teachers or building managers) and explain the findings.

#### Step 5: Evaluate the artefact

Assess its quality and effectiveness on clarity, organisation and presentation. In the book's example the evaluation suggests adding more interactive elements and clarifying the recommendations; these improvements are then made.

### Q3 · 5 marks

Describe the digital tools available to students for presenting research. How should a student choose the right tool?

**Solution**

#### Digital tools (Fig 7.6)

| Category | Tools | Use |
| --- | --- | --- |
| Word processing | Microsoft Word, Google Docs, LaTeX | Detailed reports with references |
| Presentation | PowerPoint, Google Slides, Prezi | Visual slide shows |
| Data visualisation | Excel, Google Sheets, Tableau | Charts, graphs, tables, dashboards |
| Infographics | Canva, Piktochart | Visual summaries |
| Collaboration | Google Drive, Trello, Microsoft Teams | Group work and file sharing |
| Citation | Zotero, EasyBib, Mendeley | References in APA, MLA, Chicago |

#### Choosing the right tool

- Nature of the research : extensive numerical data needs Excel or Tableau; a descriptive study needs Word or Google Docs.
- Intended audience : a general audience prefers slides, infographics or a short video; experts expect a detailed report with citations.
- Purpose : to explore data use an interactive dashboard; to tell one clear story use slides.
- Collaboration : group projects need shared tools such as Google Drive or Teams.
- Skill and access : choose tools the student can use well and that are available.

Whatever tool is chosen, the artefact should keep a clear structure (introduction, methodology, results with labelled visuals, conclusion) and cite all sources. Visuals should enhance understanding and not overwhelm the audience.

### Q4 · 5 marks

Explain Boolean operators with Venn diagrams. How do they narrow or broaden a search?

**Solution**

#### Boolean operators

Boolean operators are the logical words **AND**, **OR** and **NOT** used to combine keywords in a search. They are named after the mathematician George Boole. Search engines and academic databases understand them.


![Three Venn diagrams of circles A and B: AND shades only the overlap, OR shades both circles, NOT shades A without the overlap.](images/unit-7-digital-literacy-fig06.svg)

*Shaded regions are the pages returned.*


#### AND (narrows)

Every keyword must be present, so only the overlap is returned. Example: renewable energy AND Pakistan gives pages about renewable energy in Pakistan only. More AND terms give fewer results.

#### OR (broadens)

Any one keyword may be present, so the union is returned. It is used for synonyms or related terms. Example: solar OR wind energy. More OR terms give more results.

#### NOT or hyphen (narrows by exclusion)

Pages with the second keyword are removed. Example: jaguar NOT car or jaguar -car returns pages about the animal.

#### Combining them

```text
("online learning" OR "e-learning") AND effectiveness -advertisement
```

Brackets group the OR terms. Using AND and NOT narrows a search that gives too many results, while OR broadens a search that gives too few.

### Q5 · 5 marks

How should visuals be designed and used in a research artefact? Discuss the features of effective visuals.

**Solution**

#### Role of visuals

Visuals (graphs, charts, tables, infographics, videos) break complex data into digestible formats. They make trends, comparisons and results clear quickly, so the audience understands the significance of the findings.

#### Features of effective visuals

- Clearly labelled : title, axis labels, units, legend and source.
- Accurate : drawn from the real data with honest scales (axes starting at zero where appropriate).
- Relevant : each visual supports a finding linked to the research question.
- Right type : line graph for change over time, bar chart for comparing groups, pie chart for parts of a whole, table for exact values.
- Simple and uncluttered : few colours, no unnecessary 3D effects or decoration.
- Complements the text : a short caption explains what the visual shows; it does not distract.

#### Tools

Charts and tables: Excel, Google Sheets, Tableau. Infographics: Canva, Piktochart. Videos: Canva, PowerPoint export.

#### Common problems to avoid

Truncated axes, missing labels, overloaded slides and unnecessary information can distort findings or overwhelm the audience. Every visual should enhance understanding.

## FBISE 2026 questions

Questions from the FBISE HSSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### Q12 · 2026 Annual I, Set B, MCQ 12 · 1 mark

Which tool is primarily used for creating graphs, charts, and tables to illustrate key findings?

- A. Google Docs
- **B. Excel** ← correct answer
- C. Prezi
- D. Microsoft Teams

**Why**

Excel (with Google Sheets and Tableau) is a data visualisation tool used to create graphs, charts and tables that illustrate trends in research data. Google Docs is for text, Prezi for presentations and Teams for collaboration.

### Q13 · 2026 Annual I, Set B, MCQ 13 · 1 mark

Which part of the artefact must clearly present data using visuals like charts and infographics?

- A. Introduction
- B. Reflection
- **C. Findings** ← correct answer
- D. Process

**Why**

The Findings section communicates results clearly and concisely with well-designed graphs, charts, infographics or videos. The introduction states the question and objectives.

### Q2 (xii) · 2026 Annual I, Set B, Q.2 (xii) · 2+1 = 3 marks

How can digital tools be used to engage diverse audiences in understanding complex research topics? Give one example.

**Solution**

##### Use of digital tools (2 marks)

Digital tools present the same research in forms that suit different audiences. **Visuals** (charts in Excel or Tableau, infographics in Canva or Piktochart) simplify large data; **videos** explain processes with narration and animation; **interactive elements** (dashboards, clickable Prezi presentations, hyperlinks) let users explore the data themselves. Collaboration tools such as Google Drive let the audience comment and share. This makes complex topics clear to experts and non-experts alike.

##### Example (1 mark)

A study on energy use in office buildings can be shown as an interactive Power BI dashboard where each user selects a city to see its energy consumption, together with a short infographic for the general public.

### Q11 · 2026 Annual I, Set D, MCQ 11 · 1 mark

Which digital tool is most suitable for writing detailed research reports?

- A. Tableau
- **B. Microsoft Word** ← correct answer
- C. Prezi
- D. PowerPoint

**Why**

Text-based tools such as Microsoft Word or Google Docs are used for writing detailed research reports with explanations, references and citations. Tableau is for data visualisation; Prezi and PowerPoint are for presentations.

### Q2 (xiii) · 2026 Annual I, Set D, Q.2 (xiii) · 3 marks

Why are tools like Microsoft Word or Google Docs important for communicating research results?

**Solution**

Microsoft Word and Google Docs are **text-based tools** used to write and format detailed research reports and papers. They are important because:

- Detailed explanation : they allow long, organised text with headings for introduction, methodology, findings and conclusion.
- Referencing and citations : footnotes, reference lists and citation tools (with Zotero or EasyBib) credit sources in APA or MLA style, making the report credible.
- Tables, charts and formatting : findings can be shown with tables, inserted charts and consistent formatting.
- Sharing and collaboration : Google Docs lets several researchers edit and comment at the same time, and both can export to PDF for sharing.

## Exam focus

1. Advanced search operators: AND, OR, NOT, quotation marks, site:, filetype:, intitle:, with examples (long) Core skill of the unit; asked in MCQs and in several long questions (ERQ 1, 4, 6). Go to answer
2. Combine site:, filetype: and quotation marks in a step-by-step search (long) Typical Section C question that tests applying operators together. Go to answer
3. Layout of a digital artefact: introduction, methodology, findings, conclusion (long) 2026 Set B MCQ 13 tested the Findings part; structure questions are common. Go to answer
4. Steps to create an artefact (Fig 7.7) (short) A direct list question; draw the staircase diagram for full marks. Go to answer
5. Digital tools for reports, presentations, data visualisation, infographics and collaboration (short) 2026 Set B MCQ 12, Set D MCQ 11 and Set D Q.2 (xiii) all tested the choice of tool. Go to answer
6. How digital tools engage diverse audiences (visuals, videos, interactive elements) (short) Asked in 2026 Set B Q.2 (xii); same as ERQ 3 of the book. Go to answer
7. Credibility and bias of sources; how to minimise bias (long) Links search skills to research quality; ERQ 9 and MCQ 9 test it. Go to answer
8. Static versus interactive visualisations; interactive dashboards (short) Short difference question and a long analysis question in the exercise. Go to answer
9. Infographics and effective visuals; how poor visuals distort findings (short) Three short questions of the exercise are on visuals. Go to answer
10. Reflection and self-assessment after a research project (short) Last topic of the unit; easy 3 marks. Go to answer



---

# Computer Science, Class 12 — Entrepreneurship in digital age

*Class 12 Computer Science, unit 8, book pages 196–215*


Part of **[Computer Science, Class 12](https://fbisefold.vercel.app/cs-12)** · see also the unit's MCQ bank and past-paper questions.

> **Source:** <https://fbisefold.vercel.app/cs-12/unit-8-entrepreneurship-in-digital-age>
> Exported from FBISE Fold, SSC-II / HSSC-I / HSSC-II notes.

---

This unit shows how an entrepreneur turns an idea into a business with the Lean Start-Up approach: build a Minimum Viable Product (MVP), launch it with the right strategies, and collect user feedback and data. It then explains iterative development (continuous improvement), scaling a successful MVP, criteria for evaluating prototypes and MVPs, and giving constructive feedback. It ends with a recap, career paths in product development, and a full case study of an MVP for sustainable packaging.

### Learning outcomes (1)

- Create a minimum viable product for their business.

## Introduction Introduction: the Lean Start-Up and the MVP · Often examined

In the digital world the Internet makes it easy and cheap for **entrepreneurs** (people who start a new business) to test business ideas. Websites such as eBay, or a personal business website, let you see quickly how customers respond to a product before you invest heavily in it.

- **Lean Start-Up** — An approach to starting a business in which you rapidly build simple versions of a product (prototypes) and test your key assumptions with real customers, then improve based on their feedback.
- **Minimum Viable Product (MVP)** — The simplest (most basic) version of a product that includes only the essential features needed to solve the core problem of the target audience, so it can be tested with real users.
- **Prototype** — An early model of a product used to test an idea. A **low-fidelity** prototype is a rough sketch or paper model; a **high-fidelity** prototype looks and works almost like the final product.

**What the letters of MVP mean**

| Letter | Word | Meaning (Fig 8.1) |
| --- | --- | --- |
| M | Minimum | The most rudimentary, bare-bones foundation of the solution possible |
| V | Viable | Sufficient (good enough) for early adopters to use and get value from |
| P | Product | Something tangible that customers can touch, feel and use |

#### Dropbox tests its idea with a video

How did Dropbox check that people wanted its product before building it fully?

The founders did not build the full file-syncing product. They made a **short video demo** showing how the app would work. Thousands of people joined the waitlist. This early feedback proved there was strong demand, so they could build the real product with confidence. The video acted as their MVP.

By testing with real users and improving on the basis of their feedback, you build a successful product step by step. This keeps the idea **customer-focused** and **cost-effective**, because money is not wasted on features nobody wants.


![Three circles, Build, Measure and Learn, joined in a loop by arrows labelled product (MVP), data and feedback, and ideas and changes.](images/unit-8-entrepreneurship-in-digital-age-fig01.svg)

*The Build-Measure-Learn loop of the Lean Start-Up (see also Fig 8.16).*


> **Remember**
> Key takeaways: use online tools to test your business idea; start with an MVP, a simple version of your product; use customer feedback to improve the idea; focus on solving a real problem for your users.
>

> **Remember**
> SLO of this unit: create a minimum viable product for your business.
>

## 8.1.1 Developing the MVP · Often examined

The MVP is the most basic version of your product that includes the **essential features** for the core problem or need of the target audience. Six key points guide its development (Fig 8.2).


![Six numbered circles joined by arrows labelled feature prioritization, simplicity, rapid development, testing, scalability and user onboarding.](images/unit-8-entrepreneurship-in-digital-age-fig02.svg)

*The six key points in developing an MVP.*


**Developing the MVP (Fig 8.2)**

| Point | What it means | Example: a school tuition-booking app |
| --- | --- | --- |
| 1. Feature prioritization | Identify only the core features absolutely necessary to solve the primary problem. They must give value to early users. | Search tutors and book a session; leave chat and video calls for later |
| 2. Simplicity | Keep the MVP simple and lean. Avoid **feature creep** and give a streamlined user experience. | One clean booking screen instead of many menus |
| 3. Rapid development | Use **agile** methods to build the MVP quickly, so the team can respond to changing requirements and feedback. | Build in 2-week sprints with a low-code tool |
| 4. Testing | Continuously test with real users to gather feedback and validate assumptions; iterate on their insights. | 20 students and 5 tutors try it for a week |
| 5. Scalability | Although minimal, design the architecture and technology so the product can grow later. | Use a cloud database that can handle more users |
| 6. User onboarding | Make it easy for new users to understand how to use the product effectively. | A 3-screen welcome guide and tooltips |

- **Feature creep** — The gradual addition of more and more features beyond what is needed, which makes the product complex, late and expensive. Too many features in a scaled product is called **feature bloat**.
- **Agile development** — A way of building software in short cycles (sprints), delivering working parts often and changing plans based on feedback.
- **User onboarding** — The guidance that helps a new user start using the product, for example a welcome tour, tips or a tutorial.

> **In the exam**
> 2026 MCQs: "Which step in MVP development ensures future growth?" answer
>
> Scalability
>
> ; "Which step focuses on avoiding feature creep and keeping the product lean?" answer
>
> Simplicity
>
> .
>

## 8.1.2 Launching strategies and considerations · Often examined

Launching an MVP means carefully planning how to introduce the product to the market and **acquire users**. The book gives seven strategies, each with a real example and an approach you can copy.

**Seven launch strategies for an MVP**

| Strategy | What to do | Real example | Approach |
| --- | --- | --- | --- |
| 1. Targeted audience | Choose the specific segment that fits the MVP's value proposition best, and focus first marketing on it. | A fitness app for new mothers targets women who recently gave birth, through Instagram and parenting blogs, not all women. | Advertise only where that group gathers online. |
| 2. Soft launch | Launch first to a limited area or group to gather feedback and improve before a broad release. | Airbnb first operated only in San Francisco, refined the experience and built trust before other regions. | Limit to one city, or to users who sign up for early access or an invitation list. |
| 3. Beta testing | Invite a select group to use the product to uncover issues, generate early reviews and testimonials. | Dropbox ran a private beta with tech-savvy users, who found bugs and suggested improvements; they got extra free storage as a reward. | A closed beta for a few hundred users in exchange for detailed feedback. |
| 4. Marketing and promotion | Plan awareness, interest and user acquisition through digital marketing, social media and content marketing. | Slack used content marketing and targeted ads on sites like TechCrunch, and a freemium model. | Local SEO, social media ads, partnerships with bloggers, how-to guides and user stories. |
| 5. Feedback channels | Set up clear channels inside the product for users to report issues, suggest improvements and share experiences. | Tesla cars have a built-in feedback system; Tesla also listens on social media and forums. | In-app feedback form or support email; act on feedback and tell users what changed. |
| 6. Monitoring and analytics | Use analytics tools to track behaviour, engagement and key metrics for informed decisions. | Spotify tracks songs played, skips and playlists to personalise recommendations. | Google Analytics, Mixpanel or Amplitude; measure retention, conversion, feature usage, session duration. |
| 7. Customer support | Give responsive support to answer questions and fix problems quickly; good support brings retention and referrals. | Zappos offers free returns and 24/7 support, building a loyal customer base. | Live chat, email, FAQ section, community forum, user guides and video tutorials. |

- **Value proposition** — A clear statement of the benefit a product gives its customers and why it is better than alternatives.
- **Freemium** — A model where the basic product is free and extra features are paid.
- **Early adopters** — The first users who try a new product; they tolerate some bugs and give useful feedback.

**Summary of approach**: a well-planned launch focuses on the right audience, iterates on feedback and makes a strong first impression. It reduces the risks of a new product, builds a loyal user base, and prepares the MVP to scale for a broader release.

> **Common mistake**
> Soft launch and beta testing are different. A soft launch releases the real product to a limited market (one city or region). Beta testing gives a pre-release version to a select group mainly to find bugs and collect feedback.
>

## 8.1.3 Collecting user feedback and data · Often examined

During the MVP phase, feedback and data drive continuous improvement. The book lists seven practices:

| Practice | Meaning |
| --- | --- |
| Feedback mechanisms | In-app surveys, feedback forms (Fig 8.10: "How would you rate us?") or direct contact options that make it easy for users to share thoughts. |
| User interviews | One-on-one interviews or focus groups for deeper insight into experiences and **pain points** (problems users face). |
| Analytics tools | Track user behaviour and gather quantitative data: engagement, conversion rates and other metrics. |
| Feedback analysis | Regularly review feedback and data; look for patterns and trends that suggest feature enhancements. |
| Iterative development | Prioritise and implement changes and new features in the next iterations of the MVP. |
| Engagement metrics | Watch retention and engagement; they show the MVP's **stickiness** (how often users come back) and satisfaction. |
| Feature validation | Use data and feedback to keep a feature or to **pivot** (change direction), always in line with user needs. |

The MVP launch is only the beginning. Collecting feedback and data lets the team make informed decisions, improve continuously and reach long-term goals.

### Measuring an MVP with simple metrics

The book names retention and conversion rates as key metrics. They are percentages, so they can be calculated with a short program. The formulas used are in the formula sheet of this unit.

**Calculating MVP metrics from launch data (illustrative numbers)**
```python
# MVP analytics: conversion, retention and feature adoption
installs = 1200          # people who installed the app
signups = 780            # installs that created an account
active_day30 = 273       # sign-ups still active after 30 days
used_feature = 468       # sign-ups who used the core feature

conversion = signups / installs * 100
retention = active_day30 / signups * 100
adoption = used_feature / signups * 100

print(f"Install-to-sign-up conversion: {conversion:.1f}%")
print(f"30-day retention rate: {retention:.1f}%")
print(f"Core feature adoption: {adoption:.1f}%")
if retention < 40:
    print("Retention is low: study feedback and improve onboarding")
else:
    print("Retention is healthy: plan careful scaling")
```

**Output**
```text
Install-to-sign-up conversion: 65.0%
30-day retention rate: 35.0%
Core feature adoption: 60.0%
Retention is low: study feedback and improve onboarding
```

> **Note**
> The formulas and the program are standard analytics definitions added to make the terms concrete; the book names the metrics but does not give formulas.
>

## 8.2.1 The concept of continuous improvement · Often examined

**Continuous improvement**, also called **iterative development**, is a fundamental principle of product development. It is a cyclical approach to refining and enhancing a product or service over time. The core idea is to never stop looking for ways to make the product better, more efficient, and more aligned with user needs and market trends.


![Five rounded boxes around a dashed circle labelled continuous improvement: feedback-driven, iterative cycles, prioritization, flexibility, data-driven decisions, joined by arrows in a loop.](images/unit-8-entrepreneurship-in-digital-age-fig03.svg)

*Key aspects of continuous improvement (Fig 8.11) arranged as a repeating cycle.*


| Key aspect | Meaning |
| --- | --- |
| Feedback-driven | Relies on feedback from users, stakeholders and data analysis; actively seek and listen to input. |
| Iterative cycles | Work is done in short cycles or **sprints**, each focused on specific improvements, giving frequent updates or releases. |
| Flexibility | Teams adapt and are open to change; the ability to **pivot** or adjust course is a hallmark of continuous improvement. |
| Prioritization | Not all improvements are equal; focus on changes with the most impact on satisfaction, usability or business goals. |
| Data-driven decision-making | Decisions are supported by data and evidence, not assumptions or opinions. |

> **Intuition**
> Think of a mobile app that updates every few weeks. Each update fixes what users complained about and adds one or two features they asked for. That repeated loop of listen, change and release is continuous improvement.
>

## 8.2.2 Using feedback to refine and enhance the product or service

Feedback plays a central role in iterative development. The book gives seven ways to use it effectively:

1. Gathering feedback : seek feedback through in-app forms, surveys, customer support interactions and user testing sessions.
2. Data analysis : analyse behaviour and engagement data to find patterns, trends, difficulties and drop-offs (points where users leave).
3. Prioritization : rank ideas by impact and fit with product goals; not all feedback needs immediate action, some is deferred to later iterations.
4. Clear objectives : define what each iteration should achieve and how success will be measured.
5. Cross-functional collaboration : designers, developers, marketers and others work together, each adding their expertise.
6. User testing : test proposed improvements with real users and gather fresh feedback on the changes.
7. Communication : keep stakeholders informed about the progress and outcomes of each iteration; transparency keeps support for the process.

#### Using feedback in one iteration

Users of a food delivery MVP complain that checkout is slow, and analytics show 30% of users leave at the payment page. What should the team do?

1. Prioritise the checkout problem, because it affects the most users and revenue.
2. Set a clear objective: reduce drop-off at payment from 30% to below 15% in the next sprint.
3. Designers simplify the form, developers add saved payment methods, marketers prepare an update message (cross-functional work).
4. Test the new checkout with a small group, measure the drop-off again, and inform stakeholders of the result.

## 8.2.3 Scaling and expanding based on MVP success · Often examined

When the MVP gains **traction** (a growing number of satisfied users), the natural next step is to **scale** (serve many more users) and **expand** (add features and markets). Fig 8.13 lists nine points.


![Nine numbered tiles: scalability planning, feature expansion, user acquisition, localization, monetization, performance optimization, user support, market expansion, data-driven scaling.](images/unit-8-entrepreneurship-in-digital-age-fig04.svg)

*Scaling and expanding based on MVP success (Fig 8.13).*


| Point | Meaning |
| --- | --- |
| 1. Scalability planning | Make sure the architecture and infrastructure can handle more demand; invest in server capacity, security and scalability features. |
| 2. Feature expansion | Add features gradually according to user needs, feedback and market trends, while keeping the design simple and avoiding **feature bloat**. |
| 3. User acquisition | Plan how to get more users: marketing, partnerships, referral programmes. Consider acquisition cost and how to retain new users. |
| 4. Localization | Adapt the product to different regions or languages (for example an Urdu version) to grow the user base globally. |
| 5. Monetization | Choose how to earn money: subscriptions, advertising or in-app purchases, matching the user base and niche. |
| 6. Performance optimization | Monitor and optimise so the product stays fast, reliable and user-friendly as it grows. |
| 7. User support | Scale customer support to handle more questions and issues. |
| 8. Market expansion | After success in one market or niche, move into related markets with similar needs. |
| 9. Data-driven scaling | Base scaling decisions on data and user behaviour; avoid **premature scaling**, which strains resources unnecessarily. |

In summary, continuous improvement uses feedback and data to refine the product, and a successful MVP is then scaled and expanded strategically to reach a broader audience and long-term success.

## 8.2.4 Evaluation criteria for prototypes and MVPs · Often examined

A prototype or MVP is judged against criteria linked to the goals of the project. Each criterion can be phrased as a question the evaluator asks.

| Criterion | Question the evaluator asks |
| --- | --- |
| Alignment with user needs | How well does it address the identified problem of the target audience? Does it solve the problem? |
| Usability | Are the interface and navigation easy? Is the interaction flow smooth? |
| Functionality | Do the core features work as intended? Are there technical issues or bugs? |
| Scalability | Can the architecture and infrastructure handle increased demand in future? |
| Market fit | Does it match market demand and trends? Does it offer a unique value proposition or competitive advantage? |
| Feedback incorporation | Has user feedback been built into the product? Is feedback-driven improvement evident? |
| Iterative development | Has the product gone through several iterations that improved its features and experience? |
| Performance metrics | What do the metrics show: user engagement, conversion rates, user satisfaction scores? |

> **In the exam**
> Book exercise MCQ 7: the criterion for how well the product addresses user needs is
>
> alignment with user needs and effectiveness in solving the problem
>
> .
>

## 8.2.5 Providing constructive feedback

**Constructive feedback** is feedback that helps a person improve. In this course it is used to guide students' work on products and projects. Tips for effective feedback:

| Tip | Meaning |
| --- | --- |
| Specificity | Say exactly what was done well and what needs improvement; vague feedback is less helpful. |
| Balance | Balance positive points and areas for improvement; acknowledge strengths before weaknesses. |
| Focus on the work, not the student | Say "The report lacks sufficient data analysis", not "You didn't analyze the data well". |
| Feedback sandwich | Start with positive feedback, give constructive criticism, end with encouragement or suggestions. |
| Actionable steps | Suggest specific steps the student can take to improve. |
| Encourage self-reflection | Ask students to reflect on their work and what they learned; this builds **metacognition** (thinking about one's own thinking). |
| Timeliness | Give feedback soon after the work is finished, while it is still relevant. |
| Open dialogue | Invite questions so the student understands the feedback and can act on it. |

#### A feedback sandwich

Give feedback on a student's MVP pitch that had a good idea but no market research.

1. Positive : "Your idea of a campus book-exchange app solves a real problem and your prototype screens are clear."
2. Constructive : "The pitch does not show evidence that students want it; a survey of 50 students would support your claims."
3. Encouraging : "Add the survey results and one testimonial, and your pitch will be much stronger."

Effective feedback is a **two-way** communication process that helps students grow their product development skills.

## 8.3.1 Recap of key concepts and skills learned

Section 8.3 concludes the course on product development. The key concepts and skills are:

| Concept | What you learned |
| --- | --- |
| Product development process | The step-by-step process from ideation and prototyping to launching MVPs and iterative development. |
| Prototyping | Why prototypes matter and how to make low-fidelity and high-fidelity prototypes to validate ideas. |
| User testing | Testing with users to refine products, gather feedback and keep a user-centric approach. |
| Iterative development | Continuous improvement where feedback and data drive enhancement over time. |
| Launching MVPs | Strategies for launching MVPs and scaling them on success while staying user-centric. |
| Assessment and evaluation | How to assess progress and evaluate prototypes and MVPs effectively. |

**Types of prototype**

| Low-fidelity prototype | High-fidelity prototype |
| --- | --- |
| Rough sketches, paper models or simple wireframes | Detailed, interactive mock-ups that look like the real product |
| Quick and cheap to make and change | Takes more time and tools (Figma, Adobe XD) |
| Tests the idea and basic flow | Tests look, feel and detailed usability |

Fig 8.16 summarises the MVP idea as **Build-Measure-Learn**: build the MVP, measure how users respond, learn from the data, and repeat.

## 8.3.2 Applying these principles in real-life projects

The principles and skills of product development are transferable to many real-life projects:

- Hands-on experience : apply what you learned in real projects or internships; practice deepens understanding.
- Entrepreneurship : if you want to start your own venture, use product development principles to bring ideas to life.
- Innovation : in a startup or an established company, contribute fresh ideas and improvements to products or services.
- Problem solving : product development skills are problem-solving skills for technology, healthcare, education and other fields.
- Collaboration : work in interdisciplinary teams and use each member's expertise to create successful products.

## 8.3.3 Career paths related to product development

**Career paths (8.3.3)**

| Career | Main role |
| --- | --- |
| Product manager | Oversees a product from concept to launch; makes strategic decisions and works with cross-functional teams. |
| UX/UI designer | Designs user experience and user interface so products are attractive and easy to use. |
| Software developer / engineer | Builds and maintains software, coding the planned features and functions. |
| Entrepreneur | Starts a company and brings innovative ideas to market with product development principles. |
| Business analyst | Analyses market trends, user data and feedback to support data-driven decisions. |
| Project manager | Manages product development projects so they finish on time, within budget and to quality standards. |
| Innovation consultant | Helps organisations find opportunities for innovation and guides them through product development. |
| Marketing manager | Plans and runs marketing strategies based on the product's unique value proposition. |

Product development is a dynamic field. Its principles give a solid foundation for careers in technology, healthcare, entertainment and other industries.

## Case study Case study: developing an MVP for a sustainable packaging solution · Often examined

**Background**: a group of students must develop an MVP for a new business that tackles plastic waste in packaging. They identify a problem, brainstorm solutions, create an MVP and present their business solution. The case study shows the whole unit applied in five steps.

### Step 1: Identifying the problem

- High plastic waste : over 300 million tons of plastic are produced every year, much of it packaging that ends up in landfills and oceans.
- Consumer awareness : consumers want sustainability but struggle to find accessible, affordable eco-friendly packaging.
- Business pressure : companies must meet sustainability goals, but green packaging is expensive or logistically difficult.

**Customer research**: surveys of local businesses, consumers and environmental experts show that consumers prefer sustainable products but will not pay much more, and businesses find the switch too costly.

### Step 2: Creating business solutions

**Brainstorming** gives three ideas: compostable packaging (plant-based materials such as cornstarch or mushrooms), reusable packaging (glass or metal containers that are returned), and eco-friendly shipping materials (biodegradable peanuts, recycled cardboard). The team chooses **compostable plant-based packaging**.

**Feasibility study**: plant-based materials work, but cost, scalability and acceptance are challenges. They plan to reduce these by selling affordable **bulk** packs to small and medium businesses.

**Value proposition**: "Affordable, compostable packaging solutions for small businesses that help reduce environmental impact and meet sustainability goals without breaking the bank."

### Step 3: Building the MVP

- Core features : compostable single-use packaging (cornstarch or sugarcane pulp), custom branding (business logos printed), and a bulk purchase option at a lower price.
- Prototyping : wireframes and mock-ups of the packaging and a basic ordering website.
- MVP development : a low-code platform to set up an online store quickly; a third-party supplier makes a small test batch.
- Iterative feedback : small businesses ask for more sizes and shapes and for stronger material, so the team offers several sizes and improves strength.

### Step 4: Presenting the business solution

**Elevator pitch** (a short pitch that can be given in about 30 seconds): "Our sustainable packaging solution helps small businesses reduce their carbon footprint by offering compostable packaging that's both eco-friendly and cost-effective..."

**Business Model Canvas of the team**

| Business Model Canvas block | Case study entry |
| --- | --- |
| Key partners | Suppliers of plant-based materials, local delivery companies |
| Key activities | Product sourcing, packaging design, marketing, customer support |
| Key resources | Website platform, design tools, supplier relationships |
| Value proposition | Affordable, eco-friendly compostable packaging for small businesses |
| Customer segments | Small and medium businesses in food, beauty and retail |
| Channels | Online store, social media, partnerships with environmental organisations |
| Revenue streams | Direct sales, subscription for regular deliveries |

**Pitch deck** slides: (1) problem, (2) solution (MVP), (3) market opportunity, (4) business model, (5) go-to-market strategy, (6) financials and projections. **Storytelling** links their passion for the environment and for helping small businesses to the global need for sustainability.

### Step 5: Practical experience

Students face real challenges such as manufacturing delays and unexpected costs, learn customer preferences, and see why continuous iteration is needed. **Peer feedback** on their pitch points out risks such as competition from large packaging companies, and they refine the value proposition.

**Assessment of learning**: problem identification, business solution (strength, feasibility, value proposition), MVP development (solves the problem while staying simple and scalable), and presentation (clarity, persuasiveness, completeness of the business model, professionalism).

> **In real life**
> Conclusion of the case: the students learned product development, market research and iterative refinement, and can now identify problems, create solutions, build an MVP and present a business idea effectively.
>

## Formula sheet

**Conversion rate**

$$ Conversionrate = totalusers(visitorsorinstalls) userswhocompletethegoalaction × 100% $$
The goal action may be signing up, buying or subscribing. Install-to-sign-up conversion uses installs as the total.
Unit: percent

**Retention rate**

$$ Retentionrate = usersatthestartoftheperiod usersstillactiveafteraperiod × 100% $$
The period is fixed in advance, for example 30 days after sign-up. High retention shows the MVP is sticky.
Unit: percent

**Feature adoption rate**

$$ Featureadoption = totalactiveusers userswhousedthefeature × 100% $$
Shows whether users actually use a core feature of the MVP.
Unit: percent

## Key terms

- **Entrepreneur** — A person who starts a new business and takes the risk of bringing an idea to market.
- **Lean Start-Up** — Rapidly developing simple prototypes to test key assumptions with real customers, then improving on their feedback.
- **Minimum Viable Product (MVP)** — The simplest version of a product with only the essential features that solve the core problem of the target audience.
- **Build-Measure-Learn** — The Lean Start-Up loop: build an MVP, measure user response, learn from the data, repeat.
- **Prototype** — An early model of a product used to test an idea; low-fidelity (rough) or high-fidelity (close to final).
- **Feature prioritization** — Identifying the core features absolutely necessary to address the primary problem.
- **Feature creep** — Continual addition of unnecessary features that makes a product complex and delays it.
- **Feature bloat** — A product overloaded with features, which hurts simplicity and usability.
- **Agile development** — Building software in short cycles (sprints) and adapting to feedback and changing requirements.
- **Scalability** — The capability of a product's architecture and infrastructure to handle increased demand.
- **User onboarding** — Guidance that helps new users understand how to use the product effectively.
- **Targeted audience** — The specific user segment that best fits the MVP's value proposition, on which first marketing is focused.
- **Soft launch** — A limited launch (one city, group or invitation list) to gather feedback before a broad release.
- **Beta testing** — Giving a pre-release version to a select group to find issues and collect reviews and testimonials.
- **Value proposition** — The benefit a product offers customers and why it is better than alternatives.
- **Analytics tools** — Software such as Google Analytics, Mixpanel or Amplitude that tracks user behaviour and metrics.
- **Engagement metrics** — Measures such as retention rate, session duration and feature usage that show how involved users are.
- **Stickiness** — How often users return to a product; high retention means a sticky product.
- **Pivot** — A change in direction of a product or feature based on feedback and data.
- **Continuous improvement** — Also iterative development: a cyclical approach to refining a product over time using feedback and data.
- **Sprint** — A short development cycle focused on specific improvements, ending in an update or release.
- **Data-driven decision-making** — Supporting decisions with data and evidence rather than assumptions or opinions.
- **Cross-functional collaboration** — Designers, developers, marketers and others working together on a product.
- **Localization** — Adapting a product for different regions or languages.
- **Monetization** — The way a product earns money, such as subscriptions, advertising or in-app purchases.
- **Premature scaling** — Growing a product before data shows it is ready, which strains resources.
- **Market fit** — How well a product matches market demand and offers a unique value or competitive advantage.
- **Feedback sandwich** — Giving positive feedback, then constructive criticism, then encouragement.
- **Elevator pitch** — A short, persuasive summary of a business idea that can be delivered in about 30 seconds.
- **Business Model Canvas** — A one-page plan of a business: key partners, activities, resources, value proposition, customer segments, channels and revenue streams.
- **Pitch deck** — A short slide presentation of a business idea for investors or judges: problem, solution, market, business model, go-to-market, financials.

## Multiple choice questionsp. 214–215

### Q1 · 1 mark

What is the primary goal of developing a Minimum Viable Product (MVP)?

- A. To include as many features as possible
- B. To create the most advanced version of the product
- **C. To address the core problem or need of the target audience with the simplest version** ← correct answer
- D. To achieve the highest possible user engagement immediately

**Why**

An MVP is the most basic version of a product with only the essential features for the core problem, so the idea can be tested with real users quickly and cheaply. Adding many features is the opposite of an MVP.

### Q2 · 1 mark

Which strategy is NOT typically recommended when launching an MVP?

- A. Conducting a soft launch to gather initial feedback
- **B. Expanding the product's features significantly before launch** ← correct answer
- C. Using targeted marketing to reach the most relevant audience
- D. Inviting a select group of users for beta testing

**Why**

Adding many features before launch causes feature creep and delays feedback. Soft launch, targeted audience and beta testing are all launch strategies recommended in 8.1.2.

### Q3 · 1 mark

What role does user feedback play in iterative development?

- A. It is used to maintain the product's original design without changes
- B. It helps in making decisions about scaling the product
- **C. It drives continuous improvement and informs necessary changes** ← correct answer
- D. It is collected but rarely used for making product enhancements

**Why**

Continuous improvement is feedback-driven: feedback shows what to change in each iteration. Option B is partly true but is not its main role in iterative development.

### Q4 · 1 mark

Which of the following is NOT a key aspect of continuous improvement in product development?

- A. Feedback-driven adjustments
- **B. Long-term, static product design** ← correct answer
- C. Iterative cycles or sprints
- D. Data-driven decision-making

**Why**

Continuous improvement means the product keeps changing through feedback, sprints and data. A static design that never changes contradicts it.

### Q5 · 1 mark

What should be considered when scaling an MVP to a broader audience?

- **A. Maintaining the product's simplicity and avoiding feature bloat** ← correct answer
- B. Avoiding any changes to the MVP based on user feedback
- C. Investing heavily in new features without assessing user needs
- D. Ignoring performance optimization and focusing solely on marketing

**Why**

Under feature expansion (8.2.3) new features are added gradually while keeping simplicity and user-centric design and avoiding feature bloat. The other options ignore feedback, user needs or performance.

### Q6 · 1 mark

What is a crucial method for collecting user feedback during the MVP phase?

- A. Ignoring user feedback and focusing on internal opinions
- **B. Implementing feedback mechanisms like in-app surveys and direct contact options** ← correct answer
- C. Conducting feedback sessions only after a year of product launch
- D. Using only external market research without user input

**Why**

Section 8.1.3 recommends in-app surveys, feedback forms and direct contact options so users can easily share their thoughts during the MVP phase.

### Q7 · 1 mark

When assessing prototypes and MVPs, what criterion is used to evaluate how well the product addresses user needs?

- A. The complexity of the product's features
- **B. The alignment with user needs and effectiveness in solving the problem** ← correct answer
- C. The number of features included in the prototype
- D. The frequency of updates and releases

**Why**

The first evaluation criterion in 8.2.4 is alignment with user needs: how well the product addresses the identified problem and whether it solves it.

### Q8 · 1 mark

What is one of the primary benefits of conducting user testing for a prototype or MVP?

- A. It delays the product launch to add more features
- B. It ensures that the product remains static and unchanged
- **C. It helps validate assumptions and gather feedback to refine the product** ← correct answer
- D. It avoids the need for future iterations and improvements

**Why**

Testing the MVP with real users validates the team's assumptions and gives feedback for the next iteration (8.1.1, Testing).

### Q9 · 1 mark

In the context of product development, what is meant by "scalability"?

- A. The ability to add new features without affecting the existing ones
- **B. The capability of the product's infrastructure to handle increased demand** ← correct answer
- C. The process of reducing the product's features to simplify it
- D. The speed at which the product can be developed initially

**Why**

Scalability means the architecture and infrastructure can handle more users and usage as the product grows (8.2.3, 8.2.4).

### Q10 · 1 mark

What is the purpose of a soft launch in the MVP launch strategy?

- A. To make the product available to everyone immediately
- **B. To gather feedback from a smaller user base before a broader release** ← correct answer
- C. To launch the product with all features fully developed
- D. To avoid collecting user feedback altogether

**Why**

A soft launch releases the product to a limited market (for example Airbnb in San Francisco only) to gather feedback and fix problems before a broad release.

### Q11 · 1 mark

Which of the following best illustrates the use of targeted marketing for an MVP?

- A. Launching the product worldwide without prior research
- B. Advertising to all age groups equally
- **C. Focusing on new mothers for a postpartum fitness app** ← correct answer
- D. Offering free subscriptions to random users

**Why**

Targeted marketing focuses on the specific segment that fits the value proposition; the book's example is a postpartum fitness app marketed to new mothers.

### Q12 · 1 mark

What is the role of analytics in MVP development?

- A. To create advertisements for the product
- B. To enhance product design without user input
- **C. To track user behavior and make informed improvements** ← correct answer
- D. To reduce the number of users on the platform

**Why**

Analytics tools such as Google Analytics or Mixpanel track user behaviour and metrics (retention, conversion, feature usage) so decisions are based on data.

## Short questionsp. 215

The book ends the exercise with SRQ 7 on page 215 and prints no extended response questions for this unit, so the important exercise below adds the likely long questions.

### Q1 · 3 marks

What is the primary purpose of a Minimum Viable Product (MVP) in the lean start-up process?

**Solution**

In the Lean Start-Up process an **MVP** is the simplest version of a product that still solves the core problem of its customers. Its primary purpose is to **test the business idea and its key assumptions with real users quickly and at low cost**.

The MVP collects real feedback and data, showing whether people want the product and what to improve, before time and money are spent on a full product. Example: Dropbox made a short demo video as its MVP; thousands joined the waitlist, which proved the demand.

### Q2 · 3 marks

Name two key strategies for launching an MVP effectively.

**Solution**

- Soft launch : release the MVP to a limited area or group first, gather feedback and fix problems before a broad release. Example: Airbnb launched only in San Francisco at first.
- Beta testing : invite a select group of users to test the product, uncover bugs and give reviews and testimonials. Example: Dropbox's private beta with tech-savvy users, rewarded with extra free storage.

Other strategies: targeted audience, marketing and promotion, feedback channels, monitoring and analytics, and customer support.

### Q3 · 3 marks

How does user feedback contribute to the iterative development process?

**Solution**

Iterative development improves a product in repeated short cycles, and **user feedback is the input to each cycle**.

- It reveals bugs, difficulties and missing features that the team did not expect.
- It helps the team prioritise which changes to make in the next sprint.
- It validates or rejects assumptions, so the team can keep, improve or pivot a feature.
- Testing the updated version gives fresh feedback, and the cycle repeats.

So feedback keeps the product aligned with user needs.

### Q4 · 3 marks

What is one important consideration when scaling an MVP to a larger audience?

**Solution**

One important consideration is **scalability planning**: the product's architecture and infrastructure must handle increased demand and usage. The team must be ready to invest in server capacity, security measures and scalability features, and keep optimising performance so the product stays fast and reliable.

Scaling decisions should also be **data-driven**: grow when user data shows real traction, and avoid premature scaling that strains resources. New features should be added gradually to avoid feature bloat.

### Q5 · 3 marks

Describe one method for collecting user feedback during the MVP phase.

**Solution**

**In-app surveys and feedback forms**: a short form inside the product asks users to rate their experience and describe problems or suggestions. Fig 8.10 of the book shows such a form: "How would you rate us?" with 1 to 5 stars and a box to "Tell us more about your experience".

It is easy for users because they respond while using the product, and the team gets a steady flow of ratings and comments that can be analysed for patterns. Other methods are user interviews, focus groups and analytics tools.

### Q6 · 3 marks

Why is simplicity emphasized when developing an MVP?

**Solution**

Simplicity is emphasised because the MVP's job is to test the core idea quickly, not to be a complete product.

- A simple MVP is built faster and cheaper , so feedback arrives early.
- It avoids feature creep , so the team focuses on the core problem.
- Users understand a streamlined product easily, so feedback is about the main value, not confusing extras.
- If the idea fails, less time and money are lost; if it succeeds, features can be added later based on real needs.

### Q7 · 3 marks

How can customer feedback be effectively collected and used during the MVP phase?

**Solution**

##### Collecting

Use in-app surveys, feedback forms and direct contact options; one-on-one user interviews and focus groups for deeper insights; and analytics tools that track behaviour, engagement and conversion rates.

##### Using

Regularly analyse feedback and data for patterns and trends; prioritise the most important changes and implement them in the next iteration; watch engagement metrics such as retention to judge satisfaction; and validate or pivot features based on evidence. Finally, tell users what was improved, which builds trust.

## Important exam questions (not in the exercise)

Likely FBISE short and long questions from this unit that are not in the book exercise, fully answered.

### Q1 · 3 marks

What is the Lean Start-Up approach?

**Solution**

The **Lean Start-Up** is an approach to starting a business in which the entrepreneur rapidly develops simple prototypes, especially a **Minimum Viable Product (MVP)**, to test key assumptions with real customers.

It follows the Build-Measure-Learn loop: build the MVP, measure how customers respond, learn from the data and improve. Because only what customers need is built, the approach saves time and money and keeps the product customer-focused. The Internet makes it easy, since websites let entrepreneurs see customer responses quickly.

### Q2 · 3 marks

Explain the three words of MVP.

**Solution**

- Minimum : the most rudimentary, bare-bones foundation of the solution; only essential features are included.
- Viable : good enough for early adopters to use and get real value from; it must actually solve the problem.
- Product : something tangible that customers can touch, feel and use, not just an idea on paper.

Together: an MVP is the simplest working version of a product that solves the core problem of the target audience.

### Q3 · 3 marks

How did Dropbox test its product idea? What does this example teach?

**Solution**

When Dropbox started, the founders did not build the full product. They made a **short video demo** showing how the app would sync files. Thousands of people joined the waitlist, which proved strong demand. Later they ran a private beta test and rewarded testers with extra free storage.

The lesson: test demand with the simplest possible MVP before investing heavily, and use early feedback to guide development. This keeps the idea customer-focused and cost-effective.

### Q4 · 3 marks

What is feature creep? How can it be avoided in an MVP?

**Solution**

**Feature creep** is the gradual addition of more and more features beyond what is needed. It makes the product complex, delays its launch and raises costs. When a grown product is overloaded with features it is called **feature bloat**.

It is avoided by **feature prioritization** (keep only core features that solve the primary problem), **simplicity** (a lean, streamlined experience), and adding features later only when user feedback and data show they are needed.

### Q5 · 3 marks

What is user onboarding? Why is it important in an MVP?

**Solution**

**User onboarding** is the guidance inside a product that helps new users understand how to use it effectively, for example a welcome tour, tooltips, a short tutorial or sample content.

It is important in an MVP because first-time users decide quickly whether to keep using a product. Good onboarding reduces confusion, increases retention, and makes sure the feedback collected is about the product's real value rather than about users being lost.

### Q6 · 3 marks

Differentiate between soft launch and beta testing.

**Solution**

| Soft launch | Beta testing |
| --- | --- |
| The product is released to a limited market, such as one city or an invitation list | A pre-release version is given to a select group of testers |
| Aim: refine experience, handle logistics and build trust before a broad release | Aim: uncover bugs, get early reviews and testimonials |
| Example: Airbnb only in San Francisco | Example: Dropbox's private beta |

### Q7 · 3 marks

Why is customer support important during an MVP launch? Give an example.

**Solution**

An MVP is new and bugs or limitations are unavoidable. **Responsive customer support** answers users' questions and fixes problems quickly, so users are not lost. A positive support experience leads to **retention** and **referrals** (users recommending the product).

Example: **Zappos**, an online shoe retailer, offers free returns and 24/7 support, which built a loyal customer base. Support channels include live chat, email, an FAQ section, community forums, user guides and video tutorials.

### Q8 · 3 marks

Name any two analytics tools and three metrics used to monitor an MVP.

**Solution**

**Analytics tools**: Google Analytics, Mixpanel, Amplitude. They track how users interact with the MVP.

**Metrics**: (1) **user retention rate**, the share of users still active after a period; (2) **conversion rate**, the share of users who complete a goal such as signing up or buying (for apps, install-to-sign-up conversion); (3) **feature usage / adoption** and **session duration**, which show which features are used and for how long. These metrics measure the MVP's success and guide improvements.

### Q9 · 3 marks

What are engagement metrics? What is meant by the stickiness of an MVP?

**Solution**

**Engagement metrics** measure how actively users use a product, for example retention rate, daily or monthly active users, session duration and feature usage.

**Stickiness** means how strongly a product keeps its users coming back. A sticky MVP has high retention: users return again and again because it is useful to them. High stickiness indicates user satisfaction and a good product-market fit, while low stickiness signals that the product needs improvement.

### Q10 · 3 marks

What is feature validation? What does it mean to pivot?

**Solution**

**Feature validation** is using user data and feedback to confirm whether a feature is really useful and wanted. Validated features are kept and improved; unused or disliked features are changed or removed.

To **pivot** means to change direction, for example changing a feature, target audience or business model, when data shows the original plan is not working. Flexibility to pivot is a hallmark of continuous improvement.

### Q11 · 3 marks

What are iterative cycles or sprints?

**Solution**

In continuous improvement, development happens in **iterative cycles** called **sprints**. Each sprint is short (often 1 to 4 weeks) and focuses on specific improvements or enhancements chosen from feedback.

At the end of each sprint the team releases an update, collects feedback on it, and plans the next sprint. Short cycles give frequent updates, reduce risk, and let the team respond quickly to user needs and market changes.

### Q12 · 3 marks

What is data-driven decision-making? Why is it important in product development?

**Solution**

**Data-driven decision-making** means basing decisions about improvements and scaling on data and evidence (analytics, surveys, test results) rather than on assumptions or opinions.

It is important because it shows what users actually do, not what the team hopes they do. It helps prioritise the changes with most impact, measures whether a change worked, and avoids mistakes such as premature scaling.

### Q13 · 3 marks

Define localization and monetization.

**Solution**

**Localization** is adapting a product for different regions or languages, for example translating an app into Urdu, using local currency and payment methods, to expand the user base globally.

**Monetization** is the way a product earns money. Models include **subscriptions** (regular payment), **advertising** (revenue from ads) and **in-app purchases**. The model should match the user base and product niche.

### Q14 · 3 marks

What is premature scaling? How can it be avoided?

**Solution**

**Premature scaling** is expanding a product (servers, staff, marketing, new markets) before data shows it is ready, for example before users are retained or the product fits the market.

It strains resources, increases costs and can make the business fail. It is avoided by **data-driven scaling**: grow only when metrics such as retention, engagement and conversion show real traction, and scale step by step.

### Q15 · 3 marks

What is the feedback sandwich? Give an example.

**Solution**

The **feedback sandwich** is a way of giving constructive feedback: start with positive feedback, then give constructive criticism, and end with encouraging remarks or suggestions.

Example: "Your app's design is clean and easy to use. However, the sign-up form asks for too much information, so some users may leave. If you reduce it to name and email, more users will sign up." It keeps the person motivated while showing how to improve.

### Q16 · 3 marks

What is an elevator pitch? Write the elevator pitch from the case study.

**Solution**

An **elevator pitch** is a very short, persuasive summary of a business idea that can be delivered in about 30 seconds (the time of an elevator ride). It states the problem, the solution and the benefit.

Case study pitch: "Our sustainable packaging solution helps small businesses reduce their carbon footprint by offering compostable packaging that's both eco-friendly and cost-effective. By switching to our affordable, plant-based packaging, businesses can meet sustainability goals and show consumers they care about the planet."

### Q17 · 3 marks

What is a Business Model Canvas? Name its blocks used in the case study.

**Solution**

A **Business Model Canvas** is a one-page plan that shows how a business creates, delivers and earns value.

Blocks used in the case study: **key partners** (material suppliers, delivery companies), **key activities** (sourcing, design, marketing, support), **key resources** (website, design tools, suppliers), **value proposition** (affordable compostable packaging), **customer segments** (small and medium businesses), **channels** (online store, social media, partnerships) and **revenue streams** (direct sales, subscriptions).

### Q18 · 3 marks

Differentiate between low-fidelity and high-fidelity prototypes.

**Solution**

| Low-fidelity prototype | High-fidelity prototype |
| --- | --- |
| Rough sketch, paper model or simple wireframe | Detailed, interactive mock-up close to the real product |
| Quick and cheap to make and change | Takes more time, skill and tools such as Figma |
| Tests the basic idea and flow | Tests look, feel and detailed usability |
| Used early in development | Used later, before building the MVP |

### Q19 · 3 marks

What is cross-functional collaboration? Why is it needed when using feedback?

**Solution**

**Cross-functional collaboration** is teamwork among people from different disciplines, such as designers, developers, marketers and support staff, on the same product.

It is needed because feedback affects many parts of a product: a complaint about slow checkout may need a new design, new code and a new message to users. Each team contributes its expertise, so the feedback is implemented effectively and quickly.

### Q20 · 3 marks

Name any four career paths related to product development and state their role.

**Solution**

- Product manager : oversees a product from concept to launch and makes strategic decisions with cross-functional teams.
- UX/UI designer : designs user experience and interface so products are attractive and easy to use.
- Software developer/engineer : codes and maintains the product's features.
- Business analyst : analyses market trends, user data and feedback for data-driven decisions.

Others: entrepreneur, project manager, innovation consultant, marketing manager.

### Q1 · 5 marks

Explain any five strategies for launching an MVP, with an example of each.

**Solution**

Launching an MVP means planning how to introduce the product to the market and acquire users while reducing risk.

#### 1. Targeted audience

Identify the specific segment that best fits the MVP's value proposition and focus first marketing on it. Example: a postpartum fitness app is marketed only to new mothers through Instagram and parenting blogs.

#### 2. Soft launch

Release the product to a limited market first to gather feedback and fix issues. Example: Airbnb started only in San Francisco before expanding.

#### 3. Beta testing

Invite a select group to test the product to find bugs and get reviews and testimonials. Example: Dropbox's private beta with tech-savvy users, rewarded with extra storage.

#### 4. Marketing and promotion

Create awareness and drive user acquisition through digital marketing, social media and content marketing. Example: Slack's content marketing, targeted ads on TechCrunch and a freemium model.

#### 5. Monitoring and analytics

Track user behaviour and key metrics to make informed decisions. Example: Spotify tracks songs played, skips and playlists to personalise recommendations; an MVP can use Google Analytics or Mixpanel to measure retention and conversion.

Other strategies are **feedback channels** (Tesla's built-in feedback system) and **customer support** (Zappos' 24/7 support and free returns). Together they reduce risk, build a loyal user base and prepare the MVP to scale.

### Q2 · 5 marks

What is continuous improvement? Explain its key aspects.

**Solution**

#### Definition

**Continuous improvement**, also called **iterative development**, is a fundamental principle of product development. It is a cyclical approach to refining and enhancing a product or service over time, never stopping the search for ways to make it better, more efficient and more aligned with user needs and market trends.

#### Key aspects

1. Feedback-driven : relies on feedback from users, stakeholders and data analysis; the team actively seeks and listens to input.
2. Iterative cycles : work is done in short cycles or sprints, each focused on specific improvements, giving frequent updates or releases.
3. Flexibility : teams are adaptable and open to change; they can pivot or adjust course based on new information.
4. Prioritization : not all improvements are equal; effort goes to changes with the biggest impact on satisfaction, usability or business goals.
5. Data-driven decision-making : decisions are supported by data and evidence, not assumptions or opinions.

#### Example

A ride-hailing MVP learns from ratings that pickup times are unclear. In the next sprint the team adds live driver tracking, measures ratings again, and moves to the next highest-priority issue. This loop continues throughout the product's life.

### Q3 · 5 marks

How should a successful MVP be scaled and expanded? Explain.

**Solution**

When an MVP gains traction, the next step is to scale (serve more users) and expand (features and markets). Nine points guide this (Fig 8.13):

1. Scalability planning : make the architecture and infrastructure handle more demand; invest in servers, security and scalability features.
2. Feature expansion : add features gradually based on needs, feedback and trends, avoiding feature bloat.
3. User acquisition : marketing, partnerships and referral programmes; watch acquisition costs and retention of new users.
4. Localization : adapt to other regions and languages.
5. Monetization : choose subscriptions, advertising or in-app purchases to suit the users and niche.
6. Performance optimization : keep the product fast, reliable and user-friendly as it grows.
7. User support : scale customer support for more inquiries.
8. Market expansion : move into related markets or niches with similar needs.
9. Data-driven scaling : scale on the basis of data and behaviour; avoid premature scaling.

Scaling in this careful, data-driven way lets the product reach a broader audience and long-term success without wasting resources.

### Q4 · 5 marks

Describe the criteria used to evaluate prototypes and MVPs.

**Solution**

Prototypes and MVPs are evaluated against criteria that match the goals of the project:

1. Alignment with user needs : how well it addresses the target audience's problem and whether it solves it.
2. Usability : ease of the user interface, navigation and overall interaction flow.
3. Functionality : whether core features work as intended, without technical issues or bugs.
4. Scalability : whether the architecture and infrastructure can handle growth.
5. Market fit : whether it matches market demand and trends and offers a unique value proposition or competitive advantage.
6. Feedback incorporation : whether user feedback has visibly been used to improve it.
7. Iterative development : whether it has gone through several iterations that improved features and experience.
8. Performance metrics : user engagement, conversion rates and satisfaction scores that measure success.

#### Example

The sustainable packaging MVP of the case study meets user needs (affordable compostable packs), incorporated feedback (more sizes, stronger material), is scalable through bulk orders, and would be judged on metrics such as repeat orders from small businesses.

### Q5 · 5 marks

How can user feedback be used to refine and enhance a product? Explain the steps.

**Solution**

Feedback plays a central role in iterative development. It is used effectively in these ways (8.2.2):

1. Gathering feedback through in-app forms, surveys, customer support interactions and user testing sessions.
2. Data analysis of behaviour and engagement to find patterns, trends and points where users have difficulty or drop off.
3. Prioritization of ideas by impact and fit with product goals; some ideas are deferred to later iterations.
4. Clear objectives for each iteration, stating what will change and how success will be measured.
5. Cross-functional collaboration among designers, developers and marketers to implement changes.
6. User testing of the improvements with real users to validate them and gather fresh feedback.
7. Communication of progress and outcomes to stakeholders to keep alignment and support.

#### Example

In the case study, small businesses said they needed more packaging sizes and stronger material. The team prioritised these requests, set the objective of offering three sizes, worked with the supplier to improve strength, tested samples with local shops, and informed customers of the update.

### Q6 · 5 marks

Describe the steps followed by the students in the case study of developing an MVP for a sustainable packaging solution.

**Solution**

#### Step 1: Identifying the problem

Research showed high plastic waste (over 300 million tons a year), consumers lacking affordable eco-friendly options, and business pressure to go green at high cost. Surveys confirmed consumers want sustainability but will not pay a premium.

#### Step 2: Creating business solutions

Brainstorming gave compostable, reusable and eco-friendly shipping options; they chose compostable plant-based packaging. A feasibility study found cost and scalability challenges, solved by bulk sales to small businesses. Value proposition: affordable, compostable packaging for small businesses.

#### Step 3: Building the MVP

Core features: compostable packaging, custom branding, bulk purchase. They made wireframes and mock-ups, built an online store on a low-code platform, had a supplier make a small batch, and iterated on feedback (more sizes, stronger material).

#### Step 4: Presenting the business solution

They wrote an elevator pitch, a Business Model Canvas (partners, activities, resources, value proposition, customer segments, channels, revenue streams), a pitch deck (problem, solution, market, business model, go-to-market, financials) and used storytelling.

#### Step 5: Practical experience

Real testing brought delays and unexpected costs; peer feedback highlighted competition from large companies, so they refined their proposition. They were assessed on problem identification, business solution, MVP development and presentation.

## FBISE 2026 questions

Questions from the FBISE HSSC-II 2026 (1st Annual) papers that belong to this unit, answered the way an examiner expects.

### Q1 · 2026 Annual I, Set B, MCQ 1 · 1 mark

Which step in MVP development ensures future growth?

- A. Simplicity
- B. Testing
- C. Rapid Development
- **D. Scalability** ← correct answer

**Why**

Scalability means designing the MVP so its architecture and technology choices support future enhancements and growth. Simplicity keeps it lean, testing validates assumptions and rapid development builds it quickly.

### Q3 OR · 2026 Annual I, Set B, Q.3 OR · 2+3 = 5 marks

Discuss the primary purpose of a Minimum Viable Product (MVP). How rapid development and testing contribute to the success of the product? Explain.

**Solution**

##### Primary purpose of an MVP (2 marks)

A **Minimum Viable Product (MVP)** is the simplest version of a product that includes only the essential features needed to solve the core problem of the target audience. In the Lean Start-Up approach its primary purpose is to **test the business idea and its key assumptions with real users quickly and at low cost**, collect feedback and data, and learn what to build next before investing in a full product. Example: Dropbox's demo video attracted thousands of sign-ups and proved demand.

##### Rapid development (1.5 marks)

The MVP is built quickly with **agile** methods in short sprints (often with low-code tools). This brings the product to users early, so feedback arrives sooner and less money is spent before the idea is validated. Agile work is flexible, so the team can respond to changing requirements and feedback, and a competitor has less time to enter the market first.

##### Testing (1.5 marks)

The MVP is **continuously tested with real users** (beta tests, user testing sessions, in-app surveys). Testing validates or rejects assumptions, uncovers bugs and usability problems, and shows which features users value. The team iterates on these insights, so each version fits user needs better, which increases retention and the chance of success.

Together, rapid development and testing form the Build-Measure-Learn loop: build fast, measure with users, learn and improve.

### Q13 · 2026 Annual I, Set D, MCQ 13 · 1 mark

Which step in the MVP development process focuses on avoiding feature creep and keeping the product lean?

- A. Testing
- B. Scalability
- C. User Onboarding
- **D. Simplicity** ← correct answer

**Why**

Under Simplicity the book says: keep the MVP as simple and lean as possible, avoid feature creep and deliver a streamlined user experience.

### Q6 OR · 2026 Annual I, Set D, Q.6 OR · 2+3 = 5 marks

Discuss the primary purpose of a Minimum Viable Product (MVP). How feature prioritization and scalability contribute to the success of the product? Explain.

**Solution**

##### Primary purpose of an MVP (2 marks)

A **Minimum Viable Product (MVP)** is the most basic version of a product with only the essential features that address the core problem or need of the target audience. Its primary purpose is to **validate the business idea with real users at the lowest cost and time**: early users try it, the team collects feedback and data, and then improves the product step by step. This keeps development customer-focused and reduces the risk of building something nobody wants.

##### Feature prioritization (1.5 marks)

Feature prioritization means identifying the core features absolutely necessary to solve the primary problem and give value to early users, and leaving others for later. It contributes to success because the MVP is launched faster and cheaper, users see the main value clearly, feature creep is avoided, and feedback focuses on what matters. Example: a tuition app launches with only tutor search and booking, leaving chat for later.

##### Scalability (1.5 marks)

Scalability means designing the MVP's architecture and technology so it can handle increased demand and future enhancements. It contributes to success because when the MVP gains traction the product can grow (more users, new features, new markets) without crashing or needing a complete rebuild. For example, using cloud servers and a scalable database lets the app serve thousands of users after a successful launch.

## Exam focus

1. Define MVP and discuss its primary purpose in the Lean Start-Up (long) Asked in both 2026 sets (Set B Q.3 OR, Set D Q.6 OR) and book SRQ 1. Go to answer
2. Six key points in developing an MVP (feature prioritization, simplicity, rapid development, testing, scalability, onboarding) (long) Both 2026 MCQs and both 2026 long questions came from this list. Go to answer
3. Feature prioritization and scalability in MVP success (long) 2026 Set D Q.6 OR (2+3). Go to answer
4. Launch strategies: targeted audience, soft launch, beta testing, marketing, feedback channels, analytics, customer support (long) Most detailed topic of the unit; four book exercise MCQs and SRQ 2 test it. Go to answer
5. Collecting user feedback and data during the MVP phase (short) Book SRQ 5 and 7 and MCQ 6. Go to answer
6. Continuous improvement (iterative development) and its key aspects (long) Book exercise MCQs 3 and 4 and SRQ 3 test it. Go to answer
7. Scaling and expanding a successful MVP (long) Book exercise MCQs 5 and 9 and SRQ 4. Go to answer
8. Evaluation criteria for prototypes and MVPs (long) Book exercise MCQ 7; a natural long question. Go to answer
9. Soft launch versus beta testing (short) Commonly confused pair; book exercise MCQ 10. Go to answer
10. Case study: MVP for sustainable packaging, elevator pitch and Business Model Canvas (long) Shows the whole unit applied; good source of application questions. Go to answer

