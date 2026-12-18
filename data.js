// CMSC 124 LE2 reviewer questions.
// In every question c[0] is the correct choice; choices are shuffled on screen every time.
// REPORTS: from "PL Report Quiz Questions.pdf". a = answer as written in the PDF.
// SLIDES:  from "Evaluating Programming Languages.pdf". s = slide number (figs/L5-NN.jpg).

window.REPORTS = [
{ lang: "Go", by: "Rites, Mark Gabrielle A.", qs: [
  { q: "Who are the 3 inventors of Go?", c: ["Robert Griesemer, Ken Thompson, Rob Pike", "Dennis Ritchie, Brian Kernighan, Ken Thompson", "Guido van Rossum, James Gosling, Brendan Eich", "Rob Pike, Anders Hejlsberg, Chris Lattner"], a: "Robert Griesemer, Ken Thompson, Rob Pike" },
  { q: "What operator lets Go infer a variable's type, so you don't have to declare it explicitly?", c: ["Short assignment operator (:=)", "Assignment operator (=)", "Arrow operator (<-)", "Type operator (::)"], a: "Short assignment operator (:=)" },
  { q: "When are Go routines (goroutines) and channels used?", c: ["Concurrency", "Memory management", "Error handling", "Generic programming"], a: "Concurrency" },
  { q: "Where was Go developed? (the company that developed it)", c: ["Google", "Microsoft", "Apple", "Mozilla"], a: "Google" },
  { q: "Why did the TypeScript team port their compiler to Go?", c: ["Performance and scalability", "Better browser compatibility", "To support object-oriented classes", "Simpler syntax for beginners"], a: "Performance and scalability" }
]},
{ lang: "Visual Basic", by: "Punzal, Myles Dominique B.", qs: [
  { q: "What was the codename of Alan Cooper's original drag-and-drop visual shell prototype (initially called Tripod)?", c: ["Ruby", "Thunder", "Cobalt", "Delphi"], a: "Ruby" },
  { q: "In Visual Basic, which one returns a value: Function or Sub?", c: ["Function", "Sub", "Module", "Event"], a: "Function" },
  { q: "Since VB is case-insensitive, what does the editor do when you type keywords like if, then or end sub in all lowercase?", c: ["Title-cases them (capitalizes the first letter)", "Converts them to ALL CAPS", "Flags them as syntax errors", "Leaves them unchanged"], a: "Title-case / Capitalizes the first letter" },
  { q: "Which dialect of the language still lives inside Microsoft Office today to power Excel spreadsheet macros?", c: ["VBA (Visual Basic for Applications)", "VBScript", "Visual Basic .NET", "QuickBASIC"], a: "VBA (Visual Basic for Applications)" },
  { q: "Which language previously required hundreds of lines of code just to create a simple Windows window with one button, before Visual Basic pioneered RAD in 1991?", c: ["C", "COBOL", "Pascal", "FORTRAN"], a: "C" }
]},
{ lang: "Scala", by: "Cabugao, John Steven E.", qs: [
  { q: "What is Scala based on?", c: ["Java", "Python", "C++", "Haskell"], a: "Java" },
  { q: "When was Scala officially released on the JVM?", c: ["2004", "2001", "2008", "2011"], a: "2004" },
  { q: "What Scala keyword is used for a value that cannot be reassigned (immutable)?", c: ["val", "var", "let", "const"], a: "val" },
  { q: "What Scala feature is the counterpart of Java's interfaces?", c: ["Trait", "Case class", "Companion object", "Implicit"], a: "Trait" },
  { q: "What is the counterpart of Null in Scala?", c: ["Option", "Unit", "Void", "Any"], a: "Option" }
]},
{ lang: "GDScript", by: "Corpuz, Jean Joseph G.", qs: [
  { q: "What is GDScript based on?", c: ["Python", "Lua", "C#", "JavaScript"], a: "Python" },
  { q: "When was GDScript published?", c: ["2014", "2007", "2010", "2018"], a: "2014" },
  { q: "Where is GDScript primarily used?", c: ["Game development", "Web development", "Data science", "Embedded systems"], a: "Game Dev" },
  { q: "Who developed GDScript alongside Juan Linietzky?", c: ["Ariel Manzur", "Mark Overmars", "Jens Mönig", "Lars Bak"], a: "Ariel Manzur" },
  { q: "Why is GDScript a limited language?", c: ["It's only used in the Godot Engine", "It has no loops", "It cannot be compiled or run", "It only runs on Linux"], a: "It's only used in the Godot Engine" }
]},
{ lang: "Haskell", by: "Cuadra, Kevin Paolo V.", qs: [
  { q: "Where did Haskell's name come from?", c: ["Haskell Curry, a logician", "Haskell, Texas, where it was designed", "An acronym for its type system", "The first student who used it"], a: "Haskell Curry" },
  { q: "When was Haskell first developed?", c: ["1987", "1972", "1995", "2001"], a: "1987" },
  { q: "Iterative functions (in high-level programming) in Haskell boil down to?", c: ["Recursion", "For loops", "Goto jumps", "While loops"], a: "Recursion" },
  { q: "What does Haskell do to functions that do not have a data type specified?", c: ["Type inference", "Defaults them to Integer", "Throws a compile error", "Checks them only at run time"], a: "Type Inference" },
  { q: "In evaluating Haskell, it is graded as high in every category except what?", c: ["Simplicity", "Reliability", "Type checking", "Abstraction"], a: "Simplicity" }
]},
{ lang: "Snap!", by: "Ugay, John Edward N.", qs: [
  { q: "Who are the developers of Snap!?", c: ["Jens Mönig and Brian Harvey", "Mitchel Resnick and John Maloney", "Seymour Papert and Cynthia Solomon", "Juan Linietzky and Ariel Manzur"], a: "Jens Mönig or Brian Harvey" },
  { q: "How many block categories are there in Snap!?", c: ["8", "6", "10", "12"], a: "8" },
  { q: "What was the first block-based programming language?", c: ["Logo Blocks", "Scratch", "Alice", "Blockly"], a: "Logo Blocks" },
  { q: "When was Snap! released?", c: ["2011", "2005", "2009", "2014"], a: "2011" },
  { q: "Which programming language was Snap! based on?", c: ["Scratch", "Alice", "Python", "Smalltalk"], a: "Scratch" }
]},
{ lang: "Adenine", by: "Mirasol, Grace Angela Marie P.", qs: [
  { q: "Who are the four MIT researchers who introduced Adenine?", c: ["Dennis Quan, David Huynh, Vineet Sinha, David Karger", "Jeff Bezanson, Stefan Karpinski, Viral Shah, Alan Edelman", "Roberto Ierusalimschy, Luiz de Figueiredo, Waldemar Celes, Ariel Manzur", "Robert Griesemer, Ken Thompson, Rob Pike, Chris Lattner"], a: "Dennis Quan, David Huynh, Vineet Sinha, and David Karger" },
  { q: "What is the open-source MIT \"Semantic Desktop\" personal information manager that Adenine was built to power?", c: ["Haystack", "Needle", "Chandler", "Lotus Notes"], a: "Haystack" },
  { q: "From which two mainstream languages did Adenine derive its indentation-based blocks and parenthesized prefix expressions?", c: ["Python and Lisp", "Java and C", "Ruby and Perl", "Haskell and ML"], a: "Python and Lisp" },
  { q: "When was Adenine created?", c: ["2002", "1998", "2006", "2010"], a: "2002" },
  { q: "Why did MIT researchers create Adenine instead of relying solely on Java for Haystack?", c: ["To cut down code for graph triples and avoid bulky class libraries and boilerplate", "To run faster than C on graph data", "To replace HTML for building web pages", "Because Java could not run on Linux"], a: "To cut down code for graph triples / Avoid bulky class libraries / Avoid repetitive boilerplate" }
]},
{ lang: "GML", by: "Sabado, Carla Patricia M.", qs: [
  { q: "What was the original name of GameMaker?", c: ["Animo", "Tripod", "GameForge", "Ruby"], a: "Animo" },
  { q: "Who originally created GameMaker?", c: ["Mark Overmars", "Juan Linietzky", "Alan Cooper", "Yukihiro Matsumoto"], a: "Mark Overmars" },
  { q: "What do these lines of code do?", code: "if (keyboard_check(vk_right) || keyboard_check(ord(\"D\"))) x += player_speed;\nif (keyboard_check(vk_left)  || keyboard_check(ord(\"A\"))) x -= player_speed;\nif (keyboard_check(vk_up)    || keyboard_check(ord(\"W\"))) y -= player_speed;\nif (keyboard_check(vk_down)  || keyboard_check(ord(\"S\"))) y += player_speed;", c: ["Object movement with the arrow keys / WASD", "Makes the object jump when a key is pressed", "Shoots projectiles in four directions", "Rotates the sprite toward the mouse"], a: "Object/Arrow/WASD Movement OR just Movement" },
  { q: "What programming language were the first versions of GameMaker/Animo developed in?", c: ["Delphi", "C++", "Java", "Visual Basic"], a: "Delphi" },
  { q: "What GML function allows the sprite to appear on screen?", c: ["draw_self()", "show_sprite()", "render()", "instance_create()"], a: "draw_self()" }
]},
{ lang: "Lua", by: "Tesorero, Daniel Aldrin T.", qs: [
  { q: "Who created Lua?", c: ["Roberto Ierusalimschy, Luiz Henrique de Figueiredo, Waldemar Celes", "Juan Linietzky and Ariel Manzur", "Yukihiro Matsumoto", "Lars Bak and Kasper Lund"], a: "Roberto Ierusalimschy, Luiz Henrique de Figueiredo, or Waldemar Celes" },
  { q: "What is Lua's only built-in data structure?", c: ["Table", "Array", "Tuple", "Linked list"], a: "Table" },
  { q: "When was Lua created?", c: ["1993", "1987", "2002", "2011"], a: "1993" },
  { q: "Where was Lua created?", c: ["Brazil", "Argentina", "Portugal", "Japan"], a: "Brazil" },
  { q: "Why was Lua created?", c: ["To replace two in-house languages (SOL and DEL)", "To script the Godot game engine", "To replace JavaScript in browsers", "To teach programming to children"], a: "To replace two in-house languages (SOL & DEL)" }
]},
{ lang: "Kotlin", by: "Macatangay, Alyanna Mikaye B.", qs: [
  { q: "Who served as Lead Designer when JetBrains initiated Kotlin in 2010?", c: ["Andrey Breslav", "Chris Lattner", "Lars Bak", "Graydon Hoare"], a: "Andrey Breslav" },
  { q: "When did Google officially declare Kotlin its preferred language for Android app development?", c: ["2019", "2014", "2017", "2021"], a: "2019" },
  { q: "What Kotlin class keyword automatically generates getters, toString(), equals(), hashCode() and .copy() to eliminate boilerplate?", c: ["data", "record", "sealed", "object"], a: "data" },
  { q: "What keyword replaces Java's switch statement in Kotlin, checking ranges without break statements?", c: ["when", "match", "case", "select"], a: "when" },
  { q: "Why did Kotlin score only 1 point in Simplicity despite eliminating Java boilerplate?", c: ["Feature multiplicity and operator overloading", "It has no type inference", "It has too few basic constructs", "It lacks exception handling"], a: "Feature multiplicity and operator overloading" }
]},
{ lang: "Bash", by: "de Leon, Chris Euan L.", qs: [
  { q: "Bash is a superset of which earlier Unix shell?", c: ["Bourne Shell", "C Shell", "Korn Shell", "Z Shell"], a: "Bourne Shell" },
  { q: "Which project prompted Brian Fox to develop Bash as a free and open-source alternative to the Bourne Shell?", c: ["GNU Project", "Linux kernel project", "BSD project", "Apache project"], a: "GNU Project" },
  { q: "What do we call the line (#!) on the very first line of a script that tells the kernel which shell interpreter to use?", c: ["Shebang", "Pipeline", "Heredoc", "Prompt string"], a: "Shebang" },
  { q: "What is the process where the output of one command becomes the input of another command in shell languages?", c: ["Pipelining", "Redirection", "Globbing", "Forking"], a: "Pipelining" },
  { q: "Which symbol is used before a variable name to access its value in Bash?", c: ["$", "@", "%", "&"], a: "$" }
]},
{ lang: "Ruby", by: "Gravador, Luke Andre S.", qs: [
  { q: "Who created Ruby?", c: ["Yukihiro \"Matz\" Matsumoto", "José Valim", "Guido van Rossum", "Larry Wall"], a: "Yukihiro \"Matz\" Matsumoto" },
  { q: "When does Ruby release its major/minor releases?", c: ["December 25", "January 1", "April 1", "October 31"], a: "December 25" },
  { q: "Where did Ruby mainly get its influences from?", c: ["Perl, Smalltalk, Lisp", "C, Java, Pascal", "Erlang, Haskell, ML", "Python, Lua, COBOL"], a: "Perl, Smalltalk, Lisp" },
  { q: "Which two values are the only falsy values in Ruby?", c: ["false and nil", "false and 0", "nil and 0", "0 and \"\" (empty string)"], a: "false and nil" },
  { q: "Why does Ruby have strong Uniformity?", c: ["Because everything is an object", "Because it has no operators", "Because it is statically typed", "Because it uses indentation for blocks"], a: "Because everything is an object" }
]},
{ lang: "Dart", by: "Legarda, Miguel Angelo R.", qs: [
  { q: "Who are the two lead designers of Dart?", c: ["Lars Bak and Kasper Lund", "Andrey Breslav and Dmitry Jemerov", "Rob Pike and Ken Thompson", "Jens Mönig and Brian Harvey"], a: "Lars Bak and Kasper Lund" },
  { q: "What Dart feature lets classes reuse methods across multiple class hierarchies without requiring inheritance?", c: ["Mixins", "Interfaces", "Generics", "Closures"], a: "Mixins" },
  { q: "What UI framework is commonly used with Dart to build multi-platform applications?", c: ["Flutter", "React Native", "SwiftUI", "Jetpack Compose"], a: "Flutter" },
  { q: "When was Dart officially released?", c: ["2013", "2009", "2011", "2016"], a: "2013" },
  { q: "Why was Dart created?", c: ["To replace JavaScript", "To replace Java on Android", "To replace C++ in game engines", "To replace Python for data science"], a: "To replace JavaScript" }
]},
{ lang: "Elixir", by: "Padilla, Gabriel", qs: [
  { q: "Elixir code compiles to the same bytecode as Erlang and runs on which virtual machine?", c: ["The BEAM (Erlang's VM)", "The JVM", "The CLR", "V8"], a: "The BEAM, Erlang's virtual machine" },
  { q: "What does |> represent in Elixir?", c: ["The pipe operator: passes the result on the left into the first argument of the next function", "The match operator: binds a value to a pattern", "The concatenation operator for lists", "An anonymous function arrow"], a: "The pipe operator. It passes the result on the left into the first argument of the next function." },
  { q: "What is an atom in Elixir?", c: ["A constant whose name is its own value, written with a colon, like :ok", "A lightweight process", "A mutable variable shared between processes", "A single-character string"], a: "A constant whose name is its own value, written with a colon, like :ok." },
  { q: "What major web framework was José Valim working on before creating Elixir?", c: ["Ruby on Rails", "Phoenix", "Django", "Laravel"], a: "Ruby on Rails" },
  { q: "Which programming languages did José Valim take inspiration from for Elixir?", c: ["Ruby and Erlang", "Python and Haskell", "Java and Scala", "Lisp and Prolog"], a: "Ruby and Erlang" }
]},
{ lang: "Julia", by: "Alejandro, Seth Nathan T.", qs: [
  { q: "Who are the four creators who began developing Julia at MIT?", c: ["Jeff Bezanson, Stefan Karpinski, Viral B. Shah, Alan Edelman", "Dennis Quan, David Huynh, Vineet Sinha, David Karger", "Robert Griesemer, Ken Thompson, Rob Pike, Russ Cox", "Roberto Ierusalimschy, Waldemar Celes, Lars Bak, Kasper Lund"], a: "Jeff Bezanson, Stefan Karpinski, Viral B. Shah, and Alan Edelman" },
  { q: "What core dispatch mechanism does Julia use to select methods based on the types of ALL arguments, not just a single receiver object like in Python?", c: ["Multiple dispatch", "Single dispatch", "Static dispatch", "Dynamic binding"], a: "Multiple Dispatch" },
  { q: "When was Julia publicly launched (month and year)?", c: ["February 2012", "June 2010", "October 2012", "February 2014"], a: "February 2012" },
  { q: "Where does Julia's array indexing begin?", c: ["1", "0", "-1", "2"], a: "1" },
  { q: "Why was Julia created? (what problem in scientific computing it solves)", c: ["The two-language problem", "The diamond problem", "The halting problem", "The dangling-else problem"], a: "Two language problem" }
]},
{ lang: "Swift", by: "Castro, Maxynne N.", qs: [
  { q: "Who created Swift?", c: ["Chris Lattner", "Andrey Breslav", "Lars Bak", "Graydon Hoare"], a: "Chris Lattner" },
  { q: "When did Swift development start (year)?", c: ["2010", "2006", "2008", "2014"], a: "2010" },
  { q: "Where is Swift used? (use cases)", c: ["iOS applications, server applications, smart home devices", "Only Excel spreadsheet macros", "Only Godot game scripts", "Only Unix shell scripts"], a: "iOS applications, server applications, smart home devices" },
  { q: "What is the unique paradigm that Swift supports?", c: ["Protocol-Oriented Programming", "Aspect-Oriented Programming", "Logic Programming", "Stack-Based Programming"], a: "Protocol-Oriented Programming" },
  { q: "Why was Swift created?", c: ["As a modern, safe alternative to Objective-C (\"Objective-C without the baggage of C\")", "To replace Java on Android", "To replace JavaScript in browsers", "To replace Python for data science"], a: "To serve as an alternative to Objective-C (\"Objective-C without the baggage of C\"); to make programming easier, faster, modern and safe" }
]},
{ lang: "Rust", by: "Saturay, Francis Adriane T.", qs: [
  { q: "Who created the Rust programming language?", c: ["Graydon Hoare", "Chris Lattner", "Rob Pike", "Andrey Breslav"], a: "Graydon Hoare" },
  { q: "In what year did Graydon Hoare start developing Rust as a personal project?", c: ["2006", "2002", "2010", "2015"], a: "2006" },
  { q: "Where did the name \"Rust\" come from, and what characteristic did its creator want to associate with it?", c: ["Rust fungi; resilience", "Oxidized metal; strength", "A Mozilla codename; speed", "\"Ruby + Trust\"; safety"], a: "Rust Fungi; Resilience" },
  { q: "In Rust, the last expression without a semicolon is automatically _____.", c: ["returned", "discarded", "printed", "rejected by the compiler"], a: "returned" },
  { q: "Variables in Rust are immutable by default. What keyword must be added to allow a variable's value to change?", c: ["mut", "var", "let", "mutable"], a: "mut" }
]}
];

window.SLIDES = [
  { s: 2, q: "Is there a standard set of criteria for a great programming language?", c: ["No, the set is a suggested list rather than a hardlined one", "Yes, defined by ISO", "Yes, defined by Sebesta alone", "Only for compiled languages"], x: "There is no standard set of criteria. The list is suggested, not hardlined." },
  { s: 2, q: "Whose lists is the set of evaluation criteria taken from?", c: ["R.A. Finkel and R.W. Sebesta", "Dijkstra and Hoare", "Backus and Naur", "Stroustrup and Wirth"], x: "The set is taken from R.A. Finkel's and R.W. Sebesta's lists." },
  { s: 3, q: "In the criteria table, which characteristic affects ONLY reliability?", c: ["Type checking", "Simplicity", "Expressivity", "Syntax design"], x: "Type checking, exception handling and restricted aliasing have a dot only under reliability." },
  { s: 3, q: "Support for abstraction and expressivity affect which criteria?", c: ["Writability and reliability", "Readability only", "Readability and writability only", "Reliability only"], x: "They have dots under writability and reliability, but not readability." },
  { s: 3, q: "Which characteristics affect all three criteria (readability, writability, reliability)?", c: ["Simplicity, orthogonality, data types, syntax design", "Type checking and exception handling", "Support for abstraction and expressivity", "Restricted aliasing only"], x: "The first four rows have dots in every column." },
  { s: 3, q: "Restricted aliasing affects which criterion?", c: ["Reliability only", "Readability only", "Writability and reliability", "All three criteria"], x: "Restricted aliasing is one of the last three rows: reliability only." },
  { s: 4, q: "In the addenda, efficiency is placed under…", c: ["reliability", "readability", "writability", "readability and writability"], x: "Addenda: uniformity under writability and readability; efficiency under reliability." },
  { s: 4, q: "In the addenda, uniformity is placed under…", c: ["writability and readability", "reliability only", "efficiency", "readability only"], x: "Addenda: uniformity under writability and readability; efficiency under reliability." },
  { s: 5, q: "Which is NOT listed as a factor affecting simplicity?", c: ["Exception handling", "Number of basic constructs", "Feature multiplicity", "Operator overloading"], x: "Factors: number of basic constructs, feature multiplicity, operator overloading." },
  { s: 5, q: "Simplicity means there should be…", c: ["as few basic concepts as possible", "as many features as possible", "only one way to write every program", "no operators at all"], x: "Simplicity: there should be as few basic concepts as possible." },
  { s: 5, q: "Having many different ways to do the same thing is the simplicity factor called…", c: ["Feature multiplicity", "Operator overloading", "Orthogonality", "Aliasing"], x: "Feature multiplicity is one of the three factors affecting simplicity." },
  { s: 6, q: "\"The basic concepts should be applied consistently and universally\" defines…", c: ["Uniformity", "Orthogonality", "Expressivity", "Abstraction"], x: "That is the definition of uniformity." },
  { s: 6, q: "Which language is the (counter)example for uniformity?", c: ["Pascal", "Java", "LISP", "C#"], x: "Pascal: constants can't use expressions, and its loop bodies are inconsistent." },
  { s: 6, q: "In Pascal, constants cannot be declared with values given by…", c: ["expressions", "integers", "characters", "literals"], x: "…even though expressions are accepted in all other contexts where a value is needed." },
  { s: 6, q: "In Pascal, some for loops take a single statement as a body, but which loop can take any number of statements?", c: ["repeat loops", "while loops", "case statements", "goto blocks"], x: "Some for loops take a single statement as body, but repeat loops can take any number of statements." },
  { s: 7, q: "\"Independent functions should be controlled by independent mechanisms\" defines…", c: ["Orthogonality", "Uniformity", "Simplicity", "Modularity"], x: "That is the definition of orthogonality." },
  { s: 7, q: "\"A relatively small set of primitive constructs can be combined to build the control and data structures\" describes…", c: ["Orthogonality", "Expressivity", "Restricted aliasing", "Syntax design"], x: "This is the second meaning of orthogonality on the slide." },
  { s: 7, q: "The more orthogonal the design of a language, the…", c: ["fewer exceptions the language rules require", "more exceptions the language rules require", "slower it executes", "harder it is to read"], x: "The more orthogonal the design, the fewer exceptions the rules require." },
  { s: 7, q: "Orthogonality is closely related to…", c: ["simplicity", "aliasing", "efficiency", "exception handling"], x: "Orthogonality is closely related to simplicity." },
  { s: 8, q: "Which example is given for data types aiding readability?", c: ["Explicitly having a Boolean data type", "Pointer arithmetic", "Implicit type coercion", "goto statements"], x: "Adequate data type facilities aid readability, e.g. an explicit Boolean type." },
  { s: 8, q: "A possible issue with the data types criterion is the PL's…", c: ["orthogonality", "efficiency", "cost", "portability"], x: "The issue may be on the orthogonality of a PL." },
  { s: 9, q: "Syntax design is closely tied to the concept of…", c: ["clarity", "efficiency", "aliasing", "recursion"], x: "Syntax design is closely tied to clarity: mechanisms well defined, outcomes easily predictable." },
  { s: 9, q: "Which is NOT a factor to consider in syntax design?", c: ["Garbage collection", "Special words", "Form", "Meaning"], x: "The factors are special words, form and meaning." },
  { s: 10, q: "\"There should be a way to factor out recurring patterns\" describes…", c: ["Abstraction", "Expressivity", "Orthogonality", "Aliasing"], x: "That is abstraction." },
  { s: 10, q: "Which concepts are related to abstraction?", c: ["Information hiding and modularity", "Aliasing and coercion", "Short-circuiting and case statements", "Compilation and interpretation"], x: "Related concepts: information hiding and modularity." },
  { s: 11, q: "Short-circuit operators and the case statement are examples of…", c: ["Expressivity", "Abstraction", "Uniformity", "Type checking"], x: "They are the slide's examples of expressivity." },
  { s: 11, q: "Expressivity means a language has ___ ways of specifying computations.", c: ["relatively convenient, rather than cumbersome,", "as few as possible", "only one", "hardware-specific"], x: "Expressivity: relatively convenient, rather than cumbersome, ways of specifying computations." },
  { s: 12, q: "Why is type checking at compile time more desirable?", c: ["It is cheaper", "It catches more logic errors", "It allows aliasing", "It is required by all languages"], x: "Type checking at compile time is cheaper, and thus more desirable." },
  { s: 13, q: "The ability of a program to intercept run-time errors, take corrective measures, and then continue is…", c: ["Exception handling", "Type checking", "Restricted aliasing", "Compiler optimization"], x: "That is exception handling. Examples: (most) object-oriented languages." },
  { s: 13, q: "Which languages are given as bad examples for exception handling?", c: ["Awk and SNOBOL", "Java and C#", "Ada and C++", "FORTRAN and ALGOL"], x: "Awk and SNOBOL silently convert data types in order to apply operators." },
  { s: 14, q: "Aliasing is having two or more distinct names that can be used to access…", c: ["the same memory cell", "different memory cells", "the same data type", "the same scope"], x: "Aliasing: two or more distinct names for the same memory cell." },
  { s: 14, q: "How is aliasing widely regarded in a PL?", c: ["As a dangerous feature", "As a required feature", "As a readability feature", "As an efficiency feature"], x: "It is widely accepted that aliasing is a dangerous feature." },
  { s: 14, q: "Some languages use aliasing to overcome deficiencies in their…", c: ["data abstraction facilities", "syntax", "compilers", "exception handling"], x: "In some languages, aliasing is used to overcome deficiencies in data abstraction facilities." },
  { s: 15, q: "Which is NOT listed as a concept related to efficiency?", c: ["Operator overloading", "Compiler optimization", "Interpreted vs. compiled languages", "Levels of abstraction"], x: "Efficiency concepts: compiler optimization, handling recursion at compile time, interpreted vs. compiled, levels of abstraction. Operator overloading is a simplicity factor." },
  { s: 16, q: "According to the reporting guidelines, how long is the report?", c: ["5–10 minute presentation plus 5 minutes open discussion", "30 minutes, no discussion", "1–2 minutes", "15 minutes plus 15 minutes Q&A"], x: "5–10 minutes presentation and 5 minutes open discussion (plus points for relevant questions)." }
];
